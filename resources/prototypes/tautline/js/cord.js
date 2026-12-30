// Cord engine: braided cords, knots, toggles and the lit wall behind them.
// Everything is laid out in screen pixels (x right, y down, z towards the viewer).
import * as T from '../vendor/three.module.min.js';
export { T };

const K = 14;            // sides of a cord
const NN = 30;           // control nodes along a cord
const SUB = 8;           // samples between nodes
const MAX = 760;         // most samples a single strand can hold
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- woven sheath textures ---------- */
const TS = 256, CELLS = 8;
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
const FIB = Array.from({ length: 512 }, rnd);
const cell = (u, v) => {
  const p = u * CELLS + v * CELLS, q = u * CELLS - v * CELLS + CELLS * 4;
  const i = Math.floor(p), j = Math.floor(q), over = (i + j) % 2 === 0;
  const fp = p - i - .5, fq = q - j - .5;
  const cross = over ? fp : fq, along = over ? fq : fp;
  const h = Math.sqrt(Math.max(0, 1 - Math.pow(cross * 1.86, 2))) * (.72 + .28 * Math.cos(along * Math.PI));
  const fibre = FIB[((over ? i * 11 : j * 13 + 5) * 8 + Math.floor((cross + .5) * 9)) & 511];
  return { over, i: ((i % 8) + 8) % 8, j: ((j % 8) + 8) % 8, h, fibre };
};
// each weave answers 0 = main, 1 = second, 2 = third (or second), 3 = third (or main)
const PATTERNS = {
  fleck: c => c.over ? (c.i % 4 === 0 ? 1 : c.i % 4 === 2 ? 3 : 0) : 0,
  spiral: c => c.over ? (c.i < 3 ? 1 : c.i > 3 && c.i < 6 ? 3 : 0) : 0,
  half: c => c.over ? 1 : c.j % 4 === 0 ? 3 : 0,
  check: c => c.over ? (c.i % 4 < 2 ? 1 : 0) : (c.j % 4 < 2 ? 2 : 0),
  bands: c => { const k = (c.i - c.j + 8) & 7; return k < 3 ? 1 : k === 5 ? 3 : 0; },
  stripe: c => { const k = (c.i + c.j) & 7; return k < 2 ? 1 : k > 3 && k < 6 ? 2 : 0; },
  net: c => (c.over ? c.i % 4 === 0 : c.j % 4 === 0) ? 1 : ((c.i - c.j + 8) & 7) === 4 && c.over ? 3 : 0,
  dash: c => c.over && c.i % 2 === 0 ? (((c.i - c.j + 8) & 7) < 4 ? 1 : 3) : 0,
  plain: () => 0,
};
const pick = (v, A, B, C) => v === 1 ? B : v === 2 ? C || B : v === 3 ? C || A : A;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const texCache = new Map();
export function sheath(a, b, pat, c3) {
  const key = a + b + pat + (c3 || '');
  if (texCache.has(key)) return texCache.get(key);
  if (texCache.size > 90) { const k = texCache.keys().next().value; texCache.get(k).dispose(); texCache.delete(k); }
  const c = document.createElement('canvas'); c.width = c.height = TS;
  const g = c.getContext('2d'), d = g.createImageData(TS, TS), A = hex(a), B = hex(b), D3 = c3 ? hex(c3) : null, f = PATTERNS[pat];
  for (let y = 0; y < TS; y++) for (let x = 0; x < TS; x++) {
    const k = cell(x / TS, y / TS), C = pick(f(k), A, B, D3);
    const m = (.5 + .5 * Math.pow(k.h, .7)) * (.86 + .22 * k.fibre), o = (y * TS + x) * 4;
    for (let n = 0; n < 3; n++) d.data[o + n] = Math.min(255, C[n] * m + 6 * k.h);
    d.data[o + 3] = 255;
  }
  g.putImageData(d, 0, 0);
  const t = new T.CanvasTexture(c);
  t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  texCache.set(key, t); return t;
}
// a small lit piece of cord as a picture, for the design studio
export function patch([a, b, pat, c3], n = 96) {
  const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), d = g.createImageData(n, n), A = hex(a), B = hex(b), D3 = c3 ? hex(c3) : null, f = PATTERNS[pat];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const k = cell(x / n * .5 + .01, y / n * .5), C = pick(f(k), A, B, D3), l = (.45 + .62 * Math.pow(k.h, .7)) * (.88 + .2 * k.fibre), o = (y * n + x) * 4;
    for (let q = 0; q < 3; q++) d.data[o + q] = Math.min(255, C[q] * l + 14 * k.h * k.h); d.data[o + 3] = 255;
  }
  g.putImageData(d, 0, 0); return c.toDataURL('image/jpeg', .88);
}
let normalTex;
export function weaveNormal() {
  if (normalTex) return normalTex;
  const c = document.createElement('canvas'); c.width = c.height = TS;
  const g = c.getContext('2d'), d = g.createImageData(TS, TS), H = new Float32Array(TS * TS);
  for (let y = 0; y < TS; y++) for (let x = 0; x < TS; x++) { const k = cell(x / TS, y / TS); H[y * TS + x] = k.h + k.fibre * .12; }
  const at = (x, y) => H[((y + TS) % TS) * TS + (x + TS) % TS];
  for (let y = 0; y < TS; y++) for (let x = 0; x < TS; x++) {
    let nx = (at(x - 1, y) - at(x + 1, y)) * 2.6, ny = (at(x, y + 1) - at(x, y - 1)) * 2.6;
    const l = Math.hypot(nx, ny, 1), o = (y * TS + x) * 4;
    d.data[o] = (nx / l * .5 + .5) * 255; d.data[o + 1] = (ny / l * .5 + .5) * 255; d.data[o + 2] = (1 / l * .5 + .5) * 255; d.data[o + 3] = 255;
  }
  g.putImageData(d, 0, 0);
  normalTex = new T.CanvasTexture(c); normalTex.wrapS = normalTex.wrapT = T.RepeatWrapping; normalTex.anisotropy = 8;
  return normalTex;
}

/* ---------- one tube ---------- */
const COS = [], SIN = []; for (let k = 0; k <= K; k++) { COS.push(Math.cos(k / K * 2 * Math.PI)); SIN.push(Math.sin(k / K * 2 * Math.PI)); }
let sharedIndex;
class Strand {
  constructor([a, b, pat, c3]) {
    const n = MAX * (K + 1);
    if (!sharedIndex) {
      const ix = new Uint16Array((MAX - 1) * K * 6); let o = 0;
      for (let i = 0; i < MAX - 1; i++) for (let k = 0; k < K; k++) {
        const p = i * (K + 1) + k, q = p + K + 1;
        ix[o++] = p; ix[o++] = p + 1; ix[o++] = q; ix[o++] = q; ix[o++] = p + 1; ix[o++] = q + 1;
      }
      sharedIndex = new T.BufferAttribute(ix, 1);
    }
    const g = this.g = new T.BufferGeometry();
    this.p = new Float32Array(n * 3); this.n = new Float32Array(n * 3); this.u = new Float32Array(n * 2);
    for (const [k, arr, s] of [['position', this.p, 3], ['normal', this.n, 3], ['uv', this.u, 2]]) g.setAttribute(k, new T.BufferAttribute(arr, s).setUsage(T.DynamicDrawUsage));
    g.setIndex(sharedIndex);
    this.mat = new T.MeshStandardMaterial({ map: sheath(a, b, pat, c3), normalMap: weaveNormal(), normalScale: new T.Vector2(1.1, 1.1), roughness: .82, metalness: 0, side: T.DoubleSide, shadowSide: T.FrontSide });
    this.mesh = new T.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true;
  }
  paint([a, b, pat, c3]) { this.mat.map = sheath(a, b, pat, c3); this.mat.needsUpdate = true; }
  // P: xyz triplets in world space, r: radius, flow: pixels the weave has travelled
  set(P, n, r, flow = 0) {
    const { p, n: N, u } = this; n = Math.min(n, MAX);
    let nx = 0, ny = 0, nz = 1, arc = flow, o = 0, w = 0;
    for (let i = 0; i < n; i++) {
      const a = Math.max(0, i - 1) * 3, b = Math.min(n - 1, i + 1) * 3, c = i * 3;
      let tx = P[b] - P[a], ty = P[b + 1] - P[a + 1], tz = P[b + 2] - P[a + 2];
      const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
      let d = nx * tx + ny * ty + nz * tz; nx -= d * tx; ny -= d * ty; nz -= d * tz;
      let l = Math.hypot(nx, ny, nz); if (l < 1e-4) { nx = ty; ny = -tx; nz = 0; l = Math.hypot(nx, ny) || 1; } nx /= l; ny /= l; nz /= l;
      const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx;
      if (i) arc += Math.hypot(P[c] - P[c - 3], P[c + 1] - P[c - 2], P[c + 2] - P[c - 1]);
      const v = arc / (r * 8.4), rr = i === 0 || i === n - 1 ? r * .55 : r;
      for (let k = 0; k <= K; k++) {
        const x = nx * COS[k] + bx * SIN[k], y = ny * COS[k] + by * SIN[k], z = nz * COS[k] + bz * SIN[k];
        N[o] = x; p[o++] = P[c] + x * rr; N[o] = y; p[o++] = P[c + 1] + y * rr; N[o] = z; p[o++] = P[c + 2] + z * rr;
        u[w++] = k / K; u[w++] = v;
      }
    }
    const g = this.g; g.setDrawRange(0, (n - 1) * K * 6);
    for (const k of ['position', 'normal', 'uv']) { const t = g.attributes[k]; t.clearUpdateRanges(); t.addUpdateRange(0, n * (K + 1) * t.itemSize); t.needsUpdate = true; }
  }
}

/* ---------- overhand knot, as a unit curve ---------- */
const KN = 54, KC = [];
for (let i = 0; i <= KN; i++) {
  const f = i / KN, t = Math.PI + f * 2 * Math.PI, e = Math.min(f, 1 - f) * 2 * Math.PI, w = Math.exp(-Math.pow(e / .62, 2));
  let x = Math.sin(t) + 1.75 * Math.sin(2 * t), y = Math.cos(t) - 1.75 * Math.cos(2 * t) + 2.75 * w - .42, z = -1.05 * Math.sin(3 * t);
  if (f < .5) { x -= 2.3 * w; z += .5 * w; } else { x += 2.3 * w; z -= .5 * w; }
  KC.push([x * .92, y * .92, z]);
}
const smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };

/* ---------- toggles ---------- */
const lathe = pts => new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), 40);
const arcPts = (r, a0, a1, cy = 0, n = 16, cx = 0) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [Math.max(0, cx + r * Math.cos(a)), cy + r * Math.sin(a)]; });
const H = Math.PI / 2;
export const SHAPES = {
  ball: () => new T.SphereGeometry(1, 40, 28),
  pill: () => new T.CapsuleGeometry(.62, 1.15, 12, 32),
  bell: () => lathe([[0, -1.02], [.9, -1.02], [1.02, -.9], [.98, -.7], [.8, -.2], [.6, .45], [.42, .85], [.2, 1.02], [0, 1.05]]),
  drop: () => lathe([...arcPts(.86, -H, .25, -.25), [.55, .45], [.3, .92], [.16, 1.18], [0, 1.22]]),
  stack: () => lathe([[0, -1.05], ...arcPts(.34, -H, H, -.7, 10, .62), ...arcPts(.34, -H, H, 0, 10, .52), ...arcPts(.3, -H, H, .66, 10, .36), [0, .98]]),
  ring: () => new T.TorusGeometry(.78, .3, 20, 48),
};

const CAP = new T.LatheGeometry([[0, -.5], [.92, -.5], [1, -.42], [1, .42], [.92, .5], [0, .5]].map(p => new T.Vector2(...p)), 36);

/* ---------- one cord (1 to 5 strands) ---------- */
class Cord {
  constructor(eng, id, d) {
    this.e = eng; this.id = id; this.grp = new T.Group(); eng.scene.add(this.grp);
    this.nodes = new Float32Array(NN * 3); this.from = new Float32Array(NN * 3); this.last = new Float32Array(NN * 3);
    this.t0 = 0; this.state = 'off'; this.waves = []; this.vib = 0; this.R = 10; this.tail = [0, 0]; this.grp.visible = false;
    this.design(d);
  }
  design(d) {
    this.d = d;
    if (this.strands && this.strands.length === d.cords.length) this.strands.forEach((s, i) => s.paint(d.cords[i]));
    else {
      this.strands?.forEach(s => { this.grp.remove(s.mesh); s.g.dispose(); });
      this.strands = d.cords.map(c => new Strand(c)); this.strands.forEach(s => this.grp.add(s.mesh));
    }
    if (this.tog) this.grp.remove(this.tog);
    this.tog = new T.Mesh(SHAPES[d.shape](), new T.MeshPhysicalMaterial({ color: d.metal === 2 ? '#d9dce0' : d.metal ? '#d8b26a' : d.tone, roughness: d.metal ? .26 : .38, metalness: d.metal ? 1 : 0, clearcoat: d.metal ? 0 : .7, clearcoatRoughness: .22 }));
    this.tog.castShadow = this.tog.receiveShadow = true; this.grp.add(this.tog);
    if (this.cap) this.grp.remove(this.cap);   // the sleeve that joins cord and toggle
    this.cap = new T.Mesh(CAP, this.tog.material); this.cap.castShadow = this.cap.receiveShadow = true; this.grp.add(this.cap);
  }
  pulse(A = 14, dir = 1) { this.waves.push({ k: 'run', A, t: this.e.t, dir }); }
  pluck(A = 10) { this.waves.push({ k: 'pl', A, t: this.e.t }); if (this.waves.length > 5) this.waves.shift(); }
  wave(s, t) {
    let o = 0;
    for (const w of this.waves) {
      const a = t - w.t;
      if (w.k === 'run') { const x = (w.dir > 0 ? a * 1.9 : 1 - a * 1.9) - s; o += w.A * Math.exp(-x * x * 160) * Math.cos(x * 26) * Math.exp(-a * .6); }
      else o += w.A * Math.exp(-a * 3.4) * Math.sin(a * 42) * Math.sin(Math.PI * s);
    }
    if (this.vib) o += this.vib * Math.sin(Math.PI * s) * (Math.sin(s * 31 - t * 21) * .6 + Math.sin(s * 57 + t * 33) * .4);
    return o;
  }
  // nodes (px) -> tubes
  build(nodes, it, t) {
    const W = this.e.W, HH = this.e.H, sy = this.e.scroll, C = this.e.buf, R = this.R;
    let n = 0; const X = nodes;
    const live = this.waves.length || this.vib;
    for (let i = 0; i < NN - 1; i++) {
      const a = Math.max(0, i - 1) * 3, b = i * 3, c = b + 3, d = Math.min(NN - 1, i + 2) * 3;
      for (let k = 0; k < SUB; k++) {
        const f = k / SUB, f2 = f * f, f3 = f2 * f;
        for (let q = 0; q < 3; q++) C[n * 3 + q] = .5 * (2 * X[b + q] + (X[c + q] - X[a + q]) * f + (2 * X[a + q] - 5 * X[b + q] + 4 * X[c + q] - X[d + q]) * f2 + (3 * X[b + q] - X[a + q] - 3 * X[c + q] + X[d + q]) * f3);
        n++;
      }
    }
    for (let q = 0; q < 3; q++) C[n * 3 + q] = X[(NN - 1) * 3 + q]; n++;
    if (live) {
      const D = this.e.buf2; D.set(C.subarray(0, n * 3));
      for (let i = 0; i < n; i++) {
        const a = Math.max(0, i - 1) * 3, b = Math.min(n - 1, i + 1) * 3, tx = D[b] - D[a], ty = D[b + 1] - D[a + 1], l = Math.hypot(tx, ty) || 1, w = this.wave(i / (n - 1), t);
        C[i * 3] += -ty / l * w; C[i * 3 + 1] += tx / l * w;
      }
    }
    // to world space
    for (let i = 0; i < n; i++) { C[i * 3] -= W / 2; C[i * 3 + 1] = HH / 2 - C[i * 3 + 1] + sy; }
    // knots
    const knots = (it.knots?.() || []).filter(k => k.p > .002 && k.s > -.1 && k.s < 1.1).sort((a, b) => a.s - b.s);
    let P = C, m = n;
    if (knots.length) {
      const D = this.e.buf2; let o = 0, i = 0;
      const push = (x, y, z) => { if (o < MAX * 3 - 3) { D[o++] = x; D[o++] = y; D[o++] = z; } };
      for (const kn of knots) {
        const sc = R / .74 * (1 + .9 * Math.pow(1 - kn.p, 1.5)), w = smooth(0, .45, kn.p), half = sc * 2.6;
        const ci = Math.max(1, Math.min(n - 2, Math.round(kn.s * (n - 1)))), q = ci * 3;
        const cf = kn.s * (n - 1) - Math.round(kn.s * (n - 1));
        let tx = C[q + 3] - C[q - 3], ty = C[q + 4] - C[q - 2]; const step = Math.hypot(tx, ty) / 2 || 1, l = step * 2; tx /= l; ty /= l;
        const nx = -ty * (kn.flip ? -1 : 1), ny = tx * (kn.flip ? -1 : 1), span = half / step;
        const cx = C[q] + tx * step * cf, cy = C[q + 1] + ty * step * cf;
        while (i < ci - span && i < n) { push(C[i * 3], C[i * 3 + 1], C[i * 3 + 2]); i++; }
        for (let k = 0; k <= KN; k++) {
          const c = KC[k], a = -half + 2 * half * k / KN, x = a * (1 - w) + c[0] * sc * w, y = c[1] * sc * w, z = c[2] * sc * w;
          push(cx + tx * x + nx * y, cy + ty * x + ny * y, C[q + 2] + z);
        }
        while (i <= ci + span && i < n) i++;
      }
      while (i < n) { push(C[i * 3], C[i * 3 + 1], C[i * 3 + 2]); i++; }
      P = D; m = o / 3;
    }
    const S = this.strands, ns = S.length, flow = it.flow?.() || 0;
    if (ns === 1) S[0].set(P, m, R, flow);
    else {
      const twist = ns === 2, Q = this.e.buf3, r = R * (ns === 2 ? .62 : ns === 3 ? .56 : ns === 4 ? .5 : .44), per = R * (ns === 3 ? 6.4 : ns === 5 ? 10 : ns === 4 ? 8.4 : 7.5);
      const ax = R * (ns === 3 ? .78 : ns === 5 ? 1.15 : ns === 4 ? .92 : .6), az = twist ? ax : R * .46;
      for (let s = 0; s < ns; s++) {
        let arc = flow;
        for (let i = 0; i < m; i++) {
          const a = Math.max(0, i - 1) * 3, b = Math.min(m - 1, i + 1) * 3, c = i * 3;
          let tx = P[b] - P[a], ty = P[b + 1] - P[a + 1], tz = P[b + 2] - P[a + 2]; const l = Math.hypot(tx, ty, tz) || 1; tx /= l; ty /= l; tz /= l;
          let h = Math.hypot(tx, ty) || 1e-3; const nx = -ty / h, ny = tx / h, bx = -tz * ny, by = tz * nx, bz = tx * ny - ty * nx;
          if (i) arc += Math.hypot(P[c] - P[c - 3], P[c + 1] - P[c - 2], P[c + 2] - P[c - 1]);
          const f = arc / per * 2 * Math.PI + s / ns * 2 * Math.PI, x = ax * Math.sin(f), z = az * (twist ? Math.cos(f) : Math.sin(2 * f) + (ns === 4 ? .9 * Math.cos(f) : 0));
          Q[c] = P[c] + nx * x + bx * z; Q[c + 1] = P[c + 1] + ny * x + by * z; Q[c + 2] = P[c + 2] + bz * z;
        }
        S[s].set(Q, m, r, flow);
      }
    }
    // toggle at the free end
    this.tog.visible = this.cap.visible = !!it.toggle;
    const e = (m - 1) * 3, tx = P[e] - P[e - 6], ty = P[e + 1] - P[e - 5], tz = P[e + 2] - P[e - 4], sz = it.toggle || 1, l = Math.hypot(tx, ty, tz) || 1;
    if (it.toggle) {
      this.tog.scale.setScalar(sz);
      this.tog.position.set(P[e] + tx / l * sz * .74, P[e + 1] + ty / l * sz * .74, P[e + 2] + tz / l * sz * .74);
      this.tog.quaternion.setFromUnitVectors(new T.Vector3(0, -1, 0), new T.Vector3(tx / l, ty / l, tz / l));
      const cr = R * (ns === 1 ? 1.13 : ns === 2 ? 1.3 : ns === 3 ? 1.3 : 1.45); this.cap.scale.set(cr, cr * 1.05, cr); this.cap.position.set(P[e] - tx / l * cr * .3, P[e + 1] - ty / l * cr * .3, P[e + 2] - tz / l * cr * .3); this.cap.quaternion.copy(this.tog.quaternion);
      if (this.d.shape === 'ring') this.tog.rotateY(.5);
    }
    this.tail = [this.tog.position.x + W / 2, HH / 2 - this.tog.position.y + sy];
  }
}

/* ---------- stage ---------- */
export class Stage {
  constructor(canvas, onFrame) {
    this.cv = canvas; this.onFrame = onFrame; this.t = 0; this.scroll = 0; this.cords = new Map(); this.items = []; this.wake = 0;
    this.buf = new Float32Array(MAX * 3); this.buf2 = new Float32Array(MAX * 3); this.buf3 = new Float32Array(MAX * 3);
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
    this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(24, 1, 100, 6000);
    this.env();
    this.sun = new T.DirectionalLight('#fff3e2', 3.1); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.radius = 5; this.sun.shadow.bias = -.0006; this.sun.shadow.normalBias = 1.2;
    this.scene.add(this.sun, this.sun.target, this.hemi = new T.HemisphereLight('#ffffff', '#d9a0ad', 1.15));
    this.wallCv = document.createElement('canvas'); this.wallCv.width = 512; this.wallCv.height = 1024;
    this.wallTex = new T.CanvasTexture(this.wallCv); this.wallTex.colorSpace = T.SRGBColorSpace;
    this.wall = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: this.wallTex, toneMapped: false })); this.wall.position.z = -44;
    this.shade = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShadowMaterial({ opacity: .34, color: '#4a0f28' })); this.shade.position.z = -43.5; this.shade.receiveShadow = true;
    this.rod = new T.Mesh(new T.CylinderGeometry(7, 7, 1, 28).rotateZ(H), new T.MeshStandardMaterial({ color: '#e9e4e6', metalness: 1, roughness: .24 }));
    this.rod.castShadow = this.rod.receiveShadow = true; this.rodY = -80; this.rodT = -80;
    this.scene.add(this.wall, this.shade, this.rod);
    let prev = performance.now();
    const loop = now => { requestAnimationFrame(loop); const prev0 = prev, dt = Math.min(.05, (now - prev) / 1000); this.pace((now - prev0) / 1000); prev = now; this.tick(dt); };
    this.size(); requestAnimationFrame(loop);
  }
  // slower phones: draw fewer pixels before letting the motion stutter
  pace(d) {
    if (this.idle || this.paused || d > .25 || document.hidden) { this.idle = 0; this.fr = []; return; }
    (this.fr ||= []).push(d); if (this.fr.length < 50) return;
    const m = this.fr.sort((a, b) => a - b)[25]; this.fr = []; this.lvl ||= 0;
    if (m > .0215 && this.lvl < 3) { this.lvl++; this.onSlow?.(); if (this.lvl === 2) { this.sun.shadow.mapSize.set(1024, 1024); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; } this.size(); }
  }
  env() {   // a small softbox room so metal and lacquer have something to reflect
    const s = new T.Scene(), box = new T.BoxGeometry(1, 1, 1);
    const add = (c, i, p, z) => { const m = new T.Mesh(box, new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(...p); m.scale.set(...z); s.add(m); };
    add('#c98a99', .8, [0, 0, 0], [20, 20, 20]); add('#ffffff', 14, [-6, 8, 5], [7, .2, 6]); add('#fff1dc', 9, [-9, 1, 3], [.2, 9, 4]); add('#ffffff', 5, [9, 3, 6], [.2, 8, 1.4]); add('#5a2a3a', .5, [0, -9.5, 0], [19, .2, 19]);
    const g = new T.PMREMGenerator(this.r); this.scene.environment = g.fromScene(s, .03).texture; this.scene.environmentIntensity = .42; g.dispose();
  }
  size() {
    const W = this.W = this.cv.parentElement.clientWidth, h = this.H = this.cv.parentElement.clientHeight; if (!W || !h) return;
    this.r.setPixelRatio(Math.min(devicePixelRatio || 1, [2, 1.6, 1.3, 1][this.lvl || 0])); this.r.setSize(W, h, false);
    const d = h / 2 / Math.tan(12 * Math.PI / 180); this.cam.aspect = W / h; this.cam.position.set(0, 0, d); this.cam.near = d - 700; this.cam.far = d + 400; this.cam.updateProjectionMatrix();
    this.wall.scale.set(W * 1.12, h * 1.12, 1); this.shade.scale.copy(this.wall.scale); this.rod.scale.x = W * 1.2;
    const s = this.sun, m = Math.hypot(W, h) / 2 + 60, c = s.shadow.camera; s.position.set(-380, 640, 900); c.left = c.bottom = -m; c.right = c.top = m; c.near = 200; c.far = 2200; c.updateProjectionMatrix();
    this.kick();
  }
  // height of each finish at a point, in wall pixels
  relief(f, x, y) {
    if (f === 'linen') return .5 * Math.sin(x * 2.1 + Math.sin(y * .11) * .6) * Math.cos(y * 2.1) + .3 * Math.sin(y * 1.05);
    if (f === 'brick') { const r = Math.floor(y / 34), ox = (r % 2) * 42 + x, u = ((ox % 84) + 84) % 84, v = ((y % 34) + 34) % 34, e = Math.min(u, 84 - u, v, 34 - v), k = Math.sin((Math.floor(ox / 84) * 12.9 + r * 78.2)) * .5; return Math.min(1, e / 3.4) * 3.2 + k; }
    if (f === 'tiles') { const u = ((x % 56) + 56) % 56, v = ((y % 56) + 56) % 56, e = Math.min(u, 56 - u, v, 56 - v); return Math.min(1, e / 5) * 3.4; }
    if (f === 'slats') { const u = ((x % 30) + 30) % 30; return u < 5 ? 0 : Math.sin((u - 5) / 25 * Math.PI) * 5.5; }
    if (f === 'pegs') { const u = ((x % 40) + 40) % 40 - 20, v = ((y % 40) + 40) % 40 - 20, d = Math.hypot(u, v); return d < 5 ? -4 * (1 - d / 5) - 1.2 : 0; }
    return 0;
  }
  coat(g, w, h, f, noise = 1) {
    const d = g.getImageData(0, 0, w, h), D = d.data; let s = 3; const gw = Math.ceil(w / 8) + 2, N = new Float32Array(gw * (Math.ceil(h / 8) + 2)).map(() => (s = (s * 16807) % 2147483647) / 2147483647), flat = f === 'plaster';
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const fx = x / 8, fy = y / 8, ix = fx | 0, iy = fy | 0, a = fx - ix, b = fy - iy, q = iy * gw + ix, n = (N[q] * (1 - a) + N[q + 1] * a) * (1 - b) + (N[q + gw] * (1 - a) + N[q + gw + 1] * a) * b;
      let v = 1 + ((n - .5) * .022 + (Math.random() - .5) * .035) * noise; if (!flat) { const z = this.relief(f, x, y); v += (z - this.relief(f, x - 1, y)) * .05 + (z - this.relief(f, x, y - 1)) * .07; if (f === 'pegs' && z < -1.2) v *= .5; v = Math.max(.42, Math.min(1.32, v)); }
      const o = (y * w + x) * 4; D[o] *= v; D[o + 1] *= v; D[o + 2] *= v;
    }
    g.putImageData(d, 0, 0);
  }
  wallPatch(base, f) { const c = document.createElement('canvas'); c.width = 150; c.height = 104; const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, 150, 104); g.fillStyle = 'rgba(255,240,230,.16)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(112, 0); g.lineTo(62, 104); g.lineTo(0, 104); g.fill(); this.coat(g, 150, 104, f); return c.toDataURL('image/jpeg', .88); }
  paintWall(base, night, finish = 'plaster', photo = null, quick = 0) {
    const c = this.wallCv, g = c.getContext('2d', { willReadFrequently: true }), w = c.width, h = c.height, B = hex(base), mix = (k, t) => `rgb(${B.map((v, i) => Math.round(v + (t[i] - v) * k)).join()})`, deep = B.map(v => v * .28), warm = B.map((v, i) => v + ([255, 226, 206][i] - v) * .72);
    const pink = base.toUpperCase() === '#E2738F'; g.filter = 'none'; g.globalAlpha = 1; g.fillStyle = mix(night ? .1 : .17, night ? [0, 0, 0] : pink ? [120, 20, 70] : deep); g.fillRect(0, 0, w, h);
    const l = g.createLinearGradient(0, 0, w * .9, h); l.addColorStop(0, mix(night ? .16 : .34, pink ? [255, 214, 196] : warm)); l.addColorStop(.55, mix(night ? .06 : .12, pink ? [255, 205, 190] : warm)); l.addColorStop(1, base);
    const sun = () => { g.beginPath(); g.moveTo(-40, -40); g.lineTo(w * 1.02, -40); g.lineTo(w * .52, h + 40); g.lineTo(-40, h + 40); g.fill(); g.globalAlpha *= .75; g.beginPath(); g.moveTo(w * 1.16, -40); g.lineTo(w * 1.5, -40); g.lineTo(w, h + 40); g.lineTo(w * .66, h + 40); g.fill(); };
    const paint = im => {
      if (im) { const k = Math.max(w / im.width, h / im.height), a = im.width * k, b = im.height * k; g.save(); g.filter = 'blur(2.5px)'; g.drawImage(im, (w - a) / 2 - 6, (h - b) / 2 - 6, a + 12, b + 12); g.restore(); g.globalAlpha = .5; g.fillStyle = base; g.fillRect(0, 0, w, h); g.globalAlpha = .1; g.fillStyle = '#fff4e6'; g.save(); g.filter = 'blur(9px)'; sun(); g.restore(); g.globalAlpha = 1; }
      else { g.save(); g.filter = 'blur(9px)'; g.fillStyle = l; sun(); g.restore(); }
      if (!quick) this.coat(g, w, h, im ? 'plaster' : finish, im ? .4 : 1); this.wallTex.needsUpdate = true; this.kick();
    };
    if (photo) { const im = new Image(); im.onload = () => paint(im); im.src = photo; } else paint(null);
    const sh = '#' + deep.map(v => Math.round(v * .8).toString(16).padStart(2, '0')).join('');
    this.shade.material.opacity = night ? .6 : .36; this.shade.material.color.set(night ? '#05010a' : pink ? '#4a0f28' : sh); this.hemi.groundColor.set(pink ? '#d9a0ad' : base).lerp(new T.Color('#ffffff'), pink ? 0 : .35);
    this.sun.intensity = night ? 2.5 : 3.1; this.hemi.intensity = night ? .75 : 1.15; this.kick();
  }
  kick(s = 1.2) { this.wake = Math.max(this.wake, this.t + s); }
  cord(id, d) { let c = this.cords.get(id); if (!c) this.cords.set(id, c = new Cord(this, id, d)); return c; }
  // items: [{id,design,R,at(u,t,out),toggle,knots,flow,live,sim}]
  show(items, { rod = null, from = 'top' } = {}) {
    const ids = new Set(items.map(i => i.id));
    for (const c of this.cords.values()) if (c.state !== 'off' && !ids.has(c.id)) { if (c.state !== 'out') { c.from.set(c.last); c.state = 'out'; c.t0 = this.t; } }
    for (const it of items) {
      const c = this.cord(it.id, it.design), was = c.state; c.prev = null;
      if (c.d !== it.design) c.design(it.design);
      if (was === 'off') { c.R = it.R; c.fresh = it.from || from; } else { c.from.set(c.last); c.fresh = null; }
      c.R0 = c.R; c.it = it; c.state = 'in'; c.t0 = this.t; c.vib = 0; c.waves = []; c.grp.visible = true;
    }
    this.items = items; this.rodT = rod == null ? -60 : rod; this.kick(1.6);
  }
  get(id) { return this.cords.get(id); }
  tick(dt) {
    if (this.paused || !this.W) return;
    if (this.alt) { this.t += dt; this.alt.step(this.t, dt); this.r.render(this.alt.scene, this.alt.cam); return; }
    const live = this.items.some(i => i.live) || this.t < this.wake; this.t += dt; if (!live) { this.idle = 1; return; }
    const t = this.t, tmp = [0, 0, 0], drop = this.H * 1.15;
    this.rodY += (this.rodT - this.rodY) * (reduced ? 1 : 1 - Math.exp(-dt * 9)); this.rod.position.set(0, this.H / 2 - this.rodY + this.scroll, 0);
    this.items.forEach(i => i.sim?.step(dt, t));
    for (const c of this.cords.values()) {
      if (c.state === 'off') continue;
      const a = t - c.t0, X = c.nodes;
      if (c.state === 'out') {
        const k = reduced ? 1 : Math.pow(Math.min(1, a / .55), 2.2); if (k >= 1) { c.state = 'off'; c.grp.visible = false; continue; }
        for (let i = 0; i < NN * 3; i += 3) { X[i] = c.from[i]; X[i + 1] = c.from[i + 1] - drop * k; X[i + 2] = c.from[i + 2]; }
      } else {
        c.waves = c.waves.filter(w => t - w.t < 1.6);
        for (let i = 0; i < NN; i++) {
          const u = i / (NN - 1), q = i * 3; c.it.at(u, t, tmp, i);
          if (c.fresh) { c.from[q] = tmp[0] + (c.fresh === 'left' ? -this.W * 1.4 : c.fresh === 'right' ? this.W * 1.4 : 0); c.from[q + 1] = tmp[1] + (c.fresh === 'top' ? -drop : c.fresh === 'bottom' ? drop : 0); c.from[q + 2] = tmp[2]; }
          const b = Math.max(0, a - u * .07), k = reduced || a > 1.5 ? 1 : 1 - Math.exp(-7.5 * b) * (Math.cos(8 * b) + .9 * Math.sin(8 * b));
          for (let n = 0; n < 3; n++) X[q + n] = c.from[q + n] + (tmp[n] - c.from[q + n]) * k;
        }
        c.fresh = null; c.R = c.R0 + (c.it.R - c.R0) * (reduced ? 1 : smooth(0, .45, a));
      }
      c.last.set(X); c.build(X, c.state === 'out' ? { ...c.it, knots: null } : c.it, t);
    }
    this.onFrame?.(t, dt); this.r.render(this.scene, this.cam);
  }
  // a small still of one cord on a clear ground
  shot(d, w, h, R, at, { knots = [], scale = 2 } = {}) {
    const vis = new Map(); this.scene.children.forEach(o => { vis.set(o, o.visible); if (!o.isLight) o.visible = false; });
    const keep = [this.W, this.H, this.scroll, this.r.getPixelRatio()], c = new Cord(this, '_', d), tmp = [0, 0, 0]; this.W = w; this.H = h; this.scroll = 0; c.R = R; c.grp.visible = true;
    for (let i = 0; i < NN; i++) { at(i / (NN - 1), 0, tmp, i); c.nodes.set(tmp, i * 3); }
    c.build(c.nodes, { knots: () => knots }, 0);
    const cam = new T.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 1, 600); cam.position.z = 300;
    this.r.setPixelRatio(1); this.r.setSize(w * scale, h * scale, false); this.r.setClearColor(0, 0); this.r.render(this.scene, cam);
    const o = document.createElement('canvas'); o.width = w * scale; o.height = h * scale; o.getContext('2d').drawImage(this.cv, 0, 0);
    this.scene.remove(c.grp); c.strands.forEach(s => s.g.dispose()); vis.forEach((v, k) => k.visible = v);
    [this.W, this.H, this.scroll] = keep; this.r.setPixelRatio(keep[3]); this.r.setSize(this.W, this.H, false); this.kick(); return o.toDataURL('image/png');
  }
  // a cord coiled flat, used everywhere a photo would be
  coil(d, px = 176) {
    const vis = new Map(); this.scene.children.forEach(o => { vis.set(o, o.visible); if (!o.isLight) o.visible = false; });
    const c = new Cord(this, '_', d); c.grp.visible = true; c.tog.visible = c.cap.visible = false;
    const R = 50, multi = d.cords.length > 1, r = multi ? 10.5 : 9.4, pitch = r * (multi ? 2.5 : 1.98), n = MAX - 20, RO = R * 1.12, turns = RO / pitch;
    const pts = []; for (let i = 0; i < n; i++) { const f = Math.sqrt(i / (n - 1)), a = f * turns * 2 * Math.PI, q = Math.max(.5, f * RO); pts.push([Math.cos(a) * q, Math.sin(a) * q, 0]); }
    const W = this.W, h = this.H; c.R = r;
    // reuse the braid maths by feeding ready-made points
    const flat = new Float32Array(MAX * 3); pts.forEach((p, i) => flat.set(p, i * 3));
    if (!multi) c.strands[0].set(flat, n, r);
    else {
      const ns = d.cords.length, tw = ns === 2, Q = this.buf3, rr = r * (ns === 3 ? .56 : ns === 5 ? .44 : .5), per = r * (ns === 3 ? 6.4 : 8), ax = r * (ns === 3 ? .74 : .72), az = tw ? ax : r * .4;
      for (let s = 0; s < ns; s++) {
        let arc = 0;
        for (let i = 0; i < n; i++) { const p = pts[i], a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1; if (i) arc += Math.hypot(p[0] - a[0], p[1] - a[1]); const f = arc / per * 2 * Math.PI + s / ns * 2 * Math.PI, x = ax * Math.sin(f); Q[i * 3] = p[0] - ty / l * x; Q[i * 3 + 1] = p[1] + tx / l * x; Q[i * 3 + 2] = az * (tw ? Math.cos(f) : Math.sin(2 * f) + (ns === 4 ? .9 * Math.cos(f) : 0)); }
        c.strands[s].set(Q, n, rr);
      }
    }
    const cam = new T.OrthographicCamera(-R, R, R, -R, 1, 400); cam.position.z = 200;
    const old = this.r.getPixelRatio(); this.r.setPixelRatio(1); this.r.setSize(px, px, false);
    const bg = this.scene.background; this.scene.background = new T.Color(d.cords[0][0]).multiplyScalar(.35);
    this.r.render(this.scene, cam);
    const o = document.createElement('canvas'); o.width = o.height = px; o.getContext('2d').drawImage(this.cv, 0, 0); this.scene.background = bg;
    this.scene.remove(c.grp); c.strands.forEach(s => s.g.dispose()); vis.forEach((v, k) => k.visible = v);
    this.r.setPixelRatio(old); this.r.setSize(W, h, false); this.kick(); return o.toDataURL('image/jpeg', .9);
  }
}

/* ---------- hanging cord you can grab (verlet) ---------- */
export class Hang {
  constructor(x, y, len) {
    this.x = x; this.y = y; this.rest = this.len = len; this.v = 0; const n = this.n = 18;
    this.p = Array.from({ length: n + 1 }, (_, i) => [x, y + 8 + len * i / n, 0]); this.o = this.p.map(q => [...q]); this.grab = null; this.seed = x * .37;
  }
  // wrap round the rod first (12 nodes), then the simulated part
  at = (u, t, out, i) => {
    if (i < 11) { const a = -H - (10 - i) * (2 * Math.PI * 1.75 / 10), r = 16; out[0] = this.x - (10 - i) * 1.9; out[1] = this.y - Math.cos(a + H) * -r * 0 + Math.sin(a + Math.PI) * r * 0 + r * Math.sin((10 - i) / 10 * -Math.PI * 3.5) ; out[2] = r * Math.cos((10 - i) / 10 * Math.PI * 3.5); return; }
    const q = this.p[i - 11]; out[0] = q[0]; out[1] = q[1]; out[2] = i === 11 ? 14 : i === 12 ? 8 : 4;
  };
  step(dt, t) {
    const { p, o, n } = this, sub = 3, h = Math.min(dt, .033) / sub;
    for (let s = 0; s < sub; s++) {
      let want = this.rest;
      if (this.grab) { const d = Math.hypot(this.grab.x - this.x, this.grab.y - this.y); const extra = Math.max(0, d * (n / this.grab.i) - this.rest); want = this.rest + 150 * (1 - Math.exp(-extra / 190)); }
      this.v += ((want - this.len) * (this.grab ? 900 : 260) - this.v * (this.grab ? 46 : 15)) * h; this.len += this.v * h;
      for (let i = 1; i <= n; i++) {
        const q = p[i], z = o[i], vx = (q[0] - z[0]) * .9945, vy = (q[1] - z[1]) * .9945; z[0] = q[0]; z[1] = q[1];
        q[0] += vx + (Math.sin(t * .9 + this.seed + i * .12) * 16) * h * h; q[1] += vy + 2400 * h * h;
      }
      const L = this.len / n;
      for (let k = 0; k < 14; k++) {
        if (this.grab) { const g = p[this.grab.i], d = Math.hypot(this.grab.x - this.x, this.grab.y - this.y), m = this.len * this.grab.i / n, f = d > m ? m / d : 1; g[0] += (this.x + (this.grab.x - this.x) * f - g[0]) * .5; g[1] += (this.y + (this.grab.y - this.y) * f - g[1]) * .5; }
        p[0][0] = this.x; p[0][1] = this.y + 8;
        for (let i = 0; i < n; i++) { const a = p[i], b = p[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, e = (d - L) / d, wa = i === 0 ? 0 : i + 1 === n ? .8 : .5; a[0] += dx * e * wa; a[1] += dy * e * wa; b[0] -= dx * e * (1 - wa); b[1] -= dy * e * (1 - wa); }
      }
    }
  }
  push(i, vx) { for (let k = 1; k <= this.n; k++) this.o[k][0] -= vx * Math.exp(-Math.pow((k - i) / 5, 2)); }
  get pull() { return this.len - this.rest; }
}
