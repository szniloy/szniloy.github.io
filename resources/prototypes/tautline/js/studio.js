// The cord studio: ready-made designs, any colour you like, weaves and toggles.
import { patch } from './cord.js';
const COLORS = ['#E8341C', '#FF7A1A', '#F5B816', '#FFE45C', '#A8D13A', '#0E8A5F', '#0B4F3C', '#4CC9B0', '#9BD8E8', '#2E9BE6', '#1F4FE0', '#12305A', '#5B2A86', '#9B5DE5', '#D9A8F0', '#F28BB4', '#E0337A', '#7A1230', '#8A4B2A', '#D9A066', '#F3E3C8', '#FFFFFF', '#B9BDC4', '#6B7280', '#1A1A22', '#C9402E', '#6E8B3D'];
const READY = [['Harbour', '#1F4FE0', '#FFFFFF', 'spiral'], ['Ember', '#E8341C', '#F5B816', 'bands', '#7A1230'], ['Lagoon', '#4CC9B0', '#12305A', 'net', '#FFE45C'], ['Peony', '#F28BB4', '#7A1230', 'half', '#FFFFFF'], ['Night bus', '#1A1A22', '#F5B816', 'dash', '#E8341C'], ['Orchard', '#0E8A5F', '#F3E3C8', 'check', '#FF7A1A'], ['Lilac', '#D9A8F0', '#5B2A86', 'stripe', '#FFFFFF'], ['Mustard', '#D9A066', '#8A4B2A', 'fleck', '#F3E3C8'], ['Regatta', '#FFFFFF', '#E8341C', 'stripe', '#1F4FE0'], ['Moss', '#6E8B3D', '#0B4F3C', 'spiral', '#FFE45C'], ['Ice', '#9BD8E8', '#FFFFFF', 'bands', '#2E9BE6'], ['Coal', '#1A1A22', '#B9BDC4', 'net']];
const WEAVES = [['fleck', 'Fleck'], ['spiral', 'Spiral'], ['check', 'Check'], ['half', 'Diamond'], ['bands', 'Bands'], ['stripe', 'Stripe'], ['net', 'Net'], ['dash', 'Dash'], ['plain', 'Plain']];
const SHAPES = [['ball', 'Ball'], ['pill', 'Pill'], ['bell', 'Bell'], ['ring', 'Ring'], ['stack', 'Stack'], ['drop', 'Drop']];
const FINISH = [['b', 'Second'], ['a', 'Main'], ['white', 'White'], ['black', 'Black'], ['gold', 'Gold'], ['silver', 'Silver']];
const AT = [0, 1, 3], NAMES = ['Main', 'Second', 'Third'];   // where each colour sits in [main, second, weave, third]

export const toHsv = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), M = Math.max(r, g, b), d = M - Math.min(r, g, b); let u = 0; if (d) u = M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [u * 60, M ? d / M : 0, M]; };
export const toHex = ([h, s, v]) => '#' + [5, 3, 1].map(n => { const k = (n + h / 60) % 6; return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255).toString(16).padStart(2, '0'); }).join('').toUpperCase();

export function studio2(c) {
  const { S, ME, $, $$, I, ACT, VIEW, repaint, pluck, buzz, toast, back } = c;
  S.st = 'colour'; S.slot = 0; S.pickr = null; S.fin = 'white';
  const cord = () => ME.design.cords[0], tone = () => ({ a: cord()[0], b: cord()[1], white: '#FFFFFF', black: '#1A1A22', gold: '#D8B26A', silver: '#D9DCE0' }[S.fin]);
  const wear = (k, shape = ME.design.shape) => { while (k.length > 3 && !k.at(-1)) k = k.slice(0, -1); ME.design = { cords: [k], shape, tone: '#FFFFFF' }; ME.design.tone = tone(); ME.design.metal = S.fin === 'gold' ? 1 : S.fin === 'silver' ? 2 : 0; repaint(); };
  const paint = (i, h) => { const k = [...cord()]; k[AT[i]] = h; wear(k); };
  const draw = () => { const p = $('.pan'), y = p?.scrollTop; const e = $('#ed'); if (!e) return; e.innerHTML = editor(); const n = $('.pan'); if (n && y) n.scrollTop = y; if (S.pickr) bind(); };
  const panes = {
    ready: () => `<div class="wg">${READY.map(([n, a, b, w, d], i) => `<button data-a="ready:${i}" aria-pressed="${[a, b, w, d].join() === [...cord(), undefined].slice(0, 4).join()}"><i style="background-image:url(${patch([a, b, w, d], 58)})"></i>${n}</button>`).join('')}</div>`,
    colour: () => {
      const k = cord(), cur = k[AT[S.slot]], slots = `<div class="slots">${NAMES.map((n, i) => `<button data-a="slot:${i}" aria-pressed="${S.slot === i}"><i class="${k[AT[i]] ? '' : 'none'}" style="background:${k[AT[i]] || ''}"></i>${n}</button>`).join('')}</div>`;
      if (S.pickr) return `${slots}<div class="sv" id="sv"><span class="kb"></span></div><div class="hue" id="hue"><span class="kb"></span></div><div class="hx"><input class="inp" id="hx" maxlength="7" aria-label="Colour code" autocomplete="off" spellcheck="false" value="${toHex(S.pickr)}"><button class="btn s" data-a="pickdone">Done</button></div>`;
      const own = cur && !COLORS.includes(cur);
      return `${slots}<div class="cg"><button class="cus" data-a="custom" aria-label="Choose any colour" aria-pressed="${!!own}">${I.plus}</button>${S.slot === 2 ? `<button class="none" data-a="ccol:" aria-label="No third colour" aria-pressed="${!cur}"></button>` : ''}${COLORS.map(h => `<button data-a="ccol:${h}" style="background:${h}" aria-label="${NAMES[S.slot]} colour ${h}" aria-pressed="${h === cur}"></button>`).join('')}</div>`;
    },
    weave: () => `<div class="wg">${WEAVES.map(([w, n]) => { const [a, b, , d] = cord(); return `<button data-a="weave:${w}" aria-pressed="${cord()[2] === w}"><i style="background-image:url(${patch([a, b, w, d], 58)})"></i>${n}</button>`; }).join('')}</div>`,
    toggle: () => `<div class="seg" style="display:grid;grid-template-columns:repeat(3,1fr)">${SHAPES.map(([k, l]) => `<button data-a="shape:${k}" aria-pressed="${k === ME.design.shape}">${l}</button>`).join('')}</div><div class="lab b" style="margin:14px 0 8px">Finish</div><div class="seg" style="display:grid;grid-template-columns:repeat(3,1fr)">${FINISH.map(([k, l]) => `<button data-a="fin:${k}" aria-pressed="${k === S.fin}">${l}</button>`).join('')}</div>`,
  };
  const editor = () => `<div class="seg">${[['ready', 'Ready'], ['colour', 'Colour'], ['weave', 'Weave'], ['toggle', 'Toggle']].map(([k, l]) => `<button data-a="stab:${k}" aria-pressed="${S.st === k}">${l}</button>`).join('')}</div><div class="pan">${panes[S.st]()}</div><button class="btn s t" data-a="surprise">Surprise me</button>`;

  // the custom picker: shade square, hue strip, colour code
  function bind() {
    const sv = $('#sv'), hu = $('#hue'), hx = $('#hx'); if (!sv) return; let raf = 0;
    const show = typed => { const [h, s, v] = S.pickr, col = toHex(S.pickr); sv.style.background = `linear-gradient(transparent,#000),linear-gradient(90deg,#fff,hsl(${h} 100% 50%))`; const a = sv.firstChild, b = hu.firstChild; a.style.left = s * 100 + '%'; a.style.top = (1 - v) * 100 + '%'; a.style.background = col; b.style.left = h / 3.6 + '%'; b.style.background = `hsl(${h} 100% 50%)`; if (!typed) hx.value = col; const dot = $$('.slots i')[S.slot]; dot.className = ''; dot.style.background = col; };
    const live = typed => { show(typed); if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (S.pickr) paint(S.slot, toHex(S.pickr)); }); };
    const drag = (el, f) => { let on = 0; const at = e => { const q = el.getBoundingClientRect(); f(Math.max(0, Math.min(1, (e.clientX - q.left) / q.width)), Math.max(0, Math.min(1, (e.clientY - q.top) / q.height))); live(); }; el.onpointerdown = e => { on = 1; el.setPointerCapture(e.pointerId); at(e); }; el.onpointermove = e => on && at(e); el.onpointerup = el.onpointercancel = () => { on = 0; pluck(330, .05, .5); }; };
    drag(sv, (x, y) => { S.pickr[1] = x; S.pickr[2] = 1 - y; }); drag(hu, x => { S.pickr[0] = x * 359.9; });
    hx.oninput = () => { let t = hx.value.trim().replace(/^#?/, '#'); if (/^#[0-9a-f]{3}$/i.test(t)) t = '#' + [...t.slice(1)].map(x => x + x).join(''); if (/^#[0-9a-f]{6}$/i.test(t)) { S.pickr = toHsv(t); live(1); } };
    hx.onkeydown = e => { if (e.key === 'Enter') ACT.pickdone(); }; show();
  }
  Object.assign(ACT, {
    stab: k => { S.st = k; S.pickr = null; $('.pan').scrollTop = 0; draw(); }, slot: i => { S.slot = +i; if (S.pickr) S.pickr = toHsv(cord()[AT[S.slot]] || '#F5B816'); draw(); },
    ccol: h => { paint(S.slot, h || undefined); draw(); c.E()?.get('me')?.pulse(10); pluck(330, .06, .6); },
    custom: () => { const cur = cord()[AT[S.slot]] || '#F5B816'; S.pickr = toHsv(cur); paint(S.slot, cur); draw(); $('.pan').scrollTop = 0; }, pickdone: () => { S.pickr = null; draw(); },
    weave: w => { const k = [...cord()]; k[2] = w; wear(k); draw(); c.E()?.get('me')?.pulse(8); }, shape: s => { wear([...cord()], s); draw(); }, fin: f => { S.fin = f; wear([...cord()]); draw(); },
    ready: i => { const [, a, b, w, d] = READY[i]; wear([a, b, w, d]); draw(); c.E()?.get('me')?.pulse(12); pluck(392, .08, .8); },
    surprise: () => { const r = l => l[Math.floor(Math.random() * l.length)], a = r(COLORS), lum = h => toHsv(h)[2] * (1 - toHsv(h)[1] * .5), far = o => { for (let i = 0; i < 40; i++) { const x = r(COLORS); if (o.every(y => y !== x && Math.abs(lum(x) - lum(y)) > .16)) return x; } return '#FFFFFF' === a ? '#1A1A22' : '#FFFFFF'; }, b = far([a]); S.pickr = null; S.fin = r(FINISH)[0]; wear([a, b, r(WEAVES.slice(0, 8))[0], Math.random() < .65 ? far([a, b]) : undefined], r(SHAPES)[0]); draw(); c.E()?.get('me')?.pulse(18); buzz(10); [330, 415].forEach((f, i) => setTimeout(() => pluck(f, .08), i * 90)); },
  });
  // leaving the studio without keeping puts the old cord back
  const enter = VIEW.mycord.on; VIEW.mycord.on = () => { S.old ||= [ME.design, S.fin]; S.pickr = null; draw(); enter?.(); };
  const leave = ACT.back; ACT.back = () => { if (S.at === 'mycord' && S.old) { [ME.design, S.fin] = S.old; S.old = null; repaint(); } leave(); };
  VIEW.cord.on = () => { S.pickr = null; };
  return editor;
}
