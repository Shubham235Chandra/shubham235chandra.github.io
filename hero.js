// The opening: Shubham's face, and then his mind opening up behind him.
// Uses the neurons of the living brain and of the portrait, so both are drawn by the same light.
export const EXTRA = 16000;
export function hero({ col, blend, mul, hash }, brain, face, N, open) {
  const M = N + EXTRA, E = brain.l.length / 4, s = { p: new Float32Array(M * 4), c: new Float32Array(M * 4), m: new Float32Array(M * 4), a: new Float32Array(E * 3), b: new Float32Array(E * 3), l: new Float32Array(E * 4) };
  const WHITE = [1, 1, 1], WARM = col('#FFB16B'), HOT = col('#FF5F6D'), COOL = col('#5CE1FF'), a = -1.36, ca = Math.cos(a), sa = Math.sin(a), k = open ? 1.1 : .16, O = open ? [.12, 1.1, -2.3] : [-.1, 1.05, -1.4], F = .86;
  // where the head is, so that the brain glows around him and never across his face
  const taken = new Set(), key = (x, y) => Math.round(x * 9) * 1000 + Math.round(y * 9); for (let i = 0; i < N; i++) if (face.m[i * 4 + 1] > 4.5 && face.p[i * 4 + 3]) taken.add(key(face.p[i * 4] * F, face.p[i * 4 + 1] * F - .86));
  const seen = (o) => taken.has(key(o[0] * .83 - .16, o[1] * .83)) ? 0 : 1;
  // the brain, seen from the side: folded away inside the head, or wide open behind it
  const at = (x, y, z) => { const X = ca * x + sa * z, Z = ca * z - sa * x; return [O[0] + X * k, O[1] + (y + .1) * k, O[2] + Z * k * .45]; };
  const tint = (x) => { const t = Math.min(1, Math.max(0, x / 6.4 + .5)); return t < .5 ? blend(COOL, WHITE, t * 1.3) : blend(HOT, WARM, (1 - t) * 1.6); };
  let n = 0; const many = M - 24885 - 400;
  for (let j = 0; j < many; j++) { const i = Math.floor(j / many * N), q = brain.p.subarray(i * 4, i * 4 + 4), c = brain.c.subarray(i * 4, i * 4 + 4), o = at(q[0], q[1], q[2]), l = Math.min(1, (c[0] + c[1] + c[2]) * .62); s.p.set([...o, open && seen(o) ? q[3] * 1.15 : open ? 0 : .002], n * 4); s.c.set([...mul(tint((ca * q[0] + sa * q[2]) * 1.2), open ? (.2 + l * .8) * seen(o) : 0), 1], n * 4); s.m.set([open ? .035 : .01, 0, 0, 0], n * 4); n++; }
  for (let i = 0; i < E; i++) { const A = brain.a.subarray(i * 3, i * 3 + 3), B = brain.b.subarray(i * 3, i * 3 + 3), o = at(...A); s.a.set(o, i * 3); const e = at(...B); s.b.set(e, i * 3); s.l.set([...mul(tint((ca * A[0] + sa * A[2]) * 1.2), open ? .62 * seen(o) * seen(e) : 0), brain.l[i * 4 + 3]], i * 4); }
  // the face, lit from both sides by that brain
  for (let i = 0; i < N && n < M; i++) { if (face.m[i * 4 + 1] < 4.5 || !face.p[i * 4 + 3]) continue; const [x, y, z, w] = face.p.subarray(i * 4, i * 4 + 4), c = face.c.subarray(i * 4, i * 4 + 3), rim = Math.min(1, Math.abs(x) / 3.6) ** 1.6 * (open ? .3 : .12), side = x < 0 ? COOL : HOT, l = c[0] * .3 + c[1] * .6 + c[2] * .1;
    s.p.set([x * F, y * F - .86, z * F + .4, w * F * 1.1], n * 4); s.c.set([0, 1, 2].map((q) => c[q] * (open ? .92 : 1.06) + side[q] * rim * (.12 + l * .9)).concat(1), n * 4); s.m.set([.004, 5, 0, 0], n * 4); n++; }
  for (; n < M; n++) { const j = n % 5000; for (let q = 0; q < 3; q++) s.p[n * 4 + q] = s.p[j * 4 + q]; }
  return s;
}
// every other scene gets the same number of lights; the spare ones stay dark
export const pad = (s, N) => { const M = N + EXTRA; if (s.p.length === M * 4) return s; const g = (v) => { const o = new Float32Array(M * 4); o.set(v); for (let i = N; i < M; i++) for (let q = 0; q < 4; q++) o[i * 4 + q] = v[(i * 7 % N) * 4 + q]; return o; }; const p = g(s.p); for (let i = N; i < M; i++) p[i * 4 + 3] = 0; return { ...s, used: N, p, c: g(s.c), m: g(s.m) }; };
