/* The journey: six small 3D worlds. Each world has one phone, and the camera flies into
   that phone's screen to reach the next world. Scroll drives everything. */
{
const T = THREE, TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const PAPER = new T.Color('#f7f7f4');
const canvas = document.getElementById('gl'), journey = document.getElementById('journey');

let renderer;
try { renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
catch (e) { document.documentElement.classList.add('nogl'); }
if (renderer) {

renderer.autoClear = false;
renderer.toneMapping = T.LinearToneMapping;
renderer.toneMappingExposure = .62;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;

/* ---------- loading ---------- */
const manager = new T.LoadingManager(), loader = new T.TextureLoader(manager);
const tex = (f, srgb = true) => {
  const t = loader.load('tex/' + f);
  if (srgb) t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8; return t;
};
const canvasTex = (w, h, draw) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
};

/* studio light used for reflections in every world */
const envMap = (() => {
  const s = new T.Scene(), pm = new T.PMREMGenerator(renderer);
  const add = (c, k, x, y, z, w, h, d) => {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide }));
    m.position.set(x, y, z); s.add(m);
  };
  add('#c9ccd2', .55, 0, 0, 0, 24, 14, 24);
  add('#ffffff', 9, -6, 6, 4, 6, .1, 4);
  add('#fff1da', 7, 8, 2, 3, .1, 7, 3);
  add('#dfeaff', 6, -9, 0, 2, .1, 6, 1.4);
  add('#ffffff', 4, 2, 3, 10, 7, 2, .1);
  const t = pm.fromScene(s, .03).texture; pm.dispose(); return t;
})();

/* ---------- shapes ---------- */
const rr = (w, h, r) => {
  const p = [], n = 14;
  [[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]].forEach(([a, b, d]) => { for (let i = 0; i <= n; i++) { const t = (d + i * 90 / n) * Math.PI / 180; p.push(new T.Vector2(a * (w / 2 - r) + Math.cos(t) * r, b * (h / 2 - r) + Math.sin(t) * r)); } });
  return new T.Shape(p);
};
const extrude = (shape, depth, bevel, o = {}) => {
  const g = new T.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 5, curveSegments: 20, ...o });
  g.translate(0, 0, -depth / 2); return g;
};
const flat = (w, h, mat) => new T.Mesh(new T.PlaneGeometry(w, h), mat);
const pic = (map, o = {}) => new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false, ...o });
const gloss = (color, o = {}) => new T.MeshPhysicalMaterial({ color, roughness: .32, clearcoat: 1, clearcoatRoughness: .08, envMap, ...o });
const softDot = canvasTex(256, 256, (g, w) => {
  const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  r.addColorStop(0, 'rgba(20,8,10,.75)'); r.addColorStop(.62, 'rgba(20,8,10,.5)'); r.addColorStop(1, 'rgba(20,8,10,0)');
  g.fillStyle = r; g.fillRect(0, 0, w, w);
});

/* ---------- the phone ---------- */
const SW = .964, SH = 2.071, PH = 2.12;
const uvFit = (g, w, h) => {
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
  return g;
};
const G = {
  body: extrude(rr(1.01, PH, .17), .07, .02),
  glass: new T.ShapeGeometry(rr(.992, 2.099, .163), 14),
  screen: uvFit(new T.ShapeGeometry(rr(SW, SH, .149), 14), SW, SH),
  key: new T.BoxGeometry(.02, .22, .035)
};
const metal = new T.MeshStandardMaterial({ color: '#8d9095', metalness: 1, roughness: .26, envMap });
const black = new T.MeshStandardMaterial({ color: '#050506', roughness: .2, metalness: .2, envMap });
function phone(files) {
  const g = new T.Group(), maps = files.map(f => tex('s-' + f + '.jpg'));
  const u = { a: { value: maps[0] }, b: { value: maps[0] }, m: { value: 0 }, o: { value: 1 } };
  const body = new T.Mesh(G.body, metal); body.position.z = -.055; body.castShadow = true;
  const glass = new T.Mesh(G.glass, black); glass.position.z = .003;
  const hole = new T.Mesh(G.screen, new T.MeshBasicMaterial({ colorWrite: false })); hole.position.z = .007; hole.renderOrder = -10; hole.visible = false;
  const screen = new T.Mesh(G.screen, new T.ShaderMaterial({
    uniforms: u, transparent: true, toneMapped: false,
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform sampler2D a,b;uniform float m,o;varying vec2 v;void main(){
      float k=smoothstep(0.,1.,clamp(m*1.6-(1.-v.y)*.6,0.,1.));
      gl_FragColor=vec4(mix(texture2D(a,v,-.8).rgb,texture2D(b,v,-.8).rgb,k),o);
      #include <colorspace_fragment>
    }` }));
  screen.position.z = .011; screen.renderOrder = 20;
  g.add(body, glass, hole, screen);
  for (const [x, y, s] of [[-.507, .5, 1], [-.507, .22, 1], [.507, .38, 1.5]]) { const k = new T.Mesh(G.key, metal); k.position.set(x, y, -.05); k.scale.y = s; g.add(k); }
  g.userData = {
    hole, u, maps,
    tick(t) { if (maps.length < 2 || calm) return; const k = t / 3.4, i = Math.floor(k) % maps.length; u.a.value = maps[i]; u.b.value = maps[(i + 1) % maps.length]; u.m.value = smooth(.72, 1, k % 1); },
    open(o) { u.o.value = 1 - o; hole.visible = o > .001; screen.visible = o < .999; }
  };
  return g;
}

/* ---------- moving liquid backdrop ---------- */
const NOISE = `float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){return n(p)*.6+n(p*2.03+7.1)*.28+n(p*4.1+3.7)*.12;}`;
function liquid(c1, c2, c3, scale, size) {
  const u = { t: { value: 0 }, c1: { value: new T.Color(c1) }, c2: { value: new T.Color(c2) }, c3: { value: new T.Color(c3) }, s: { value: scale } };
  const paint = flat(2, 2, new T.ShaderMaterial({
    uniforms: u, toneMapped: false,
    vertexShader: 'varying vec2 v;void main(){v=uv-.5;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `uniform float t,s;uniform vec3 c1,c2,c3;varying vec2 v;${NOISE}
    void main(){vec2 p=v*s;float r=length(v);float a=3.2*exp(-r*5.);p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
      vec2 q=vec2(fb(p+t*.05),fb(p+vec2(5.2,1.3)-t*.04));float f=fb(p+2.6*q);
      float e=.012;float gx=fb(p+vec2(.09,.0)+2.6*q)-f;
      vec3 c=mix(c1,c2,smoothstep(.34,.56,f));c=mix(c,c3,smoothstep(.55,.72,f));
      c+=gx*1.1;                       /* light catching the folds */
      c*=1.-.35*smoothstep(.16,.62,r);
      gl_FragColor=vec4(c,1.);
    }` }));
  paint.frustumCulled = false;
  const ps = new T.Scene(), pc = new T.Camera(), rt = new T.WebGLRenderTarget(1100, 1100, { type: T.HalfFloatType, depthBuffer: false }); ps.add(paint);
  const m = flat(size, size, new T.MeshBasicMaterial({ map: rt.texture, toneMapped: false }));
  m.userData.paint = t => { u.t.value = t; const old = renderer.getRenderTarget(), sc = renderer.getScissorTest(); renderer.setScissorTest(false); renderer.setRenderTarget(rt); renderer.render(ps, pc); renderer.setRenderTarget(old); renderer.setScissorTest(sc); };
  m.userData.u = u; return m;
}

/* ================= world 0: the name, with a phone for the letter I ================= */
function studio() {
  const s = new T.Scene(), ph = phone(['rondo0', 'rondo2']);
  /* seamless studio wall and floor */
  const wall = new T.PlaneGeometry(60, 1, 1, 48), p = wall.attributes.position, R = 1.6;
  for (let i = 0; i < p.count; i++) {
    const v = 1 - (p.getY(i) + .5); let y, z;
    if (v < .35) { y = 14 - (v / .35) * (14 - R); z = 0; }
    else if (v < .75) { const a = (v - .35) / .4 * Math.PI / 2; y = R - Math.sin(a) * R; z = R - Math.cos(a) * R; }
    else { y = 0; z = R + (v - .75) / .25 * 45; }
    p.setXYZ(i, p.getX(i), y, z);
  }
  wall.computeVertexNormals();
  const cyc = new T.Mesh(wall, new T.MeshStandardMaterial({ color: '#e9e4dc', roughness: .95, side: T.DoubleSide }));
  cyc.position.set(0, -PH / 2, -1.15); cyc.receiveShadow = true; s.add(cyc);

  /* letters from the font outlines */
  const letter = (ch, color, o) => {
    const sp = new T.ShapePath();
    for (const [c, q] of LETTERS[ch]) {
      if (c === 'moveTo') sp.moveTo(...q[0]); else if (c === 'lineTo') sp.lineTo(...q[0]);
      else if (c === 'curveTo') sp.bezierCurveTo(...q.flat());
      else if (c === 'qCurveTo') for (let i = 0; i < q.length - 1; i++) {
        const e = i === q.length - 2 ? q[i + 1] : [(q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2];
        sp.quadraticCurveTo(...q[i], ...e);
      }
    }
    let sh = sp.toShapes(false); if (!sh.length || ch === 'O' && !sh[0].holes.length) sh = sp.toShapes(true);
    const g = new T.ExtrudeGeometry(sh, { depth: .2, bevelEnabled: true, bevelThickness: .022, bevelSize: .016, bevelOffset: -.016, bevelSegments: 6, curveSegments: 28 });
    g.computeBoundingBox(); const b = g.boundingBox.clone();
    g.translate(-(b.min.x + b.max.x) / 2, -.5, -.12); g.scale(PH, PH, PH);
    const m = new T.Mesh(g, gloss(color, o)); m.castShadow = m.receiveShadow = true;
    m.userData.w = (b.max.x - b.min.x) * PH; return m;
  };
  const N = letter('N', '#f2ac13'), L = letter('L', '#e2738f'), O = letter('O', '#5aa9f0'), Y = letter('Y', '#3b1a10');
  [N, L, O, Y].forEach((m, i) => m.userData.go = i + 1); ph.userData.go = 1;
  const word = new T.Group(); word.add(N, ph, L, O, Y); s.add(word);

  /* one small thing from each app, sitting on its letter */
  const bur = flat(1.02, 1.02, new T.MeshBasicMaterial({ map: tex('burger.webp'), transparent: true, alphaTest: .4, toneMapped: false }));
  bur.position.set(-N.userData.w * .02, PH / 2 + .37, .02); bur.castShadow = true; N.add(bur);
  const cup = makeCup(); cup.scale.setScalar(.74); cup.position.set(0, .3, .03); Y.add(cup);
  for (const [who, x, low, k] of [['maya', .4, -.3, .62], ['me', .16, .16, 0]].map(q => [q[0], q[1] - L.userData.w / 2, q[2], q[3]])) {          /* two cords thrown over the top of the L */
    const c = CORD(FRIENDS[who], .062, 9), top = PH / 2 + .05; [[x, .02, -.33], [x, .5, -.36], [x, top - .12, -.34], [x, top + .03, -.16], [x, top + .035, .12], [x, top - .12, .315], [x + .01, .55, .33], [x + .015, (low + .5) / 2, .34], [x + .02, low, .34]].forEach((q, i) => c.X.set(q, i * 3));
    c.build(k ? [{ s: k + .13, p: 1 }] : []); L.add(c.g);
  }
  /* and a small whale over the phone */
  const wh = makeWhale({ skin: [.13, .33, .39], belly: [.88, .94, .92], top: [1.02, 1.04, .98], low: [.46, .50, .54], sea: [1, 1, 1], hide: 0 }); wh.scale.setScalar(.088); wh.userData.go = 5; wh.position.set(.03, PH / 2 + .3, .05); wh.traverse(m => { m.castShadow = true; }); ph.add(wh);
  const hut = makeHouse(); hut.scale.setScalar(.86); hut.position.set(0, PH / 2 + .035, .02); hut.rotation.y = -.42; O.add(hut);

  /* sun through a window, with leaves */
  const gobo = canvasTex(1024, 1024, (g, w) => {
    g.fillStyle = '#5b5560'; g.fillRect(0, 0, w, w); g.filter = 'blur(7px)';
    g.fillStyle = '#fff'; for (let x = -1; x < 8; x++) for (let y = -1; y < 8; y++) g.fillRect(8 + x * 146, 8 + y * 146, 131, 131);
    g.filter = 'blur(4px)'; g.strokeStyle = g.fillStyle = 'rgba(70,64,80,.86)';
    for (const [x, y, a, k] of [[330, 330, .35, .56], [735, 345, 2.6, .58], [235, 555, -.35, .45], [690, 760, 3.9, .45], [90, 160, .5, .5], [930, 700, 2.9, .5], [330, 900, -.4, .5]]) {
      g.save(); g.translate(x, y); g.rotate(a); g.scale(k, k); g.lineWidth = 5; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(200, 30, 400, 0); g.stroke();
      for (let i = 1; i < 13; i++) for (const d of [-1, 1]) { g.save(); g.translate(i * 31, 14 * Math.sin(i / 13 * 3)); g.rotate(d * .95); g.beginPath(); g.ellipse(70, 0, 78 - i * 3, 10, 0, 0, TAU); g.fill(); g.restore(); }
      g.restore();
    }
  });
  const sun = new T.SpotLight('#ffedcf', 4.7, 0, .78, .95, 0);
  sun.position.set(-11, 10.3, 16.2); sun.target.position.set(.3, .1, -.6); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.camera.near = 6; sun.shadow.camera.far = 44; sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; sun.shadow.radius = 3; sun.map = gobo;
  s.add(sun, sun.target, new T.HemisphereLight('#fff1df', '#ffdcb8', 2.35));

  /* the ledge under the top row on a tall screen */
  const shelf = new T.Mesh(new T.BoxGeometry(1, .12, 1.1), new T.MeshStandardMaterial({ color: '#dcd5c9', roughness: .8 })); shelf.castShadow = shelf.receiveShadow = true; s.add(shelf);
  const parts = [N, ph, L, O, Y], base = new Map();
  let born = -1;
  return {
    scene: s, phone: ph, parts, sun, shadow: true,
    layout(asp) {
      const gap = .13;
      if (asp > 1.05) {
        const ws = [N.userData.w, 1.01, L.userData.w, O.userData.w, Y.userData.w], sum = ws.reduce((a, b) => a + b) + gap * 4 - .16;
        let x = -sum / 2; parts.forEach((m, i) => { m.scale.setScalar(1); base.set(m, [x + ws[i] / 2, 0, 0]); x += ws[i] + (i === 3 ? 0 : gap); });
        place(this, true, -PH / 2, PH / 2 + .86, sum + 1.1, asp);
      } else {
        const top = N.userData.w + gap + 1.01, k = top / (L.userData.w + O.userData.w + Y.userData.w + .1), h2 = PH * k, up = h2 + .62;
        N.scale.setScalar(1); base.set(N, [-top / 2 + N.userData.w / 2, up, 0]); base.set(ph, [top / 2 - .505, up, 0]);
        let x = -top / 2; [L, O, Y].forEach(m => { m.scale.setScalar(k); const w = m.userData.w * k; base.set(m, [x + w / 2, -PH / 2 + h2 / 2, .5]); x += w + .05 * k; });
        place(this, true, -PH / 2, up + PH / 2 + .82, top + .42, asp);
      }
      shelf.visible = asp <= 1.05; const up2 = base.get(ph)[1]; shelf.scale.x = this.fit[0]; shelf.position.set(0, up2 - PH / 2 - .06, -.2);
      this.P = new T.Vector3(...base.get(ph));
    },
    tick(t, u, mx, my) {
      if (born < 0) born = t;
      parts.forEach((m, i) => {
        const [x, y, z] = base.get(m), k = calm ? 1 : clamp((t - born - i * .09) / 1.05), e = 1 - Math.pow(1 - k, 4);
        m.position.set(x, y + (1 - e) * 5, z);
        const live = 1 - smooth(.4, .62, u), wob = calm ? 0 : Math.sin(t * .8 + i * 1.3) * .025;
        m.rotation.y = (mx * .16 + wob) * live + (1 - e) * 1.2; m.rotation.x = my * .05 * live;
      });
      if (!calm) { hut.rotation.y = -.42 + Math.sin(t * .6) * .12; wh.userData.swim(t * 1.7); wh.position.y = PH / 2 + .3 + Math.sin(t * .8) * .03; wh.rotation.set(.12, -.35 + Math.sin(t * .4) * .14, .06 + Math.sin(t * .8 - .8) * .05);  sun.position.x = -11 + Math.sin(t * .35) * .22; }
    }
  };
}

/* ---------- braided cords: the same ones as in the Tautline app ---------- */
const CORD = (() => {
  const S = 256, CELLS = 8; let sd = 7; const FIB = Array.from({ length: 512 }, () => (sd = (sd * 16807) % 2147483647) / 2147483647);
  const PAT = {
    fleck: c => c.over ? (c.i % 4 === 0 ? 1 : 0) : 0, spiral: c => c.over && c.i < 3 ? 1 : 0, half: c => c.over ? 1 : 0,
    check: c => c.over ? (c.i % 4 < 2 ? 1 : 0) : (c.j % 4 < 2 ? 1 : 0)
  };
  let W, normal; const maps = new Map(), hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const weave = () => {
    if (W) return W; W = [];
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S, p = (u + v) * CELLS, q = (u - v) * CELLS + CELLS * 4, i = Math.floor(p), j = Math.floor(q), over = (i + j) % 2 === 0, fp = p - i - .5, fq = q - j - .5, cross = over ? fp : fq, along = over ? fq : fp;
      W.push({ over, i: i % 8, j: j % 8, h: Math.sqrt(Math.max(0, 1 - Math.pow(cross * 1.86, 2))) * (.72 + .28 * Math.cos(along * Math.PI)), f: FIB[((over ? i * 11 : j * 13 + 5) * 8 + Math.floor((cross + .5) * 9)) & 511] });
    }
    return W;
  };
  const make = (px, srgb) => { const t = canvasTex(S, S, g => { const d = g.createImageData(S, S); px(d.data); g.putImageData(d, 0, 0); }); t.wrapS = t.wrapT = T.RepeatWrapping; if (!srgb) t.colorSpace = T.NoColorSpace; return t; };
  const sheath = ([a, b, pat]) => {
    const key = a + b + pat; if (maps.has(key)) return maps.get(key); const A = hex(a), B = hex(b), f = PAT[pat], w = weave();
    const t = make(D => { for (let o = 0; o < S * S; o++) { const k = w[o], C = f(k) ? B : A, m = (.5 + .5 * Math.pow(k.h, .7)) * (.86 + .22 * k.f); for (let n = 0; n < 3; n++) D[o * 4 + n] = Math.min(255, C[n] * m + 6 * k.h); D[o * 4 + 3] = 255; } }, true);
    maps.set(key, t); return t;
  };
  const bump = () => normal || (normal = make(D => {
    const w = weave(), at = (x, y) => { const k = w[((y + S) % S) * S + (x + S) % S]; return k.h + k.f * .12; };
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const nx = (at(x - 1, y) - at(x + 1, y)) * 2.6, ny = (at(x, y + 1) - at(x, y - 1)) * 2.6, l = Math.hypot(nx, ny, 1), o = (y * S + x) * 4; D[o] = (nx / l * .5 + .5) * 255; D[o + 1] = (ny / l * .5 + .5) * 255; D[o + 2] = (1 / l * .5 + .5) * 255; D[o + 3] = 255; }
  }, false));
  /* an overhand knot as a curve */
  const KN = 48, KC = []; for (let i = 0; i <= KN; i++) {
    const f = i / KN, t = Math.PI + f * TAU, e = Math.min(f, 1 - f) * TAU, w = Math.exp(-Math.pow(e / .62, 2)); let x = Math.sin(t) + 1.75 * Math.sin(2 * t), y = Math.cos(t) - 1.75 * Math.cos(2 * t) + 2.75 * w - .42, z = -1.05 * Math.sin(3 * t);
    if (f < .5) { x -= 2.3 * w; z += .5 * w; } else { x += 2.3 * w; z -= .5 * w; } KC.push([x * .92, y * .92, z]);
  }
  const MAX = 380, SUB = 7, B1 = new Float32Array(MAX * 3), B2 = new Float32Array(MAX * 3), B3 = new Float32Array(MAX * 3);
  class Strand {
    constructor(d, K) {
      this.K = K; const n = MAX * (K + 1), ix = new Uint16Array((MAX - 1) * K * 6); let o = 0;
      for (let i = 0; i < MAX - 1; i++) for (let k = 0; k < K; k++) { const p = i * (K + 1) + k, q = p + K + 1; ix[o++] = p; ix[o++] = p + 1; ix[o++] = q; ix[o++] = q; ix[o++] = p + 1; ix[o++] = q + 1; }
      const g = this.g = new T.BufferGeometry(); this.p = new Float32Array(n * 3); this.n = new Float32Array(n * 3); this.u = new Float32Array(n * 2);
      g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.BufferAttribute(this.n, 3)); g.setAttribute('uv', new T.BufferAttribute(this.u, 2)); g.setIndex(new T.BufferAttribute(ix, 1)); g.boundingSphere = new T.Sphere(new T.Vector3(), 50);
      this.C = []; this.S = []; for (let k = 0; k <= K; k++) { this.C.push(Math.cos(k / K * TAU)); this.S.push(Math.sin(k / K * TAU)); }
      this.mesh = new T.Mesh(g, new T.MeshStandardMaterial({ map: sheath(d), normalMap: bump(), normalScale: new T.Vector2(1.1, 1.1), roughness: .8, envMap, envMapIntensity: .5, side: T.DoubleSide, shadowSide: T.FrontSide })); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true;
    }
    set(P, n, r) {
      const { p, n: N, u, K, C, S } = this; let nx = 0, ny = 0, nz = 1, arc = 0, o = 0, w = 0;
      for (let i = 0; i < n; i++) {
        const a = Math.max(0, i - 1) * 3, b = Math.min(n - 1, i + 1) * 3, c = i * 3; let tx = P[b] - P[a], ty = P[b + 1] - P[a + 1], tz = P[b + 2] - P[a + 2]; const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
        const d = nx * tx + ny * ty + nz * tz; nx -= d * tx; ny -= d * ty; nz -= d * tz; let l = Math.hypot(nx, ny, nz); if (l < 1e-4) { nx = ty; ny = -tx; nz = 0; l = Math.hypot(nx, ny) || 1; } nx /= l; ny /= l; nz /= l;
        const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx; if (i) arc += Math.hypot(P[c] - P[c - 3], P[c + 1] - P[c - 2], P[c + 2] - P[c - 1]);
        const v = arc / (r * 8.4), rr = i === 0 || i === n - 1 ? r * .55 : r;
        for (let k = 0; k <= K; k++) { const x = nx * C[k] + bx * S[k], y = ny * C[k] + by * S[k], z = nz * C[k] + bz * S[k]; N[o] = x; p[o++] = P[c] + x * rr; N[o] = y; p[o++] = P[c + 1] + y * rr; N[o] = z; p[o++] = P[c + 2] + z * rr; u[w++] = k / K; u[w++] = v; }
      }
      this.g.setDrawRange(0, (n - 1) * K * 6); for (const k of ['position', 'normal', 'uv']) this.g.attributes[k].needsUpdate = true;
    }
  }
  const H = Math.PI / 2, V = a => a.map(q => new T.Vector2(q[0], q[1])), arcs = (R, a0, a1, cy, n, cx) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [Math.max(0, cx + R * Math.cos(a)), cy + R * Math.sin(a)]; });
  const END = {
    ball: () => new T.SphereGeometry(1, 36, 24), pill: () => new T.CapsuleGeometry(.62, 1.15, 10, 28), ring: () => new T.TorusGeometry(.78, .3, 18, 40),
    bell: () => new T.LatheGeometry(V([[0, -1.02], [.9, -1.02], [1.02, -.9], [.98, -.7], [.8, -.2], [.6, .45], [.42, .85], [.2, 1.02], [0, 1.05]]), 36),
    stack: () => new T.LatheGeometry(V([[0, -1.05], ...arcs(.34, -H, H, -.7, 10, .62), ...arcs(.34, -H, H, 0, 10, .52), ...arcs(.3, -H, H, .66, 10, .36), [0, .98]]), 36)
  };
  const DOWN = new T.Vector3(0, -1, 0), dir = new T.Vector3();
  /* d: { cords: [[main, second, weave]], end, tone, metal }, R: thickness, nn: how many guide points */
  return function rope(d, R, nn, K = 12) {
    const g = new T.Group(), ss = d.cords.map(c => new Strand(c, K)), X = new Float32Array(nn * 3), z0 = R * (d.size || 2.1); ss.forEach(s => g.add(s.mesh));
    const m = new T.MeshPhysicalMaterial({ color: d.tone, roughness: d.metal ? .26 : .38, metalness: d.metal ? 1 : 0, clearcoat: d.metal ? 0 : .7, clearcoatRoughness: .22, envMap }), end = new T.Mesh(END[d.end](), m), cap = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 30), m);
    end.scale.setScalar(z0); [end, cap].forEach(o => { o.castShadow = o.receiveShadow = true; g.add(o); });
    return {
      g, X, end,
      build(knots) {
        let n = 0; for (let i = 0; i < nn - 1; i++) { const a = Math.max(0, i - 1) * 3, b = i * 3, c = b + 3, e = Math.min(nn - 1, i + 2) * 3; for (let k = 0; k < SUB; k++) { const f = k / SUB, f2 = f * f, f3 = f2 * f; for (let q = 0; q < 3; q++) B1[n * 3 + q] = .5 * (2 * X[b + q] + (X[c + q] - X[a + q]) * f + (2 * X[a + q] - 5 * X[b + q] + 4 * X[c + q] - X[e + q]) * f2 + (3 * X[b + q] - X[a + q] - 3 * X[c + q] + X[e + q]) * f3); n++; } }
        for (let q = 0; q < 3; q++) B1[n * 3 + q] = X[(nn - 1) * 3 + q]; n++;
        let P = B1, len = n; const ks = (knots || []).filter(k => k.p > .002);
        if (ks.length) {
          let o = 0, i = 0; const push = (x, y, z) => { if (o < MAX * 3 - 3) { B2[o++] = x; B2[o++] = y; B2[o++] = z; } };
          for (const kn of ks) {
            const sc = R / .74 * (1 + .9 * Math.pow(1 - kn.p, 1.5)), w = smooth(0, .45, kn.p), half = sc * 2.6, at = kn.s * (n - 1), ci = Math.max(1, Math.min(n - 2, Math.round(at))), q = ci * 3; let tx = B1[q + 3] - B1[q - 3], ty = B1[q + 4] - B1[q - 2]; const step = Math.hypot(tx, ty) / 2 || 1; tx /= step * 2; ty /= step * 2;
            const nx = -ty * (kn.flip ? -1 : 1), ny = tx * (kn.flip ? -1 : 1), span = half / step, cf = at - ci, cx = B1[q] + tx * step * cf, cy = B1[q + 1] + ty * step * cf;
            while (i < at - span && i < n) { push(B1[i * 3], B1[i * 3 + 1], B1[i * 3 + 2]); i++; }
            for (let k = 0; k <= KN; k++) { const c = KC[k], a = -half + 2 * half * k / KN, x = a * (1 - w) + c[0] * sc * w, y = c[1] * sc * w; push(cx + tx * x + nx * y, cy + ty * x + ny * y, B1[q + 2] + c[2] * sc * w); }
            while (i <= at + span && i < n) i++;
          }
          while (i < n) { push(B1[i * 3], B1[i * 3 + 1], B1[i * 3 + 2]); i++; } P = B2; len = o / 3;
        }
        const ns = ss.length;
        if (ns === 1) ss[0].set(P, len, R);
        else { const r = R * .5, per = R * 8.4, ax = R * .92, az = R * .46; for (let s = 0; s < ns; s++) { let arc = 0; for (let i = 0; i < len; i++) { const a = Math.max(0, i - 1) * 3, b = Math.min(len - 1, i + 1) * 3, c = i * 3; let tx = P[b] - P[a], ty = P[b + 1] - P[a + 1], tz = P[b + 2] - P[a + 2]; const l = Math.hypot(tx, ty, tz) || 1; tx /= l; ty /= l; tz /= l; const h = Math.hypot(tx, ty) || 1e-3, nx = -ty / h, ny = tx / h, bx = -tz * ny, by = tz * nx, bz = tx * ny - ty * nx; if (i) arc += Math.hypot(P[c] - P[c - 3], P[c + 1] - P[c - 2], P[c + 2] - P[c - 1]); const f = (arc / per + s / ns) * TAU, x = ax * Math.sin(f), z = az * (Math.sin(2 * f) + .9 * Math.cos(f)); B3[c] = P[c] + nx * x + bx * z; B3[c + 1] = P[c + 1] + ny * x + by * z; B3[c + 2] = P[c + 2] + bz * z; } ss[s].set(B3, len, r); } }
        const e = (len - 1) * 3; dir.set(P[e] - P[e - 6], P[e + 1] - P[e - 5], P[e + 2] - P[e - 4]).normalize(); const cr = R * (ns === 1 ? 1.14 : 1.45);
        end.position.set(P[e], P[e + 1], P[e + 2]).addScaledVector(dir, z0 * .74); end.quaternion.setFromUnitVectors(DOWN, dir); if (d.end === 'ring') end.rotateY(.5);
        cap.scale.set(cr, cr, cr); cap.position.set(P[e], P[e + 1], P[e + 2]).addScaledVector(dir, -cr * .3); cap.quaternion.setFromUnitVectors(DOWN, dir);
      }
    };
  };
})();
const FRIENDS = {
  maya: { cords: [['#E8341C', '#FFF1DC', 'fleck']], end: 'ball', tone: '#FFF1DC' }, mum: { cords: [['#F5B816', '#FFFFFF', 'check']], end: 'pill', tone: '#1F4FE0' }, theo: { cords: [['#0E8A5F', '#F7A8C4', 'half']], end: 'stack', tone: '#F7A8C4' },
  jonah: { cords: [['#1A1A22', '#FF7A1A', 'spiral']], end: 'ring', tone: '#FF7A1A' }, me: { cords: [['#1F4FE0', '#FFFFFF', 'spiral']], end: 'ball', tone: '#FFF6EE' },
  lisbon: { cords: [['#1A1A22', '#FF7A1A', 'spiral'], ['#F28BB4', '#7A1230', 'fleck'], ['#E8341C', '#FFF1DC', 'fleck'], ['#1F4FE0', '#FFFFFF', 'spiral']], end: 'bell', tone: '#d8b26a', metal: 1, size: 1.7 }
};

/* ---------- the whale from Filmglade's "The Long Song" ---------- */
const SEANOISE = `float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}`;
const makeWhale = (() => {
  let geo; const N = 90, Q = 36;
  const shape = () => {
    const v = [], ix = [], uv = [], rad = s => { const a = Math.pow(Math.sin(Math.PI * Math.pow(Math.min(1, s * .94 + .02), .62)), .8); return .06 * Math.sqrt(Math.min(1, s / .05)) + a * 1.18 * Math.sqrt(Math.min(1, s / .055)) * (s > .5 ? 1 - Math.pow((s - .5) * 2, 1.5) * .62 : 1); };
    for (let i = 0; i <= N; i++) { const s = i / N, r = rad(s); for (let j = 0; j <= Q; j++) { const a = j / Q * TAU, c = Math.cos(a); v.push(5.4 - s * 10.8, c * r * (c < 0 ? (s < .5 ? 1.12 : .95) : .86) + s * s * .4, Math.sin(a) * r); uv.push(s, j / Q); } }
    for (let i = 0; i < N; i++) for (let j = 0; j < Q; j++) { const q = i * (Q + 1) + j; ix.push(q, q + Q + 1, q + 1, q + 1, q + Q + 1, q + Q + 2); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
    const fin = (pts, depth) => { const s = new T.Shape(); s.moveTo(...pts[0]); s.splineThru(pts.slice(1).map(p => new T.Vector2(...p))); const f = new T.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 3, curveSegments: 30 }); f.rotateX(Math.PI / 2); return f; };
    const out = [[g, 0]]; for (const s of [-1, 1]) {
      const a = fin([[2.4, .7 * s], [1.6, 2.2 * s], [.4, 4.1 * s], [-.1, 4.3 * s], [.5, 2.6 * s], [1.2, .7 * s], [2.4, .7 * s]], .07); a.translate(0, -.5, 0); out.push([a, 1]);
      const f = fin([[-4.9, .02 * s], [-5.4, s], [-6.5, 2.2 * s], [-6.2, 1.1 * s], [-6, .02 * s], [-4.9, .02 * s]], .06); f.translate(0, .45, 0); out.push([f, 2]);
    }
    return out;
  };
  /* o: skin, belly, light from above, light from below, water colour, how fast the water hides it */
  return o => {
    geo = geo || shape(); const g = new T.Group(), uT = { value: 0 }, c = k => ({ value: new T.Vector3(...o[k]) });
    for (const [q, f] of geo) {
      const m = new T.Mesh(q, new T.ShaderMaterial({
        side: T.DoubleSide, toneMapped: false, uniforms: { uT, uF: { value: f }, uSkin: c('skin'), uBel: c('belly'), uTop: c('top'), uLow: c('low'), uSea: c('sea'), uHide: { value: o.hide } },
        vertexShader: `varying vec3 vN,vW,vV;varying vec2 u;uniform float uT,uF;void main(){u=uv;vec3 p=position;float s=clamp((5.4-p.x)/10.8,0.,1.2);p.y+=sin(uT*.9-s*2.6)*pow(s,2.)*1.25;if(uF>.5&&uF<1.5){float d=max(abs(p.z)-.7,0.);p.y+=sin(uT*.9-.6)*d*.28-d*.22;}vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vec4 e=viewMatrix*w;vV=w.xyz-cameraPosition;gl_Position=projectionMatrix*e;}`,
        fragmentShader: `varying vec3 vN,vW,vV;varying vec2 u;uniform float uT,uF,uHide;uniform vec3 uSkin,uBel,uTop,uLow,uSea;` + SEANOISE + `void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 v=normalize(vV);
          float b=uF<.5?smoothstep(.31,.4,u.y)*smoothstep(.69,.6,u.y)*smoothstep(.56,.4,u.x):0.;float g=uF<.5?.5+.5*cos(u.y*6.2832*44.):0.;
          vec3 c=mix(uSkin,uBel*(1.-g*.4),b);if(uF<.5)c*=.86+.18*ns(u*vec2(46.,30.))+.1*ns(u*vec2(190.,120.));vec3 k=c*(mix(uLow,uTop,n.y*.5+.5)+uTop*max(dot(n,normalize(vec3(-.35,.9,.5))),0.)*.9);
          float ca=pow(1.-abs(ns(vW.xz*7.+uT*.4)-ns(vW.xz*8.1-uT*.3+9.)),12.);k+=uTop*ca*max(n.y,0.)*.14*step(.001,uHide)+uTop*pow(1.-max(dot(n,-v),0.),3.)*.16;
          float e=uF<.5?smoothstep(.013,.006,length((u-vec2(.17,.3))*vec2(1.,.55)))+smoothstep(.013,.006,length((u-vec2(.17,.7))*vec2(1.,.55))):0.;k=mix(k,vec3(.01),e);
          gl_FragColor=vec4(mix(k,uSea,clamp(1.-exp(-max(-vW.z,0.)*uHide),0.,1.)),1.);}`
      })); m.frustumCulled = false; g.add(m);
    }
    g.rotation.order = 'YZX'; g.userData.swim = t => uT.value = t; return g;
  };
})();

/* ---------- props ---------- */
function makeCup() {
  const g = new T.Group(), pts = a => a.map(([x, y]) => new T.Vector2(x, y));
  const coffee = new T.Mesh(new T.LatheGeometry(pts([[0, .03], [.27, .03], [.345, .74], [0, .74]]), 40), new T.MeshPhysicalMaterial({ color: '#6b3216', roughness: .35, clearcoat: 1, envMap }));
  const milk = new T.Mesh(new T.LatheGeometry(pts([[0, .74], [.345, .74], [.375, 1.0], [0, 1.0]]), 40), new T.MeshPhysicalMaterial({ color: '#f2dcbc', roughness: .4, clearcoat: 1, envMap }));
  const band = new T.Mesh(new T.LatheGeometry(pts([[.3, .2], [.312, .2], [.354, .6], [.342, .6]]), 40), new T.MeshStandardMaterial({ color: '#2a130c', roughness: .55, envMap }));
  const shell = new T.Mesh(new T.LatheGeometry(pts([[0, 0], [.285, 0], [.3, .02], [.392, 1.1], [.415, 1.12], [.415, 1.15], [.385, 1.15]]), 40), new T.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: .2, roughness: .05, clearcoat: 1, envMap, envMapIntensity: 1.6, depthWrite: false }));
  const cream = new T.MeshPhysicalMaterial({ color: '#fff3df', roughness: .5, clearcoat: .4, envMap });
  for (let i = 0; i < 4; i++) { const r = [.24, .18, .11, .04][i], m = new T.Mesh(new T.TorusGeometry(r, .115 - i * .014, 14, 30), cream); m.rotation.x = Math.PI / 2 + .1; m.position.y = 1.08 + i * .115; m.castShadow = true; g.add(m); }
  const tip = new T.Mesh(new T.ConeGeometry(.07, .16, 16), cream); tip.position.y = 1.54; g.add(tip);
  const straw = new T.Mesh(new T.CylinderGeometry(.032, .032, 1.25, 14), gloss('#e2612d')); straw.position.set(.13, 1.3, .06); straw.rotation.z = -.16; straw.castShadow = true;
  const badge = new T.Mesh(coinGeo(), gloss('#e9973a')); badge.scale.setScalar(.3); badge.position.set(0, .4, .335); badge.rotation.x = -.11;
  [coffee, milk, band].forEach(m => { m.castShadow = true; g.add(m); }); shell.renderOrder = 3; g.add(shell, straw, badge); return g;
}
function coinGeo() {
  if (coinGeo.g) return coinGeo.g;
  const s = new T.Shape(), n = 14; for (let i = 0; i <= 168; i++) { const a = i / 168 * TAU, r = .5 + .03 * Math.cos(a * n); i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(r, 0); }
  return coinGeo.g = extrude(s, .07, .02, { curveSegments: 2, bevelSegments: 3 });
}
function makeCoin() {
  const g = new T.Group(), rim = gloss('#e79a3d', { roughness: .3, metalness: .25 }), dark = gloss('#4a2210');
  g.add(new T.Mesh(coinGeo(), rim));
  for (const z of [.062, -.062]) {
    const r = new T.Mesh(new T.TorusGeometry(.36, .018, 10, 48), rim); r.position.z = z; g.add(r);
    const b = new T.Mesh(beanGeo(), dark); b.scale.setScalar(.42); b.position.z = z; b.rotation.z = .7; if (z < 0) b.rotation.y = Math.PI; g.add(b);
  }
  return g;
}
function beanGeo() {
  if (beanGeo.g) return beanGeo.g;
  const g = new T.SphereGeometry(.5, 40, 28), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i) * .7, z = p.getZ(i) * .5; const w = .035 * Math.sin(x * 6);
    if (z > 0) z = z * .72 - .13 * Math.exp(-Math.pow((y - w) / .05, 2)) * (1 - smooth(.36, .5, Math.abs(x)));
    p.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals(); return beanGeo.g = g;
}
function bubble(text, bg, ink, w, h, side) {
  const g = new T.Group(), r = Math.min(h / 2, .22), s = rr(w, h, r);
  const b = new T.Mesh(extrude(s, .1, .045), gloss(bg)); b.castShadow = true; g.add(b);
  const t = new T.Shape(); t.moveTo(0, 0); t.quadraticCurveTo(.02, -.16, -.16 * side, -.25); t.quadraticCurveTo(.16 * side, -.2, .26 * side, 0); t.closePath();
  const tail = new T.Mesh(extrude(t, .08, .02), b.material); tail.position.set(-side * (w / 2 - .3), -h / 2 + .05, 0); tail.castShadow = true; g.add(tail);
  const k = 300, m = canvasTex(Math.round(w * k), Math.round(h * k), (c, W, H) => { c.fillStyle = ink; c.textAlign = 'center'; c.textBaseline = 'middle'; let f = H * .42; c.font = `650 ${f}px Archivo,Arial,sans-serif`; const mw = c.measureText(text).width; if (mw > W * .84) c.font = `650 ${f * W * .84 / mw}px Archivo,Arial,sans-serif`; c.fillText(text, W / 2, H * .53); });
  const f = flat(w, h, pic(m, { depthWrite: false })); f.position.z = .099; f.renderOrder = 2; g.add(f); return g;
}
function makeHouse() {
  const g = new T.Group(), mat = (c, o) => gloss(c, { roughness: .55, clearcoat: .35, ...o });
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const box = (w, h, d, c, x, y, z, o) => add(new T.BoxGeometry(w, h, d), mat(c, o), x, y, z);
  box(1.5, .07, .98, '#a4713f', 0, .035, 0); box(1.5, .05, .98, '#79a843', 0, .095, 0); box(.2, .012, .34, '#efe6d6', -.04, .125, .33);
  const w = .82, h = .4, k = .3, shape = new T.Shape([[-w / 2, 0], [w / 2, 0], [w / 2, h], [0, h + k], [-w / 2, h]].map(q => new T.Vector2(...q)));
  const body = add(new T.ExtrudeGeometry(shape, { depth: .56, bevelEnabled: false }), mat('#fff7ea'), -.04, .12, -.4);
  const slope = Math.atan2(k, w / 2), len = Math.hypot(k, w / 2) + .1;
  for (const d of [-1, 1]) { const f = box(len, .05, .7, '#d9583a', -.04 + d * (w / 4 + .018), .12 + h + k / 2 + .022, -.12); f.rotation.z = -d * slope; }
  box(.1, .26, .1, '#b8472e', .18, .72, -.22); box(.15, .27, .03, '#2f5f86', -.04, .255, .165);
  for (const x of [-.27, .19]) { box(.17, .16, .02, '#ffffff', x, .33, .165); box(.13, .12, .03, '#ffd98a', x, .33, .166, { emissive: '#ffb84d', emissiveIntensity: .35 }); }
  for (const [x, z, q] of [[.58, .14, 1], [.6, -.24, .8], [-.62, -.2, .9]]) { box(.045, .16, .045, '#7a5230', x, .2, z); const t = add(new T.SphereGeometry(.15 * q, 20, 16), mat('#4f8f3a'), x, .34, z); t.scale.y = 1.25; }
  return g;
}

/* ================= world 1: Rondo, seen from above ================= */
function rondo() {
  const s = new T.Scene(), ph = phone(['rondo0', 'rondo2', 'rondo12']); s.add(ph);
  const fl = tex('floor.jpg'); fl.wrapS = fl.wrapT = T.MirroredRepeatWrapping; fl.repeat.set(5, 3.9);
  const floor = flat(30, 30, new T.MeshBasicMaterial({ map: fl, toneMapped: false, color: '#e3cdb9' })); floor.position.z = -2.6; s.add(floor);
  const spot = (r, x, y, z, o = 1) => { const m = flat(r, r, pic(softDot, { depthWrite: false, opacity: o })); m.position.set(x, y, z); return m; };
  s.add(spot(8.6, .55, -.7, -2.58, .95));
  const chairs = new T.Group(), ct = tex('chair.webp');
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .17, c = flat(1.55, 1.55, pic(ct)); c.position.set(Math.cos(a) * 3.55, Math.sin(a) * 3.55, -1.3); c.rotation.z = a - Math.PI / 2; const d = spot(2, c.position.x + .15, c.position.y - .2, -2.5, .8); chairs.add(d, c); }
  s.add(chairs);
  const pt = tex('plant.webp'); for (const [x, y, r] of [[-4.3, 1.75, 1.9], [4.4, -1.6, 2.1], [4.2, 2.2, 1.5], [-1.9, -4.1, 1.8]]) { const m = flat(r, r, pic(pt)); m.position.set(x, y, -.9); s.add(spot(r * 1.1, x + .3, y - .4, -2.4), m); }
  const table = flat(5.5, 5.5, pic(tex('turntable.webp'))); table.position.z = -.14; table.renderOrder = 1; s.add(table);
  const ring = new T.Group(), plates = [];
  ['burger', 'pizza', 'salad', 'seafood', 'tart', 'pasta', 'chicken', 'hotdog'].forEach((f, i) => { const o = new T.Group(), m = flat(1.36, 1.36, pic(tex('t-' + f + '.webp'))); m.position.z = -.05; m.renderOrder = 3; const d = spot(1.75, 0, 0, -.13, .72); d.renderOrder = 2; o.add(d, m); o.userData = { d, a: i / 8 * TAU }; ring.add(o); plates.push(o); });
  s.add(ring);
  const ps = flat(1.7, 2.75, pic(softDot, { depthWrite: false, opacity: .95 })); ps.position.set(.09, -.12, -.125); ps.renderOrder = 4; s.add(ps);
  const st = canvasTex(1024, 1024, (g, w) => {
    g.fillStyle = '#fffaf0'; g.fillRect(0, 0, w, w); g.filter = 'blur(8px)'; g.fillStyle = 'rgba(92,70,110,.42)';
    for (const [x, y, a, k] of [[300, 250, .5, .9], [770, 330, 2.5, 1], [640, 820, 3.9, .95], [200, 800, -.5, .8]]) { g.save(); g.translate(x, y); g.rotate(a); g.scale(k * .62, k * .62); for (let i = 0; i < 14; i++) for (const d of [-1, 1]) { g.save(); g.translate(i * 30, 0); g.rotate(d * .95); g.beginPath(); g.ellipse(70, 0, 80 - i * 3, 10, 0, 0, TAU); g.fill(); g.restore(); } g.restore(); }
  });
  const light = flat(13, 13, new T.MeshBasicMaterial({ map: st, blending: T.MultiplyBlending, transparent: true, depthWrite: false, toneMapped: false })); light.position.z = -.01; light.renderOrder = 6; s.add(light);
  let R = 2.1;
  return {
    scene: s, phone: ph, C: [0, 0, 0], P: new T.Vector3(),
    layout(asp) { const tall = asp < .8; R = tall ? 1.62 : 1.85; place(this, false, -1.24, 1.24, 1.75, asp); },
    tick(t, u) {
      const spin = u * 1.25 + (calm ? 0 : t * .035), out = 1 + smooth(.5, 1, u) * .5;
      plates.forEach(o => { const a = o.userData.a + spin; o.position.set(Math.cos(a) * R * out, Math.sin(a) * R * out, 0); o.rotation.z = a * .5; o.userData.d.position.set(Math.cos(-o.rotation.z - .9) * .13, Math.sin(-o.rotation.z - .9) * .13, -.13); });
      if (!calm) st.offset.set(Math.sin(t * .4) * .006, t * .002);
    }
  };
}

/* ================= world 4: Stampuccino ================= */
function coffee() {
  const s = new T.Scene(), ph = phone(['st10', 'st22', 'st46']); s.add(ph);
  const bg = liquid('#f8e6c9', '#dc9c55', '#6d3217', 4.0, 17); bg.position.z = -4; s.add(bg);
  s.add(new T.HemisphereLight('#fff4e2', '#b0683a', 2.2)); const d = new T.DirectionalLight('#fff', 2.6); d.position.set(-3, 5, 6); s.add(d);
  const rnd = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647)(77);
  const n = 54, beans = new T.InstancedMesh(beanGeo(), new T.MeshPhysicalMaterial({ color: '#54250f', roughness: .42, clearcoat: .7, clearcoatRoughness: .3, envMap }), n), data = [];
  for (let i = 0; i < n; i++) data.push({ a: rnd() * TAU, r: 1.15 + rnd() * 2.7, z: -2.4 + rnd() * 3.6, s: .17 + rnd() * .2, v: .4 + rnd(), p: rnd() * TAU });
  s.add(beans);
  const coins = []; for (let i = 0; i < 8; i++) { const c = makeCoin(); c.userData = { a: i / 8 * TAU + .35, r: 1.55 + (i % 3) * .5, z: -1 + (i % 4) * .5, s: .5 + (i % 3) * .14 }; coins.push(c); s.add(c); }
  const cups = [makeCup(), makeCup()]; s.add(...cups); let tall = false;
  const o = new T.Object3D();
  return {
    scene: s, phone: ph, P: new T.Vector3(), C: [0, 0, 0],
    layout(asp) { tall = asp < .8; place(this, false, -1.1, 1.1, 1.6, asp); },
    tick(t, u, mx) {
      const tt = calm ? 0 : t, k = u * 1.1; bg.userData.paint(tt + u * 9); const sx = tall ? .56 : 1;
      data.forEach((b, i) => { const a = b.a + k * b.v * .6 + tt * .04 * b.v; o.position.set(Math.cos(a) * b.r * sx * 1.1, Math.sin(a) * b.r * .72 * (tall ? 1.25 : 1), b.z); o.rotation.set(b.p + tt * .25 * b.v + u * 2, b.p * 2 + u * 3 * b.v, b.p); o.scale.setScalar(b.s); o.updateMatrix(); beans.setMatrixAt(i, o.matrix); }); beans.instanceMatrix.needsUpdate = true;
      coins.forEach((c, i) => { const q = c.userData, a = q.a + k * .8 + tt * .05; c.position.set(Math.cos(a) * q.r * sx * 1.2, Math.sin(a) * q.r * .62 * (tall ? 1.35 : 1), q.z); c.rotation.set(.2 + Math.sin(tt * .5 + i) * .3, u * 7 + i + tt * .3, .2); c.scale.setScalar(q.s); });
      cups.forEach((c, i) => { const g = i ? 1 : -1; c.position.set(g * (tall ? .72 : 1.42), (tall ? (i ? .55 : -1.35) : -.78) + Math.sin(tt * .7 + i * 2) * .05, tall ? -.75 : (i ? -.5 : .1)); c.rotation.set(.12, g * .4 + mx * .3 + u * g, g * -.14); c.scale.setScalar(tall ? .7 : 1.02); });
    }
  };
}

/* ================= world 2: Tautline, every chat is a cord on the rail ================= */
function tautline() {
  const s = new T.Scene(), ph = phone(['taut7', 'taut10', 'taut4', 'taut11']); s.add(ph);
  /* the pink wall, with the same band of sunlight as in the app */
  const wt = canvasTex(1024, 768, (g, w, h) => {
    g.fillStyle = '#c4476c'; g.fillRect(0, 0, w, h); g.filter = 'blur(12px)';
    const l = g.createLinearGradient(0, 0, w, h); l.addColorStop(0, '#f39aa8'); l.addColorStop(.55, '#e8788f'); l.addColorStop(1, '#de6787'); g.fillStyle = l;
    for (const [a, b, c, d] of [[-60, 400, 210, -60], [470, 770, 560, 250], [850, 1100, 900, 640]]) { g.beginPath(); g.moveTo(a, -40); g.lineTo(b, -40); g.lineTo(c, h + 40); g.lineTo(d, h + 40); g.fill(); }
    g.filter = 'none'; const d = g.getImageData(0, 0, w, h), D = d.data; let q = 5; for (let i = 0; i < D.length; i += 4) { q = (q * 16807) % 2147483647; const v = 1 + (q / 2147483647 - .5) * .045; D[i] *= v; D[i + 1] *= v; D[i + 2] *= v; } g.putImageData(d, 0, 0);
  });
  const wall = flat(15, 9.4, new T.MeshBasicMaterial({ map: wt, toneMapped: false })), shade = flat(15, 9.4, new T.ShadowMaterial({ color: '#4a0f28', opacity: .38 })); wall.position.z = -1.12; shade.position.z = -1.11; shade.receiveShadow = true; s.add(wall, shade);
  s.add(new T.HemisphereLight('#ffffff', '#e59aac', 2.0)); const sun = new T.DirectionalLight('#fff3e2', 4.6); sun.position.set(-3.4, 5.2, 8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 4; sun.shadow.bias = -.0006; sun.shadow.normalBias = .014; s.add(sun, sun.target);
  const RZ = -.62, RR = .042, rod = new T.Mesh(new T.CylinderGeometry(RR, RR, 14, 28).rotateZ(Math.PI / 2), new T.MeshStandardMaterial({ color: '#e9e4e6', metalness: 1, roughness: .22, envMap })); rod.castShadow = rod.receiveShadow = true; s.add(rod);
  /* the five closest people, in the same order as in the app */
  const WRAP = 9, HANG = 10, list = [['maya', 'Maya', .066], ['lisbon', 'Lisbon', .078], ['mum', 'Mum', .062], ['theo', 'Theo', .064], ['jonah', 'Jonah', .06]].map(([k, name, R], i) => {
    const c = CORD(FRIENDS[k], R, WRAP + HANG, 10); s.add(c.g);
    const tag = flat(.56, .16, pic(canvasTex(448, 128, (g, w, h) => { g.fillStyle = '#2b0a1a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '640 66px Archivo,Arial,sans-serif'; g.fillText(name, w / 2, h / 2); }))); tag.renderOrder = 3; s.add(tag);
    return { c, R, tag, a: 0, v: 0, i };
  });
  /* you and Maya: two big cords that tie themselves together as you scroll */
  const big = [CORD({ ...FRIENDS.me, size: 1.75 }, .135, 18, 16), CORD({ ...FRIENDS.maya, size: 1.75 }, .135, 18, 16)]; s.add(big[0].g, big[1].g);
  let tall = false, P = [], ry = 1, was = 0, wu = 0, wm = 0;
  return {
    scene: s, phone: ph, P: new T.Vector3(), C: [0, 0, 0],
    layout(asp) {
      tall = asp < .8; place(this, false, -1.1, 1.1, 1.6, asp); const w = clamp((asp - .8) / .9);
      /* x, length */
      P = tall ? [[-.74, 1.0], [-9, .6], [.76, .7], [9, .8], [9, .6]] : [[-2.3 * mix(.62, 1, w), 1.2], [-1.66 * mix(.62, 1, w), .98], [-1.02 * mix(.8, 1, w), .72], [1.1 * mix(.8, 1, w), 1.04], [1.86 * mix(.62, 1, w), .8]];
      ry = tall ? 1.0 : .98; rod.position.set(0, ry, RZ); list.forEach((o, n) => { o.c.g.visible = o.tag.visible = Math.abs(P[n][0]) < 5; if (tall) o.tag.visible = false; }); const e = tall ? 2.4 : asp > 1.9 ? 7.4 : 5, c = sun.shadow.camera; c.left = -e; c.right = e; c.top = tall ? 2.1 : 3.3; c.bottom = -c.top; c.near = 1; c.far = 18; c.updateProjectionMatrix();
    },
    tick(t, u, mx) {
      const tt = calm ? 0 : t, dt = clamp(t - was, 0, .04), du = u - wu, dm = mx - wm; was = t; wu = u; wm = mx;
      list.forEach(({ c, R, tag, i }, n) => {
        if (!c.g.visible) return; const o = list[n], [x0, len] = P[n], X = c.X, r = RR + R * .96;
        /* a cord swings when the page moves or the mouse brushes past it */
        if (!calm) { const near = Math.exp(-Math.pow((mx * 2.7 - x0) / .5, 2)); o.v += (-o.a * 30 - o.v * 1.9) * dt - clamp(du, -.03, .03) * (n % 2 ? 5 : -5) + clamp(dm, -.05, .05) * near * 16; o.v = clamp(o.v, -3, 3); o.a = clamp(o.a + o.v * dt, -.6, .6); }
        const a = o.a + Math.sin(tt * .9 + n * 1.7) * .022;
        for (let k = 0; k < WRAP; k++) { const f = (WRAP - 1 - k) / (WRAP - 1) * Math.PI * 3.5; X[k * 3] = x0 - (WRAP - 1 - k) / (WRAP - 1) * R * 3.2; X[k * 3 + 1] = ry - r * Math.sin(f); X[k * 3 + 2] = RZ + r * Math.cos(f); }
        for (let k = 1; k <= HANG; k++) { const f = k / HANG, q = a * (.35 + .65 * f), j = (WRAP + k - 1) * 3; X[j] = x0 + Math.sin(q) * len * f; X[j + 1] = ry - Math.cos(q) * len * f; X[j + 2] = RZ + r - .05 * f; }
        const kn = n === 0 ? [{ s: .84, p: smooth(.04, .3, u) }] : n === 1 ? [{ s: .72, p: 1 }, { s: .88, p: smooth(.1, .36, u), flip: 1 }] : n === 2 ? [{ s: .84, p: smooth(.16, .42, u) }] : [];
        c.build(kn); tag.material.opacity = 1 - smooth(.08, .24, u); tag.position.set(c.end.position.x, c.end.position.y - R * 2.1 - .13, RZ - .1);
      });
      /* the two big cords come in from the sides, cross behind the phone and tie up */
      const pull = smooth(0, .46, u), low = tall ? -1.12 : -.84, sp = tall ? .62 : 1, away = smooth(.62, 1, u) * .5;
      big.forEach((c, n) => {
        const d = n ? -1 : 1, X = c.X; for (let k = 0; k < 18; k++) { const f = (k - 6) / 11, x = mix(-3.9, mix(tall ? -.1 : 0, 1.62, pull), f) * d * sp, y = low - away + (n ? .16 : -.02) + Math.sin(f * 4.6 + n * 1.9 + tt * .5) * .12 * (1.25 - pull * .5) + (f > .8 ? (f - .8) * 1.1 * (n ? 1 : .5) : 0); X[k * 3] = x; X[k * 3 + 1] = y; X[k * 3 + 2] = -.42 + (n ? .1 : -.1) - .1 * Math.sin(f * 6); }
        c.build([{ s: (6 + 11 * (n ? .5 : .56)) / 17, p: smooth(n ? .14 : .06, n ? .48 : .4, u), flip: n }]);
      });
    }
  };
}

/* ================= world 3: Daylong, one day passing over four homes ================= */
/* the homes are the real models from the app; the file is large, so it loads after the first screen */
const LEAF = [6, 14];
function unpackHomes() {
  const bin = Uint8Array.from(atob(HOMES.data), c => c.charCodeAt(0)).buffer, L = new T.TextureLoader(), mats = new Map(), homes = [0, 1, 2, 3].map(() => ({ g: new T.Group(), roof: new T.Group() }));
  const maps = Array.from({ length: HOMES.maps }, (_, i) => { const t = L.load(`tex/h${i}.${LEAF.includes(i) ? 'webp' : 'jpg'}`); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; }), glow = [], glass = [];
  for (const m of HOMES.meta) {
    const g = new T.BufferGeometry(), [p, u, n, c, i] = m.o;
    g.setAttribute('position', new T.BufferAttribute(new Uint16Array(bin, p, m.v * 3), 3, true)); g.setAttribute('uv', new T.Float16BufferAttribute(new Uint16Array(bin, u, m.v * 2), 2));
    g.setAttribute('normal', new T.BufferAttribute(new Int8Array(bin, n, m.v * 3), 3, true)); g.setAttribute('aCol', new T.BufferAttribute(new Uint8Array(bin, c, m.v * 3), 3, true));
    g.setIndex(new T.BufferAttribute(m.w === 4 ? new Uint32Array(bin, i, m.i) : new Uint16Array(bin, i, m.i), 1));
    g.boundingSphere = new T.Sphere(new T.Vector3(.5, .5, .5), 1);
    const key = [m.m, m.ro, m.me, m.e, m.g, m.d].join(); let M = mats.get(key);
    if (!M) {
      M = m.g ? new T.MeshStandardMaterial({ color: '#cfe3e8', transparent: true, opacity: .32, roughness: .05, metalness: .2, envMap, depthWrite: false, emissive: '#ffae4f', emissiveIntensity: 0 })
        : new T.MeshStandardMaterial({ map: m.m < 0 ? null : maps[m.m], roughness: m.ro, metalness: m.me, envMap, envMapIntensity: .55, side: m.d ? T.DoubleSide : T.FrontSide, alphaTest: LEAF.includes(m.m) ? .45 : 0 });
      if (m.e) { M.color.set('#fff1d8'); M.emissive.set('#ffc27a'); glow.push(M); } if (m.g) glass.push(M);
      /* colours are stored in screen brightness, so turn them into light values here */
      if (!m.g) M.onBeforeCompile = q => { q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aCol;varying vec3 vC;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvC=pow(aCol,vec3(2.2));'); q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vC;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb*=vC;'); };
      mats.set(key, M);
    }
    const o = new T.Mesh(g, M); o.position.set(...m.lo); o.scale.setScalar(m.s); if (!m.g) o.castShadow = o.receiveShadow = true;
    homes[m.h][m.r ? 'roof' : 'g'].add(o);
  }
  /* centre every plot */
  homes.forEach((h, i) => { h.g.add(h.roof); const c = [[7, 0, 6.5], [3.5, 0, 5], [4.5, 0, 3.8], [5.5, -9.6, 4.3]][i]; h.g.position.set(-c[0], -c[1], -c[2]); h.all = new T.Group(); h.all.add(h.g); });
  return { homes, glow, glass, maps };
}
function daylong() {
  const s = new T.Scene(), ph = phone(['day8', 'day1', 'day12', 'day11']); s.add(ph);
  /* the sky changes from morning to evening */
  const C = a => a.map(c => new T.Color(c)), U = { a: { value: new T.Color() }, b: { value: new T.Color() }, c: { value: new T.Color() }, s: { value: new T.Vector2() }, k: { value: new T.Color() } };
  const TOP = C(['#6fb0ea', '#5b9fe6', '#6d7fd0', '#27306f']), MID = C(['#b9daf5', '#bfdcf3', '#f3b08e', '#8a5a94']), LOW = C(['#fbeed8', '#f6ead6', '#ffd39a', '#f0906c']), SUN = C(['#ffd98c', '#fff3cf', '#ffb45c', '#ff8a4a']);
  const LIT = C(['#ffe6bd', '#fff6e6', '#ffc37d', '#e58a6a']), AMB = C(['#dfeeff', '#eaf4ff', '#f5cfc4', '#7d7fc4']);
  const at = (A, u, out) => { const x = clamp(u) * (A.length - 1), i = Math.min(A.length - 2, Math.floor(x)); return out.copy(A[i]).lerp(A[i + 1], x - i); };
  const BW = 40, BH = 24, bg = flat(BW, BH, new T.ShaderMaterial({ uniforms: U, toneMapped: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 v;uniform vec3 a,b,c,k;uniform vec2 s;void main(){float y=(v.y-.5)*2.4+.5;vec3 q=mix(c,b,smoothstep(.02,.45,y));q=mix(q,a,smoothstep(.4,1.05,y));
      float d=length((v-.5)*vec2(${BW}.,${BH}.)-s);q=mix(q,k,.55*exp(-d*.55));gl_FragColor=vec4(q,1.);
      #include <colorspace_fragment>
    }` })); bg.position.z = -9; s.add(bg);
  /* the sun and its path, like the slider in the app */
  const sunBall = new T.Mesh(new T.SphereGeometry(.42, 40, 28), new T.MeshBasicMaterial({ toneMapped: false })); s.add(sunBall);
  let ax = 5.2, ay = 3.2, y0 = -1.0; const Z = -6, path = k => [-Math.cos(k * Math.PI) * ax, y0 + Math.sin(k * Math.PI) * ay];
  const dots = new T.InstancedMesh(new T.CircleGeometry(.032, 14), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .75, toneMapped: false }), 70); s.add(dots);
  const hemi = new T.HemisphereLight('#fff', '#c7a27c', 2.1), sun = new T.DirectionalLight('#fff', 4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0012; sun.shadow.normalBias = .012; sun.shadow.radius = 2.5; s.add(hemi, sun, sun.target);
  const sc = sun.shadow.camera;
  const spots = [0, 1, 2, 3].map(() => { const g = new T.Group(); s.add(g); return g; });
  const tags = ['$845k', '$612k', '$468k', '$539k'].map(x => { const b = bubble(x, '#ffffff', '#15202b', .74, .32, 1); b.scale.setScalar(.6); s.add(b); return b; });
  let kit = null, tall = false, pop = -1, P = [];
  return {
    scene: s, phone: ph, P: new T.Vector3(), C: [0, 0, 0],
    fill(k) { kit = k; k.homes.forEach((h, i) => spots[i].add(h.all)); },
    layout(asp) {
      tall = asp < .8; place(this, false, -1.1, 1.1, 1.6, asp);
      const wide = clamp((asp - .8) / .9);
      /* x, y, z, size, turn: villa, town house, cabin, apartments */
      P = tall ? [[-.6, -1.12, .3, .033, .62], [.62, .98, -1.1, .034, -.7], [-.62, .95, -1.1, .034, .75], [.62, -.72, -.55, .034, -.62]]
        : [[-1.62 * mix(.78, 1, wide), -.52, .25, .066, .62], [2.35 * mix(.72, 1, wide), .6, -1.5, .058, -.7], [-2.1 * mix(.72, 1, wide), .78, -1.6, .056, .8], [1.62 * mix(.78, 1, wide), -.62, .05, .06, -.62]];
      ax = tall ? 1.75 : 4.6; ay = tall ? 3.3 : 2.75; y0 = tall ? -.6 : -.45; const o = new T.Object3D();
      for (let i = 0; i < 70; i++) { const [x, y] = path(i / 69); o.position.set(x, y, Z); o.updateMatrix(); dots.setMatrixAt(i, o.matrix); } dots.instanceMatrix.needsUpdate = true;
      const e = tall ? 2.1 : 3.4; sc.left = -e; sc.right = e; sc.top = e * .8; sc.bottom = -e * .8; sc.near = 1; sc.far = 20; sc.updateProjectionMatrix();
    },
    tick(t, u, mx) {
      const tt = calm ? 0 : t, day = clamp(.13 + u * .92), [sx, sy] = path(day), dusk = smooth(.72, .98, day);
      at(TOP, day, U.a.value); at(MID, day, U.b.value); at(LOW, day, U.c.value); at(SUN, day, U.k.value); U.s.value.set(sx * 1.25, sy * 1.25);
      sunBall.position.set(sx, sy, Z + .1); sunBall.material.color.copy(U.k.value);
      at(LIT, day, sun.color); at(AMB, day, hemi.color); sun.intensity = 4.4 * (1 - dusk * .72); hemi.intensity = 2.15 - dusk * .95;
      sun.position.set(-Math.cos(day * Math.PI) * 7, 3.2 + Math.sin(day * Math.PI) * 4, 5.5);
      if (pop < 0 && kit) pop = t;
      spots.forEach((g, i) => {
        let [x, y, z, k, a] = P[i]; if (z > 0) { x += Math.sign(x) * smooth(.45, .78, u) * .75; y -= smooth(.45, .78, u) * .25; } g.position.set(x, y + Math.sin(tt * .55 + i * 1.8) * .035, z); g.rotation.set(.5, a + (i % 2 ? -1 : 1) * (u * .75 + tt * .02) + mx * .12, 0, 'XYZ'); g.scale.setScalar(k * (kit ? 1 - Math.pow(1 - clamp((t - pop) / .8), 3) : .0001) || .0001);
        const h = [.42, .6, .56, .98][i] * (k / .06); tags[i].visible = !!kit; tags[i].position.set(x + (i % 2 ? .12 : -.1) * (k / .06), y + h + Math.sin(tt * .9 + i) * .02 + (i === 0 ? smooth(.1, .42, u) * .4 * (k / .06) : 0), z + (i === 0 ? .62 : .35)); tags[i].scale.setScalar(.6 * (k / .062)); tags[i].rotation.set(0, -x * .1 + mx * .15, 0);
      });
      if (kit) {
        kit.homes[0].roof.position.y = smooth(.1, .42, u) * 6.2;             /* the villa opens up */
        kit.glow.forEach(m => m.emissiveIntensity = .15 + dusk * 2.6); kit.glass.forEach(m => { m.emissiveIntensity = dusk * 1.15; m.opacity = .32 + dusk * .4; });
      }
    }
  };
}
/* ================= world 5: Filmglade, a whale swims out of the film ================= */
function filmglade() {
  const s = new T.Scene(), ph = phone(['film0', 'film1', 'film2', 'film3']); s.add(ph); s.add(new T.HemisphereLight('#d8fff4', '#0b4a52', 2.6));
  const wu = { t: { value: 0 }, k: { value: 0 } }, water = flat(16, 10, new T.ShaderMaterial({
    toneMapped: false, depthWrite: false, uniforms: wu, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 v;uniform float t,k;` + SEANOISE + `void main(){float y=v.y-k*.1;vec3 c=mix(vec3(.004,.21,.28),vec3(.05,.47,.53),smoothstep(.12,.56,y));c=mix(c,vec3(.52,.88,.83),smoothstep(.5,1.02,y));
      float a=(v.x-.44)/(1.45-v.y);float r=ns(vec2(a*8.+2.,t*.1))*ns(vec2(a*19.+7.,3.-t*.15));c+=vec3(.42,.62,.55)*pow(r,1.35)*smoothstep(.22,.95,v.y)*.95;
      float q=pow(1.-abs(ns(v*vec2(34.,60.)+t*.2)-ns(v*vec2(38.,66.)-t*.17+9.)),10.);c+=vec3(.2,.4,.38)*q*smoothstep(.3,.12,v.y)*.3;c+=(h1(gl_FragCoord.xy)-.5)*.018;gl_FragColor=vec4(c,1.);}`
  })); water.position.z = -3.6; water.renderOrder = -5; s.add(water);
  /* scenes from the app's own films, on a slow curved reel */
  const CW = 1.12, CH = .636, cg = uvFit(new T.ShapeGeometry(rr(CW, CH, .075), 8), CW, CH), eg = new T.ShapeGeometry(rr(CW + .022, CH + .022, .086), 8), em = new T.MeshBasicMaterial({ color: '#d9fff2', toneMapped: false, transparent: true, opacity: .55 });
  const reel = ['half', 'salt', 'tether', 'ferry', 'bloom', 'red', 'carto', 'lantern', 'five', 'small', 'polar', 'verm'].map((n, i) => {
    const g = new T.Group(), a = new T.Mesh(cg, new T.MeshBasicMaterial({ map: tex('f-' + n + '.webp'), toneMapped: false })), b = new T.Mesh(eg, em); b.position.z = -.006; g.add(b, a); s.add(g); return { g, row: i % 2, at: (i >> 1) / 6 };
  });
  const sea = { skin: [.105, .19, .235], belly: [.56, .70, .70], top: [.92, 1.24, 1.2], low: [.16, .40, .46], sea: [.06, .45, .51], hide: .34 }, whale = makeWhale(sea), calf = makeWhale(sea); s.add(whale, calf);
  const mn = 170, mp = new Float32Array(mn * 3); let sd = 31; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647; const m0 = Array.from({ length: mn }, () => [rnd() * 8 - 4, rnd() * 4.4 - 2.2, rnd() * 3.4 - 2.6, rnd()]);
  const mg = new T.BufferGeometry(); mg.setAttribute('position', new T.BufferAttribute(mp, 3)); const dot = canvasTex(32, 32, g => { const r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, '#fff'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); });
  const motes = new T.Points(mg, new T.PointsMaterial({ map: dot, size: .035, color: '#dcfff6', transparent: true, opacity: .6, depthWrite: false, toneMapped: false })); motes.frustumCulled = false; s.add(motes);
  let tall = false, path; const p = new T.Vector3(), d = new T.Vector3();
  const swim = (w, k, size, t, wob) => { const q = clamp(k); path.getPoint(q, p); path.getTangent(q, d).normalize(); w.position.copy(p); w.position.y += Math.sin(t * .5 + wob) * .035; w.rotation.set(Math.sin(t * .4 + wob) * .07 + .1, Math.atan2(-d.z, d.x), Math.asin(clamp(d.y, -1, 1)) * .8 + Math.sin(t * .45 - .6 + wob) * .03); w.scale.setScalar(size); w.userData.swim(t * 1.5 + wob); };
  return {
    scene: s, phone: ph, P: new T.Vector3(), C: [0, 0, 0],
    layout(asp) {
      tall = asp < .8; place(this, false, -1.1, 1.1, 1.6, asp); const V = (...a) => new T.Vector3(...a);
      /* in from behind, round the left side, across the front of the phone and away */
      path = new T.CatmullRomCurve3(tall ? [V(1.5, .5, -2), V(.2, .55, -1.7), V(-.95, .3, -.95), V(-.75, .02, .5), V(.3, .1, .78), V(1.5, .42, .7), V(3.2, .9, .4)] : [V(2.6, .75, -2.1), V(.5, .72, -1.9), V(-1.75, .42, -1.2), V(-1.45, .05, .42), V(.35, .12, .74), V(2.05, .42, .5), V(4.6, 1.0, .1)], false, 'centripetal');
    },
    tick(t, u) {
      const tt = calm ? 0 : t; wu.t.value = tt + u * 6; wu.k.value = u; const go = u * .5 + tt * .006, L = tall ? 5 : 8.4;
      reel.forEach(({ g, row, at }) => { const f = ((at + (row ? -go : go) + row * .083) % 1 + 1) % 1, x = (f - .5) * L; g.position.set(x, (row ? -.5 : .44) + Math.sin(tt * .5 + at * 9 + row) * .02, -2.05 + x * x * .1); g.rotation.y = -x * .2; });
      swim(whale, .2 + u * 1.22, tall ? .115 : .185, tt, 0); swim(calf, .05 + u * .41, tall ? .05 : .075, tt, 2.4); calf.position.y -= tall ? .5 : .42; calf.position.z -= .1;
      for (let i = 0; i < mn; i++) { const m = m0[i]; mp[i * 3] = m[0] + Math.sin(tt * .3 + m[3] * 40) * .1; mp[i * 3 + 1] = ((m[1] + 2.2 + tt * .03 * (.5 + m[3]) + u * .8) % 4.4) - 2.2; mp[i * 3 + 2] = m[2]; } mg.attributes.position.needsUpdate = true;
    }
  };
}


/* ---------- running it ---------- */
const FOV = 32, tan = Math.tan(FOV * Math.PI / 360);
const cam = new T.PerspectiveCamera(FOV, 1, .03, 80);
const SEG = [1.25, 1.55, 1.55, 1.55, 1.55, 1.55], STARTS = SEG.map((_, i) => SEG.slice(0, i).reduce((a, b) => a + b, 0)), END = SEG.reduce((a, b) => a + b), TAIL = .62;
const heroEl = document.querySelector('.hero'), headEl = document.querySelector('header');
/* the empty space (in px) the 3D may use: under the menu, above the headline or the app card */
const space = first => {
  const top = headEl.offsetTop + headEl.offsetHeight + 10, end = first ? heroEl.offsetTop - 16 : H - (W < 560 ? 178 : H <= 520 ? 92 : 122);
  return { top, room: Math.max(110, end - top) };
};
/* show the heights lo..hi (world units) inside that space */
const place = (o, first, lo, hi, wide, asp) => {
  const { top, room } = space(first), high = Math.max((hi - lo) * H / room, wide / asp);
  o.fit = [wide, high]; o.C = [0, (lo + hi) / 2 - (H / 2 - top - room / 2) * high / H, 0];
};
let worlds, W = 1, H = 1, cur = 0, target = 0, mx = 0, my = 0, tx = 0, ty = 0, last = 0, ready = false, dpr = Math.min(devicePixelRatio || 1, 1.75), slow = 0, seen = true, shown = -1;
const v = new T.Vector3(), look = new T.Vector3();

function size() {
  const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; if (ready) requestAnimationFrame(() => draw(last));
  W = w; H = h; renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
  journey.style.height = (END + TAIL + 1) * H + 'px'; cam.aspect = W / H; worlds && worlds.forEach(o => o.layout(W / H)); readScroll();
}
function readScroll() { const r = journey.getBoundingClientRect(); target = clamp(-r.top / H, 0, END); seen = r.bottom > 0; if (calm) cur = target; }

/* where the camera is for world o: u = scroll through it, e = how far we have come in through the last phone */
function pose(o, i, u, e) {
  const D = Math.max(o.fit[1] / (2 * tan), o.fit[0] / (2 * tan * cam.aspect)), near = Math.min(SW * .88 / (2 * tan * cam.aspect), SH * .88 / (2 * tan));
  const q = calm ? (u > .72 ? 1 : 0) : clamp((u - .5) / .5), s = q * q * (3 - 2 * q), wide = i ? 1.16 : 1;
  let d = e < 1 ? D * mix(1.75, wide, e) : D * mix(wide, 1, smooth(0, .5, u));
  if (q > 0) d = Math.exp(mix(Math.log(d), Math.log(near), s));
  const k = smooth(0, .4, q), free = 1 - smooth(0, .8, q);
  look.set(...o.C).lerp(o.P, k);
  cam.position.copy(look); cam.position.z += d; cam.position.x += mx * .32 * free * (d / 5); cam.position.y -= my * .2 * free * (d / 5);
  cam.lookAt(look); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  const tilt = i ? (1 - smooth(0, .55, q)) : 0;
  if (i) o.phone.rotation.set(-my * .12 * tilt, (mx * .28 + (i % 2 ? -.12 : .12) * (i === 1 ? 0 : 1)) * tilt, 0);
  return calm ? q : q;
}
function frame(now) {
  requestAnimationFrame(frame);
  const t = now / 1000, dt = Math.min(.05, t - last || .016); const raw = t - last; last = t;
  if (!ready || !seen || document.getElementById('pmOverlay').classList.contains('pm-in')) return;
  /* keep it smooth: draw fewer pixels if the device is struggling */
  slow = mix(slow, raw > .024 && raw < .2 ? 1 : 0, .03); if (slow > .5 && dpr > 1 && Math.abs(cur - target) < .001) { dpr = Math.max(1, dpr * .75); slow = 0; size(); }
  cur = calm ? target : mix(cur, target, 1 - Math.exp(-dt * 6.5)); if (Math.abs(cur - target) < .0004) cur = target;
  mx = mix(mx, tx, 1 - Math.exp(-dt * 4)); my = mix(my, ty, 1 - Math.exp(-dt * 4));
  draw(t);
}
const c4 = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
function draw(t) {
  let i = SEG.length - 1; while (i && cur < STARTS[i]) i--;
  const u = clamp((cur - STARTS[i]) / SEG[i]), o = worlds[i];
  const q = pose(o, i, u, 1); o.phone.userData.tick(t); o.tick(t, u, mx, my);
  if (i === 0) { o.phone.rotation.y *= 1 - smooth(0, .5, q); o.phone.rotation.x *= 1 - smooth(0, .5, q); }
  const open = calm ? 0 : smooth(.34, .68, q); o.phone.userData.open(open);
  renderer.setScissorTest(false); renderer.setViewport(0, 0, W, H); renderer.setClearColor(PAPER, 1); renderer.clear();
  if (open > 0 && u < 1) {
    /* the next world, drawn exactly behind this phone's glass */
    o.phone.updateMatrixWorld(true); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const [a, b] of c4) { v.set(a * SW / 2, b * SH / 2, .007).applyMatrix4(o.phone.matrixWorld).project(cam); const x = (v.x + 1) / 2 * W, y = (v.y + 1) / 2 * H; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const nx = worlds[i + 1];
    if (nx) {
      const k = Math.min(1, Math.max((x1 - x0) / W, (y1 - y0) / H)), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      pose(nx, i + 1, 0, q); nx.phone.userData.open(0); nx.phone.userData.tick(t); nx.tick(t, 0, mx, my);
      const sx = Math.max(0, x0), sy = Math.max(0, y0), ex = Math.min(W, x1), ey = Math.min(H, y1);
      renderer.setScissorTest(true); renderer.setScissor(sx, sy, Math.max(1, ex - sx), Math.max(1, ey - sy));
      cam.setViewOffset(W * k, H * k, W * k / 2 - cx, H * k / 2 - (H - cy), W, H);
      renderer.render(nx.scene, cam); cam.clearViewOffset(); renderer.setScissorTest(false); renderer.clearDepth();
      pose(o, i, u, 1); if (i === 0) { o.phone.rotation.y *= 1 - smooth(0, .5, q); }
    }
  }
  if (!(i === SEG.length - 1 && u >= 1)) renderer.render(o.scene, cam);
  const cap = u > .62 ? i + .5 : i; if (cap !== shown) { shown = cap; document.documentElement.dataset.world = cap; }
}
const goTo = i => { const top = journey.getBoundingClientRect().top + scrollY; scrollTo({ top: top + (STARTS[i] + (i ? SEG[i] * .3 : 0)) * H, behavior: calm ? 'auto' : 'smooth' }); };
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { e.preventDefault(); goTo(+b.dataset.go); } });

/* tap a letter to jump to its app */
const ray = new T.Raycaster(), mouse = new T.Vector2();
const hit = e => { if (!ready || cur > .3) return null; const r = canvas.getBoundingClientRect(); mouse.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); pose(worlds[0], 0, cur / SEG[0], 1); ray.setFromCamera(mouse, cam); const h = ray.intersectObjects(worlds[0].parts, true)[0]; if (!h) return null; let o = h.object; while (o && !o.userData.go) o = o.parent; return o && o.userData.go; };
canvas.addEventListener('click', e => { const g = hit(e); if (g) goTo(g); });
addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; if (e.target === canvas) canvas.style.cursor = hit(e) ? 'pointer' : ''; }, { passive: true });
addEventListener('scroll', readScroll, { passive: true }); const ro = new ResizeObserver(size); ro.observe(canvas); ro.observe(heroEl); ro.observe(headEl);

const bar = document.getElementById('load');
manager.onProgress = (_, a, b) => { bar.style.setProperty('--p', a / b); };
(document.fonts ? document.fonts.load('650 40px Archivo') : Promise.resolve()).catch(() => {}).then(() => {
  manager.itemStart('worlds');
  worlds = [studio(), rondo(), tautline(), daylong(), coffee(), filmglade()]; size();
  manager.onLoad = () => {
    /* prepare every world now, so nothing stutters later */
    worlds.forEach((o, i) => { pose(o, i, 0, 1); o.tick(0, 0, 0, 0); renderer.render(o.scene, cam); o.scene.traverse(m => { if (m.material && m.material.map) renderer.initTexture(m.material.map); }); o.phone.userData.maps.forEach(m => renderer.initTexture(m)); });
    readScroll(); cur = target; ready = true; document.documentElement.classList.add('ready');
    /* now that people can see the page, bring in the homes */
    const j = document.createElement('script'); j.src = 'js/homes.js?v=1'; j.async = true; document.body.append(j);
    j.onload = () => setTimeout(() => { const k = unpackHomes(), d = worlds[3]; window.HOMES = null; d.fill(k); if (cur < STARTS[2]) { pose(d, 3, 0, 1); renderer.compile(d.scene, cam); } document.documentElement.classList.add('homes'); if (seen) draw(last); }, 60);
  };
  manager.itemEnd('worlds');
});
requestAnimationFrame(frame);
window.WORLD = { goTo, at(p, t) { cur = target = p * 1; draw(t); }, STARTS, SEG };
}
}
