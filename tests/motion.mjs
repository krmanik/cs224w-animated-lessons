// node tests/motion.mjs 4.1 [from to] : steps through a lesson at 30 pictures a second. Finds pops (one frame that changes far more than its neighbours),
// things still moving when a scene ends, lines that miss their block, and jumps of Dot. Also checks that seeking gives the same picture.
// from and to are fractions of the lesson, so "0 .33" is its first third. It is slow: run three at a time at most.
import { load, createCanvas } from "../scripts/lib/load.mjs";
const [, , id, a0 = "0", b0 = "1"] = process.argv;
const X = load(id),
  K = X.K,
  w = 320,
  h = 180,
  FPS = 30,
  N = Math.floor(X.D * FPS),
  n0 = Math.floor(N * a0),
  n1 = Math.floor(N * b0);
const cv = createCanvas(w, h),
  c = cv.getContext("2d", { willReadFrequently: true });
const grab = (t, k = 0) => {
  c.fillStyle = k ? "#00ff00" : "#ff00ff";
  c.fillRect(0, 0, w, h);
  Studio.draw(c, w, h, K, t);
  return c.getImageData(0, 0, w, h).data;
};
let prev = null,
  D = [],
  dots = [],
  bad = [],
  seen = {},
  links = 0;
const hash = (d) => {
    let q = 0;
    for (let i = 0; i < d.length; i += 37) q = (q * 31 + d[i]) | 0;
    return q;
  },
  H = {};
const near = (p, o) => {
  if (o.r !== undefined) return Math.abs(Math.hypot(p[0] - o.x, p[1] - o.y) - o.r);
  const dx = Math.abs(p[0] - o.x) - o.w / 2,
    dy = Math.abs(p[1] - o.y) - o.h / 2;
  return dx < 0 && dy < 0 ? Math.min(-dx, -dy) : Math.hypot(Math.max(dx, 0), Math.max(dy, 0));
};
for (let i = n0; i <= n1; i++) {
  const t = i / FPS;
  K.S.dbg = { shapes: [], links: [], dot: null };
  const d = Buffer.from(grab(t)),
    g = K.S.dbg;
  if (i % 97 === 0) H[i] = hash(d);
  // lines: both ends must sit on a drawn shape (in screen units of the 1600 wide picture)
  if (i % 6 === 0 && g) {
    const u = 1600 / w,
      sc = (p, m) => [(p[0] * m[0] + m[2]) * u, (p[1] * m[1] + m[3]) * u],
      sh = g.shapes.map((o) => {
        const q = sc([o.x, o.y], o.m),
          k = o.m[0] * u;
        return { x: q[0], y: q[1], r: o.r !== undefined ? o.r * k : undefined, w: (o.w || 0) * k, h: (o.h || 0) * k };
      });
    for (const l of g.links) {
      links++;
      const k = l.m[0] * u;
      l.p.forEach((p, e) => {
        const T = l.to[e];
        if (T.r === 1) return;
        const q = sc(p, l.m);
        const own = near(p, T) * k;
        let best = 1e9;
        for (const o of sh) best = Math.min(best, near(q, o));
        const box = T.w !== undefined;
        if (own > 2.5 || (!box && best > 4)) {
          const key = "line " + q.map((v) => Math.round(v / 20));
          if (!seen[key]) {
            seen[key] = 1;
            bad.push(`${t.toFixed(2)}s line end misses by ${Math.min(own > 2.5 ? own : 1e9, best).toFixed(1)}`);
          }
        }
      });
    }
  }
  if (g?.dot) dots.push([t, g.dot.x, g.dot.y, g.dot.k]);
  if (prev) {
    let m = 0;
    for (let j = 0; j < d.length; j += 4) {
      const q = Math.abs(d[j] - prev[j]) + Math.abs(d[j + 1] - prev[j + 1]) + Math.abs(d[j + 2] - prev[j + 2]);
      if (q > 70) m++;
    }
    D.push([t, m]);
  } else D.push([t, 0]);
  prev = d;
}
for (let i = 3; i < D.length - 3; i++) {
  const m = D[i][1],
    nb = Math.max(D[i - 2][1], D[i - 1][1], D[i + 1][1], D[i + 2][1]);
  if (m > 60 && m > 2.6 * nb + 40) bad.push(`${D[i][0].toFixed(2)}s pop: ${m} px changed, neighbours ${nb}`);
}
for (let i = 1; i < dots.length - 1; i++) {
  const [a, b, q] = [dots[i - 1], dots[i], dots[i + 1]];
  if (q[0] - a[0] > 0.1) continue;
  const v1 = [b[1] - a[1], b[2] - a[2]],
    v2 = [q[1] - b[1], q[2] - b[2]];
  if (Math.hypot(v2[0] - v1[0], v2[1] - v1[1]) > 16)
    bad.push(`${b[0].toFixed(2)}s Dot jerks by ${Math.hypot(v2[0] - v1[0], v2[1] - v1[1]).toFixed(0)}`);
}
for (const s of K.sc.slice(1)) {
  const e = D.filter(([t]) => t > s.in0 - 0.3 && t < s.in0 - 0.02).map((x) => x[1]);
  if (e.length && e.reduce((a, b) => a + b, 0) / e.length > 110)
    bad.push(
      `scene ${s.i} still moving when it ends (${Math.round(e.reduce((a, b) => a + b, 0) / e.length)} px a frame)`,
    );
}
K.S.dbg = null;
const TI = [];
for (const s of K.sc.slice(1))
  for (let k = 0; k < 12; k++) {
    const t = s.in0 + ((s.in1 - s.in0) * k) / 11;
    if (t * FPS < n0 || t * FPS > n1) continue;
    if (hash(Buffer.from(grab(t))) !== hash(Buffer.from(grab(t, 1))))
      bad.push(t.toFixed(2) + "s part of the picture is not painted");
  }
for (const i of Object.keys(H).sort(() => Math.random() - 0.5))
  if (hash(Buffer.from(grab(i / FPS, 1))) !== H[i]) bad.push(`${(i / FPS).toFixed(2)}s seeking gives another picture`);
console.log(id, a0 + "-" + b0, D.length, "pictures,", links, "lines checked,", bad.length, "problems");
for (const b of bad.slice(0, 60)) console.log("  ", b);
