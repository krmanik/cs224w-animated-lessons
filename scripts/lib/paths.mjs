// Where things live, so every script works from any folder and on any system.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const LESSONS = path.join(ROOT, "lessons");
export const SITE = path.join(ROOT, "site");
export const VOICE = path.join(ROOT, "voice");
export const DIST = path.join(ROOT, "dist");
export const FONTS = path.join(ROOT, "scripts/lib/fonts");

export const course = () => JSON.parse(fs.readFileSync(path.join(LESSONS, "course.json"), "utf8"));

/** Every lesson file: lessons/04-pagerank/4.1-pagerank.js -> { id: "4.1", file: "..." }, in course order. */
export function lessonFiles() {
  const found = [];
  for (const dir of fs.readdirSync(LESSONS, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    for (const name of fs.readdirSync(path.join(LESSONS, dir.name))) {
      const id = name.match(/^(\d+(?:\.\d+)?)(?:-.*)?\.js$/)?.[1];
      if (id) found.push({ id, file: path.join(LESSONS, dir.name, name) });
    }
  }
  const order = (id) => id.split(".").map(Number);
  return found.sort((a, b) => {
    const [x, y] = [order(a.id), order(b.id)];
    return x[0] - y[0] || (x[1] ?? 0) - (y[1] ?? 0);
  });
}

/** The recorded timings of one voice, or null when there are none. */
export function voiceTimings(voice = "kokoro") {
  const file = path.join(SITE, "audio", voice, "timings.js");
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8").match(/VOICE\([^,]+,(.*)\);/s)[1]).lessons;
}
