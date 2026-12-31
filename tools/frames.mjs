// node tools/frames.mjs out.png columns id [scenes or -] ["cues", n5 or .5,.9] : sheets of real frames.
// "cues" (the default) takes one just after each cue lands and one at the end of each line, n5 takes 5 spread over a
// scene, and .5,.9 are places within a scene. Example: node tools/frames.mjs out.png 3 4.1 2,3
import fs from "node:fs";
import { load, createCanvas } from "../scripts/lib/load.mjs";
const [, , out, cols, id, sc = "-", mode = "cues"] = process.argv;
const X = load(id),
  K = X.K,
  c = +cols,
  w = c > 2 ? 620 : c > 1 ? 960 : 1600,
  h = (w * 9) / 16,
  fr = [];
for (const s of K.sc) {
  if (sc !== "-" && !sc.split(",").includes(String(s.i + 1))) continue;
  let ts = [];
  if (mode === "cues") {
    for (let g = s.g0; g <= s.g1; g++) ts.push((g + 1 < X.T.length ? X.T[g + 1] : X.D) - 0.5);
    const all = [...ts, ...Object.values(s.cu)].sort((a, b) => a - b);
    ts = [];
    const cs = Object.values(s.cu).sort((a, b) => a - b);
    for (const q of cs) {
      const n = all.find((z) => z > q + 0.05);
      ts.push(Math.min(q + 1.1, (n || s.t1) - 0.05));
    }
    ts.push(s.t1 - 0.5);
    if (!cs.length || cs[0] - s.t0 > 1.5) ts.push(Math.min(s.t0 + 1.4, s.t1));
  } else if (mode[0] === "n") {
    const n = +mode.slice(1);
    for (let i = 0; i < n; i++) ts.push(lerp(s.t0 + 0.5, s.t1 - 0.5, i / (n - 1)));
  } else
    ts = mode
      .split(",")
      .map(Number)
      .map((f) => s.t0 + (s.t1 - s.t0) * f);
  for (const t of [...new Set(ts.map((t) => +t.toFixed(2)))].sort((a, b) => a - b)) fr.push([t, s.i + 1]);
}
function lerp(a, b, p) {
  return a + (b - a) * p;
}
const per = c * (c > 2 ? 6 : c > 1 ? 4 : 1);
for (let k = 0; k * per < fr.length; k++) {
  const g = fr.slice(k * per, k * per + per),
    cv = createCanvas(w * c + 6 * (c - 1), (h + 6) * Math.ceil(g.length / c)),
    x = cv.getContext("2d");
  x.fillStyle = "#000";
  x.fillRect(0, 0, cv.width, cv.height);
  g.forEach(([t, s], i) => {
    const a = createCanvas(w, h),
      y = a.getContext("2d");
    Studio.draw(y, w, h, K, t);
    y.fillStyle = "#000";
    y.fillRect(0, 0, 74, 18);
    y.fillStyle = "#fff";
    y.font = "13px NU";
    y.textAlign = "left";
    y.fillText(s + " · " + t.toFixed(1), 4, 13);
    x.drawImage(a, (i % c) * (w + 6), Math.floor(i / c) * (h + 6));
  });
  fs.writeFileSync(out.replace(".png", k + ".png"), cv.toBuffer("image/png"));
}
console.log(fr.length, "frames, length", X.D.toFixed(0) + "s");
