// The wall behind everything: colours, finishes, any custom colour, or your own photo.
import { toHsv, toHex } from './studio.js';
export const WALLS = [['rosa', 'Rosa', '#E2738F'], ['clay', 'Clay', '#D9633F'], ['moss', 'Moss', '#8C9F62'], ['night', 'Night', '#2A1730'], ['lagoon', 'Lagoon', '#4FB3AB'], ['sky', 'Sky', '#7DB2E0'], ['butter', 'Butter', '#EBC55A'], ['lilac', 'Lilac', '#B99FDC'], ['peach', 'Peach', '#F0A27A'], ['mint', 'Mint', '#92CFAC'], ['sand', 'Sand', '#D9BF9C'], ['stone', 'Stone', '#ABA8A4'], ['paper', 'Paper', '#EBE4D8'], ['cherry', 'Cherry', '#9E2540'], ['navy', 'Navy', '#1B2A4A'], ['forest', 'Forest', '#1C3A2F'], ['cocoa', 'Cocoa', '#47291F'], ['coal', 'Coal', '#25252B']];
export const FINISHES = [['plaster', 'Plaster'], ['linen', 'Linen'], ['brick', 'Brick'], ['tiles', 'Tiles'], ['slats', 'Slats'], ['pegs', 'Pegboard']];
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), lin = v => (v /= 255) <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4);
const lum = h => { const [r, g, b] = rgb(h).map(lin); return .2126 * r + .7152 * g + .0722 * b; }, con = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const hsl = (h, s, l) => { const f = n => { const k = (n + h / 30) % 12, a = s * Math.min(l, 1 - l); return Math.round((l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); };

// every text and surface colour follows from the wall, so any colour stays readable
export function tokens(base) {
  let [h, s, v] = toHsv(base), k = Math.min(1, s * 1.4); const inkL = hsl(h, .5 * k, .115), inkD = hsl(h, .5 * k, .955);
  const dark = con(inkD, base) > con(inkL, base) && lum(base) < .2; let wall = base, n = 0;
  while (con(dark ? inkD : inkL, wall) < 5.4 && n++ < 60) { if (dark) v = Math.max(0, v - .012); else { v = Math.min(1, v + .01); if (v === 1) s = Math.max(0, s - .012); } wall = toHex([h, s, v]); }
  return dark ? { dark, wall, sf: hsl(h, .34 * k, .105), sf2: hsl(h, .3 * k, .17), ink: inkD, mut: hsl(h, .16 * k, .7), on: hsl(h, .34 * k, .105) } : { dark, wall, sf: hsl(h, .85 * k, .978), sf2: hsl(h, .62 * k, .932), ink: inkL, mut: hsl(h, .24 * k, .335), on: hsl(h, .85 * k, .978) };
}
const hexa = (h, a) => `rgba(${rgb(h).join()},${a})`;

export function walls(c) {
  const { S, $, $$, I, VIEW, ACT, E, phone, card, btn, ib, pluck, buzz, toast, back, file, esc } = c;
  S.wall = { k: 'rosa', c: '#E2738F', f: 'plaster', p: null }; S.wt = 'colour'; S.wh = null;
  const VARS = ['--wall', '--sf', '--sf2', '--ink', '--mut', '--on', '--onwall', '--line', '--glass', '--shade'];
  const theme = quick => {
    const w = S.wall, own = ['rosa', 'clay', 'moss', 'night'].includes(w.k) && !w.p; let base = w.c, dark = w.k === 'night';
    if (own) { phone.className = 'w-' + w.k; VARS.forEach(v => phone.style.removeProperty(v)); }
    else { const t = tokens(w.c); base = t.wall; dark = t.dark; phone.className = dark ? 'w-night' : 'w-rosa'; const set = { '--wall': t.wall, '--sf': t.sf, '--sf2': t.sf2, '--ink': t.ink, '--mut': t.mut, '--on': t.on, '--onwall': t.ink, '--line': hexa(t.ink, dark ? .14 : .13), '--glass': hexa(dark ? t.sf2 : t.sf, .7), '--shade': dark ? 'rgba(0,0,0,.6)' : hexa(t.ink, .42) }; for (const k in set) phone.style.setProperty(k, set[k]); }
    S.dark = dark; E()?.paintWall(base, dark, w.f, w.p, quick); const m = $('meta[name=theme-color]'); if (m) m.content = base;
  };
  const name = () => S.wall.p ? 'Your photo' : `${WALLS.find(w => w[0] === S.wall.k)?.[1] || 'Your own colour'}${S.wall.f === 'plaster' ? '' : ', ' + FINISHES.find(f => f[0] === S.wall.f)[1].toLowerCase()}`;
  const thumb = {}; const fin = f => { const k = f + S.wall.c; return thumb[k] ||= E()?.wallPatch(S.wall.p ? '#ABA8A4' : tokens(S.wall.c).wall, f) || ''; };
  const pane = {
    colour: () => `<div class="wc">${WALLS.map(([k, l, h]) => `<button data-a="wall:${k}" aria-pressed="${S.wall.k === k && !S.wall.p}"><i style="background:linear-gradient(118deg,color-mix(in srgb,${h} 80%,#fff) 58%,color-mix(in srgb,${h} 84%,#201018) 60%)"></i>${l}</button>`).join('')}</div>`,
    finish: () => `<div class="wg">${FINISHES.map(([k, l]) => `<button data-a="wfin:${k}" aria-pressed="${S.wall.f === k && !S.wall.p}"><i style="background-image:url(${fin(k)});background-size:cover;height:74px"></i>${l}</button>`).join('')}</div>`,
    custom: () => `<div class="sv" id="wsv"><span class="kb"></span></div><div class="hue" id="whu"><span class="kb"></span></div><input class="inp" id="wx" style="text-transform:uppercase;font-weight:640;min-height:46px" maxlength="7" aria-label="Colour code" autocomplete="off" spellcheck="false">`,
    photo: () => `<div class="wph">${S.wall.p ? `<img src="${esc(S.wall.p)}" alt="Your wall photo">` : `<div class="wpe">${I.photo}<p class="b">Hang your cords on any picture</p><p class="lab mut">We soften it a little, so your chats stay easy to read.</p></div>`}</div><div style="height:12px"></div><div class="seg"><button data-a="wphoto">${S.wall.p ? 'Choose another' : 'Choose a photo'}</button>${S.wall.p ? '<button data-a="wnophoto">Remove</button>' : '<button data-a="wphd">Try the stars</button>'}</div>`,
  };
  const body = () => `<div class="seg">${[['colour', 'Colour'], ['finish', 'Finish'], ['custom', 'Custom'], ['photo', 'Photo']].map(([k, l]) => `<button data-a="wtab:${k}" aria-pressed="${S.wt === k}">${l}</button>`).join('')}</div><div class="pan">${pane[S.wt]()}</div>`;
  const draw = () => { const b = $('#wd'); if (!b) return; const y = $('.pan')?.scrollTop; b.innerHTML = body(); if (y) $('.pan').scrollTop = y; if (S.wt === 'custom') bind(); };
  VIEW.walls = { scene: 'cord', html: () => `<div class="top still">${ib('back', 'back', 'Back')}</div>${card(`<h1 class="title">Wall</h1><div id="wd" style="display:grid;gap:12px">${body()}</div>${btn('back', 'Done')}`)}`, on: () => { if (S.wt === 'custom') bind(); } };
  function bind() {
    S.wh = toHsv(S.wall.c); const sv = $('#wsv'), hu = $('#whu'), hx = $('#wx'); let raf = 0, end;
    const show = typed => { const [h, s, v] = S.wh, col = toHex(S.wh), a = sv.firstChild, b = hu.firstChild; sv.style.background = `linear-gradient(transparent,#000),linear-gradient(90deg,#fff,hsl(${h} 100% 50%))`; a.style.left = s * 100 + '%'; a.style.top = (1 - v) * 100 + '%'; a.style.background = col; b.style.left = h / 3.6 + '%'; b.style.background = `hsl(${h} 100% 50%)`; if (!typed) hx.value = col; };
    const live = typed => { show(typed); S.wall = { ...S.wall, k: 'own', c: toHex(S.wh), p: null }; if (!raf) raf = requestAnimationFrame(() => { raf = 0; theme(1); }); clearTimeout(end); end = setTimeout(() => theme(), 180); };
    const drag = (el, f) => { let on = 0; const at = e => { const q = el.getBoundingClientRect(); f(Math.max(0, Math.min(1, (e.clientX - q.left) / q.width)), Math.max(0, Math.min(1, (e.clientY - q.top) / q.height))); live(); }; el.onpointerdown = e => { on = 1; el.setPointerCapture(e.pointerId); at(e); }; el.onpointermove = e => on && at(e); el.onpointerup = el.onpointercancel = () => { on = 0; pluck(262, .05, .5); }; };
    drag(sv, (x, y) => { S.wh[1] = x; S.wh[2] = 1 - y; }); drag(hu, x => { S.wh[0] = x * 359.9; });
    hx.oninput = () => { const t = hx.value.trim().replace(/^#?/, '#'); if (/^#[0-9a-f]{6}$/i.test(t)) { S.wh = toHsv(t); live(1); } }; show();
  }
  const usePhoto = src => { const i = new Image(); i.onload = () => { const q = document.createElement('canvas'); q.width = q.height = 8; const g = q.getContext('2d'); g.drawImage(i, 0, 0, 8, 8); const d = g.getImageData(0, 0, 8, 8).data, s = [0, 0, 0]; for (let n = 0; n < 256; n++) if (n % 4 < 3) s[n % 4] += d[n]; S.wall = { ...S.wall, k: 'own', c: '#' + s.map(v => Math.round(v / 64).toString(16).padStart(2, '0')).join('').toUpperCase(), p: src }; S.wimg = i; theme(); draw(); pluck(330, .08); }; i.onerror = () => toast('That picture would not open'); i.src = src; };
  Object.assign(ACT, {
    wall: k => { const w = WALLS.find(x => x[0] === k); S.wall = { ...S.wall, k, c: w[2], p: null }; theme(); draw(); pluck(294, .07, .7); buzz(6); }, wfin: f => { S.wall = { ...S.wall, f, p: null }; theme(); draw(); pluck(330, .06, .6); },
    wtab: k => { S.wt = k; if ($('.pan')) $('.pan').scrollTop = 0; draw(); }, wphoto: () => file('image/*', f => usePhoto(URL.createObjectURL(f))), wphd: () => usePhoto('img/stars.webp'), wnophoto: () => { S.wall = { k: 'rosa', c: '#E2738F', f: S.wall.f, p: null }; theme(); draw(); },
  });
  return { theme, name };
}
