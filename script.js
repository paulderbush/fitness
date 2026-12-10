// ============ FAQ DATA ============
const FAQ = {
  en: [
    { q:"What level should I be?", a:"Any level. The program is designed for both beginners and experienced women. Every workout includes adjustable intensity levels, allowing you to train at the pace that's right for you while progressing safely over time." },
    { q:"I'm over 40. Is this program right for me?", a:"Absolutely. Your body can become stronger, leaner, and healthier at any age. The program adapts to your fitness level so you can train safely and continue making progress." },
    { q:"Can I do this program after pregnancy?", a:"Yes, if your doctor has cleared you to exercise. The workouts can be adapted to your current level and gradually increased as your body gets stronger." },
    { q:"What if I have back pain or poor posture?", a:"Strong muscles help support good posture. Along with the main program, you'll have access to posture-focused workouts designed to strengthen your back and core, and improve the way you move." },
    { q:"What if I don't have enough motivation?", a:"You don't need more motivation - you need a system. Our step-by-step program tells you exactly what to do every day, so you never have to guess. Many members notice their first positive changes within the first 10 days, which makes it much easier to stay motivated." },
    { q:"What if I don't have enough time?", a:"Each workout takes just 20 minutes. We recommend training at least four times a week - that's only 1.5 hours per week. You and your body definitely deserve it." },
    { q:"How much weight can I lose?", a:"Weight loss depends on many factors, including your starting point, nutrition, sleep, and consistency. For many people, a gradual loss of around 5% of body weight over time is considered a safe and realistic pace, though individual results vary." },
    { q:"What if I don't get results?", a:"We're confident in our system. If you follow the workouts and nutrition plan as instructed for 30 days and don't see measurable progress, we'll refund your money according to our guarantee policy." },
    { q:"Do I need a gym?", a:"No. Every workout can be completed at home." },
    { q:"Do I need equipment?", a:"Most workouts require no equipment at all. Some optional programs use resistance bands to increase training variety and intensity." },
    { q:"Do I need to follow a strict diet?", a:"No - we don't believe in restrictive diets. Instead, we teach a balanced, sustainable approach to nutrition that supports your health, energy, and long-term body transformation." },
    { q:"Will I get meal plans and recipes?", a:"Yes. Your membership includes personalized nutrition plans and a large collection of healthy, delicious recipes that are easy to prepare and fit into everyday life." },
    { q:"Why should I trust this program?", a:"This isn't a random collection of workouts - it's a complete body transformation system created specifically for women, combining evidence-based training, personalized nutrition, healthy recipes, and progressive programs designed to help you lose weight, tone your body, improve your posture, and build habits that last." },
    { q:"Is this just another workout app?", a:"No - it's a complete transformation platform. Inside your membership you'll find step-by-step workout systems, weight loss programs, posture correction, flat stomach and glute programs, personalized nutrition plans, hundreds of healthy recipes, and new content added regularly. Everything you need is in one place." },
    { q:"Why should I start today instead of waiting?", a:"Because every week you wait is another week without progress. For just €2.99, you can start today, experience the full program, and see whether it's the right fit for you - with virtually no risk, thanks to our 30-Day Results Guarantee." },
    { q:"Can I cancel my subscription anytime?", a:"Yes. There are no long-term contracts or hidden fees. You can cancel directly from your account at any time, and you'll keep full access until the end of your current billing period." },
  ],
  ru: [
    { q:"Какой у меня должен быть уровень подготовки?", a:"Любой уровень. Программа подходит как новичкам, так и опытным. В каждой тренировке есть варианты нагрузки, которые можно подстроить под себя и безопасно прогрессировать со временем." },
    { q:"Мне за 40. Подходит ли мне эта программа?", a:"Конечно. Тело может становиться сильнее, стройнее и здоровее в любом возрасте. Программа подстраивается под твой уровень, чтобы тренироваться безопасно и продолжать прогрессировать." },
    { q:"Можно ли заниматься по этой программе после родов?", a:"Да, если врач разрешил физические нагрузки. Тренировки можно адаптировать под твой текущий уровень и постепенно увеличивать нагрузку по мере того, как тело становится сильнее." },
    { q:"Что если у меня болит спина или плохая осанка?", a:"Сильные мышцы помогают поддерживать правильную осанку. Помимо основной программы, у тебя будет доступ к тренировкам для осанки, которые укрепляют спину и кор и улучшают качество движений." },
    { q:"Что если мне не хватает мотивации?", a:"Тебе нужна не мотивация, а система. Наша пошаговая программа точно говорит, что делать каждый день, чтобы не было догадок. Многие участницы замечают первые изменения уже в первые 10 дней, и это сильно помогает сохранять мотивацию." },
    { q:"Что если у меня не хватает времени?", a:"Каждая тренировка занимает всего 20 минут. Мы рекомендуем заниматься минимум четыре раза в неделю - это всего 1,5 часа в неделю. Ты и твоё тело точно этого заслуживаете." },
    { q:"Сколько веса я могу сбросить?", a:"Снижение веса зависит от многих факторов: исходных данных, питания, сна и регулярности. Для многих безопасным и реалистичным темпом считается постепенная потеря около 5% веса тела со временем, но результаты индивидуальны." },
    { q:"Что если я не увижу результата?", a:"Мы уверены в нашей системе. Если ты будешь следовать тренировкам и плану питания как указано в течение 30 дней и не увидишь измеримого прогресса, мы вернём деньги согласно условиям гарантии." },
    { q:"Нужен ли тренажёрный зал?", a:"Нет. Все тренировки можно выполнять дома." },
    { q:"Нужен ли инвентарь?", a:"Большинство тренировок вообще не требуют инвентаря. В некоторых опциональных программах используются резинки для увеличения разнообразия и интенсивности тренировок." },
    { q:"Нужно ли соблюдать строгую диету?", a:"Нет - мы не верим в ограничительные диеты. Вместо этого мы учим сбалансированному, устойчивому подходу к питанию, который поддерживает здоровье, энергию и долгосрочное преображение тела." },
    { q:"Будут ли планы питания и рецепты?", a:"Да. В твоё членство включены персональные планы питания и большая коллекция полезных и вкусных рецептов, которые легко готовить и которые вписываются в повседневную жизнь." },
    { q:"Почему я должна доверять этой программе?", a:"Это не случайный набор тренировок - это полноценная система преображения тела, созданная специально для женщин, объединяющая тренировки на основе науки, персональное питание, полезные рецепты и прогрессивные программы, которые помогают сбросить вес, подтянуть тело, улучшить осанку и выработать привычки, которые остаются с тобой надолго." },
    { q:"Это просто ещё одно приложение с тренировками?", a:"Нет - это полноценная платформа для преображения. Внутри членства тебя ждут пошаговые системы тренировок, программы для похудения, коррекция осанки, программы для плоского живота и ягодиц, персональные планы питания, сотни полезных рецептов и регулярно обновляемый контент. Всё необходимое - в одном месте." },
    { q:"Почему начать сегодня, а не ждать?", a:"Потому что каждая неделя ожидания - это ещё одна неделя без прогресса. Всего за €2.99 ты можешь начать уже сегодня, попробовать всю программу и понять, подходит ли она тебе - практически без риска благодаря нашей гарантии результата на 30 дней." },
    { q:"Можно ли отменить подписку в любой момент?", a:"Да. Нет долгосрочных контрактов или скрытых платежей. Ты можешь отменить подписку прямо в личном кабинете в любой момент и сохранишь полный доступ до конца оплаченного периода." },
  ],
};

function renderFAQ(){
  const wrap = document.getElementById('faqList');
  const colLeft = document.getElementById('faqColLeft');
  const colRight = document.getElementById('faqColRight');
  colLeft.innerHTML = '';
  colRight.innerHTML = '';
  const list = FAQ[bmCurrentLang()] || FAQ.en;
  const mid = Math.ceil(list.length / 2);
  list.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'faq-item';
    el.innerHTML = `
      <div class="faq-q">
        <span>${item.q}</span>
        <span class="plus">+</span>
      </div>
      <div class="faq-a"><div class="faq-a-inner">${item.a}</div></div>
    `;
    const q = el.querySelector('.faq-q');
    const a = el.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const isOpen = el.classList.contains('open');
      wrap.querySelectorAll('.faq-item.open').forEach(openEl => {
        openEl.classList.remove('open');
        openEl.querySelector('.faq-a').style.maxHeight = null;
      });
      if(!isOpen){
        el.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
    (i < mid ? colLeft : colRight).appendChild(el);
  });
}

// ============ VIDEO SHOWCASE (Up Next) ============
function setupVideoShowcase(){
  const frame = document.getElementById('showcaseVideoFrame');
  const items = document.querySelectorAll('.video-upnext-item');
  if(!frame || !items.length) return;
  items.forEach(item => {
    item.addEventListener('click', () => {
      const videoId = item.dataset.video;
      if(!videoId) return;
      items.forEach(i => i.classList.toggle('active', i === item));
      frame.src = `https://kinescope.io/embed/${videoId}`;
    });
  });
}

// ============ MEMBERSHIP COVERFLOW CAROUSEL ============
function setupCoverFlowCarousel({ viewportId, dotsId, startIndex = 0, onActiveClick }){
  const viewport = document.getElementById(viewportId);
  const track = viewport && viewport.querySelector('.membership-track');
  const cards = viewport ? Array.from(viewport.querySelectorAll('.membership-card')) : [];
  const dots = Array.from(document.querySelectorAll('#' + dotsId + ' .membership-dot'));
  if(!viewport || !track || !cards.length) return;

  const count = cards.length;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeIndex = Math.max(0, Math.min(count - 1, startIndex));
  let dragging = false;
  let dragMoved = false;
  let dragStartX = 0;
  let cardWidthPx = 0;

  function isMobile(){ return window.innerWidth < 760; }

  function render(continuousOffset){
    const base = continuousOffset == null ? activeIndex : continuousOffset;
    const angle = isMobile() ? 26 : 48;
    cards.forEach((card, i) => {
      const offset = i - base;
      const abs = Math.abs(offset);
      const sign = offset < 0 ? -1 : (offset > 0 ? 1 : 0);
      let x, z, rotate, scale, opacity;
      if(abs <= 1){
        x = sign * abs * 56;
        z = -abs * 70;
        rotate = -sign * abs * angle;
        scale = 1 - abs * 0.14;
        opacity = 1 - abs * 0.22;
      } else {
        const extra = abs - 1;
        x = sign * (56 + extra * 34);
        z = -70 - extra * 50;
        rotate = -sign * angle;
        scale = Math.max(0.56, 1 - abs * 0.14);
        opacity = Math.max(0, 0.78 - extra * 0.42);
      }
      card.style.transform = `translateX(${x}%) translateZ(${z}px) rotateY(${rotate}deg) scale(${scale})`;
      card.style.opacity = String(opacity);
      card.style.zIndex = String(100 - Math.round(abs * 10));
      card.style.pointerEvents = opacity > 0.05 ? 'auto' : 'none';
      card.classList.toggle('active', continuousOffset == null && i === activeIndex);
    });
  }

  function updateDots(){
    dots.forEach((dot, i) => dot.classList.toggle('active', i === activeIndex));
  }

  function goTo(index){
    activeIndex = Math.max(0, Math.min(count - 1, index));
    render();
    updateDots();
  }

  dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

  cards.forEach((card, i) => {
    card.addEventListener('click', () => {
      if(dragMoved) return;
      if(i !== activeIndex) goTo(i);
      else if(onActiveClick) onActiveClick();
    });
  });

  viewport.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowLeft'){ e.preventDefault(); goTo(activeIndex - 1); }
    else if(e.key === 'ArrowRight'){ e.preventDefault(); goTo(activeIndex + 1); }
  });

  let activePointerId = null;
  function onPointerDown(e){
    if(e.button !== undefined && e.button !== 0) return;
    dragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
    activePointerId = e.pointerId;
    cardWidthPx = cards[0].getBoundingClientRect().width || 1;
  }
  function onPointerMove(e){
    if(!dragging) return;
    const dx = e.clientX - dragStartX;
    if(!dragMoved && Math.abs(dx) > 4){
      dragMoved = true;
      viewport.classList.add('dragging');
      // Only capture once a real drag is detected, so a plain click on a
      // card still hit-tests normally instead of resolving to the viewport.
      if(viewport.setPointerCapture){
        try { viewport.setPointerCapture(activePointerId); } catch(err){ /* ignore */ }
      }
    }
    if(dragMoved){
      if(e.cancelable) e.preventDefault();
      const frac = dx / (cardWidthPx * 0.9);
      render(activeIndex - frac);
    }
  }
  function endDrag(e){
    if(!dragging) return;
    dragging = false;
    viewport.classList.remove('dragging');
    if(!dragMoved) return;
    const dx = (typeof e.clientX === 'number' ? e.clientX : dragStartX) - dragStartX;
    const frac = dx / (cardWidthPx * 0.9);
    let delta = Math.round(-frac);
    if(delta === 0 && Math.abs(frac) > 0.15) delta = frac > 0 ? -1 : 1;
    goTo(activeIndex + delta);
  }

  viewport.addEventListener('pointerdown', onPointerDown);
  viewport.addEventListener('pointermove', onPointerMove);
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);
  viewport.addEventListener('pointerleave', (e) => { if(dragging) endDrag(e); });

  // trackpad horizontal swipe
  let wheelCooldown = false;
  viewport.addEventListener('wheel', (e) => {
    if(Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    if(wheelCooldown) return;
    if(Math.abs(e.deltaX) < 12) return;
    wheelCooldown = true;
    goTo(activeIndex + (e.deltaX > 0 ? 1 : -1));
    setTimeout(() => { wheelCooldown = false; }, 420);
  }, { passive:false });

  if(reducedMotion){
    cards.forEach(c => { c.style.transitionDuration = '0.01s'; });
  }

  render();
  updateDots();
  window.addEventListener('resize', () => render());
}

function setupMembershipCarousel(){
  setupCoverFlowCarousel({ viewportId:'membershipViewport', dotsId:'membershipDots' });
}

function setupPricingCarousel(){
  setupCoverFlowCarousel({
    viewportId:'pricingViewport',
    dotsId:'pricingDots',
    startIndex:1,
    onActiveClick: () => {
      const signup = document.getElementById('signup');
      if(signup) signup.scrollIntoView({ behavior:'smooth' });
    }
  });
}

function setupResultsCarousel(){
  setupCoverFlowCarousel({ viewportId:'resultsViewport', dotsId:'resultsDots', startIndex:1 });
}

// ============ TOPBAR OVER HERO ============
function setupTopbarOverHero(){
  const topbar = document.getElementById('topbar');
  const hero = document.querySelector('.hero');
  if(!topbar || !hero) return;
  function update(){
    topbar.classList.toggle('scrolled', window.scrollY >= 15);
  }
  update();
  window.addEventListener('scroll', update, { passive:true });
  window.addEventListener('resize', update);
}

// ============ POPUP (once per session, after 30s) ============
function setupPopup(){
  const overlay = document.getElementById('popupOverlay');
  const closeBtn = document.getElementById('popupClose');
  const cta = document.getElementById('popupCta');
  if(!overlay) return;

  const alreadyShown = sessionStorage.getItem('bm_popup_shown');
  if(!alreadyShown){
    setTimeout(() => {
      showOverlay(overlay);
      sessionStorage.setItem('bm_popup_shown', '1');
    }, 30000);
  }

  function hide(){ hideOverlay(overlay); }
  closeBtn.addEventListener('click', hide);
  overlay.addEventListener('click', (e) => { if(e.target === overlay) hide(); });
  cta.addEventListener('click', hide);
}

// ============ ACCOUNT: AUTH POPUP ============
// Signed-out users get the login/signup popup; signed-in users are sent
// straight to the account page instead (see account.html / account.js).
function setupAccount(){
  const authOverlay = document.getElementById('accountPopupOverlay');
  const authClose = document.getElementById('accountPopupClose');
  const authTabsWrap = document.querySelector('.auth-tabs');
  const authTabs = document.querySelectorAll('.auth-tab');
  const authForm = document.getElementById('authForm');
  const authEmail = document.getElementById('authEmail');
  const authEmailLabel = document.getElementById('authEmailLabel');
  const authPassword = document.getElementById('authPassword');
  const authPasswordLabel = document.getElementById('authPasswordLabel');
  const authSignupHint = document.getElementById('authSignupHint');
  const authSubmit = document.getElementById('authSubmit');
  const authError = document.getElementById('authError');
  const authSuccess = document.getElementById('authSuccess');
  const authResetSent = document.getElementById('authResetSent');
  const authPasswordUpdated = document.getElementById('authPasswordUpdated');
  const authForgotLink = document.getElementById('authForgotLink');
  const authBackToLogin = document.getElementById('authBackToLogin');

  const accountButtons = [document.getElementById('accountBtn'), document.getElementById('accountBtnMobile')].filter(Boolean);
  if(!authOverlay || accountButtons.length === 0) return;

  let authTab = 'login';
  let mode = 'login'; // 'login' | 'signup' | 'reset' | 'recovery'

  // The submit button and password label have no text of their own in the
  // markup - they always reflect whichever mode is active, in the current
  // language, so this also re-runs on bm:langchange.
  function syncModeTexts(){
    authPasswordLabel.textContent = bmT(mode === 'recovery' ? 'auth.new_password_label' : 'auth.password_label');
    authSubmit.textContent = bmT(
      mode === 'recovery' ? 'auth.save_password_submit' :
      mode === 'reset' ? 'auth.reset_submit' :
      mode === 'signup' ? 'auth.signup_tab' : 'auth.login_tab'
    );
  }
  document.addEventListener('bm:langchange', syncModeTexts);

  function setAuthTab(tab){
    authTab = tab;
    mode = tab;
    authTabsWrap.hidden = false;
    authTabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
    authEmail.hidden = false;
    authEmailLabel.hidden = false;
    authEmail.required = true;
    // Signup collects only an email, same as the pricing-card signup - the
    // account is created with a throwaway password behind the scenes, and
    // the member chooses their real one on account.html after confirming
    // their email (see setupOnboarding in account.js). This avoids asking
    // for a password twice with two different flows to reconcile.
    const isSignup = tab === 'signup';
    authSignupHint.hidden = !isSignup;
    authPassword.hidden = isSignup;
    authPasswordLabel.hidden = isSignup;
    authPassword.required = !isSignup;
    authForgotLink.hidden = tab !== 'login';
    authBackToLogin.hidden = true;
    authError.hidden = true;
    authSuccess.hidden = true;
    authResetSent.hidden = true;
    authPasswordUpdated.hidden = true;
    authForm.hidden = false;
    syncModeTexts();
  }
  authTabs.forEach(t => t.addEventListener('click', () => setAuthTab(t.dataset.tab)));

  function enterResetMode(){
    mode = 'reset';
    authTabsWrap.hidden = true;
    authPassword.hidden = true;
    authPasswordLabel.hidden = true;
    authPassword.required = false;
    authForgotLink.hidden = true;
    authBackToLogin.hidden = false;
    authError.hidden = true;
    authSuccess.hidden = true;
    authResetSent.hidden = true;
    authPasswordUpdated.hidden = true;
    authForm.hidden = false;
    syncModeTexts();
  }
  authForgotLink.addEventListener('click', enterResetMode);
  authBackToLogin.addEventListener('click', () => setAuthTab('login'));

  // Entered automatically when the page loads from the password-recovery
  // link Supabase emails out (see checkPasswordRecovery below) - the
  // temporary recovery session lets us set a new password without asking
  // for the email again.
  function enterRecoveryMode(){
    mode = 'recovery';
    authTabsWrap.hidden = true;
    authEmail.hidden = true;
    authEmailLabel.hidden = true;
    authEmail.required = false;
    authPassword.hidden = false;
    authPasswordLabel.hidden = false;
    authPassword.required = true;
    authPassword.autocomplete = 'new-password';
    authForgotLink.hidden = true;
    authBackToLogin.hidden = true;
    authError.hidden = true;
    authSuccess.hidden = true;
    authResetSent.hidden = true;
    authPasswordUpdated.hidden = true;
    authForm.hidden = false;
    syncModeTexts();
  }

  function openAuth(){
    setAuthTab('login');
    authForm.reset();
    showOverlay(authOverlay);
  }
  function closeAuth(){ hideOverlay(authOverlay); }
  authClose.addEventListener('click', closeAuth);
  authOverlay.addEventListener('click', (e) => { if(e.target === authOverlay) closeAuth(); });

  authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    await sbReady;
    if(!sb){
      authError.textContent = bmT('auth.service_unavailable');
      authError.hidden = false;
      return;
    }
    authError.hidden = true;
    authSubmit.disabled = true;

    if(mode === 'reset'){
      const email = authEmail.value.trim();
      const { error } = await sb.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + '/index.html',
      });
      authSubmit.disabled = false;
      if(error){
        authError.textContent = error.message;
        authError.hidden = false;
        return;
      }
      authForm.hidden = true;
      authResetSent.hidden = false;
      return;
    }

    if(mode === 'recovery'){
      const { error } = await sb.auth.updateUser({
        password: authPassword.value,
        data: { password_set: true },
      });
      authSubmit.disabled = false;
      if(error){
        authError.textContent = error.message;
        authError.hidden = false;
        return;
      }
      authForm.hidden = true;
      authPasswordUpdated.hidden = false;
      setTimeout(() => { authForm.reset(); setAuthTab('login'); }, 1800);
      return;
    }

    const email = authEmail.value.trim();
    const { data, error } = authTab === 'signup'
      ? await sb.auth.signUp({
          email,
          password: randomPassword(),
          options: {
            data: { password_set: false },
            // Lands them on the account page - already signed in via the
            // token in its URL - straight into the password-setup step.
            emailRedirectTo: `${location.origin}/account.html`,
          },
        })
      : await sb.auth.signInWithPassword({ email, password: authPassword.value });
    authSubmit.disabled = false;
    if(error){
      authError.textContent = error.message;
      authError.hidden = false;
      return;
    }
    if(authTab === 'signup' && !data.session){
      // Email confirmation is required - the account exists but there's
      // no active session yet, so show a success message instead of
      // silently reopening the (now pointless) login form.
      authForm.hidden = true;
      authSuccess.hidden = false;
      return;
    }
    window.location.href = 'account.html';
  });

  accountButtons.forEach(btn => btn.addEventListener('click', async () => {
    await sbReady;
    if(sb){
      const { data:{ session } } = await sb.auth.getSession();
      if(session){ window.location.href = 'account.html'; return; }
    }
    openAuth();
  }));

  // ============ PASSWORD RECOVERY LINK DETECTION ============
  // Supabase's reset-password email redirects back here with
  // #access_token=...&type=recovery in the URL hash. BM_INITIAL_HASH (set
  // at the very top of i18n.js) captures it before anything else can strip
  // it; we gate on that, then wait for Supabase's own PASSWORD_RECOVERY
  // event (the documented way to detect this) with a short getSession()
  // fallback in case that event fires before we're listening.
  if(/type=recovery/.test(typeof BM_INITIAL_HASH !== 'undefined' ? BM_INITIAL_HASH : location.hash)){
    sbReady.then(() => {
      if(!sb) return;
      let handled = false;
      const { data:{ subscription } } = sb.auth.onAuthStateChange((event) => {
        if(event === 'PASSWORD_RECOVERY' && !handled){
          handled = true;
          enterRecoveryMode();
          showOverlay(authOverlay);
        }
      });
      setTimeout(async () => {
        if(handled) return;
        const { data:{ session } } = await sb.auth.getSession();
        if(session){
          handled = true;
          subscription.unsubscribe();
          enterRecoveryMode();
          showOverlay(authOverlay);
        }
      }, 1200);
    });
  }
}

// ============ HASH CLEANUP (avoid re-jumping to a section on reload) ============
function setupHashCleanup(){
  // Never strip a Supabase auth-callback hash (password recovery, magic
  // links, etc.) - supabase-client.js still needs to read it, and clears
  // it itself once it has.
  function stripHash(){
    if(location.hash && !/access_token|refresh_token|type=recovery|type=signup|type=magiclink/.test(location.hash)){
      history.replaceState(null, '', location.pathname + location.search);
    }
  }
  stripHash();
  window.addEventListener('hashchange', stripHash);
}

// ============ SIGNUP: INFO ACCORDION ============
function setupSignupInfo(){
  const item = document.getElementById('signupInfoItem');
  if(!item) return;
  const q = item.querySelector('.faq-q');
  const a = item.querySelector('.faq-a');
  q.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    item.classList.toggle('open', !isOpen);
    a.style.maxHeight = isOpen ? null : a.scrollHeight + 'px';
  });
}

// ============ SIGNUP: CREATE ACCOUNT + START CHECKOUT ============
// The password is deliberately not collected here - we create the account
// behind the scenes with a throwaway password and send the member straight
// to checkout. They choose their real password on the account page right
// after paying (see setupAccountOnboarding in account.js), so a user who
// never finishes checkout never has to think about a password at all.
function randomPassword(){
  if(window.crypto && crypto.randomUUID) return crypto.randomUUID() + crypto.randomUUID();
  return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2) + Date.now();
}

// Shared by every "Full Access" entry point on the page (the main signup
// card and the quick-access popup below) - resolves the Supabase user id
// for this email, creating the account (with a throwaway password) if it
// doesn't have a session already, ready to pass into startCheckout.
async function resolveSignupUserId(email){
  await sbReady;
  if(!sb){
    throw new Error(bmT('auth.service_unavailable'));
  }

  // If this browser already has a session for this email (e.g. they
  // started checkout before but didn't finish it), reuse that account
  // instead of trying to sign up again.
  const { data:{ session:existingSession } } = await sb.auth.getSession();
  if(existingSession && existingSession.user.email.toLowerCase() === email.toLowerCase()){
    return existingSession.user.id;
  }

  const { data:signUpData, error:signUpError } = await sb.auth.signUp({
    email,
    password: randomPassword(),
    options: {
      data: { password_set: false },
      // If email confirmation is required, the link in that email should
      // land them straight on the account page (already signed in via the
      // token in its URL) instead of the homepage, so the password-setup
      // step they still need is right there.
      emailRedirectTo: `${location.origin}/account.html`,
    },
  });
  if(signUpError){
    if(/already registered|already exists/i.test(signUpError.message)){
      throw new Error(bmT('auth.email_taken'));
    }
    throw new Error(signUpError.message);
  }
  return signUpData.user.id;
}

function setupSignup(){
  const btn = document.getElementById('signupBtn');
  const emailInput = document.getElementById('emailInput');
  if(!btn) return;
  const defaultHTML = btn.innerHTML;

  function reset(){
    btn.disabled = false;
    btn.innerHTML = defaultHTML;
    const span = btn.querySelector('[data-i18n-html]');
    if(span) span.innerHTML = bmT(span.getAttribute('data-i18n-html'));
  }

  btn.addEventListener('click', async () => {
    const email = emailInput.value.trim();
    if(!email || !emailInput.checkValidity()){
      emailInput.style.borderColor = '#C1587A';
      return;
    }
    emailInput.style.borderColor = '';

    btn.disabled = true;
    btn.textContent = bmT('signup.creating');
    try {
      const userId = await resolveSignupUserId(email);
      btn.textContent = bmT('signup.redirecting');
      await startCheckout(email, userId, 'trial');
    } catch(err){
      alert(err.message);
      reset();
    }
  });
}

// ============ QUICK ACCESS POPUP (every "Full Access" CTA except the
// main signup card, which already has its own inline email field) ============
function setupQuickAccess(){
  const overlay = document.getElementById('quickAccessOverlay');
  const triggers = document.querySelectorAll('.quick-access-cta');
  if(!overlay || triggers.length === 0) return;

  const closeBtn = document.getElementById('quickAccessClose');
  const emailInput = document.getElementById('quickAccessEmail');
  const btn = document.getElementById('quickAccessContinue');

  function reset(){
    btn.disabled = false;
    btn.textContent = bmT('quickAccess.continue');
  }

  function open(){
    emailInput.value = '';
    emailInput.style.borderColor = '';
    reset();
    showOverlay(overlay);
    emailInput.focus();
  }
  function close(){ hideOverlay(overlay); }

  triggers.forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      open();
    });
  });
  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if(e.target === overlay) close(); });

  btn.addEventListener('click', async () => {
    const email = emailInput.value.trim();
    if(!email || !emailInput.checkValidity()){
      emailInput.style.borderColor = '#C1587A';
      return;
    }
    emailInput.style.borderColor = '';

    btn.disabled = true;
    btn.textContent = bmT('signup.creating');
    try {
      const userId = await resolveSignupUserId(email);
      btn.textContent = bmT('signup.redirecting');
      await startCheckout(email, userId, 'trial');
    } catch(err){
      alert(err.message);
      reset();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderFAQ();
  setupVideoShowcase();
  setupMembershipCarousel();
  setupPricingCarousel();
  setupResultsCarousel();
  setupTopbarOverHero();
  setupPopup();
  setupAccount();
  setupSignupInfo();
  setupSignup();
  setupQuickAccess();
  setupHashCleanup();
});

document.addEventListener('bm:langchange', renderFAQ);
