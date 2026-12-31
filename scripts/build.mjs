// Turns the lesson sources into what the player loads:
//   lessons/NN-topic/ID-title.js -> site/lessons/ID.js        drawing code, captions and ready-made formulas
//                                -> site/narration/ID.json    the text for the voice script
//   lessons/course.json          -> site/course.js            the lesson list
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { SITE, course, lessonFiles } from "./lib/paths.mjs";
import { texToGlyphs } from "./lib/tex.mjs";

const { lectures, lessons } = course();
const errors = [];
const built = new Set();
const squeeze = (s) => s.replace(/\s+/g, " ").trim();
const wordCount = (s) => s.split(/\s+/).length;

for (const dir of ["lessons", "narration"]) fs.mkdirSync(path.join(SITE, dir), { recursive: true });

/** A lesson file is one call: LESSON({...}). Run it and hand back that object. */
function readLesson(code, filename) {
  let lesson;
  globalThis.LESSON = (d) => (lesson = d);
  vm.runInThisContext(code, { filename });
  return lesson;
}

/**
 * One spoken line. "[cue]" marks a moment the drawing can wait for, "{shown|spoken}" shows one thing and
 * says another, and a line that starts with "Dot: " belongs to the second voice.
 */
function parseLine(line) {
  const byDot = line.startsWith("Dot: ");
  if (byDot) line = line.slice(5);
  let shown = "";
  let spoken = "";
  const marks = [];
  for (const m of line.matchAll(/\[(\w+)\]|\{([^|}]*)\|([^}]*)\}|([^\[{]+)/g)) {
    if (m[1]) marks.push([m[1], spoken.length]);
    else if (m[3] !== undefined) {
      shown += m[2];
      spoken += m[3];
    } else {
      shown += m[4];
      spoken += m[4];
    }
  }
  // a cue is kept as a fraction of its line, so it fits any voice
  const cues = marks.map(([name, at]) => [name, +(at / spoken.length).toFixed(4)]);
  return { who: byDot ? 1 : 0, shown: squeeze(shown), spoken: squeeze(spoken), cues };
}

for (const { id, file } of lessonFiles()) {
  const code = fs.readFileSync(file, "utf8");
  const source = readLesson(code, file);
  const entry = lessons.find((l) => l.id === id);
  if (source?.id !== id) errors.push(`${file}: the id inside is "${source?.id}", the file name says "${id}"`);
  if (!entry) {
    errors.push(`${id} is missing from lessons/course.json`);
    continue;
  }

  const out = { say: [], who: [], scenes: [], glyphs: [], math: {}, symbols: [], words: [] };
  const segments = [];
  const starts = [];
  for (const s of source.scenes) {
    const scene = { g0: out.say.length, cues: [] };
    starts.push(scene.g0);
    for (const line of s.say) {
      const { who, shown, spoken, cues } = parseLine(line);
      for (const [name, at] of cues) {
        if (scene.cues.some((c) => c[0] === name)) errors.push(`${id}: cue "${name}" is used twice in one scene`);
        scene.cues.push([name, out.say.length, at]);
      }
      out.say.push(shown);
      out.who.push(who);
      segments.push(spoken);
    }
    scene.g1 = out.say.length - 1;
    // concept chips: the drawing reads them from the source, the word list beside the player reads them here
    for (const [cue, word, mean] of s.chips || []) {
      const at = Array.isArray(cue) ? cue[0] : cue;
      if (typeof at === "number" ? at < 1 || at > s.say.length : !scene.cues.some((c) => c[0] === at))
        errors.push(`${id}: the chip "${word}" waits for "${at}", which is not in its scene`);
      if (!mean) errors.push(`${id}: the chip "${word}" has no meaning for the word list`);
      if (out.words.some((w) => w.word === word)) errors.push(`${id}: two chips say "${word}"`);
      out.words.push({ word, mean });
    }
    out.scenes.push(scene);
  }

  const formula = (tex) => {
    const { problems, ...shape } = texToGlyphs(tex, out.glyphs);
    if (problems.length) errors.push(`${id}: formula ${tex}: ${problems.join()}`);
    return shape;
  };
  for (const name in source.tex || {}) out.math[name] = formula(source.tex[name]);
  out.symbols = (source.symbols || []).map((s, i) => {
    out.math["$" + i] = formula(s.tex);
    return { m: "$" + i, say: s.say, mean: s.mean, col: s.col };
  });

  const narration = { lesson: id, title: entry.title, slide_starts: starts, segments, speakers: out.who };
  const data = `(window.BUILD=window.BUILD||{})[${JSON.stringify(id)}]=${JSON.stringify(out)};`;
  fs.writeFileSync(path.join(SITE, `lessons/${id}.js`), `${data}\n${code}`);
  fs.writeFileSync(path.join(SITE, `narration/${id}.json`), JSON.stringify(narration, null, 1) + "\n");
  built.add(id);
  console.log(`${id}  ${wordCount(segments.join(" "))} words, ${out.say.length} lines, ${out.scenes.length} scenes`);
}

const list = { lectures, lessons: lessons.map((l) => ({ ...l, ready: built.has(l.id) })) };
fs.writeFileSync(path.join(SITE, "course.js"), `window.COURSE=${JSON.stringify(list)};\n`);
console.log(`${built.size} of ${lessons.length} lessons built`);
if (errors.length) {
  console.error("\nPROBLEMS\n" + errors.join("\n"));
  process.exitCode = 1;
}
