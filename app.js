import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { loadData } from './data.js';
import { build } from './world.js';
import { stops } from './scenes3.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = (t) => t * t * (3 - 2 * t);
const calm = matchMedia('(prefers-reduced-motion: reduce)'), root = document.documentElement;

/* ---- text: headlines tip up word by word as you scroll (idea: React Bits' ScrollReveal) ---- */
$$('[data-words]').forEach((h) => {
  h.setAttribute('aria-label', h.textContent);
  h.innerHTML = h.textContent.trim().split(/\s+/).map((w) => `<span aria-hidden="true">${w}</span>`).join(' ');
});
const sections = $$('section[data-at]').map((el) => ({ el, inner: $('.pin', el), words: $$('[data-words] span', el), soft: $$('[data-soft]', el), at: el.dataset.at.split(',').map(Number), name: el.dataset.name }));

/* ---- chapter rail (idea: React Bits' ChapterRail) ---- */
const rail = $('#rail');
sections.forEach((s) => { const a = document.createElement('a'); a.href = '#' + s.el.id; a.innerHTML = `<span>${s.name}</span>`; rail.append(a); s.link = a; });

let vh = innerHeight, keys = [];
function measure() {
  vh = innerHeight; keys = [];
  for (const s of sections) {
    s.top = s.el.offsetTop; s.pin = Math.max(1, s.el.offsetHeight - vh); s.end = s.top + s.pin;
    if (s.at.length === 1) keys.push([s.top, s.at[0]], [s.end, s.at[0]]);
    else if (s.el.dataset.run) keys.push([s.top, s.at[0]], [s.end, s.at[1]]);
    else keys.push([s.top, s.at[0]], [s.top + s.pin * .18, s.at[0]], [s.top + s.pin * .84, s.at[1]], [s.end, s.at[1]]);
  }
}

let y = scrollY, painted = -1; const bar = $('#bar');
function paintText(force) {
  if (!force && Math.abs(y - painted) < .04) return; painted = y;
  let live = 0;
  sections.forEach((s, i) => {
    const e = clamp((y + vh - s.top) / vh), x = clamp((y - s.end) / (vh * .7));
    if (y + vh * .5 >= s.top) live = i;
    if (e <= 0 || x >= 1) return;
    const n = s.words.length;
    s.words.forEach((w, j) => { const t = calm.matches ? 1 : i === 0 ? 1 : ease(clamp((e - .5 - j / n * .22) / .28)); w.style.opacity = t; w.style.transform = t < 1 ? `perspective(6em) translateY(${(1 - t) * .5}em) rotateX(${(1 - t) * -80}deg)` : ''; });
    s.soft.forEach((w, j) => { w.style.opacity = i === 0 ? 1 : clamp((e - .7 - j * .025) / .18); });
    s.inner.style.opacity = calm.matches ? 1 : 1 - x;
  });
  sections.forEach((s, i) => s.link.toggleAttribute('data-on', i === live));
  const p = y / Math.max(1, root.scrollHeight - vh); bar.style.setProperty('--p', p);
  const h = sections[0]; $('#two').style.opacity = .28 + .72 * ease(clamp((y - h.pin * .3) / (h.pin * .35)));
}

$$('[data-copy]').forEach((b) => b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; } catch { b.textContent = b.dataset.copy; } setTimeout(() => { b.textContent = 'Copy address'; }, 2200); }));

measure(); paintText(1);
addEventListener('resize', () => { measure(); paintText(1); });

/* ---- 3D ---- */
const COMMON = `
uniform float uT,uTime,uSwirl,uPush,uBurst; uniform vec3 uRo,uRd;
vec3 ry(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,c*p.z-s*p.x);}
vec3 wob(vec3 p,float s){return vec3(sin(p.y*1.7+uTime*.7+s*9.),sin(p.z*1.9+uTime*.6+s*17.),sin(p.x*1.8+uTime*.8+s*5.));}
float stage(float r){float t=clamp(uT*1.5-r*.5,0.,1.);return t*t*(3.-2.*t);}
vec3 fly(vec3 p,float t,float r){float b=sin(3.14159*t)*uSwirl;p=ry(p,b*1.7)*(1.+b*.25);p+=vec3(sin(r*91.7),sin(r*47.3+1.),sin(r*153.1+2.))*b*1.5+wob(p*.6,r)*b*.8;
 vec3 d=p-uRo,o=d-uRd*dot(d,uRd);float l=length(o)+.001;p+=o/l*smoothstep(1.6,0.,l)*uPush*(.3+.7*r)*.7;p+=(o/l)*uBurst*exp(-l*.4)*2.2;return p;}
`;
const U = { uT: { value: 0 }, uTime: { value: 0 }, uSwirl: { value: 0 }, uPush: { value: 0 }, uBurst: { value: 0 }, uFire: { value: 1 }, uGlow: { value: 1 }, uPx: { value: 900 }, uRes: { value: new THREE.Vector2(1, 1) }, uFog: { value: new THREE.Vector2(20, 60) }, uRo: { value: new THREE.Vector3() }, uRd: { value: new THREE.Vector3(0, 0, -1) } };

async function start() {
  const canvas = $('#stage'), small = innerWidth < 800;
  let renderer; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); } catch { root.dataset.flat = ''; return; }
  const [data] = await Promise.all([loadData(), document.fonts.load('800 100px "Schibsted Grotesk"').catch(() => 0)]);
  const N = Math.ceil(data.n * 1.12), E = 5200, states = build(data, N, E);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, .1, 120), world = new THREE.Group(); scene.add(world);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, c: { value: new THREE.Vector2(.65, .5) }, uTime: U.uTime },
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: 'varying vec2 v;uniform vec3 a,b;uniform vec2 c;uniform float uTime;void main(){vec2 p=v+vec2(sin(v.y*3.+uTime*.12),cos(v.x*3.-uTime*.1))*.05;float d=length((p-c)*vec2(1.25,1.));float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(mix(a,b,smoothstep(0.,.85,d+(n-.5)*.03)),1.);}' }));
  back.frustumCulled = false; back.renderOrder = -10; scene.add(back);

  const R = new Float32Array(N); for (let i = 0; i < N; i++) R[i] = (i * .6180339) % 1;
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); pg.setAttribute('aR', new THREE.BufferAttribute(R, 1));
  const add = { transparent: true, depthWrite: false, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
  const dots = new THREE.Points(pg, new THREE.ShaderMaterial({ ...add, uniforms: U, vertexShader: COMMON + `
    attribute vec4 aP0,aP1,aC0,aC1,aM0,aM1;attribute float aR;uniform float uPx,uFire;uniform vec2 uFog;varying vec4 vC;varying float vS;
    vec3 move(vec4 P,vec4 M){vec3 p=P.xyz;
      if(M.y>4.5)return p;
      if(M.y>3.5){vec3 n=normalize(p);float w=sin(n.y*3.+uTime*M.w)+sin(n.x*4.-uTime*M.w*.8)+sin(n.z*5.+uTime*M.w*1.2+n.y*2.);return p*(1.+M.z*.16*w)+0.;}
      if(M.y>2.5)return ry(p,uTime*M.z)+wob(p,aR)*M.x;
      if(M.y>1.5){float e=cos(p.x/8.6*3.14159);p.y+=e*(sin(p.x*(2.+M.w*.13)+uTime*(3.+sin(M.w*7.)*2.)+M.w*3.)*1.3+sin(p.x*5.3-uTime*4.+M.w*5.)*.6)*(.4+.6*sin(M.w*2.7));return p;}
      if(M.y>.5){float e=pow(cos(p.x/8.6*3.14159),1.5);float s=sin(p.x*1.15-uTime*1.7)*1.05+sin(p.x*2.6-uTime*2.5)*.42*sin(uTime*.7+p.x*.3);p.y+=e*s*(1.+M.z*1.3);p.z+=e*cos(p.x*.9-uTime+M.z*2.)*.5;return p;}
      return p+wob(p,aR)*M.x;}
    void main(){float t=stage(aR);vec3 p=mix(move(aP0,aM0),move(aP1,aM1),t);p=fly(p,t,aR);vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
      float lit=pow(max(0.,sin(uTime*(.6+aR*1.7)+aR*63.+p.z*.8-p.y*.5)),14.)*uFire,face=mix(step(4.5,aM0.y),step(4.5,aM1.y),t);float sz=mix(aP0.w,aP1.w,t);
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
    fragmentShader: `varying vec4 vC;varying vec2 q;varying float sp,ph;uniform float uTime;void main(){float w=exp(-q.y*q.y*9.),g=exp(-q.y*q.y*2.2);float s=abs(sp),x=sp<0.?1.-q.x:q.x;float h=fract(uTime*s*.42+ph)*1.7-.35;float p=s<.01?0.:exp(-pow((x-h)*4.5,2.));vec3 c=vC.rgb*(w*.42+p*(w*2.6+g*.8));float al=w*.05;gl_FragColor=vec4(c*vC.a,al*vC.a);}` }));
  wires.frustumCulled = false; wires.renderOrder = 1; world.add(wires);
  // each scene goes to the graphics card once and is swapped in, so changing chapters never stutters
  const kept = states.map((q) => ({ P: new THREE.BufferAttribute(q.p, 4), C: new THREE.BufferAttribute(q.c, 4), M: new THREE.BufferAttribute(q.m, 4), a: new THREE.InstancedBufferAttribute(q.a, 3), b: new THREE.InstancedBufferAttribute(q.b, 3), l: new THREE.InstancedBufferAttribute(q.l, 4) }));
  const loaded = [-1, -1], load = (j, i) => { if (loaded[j] === i) return; loaded[j] = i; for (const n of ['P', 'C', 'M']) pg.setAttribute('a' + n + j, kept[i][n]); for (const n of ['a', 'b', 'l']) lg.setAttribute(n + j, kept[i][n]); };
  const warmTo = new THREE.WebGLRenderTarget(1, 1), warmIn = new THREE.Scene(), warmMat = new THREE.PointsMaterial({ size: 1 }), dot1 = new THREE.BufferAttribute(new Float32Array(3), 3); let warmed = 0;
  const warm = () => { const g = new THREE.BufferGeometry(); g.setAttribute('position', dot1); for (const n in kept[warmed]) g.setAttribute('w' + n, kept[warmed][n]); g.setDrawRange(0, 1); const p = new THREE.Points(g, warmMat); p.frustumCulled = false; warmIn.clear(); warmIn.add(p); renderer.setRenderTarget(warmTo); renderer.render(warmIn, cam); renderer.setRenderTarget(null); warmed++; };

  // stardust that never leaves, for depth
  const dg = new THREE.BufferGeometry(), dv = new Float32Array(1400 * 3); for (let i = 0; i < dv.length; i += 3) { dv[i] = (Math.random() - .5) * 44; dv[i + 1] = (Math.random() - .5) * 26; dv[i + 2] = -6 - Math.random() * 22; } dg.setAttribute('position', new THREE.BufferAttribute(dv, 3));
  const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: '#BFD4FF', size: .045, transparent: true, opacity: .4, depthWrite: false })); scene.add(dust);

  const names = new THREE.Group(); world.add(names);
  stops.forEach(({ name: t, at }, i) => {
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 1024; c.height = 200; x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    let px = 150; do { x.font = `800 ${px}px "Schibsted Grotesk", Arial, sans-serif`; px -= 4; } while (x.measureText(t).width > 990); x.fillText(t, 512, 108);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 1.05), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, depthTest: false }));
    m.position.set(at[0] * .62, at[1], at[2]); m.scale.setScalar(.78); m.renderOrder = 6; names.add(m);
  });

  const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
  const comp = new EffectComposer(renderer, target), bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .4, .55, .75); comp.addPass(new RenderPass(scene, cam)); comp.addPass(bloom); comp.addPass(new OutputPass());
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1;
  let W = 1, H = 1, ratio = Math.min(devicePixelRatio || 1, 1.5), glow = true;
  const size = () => { W = innerWidth; H = innerHeight; renderer.setPixelRatio(ratio); renderer.setSize(W, H, false); comp.setPixelRatio(ratio); comp.setSize(W, H); bloom.resolution.set(W / 2, H / 2); cam.aspect = W / H; U.uPx.value = H * ratio; U.uRes.value.set(W * ratio, H * ratio); };
  size(); addEventListener('resize', size);

  // pointer: blocks lean away from it, and a click scatters them
  const ptr = new THREE.Vector2(9, 9), sm = new THREE.Vector2(0, 0), ray = new THREE.Raycaster(), inv = new THREE.Matrix4(); let near = 0, burst = 0;
  addEventListener('pointermove', (ev) => { if (ev.pointerType === 'touch') return; ptr.set(ev.clientX / innerWidth * 2 - 1, 1 - ev.clientY / innerHeight * 2); near = 1; }, { passive: true });
  document.addEventListener('pointerleave', () => { near = 0; });
  addEventListener('pointerdown', (ev) => { if (ev.target.closest('a,button') || calm.matches) return; ptr.set(ev.clientX / innerWidth * 2 - 1, 1 - ev.clientY / innerHeight * 2); burst = 1; });

  const tag = $('#tag'), tagText = $('#tag b'), ca = new THREE.Color(), cb = new THREE.Color(), tv = new THREE.Vector3(), grade = { bg: [new THREE.Color(), new THREE.Color()] };
  /* ---- scrolling: quick from one chapter's text to the next, unhurried while a scene plays ---- */
  let pos = scrollY, goal = scrollY, put = scrollY, gliding = false, overText = false;
  // 0 while text is moving, 1 while a scene is playing, 2 on the flight past the company names
  const scene01 = (p) => { for (const q of sections) if (p < q.end + vh) { if (q.el.dataset.run) return p > q.top && p < q.end ? 2 : 0; const m = vh * .12; return Math.min(clamp((p - q.top + m) / m), clamp((q.end + m - p) / m)); } return 1; };
  const pace = (p, text, play, fly) => { const k = scene01(p); return k > 1 ? fly : mix(text, play, k); };
  addEventListener('pointermove', (ev) => { overText = innerWidth > 860 && ev.clientX < innerWidth * .42; }, { passive: true });
  if (!calm.matches && location.hash !== '#still') addEventListener('wheel', (ev) => {
    if (ev.ctrlKey || ev.metaKey || Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) return; ev.preventDefault();
    if (!gliding) { pos = goal = scrollY; gliding = true; }
    const d = ev.deltaY * (ev.deltaMode === 1 ? 34 : ev.deltaMode === 2 ? vh : 1) * pace(pos, 1.9, 1.05, 1.5) * (overText ? 1.3 : 1);
    if (d * (goal - pos) < 0) goal = pos; goal = clamp(goal + d, 0, root.scrollHeight - vh); goal = clamp(goal, pos - vh * 1.1, pos + vh * 1.1);
  }, { passive: false });
  const glide = (dt) => {
    if (calm.matches) { y = scrollY; return; }
    if (gliding && Math.abs(scrollY - put) > 3) gliding = false; // keys, touch or the scroll bar took over
    if (gliding) {
      const top = vh * dt * pace(pos, 2.1, .72, 1.25) * (overText ? 1.3 : 1); pos += clamp((goal - pos) * (1 - Math.exp(-dt * 8)), -top, top);
      if (Math.abs(goal - pos) < .3) { pos = goal; gliding = false; } scrollTo(0, pos); put = scrollY; y = pos; return;
    }
    const gap = scrollY - y; if (Math.abs(gap) > vh * 1.8) y = scrollY - Math.sign(gap) * vh * .9; // a jump from the menu lands softly
    y = Math.abs(scrollY - y) < .3 ? scrollY : mix(y, scrollY, 1 - Math.exp(-dt * 9)); put = scrollY;
  };

  let time = 0, born = 0, tone = -1;
  function frame(dt) {
    const real = dt; dt = Math.min(dt, .05); if (!calm.matches) time += dt; born = Math.min(1, born + dt / 1.6);
    if (real > .3) { y = scrollY; put = pos = goal = scrollY; gliding = false; } else if (real > .0002) glide(Math.min(real, .12)); // never fall behind on a very slow machine
    paintText();
    let i = 0; while (i < keys.length - 2 && y >= keys[i + 1][0]) i++;
    const [ya, a] = keys[i], [yb, b] = keys[Math.min(i + 1, keys.length - 1)]; let t = clamp((y - ya) / Math.max(1, yb - ya)); if (a === b) t = 0; if (calm.matches) t = Math.round(t);
    const s0 = states[a], s1 = states[b], run = s1.flat && s0.flat, k = run ? t : ease(t);
    load(0, a); load(1, b);
    U.uT.value = run ? 0 : t; U.uTime.value = time; U.uSwirl.value = calm.matches ? 0 : s1.swirl;
    burst *= Math.exp(-dt * 2.6); U.uBurst.value = burst + (calm.matches ? 0 : Math.pow(1 - born, 3) * 3);
    for (const j of [0, 1]) grade.bg[j].copy(ca.set(s0.bg[j])).lerp(cb.set(s1.bg[j]), k);
    back.material.uniforms.a.value.copy(grade.bg[0]); back.material.uniforms.b.value.copy(grade.bg[1]); U.uFire.value = mix(s0.fire, s1.fire, k); dust.rotation.y = -y / vh * .012 + time * .004; dust.visible = !s1.flat;
    const flat = mix(s0.flat || 0, s1.flat || 0, k); U.uFog.value.set(mix(20, 14, flat), mix(60, 46, flat));
    const wide = W > 860, narrow = clamp((1.25 - W / H) / .8), pull = 1.09 + narrow * 1.02 * (1 - flat);
    const cz = mix(s0.cam[2], s1.cam[2], k) * pull, look = mix(s0.look || 0, s1.look || 0, k);
    cam.position.set(mix(s0.cam[0], s1.cam[0], k), mix(s0.cam[1], s1.cam[1], k), cz);
    if (flat > .5) cam.lookAt(0, 0, cz - 10); else cam.lookAt(0, mix(look, 0, flat), mix(0, cz - 10, flat));
    const off = 1 - flat; cam.setViewOffset(W, H, wide ? -W * .215 * off : 0, wide ? 0 : H * .2 * off, W, H); back.material.uniforms.c.value.set(wide ? .5 + .215 * off : .5, wide ? .5 : .5 + .215 * off);
    cam.updateProjectionMatrix();
    sm.x = mix(sm.x, near ? ptr.x : 0, 1 - Math.exp(-dt * 3)); sm.y = mix(sm.y, near ? ptr.y : 0, 1 - Math.exp(-dt * 3));
    world.rotation.set(mix(s0.spin[0], s1.spin[0], k) - sm.y * .1 * off, mix(s0.spin[1], s1.spin[1], k) + (sm.x * .22 + Math.sin(time * .25) * .06) * off, 0); world.updateMatrixWorld(true); cam.updateMatrixWorld(true);
    ray.setFromCamera(ptr, cam); inv.copy(world.matrixWorld).invert(); U.uRo.value.copy(ray.ray.origin).applyMatrix4(inv); U.uRd.value.copy(ray.ray.direction).transformDirection(inv);
    U.uPush.value = mix(U.uPush.value, near && !calm.matches ? .85 : 0, 1 - Math.exp(-dt * 5));
    names.visible = flat > .02; world.scale.set(wide ? 1 : mix(1, .56, flat), wide ? 1 : mix(1, .56, flat), 1); names.children.forEach((m) => { m.material.opacity = clamp((flat - .6) * 3) * clamp((cz - m.position.z - 2.8) / 2.4) * clamp((17 - (cz - m.position.z)) / 6); });
    const l = mix(s0.light || 0, s1.light || 0, k) > .5 ? 1 : 0; if (l !== tone) { tone = l; root.dataset.tone = l ? 'light' : 'dark'; }
    // the label that points at the thing that's wrong, then right
    const on = t < .5 ? s0 : s1, w = t < .5 ? clamp(1 - t * 7) : clamp((t - .86) * 7), tg = on.tag;
    if (tg && w > .01) { tv.set(...tg[1]).applyMatrix4(world.matrixWorld).project(cam); const X = clamp((tv.x + 1) / 2 * W, 120, W - 130), Y = clamp((1 - tv.y) / 2 * H, wide ? 142 : 160, H - 60); if (tagText.textContent !== tg[0]) tagText.textContent = tg[0]; tag.dataset.bad = tg[2]; tag.style.transform = `translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`; tag.style.opacity = w; } else tag.style.opacity = 0;
    bloom.strength = mix(s0.fire ? .4 : .1, s1.fire ? .4 : .1, k);
    bloom.enabled = glow; comp.render();
  }
  window.__at = (py, secs = 3) => { scrollTo(0, py); y = py; born = 1; time = secs; frame(.0001); };
  root.dataset.ready = '';
  if (location.hash === '#still') return;
  // keep it smooth on weaker machines: a little less sharpness at a time, then the glow. If none of it helps, put it all back.
  const full = ratio, steps = [1.2, 1, .8].filter((v) => v < full - .05).map((v) => () => { ratio = v; }); steps.splice(2, 0, () => { glow = false; });
  let last = performance.now(), slow = .016, seen = 0, step = 0, first = 0, settled = false, tick = 0;
  const loop = (now) => {
    const dt = (now - last) / 1000; last = now; if (!document.hidden) frame(dt);
    if (warmed < kept.length && ++tick % 2) warm();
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
