// Loads the engine and one built lesson outside a browser, with a real canvas. The checks and the picture tools use this.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { FONTS, SITE, voiceTimings } from "./paths.mjs";

const { createCanvas, Path2D, GlobalFonts } = createRequire(import.meta.url)("@napi-rs/canvas");
const FACES = [
  ["fredoka-latin-500-normal", "FR"],
  ["fredoka-latin-600-normal", "FR"],
  ["nunito-latin-600-normal", "NU"],
  ["nunito-latin-800-normal", "NU"],
];
for (const [file, name] of FACES) GlobalFonts.registerFromPath(path.join(FONTS, file + ".ttf"), name);

// the engine and the lessons are plain browser scripts, so they run in the global scope
const run = (file) => (0, eval)(fs.readFileSync(path.join(SITE, file), "utf8"));
let current;
Object.assign(globalThis, { Path2D, STUDIO_CANVAS: createCanvas, window: globalThis, LESSON: (d) => (current = d) });
for (const f of ["kit", "studio"]) run(`assets/${f}.js`);

/** Without a recording, guess the timing from the length of the text. */
function guessTimes(id, scenes) {
  const { segments } = JSON.parse(fs.readFileSync(path.join(SITE, `narration/${id}.json`), "utf8"));
  let t = 0;
  const times = segments.map((s, i) => {
    const start = t;
    t += s.length / 14.5 + 0.35 + (scenes.some((q) => q.g1 === i) ? 1.45 : 0);
    return start;
  });
  return { t: times, d: t };
}

/** @returns the lesson L, line start times T, length D and the compiled lesson K, ready for Studio.draw */
export function load(id) {
  run(`lessons/${id}.js`);
  const built = globalThis.BUILD[id];
  const L = { ...current, ...built, scenes: current.scenes.map((s, i) => ({ ...s, ...built.scenes[i] })) };
  const recorded = voiceTimings()?.[id];
  const voice = recorded?.t.length === L.say.length ? recorded : guessTimes(id, L.scenes);
  return { L, T: voice.t, D: voice.d, K: Studio.compile(L, voice.t, voice.d, voice.e) };
}

export { createCanvas };
