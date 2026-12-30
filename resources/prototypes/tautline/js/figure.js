// Small portrait figures with hair made of cord. Used for the demo profile pictures and the video call.
import { T, sheath, weaveNormal } from './cord.js';

const V = (x, y, z) => new T.Vector3(x, y, z), HP = Math.PI / 2;
export const LOOKS = {
  maya: { skin: '#7A4630', hair: ['#1B1113', '#3A2226'], style: 'topbun', top: '#F2B632', wall: '#2F6FE0', brow: '#1B1113', earring: '#F5C94A' },
  mum: { skin: '#E9B594', hair: ['#C9C6C4', '#F3F1EE'], style: 'bob', top: '#1F4FA8', wall: '#F0B93A', brow: '#8E8A88', glasses: '#8A1F2D' },
  theo: { skin: '#F2C3A2', hair: ['#B5532A', '#D9803F'], style: 'crop', beard: 1, top: '#1E6B50', wall: '#F3A9BF', brow: '#9A4522' },
  jonah: { skin: '#B9764E', hair: ['#2A1A16', '#4A2E24'], style: 'hat', hat: ['#FF7A1A', '#1A1A22'], top: '#26262E', wall: '#7CC6D8', brow: '#2A1A16', beard: .4 },
  elif: { skin: '#E3A985', hair: ['#3A1A1C', '#6A2C30'], style: 'long', top: '#F7F0E8', wall: '#C9405E', brow: '#3A1A1C', earring: '#F7F0E8' },
  g1: { skin: '#C98A62', hair: ['#201418', '#3C242C'], style: 'long', top: '#1F4FE0', wall: '#F2A65A', brow: '#201418', earring: '#F5C94A' },
  g2: { skin: '#D79A70', hair: ['#17131A', '#332A38'], style: 'crop', top: '#F4F1EA', wall: '#2E8B6A', brow: '#17131A' },
  g3: { skin: '#5E3626', hair: ['#15100F', '#2E2220'], style: 'curls', top: '#E8341C', wall: '#F3C9CF', brow: '#15100F', glasses: '#F5C94A' },
  g4: { skin: '#F0C4A8', hair: ['#E3B45C', '#F6DE9E'], style: 'topbun', top: '#5B2A86', wall: '#9BD8E8', brow: '#A67A32' },
};
const skinMat = c => new T.MeshPhysicalMaterial({ color: c, roughness: .5, clearcoat: .28, clearcoatRoughness: .4 });
const cordMat = ([a, b], rx = 1) => { const m = sheath(a, b, 'fleck').clone(), n = weaveNormal().clone(); for (const t of [m, n]) { t.repeat.set(1, rx); t.needsUpdate = true; } return new T.MeshStandardMaterial({ map: m, normalMap: n, normalScale: new T.Vector2(1.1, 1.1), roughness: .7 }); };
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
const tube = (pts, r, m) => mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), pts.length * 5, r, 9), m);
const ell = (x, y, z, sx, sy, sz, m) => { const o = mesh(new T.SphereGeometry(1, 36, 28), m, x, y, z); o.scale.set(sx, sy, sz); return o; };

export function figure(L) {
  const g = new T.Group(), head = new T.Group(), skin = skinMat(L.skin), dark = new T.MeshPhysicalMaterial({ color: '#1A1012', roughness: .15, clearcoat: 1 }), hair = cordMat(L.hair, 5);
  g.add(head);
  // head: slightly squashed egg, wider at the cheeks
  const hg = new T.SphereGeometry(1, 56, 44), p = hg.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = y < 0 ? 1 - .16 * y * y : 1 - .05 * y * y; p.setXYZ(i, p.getX(i) * .93 * k, y * 1.08, p.getZ(i) * .95 * k); }
  hg.computeVertexNormals(); head.add(mesh(hg, skin));
  const warm = skinMat(new T.Color(L.skin).lerp(new T.Color('#d8402f'), .15));
  head.add(ell(0, -.12, .965, .115, .105, .11, warm)); for (const s of [-1, 1]) head.add(ell(s * .93, -.06, 0, .12, .2, .14, warm));
  const eyes = []; for (const s of [-1, 1]) {
    const e = ell(s * .33, .1, .862, .082, .108, .05, dark); head.add(e); eyes.push(e);
    head.add(ell(s * .33 + .028, .145, .912, .022, .024, .012, new T.MeshBasicMaterial({ color: '#fff' })));
    head.add(tube([V(s * .5, .3, .8), V(s * .35, .37, .87), V(s * .2, .33, .92)], .034, new T.MeshStandardMaterial({ color: L.brow, roughness: .8 })));
  }
  const smile = tube([V(-.2, -.4, .855), V(-.1, -.465, .87), V(0, -.485, .875), V(.1, -.465, .87), V(.2, -.4, .855)], .026, new T.MeshStandardMaterial({ color: '#6B1E24', roughness: .5 })), mouth = ell(0, -.44, .85, .12, .001, .05, new T.MeshStandardMaterial({ color: '#5A141C' })); head.add(smile, mouth);
  // hair: cords laid over the skull from the crown
  const S = L.style, R = 1.03, n = 32, long = S === 'long' ? 1.55 : S === 'bob' ? .42 : 0;
  if (S !== 'hat') {
    for (let i = 0; i < n; i++) {
      const az = (i + .5) / n * 2 * Math.PI, front = Math.max(0, Math.cos(az)), back = Math.max(0, -Math.cos(az)), side = Math.abs(Math.sin(az));
      let lim = 1.0 + (1 - Math.pow(front, .6)) * .62 + back * .45; if (long) lim = 1.0 + (1 - Math.pow(front, .55)) * .9 + back * .2;
      const pts = [], tilt = -.18; for (let k = 0; k <= 7; k++) { const a = .02 + lim * k / 7, x = Math.sin(a) * Math.sin(az), y = Math.cos(a), z = Math.sin(a) * Math.cos(az), yy = y * Math.cos(tilt) - z * Math.sin(tilt), zz = y * Math.sin(tilt) + z * Math.cos(tilt); pts.push(V(x * R * .95, yy * R * 1.08, zz * R * .97)); }
      if (long && front < .62) { const e = pts.at(-1), dx = Math.sin(az), dz = Math.cos(az); for (let k = 1; k <= 4; k++) pts.push(V(e.x + dx * (.05 * k) * (S === 'bob' ? 1.1 : .7), e.y - long * k / 4, e.z + dz * .02 * k + (S === 'long' && side > .8 ? .05 * k : 0))); }
      head.add(tube(pts, .118, hair));
    }
  }
  if (S === 'topbun') { const q = []; for (let i = 0; i <= 60; i++) { const f = i / 60, a = f * 7 * Math.PI, r = .42 * Math.sin(Math.PI * (.12 + f * .82)); q.push(V(Math.cos(a) * r, 1.06 + f * .56, Math.sin(a) * r - .16)); } head.add(tube(q, .13, hair), ell(0, 1.34, -.16, .34, .3, .34, new T.MeshStandardMaterial({ color: L.hair[0] }))); }
  if (S === 'curls') { let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 74; i++) { const y = 1 - (i + .5) / 74 * 1.25, a = i * 2.39996, q = Math.sqrt(Math.max(0, 1 - y * y)), x = Math.cos(a) * q, z = Math.sin(a) * q; if (z > .3 && y < .5) continue; const c = mesh(new T.TorusGeometry(.13, .085, 10, 20), hair, x * 1.13, y * 1.22 + .04, z * 1.12); c.rotation.set(r() * 3, r() * 3, r() * 3); head.add(c); } }
  if (S === 'hat') {
    const hm = cordMat(L.hat, 26), q = []; for (let i = 0; i <= 420; i++) { const f = i / 420, t = f * 11.5, a = t * 2 * Math.PI; let r, y; if (t < 2.4) { r = .1 + t * .33; y = 1.42 - .015 * t; } else if (t < 6.4) { r = .93 + (t - 2.4) * .035; y = 1.36 - (t - 2.4) * .17; } else { r = 1.1 + (t - 6.4) * .165; y = .66 - (t - 6.4) * .012 + .05 * Math.pow((t - 6.4) / 5, 2); } q.push(V(Math.cos(a) * r, y, Math.sin(a) * r)); }
    const h = new T.Group(); h.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(q), 1500, .1, 8), hm)); h.rotation.set(-.2, 0, .07); h.position.y = -.1; head.add(h);
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) head.add(tube([V(s * .9, .5, .28 - i * .2), V(s * .985, .2, .22 - i * .2), V(s * .95, -.08, .2 - i * .22)], .09, hair));
  }
  if (L.beard) { const m = L.beard < 1 ? .5 : 1; for (let i = 0; i < 17; i++) { const a = (i / 16 - .5) * 2.7, x = Math.sin(a), z = Math.cos(a), top = -.52 + Math.pow(Math.abs(i / 16 - .5) * 2, 2.2) * .5, k = q => Math.sqrt(Math.max(0, 1 - q * q / 1.17)) * 1.02; const b = -.98 - .14 * m * z; head.add(tube([V(x * .93 * k(top), top, z * .95 * k(top) + .01), V(x * .9 * k((top + b) / 2), (top + b) / 2, z * .97 * k((top + b) / 2) + .03), V(x * .5, b, z * .62 + .02)], .092, hair)); } }
  if (L.glasses) { const m = new T.MeshPhysicalMaterial({ color: L.glasses, roughness: .25, clearcoat: 1 }); for (const s of [-1, 1]) { const o = mesh(new T.TorusGeometry(.235, .034, 12, 40), m, s * .33, .1, .95); o.rotation.y = s * .2; head.add(o, tube([V(s * .55, .14, .9), V(s * .85, .12, .5), V(s * .95, .06, .05)], .028, m)); } head.add(tube([V(-.12, .13, .98), V(0, .165, 1.0), V(.12, .13, .98)], .028, m)); }
  if (L.earring) for (const s of [-1, 1]) head.add(mesh(new T.SphereGeometry(.085, 20, 16), new T.MeshPhysicalMaterial({ color: L.earring, metalness: L.earring === '#F5C94A' ? .9 : 0, roughness: .25, clearcoat: 1 }), s * .97, -.32, .06));
  // neck and shoulders
  g.add(mesh(new T.CylinderGeometry(.34, .4, .9, 32), skin, 0, -1.25, -.04));
  const prof = [[.0, .52], [.42, .5], [.52, .42], [.95, .24], [1.36, -.08], [1.52, -.6], [1.56, -1.8], [1.56, -4.5]].map(q => new T.Vector2(...q)), body = mesh(new T.LatheGeometry(new T.SplineCurve(prof).getPoints(40), 56), new T.MeshStandardMaterial({ color: L.top, normalMap: Object.assign(weaveNormal().clone(), { needsUpdate: true }), normalScale: new T.Vector2(.5, .5), roughness: .85 }), 0, -1.95, -.05);
  body.material.normalMap.repeat.set(9, 5); body.scale.z = .66; g.add(body);
  const c = mesh(new T.TorusGeometry(.43, .1, 14, 48), cordMat([L.top, '#ffffff'], 1), 0, -1.47, -.03); c.rotation.x = HP; c.scale.y = .9; g.add(c);
  return { g, head, eyes, smile, mouth };
}
// a complete little studio: figure, sunlit wall, camera
export function portrait(L, env, aspect = 1) {
  const scene = new T.Scene(), f = figure(L), wall = mesh(new T.PlaneGeometry(40, 40), new T.MeshStandardMaterial({ color: L.wall, roughness: 1 }), 0, 0, -2.6); wall.castShadow = false;
  scene.environment = env; scene.environmentIntensity = .5; const sun = new T.DirectionalLight('#fff1df', 3); sun.position.set(-4.5, 5.5, 6.5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5; sun.shadow.bias = -.0008; sun.shadow.normalBias = .02;
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 22 }); scene.add(f.g, wall, sun, new T.HemisphereLight('#ffffff', L.wall, .9));
  const cam = new T.PerspectiveCamera(24, aspect, .1, 60); cam.position.set(0, -.1, aspect < .8 ? 15.5 : 9.7); cam.lookAt(0, aspect < .8 ? -.3 : -.16, 0);
  return { scene, cam, f };
}
