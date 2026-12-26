// The way out of the tunnel of names: backwards at the speed of light, out through his pupil,
// and then away from the iris until it is an eye, and the eye is his.
export const IRIS = { u: .475, v: .3017, r: .1, tunnel: 19, mouth: 10, out: 45 }; // measured in the photograph; sizes in the scene and in the tunnel
export function eye(THREE, COMMON, U, blend, img, deep, W, X0, Y0) {
  const { u: eu, v: ev, r: ir } = IRIS, ez = deep(eu, ev), P = [], C = [], K = [], rnd = (() => { let s = 5; return () => (s = s * 16807 % 2147483647) / 2147483647; })();
  const lin = (v) => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }, hex = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; }, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const dot = (x, y, z, w, c, kind, r = rnd()) => { P.push(x, y, z); C.push(c[0], c[1], c[2], kind); K.push(w, r); };
  // the skin, lashes and white of the eye: his own photograph as fine dust
  const bx = .372, by = .24, bw = .2, bh = .13, nx = 290, ny = 189, cv = document.createElement('canvas'); cv.width = nx; cv.height = ny; const g = cv.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(img, bx * img.width, by * img.height, bw * img.width, bh * img.height, 0, 0, nx, ny); const px = g.getImageData(0, 0, nx, ny).data, pit = bw * W / nx;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const u = bx + (i + .5) / nx * bw, v = by + (j + .5) / ny * bh, x = (u - eu) * W, y = (ev - v) * W, e = Math.min(i / 80, (nx - i) / 80, j / 50, (ny - j) / 50); if (rnd() > e) continue;
    const q = (j * nx + i) * 4; dot(x + (rnd() - .5) * pit * .5, y + (rnd() - .5) * pit * .5, deep(u, v) - ez, pit, [lin(px[q]), lin(px[q + 1]), lin(px[q + 2])], Math.hypot(x, y) < ir * 1.03 ? 1 : 0);
  }
  // the iris: threads of light in his own dark brown, brighter towards the pupil
  const DARK = hex('#1C0C05'), BROWN = hex('#7A3E18'), AMBER = hex('#E39A4C'), GOLD = hex('#FFD08A'), ICE = hex('#8FC3FF'), CORAL = hex('#FF7A55');
  for (let f = 0; f < 760; f++) {
    const a = rnd() * Math.PI * 2, bend = (rnd() - .5) * .16, r0 = .36 + rnd() * rnd() * .3, r1 = .7 + rnd() * .3, tone = rnd(), odd = rnd(), n = 34;
    for (let k = 0; k < n; k++) { const t = k / (n - 1), q = r0 + (r1 - r0) * t, w = a + bend * Math.sin(t * 3.1) + Math.sin(t * 17 + f) * .006, c0 = q < .56 ? mix(AMBER, BROWN, (q - .36) / .2) : mix(BROWN, DARK, (q - .56) / .44); let c = mix(c0, tone > .72 ? GOLD : DARK, tone > .72 ? .35 : (1 - tone) * .35); if (odd < .05) c = mix(c, ICE, .6); else if (odd > .95) c = mix(c, CORAL, .6); dot(Math.cos(w) * q * ir, Math.sin(w) * q * ir, 0, ir * (.0075 + rnd() * .008), c, 2 + q * .9); }
  }
  for (let i = 0; i < 5200; i++) { const a = rnd() * Math.PI * 2, q = 1.02 - rnd() * rnd() * .2; dot(Math.cos(a) * q * ir, Math.sin(a) * q * ir, 0, ir * .03, mix(DARK, [0, 0, 0], .5), 2.9); }
  for (let i = 0; i < 1500; i++) { const a = rnd() * Math.PI * 2, q = .35 + rnd() * .05; dot(Math.cos(a) * q * ir, Math.sin(a) * q * ir, 0, ir * .012, mix(rnd() < .5 ? ICE : CORAL, [1, 1, 1], rnd() * .6), 2 + q * .9); }
  // what is left of the tunnel, still shining inside
  for (let i = 0; i < 900; i++) { const a = rnd() * Math.PI * 2, q = Math.sqrt(rnd()) * .3; dot(Math.cos(a) * q * ir, Math.sin(a) * q * ir, 0, ir * (.006 + rnd() * .012), mix(rnd() < .7 ? ICE : rnd() < .5 ? CORAL : GOLD, [1, 1, 1], rnd() * .5), 4); }
  for (let i = 0; i < 150; i++) { const a = rnd() * Math.PI * 2, q = rnd(), b = i < 100; dot(ir * ((b ? .22 : -.1) + Math.cos(a) * q * (b ? .13 : .07)), ir * ((b ? .33 : .27) + Math.sin(a) * q * (b ? .09 : .05)), 0, ir * (b ? .11 : .07), [.5, .54, .6], 5); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('aC', new THREE.Float32BufferAttribute(C, 4)); geo.setAttribute('aK', new THREE.Float32BufferAttribute(K, 2));
  const u = { ...U, far: { value: 0 }, show: { value: 0 }, big: { value: 1 }, pupil: { value: .36 } };
  const m = new THREE.Points(geo, new THREE.ShaderMaterial({ ...blend, uniforms: u, vertexShader: COMMON + `
    attribute vec4 aC;attribute vec2 aK;uniform float far,show,big,pupil,uPx;varying vec4 c;varying float hard;
    void main(){vec3 p=position;float k=aC.a,a=1.,w=aK.x,glow=0.;p.z*=far;
      if(k<.5){w*=mix(1.25,1.95,far);}
      else if(k<1.5){a=far;w*=1.95;}
      else if(k<3.5){float q=(k-2.)/.9,n=pupil+(q-.36)/.64*(1.-pupil);p.xy*=n/q;a=1.-far;glow=.55+.9*pow(max(0.,sin(q*16.-uTime*3.+aK.y*4.)),6.);}
      else if(k<4.5){p.xy*=pupil/.36;a=(1.-far)*(.35+.65*pow(max(0.,sin(uTime*(1.+aK.y*2.)+aK.y*60.)),3.));glow=1.;}
      else a=(1.-far)*.1;
      vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(w*big*uPx*1.6356/-mv.z,1.2,uPx*.1);c=vec4(aC.rgb*(1.+glow*(1.-far)),a*show);hard=k<1.5?.72:k>4.5?0.:.45;if(a*show<.004)gl_Position=vec4(9.);}`,
    fragmentShader: `varying vec4 c;varying float hard;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float a=c.a*smoothstep(1.,hard,d);gl_FragColor=vec4(c.rgb*a,a);}` }));
  m.frustumCulled = false; m.renderOrder = 4; m.visible = false; m.userData.at = [(eu - .5) * W + X0, (.5 - ev) * W + Y0, ez]; return m;
}
// stars at light speed: each one a ray as long as the ship is fast
export function rays(THREE, U, blend) {
  const N = 900, g = new THREE.InstancedBufferGeometry(), S = new Float32Array(N * 4); g.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = N;
  let s = 11; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < N; i++) S.set([rnd() * 6.2832, 1.5 + Math.sqrt(rnd()) * 9, rnd(), rnd()], i * 4); g.setAttribute('aS', new THREE.InstancedBufferAttribute(S, 4));
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...blend, side: THREE.DoubleSide, uniforms: { ...U, cz: { value: 0 }, len: { value: 0 }, ray: { value: 0 } }, vertexShader: `
    attribute vec4 aS;uniform float cz,len;uniform vec2 uRes;varying vec3 c;varying vec2 q;varying float n;
    void main(){float z=cz-2.-mod(aS.z*90.+cz,90.);vec2 r=vec2(cos(aS.x),sin(aS.x))*aS.y;vec4 a=projectionMatrix*modelViewMatrix*vec4(r,min(z+len*.35,cz-1.2),1.),b=projectionMatrix*modelViewMatrix*vec4(r,z-len,1.);
      vec2 d=(b.xy/b.w-a.xy/a.w)*uRes;d=normalize(d+.0001);vec4 p=mix(a,b,position.x);p.xy+=vec2(-d.y,d.x)*position.y*(.9+1.7*fract(aS.w*7.3))/uRes*2.*p.w;gl_Position=p;q=position.xy;n=smoothstep(92.,50.,cz-z);
      c=aS.w<.55?vec3(.62,.78,1.):aS.w<.8?vec3(1.):aS.w<.92?vec3(1.,.5,.32):vec3(1.,.8,.42);}`,
    fragmentShader: `varying vec3 c;varying vec2 q;varying float n;uniform float ray;void main(){float a=exp(-q.y*q.y*5.)*smoothstep(1.,.15,q.x)*smoothstep(0.,.06,q.x)*n*ray;gl_FragColor=vec4(c*a*1.15,a*.08);}` }));
  m.frustumCulled = false; m.renderOrder = 1; m.visible = false; return m;
}
