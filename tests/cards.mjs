// node tests/cards.mjs 4.1 : checks how things sit on the white cards. Reports words, pictures or Dot too close to a card's edge or crossing it,
// cards that stay empty while the voice is talking, and cards whose content sits far too high or too low.
import { load, createCanvas } from "../scripts/lib/load.mjs";
const X = Studio,
  id = process.argv[2],
  { K } = load(id),
  S = K.S,
  rec = X.recorder(createCanvas(8, 8).getContext("2d"), 1);
const EDGE = 18,
  F = [],
  add = (t, s, min) => {
    const l = F.find((f) => f.s === s && t - f.b < 0.35);
    l ? (l.b = t) : F.push({ a: t, b: t, s, min });
  };
let cards = [],
  n = 0;
const card = S.card,
  poly = S.poly;
let lines = [];
S.poly = (p, o = {}) => {
  if ((o.q ?? 1) > 0.5 && rec.globalAlpha * (o.alpha ?? 1) > 0.4) {
    const m = rec.getTransform(),
      x = p.map((v) => m.a * v[0] + m.e),
      y = p.map((v) => m.d * v[1] + m.f);
    lines.push([Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y), "a line"]);
  }
  return poly(p, o);
};
const rr = S.rr;
S.rr = (x, y, w, h, r) => {
  if (w < 700 && w > 24 && h < 300 && rec.globalAlpha > 0.15) {
    const m = rec.getTransform();
    lines.push([m.a * x + m.e, m.d * y + m.f, m.a * (x + w) + m.e, m.d * (y + h) + m.f, "a shape"]);
  }
  return rr(x, y, w, h, r);
};
S.card = (x, y, w, h, o = {}) => {
  const m = rec.getTransform();
  if ((o.q ?? 1) >= 1 && !o.rot && w > 300 && h > 250 && rec.globalAlpha > 0.9)
    cards.push([m.a * x + m.e, m.d * y + m.f, m.a * (x + w) + m.e, m.d * (y + h) + m.f]);
  return card(x, y, w, h, o);
};
for (const s of K.sc)
  for (let t = Math.max(0, s.in1); t < (K.sc[s.i + 1]?.in0 ?? K.D); t += 0.1) {
    n++;
    cards = [];
    lines = [];
    S.dbg = { shapes: [], links: [] };
    const l = X.look(K, s, t, rec),
      d = X.place(s, l),
      B = [];
    for (const o of l.o)
      if (o.a > 0.6 || (o.a > 0.15 && lines.push([o.x0, o.y0, o.x1, o.y1]), 0))
        B.push([o.x0, o.y0, o.x1, o.y1, o.box ? o.s.replace("label ", "") : o.s, o.box]);
    for (const g of S.dbg.shapes)
      if (g.al > 0.6) {
        const [a, e, x, y] = g.m,
          w = (g.r ?? g.w / 2) * a,
          h = (g.r ?? g.h / 2) * e;
        if (w > 1500 * 0.5) continue;
        B.push([x + g.x * a - w, y + g.y * e - h, x + g.x * a + w, y + g.y * e + h, "a picture"]);
      }
    S.dbg = null;
    if (d) B.push([d.x - 78 * d.k, d.y - 62 * d.k, d.x + 78 * d.k, d.y + 104 * d.k, "Dot"]);
    for (const c of cards) {
      const I = B.filter((b) => {
          const x = (b[0] + b[2]) / 2,
            y = (b[1] + b[3]) / 2;
          return x > c[0] && x < c[2] && y > c[1] && y < c[3];
        }),
        q = `scene ${s.i + 1} `;
      for (const b of B) {
        const e = [b[0] - c[0], b[1] - c[1], c[2] - b[2], c[3] - b[3]],
          inn = I.includes(b),
          near = Math.min(...e);
        // a label that sits right on the top edge is meant to be there
        if (Math.abs((b[1] + b[3]) / 2 - c[1]) < 14) continue;
        if (inn && near < EDGE)
          add(
            t,
            q +
              `"${b[4]}" ${near < 0 ? "crosses" : "is too close to"} the ${["left", "top", "right", "bottom"][e.indexOf(near)]} edge of a card`,
            0.45,
          );
        else if (!inn && b[2] > c[0] + 6 && b[0] < c[2] - 6 && b[3] > c[1] + 6 && b[1] < c[3] - 6)
          add(t, q + `"${b[4]}" reaches into a card from outside`, 0.8);
      }
      const L = lines.filter((b) => b[0] > c[0] && b[2] < c[2] && b[1] > c[1] && b[3] < c[3]),
        J = [...I.filter((b) => b[4] !== "Dot"), ...L];
      // a chart may start with nothing but its base line
      if (L.some((b) => b[2] - b[0] > 300 && b[3] - b[1] < 4 && b[1] > c[1] + 0.6 * (c[3] - c[1]))) continue;
      if (!J.length) {
        add(t, q + "a card is empty", 1.2);
        continue;
      }
      const top = Math.min(...J.map((b) => b[1])) - c[1],
        bot = c[3] - Math.max(...J.map((b) => b[3])),
        H = c[3] - c[1];
      if (Math.abs(top - bot) > H * 0.32) add(t, q + `content sits too ${top < bot ? "high" : "low"} on a card`, 1.6);
    }
  }
const G = F.filter((f) => f.b - f.a > f.min);
console.log(id, n, "moments,", G.length, "findings");
for (const f of G) console.log("  ", f.a.toFixed(1) + "-" + f.b.toFixed(1), f.s);
