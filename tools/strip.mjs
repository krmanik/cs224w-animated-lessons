// node tools/strip.mjs out.png 4.1 12.5[,20] [count] [step] : consecutive frames in a row, to look at one moment closely
import fs from "node:fs";
import { load, createCanvas } from "../scripts/lib/load.mjs";
const [, , out, id, ts, n = "6", st = "0.0333"] = process.argv;
const X = load(id),
  w = 380,
  h = 214,
  T = ts.split(",").map(Number),
  cv = createCanvas(w * n, (h + 4) * T.length),
  x = cv.getContext("2d");
T.forEach((t0, r) => {
  for (let i = 0; i < +n; i++) {
    const t = t0 + (i - (+n >> 1)) * st,
      a = createCanvas(w, h),
      y = a.getContext("2d");
    Studio.draw(y, w, h, X.K, t);
    y.fillStyle = "#000";
    y.fillRect(0, 0, 50, 14);
    y.fillStyle = "#fff";
    y.font = "11px NU";
    y.textAlign = "left";
    y.fillText(t.toFixed(2), 3, 11);
    x.drawImage(a, i * w, r * (h + 4));
  }
});
fs.writeFileSync(out, cv.toBuffer("image/png"));
