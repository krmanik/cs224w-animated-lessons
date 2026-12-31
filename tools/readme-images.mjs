// node tools/readme-images.mjs : draws the pictures the README shows, from the lessons as they are now.
// The moving picture also needs ffmpeg on your PATH.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createCanvas, load } from "../scripts/lib/load.mjs";
import { ROOT } from "../scripts/lib/paths.mjs";

const OUT = path.join(ROOT, "docs/images");
fs.mkdirSync(OUT, { recursive: true });

/** [lesson, scene, how far into the scene from 0 to 1] */
const GRID = [
  ["4.1", 8, 0.87],
  ["6.3", 5, 0.93],
  ["7.2", 7, 0.93],
  ["11.3", 4, 0.93],
  ["14.4", 6, 0.93],
  ["13.3", 7, 0.93],
];
const DEMO = { id: "4.1", from: 187, to: 202, fps: 12, width: 720 };

const lessons = {};
function picture(id, t, width) {
  const { K } = (lessons[id] ||= load(id));
  const canvas = createCanvas(width, (width * 9) / 16);
  Studio.draw(canvas.getContext("2d"), canvas.width, canvas.height, K, t);
  return canvas;
}

const [w, h, gap, columns] = [640, 360, 16, 2];
const rows = Math.ceil(GRID.length / columns);
const sheet = createCanvas(w * columns + gap * (columns - 1), h * rows + gap * (rows - 1));
GRID.forEach(([id, scene, part], i) => {
  const s = (lessons[id] ||= load(id)).K.sc[scene - 1];
  const at = [(i % columns) * (w + gap), Math.floor(i / columns) * (h + gap)];
  sheet.getContext("2d").drawImage(picture(id, s.t0 + (s.t1 - s.t0) * part, w), ...at);
});
fs.writeFileSync(path.join(OUT, "lessons.png"), sheet.toBuffer("image/png"));

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "readme-"));
const count = (DEMO.to - DEMO.from) * DEMO.fps;
for (let i = 0; i < count; i++) {
  const frame = picture(DEMO.id, DEMO.from + i / DEMO.fps, DEMO.width);
  fs.writeFileSync(path.join(tmp, `${String(i).padStart(4, "0")}.png`), frame.toBuffer("image/png"));
}
const palette =
  "split[a][b];[a]palettegen=max_colors=96:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle";
const args = ["-y", "-v", "error", "-framerate", String(DEMO.fps), "-i", path.join(tmp, "%04d.png")];
const made = spawnSync("ffmpeg", [...args, "-filter_complex", palette, path.join(OUT, "pagerank.gif")], {
  stdio: "inherit",
});
fs.rmSync(tmp, { recursive: true, force: true });
console.log(made.status === 0 ? "Made lessons.png and pagerank.gif" : "Made lessons.png. The gif needs ffmpeg.");
