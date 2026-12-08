// ============ SUPABASE CLIENT (config fetched from the server at runtime) ============
// Shared by index.html, account.html and program.html.
let sb = null;
let supabaseUrl = null;
let supabaseAnonKey = null;
const sbReady = (async () => {
  try {
    const res = await fetch('/api/public-config');
    if(!res.ok) return;
    const cfg = await res.json();
    if(cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase){
      supabaseUrl = cfg.supabaseUrl;
      supabaseAnonKey = cfg.supabaseAnonKey;
      sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
    }
  } catch(e){
    console.error('Supabase init failed', e);
  }
})();

// ============ STRIPE CHECKOUT ============
function getCookie(name){
  const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : null;
}

async function startCheckout(email, userId, plan){
  // The Meta Pixel sets these first-party cookies - passing them through to
  // Stripe (as session metadata, read back in stripe-webhook.js) lets the
  // server-side Purchase event match the same ad click as the browser one.
  const fbp = getCookie('_fbp');
  const fbc = getCookie('_fbc');
  const res = await fetch('/api/create-checkout-session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, userId, plan, fbp, fbc }),
  });
  let data = {};
  try { data = await res.json(); } catch(e){ /* non-JSON response */ }
  if(!res.ok || !data.url){
    throw new Error(data.error || 'Could not start checkout.');
  }
  window.location.href = data.url;
}
