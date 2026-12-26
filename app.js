import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { loadData } from './data.js';
import { build } from './world.js?v=17';
import { stops } from './scenes3.js';
import { places } from './valley.js?v=17';
import { loadPortrait, portrait } from './portrait.js?v=17';
import { eye, rays, IRIS } from './eye.js?v=17';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = (t) => t * t * (3 - 2 * t);
const calm = matchMedia('(prefers-reduced-motion: reduce)'), root = document.documentElement;

/* ---- chapters. Nothing on screen is tied to the scroll position, so nothing can stutter with it:
   scrolling only chooses the chapter and adds speed. Text runs on CSS, the scenes run on a clock. ---- */
$$('[data-words]').forEach((h) => {
  h.setAttribute('aria-label', h.textContent);
  h.innerHTML = h.textContent.trim().split(/\s+/).map((w, i) => `<span aria-hidden="true" style="--i:${i}">${w}</span>`).join(' ');
});
$$('.pin').forEach((el) => $$('[data-soft]', el).forEach((q, i) => q.style.setProperty('--i', i)));
const sections = $$('section[data-at]').map((el) => ({ el, at: el.dataset.at.split(',').map(Number), run: !!el.dataset.run, name: el.dataset.name }));
const rail = $('#rail'), bar = $('#bar');
sections.forEach((s) => { const a = document.createElement('a'); a.href = '#' + s.el.id; a.innerHTML = `<span>${s.name}</span>`; rail.append(a); s.link = a; });

let pending = -1, pendingAt = 0, willDive = () => false; // words that wait until he has arrived
let live = -1, boost = 0, kick = 0, settled3d = false;
const top = (i) => sections[i].el.offsetTop, nearest = () => { let b = 0; sections.forEach((s, i) => { if (Math.abs(s.el.offsetTop - scrollY) < Math.abs(top(b) - scrollY)) b = i; }); return b; };
function show(i) {
  if (i === live) return; const dir = i > live ? 1 : -1; // words wait for him to finish moving
  sections[i].el.style.setProperty('--wait', calm.matches || live < 0 || root.dataset.flat === '' ? '0s' : { 'about>education': '.75s', 'education>about': '.75s', 'x': '0s' }[sections[live].el.id + '>' + sections[i].el.id] || '0s');
  pending = live >= 0 && willDive(sections[live].el.id, sections[i].el.id) ? i : -1; pendingAt = performance.now(); live = i; settled3d = false;
  sections.forEach((s, j) => { s.el.style.setProperty('--dir', j === i ? dir : -dir); });
  root.offsetWidth; // let the starting side take effect before the words move
  sections.forEach((s, j) => { s.el.toggleAttribute('data-live', j === i && pending !== i); s.link.toggleAttribute('data-on', j === i); });
  bar.style.setProperty('--p', i / (sections.length - 1));
}
const go = (i) => { i = clamp(i, 0, sections.length - 1); if (i === live) return; show(i); scrollTo({ top: top(i), behavior: 'instant' }); };
const push = (v) => { boost = Math.min(1.6, boost + Math.abs(v)); kick = clamp(kick + v, -1.2, 1.2); };

// touch, the scroll bar and the menu move the page itself
let lastY = scrollY;
addEventListener('scroll', () => { const d = (scrollY - lastY) / innerHeight; lastY = scrollY; if (Math.abs(d) < .6) push(d * .9); show(nearest()); }, { passive: true });
addEventListener('resize', () => { if (live >= 0 && Math.abs(scrollY - top(live)) > 2) scrollTo({ top: top(live), behavior: 'instant' }); });

// the wheel: first it hurries the scene along, then it turns the page. One flick never skips a chapter.
let sum = 0, wheelAt = 0, turned = -1e9, trend = 0, locked = false;
addEventListener('wheel', (ev) => {
  if (ev.ctrlKey || ev.metaKey || Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) return; ev.preventDefault();
  const d = ev.deltaY * (ev.deltaMode === 1 ? 34 : ev.deltaMode === 2 ? innerHeight : 1), now = ev.timeStamp, gap = now - wheelAt, quiet = gap > 140, since = now - turned; wheelAt = now;
  if (quiet && since > 420 && (gap > 320 || Math.abs(d) > trend * 1.15)) { locked = false; trend = 0; if (gap > 1100) sum = 0; }
  if (locked && ((since > 750 && Math.abs(d) >= trend * .98) || (since > 320 && Math.abs(d) > trend * 1.5 && Math.abs(d) > 24))) { locked = false; sum = 0; }
  trend = trend ? mix(trend, Math.abs(d), .35) : Math.abs(d);
  push(d / 560 * (locked ? .35 : 1)); if (locked) return;
  if (d * sum < 0) sum = 0; sum += d;
  if (Math.abs(sum) >= (settled3d ? 110 : 230)) { const to = live + Math.sign(sum); sum = 0; if (to >= 0 && to < sections.length) { locked = true; turned = now; go(to); } }
}, { passive: false });
// a finger turns the page while it is still moving: one swipe, one chapter
let ty = 0, tl = 0, swiped = true;
addEventListener('touchstart', (ev) => { swiped = ev.touches.length > 1; ty = tl = ev.touches[0].clientY; }, { passive: true });
addEventListener('touchmove', (ev) => {
  if (ev.touches.length > 1) { swiped = true; return; } const now = ev.touches[0].clientY; push((tl - now) / 420); tl = now;
  if (!swiped && Math.abs(ty - now) > 42) { swiped = true; go(live + Math.sign(ty - now)); }
}, { passive: true });
addEventListener('keydown', (ev) => {
  if (ev.ctrlKey || ev.metaKey || ev.altKey) return; const press = ev.target.closest && ev.target.closest('a,button');
  const to = { ArrowDown: live + 1, PageDown: live + 1, ArrowUp: live - 1, PageUp: live - 1, Home: 0, End: sections.length - 1, ' ': press ? undefined : live + (ev.shiftKey ? -1 : 1) }[ev.key];
  if (to === undefined) return; ev.preventDefault(); if (!ev.repeat || ev.timeStamp - turned > 500) { turned = ev.timeStamp; push(.5 * Math.sign(to - live)); go(to); }
});
document.addEventListener('focusin', (ev) => { const i = sections.findIndex((s) => s.el.contains(ev.target)); if (i >= 0) go(i); });
const asked = sections.findIndex((s) => '#' + s.el.id === location.hash);
if (asked > 0) go(asked); else show(nearest());

$$('[data-copy]').forEach((b) => b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; } catch { b.textContent = b.dataset.copy; } setTimeout(() => { b.textContent = 'Copy address'; }, 2200); }));

/* ---- 3D ---- */
const COMMON = `
uniform float uT,uTime,uSwirl,uPush,uBurst; uniform vec3 uRo,uRd;float loose=1.;
vec3 ry(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,c*p.z-s*p.x);}
vec3 wob(vec3 p,float s){return vec3(sin(p.y*1.7+uTime*.7+s*9.),sin(p.z*1.9+uTime*.6+s*17.),sin(p.x*1.8+uTime*.8+s*5.));}
float stage(float r){float t=clamp(uT*1.5-r*.5,0.,1.);return t*t*(3.-2.*t);}
vec3 fly(vec3 p,float t,float r){float b=sin(3.14159*t)*uSwirl;p=ry(p,b*1.7)*(1.+b*.25);p+=vec3(sin(r*91.7),sin(r*47.3+1.),sin(r*153.1+2.))*b*1.5+wob(p*.6,r)*b*.8;
 vec3 d=p-uRo,o=d-uRd*dot(d,uRd);float l=length(o)+.001;p+=o/l*smoothstep(1.6,0.,l)*uPush*loose*(.3+.7*r)*.7;p+=(o/l)*uBurst*exp(-l*.4)*2.2;return p;}
`;
const U = { uT: { value: 0 }, uTime: { value: 0 }, uSwirl: { value: 0 }, uPush: { value: 0 }, uBurst: { value: 0 }, uFire: { value: 1 }, uFace: { value: 1 }, uGlow: { value: 1 }, uPx: { value: 900 }, uRes: { value: new THREE.Vector2(1, 1) }, uFog: { value: new THREE.Vector2(20, 60) }, uRo: { value: new THREE.Vector3() }, uRd: { value: new THREE.Vector3(0, 0, -1) } };

async function start() {
  const canvas = $('#stage'), small = innerWidth < 800;
  let renderer; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); } catch { root.dataset.flat = ''; return; }
  const [data, photo] = await Promise.all([loadData(), loadPortrait('assets/portrait-hd.webp'), document.fonts.load('800 100px "Schibsted Grotesk"').catch(() => 0)]);
  const N = Math.ceil(data.n * 1.12), E = 5200, states = build(data, N, E);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, .1, 120), world = new THREE.Group(); scene.add(world);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, c: { value: new THREE.Vector2(.65, .5) }, g: { value: new THREE.Color() }, gw: { value: 0 }, pool: { value: 0 }, way: { value: new THREE.Vector4(1, 0, .1, .56) }, uTime: U.uTime },
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: 'varying vec2 v;uniform vec3 a,b,g;uniform vec2 c;uniform float gw,pool;uniform vec4 way;uniform float uTime;void main(){vec2 p=v+vec2(sin(v.y*3.+uTime*.12),cos(v.x*3.-uTime*.1))*.05;float d=length((p-c)*vec2(1.25,1.));float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);float night=smoothstep(way.z,way.w,dot(p,way.xy)+(n-.5)*.03);vec3 q=mix(a,b,mix(smoothstep(0.,.85,d+(n-.5)*.03),1.-night,pool));vec2 h=(v-vec2(.08+sin(uTime*.17)*.05,-.12+cos(uTime*.13)*.05))*vec2(1.,1.1);q=mix(q,g,gw*(1.-night*pool)*smoothstep(.95,0.,length(h)+(n-.5)*.03));gl_FragColor=vec4(q,1.);}' }));
  back.frustumCulled = false; back.renderOrder = -10; scene.add(back);

  const R = new Float32Array(N); for (let i = 0; i < N; i++) R[i] = (i * .6180339) % 1;
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); pg.setAttribute('aR', new THREE.BufferAttribute(R, 1));
  const add = { transparent: true, depthWrite: false, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
  const dots = new THREE.Points(pg, new THREE.ShaderMaterial({ ...add, uniforms: U, vertexShader: COMMON + `
    attribute vec4 aP0,aP1,aC0,aC1,aM0,aM1;attribute float aR;uniform float uPx,uFire,uFace;uniform vec2 uFog;varying vec4 vC;varying float vS;
    vec3 move(vec4 P,vec4 M){vec3 p=P.xyz;
      if(M.y>4.5)return p;
      if(M.y>3.5){vec3 n=normalize(p);float w=sin(n.y*3.+uTime*M.w)+sin(n.x*4.-uTime*M.w*.8)+sin(n.z*5.+uTime*M.w*1.2+n.y*2.);return p*(1.+M.z*.16*w)+0.;}
      if(M.y>2.5)return ry(p,uTime*M.z)+wob(p,aR)*M.x;
      if(M.y>1.5){float e=cos(p.x/8.6*3.14159);p.y+=e*(sin(p.x*(2.+M.w*.13)+uTime*(3.+sin(M.w*7.)*2.)+M.w*3.)*1.3+sin(p.x*5.3-uTime*4.+M.w*5.)*.6)*(.4+.6*sin(M.w*2.7));return p;}
      if(M.y>.5){float e=pow(cos(p.x/8.6*3.14159),1.5);float s=sin(p.x*1.15-uTime*1.7)*1.05+sin(p.x*2.6-uTime*2.5)*.42*sin(uTime*.7+p.x*.3);p.y+=e*s*(1.+M.z*1.3);p.z+=e*cos(p.x*.9-uTime+M.z*2.)*.5;return p;}
      return p+wob(p,aR)*M.x;}
    void main(){float t=stage(aR);vec3 p=mix(move(aP0,aM0),move(aP1,aM1),t);float face=mix(step(4.5,aM0.y),step(4.5,aM1.y),t);loose=1.-face;p=fly(p,t,aR);vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
      float lit=pow(max(0.,sin(uTime*(.6+aR*1.7)+aR*63.+p.z*.8-p.y*.5)),14.)*uFire;float sz=mix(aP0.w,aP1.w,t)*mix(1.,uFace,face);
      vS=face;float fog=smoothstep(uFog.y,uFog.x,-mv.z)*smoothstep(.9,4.2,-mv.z);vC=vec4(mix(aC0.rgb,aC1.rgb,t)*(1.+lit*2.2*(1.-face)),fog);
      gl_PointSize=min(90.,max(1.,sz*(1.+lit*.8*(1.-face))*uPx*2.1/-mv.z));if(sz<.0001)gl_Position=vec4(9.);}`,
    fragmentShader: `varying vec4 vC;varying float vS;uniform float uGlow;void main(){vec2 q=gl_PointCoord-.5;float d=length(q)*2.;if(d>1.)discard;float core=smoothstep(.42,.2,d),halo=pow(1.-d,2.6)*.55;float soft=core+halo;float disc=smoothstep(.92,.7,d);float a=mix(soft*.75,disc,vS)*vC.a;gl_FragColor=vec4(vC.rgb*a*uGlow,a*mix(.12,.92,vS));}` }));
  dots.frustumCulled = false; dots.renderOrder = 2; world.add(dots);

  const lg = new THREE.InstancedBufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3)); lg.setIndex([0, 1, 2, 0, 2, 3]); lg.instanceCount = E;
  const LR = new Float32Array(E); for (let i = 0; i < E; i++) LR[i] = (i * .7548777) % 1; lg.setAttribute('aR', new THREE.InstancedBufferAttribute(LR, 1));
  const wires = new THREE.Mesh(lg, new THREE.ShaderMaterial({ ...add, side: THREE.DoubleSide, uniforms: U, vertexShader: COMMON + `
    attribute vec3 a0,a1,b0,b1;attribute vec4 l0,l1;attribute float aR;uniform vec2 uRes,uFog;uniform float uFire;varying vec4 vC;varying vec2 q;varying float sp;varying float ph;
    void main(){float t=smoothstep(.0,1.,uT);vec3 A=fly(mix(a0,a1,t),t,.5),B=fly(mix(b0,b1,t),t,.5);vec4 a=projectionMatrix*modelViewMatrix*vec4(A,1.),b=projectionMatrix*modelViewMatrix*vec4(B,1.);
      float bad=step(a.w,.3)+step(b.w,.3);vec2 d=(b.xy/b.w-a.xy/a.w)*uRes;d=normalize(d+.0001);vec4 p=mix(a,b,position.x);p.xy+=vec2(-d.y,d.x)*position.y*3.2/uRes*2.*p.w;gl_Position=bad>.5?vec4(9.):p;
      vec4 l=mix(l0,l1,t);float hide=1.-.93*sin(3.14159*t)*min(1.,uSwirl*1.3);float w=mix(a.w,b.w,position.x);vC=vec4(l.rgb*hide,smoothstep(uFog.y,uFog.x,w)*smoothstep(.9,4.2,w));q=vec2(position.x,position.y);sp=t<.5?l0.w:l1.w;ph=aR;}`,
    fragmentShader: `varying vec4 vC;varying vec2 q;varying float sp,ph;uniform float uTime,uGlow;void main(){float w=exp(-q.y*q.y*9.),g=exp(-q.y*q.y*2.2);float s=abs(sp),x=sp<0.?1.-q.x:q.x;float h=fract(uTime*s*.42+ph)*1.7-.35;float p=s<.01?0.:exp(-pow((x-h)*4.5,2.));vec3 c=vC.rgb*uGlow*(w*.42+p*(w*2.6+g*.8));float al=w*.05;gl_FragColor=vec4(c*vC.a,al*vC.a);}` }));
  wires.frustumCulled = false; wires.renderOrder = 1; world.add(wires);
  // each scene goes to the graphics card once and is swapped in, so changing chapters never stutters
  const kept = states.map((q) => ({ P: new THREE.BufferAttribute(q.p, 4), C: new THREE.BufferAttribute(q.c, 4), M: new THREE.BufferAttribute(q.m, 4), a: new THREE.InstancedBufferAttribute(q.a, 3), b: new THREE.InstancedBufferAttribute(q.b, 3), l: new THREE.InstancedBufferAttribute(q.l, 4) }));
  const loaded = [-1, -1], load = (j, i) => { if (loaded[j] === i) return; loaded[j] = i; for (const n of ['P', 'C', 'M']) pg.setAttribute('a' + n + j, kept[i][n]); for (const n of ['a', 'b', 'l']) lg.setAttribute(n + j, kept[i][n]); };
  const warmTo = new THREE.WebGLRenderTarget(1, 1), warmIn = new THREE.Scene(), warmMat = new THREE.PointsMaterial({ size: 1 }), dot1 = new THREE.BufferAttribute(new Float32Array(3), 3); let warmed = 0;
  const warm = () => { const g = new THREE.BufferGeometry(); g.setAttribute('position', dot1); for (const n in kept[warmed]) g.setAttribute('w' + n, kept[warmed][n]); g.setDrawRange(0, 1); const p = new THREE.Points(g, warmMat); p.frustumCulled = false; warmIn.clear(); warmIn.add(p); renderer.setRenderTarget(warmTo); renderer.render(warmIn, cam); renderer.setRenderTarget(null); warmed++; };

  // stardust that never leaves, for depth
  const dg = new THREE.BufferGeometry(), dv = new Float32Array(1400 * 3); for (let i = 0; i < dv.length; i += 3) { dv[i] = (Math.random() - .5) * 44; dv[i + 1] = (Math.random() - .5) * 26; dv[i + 2] = -6 - Math.random() * 22; } dg.setAttribute('position', new THREE.BufferAttribute(dv, 3));
  const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: '#BFD4FF', size: .045, transparent: true, opacity: .4, depthWrite: false })); scene.add(dust);

  const fine = portrait(THREE, COMMON, U, add, photo); world.add(fine); let form = 0;
  const his = eye(THREE, COMMON, U, add, photo, fine.userData.deep, fine.userData.W, fine.userData.X0, fine.userData.Y0), star = rays(THREE, U, add); world.add(his, star);

  const names = new THREE.Group(); world.add(names);
  stops.forEach(({ name: t, at }, i) => {
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 1024; c.height = 200; x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    let px = 150; do { x.font = `800 ${px}px "Schibsted Grotesk", Arial, sans-serif`; px -= 4; } while (x.measureText(t).width > 990); x.fillText(t, 512, 108);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 1.05), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, depthTest: false }));
    m.position.set(at[0] * .62, at[1], at[2]); m.scale.setScalar(.78); m.renderOrder = 6; names.add(m);
  });

  // town names on the closing map
  const towns = new THREE.Group(), PLACED = new Set([22, 25]); towns.visible = false; world.add(towns);
  places.forEach(([t, ...at]) => {
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 512; c.height = 80; x.font = '600 46px Inter, Arial, sans-serif'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = 'rgba(4,6,15,.9)'; x.shadowBlur = 14; x.fillText(t, 256, 42); x.fillText(t, 256, 42);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false })); q.position.set(...at); q.scale.set(2.3, .36, 1); q.renderOrder = 6; towns.add(q);
  });

  const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
  const comp = new EffectComposer(renderer, target), bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .4, .55, .75); comp.addPass(new RenderPass(scene, cam)); comp.addPass(bloom); comp.addPass(new OutputPass());
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1;
  let W = 1, H = 1, ratio = Math.min(devicePixelRatio || 1, small ? 2 : 1.5), glow = true;
  const size = () => { W = innerWidth; H = innerHeight; renderer.setPixelRatio(ratio); renderer.setSize(W, H, false); comp.setPixelRatio(ratio); comp.setSize(W, H); bloom.resolution.set(W / 2, H / 2); cam.aspect = W / H; U.uPx.value = H * ratio; U.uRes.value.set(W * ratio, H * ratio); };
  size(); addEventListener('resize', size);

  // pointer: blocks lean away from it, and a click scatters them
  const ptr = new THREE.Vector2(9, 9), sm = new THREE.Vector2(0, 0), ray = new THREE.Raycaster(), inv = new THREE.Matrix4(); let near = 0, burst = 0;
  addEventListener('pointermove', (ev) => { if (ev.pointerType === 'touch') return; ptr.set(ev.clientX / innerWidth * 2 - 1, 1 - ev.clientY / innerHeight * 2); near = 1; }, { passive: true });
  document.addEventListener('pointerleave', () => { near = 0; });
  addEventListener('pointerdown', (ev) => { if (ev.target.closest('a,button') || calm.matches) return; ptr.set(ev.clientX / innerWidth * 2 - 1, 1 - ev.clientY / innerHeight * 2); burst = 1; });

  const tag = $('#tag'), tagText = $('#tag b'), ca = new THREE.Color(), cb = new THREE.Color(), tv = new THREE.Vector3(), grade = { bg: [new THREE.Color(), new THREE.Color()] };
  /* ---- the clock: arrive, see the problem for a moment, then watch it get solved ---- */
  const scn = { a: sections[live].at[0], b: sections[live].at[0], t: 1, dur: 1, hold: 0, rate: 1, ease: true }, two = $('#two');
  const HOLD = .85, PLAY = 2.7, TRAVEL = 1.05, GLIDE = 1.35, FLIGHT = 15;
  const begin = (b, dur, soft = true) => { scn.a = scn.b; scn.b = b; scn.t = 0; scn.dur = dur; scn.hold = 0; scn.ease = soft; };
  // while he moves between his two places it is one picture: start from wherever he is, never rebuild him
  const HERE = states.length; states.push({ ...states[21] }); kept.push(kept[21]);
  const isHim = (i) => !!states[i].who, lerp = (p, q, t) => p.map((v, i) => mix(v, q[i], t));
  const glideTo = (i) => {
    const A = states[scn.a], B = states[scn.b], q = ease(scn.t), H = states[HERE], hex = (j) => '#' + ca.set(A.bg[j]).lerp(cb.set(B.bg[j]), q).getHexString();
    Object.assign(H, { cam: lerp(A.cam, B.cam, q), spin: lerp(A.spin, B.spin, q), side: mix(A.side || 1, B.side || 1, q), far: mix(A.far || 1, B.far || 1, q), lift: mix(A.lift || 0, B.lift || 0, q), bg: [hex(0), hex(1)] });
    scn.b = HERE; begin(i, GLIDE); scn.rate = 1;
  };
  /* the dive between the names and his face: 0 is inside the tunnel, 1 is him, standing on the right */
  const dive = { on: false, u: 0, dir: 1, zs: 7.6, rate: 1 }, DIVE = 5.2, WARP = .42, LIFE = IRIS.tunnel / IRIS.r; let seenZ = 7.6;
  willDive = (from, to) => !calm.matches && ((to === 'about' && from === 'companies') || (to === 'companies' && from === 'about'));
  function play(dt) {
    if (pending >= 0 && pending === live && (dive.on ? (dive.dir > 0 ? dive.u > .86 : dive.u < .2) : performance.now() - pendingAt > 700)) { pending = -1; root.offsetWidth; sections[live].el.toggleAttribute('data-live', true); }
    const s = sections[live], first = s.at[0], last = s.at[s.at.length - 1], id = s.el.id;
    if (!calm.matches) {
      const inside = states[scn.a].flat && states[scn.b].flat;
      if (!dive.on && ((id === 'about' && inside) || (s.run && isHim(scn.a) && isHim(scn.b)))) Object.assign(dive, inside ? { on: true, u: 0, dir: 1, zs: seenZ, rate: .6 } : { on: true, u: 1, dir: -1, zs: 7.6, rate: .6 });
      if (dive.on) {
        const out = id === 'about' || id === 'education', stay = out || s.run; if (stay) dive.dir = out ? 1 : -1; else dive.dir = dive.u > .5 ? 1 : -1;
        boost *= Math.exp(-dt * 1.5); kick *= Math.exp(-dt * 2.4); dive.rate = mix(dive.rate, id === 'about' || s.run ? 1 + Math.min(boost, .5) * .5 : 2.6, 1 - Math.exp(-dt * 5)); dive.u += dive.dir * dt * dive.rate / DIVE;
        if (dive.u >= 1) { dive.on = false; form = 1; Object.assign(scn, { a: 21, b: 21, t: 1, hold: 0, rate: 1, ease: true }); }
        else if (dive.u <= 0) { dive.on = false; const p = clamp((7.6 - dive.zs) / 77.4); Object.assign(scn, p > .02 ? { a: 16, b: 17, t: p, dur: FLIGHT, hold: 0, rate: .1, ease: false } : { a: 16, b: 16, t: 1, hold: 0, rate: 1, ease: true }); }
        settled3d = !dive.on && out; return;
      }
    }
    boost *= Math.exp(-dt * 1.5); kick *= Math.exp(-dt * 2.4);
    if (calm.matches) { const q = s.run ? first : last; scn.a = scn.b = q; scn.t = 1; settled3d = true; return; }
    const lost = !s.at.includes(scn.b), flying = !scn.ease; let want = 1 + boost * 2.6;
    if (isHim(scn.a) && isHim(scn.b)) {
      if (lost && isHim(first)) glideTo(last);
      if (scn.a === HERE) want = Math.min(want, 1.15);
    }
    if (scn.t < 1) {
      if (lost && !(isHim(scn.a) && isHim(scn.b) && isHim(first))) want = flying ? 20 : Math.max(want, 3.4);
      scn.rate = mix(scn.rate, want, 1 - Math.exp(-dt * (flying ? 3.5 : 7)));
      scn.t = Math.min(1, scn.t + dt * scn.rate / scn.dur * (flying && !lost ? clamp((1 - scn.t) * 14, .12) : 1)); return;
    }
    scn.rate = mix(scn.rate, want, 1 - Math.exp(-dt * 7)); scn.hold += dt * scn.rate;
    if (lost) begin(first, TRAVEL);
    else if (s.run) { if (scn.b === first ? scn.hold > .1 : scn.hold > 1.6) { settled3d = scn.b === last; if (scn.b === first) { scn.rate = .1; begin(last, FLIGHT, false); } else begin(first, 3.2); } }
    else if (scn.b === first && last !== first) { if (scn.hold > HOLD) begin(last, PLAY); }
    else settled3d = true;
  }

  let time = 0, born = 0, tone = -1, swing = 0, frozen = false, wake = -1;
  function frame(dt) {
    const real = Math.min(dt, .25); dt = Math.min(dt, .05); if (!calm.matches) time += dt * (1 + boost * 1.3); born = Math.min(1, born + dt / 1.6);
    if (!frozen) play(real); let { a, b, t } = scn; const dv = dive.on, warp = dv && dive.u < WARP; if (dv) { a = b = warp ? 16 : 21; t = 1; }
    const s0 = states[a], s1 = states[b], run = s1.flat && s0.flat, k = run && !scn.ease ? t : ease(t);
    load(0, a); load(1, b);
    U.uT.value = run ? 0 : t; U.uTime.value = time; U.uSwirl.value = calm.matches || (s0.who && s0.who === s1.who) ? 0 : s1.swirl;
    burst *= Math.exp(-dt * 2.6); U.uBurst.value = burst + (calm.matches ? 0 : Math.pow(1 - born, 3) * 3);
    for (const j of [0, 1]) grade.bg[j].copy(ca.set(s0.bg[j])).lerp(cb.set(s1.bg[j]), k);
    const g0 = s0.glow, g1 = s1.glow, bu = back.material.uniforms; if (W > 860 || W > H * 1.5) bu.way.value.set(1, 0, .1, .56); else bu.way.value.set(0, 1, .22, .58); bu.pool.value = mix(s0.pool || 0, s1.pool || 0, k); bu.gw.value = mix(g0 ? g0[1] : 0, g1 ? g1[1] : 0, k); if (g0 || g1) bu.g.value.copy(ca.set((g0 || g1)[0])).lerp(cb.set((g1 || g0)[0]), k);
    if (dv) { const q = ease(clamp((dive.u - .5) / .4)); for (const j of [0, 1]) grade.bg[j].copy(ca.set(states[16].bg[j])).lerp(cb.set(states[21].bg[j]), q); }
    back.material.uniforms.a.value.copy(grade.bg[0]); back.material.uniforms.b.value.copy(grade.bg[1]); U.uFire.value = mix(s0.fire, s1.fire, k); dust.rotation.y = time * .006; dust.visible = !s1.flat;
    const flat = mix(s0.flat || 0, s1.flat || 0, k); U.uFog.value.set(mix(20, 14, flat), mix(60, 46, flat));
    const wide = W > 860 || W > H * 1.5, narrow = clamp((1.25 - W / H) / .8), pull = 1.09 + narrow * 1.02 * (1 - flat);
    let cz = mix(s0.cam[2], s1.cam[2], k) * pull * (wide ? 1 : mix(s0.far || 1, s1.far || 1, k)), look = mix(s0.look || 0, s1.look || 0, k);
    cam.position.set(mix(s0.cam[0], s1.cam[0], k), mix(s0.cam[1], s1.cam[1], k), cz);
    if (flat > .5) cam.lookAt(0, 0, cz - 10); else cam.lookAt(0, mix(look, 0, flat), mix(0, cz - 10, flat));
    const off = 1 - flat, side = mix(s0.side || 1, s1.side || 1, k); cam.setViewOffset(W, H, wide ? -W * .215 * off * side : 0, wide ? 0 : H * (.2 + mix(s0.lift || 0, s1.lift || 0, k)) * off, W, H); back.material.uniforms.c.value.set(wide ? .5 + .215 * off * side : .5, wide ? .5 : .5 + .215 * off);
    cam.updateProjectionMatrix();
    swing = mix(swing, kick, 1 - Math.exp(-dt * 4));
    const him = s0.who && s1.who, quick = him ? 5 : 3, stand = wide ? .43 * (1 - side) : 0; // same feel around him on the left as on the right
    sm.x = mix(sm.x, near ? Math.min(1.15, ptr.x + stand) : 0, 1 - Math.exp(-dt * quick)); sm.y = mix(sm.y, near ? ptr.y : 0, 1 - Math.exp(-dt * quick));
    let near3 = 1; U.uGlow.value = 1; star.visible = false; his.visible = dv;
    if (dv) {
      const E = his.userData.at, h = his.material.uniforms, d0 = IRIS.out / LIFE;
      if (warp) { // backwards through the names, faster and faster, and out through the pupil
        const p = dive.u / WARP, end = IRIS.mouth + IRIS.out, way = end - dive.zs, n = clamp(236 / way, 1.6, 3.2), speed = way * n * Math.pow(p, n - 1) / (WARP * DIVE); cz = dive.zs + way * Math.pow(p, n);
        const x = cz - IRIS.mouth, ph = wide ? 1 : .56; cam.position.set(0, 0, cz); cam.lookAt(0, 0, cz - 10); cam.setViewOffset(W, H, 0, 0, W, H); back.material.uniforms.c.value.set(.5, .5);
        his.position.set(0, 0, IRIS.mouth); his.scale.set(LIFE / ph, LIFE / ph, LIFE); h.big.value = LIFE; h.far.value = 0; h.show.value = ease(clamp((x - 3) / 12)); h.pupil.value = mix(.72, .27, ease(clamp((x - 6) / 36)));
        star.visible = true; star.material.uniforms.cz.value = cz; star.material.uniforms.len.value = Math.min(46, speed * .42); star.material.uniforms.ray.value = ease(clamp(p * 2.4)) * (1 - ease(clamp((x - 4) / 26))); U.uGlow.value = 1 - .92 * ease(clamp((x - 16) / 28));
      } else { // and away from it, until it is an eye, and the eye is his
        const q = (dive.u - WARP) / (1 - WARP), s = 1 - Math.pow(1 - q, 1.8), d = d0 * Math.pow((cz - E[2]) / d0, s), w = ease(clamp((s - .55) / .45)), o = ease(clamp((s - .62) / .38)) * off;
        cam.position.set(mix(E[0], cam.position.x, w), mix(E[1], cam.position.y, w), E[2] + d); cam.lookAt(mix(E[0], 0, w), mix(E[1], look, w), 0);
        cam.setViewOffset(W, H, wide ? -W * .215 * o * side : 0, wide ? 0 : H * (.2 + (s1.lift || 0)) * o, W, H); back.material.uniforms.c.value.set(wide ? .5 + .215 * o * side : .5, wide ? .5 : .5 + .215 * o); near3 = w;
        his.position.set(...E); his.scale.setScalar(1); h.big.value = 1; h.far.value = ease(clamp((d - .6) / .7)); h.show.value = 1 - ease(clamp((d - 2.8) / 3.6)); h.pupil.value = mix(.27, .36, ease(clamp(q * 4))); form = ease(clamp((d - .72) / 2.1)); U.uGlow.value = ease(clamp((s - .55) / .4)); his.visible = h.show.value > .003;
      }
      cam.updateProjectionMatrix();
    }
    seenZ = cz;
    world.rotation.set((mix(s0.spin[0], s1.spin[0], k) - sm.y * (him ? .13 : .1) * off) * near3, (mix(s0.spin[1], s1.spin[1], k) + (sm.x * (him ? .26 : .22) + Math.sin(time * .32) * .1 + (him ? 0 : swing * .14)) * off) * near3, 0); world.updateMatrixWorld(true); cam.updateMatrixWorld(true);
    ray.setFromCamera(ptr, cam); inv.copy(world.matrixWorld).invert(); U.uRo.value.copy(ray.ray.origin).applyMatrix4(inv); U.uRd.value.copy(ray.ray.direction).transformDirection(inv);
    U.uPush.value = mix(U.uPush.value, near && !calm.matches ? .85 : 0, 1 - Math.exp(-dt * 6));
    names.visible = flat > .02; world.scale.set(wide ? 1 : mix(1, .56, flat), wide ? 1 : mix(1, .56, flat), 1); names.children.forEach((m) => { m.material.opacity = clamp((flat - .6) * 3) * clamp((cz - m.position.z - 2.8) / 2.4) * clamp((17 - (cz - m.position.z)) / 6) * U.uGlow.value; });
    // first his rough shape gathers, then the fine particles arrive and lock into the photograph
    const meet = him || (s1.who && t > .8) ? 1 : 0; if (dv) form = warp ? 0 : form; else form = calm.matches || frozen ? meet : clamp(form + (meet ? dt / 1.15 : -dt / .28));
    fine.visible = form > .001; fine.material.uniforms.form.value = form; U.uFace.value = 1 - clamp((form - .5) / .4);
    const v0 = PLACED.has(a) ? 1 : 0, v1 = PLACED.has(b) ? 1 : 0, near2 = clamp(mix(v0, v1, k) * 3 - 2); towns.visible = near2 > .01; if (towns.visible) towns.children.forEach((q, i) => { q.material.opacity = near2 * (i < 2 ? .92 * (1 - (b === 25 ? clamp(t * 3) : 0)) : .92); });
    if (live === 0) { const w = calm.matches || b > 1 ? 1 : .28 + .72 * ease(a === 1 ? 1 : b === 1 ? clamp(t * 1.4) : 0); if (Math.abs(w - wake) > .004) { wake = w; two.style.opacity = w; } }
    const l = mix(s0.light || 0, s1.light || 0, k) > .5 ? 1 : 0; if (l !== tone) { tone = l; root.dataset.tone = l ? 'light' : 'dark'; }
    // the label that points at the thing that's wrong, then right
    const on = t < .5 ? s0 : s1, w = t < .5 ? clamp(1 - t * 7) : clamp((t - .86) * 7), tg = on.tag;
    if (tg && w > .01) { tv.set(...tg[1]).applyMatrix4(world.matrixWorld).project(cam); const X = clamp((tv.x + 1) / 2 * W, 120, W - 130), Y = clamp((1 - tv.y) / 2 * H, wide ? 142 : 160, H - 60); if (tagText.textContent !== tg[0]) tagText.textContent = tg[0]; tag.dataset.bad = tg[2]; tag.style.transform = `translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`; tag.style.opacity = w; } else tag.style.opacity = 0;
    bloom.strength = mix(s0.bloom || (s0.fire ? .4 : .1), s1.bloom || (s1.fire ? .4 : .1), k);
    if (dv) bloom.strength = warp ? .4 : mix(.4, .1, clamp((dive.u - WARP) * 3)); bloom.strength *= 1 - form; bloom.enabled = glow && bloom.strength > .004; // his chapters need no glow, so they stay crisp and light
    comp.render();
  }
  window.__at = (i, a, b, t, secs = 3) => { show(i); frozen = true; Object.assign(scn, { a, b, t }); born = 1; time = secs; boost = kick = 0; frame(.0001); };
  window.__scn = scn; window.__dive = (u, zs = -40) => { show(sections.findIndex((q) => q.el.id === 'about')); frozen = true; born = 1; time += .3; Object.assign(dive, { on: u < 1, u, zs }); if (u >= 1) Object.assign(scn, { a: 21, b: 21, t: 1 }); frame(.0001); };
  root.dataset.ready = '';
  if (location.hash === '#still') return;
  // keep it smooth on weaker machines: a little less sharpness at a time, then the glow. If none of it helps, put it all back.
  const full = ratio, steps = [1.2, 1].filter((v) => v < full - .05).map((v) => () => { ratio = v; }); steps.splice(2, 0, () => { glow = false; });
  let last = performance.now(), slow = .016, seen = 0, step = 0, first = 0, settled = false, tick = 0;
  const loop = (now) => {
    const dt = (now - last) / 1000; last = now; if (!document.hidden) frame(dt);
    if (warmed < kept.length && ++tick % 2) { warm(); if (warmed === kept.length) { renderer.setRenderTarget(target); renderer.compile(scene, cam); renderer.setRenderTarget(null); renderer.initTexture(fine.material.uniforms.map.value); } } // everything ready before anyone gets there
    else if (!settled && dt < .2 && ++seen > 20) {
      slow = mix(slow, dt, .07);
      if (seen > 75 && slow > .0205) {
        if (!step) first = slow;
        if (step < steps.length) { steps[step++](); size(); seen = 0; }
        else { settled = true; if (slow > first * .9) { ratio = full; glow = true; size(); } }
      }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
start().catch((err) => { console.error(err); root.dataset.flat = ''; });
