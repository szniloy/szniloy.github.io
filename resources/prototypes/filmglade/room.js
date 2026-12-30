/* Three places drawn around the films: the turning glass drum, the little cinema, and your row of seats. */
const NOISE = `float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}`;
const WV = `varying vec3 vW,vN;varying vec2 vUv;void main(){vUv=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
function setProj(cam, hw, hh, sx = 0, sy = 0, f = 120) { const n = .1; cam.projectionMatrix.makePerspective((-hw + sx) * n, (hw + sx) * n, (hh + sy) * n, (-hh + sy) * n, n, f); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld(true) }
function roundRect(w, h, r) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s }

/* ---- the sweep: both films stay full screen, a rod of glass passes between them ---- */
const Sweep = (() => {
  const S = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), T = [null, null], own = [-1, -1]; let R, W0 = 0, H0 = 0;
  const U = { a: { value: null }, b: { value: null }, la: { value: V3() }, lb: { value: V3() }, uX: { value: 1 }, uB: { value: 0 }, uA: { value: .46 }, da: { value: 0 }, db: { value: 0 } };
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: U, vertexShader: 'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `uniform sampler2D a,b;uniform vec3 la,lb;uniform float uX,uB,uA,da,db;varying vec2 v;
  vec3 dk(vec3 c,float d){return mix(c,vec3(dot(c,vec3(.3,.5,.2)))*.1+.012,d);}
  vec3 pa(vec2 p){return dk(texture2D(a,clamp(p,.002,.998)).rgb,da);}vec3 pb(vec2 p){return dk(texture2D(b,clamp(p,.002,.998)).rgb,db);}
  void main(){float y=v.y*2.-1.;float s=uX+uB*(1.-y*y)*.13;float w=.055;float x=(v.x-s)/w;vec3 c;
   if(x<-1.)c=pa(v);else if(x>1.)c=pb(v);else{ /* inside the rod: light bends hard at the edges, colours split a little */
     float n=x,bend=n*abs(n)*.16;vec2 o=vec2(bend+.03*n,0.);vec3 A=vec3(pa(v-o*.92).r,pa(v-o).g,pa(v-o*1.08).b),B=vec3(pb(v-o*.92).r,pb(v-o).g,pb(v-o*1.08).b);c=mix(A,B,smoothstep(-.35,.35,n));
     float e=pow(abs(n),7.);c=mix(c,mix(la,lb,n*.5+.5),.12+e*.28);c+=smoothstep(.16,.0,abs(n+.52))*.42+smoothstep(.07,.0,abs(n-.7))*.24+e*.1;c*=1.-smoothstep(.86,1.,abs(n))*.35;}
   float ds=v.x-s;c*=1.-exp(-max(ds-w,0.)*16.)*.34*step(w,ds);c+=la*exp(-max(-ds-w,0.)*13.)*.16*step(ds,-w);gl_FragColor=vec4(c,1.);}` })); q.frustumCulled = false; S.add(q);
  function size(w, h) { if (w == W0 && h == H0) return; W0 = w; H0 = h; for (let i = 0; i < 2; i++) { T[i]?.dispose(); T[i] = new THREE.WebGLRenderTarget(w, h, { samples: QUAL.lite ? 2 : 4 }) } }
  function frame(pos, list, lit, view, aspect, vel) {
    const i = Math.floor(pos), k = pos - i; [i, i + 1].forEach((n, j) => { const N = list.length, z = ((n % N) + N) % N, f = list[z], v = view(f); v.sx = j ? -(1 - k) * .62 : k * .62; R.setRenderTarget(T[j]); R.clear(); drawFilm(R, f, v); U[j ? 'b' : 'a'].value = T[j].texture; U[j ? 'lb' : 'la'].value.copy(col(f.light)); U[j ? 'db' : 'da'].value = 1 - (lit[z] ?? 1) }); R.setRenderTarget(null);
    U.uX.value = 1.2 - k * 1.4; U.uB.value = Math.max(-1, Math.min(1, vel * .16)) * Math.sin(Math.PI * k); U.uA.value = aspect
  }
  return { S, cam, size, frame, init: r => R = r }
})();

/* ---- people from behind, lit by whatever is on the screen ---- */
const crowdU = { uC: { value: V3(1, 1, 1) }, uK: { value: 1 }, uH: { value: 0 } };
const crowdM = (c, me = 0) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...crowdU, uB: { value: col(c) }, uMe: { value: me } }, vertexShader: WV, fragmentShader: `uniform vec3 uC,uB;uniform float uK,uMe,uH;varying vec3 vW,vN;varying vec2 vUv;${NOISE}void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 v=normalize(vW-cameraPosition);float f=1.-max(dot(n,-v),0.);float front=max(-n.z,0.);float rim=pow(f,2.4)*(.35+.65*smoothstep(-.6,.5,n.y))*(.55+.45*smoothstep(.6,-.4,n.z));float up=pow(max(n.y,0.),2.)*.22;float g=.9+.2*ns(vW.xy*40.);vec3 c=uB*(.035+.05*max(n.y,0.)+.02*f)*g;c+=(uB*.45+.55)*uC*uK*(rim*1.15+up+front*.6);c+=uB*mix(vec3(1.,.72,.5),uC,.35)*uH*(.16+.5*max(dot(n,normalize(vec3(.35,.75,.6))),0.))*g;gl_FragColor=vec4(c,1.);}` });
const SKIN = ['#8a5a3c', '#c98d68', '#e2b08c', '#6e4630', '#d7a07a'], HAIR = { Rafi: ['#1a1310', 0, '#a8593a', 0], Nadia: ['#5d8f86', 1, '#5d8f86', 1], Tom: ['#a5733c', 0, '#56518c', 2], Mim: ['#1c1414', 2, '#b85c66', 3], Jules: ['#7a3a22', 3, '#a08a3e', 4], you: ['#17120f', 0, '#4a5a74', 1] };
function sitter(name) {
  const [hc, st, cl, sk] = HAIR[name] || HAIR.you, G = new THREE.Group(), hair = crowdM(hc), top = crowdM(cl), skin = crowdM(SKIN[sk]);
  const sh = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), top); sh.scale.set(.47, .34, .25); sh.position.y = .98; G.add(sh); const bd = new THREE.Mesh(new THREE.CylinderGeometry(.4, .36, .9, 28), top); bd.scale.z = .58; bd.position.y = .55; G.add(bd);
  const H = new THREE.Group(); H.position.y = 1.36; const nk = new THREE.Mesh(new THREE.CylinderGeometry(.095, .13, .26, 18), st == 1 ? hair : skin); nk.position.y = -.12; H.add(nk); const hd = new THREE.Mesh(new THREE.SphereGeometry(.205, 32, 26), hair); hd.scale.set(.92, 1.14, 1.02); hd.position.y = .13; H.add(hd);
  if (st != 1) for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(.05, 14, 12), skin); e.scale.set(.5, 1, .7); e.position.set(s * .19, .1, 0); H.add(e) }
  if (st == 0) { const t = new THREE.Mesh(new THREE.SphereGeometry(.17, 22, 16), hair); t.scale.set(1.15, .7, 1.1); t.position.set(.02, .28, -.03); H.add(t) }
  if (st == 1) { const d = new THREE.Mesh(new THREE.LatheGeometry([[.0, .36], [.12, .33], [.205, .2], [.215, .05], [.2, -.1], [.27, -.24], [.4, -.34]].map(p => new THREE.Vector2(...p)), 30), hair); H.add(d) }
  if (st == 2) { const l = new THREE.Mesh(new THREE.CapsuleGeometry(.19, .34, 8, 22), hair); l.scale.z = .62; l.position.set(0, -.1, .07); H.add(l) }
  if (st == 3) { const b = new THREE.Mesh(new THREE.SphereGeometry(.105, 20, 16), hair); b.position.set(0, .37, .06); H.add(b) }
  G.add(H); G.userData = { H, k: name.length * 1.7 }; return G
}
const seatG = (() => { const g = new THREE.ExtrudeGeometry(roundRect(1.06, 1.02, .24), { depth: .1, bevelEnabled: true, bevelSize: .05, bevelThickness: .06, bevelSegments: 5, curveSegments: 12 }); g.translate(0, .5, .22); return g })(), armG = new THREE.CapsuleGeometry(.055, .5, 6, 14).rotateX(Math.PI / 2);
function seat(m) { const G = new THREE.Group(); G.add(new THREE.Mesh(seatG, m)); const a = new THREE.Mesh(armG, m); a.position.set(-.66, .52, .1); G.add(a); return G }
const alive = (g, t) => { const u = g.userData, H = u.H; if (!H) return; const w = Math.sin(t * .31 + u.k) + Math.sin(t * .17 + u.k * 2.); H.rotation.y = w * .13 + (u.look || 0); H.rotation.z = Math.sin(t * .23 + u.k) * .05; H.rotation.x = Math.sin(t * .9 + u.k) * .012 - (u.nod || 0); g.position.y = (u.y || 0) + Math.sin(t * 1.1 + u.k) * .006; if (u.nod) u.nod = Math.max(0, u.nod - .006) };

/* ---- the little cinema behind the Together tab ---- */
const Cinema = (() => {
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(), SW = 8, SY = 3.9, REST = .68, hh = .62, seats3 = ['#a8323f', '#8f2836', '#a8323f', '#7a2030'].map(c => crowdM(c)); let R, T, folk = [], guests = [], asp = REST; const uT = { value: 0 }, map = { value: null }, uS = { value: V3(SW, SW * REST, SY) }, uL = { value: 0 };
  const base = { map, uC: crowdU.uC, uT, uS, uL };
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: { ...base, uR: { value: 0 } }, vertexShader: WV, fragmentShader: 'uniform sampler2D map;uniform float uL,uR;varying vec2 vUv;void main(){vec2 e=min(vUv,1.-vUv);gl_FragColor=vec4(texture2D(map,vUv).rgb*uL*mix(smoothstep(-.02,.09,min(e.x,e.y*.7))*.3+.7,1.,uR),1.);}' })); S.add(screen);
  const surf = f => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: base, vertexShader: WV, fragmentShader: `uniform sampler2D map;uniform vec3 uC,uS;uniform float uT,uL;varying vec3 vW,vN;varying vec2 vUv;${NOISE}
  vec3 spill(vec2 p,float b){vec2 u=clamp(vec2(p.x/uS.x+.5,.5+(p.y-uS.z)/uS.y),.05,.95);vec3 s=texture2D(map,u,b).rgb*.5+texture2D(map,mix(u,vec2(.5),.3),b+.6).rgb*.5;return mix(s*1.25,uC*.8,.42)*uL;}
  void main(){${f}gl_FragColor=vec4(c+(h1(gl_FragCoord.xy)-.5)*.014,1.);}` });
  const add = (g, m, x, y, z, rx = 0, ry = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.rotation.set(rx, ry, 0); S.add(o); return o };
  /* velvet curtains, gathered at the sides, with a scalloped top */
  const cur = surf(`vec2 q=abs(vW.xy-vec2(0.,uS.z))-uS.xy*.5;float e=length(max(q,0.));float x=vW.x+sin(vW.y*.35)*.12;float f=sin(x*7.+sin(x*2.1)*1.6);float fold=.5+.5*f;float sheen=pow(fold,5.);vec3 v=vec3(.95,.34,.36);vec3 c=spill(vW.xy,5.5)*(exp(-e*.8)*.95+exp(-e*.22)*.22)*(.25+.75*fold)*mix(v,vec3(1.),.35)+v*sheen*.035*(uL*.6+.4);`); add(new THREE.PlaneGeometry(30, 26), cur, 0, 8, -.6);
  const val = surf(`float a=abs(fract(vW.x*.42+.5)-.5)*2.;float hem=7.62+a*a*.62;if(vW.y<hem)discard;float r=length(vec2((fract(vW.x*.42+.5)-.5)*2.2,(vW.y-9.6)*.9));float fold=.5+.5*sin(r*16.);vec3 v=vec3(.95,.34,.36);vec3 c=spill(vec2(vW.x,uS.z+2.),6.)*(.2+.6*fold)*exp(-(vW.y-7.6)*.55)*mix(v,vec3(1.),.3)+v*pow(fold,4.)*.04;float g=smoothstep(.13,.1,vW.y-hem);c=mix(c,vec3(1.,.74,.38)*(.28+.5*fold)*(.35+uL*.65),g);`); add(new THREE.PlaneGeometry(30, 5), val, 0, 10, .5);
  /* a thin gold frame that catches the picture's light */
  const gold = surf(`vec3 n=normalize(vN);vec3 v=normalize(vW-cameraPosition);vec3 l=spill(vW.xy,4.5);float r=pow(max(dot(reflect(v,n),vec3(0.,0.,1.)),0.),2.);vec3 c=vec3(1.,.74,.45)*(.1+dot(l,vec3(.33))*.72+r*.1)+l*.1;`); const bar = [0, 1, 2, 3].map(() => add(new THREE.BoxGeometry(1, 1, .3), gold, 0, 0, .02));
  add(new THREE.PlaneGeometry(26, 24).rotateX(-Math.PI / 2), surf(`float d=max(vW.z,0.);float st=abs(fract(vW.z/2.2+.36)-.5);vec3 c=spill(vec2(vW.x*.8,uS.z-uS.y*.4),5.)*exp(-d*.17)*.62*(.75+.4*ns(vW.xz*9.));c+=vec3(.05,.012,.016);`), 0, -.05, 9);
  /* ceiling: ribs of warm light running back over your head */
  add(new THREE.PlaneGeometry(26, 26).rotateX(Math.PI / 2), surf(`float z=vW.z*.5;float rib=smoothstep(.06,.0,abs(fract(z)-.5));float gl=exp(-abs(fract(z)-.5)*9.);float xm=smoothstep(7.,2.,abs(vW.x));vec3 w=vec3(1.,.66,.36);vec3 c=w*(rib*.75+gl*.13)*xm*(1.-uL*.35)*exp(-abs(vW.z-6.)*.07)+spill(vec2(vW.x,uS.z+1.5),6.)*exp(-vW.z*.22)*.3;`), 0, 11.6, 11);
  const beam = add((() => { const g = new THREE.CylinderGeometry(.05, 1, 18, 4, 1, true, Math.PI / 4); g.translate(0, -9, 0); g.rotateX(Math.PI / 2 - .2); return g })(), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: base, vertexShader: WV, fragmentShader: `uniform vec3 uC;uniform float uT,uL;varying vec3 vW,vN;varying vec2 vUv;${NOISE}void main(){float ed=smoothstep(0.,.32,vUv.x-floor(vUv.x*4.)/4.)*1.;float a=pow(vUv.y,1.6)*.075*(.35+.9*ns(vec2(vW.x*1.1+uT*.1,vW.y*1.3-uT*.07)));gl_FragColor=vec4((uC*.7+.3)*a*uL,1.);}` }), 0, 7.6, 18); beam.scale.set(4.4, 2.6, 1);
  { const n = 160, p = new Float32Array(n * 3), s = new Float32Array(n); for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - .5) * 8; p[i * 3 + 1] = 2.5 + Math.random() * 5; p[i * 3 + 2] = 2 + Math.random() * 10; s[i] = Math.random() } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 1)); const d = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...base, uRes: RES }, vertexShader: 'attribute float aS;uniform float uT,uRes;varying float vA;void main(){vec3 p=position+vec3(sin(uT*.2+aS*40.)*.5,sin(uT*.13+aS*70.)*.6,cos(uT*.17+aS*20.)*.5);vec4 q=viewMatrix*vec4(p,1.);vA=.3+.7*pow(.5+.5*sin(uT*(.4+aS)+aS*50.),2.);gl_Position=projectionMatrix*q;gl_PointSize=(.4+aS)*uRes*.022/-q.z;}', fragmentShader: 'uniform vec3 uC;uniform float uL;varying float vA;void main(){gl_FragColor=vec4((uC*.6+.4)*smoothstep(.5,.1,length(gl_PointCoord-.5))*vA*.5*uL,1.);}' })); d.frustumCulled = false; S.add(d) }
  const lampG = new THREE.CircleGeometry(.045, 14), lampM = new THREE.MeshBasicMaterial({ color: '#ffc27a' });
  const RZ = r => 4 + r * 2.15, RY = r => r * .12; for (let r = 0; r < 5; r++) for (let i = -3; i <= 3; i++) { const g = seat(seats3[Math.min(3, r)]); g.position.set(i * 1.36, RY(r), RZ(r) + Math.abs(i) * .09); g.rotation.y = -i * .03; S.add(g); if (r < 3) { const l = new THREE.Mesh(lampG, lampM); l.position.set(i * 1.36 - .68, RY(r) + .22, RZ(r) + .5); S.add(l) } }
  [['Tom', 0, -2], ['Jules', 0, 1], ['Mim', 1, 2], ['Rafi', 1, -2], ['you', 0, 2]].forEach(([n, r, i]) => { const p = sitter(n); p.position.set(i * 1.36, RY(r), RZ(r)); p.userData.y = RY(r); S.add(p); folk.push(p) });
  const G = 2, halo = add(new THREE.PlaneGeometry(3, 3), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: base, vertexShader: WV, fragmentShader: 'uniform vec3 uC;uniform float uT;varying vec2 vUv;void main(){float r=length((vUv-.5)*2.);gl_FragColor=vec4(mix(uC,vec3(1.,.85,.65),.4)*exp(-r*r*4.6)*(.34+.1*sin(uT*2.2)),1.);}' }), 0, 1.05, RZ(G) - .05);
  function who(l) { guests.forEach(g => S.remove(g)); guests = l.slice(0, 3).map((n, i) => { const g = sitter(n), x = [-1, 1, 2][i]; g.position.set(x * 1.36, RY(G), RZ(G)); g.userData.y = RY(G); g.userData.n = n; S.add(g); return g }) }
  const wave = n => { const g = guests.find(x => x.userData.n == n); if (!g) return; g.userData.nod = .2; g.userData.look = g.position.x < 0 ? -.75 : .75; setTimeout(() => g.userData.look = 0, 2200) };
  function frame(o) { // aspect, t, r (0 in your seat, 1 inside the film), f, p, shot, lt, tx, light, slide
    const e = o.r, k = 1 - Math.pow(1 - e, 1.4); asp = REST + (o.aspect - REST) * k; const H = SW * asp; screen.scale.set(SW, H, 1); screen.position.set(0, SY, 0); screen.material.uniforms.uR.value = k; uS.value.set(SW, H, SY); uL.value = o.light; bar.forEach((b, i) => { const v = i > 1; b.scale.set(v ? .1 : SW + .2, v ? H + .2 : .1, 1); b.position.set(v ? (i == 2 ? -1 : 1) * (SW / 2 + .05) : 0, SY + (v ? 0 : (i ? 1 : -1) * (H / 2 + .05)), .02); b.visible = k < .97 });
    const h = Math.round(o.w * .62); if (!T) T = new THREE.WebGLRenderTarget(o.w, h, { samples: QUAL.lite ? 2 : 4, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); else if (T.width != o.w) T.setSize(o.w, h); map.value = T.texture;
    R.setRenderTarget(T); R.clear(); drawFilm(R, o.f, { h, aspect: 1 / asp, t: o.t, p: o.p, shot: o.shot, lt: o.lt }); R.setRenderTarget(null); RES.value = o.h;
    crowdU.uC.value.copy(col(o.f.light)); crowdU.uK.value = (1.15 + .08 * Math.sin(o.t * 1.7) + .04 * Math.sin(o.t * 5.3)) * o.light + .1; crowdU.uH.value = .62 - .2 * o.light; uT.value = o.t; halo.visible = e < .4; [...folk, ...guests].forEach(g => alive(g, o.t));
    const D1 = SW / 2 / hh, hw = hh * o.aspect, D0 = SW * .55 / hw; cam.position.set(o.tx * .45 * (1 - k) + o.slide * 1.6, 3.5 + (SY - 3.5) * k + Math.sin(Math.PI * e) * .4, D0 + (D1 - D0) * k); cam.rotation.set(0, 0, e * Math.PI / 2); setProj(cam, hw, hh, -o.tx * .45 * (1 - k) / D0, -.4 * (1 - k) * hh)
  }
  const spot = (x, y, z, W, H) => { const v = V3(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H] };
  return { S, cam, frame, who, wave, init: r => R = r, tags: (W, H) => [...guests.map(g => [g.userData.n, ...spot(g.position.x, g.position.y + 1.86, g.position.z, W, H)]), ['', ...spot(0, RY(G) + 1.3, RZ(G), W, H)]] }
})();

/* ---- your row, seen over the film while you watch together ---- */
const Row = (() => {
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(), m = crowdM('#5c1f2a'), GAP = 1.42; let ppl = []; for (let i = -4; i <= 4; i++) { const s = seat(m); s.position.set(i * GAP, 0, 0); S.add(s) }
  function set(who) { ppl.forEach(p => S.remove(p)); ppl = [[who[0], -1], ['you', 0], [who[1], 1], [who[2], 2]].filter(x => x[0]).map(([n, i]) => { const g = sitter(n); g.position.x = i * GAP; g.userData.n = n; S.add(g); return g }) }
  const hh = .3, D = 6.4; /* landscape units: height of view at the seats = 2*hh*D */
  return { S, cam, set, nod: n => { const g = ppl.find(p => p.userData.n == n); if (g) { g.userData.nod = .22; g.userData.look = n == 'you' ? 0 : g.position.x < 0 ? -.35 : .35; setTimeout(() => g.userData.look = 0, 1800) } }, x: (n, W, H) => { const g = ppl.find(p => p.userData.n == n); return g ? W / 2 + g.position.x / (hh * D) * H / 2 : W / 2 },
    frame(o) { crowdU.uC.value.copy(col(o.f.light)); crowdU.uK.value = .9 + .1 * Math.sin(o.t * 2.1) * Math.sin(o.t * .7); ppl.forEach(g => alive(g, o.t)); cam.position.set(0, 1.35 + hh * D * .72 + (1 - o.up) * 2.4, D); cam.rotation.set(-.0, 0, o.roll); const a = o.roll ? 1 / o.aspect : o.aspect; const hs = hh, wl = hh * a; o.roll > .8 ? setProj(cam, hs, wl) : setProj(cam, wl, hs) } }
})();
