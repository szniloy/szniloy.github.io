/* Everything that is not 3D: the app card, project list, build steps and contact word. */
{
const $ = id => document.getElementById(id), root = document.documentElement;
const icon = {
  rondo: ['#f2b72a', '<path fill="#2a0f20" d="M12 5.200a1.300 1.300 0 0 1 .9 2.200 7.500 7.500 0 0 1 6.600 7.400h-15a7.500 7.500 0 0 1 6.600-7.400 1.300 1.300 0 0 1 .9-2.200ZM3.500 16.200h17v2.300h-17z"/>'],
  coffee: ['#4a2210', '<path fill="#f0a549" d="M4.500 8h12.200v1.400h1a3 3 0 0 1 0 6h-1.300A5.300 5.300 0 0 1 11.500 18.500H9.700A5.200 5.200 0 0 1 4.500 13.300Zm12.200 3.300v2.200h.9a1.100 1.100 0 0 0 0-2.200ZM8 3.500h1.700v3H8Zm3.700 0h1.700v3h-1.700Z"/>'],
  tautline: ['#e2738f', '<path fill="none" stroke="#fff4e8" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 4v7a7 7 0 0 0 14 0V4M12 18v3"/>'],
  daylong: ['#8fc0ea', '<path fill="#15202b" d="M12 4.300 21 11.600l-1.400 1.700-1.100-.9V19.500a.8.8 0 0 1-.8.8H14.300v-5.200H9.700v5.200H6.300a.8.8 0 0 1-.8-.8v-7.100l-1.100.9L3 11.600Z"/>'],
  filmglade: ['#7fd1cc', '<g fill="none" stroke="#0b2226" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V11a8 8 0 0 1 16 0v9"/><path fill="#0b2226" d="M10 10.500v6l5-3z"/></g>'],
  books: ['#e06a26', '']
};
const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${icon[k][1]}</svg>`;
const apps = [
  { k: 'rondo', demo: 'rondo', name: 'Rondo', text: 'Order dinner by spinning the table, or book a real one.', code: 'https://github.com/szniloy/rondo-food-app-v2', img: 'rondo-app.jpg', ink: '#2a0f20' },
  { k: 'tautline', demo: 'tautline', name: 'Tautline', text: 'Every chat is a cord. Pull one to talk, tie a knot to remember.', code: 'https://github.com/szniloy/app_chat', img: 'tautline-app.jpg', ink: '#2b0a1a' },
  { k: 'daylong', demo: 'daylong', name: 'Daylong', text: 'Walk through a home and watch its light change, before you buy it.', code: 'https://github.com/szniloy/daylong-real-estate-app', img: 'daylong-app.jpg', ink: '#15202b' },
  { k: 'coffee', demo: 'coffee', name: 'Stampuccino', text: 'Order ahead and earn a stamp with every coffee.', img: 'stampuccino-app.jpg', video: 1 },
  { k: 'filmglade', demo: 'filmglade', name: 'Filmglade', text: 'Every film is a small world. Step inside one, or watch with friends.', img: 'filmglade-app.jpg', ink: '#0b2226' },
  { k: 'books', name: 'Book Store', text: 'Browse the shelves, fill a cart and check out.', code: 'https://github.com/szniloy/book_store_app', img: 'book-store-app.jpg' }
];
const openDemo = k => document.querySelector(`#cards [data-demo="${k}"]`).click();

/* project list */
$('list').innerHTML = apps.map((a, i) => {
  const inner = `<img src="resources/images/${a.img}" alt="" loading="lazy"><b>${a.name}</b><span>${a.text}</span><em style="--c:${icon[a.k][0]};--k:${a.ink || '#fff'}">${a.demo ? (a.video ? 'Watch the app' : 'Try the app') : a.code ? 'See the code' : 'Ask about it'}</em>`;
  return `<li data-i="${i}">${a.demo ? `<button data-demo-open="${a.demo}">${inner}</button>` : `<a class="row" href="${a.code || '#contact'}">${inner}</a>`}</li>`;
}).join('');
document.addEventListener('click', e => { const b = e.target.closest('[data-demo-open]'); if (b) openDemo(b.dataset.demoOpen); });

/* the picture that follows the mouse */
const peek = $('peek'), list = $('list'); let px = 0, py = 0, x = 0, y = 0, run = false;
const follow = () => { x += (px - x) * .14; y += (py - y) * .14; peek.style.transform = `translate3d(${x - 150}px,${y - 150}px,0) rotate(${Math.max(-9, Math.min(9, (px - x) * .06))}deg)`; if (run || Math.abs(px - x) > .5) requestAnimationFrame(follow); };
list.addEventListener('pointerover', e => { const li = e.target.closest('li'); if (li && e.pointerType === 'mouse') { peek.src = 'resources/images/' + apps[li.dataset.i].img; peek.classList.add('on'); if (!run) { run = true; x = px = e.clientX + 190; y = py = e.clientY; follow(); } } });
list.addEventListener('pointermove', e => { px = Math.min(innerWidth - 170, e.clientX + 190); py = e.clientY; }, { passive: true });
list.addEventListener('pointerleave', () => { run = false; peek.classList.remove('on'); });

/* the app card over the 3D worlds */
let now = -1;
const card = () => {
  const w = +root.dataset.world, on = w >= 1 && w % 1 === 0; $('dock').classList.toggle('on', on);
  if (!on || w === now) return; now = w; const a = apps[w - 1];
  $('dIco').innerHTML = svg(a.k); $('dIco').style.setProperty('--c', icon[a.k][0]); $('dName').textContent = a.name; $('dText').textContent = a.text;
  $('dOpen').textContent = a.video ? 'Watch the app' : 'Try the app'; $('dOpen').dataset.demoOpen = a.demo; $('dCode').hidden = !a.code; $('dCode').style.display = a.code ? '' : 'none'; if (a.code) $('dCode').href = a.code;
};
root.dataset.world = 0; const watch = new MutationObserver(card); watch.observe(root, { attributes: true, attributeFilter: ['data-world'] });

/* how it works: the phone follows the step you are reading */
document.querySelectorAll('.note .ico').forEach(n => { n.innerHTML = svg('rondo'); n.style.setProperty('--c', icon.rondo[0]); });
$('apps').innerHTML = ['rondo', 'tautline', 'daylong', 'coffee', 'filmglade'].map(k => `<span class="ico" style="--c:${icon[k][0]}">${svg(k)}</span>`).join('');
const steps = [...$('steps').children], scr = [...document.querySelectorAll('.scr')], bp = $('buildPhone'); let step = -1, queued = false;
const readSteps = () => {
  queued = false; const mid = innerHeight * .52; let best = 0, dist = 1e9;
  if ($('how').getBoundingClientRect().top > innerHeight * 1.2) { if (step < 0) set(0); return; }
  steps.forEach((s, i) => { const r = s.getBoundingClientRect(), d = Math.abs((r.top + r.bottom) / 2 - mid); if (d < dist) { dist = d; best = i; } });
  const r = steps[2].getBoundingClientRect(); bp.style.setProperty('--w', Math.min(1, Math.max(0, (mid + innerHeight * .16 - (r.top + r.bottom) / 2) / (innerHeight * .34)))); set(best);
};
const set = i => { if (i === step) return; step = i; steps.forEach((s, n) => s.classList.toggle('on', n === i)); scr.forEach(s => s.classList.toggle('on', +s.dataset.s === i)); };
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(readSteps); } }, { passive: true }); readSteps();

/* the name again at the end, and this time the phone is ringing */
const path = (ch, k, ox) => {
  const P = q => `${(q[0] * k + ox).toFixed(1)} ${((1 - q[1]) * k).toFixed(1)}`; let d = '';
  for (const [c, q] of LETTERS[ch]) {
    if (c === 'moveTo') d += 'M' + P(q[0]); else if (c === 'lineTo') d += 'L' + P(q[0]); else if (c === 'closePath') d += 'Z'; else if (c === 'curveTo') d += 'C' + q.map(P).join(' ');
    else for (let i = 0; i < q.length - 1; i++) { const e = i === q.length - 2 ? q[i + 1] : [(q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2]; d += 'Q' + P(q[i]) + ' ' + P(e); }
  }
  return d;
};
const ext = ch => { const xs = LETTERS[ch].flatMap(c => c[1].map(p => p[0])); return [Math.min(...xs), Math.max(...xs)]; };
{ const k = 220, gap = 13, pw = 105; let o = 0, out = '';
  for (const ch of ['N', 'I', 'L', 'O', 'Y']) {
    if (ch === 'I') { out += `<g class="p"><rect x="${o}" y="0" width="${pw}" height="${k}" rx="17" fill="#120710"/><rect x="${o + 5}" y="5" width="${pw - 10}" height="${k - 10}" rx="13" fill="#157a45"/><rect x="${o + 36}" y="12" width="33" height="9" rx="4.500" fill="#120710"/><circle cx="${o + pw / 2}" cy="78" r="21" fill="#fff"/><path transform="translate(${o + pw / 2 - 13} 65) scale(.092)" fill="#157a45" d="M0 250 66 95l118 118 0 37h-60L74 200l-18 50zM80 62h50l70 80 34-80h48l-70 172z"/><text x="${o + pw / 2}" y="123" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">Niloy</text><text x="${o + pw / 2}" y="139" text-anchor="middle" fill="#d3f0df" font-size="10">is calling</text><circle cx="${o + 30}" cy="184" r="14" fill="#e8483c"/><circle cx="${o + pw - 30}" cy="184" r="14" fill="#38cf6b"/>${[[o + 30, 0], [o + pw - 30, -135]].map(([cx, turn]) => `<path transform="translate(${cx} 184) rotate(${turn}) scale(.74) translate(-12 -11.8)" fill="#fff" d="M12 9.5c-1.6 0-3.1.3-4.5.7v2.9c0 .4-.2.7-.6.9-1 .5-1.9 1.1-2.7 1.8-.4.4-1 .3-1.3-.1L.6 13.5c-.4-.4-.4-1 0-1.3C3.6 9.2 7.6 7.5 12 7.5s8.4 1.7 11.4 4.7c.4.4.4 1 0 1.3l-2.3 2.3c-.4.4-1 .4-1.3 0-.8-.7-1.7-1.3-2.7-1.8-.3-.1-.6-.5-.6-.9v-2.9c-1.4-.4-2.9-.7-4.5-.7z"/>`).join('')}</g>`; o += pw + gap; continue; }
    const [a, b] = ext(ch); out += `<path class="l" d="${path(ch, k, o - a * k)}"/>`; o += (b - a) * k + (ch === 'O' ? 0 : gap);
  }
  $('word').innerHTML = out; $('word').setAttribute('viewBox', `0 -4 ${o - gap} 228`);
}
$('copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText('mdniloy.dev@gmail.com'); $('copy').textContent = 'Copied'; } catch { $('copy').textContent = 'Select and copy'; } setTimeout(() => $('copy').textContent = 'Copy', 1800); });

/* the copyright year moves on by itself, starting from 2027 */
$('year').textContent = Math.max(2027, new Date().getFullYear());
}
