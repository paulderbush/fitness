// ============ LIVE CHAT WIDGET (coach support) ============
// Loaded on program.html only. Needs sb/sbReady/supabaseUrl/supabaseAnonKey
// from supabase-client.js and showOverlay/hideOverlay/bmT from i18n.js, so
// this script must come after both.
//
// Architecture: no backend server of its own - just a Supabase table
// (chat_messages), the chat-send Edge Function (inserts the visitor's
// message with the service role key and returns a session_id), and
// Supabase Realtime (delivers the operator's replies live). The operator
// side isn't automated: replies are written to chat_messages by hand
// (Table Editor), or via whatever bridge (e.g. Telegram) gets set up later.
const BM_CHAT_SESSION_KEY = 'bm_chat_session_id';
const BM_CHAT_NAME_KEY = 'bm_chat_name';

function setupChatWidget(){
  let sessionId = localStorage.getItem(BM_CHAT_SESSION_KEY) || null;
  let visitorName = localStorage.getItem(BM_CHAT_NAME_KEY) || '';
  let unreadCount = 0;
  let channel = null;
  let sending = false;

  const root = document.createElement('div');
  root.className = 'bm-chat-root';
  root.innerHTML = `
    <button type="button" class="bm-chat-bubble" id="bmChatBubble" data-i18n-aria-label="chat.open_aria" aria-label="${bmT('chat.open_aria')}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
      <span class="bm-chat-badge" id="bmChatBadge" hidden>0</span>
    </button>
    <div class="bm-chat-panel" id="bmChatPanel">
      <div class="bm-chat-header">
        <span class="bm-chat-title" data-i18n="chat.title">${bmT('chat.title')}</span>
        <button type="button" class="bm-chat-close" id="bmChatClose" data-i18n-aria-label="chat.close_aria" aria-label="${bmT('chat.close_aria')}">&times;</button>
      </div>
      <div class="bm-chat-messages" id="bmChatMessages">
        <div class="bm-chat-empty" id="bmChatEmpty" data-i18n="chat.empty_state">${bmT('chat.empty_state')}</div>
      </div>
      <div class="bm-chat-compose">
        <input type="text" class="bm-chat-name-input" id="bmChatNameInput" data-i18n-placeholder="chat.name_placeholder" placeholder="${bmT('chat.name_placeholder')}" maxlength="100">
        <div class="bm-chat-input-row">
          <input type="text" class="bm-chat-text-input" id="bmChatTextInput" data-i18n-placeholder="chat.text_placeholder" placeholder="${bmT('chat.text_placeholder')}" maxlength="4000">
          <button type="button" class="bm-chat-send-btn" id="bmChatSendBtn" data-i18n-aria-label="chat.send_aria" aria-label="${bmT('chat.send_aria')}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13"></path><path d="M22 2 15 22 11 13 2 9z"></path></svg>
          </button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(root);

  const bubble = document.getElementById('bmChatBubble');
  const badge = document.getElementById('bmChatBadge');
  const panel = document.getElementById('bmChatPanel');
  const closeBtn = document.getElementById('bmChatClose');
  const messagesEl = document.getElementById('bmChatMessages');
  const emptyEl = document.getElementById('bmChatEmpty');
  const nameInput = document.getElementById('bmChatNameInput');
  const textInput = document.getElementById('bmChatTextInput');
  const sendBtn = document.getElementById('bmChatSendBtn');

  if(visitorName){
    nameInput.value = visitorName;
    nameInput.hidden = true;
  }

  function updateBadge(){
    badge.hidden = unreadCount <= 0;
    badge.textContent = unreadCount > 9 ? '9+' : String(unreadCount);
  }

  function scrollToBottom(){
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function renderMessage(msg){
    emptyEl.hidden = true;
    const row = document.createElement('div');
    row.className = 'bm-chat-msg ' + (msg.sender === 'agent' ? 'bm-chat-msg-agent' : 'bm-chat-msg-visitor');
    const bubbleEl = document.createElement('div');
    bubbleEl.className = 'bm-chat-msg-bubble';
    bubbleEl.textContent = msg.text;
    row.appendChild(bubbleEl);
    messagesEl.appendChild(row);
    scrollToBottom();
  }

  function isPanelOpen(){
    return panel.classList.contains('visible');
  }

  function openPanel(){
    showOverlay(panel);
    unreadCount = 0;
    updateBadge();
    setTimeout(() => textInput.focus(), 50);
  }
  function closePanel(){
    hideOverlay(panel);
  }

  bubble.addEventListener('click', () => { isPanelOpen() ? closePanel() : openPanel(); });
  closeBtn.addEventListener('click', closePanel);

  function subscribeRealtime(id){
    if(channel) sb.removeChannel(channel);
    channel = sb.channel('chat-' + id)
      .on('postgres_changes', {
        event: 'INSERT', schema: 'public', table: 'chat_messages',
        filter: 'session_id=eq.' + id,
      }, (payload) => {
        // Visitor's own messages are already rendered optimistically below;
        // this channel only needs to surface the operator's replies.
        if(payload.new.sender !== 'agent') return;
        renderMessage(payload.new);
        if(!isPanelOpen()){
          unreadCount += 1;
          updateBadge();
        }
      })
      .subscribe();
  }

  async function loadHistory(id){
    const { data, error } = await sb
      .from('chat_messages')
      .select('sender, text, created_at')
      .eq('session_id', id)
      .order('created_at', { ascending: true });
    if(error){ console.error('chat history load failed', error); return; }
    (data || []).forEach(renderMessage);
  }

  async function sendMessage(){
    const text = textInput.value.trim();
    if(!text || sending) return;
    const name = nameInput.value.trim();
    if(name){
      visitorName = name;
      localStorage.setItem(BM_CHAT_NAME_KEY, name);
      nameInput.hidden = true;
    }

    sending = true;
    sendBtn.disabled = true;
    textInput.value = '';
    renderMessage({ sender:'visitor', text });

    try {
      const res = await fetch(supabaseUrl + '/functions/v1/chat-send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: supabaseAnonKey },
        body: JSON.stringify({ session_id: sessionId, name: visitorName, text }),
      });
      const data = await res.json().catch(() => ({}));
      if(!res.ok) throw new Error(data.error || 'send failed');
      if(data.session_id){
        sessionId = data.session_id;
        localStorage.setItem(BM_CHAT_SESSION_KEY, sessionId);
        subscribeRealtime(sessionId);
      }
    } catch(err){
      console.error('chat send failed', err);
      renderMessage({ sender:'agent', text: bmT('chat.send_error') });
    } finally {
      sending = false;
      sendBtn.disabled = false;
    }
  }

  sendBtn.addEventListener('click', sendMessage);
  textInput.addEventListener('keydown', (e) => {
    if(e.key === 'Enter'){ e.preventDefault(); sendMessage(); }
  });

  // ============ MOBILE: track the on-screen keyboard ============
  // The layout viewport doesn't shrink for the keyboard on iOS Safari -
  // the visual viewport does, so the panel is sized/positioned from that
  // instead of from 100vh, keeping the compose bar above the keyboard.
  if(window.visualViewport){
    const vv = window.visualViewport;
    function syncViewport(){
      if(!window.matchMedia('(max-width:879px)').matches) return;
      panel.style.height = vv.height + 'px';
      panel.style.top = vv.offsetTop + 'px';
    }
    vv.addEventListener('resize', syncViewport);
    vv.addEventListener('scroll', syncViewport);
  }

  if(sessionId){
    loadHistory(sessionId).then(() => subscribeRealtime(sessionId));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  sbReady.then(() => {
    if(!sb){ console.warn('Chat widget disabled: Supabase is not configured.'); return; }
    setupChatWidget();
  });
});
