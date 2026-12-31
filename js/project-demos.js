/* =====================================================================
   PROJECT DEMOS — popup engine
   Settings live in project-demos-config.js. No need to edit this file.
   ===================================================================== */
/* ===================== ICONS (used inside the prototypes) ===================== */
const PM_ICON = (()=>{
  const s = (d, extra='') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
  return {
    back: s('<path d="M15 18l-6-6 6-6"/>'),
    cart: s('<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.5L21 8H6.2"/>'),
    bell: s('<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>'),
    home: s('<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'),
    compass: s('<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'),
    bag: s('<path d="M6 7h12l1 13H5z"/><path d="M9 7a3 3 0 0 1 6 0"/>'),
    user: s('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    users: s('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14.5a5 5 0 0 1 5 5"/>'),
    star: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>`,
    heart: s('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>'),
    heartFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/></svg>`,
    plus: s('<path d="M12 5v14M5 12h14"/>', 'stroke-width="2.6"'),
    check: s('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 'stroke-width="3"'),
    pin: s('<path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    search: s('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
    send: s('<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>'),
    phone: s('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>'),
    lock: s('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
    bike: s('<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M5.5 17l4-8h5l4 8M9.5 9L8 6H6M14.5 9l2-3h2"/>'),
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>`
  };
})();

const pmEsc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pmMoney = n => '$' + n.toFixed(2);
const pmStars = (n) => `<span class="ui-stars">${[1,2,3,4,5].map(i=>`<span class="${i<=Math.round(n)?'':'ui-off'}">${PM_ICON.star}</span>`).join('')}</span>`;
const pmNowTime = () => new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});

/* ============================================================================
   BUILT-IN PROTOTYPES
   Each one: theme, flows (screen groups shown in the side panel), start screen,
   init() → fresh state, screens{ id:{ label, render(S), enter?(S,api), light? } },
   actions{ name(S,api,value,el) }, forms{ name(S,api,formEl) }
   ============================================================================ */
const PROTOTYPES = {};

/* ============================================================================
   POPUP ENGINE (no need to edit below this line)
   ============================================================================ */
(function(){
  const overlay = document.getElementById('pmOverlay');
  if(!overlay) return;
  const modal  = overlay.querySelector('.pm-modal');
  const intro  = document.getElementById('pmIntro');
  const screen = document.getElementById('pmScreen');
  const panel  = document.getElementById('pmPanel');
  const closeBtn = document.getElementById('pmClose');

  let demo=null, proto=null, S=null, cur=null, timers=[], lastFocus=null, toastT=null;
  const phoneWrap = document.getElementById('pmPhoneWrap');
  /* Fit the popup to any screen: on desktop the WHOLE popup scales together
     (like browser zoom), so the layout always keeps the same proportions. */
  const DESIGN_W = 1104, DESIGN_H = 680;     // smallest size the 3-column layout is designed for
  const ZOOM_OK = window.CSS && CSS.supports && CSS.supports('zoom','1');
  function fitPhone(){
    const setPhone = v => phoneWrap.style.setProperty('--pm-s', Math.max(0.55, Math.min(1, v)).toFixed(3));
    if(window.innerWidth <= 1020){                       // phones & small tablets: full-screen scroll layout
      modal.style.zoom=''; modal.style.width=''; modal.style.height='';
      setPhone((window.innerWidth-36)/300); return;
    }
    const availW = window.innerWidth-48, availH = window.innerHeight-48, padY = 78; // 72 padding + border + safety
    if(ZOOM_OK){
      const z = Math.min(1, availH/DESIGN_H, availW/DESIGN_W);
      const h = Math.min(800, availH/z);
      modal.style.zoom = z.toFixed(4);
      modal.style.width = Math.min(1220, availW/z)+'px';
      modal.style.height = h+'px';
      setPhone((h-padY)/620);
    } else {                                             // very old browsers: only shrink the phone
      setPhone((Math.min(800, availH)-padY)/620);
    }
  }
  window.addEventListener('resize', ()=>{ if(overlay.classList.contains('pm-show')) fitPhone(); });

  const isReady = d => d && (d.type==='prototype' ? !!PROTOTYPES[d.prototype] : !!(d.src && String(d.src).trim()));
  const screensOf = p => p.flows.flatMap(f=>f.screens);
  const later = (fn,ms) => { const t=setTimeout(()=>{ timers=timers.filter(x=>x!==t); fn(); },ms); timers.push(t); return t; };
  const clearTimers = () => { timers.forEach(clearTimeout); timers=[]; };
  const chrome = (light) => `<div class="pm-island"></div>
    <div class="pm-sbar ${light?'pm-light':''}"><span>9:41</span>
      <svg viewBox="0 0 54 12" fill="currentColor"><rect x="0" y="7" width="3" height="5" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/><path d="M27 3.2a9 9 0 0 1 6.4 2.6l-1.3 1.3a7.2 7.2 0 0 0-10.2 0l-1.3-1.3A9 9 0 0 1 27 3.2zm0 3.6a5.4 5.4 0 0 1 3.8 1.6L27 12l-3.8-3.6A5.4 5.4 0 0 1 27 6.8z"/><rect x="37" y="1" width="15" height="10" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="39" y="3" width="10" height="6" rx="1.2"/></svg></span>
    </div>`;

  function toast(msg){
    const el = screen.querySelector('.pm-toast'); if(!el) return;
    el.textContent = msg; el.classList.add('pm-on');
    clearTimeout(toastT); toastT = setTimeout(()=>{ const e=screen.querySelector('.pm-toast'); if(e) e.classList.remove('pm-on'); }, 1900);
  }
  const api = { go, refresh:()=>render(true), later, toast };

  function applyTheme(t){
    const map = {bg:'--ui-bg',card:'--ui-card',card2:'--ui-card2',ink:'--ui-ink',mute:'--ui-mute',acc:'--ui-acc',line:'--ui-line',onAcc:'--ui-on-acc'};
    Object.keys(map).forEach(k=>screen.style.removeProperty(map[k]));
    if(t) Object.entries(t).forEach(([k,v])=>map[k] && screen.style.setProperty(map[k], v));
  }

  function go(id){
    if(!proto || !proto.screens[id]) return;
    cur = id; render(false);
  }
  function render(keep){
    clearTimers();
    const sc = proto.screens[cur];
    const old = screen.querySelector('.ui-view');
    const scrollTop = keep && old ? old.scrollTop : 0;
    const light = sc.light !== undefined ? sc.light : proto.light;
    const pendingToast = screen.querySelector('.pm-toast.pm-on');
    const toastText = keep && pendingToast ? pendingToast.textContent : '';
    screen.innerHTML = chrome(light) +
      `<div class="ui-view ${keep?'':'ui-enter'}">${sc.render(S)}</div>` +
      `<div class="pm-homebar ${light?'pm-light':''}"></div><div class="pm-toast" role="status" aria-live="polite"></div>`;
    const view = screen.querySelector('.ui-view');
    // bars that must stay pinned to the phone (not scroll with the content)
    view.querySelectorAll(':scope > .ui-tabbar, :scope > .ui-bottom, :scope > .ui-composer').forEach(el=>view.after(el));
    if(keep){ view.scrollTop = scrollTop; if(toastText){ const t=screen.querySelector('.pm-toast'); t.textContent=toastText; t.classList.add('pm-on'); } }
    if(sc.enter) sc.enter(S, api);
    panel.querySelectorAll('.pm-it[data-s]').forEach(b=>b.classList.toggle('pm-on', b.dataset.s===cur));
    if(proto.views){ // views: [label, startScreen, [screens that belong to this view]]
      const active = proto.views.find(v=>v[2] && v[2].includes(cur)) || proto.views[0];
      panel.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('pm-on', b.dataset.view===active[1]));
    }
    const list = panel.querySelector('.pm-list'), on = panel.querySelector('.pm-it.pm-on');
    if(list && on && list.scrollHeight > list.clientHeight){
      const t = on.offsetTop - list.offsetTop;
      if(t < list.scrollTop || t > list.scrollTop + list.clientHeight - 44) list.scrollTop = t - 60;
    }
  }

  /* clicks inside the phone */
  screen.addEventListener('click', e=>{
    if(!proto) return;
    const g = e.target.closest('[data-go]');
    if(g && screen.contains(g)){ e.preventDefault(); go(g.dataset.go); return; }
    const a = e.target.closest('[data-act]');
    if(a && screen.contains(a)){ e.preventDefault(); const fn = proto.actions && proto.actions[a.dataset.act]; if(fn) fn(S, api, a.dataset.v, a); }
  });
  screen.addEventListener('submit', e=>{
    if(!proto) return;
    e.preventDefault();
    const f = e.target.closest('[data-form]'); const fn = f && proto.forms && proto.forms[f.dataset.form];
    if(fn) fn(S, api, f);
  });
  screen.addEventListener('input', e=>{
    if(!proto || !proto.inputs) return;
    const fn = proto.inputs[e.target.id]; if(fn) fn(S, api, e.target);
  });

  /* ---------- builders ---------- */
  function buildIntro(d, card){
    const stack = card ? [...card.querySelectorAll('.proj-stack span')].map(s=>s.textContent.trim()).slice(0,2) : [];
    let meta = [];
    if(d.type==='prototype'){ const p=PROTOTYPES[d.prototype]; meta=[screensOf(p).length+' screens', p.flows.length+' flows', 'Clickable prototype']; }
    else if(d.type==='video') meta=['Video walkthrough'];
    else if(d.type==='app') meta=[...(d.meta||[]), 'Clickable prototype'];
    else meta=['Interactive prototype'];
    if(stack.length) meta.push(stack.join(' · '));
    intro.innerHTML = `<div class="pm-logo" aria-hidden="true">${d.logo||'📱'}</div>
      <h3 class="pm-name" id="pmTitle">${d.name||''}</h3>
      ${d.tagline?`<div class="pm-tag">${d.tagline}</div>`:''}
      ${d.about?`<p class="pm-about">${d.about}</p>`:''}
      <div class="pm-meta">${meta.map(m=>`<span>${m}</span>`).join('')}</div>
      <div class="pm-ctas">
        ${d.repo?`<a class="pm-btn pm-ghost" href="${d.repo}" target="_blank" rel="noopener noreferrer">${d.repoLabel||'View on GitHub'} <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M7 17L17 7M17 7H8M17 7V16"/></svg></a>`:''}
        <a class="pm-btn pm-primary" href="${BOOK_CALL_URL}" target="_blank" rel="noopener noreferrer">Build an app like this →</a>
      </div>`;
  }
  const panelHead = (d, sub, btn) => `<div class="pm-ph"><div class="pm-row"><div class="pm-ic" aria-hidden="true">${d.logo||'📱'}</div>
      <div style="min-width:0"><b>${d.name||''}</b><small>${sub}</small></div>${btn||''}</div>`;

  function openPrototype(d){
    proto = PROTOTYPES[d.prototype]; S = proto.init();
    applyTheme(proto.theme);
    const all = screensOf(proto);
    panel.innerHTML = panelHead(d, 'Clickable prototype', '<button class="pm-restart" data-pm="restart">↻ Restart</button>') +
      `<p class="pm-hint">Tap through the phone like a real app, or jump to any screen below.</p>
      ${proto.views?`<div class="pm-seg"><span>View as</span><div>${proto.views.map(([l,s],i)=>`<button data-view="${s}" class="${i?'':'pm-on'}">${l}</button>`).join('')}</div></div>`:''}
      </div>
      <div class="pm-list">${proto.flows.map(f=>`<div class="pm-flow">${f.name}</div><div class="pm-items">${f.screens.map(s=>`<button class="pm-it" data-s="${s}"><em>${String(all.indexOf(s)+1).padStart(2,'0')}</em>${proto.screens[s].label}</button>`).join('')}</div>`).join('')}</div>
      <div class="pm-pf"><span><kbd>←</kbd> <kbd>→</kbd> step through screens</span><span><kbd>R</kbd> restart</span><span><kbd>Esc</kbd> close</span></div>`;
    go(proto.start);
  }

  function openVideo(d){
    proto = null; applyTheme(null);
    const ch = Array.isArray(d.chapters) ? d.chapters : [];
    screen.innerHTML = `<div class="pm-island"></div>
      <video class="pm-video" id="pmVideo" src="${d.src}" ${d.poster?`poster="${d.poster}"`:''} autoplay muted loop playsinline preload="metadata"></video>
      <div class="pm-homebar pm-light"></div>`;
    panel.innerHTML = panelHead(d, 'Video walkthrough', '<button class="pm-restart" data-pm="replay">↻ Replay</button>') +
      `<p class="pm-hint">Watch the real app in action${ch.length?'. Jump to any part of the flow below.':'.'}</p>
      <div class="pm-seg"><span>Sound</span><div><button data-mute="1" class="pm-on">Off</button><button data-mute="0">On</button></div></div></div>
      <div class="pm-list">${ch.length?`<div class="pm-flow">Chapters</div><div class="pm-items pm-one">${ch.map(([t,s],i)=>`<button class="pm-it ${i?'':'pm-on'}" data-t="${Number(s)||0}"><em>${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}</em>${t}</button>`).join('')}</div>`:''}</div>
      <div class="pm-pf"><span><kbd>Space</kbd> play / pause</span><span><kbd>Esc</kbd> close</span></div>`;
    const v = document.getElementById('pmVideo');
    v.addEventListener('error', ()=>{
      screen.insertAdjacentHTML('beforeend', `<div class="pm-msg"><b>Video not found</b><span>Check that this file is uploaded to your repo:</span><code>${pmEsc(d.src)}</code></div>`);
    });
    if(ch.length) v.addEventListener('timeupdate', ()=>{
      let a=0; ch.forEach(([,s],i)=>{ if(v.currentTime >= s) a=i; });
      panel.querySelectorAll('.pm-it[data-t]').forEach((b,i)=>b.classList.toggle('pm-on', i===a));
    });
    const p = v.play(); if(p && p.catch) p.catch(()=>{});
  }

  function embedUrl(src){
    try{
      const u = new URL(src, location.href);
      if(/(^|\.)figma\.com$/.test(u.hostname) && !u.pathname.startsWith('/embed')){
        if(/^\/proto\//.test(u.pathname)){
          if(!u.searchParams.has('hide-ui')) u.searchParams.set('hide-ui','1');
          if(!u.searchParams.has('scaling')) u.searchParams.set('scaling','contain');
        }
        return 'https://www.figma.com/embed?embed_host=share&url=' + encodeURIComponent(u.toString());
      }
      return u.toString();
    }catch(_){ return src; }
  }
  function openEmbed(d){
    proto = null; applyTheme(null);
    screen.innerHTML = `<iframe class="pm-iframe" src="${embedUrl(d.src)}" title="${pmEsc(d.name||'Prototype')}" allowfullscreen></iframe>`;
    panel.innerHTML = panelHead(d, 'Interactive prototype', '') +
      `<p class="pm-hint">Click and scroll inside the phone to try the app. It may take a few seconds to load.</p>
      <a class="pm-open-link" href="${d.src}" target="_blank" rel="noopener noreferrer">Open full screen ↗</a></div>
      <div class="pm-list"></div><div class="pm-pf"><span><kbd>Esc</kbd> close</span></div>`;
  }

  /* ---------- full web app inside the phone (type:'app') ----------
     The app lives in its own folder and tells this popup which screens it has,
     so the screen list, Restart and the arrow keys work like the built-in ones. */
  let webApp = null;
  const askApp = m => { const f = screen.querySelector('.pm-iframe'); if(webApp && f && f.contentWindow) f.contentWindow.postMessage({pmApp:1, ...m}, location.origin); };
  function goApp(id){
    askApp({go:id});
    if(window.innerWidth<=1020) phoneWrap.scrollIntoView({behavior:'smooth', block:'center'});
  }
  function openApp(d){
    proto = null; applyTheme(null);
    webApp = { ids:[], cur:'' };
    screen.innerHTML = `<iframe class="pm-iframe" style="background:${pmEsc(d.bg||'#000')}" src="${pmEsc(d.src)}" title="${pmEsc(d.name||'Prototype')}"></iframe>` +
      `<div class="pm-app-bar">${chrome(false)}</div><div class="pm-homebar"></div>`;
    panel.innerHTML = panelHead(d, 'Clickable prototype', '<button class="pm-restart" data-pm="restart-app">↻ Restart</button>') +
      `<p class="pm-hint">Tap through the phone like a real app, or jump to any screen below.</p>
      <a class="pm-open-link" href="${pmEsc(d.src)}" target="_blank" rel="noopener noreferrer">Open full screen ↗</a></div>
      <div class="pm-list"></div>
      <div class="pm-pf"><span><kbd>←</kbd> <kbd>→</kbd> step through screens</span><span><kbd>R</kbd> restart</span><span><kbd>Esc</kbd> close</span></div>`;
    screen.querySelector('.pm-iframe').addEventListener('load', ()=>askApp({hello:1}));
  }
  /* a film plays sideways: turn the whole phone, like a real hand would (wide screens only) */
  let turned = false;
  function turnPhone(on){
    const p = phoneWrap.querySelector('.pm-phone'), k0 = parseFloat(phoneWrap.style.getPropertyValue('--pm-s')) || 1;
    if(!on || window.innerWidth <= 1020){ if(turned){ turned = false; modal.classList.remove('pm-turned'); p.style.transform = `translate(0px,0px) rotate(0deg) scale(${k0})`; setTimeout(()=>{ if(!turned) p.style.transform = ''; }, 850); } return; }
    const left = 28, right = panel.offsetLeft - 28, k = Math.min(1.5, (right - left)/620, (modal.clientHeight - 60)/300);
    const cx = (left + right)/2 - phoneWrap.offsetLeft, cy = modal.clientHeight/2 - phoneWrap.offsetTop;
    if(!turned){ p.style.transform = `translate(0px,0px) rotate(0deg) scale(${k0})`; p.getBoundingClientRect(); }
    turned = true; modal.classList.add('pm-turned');
    p.style.transform = `translate(${cx - 310*k}px,${cy + 150*k}px) rotate(-90deg) scale(${k})`;
  }
  window.addEventListener('resize', ()=>{ if(turned) turnPhone(true); });
  function appKey(key){
    if(!webApp) return false;
    const i = webApp.ids.indexOf(webApp.cur), n = webApp.ids.length;
    if(key==='ArrowRight' && n) goApp(webApp.ids[Math.min(n-1, i+1)]);
    else if(key==='ArrowLeft' && n) goApp(webApp.ids[Math.max(0, i-1)]);
    else if(key==='r' || key==='R') askApp({restart:1});
    else return false;
    return true;
  }
  window.addEventListener('message', e=>{
    const f = screen.querySelector('.pm-iframe'), m = e.data;
    if(!webApp || !f || e.origin!==location.origin || e.source!==f.contentWindow || !m || m.pmApp!==1) return;
    if(m.key){ if(m.key==='Escape') close(); else appKey(m.key); return; }
    if(Array.isArray(m.flows) && !webApp.ids.length){
      webApp.ids = m.flows.flatMap(([,l])=>l.map(x=>x[0]));
      panel.querySelector('.pm-list').innerHTML = m.flows.map(([name,l])=>`<div class="pm-flow">${pmEsc(name)}</div><div class="pm-items">${l.map(([id,label])=>`<button class="pm-it" data-app="${pmEsc(id)}"><em>${String(webApp.ids.indexOf(id)+1).padStart(2,'0')}</em>${pmEsc(label)}</button>`).join('')}</div>`).join('');
    }
    if(m.turn !== undefined){ modal.classList.toggle('pm-film', !!m.turn); turnPhone(m.turn); }
    if(m.at !== undefined){
      if(webApp.ids.includes(m.at)) webApp.cur = m.at;
      screen.querySelectorAll('.pm-sbar,.pm-homebar').forEach(x=>x.classList.toggle('pm-light', !!m.dark));
      let on = null;
      panel.querySelectorAll('.pm-it[data-app]').forEach(b=>{ const y = b.dataset.app===m.at; b.classList.toggle('pm-on', y); if(y) on = b; });
      const list = panel.querySelector('.pm-list');
      if(on && list.scrollHeight > list.clientHeight){
        const t = on.offsetTop - list.offsetTop;
        if(t < list.scrollTop || t > list.scrollTop + list.clientHeight - 44) list.scrollTop = t - 60;
      }
    }
  });

  /* ---------- open / close ---------- */
  let closing = 0;
  function open(d, card){
    clearTimeout(closing); screen.innerHTML = '';
    modal.classList.remove('pm-film'); turnPhone(false); webApp = null; demo = d; lastFocus = card || document.activeElement;
    modal.style.setProperty('--pm-accent', d.accent || '#00E5FF');
    buildIntro(d, card);
    if(d.type==='prototype') openPrototype(d);
    else if(d.type==='video') openVideo(d);
    else if(d.type==='app') openApp(d);
    else openEmbed(d);
    overlay.classList.add('pm-show'); overlay.setAttribute('aria-hidden','false');
    fitPhone();
    document.documentElement.style.overflow='hidden'; document.body.style.overflow='hidden';
    modal.scrollTop = 0;
    requestAnimationFrame(()=>{ overlay.classList.add('pm-in'); closeBtn.focus({preventScroll:true}); });
  }
  function close(){
    if(!overlay.classList.contains('pm-show')) return;
    clearTimers(); clearTimeout(toastT); turnPhone(false);
    overlay.classList.remove('pm-in'); overlay.setAttribute('aria-hidden','true');
    document.documentElement.style.overflow=''; document.body.style.overflow='';
    const v = document.getElementById('pmVideo'); if(v){ v.pause(); }
    closing = setTimeout(()=>{ if(!overlay.classList.contains('pm-in')){ overlay.classList.remove('pm-show'); screen.innerHTML=''; proto=null; webApp=null; demo=null; } }, 320);
    if(lastFocus && lastFocus.focus) lastFocus.focus({preventScroll:true});
  }
  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', e=>{ if(e.target===overlay) close(); });

  /* side panel */
  panel.addEventListener('click', e=>{
    const it = e.target.closest('.pm-it');
    if(it && it.dataset.s){ go(it.dataset.s); return; }
    const v = document.getElementById('pmVideo');
    if(it && it.dataset.t !== undefined){ if(v){ v.currentTime = Number(it.dataset.t); v.play().catch(()=>{}); } panel.querySelectorAll('.pm-it[data-t]').forEach(b=>b.classList.toggle('pm-on', b===it)); return; }
    if(it && it.dataset.app){ goApp(it.dataset.app); return; }
    const b = e.target.closest('[data-pm]');
    if(b && b.dataset.pm==='restart-app'){ askApp({restart:1}); return; }
    if(b && b.dataset.pm==='restart' && proto){ S = proto.init(); go(proto.start); return; }
    if(b && b.dataset.pm==='replay' && v){ v.currentTime = 0; v.play().catch(()=>{}); return; }
    const view = e.target.closest('[data-view]'); if(view && proto){ go(view.dataset.view); return; }
    const mute = e.target.closest('[data-mute]');
    if(mute){ panel.querySelectorAll('[data-mute]').forEach(x=>x.classList.toggle('pm-on', x===mute)); if(v){ v.muted = mute.dataset.mute==='1'; if(!v.muted) v.play().catch(()=>{}); } }
  });

  /* keyboard */
  document.addEventListener('keydown', e=>{
    if(!overlay.classList.contains('pm-show')) return;
    if(e.key==='Escape'){ e.preventDefault(); close(); return; }
    const tag = (e.target.tagName||'').toLowerCase();
    if(tag==='input' || tag==='textarea' || e.target.isContentEditable) return;
    if(e.key==='Tab'){ // keep focus inside the popup
      const f = [...modal.querySelectorAll('a[href],button:not([disabled]),input,iframe,video,[tabindex]:not([tabindex="-1"])')].filter(x=>x.offsetParent!==null);
      if(f.length){ const first=f[0], last=f[f.length-1];
        if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
        else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); } }
      return;
    }
    if(webApp){ if(!e.metaKey && !e.ctrlKey && appKey(e.key)) e.preventDefault(); return; }
    if(proto){
      const all = screensOf(proto), i = all.indexOf(cur);
      if(e.key==='ArrowRight'){ e.preventDefault(); go(all[Math.min(all.length-1, i+1)]); }
      else if(e.key==='ArrowLeft'){ e.preventDefault(); go(all[Math.max(0, i-1)]); }
      else if(e.key==='r' || e.key==='R'){ if(e.metaKey||e.ctrlKey) return; S = proto.init(); go(proto.start); }
    } else if(e.key===' '){
      const v = document.getElementById('pmVideo');
      if(v){ e.preventDefault(); v.paused ? v.play().catch(()=>{}) : v.pause(); }
    }
  });

  /* ---------- hook up the project cards ---------- */
  document.querySelectorAll('.proj-card[data-demo]').forEach(card=>{
    const d = PROJECT_DEMOS[card.dataset.demo];
    if(!isReady(d)) return;
    const isVideo = d.type==='video';
    const label = isVideo ? 'Watch demo' : 'Try it live';
    card.classList.add('pm-has-demo');
    card.setAttribute('tabindex','0');
    card.setAttribute('role','button');
    card.setAttribute('aria-label', `${label}: ${d.name||'project'}`);
    const imgBox = card.querySelector('.project-image');
    if(imgBox){
      imgBox.insertAdjacentHTML('beforeend',
        `<span class="pm-badge ${isVideo?'pm-badge-video':''}"><i></i>${label}</span><span class="pm-play" aria-hidden="true"><span>${PM_ICON.play}</span></span>`);
    }
    const link = card.querySelector('.proj-link');
    if(link){
      const row = document.createElement('div'); row.className = 'pm-card-actions';
      link.parentNode.insertBefore(row, link);
      row.insertAdjacentHTML('beforeend', `<button type="button" class="pm-card-cta">${PM_ICON.play}${isVideo?'Watch demo':'Try prototype'}</button>`);
      row.appendChild(link);
    }
    card.addEventListener('click', e=>{ if(e.target.closest('a')) return; open(d, card); });
    card.addEventListener('keydown', e=>{ if((e.key==='Enter'||e.key===' ') && e.target===card){ e.preventDefault(); open(d, card); } });
  });
})();
