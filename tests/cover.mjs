// node tests/cover.mjs 4.1 : walks through a lesson and reports any moment when Dot, or anything else, covers words
import { load, createCanvas } from "../scripts/lib/load.mjs";
const X = Studio,
  id = process.argv[2],
  { K } = load(id),
  rec = X.recorder(createCanvas(8, 8).getContext("2d"), 1);
const F = [],
  add = (t, s) => {
    const l = F.find((f) => f.s === s && t - f.b < 0.5);
    l ? (l.b = t) : F.push({ a: t, b: t, s });
  };
let n = 0;
const over = (o, b) =>
    (Math.max(0, Math.min(o.x1, b[2]) - Math.max(o.x0, b[0])) *
      Math.max(0, Math.min(o.y1, b[3]) - Math.max(o.y0, b[1]))) /
    ((o.x1 - o.x0) * (o.y1 - o.y0)),
  cut = (a, b, o) => {
    for (let i = 0; i <= 20; i++) {
      const x = a[0] + ((b[0] - a[0]) * i) / 20,
        y = a[1] + ((b[1] - a[1]) * i) / 20;
      if (x > o.x0 + 4 && x < o.x1 - 4 && y > o.y0 + 5 && y < o.y1 - 5) return 1;
    }
  };
for (const s of K.sc)
  for (let t = Math.max(0, s.in1); t < (K.sc[s.i + 1]?.in0 ?? K.D); t += 0.1) {
    n++;
    const l = X.look(K, s, t, rec),
      d = X.place(s, l),
      T = l.o.filter((o) => o.a > 0.25 && o.s !== "symbol 0");
    if (d) {
      const D = X.outline(d);
      for (const o of T) if (X.hits(D, o, 0)) add(t, `scene ${s.i + 1} Dot over "${o.s}"`);
    }
    for (const o of T) {
      if (o.box || T.some((q) => q !== o && q.s === o.s)) continue;
      for (let i = o.o; i < rec.log.length; i++) {
        const g = rec.log[i];
        if (!g) continue;
        if (g.box) {
          const v = over(o, g.box);
          if (v > 0.08) add(t, `scene ${s.i + 1} "${o.s}" covered by a shape`);
        } else
          for (let j = 1; j < g.line.length; j++)
            if (!g.line[j][1] && cut(g.line[j - 1][0], g.line[j][0], o)) {
              add(t, `scene ${s.i + 1} line across "${o.s}"`);
              break;
            }
      }
    }
    for (let i = 0; i < T.length; i++)
      for (let j = i + 1; j < T.length; j++)
        if (
          !T[i].box &&
          !T[j].box &&
          !(/^symbol/.test(T[i].s) && /^symbol/.test(T[j].s)) &&
          T[i].s !== T[j].s &&
          T[i].a > 0.6 &&
          T[j].a > 0.6 &&
          over(T[i], [T[j].x0 + 3, T[j].y0 + 5, T[j].x1 - 3, T[j].y1 - 5]) > 0.05
        )
          add(t, `scene ${s.i + 1} words touch: "${T[i].s}" and "${T[j].s}"`);
  }
for (const b of K.sc.slice(1)) {
  const a = K.sc[b.i - 1];
  let h = 0,
    m = 0;
  for (let q = 1; q < 20; q++) {
    n++;
    const e = X.io(q / 20),
      t = b.in0 + ((b.in1 - b.in0) * q) / 20,
      A = X.look(K, a, t, rec),
      B = X.look(K, b, t, rec),
      u = X.place(a, A),
      v = X.place(b, B);
    if (!u || !v) continue;
    const g = X.bow(e, b.arc),
      L = (x, y) => x + (y - x) * e,
      D = X.outline({ ...v, x: L(u.x, v.x) + g.x, y: L(u.y, v.y) + g.y, k: L(u.k, v.k) * g.k });
    m++;
    if (X.onSheets(A, B, e).some((o) => o.a > 0.3 && X.hits(D, o, 0))) h++;
  }
  if (h) console.log(`  change ${b.i}>${b.i + 1}: Dot passes words in ${h} of ${m} looks, bow ${b.arc}`);
}
// a cross-fade or something passing by for a moment is fine; Dot on words never is
const G = F.filter((f) => f.b - f.a > 0.45 || / Dot /.test(f.s));
console.log(id, n, "moments,", G.length, "findings");
for (const f of G) console.log("  ", f.a.toFixed(1) + "-" + f.b.toFixed(1), f.s);
