// node tests/layout.mjs [id ...] : runs cover.mjs and cards.mjs on these lessons, or on all 60, a few at a time.
// Covered or touching words count as a failure. The notes on cards are hints: a card that is empty when a scene
// starts is normal, because things appear one by one.
import { execFile } from "node:child_process";
import os from "node:os";
import { fileURLToPath } from "node:url";
import { lessonFiles } from "../scripts/lib/paths.mjs";

const ids = process.argv.length > 2 ? process.argv.slice(2) : lessonFiles().map((l) => l.id);
const run = (script, id) =>
  new Promise((done) =>
    execFile(process.execPath, [fileURLToPath(new URL(script, import.meta.url)), id], (error, out, err) =>
      done({ out, crashed: error && err }),
    ),
  );

// Looked at and fine: letters fade into numbers inside the same circles
const KNOWN = [/^3\.3 .*\bscene 4 words touch: "[DB]" and "[23]"/];

let failures = 0;
const queue = [...ids];
async function worker() {
  for (let id; (id = queue.shift());) {
    const [cover, cards] = await Promise.all([run("cover.mjs", id), run("cards.mjs", id)]);
    // findings look like "77.1-77.9 scene 4 ..."; lines on Dot passing by between two scenes are only for information
    const covered = cover.out
      .split("\n")
      .filter((l) => /^\s+[\d.]+-[\d.]+ scene/.test(l) && !KNOWN.some((k) => k.test(`${id} ${l.trim()}`)));
    const crash = cover.crashed || cards.crashed;
    if (crash || covered.length) failures++;
    const notes = cards.out.trim().split("\n").slice(1);
    console.log(
      [`${id}: ${covered.length} covered words, ${notes.length} notes on cards`, ...covered, ...notes].join("\n"),
    );
    if (crash) console.log(crash);
  }
}
await Promise.all(Array.from({ length: Math.max(1, Math.min(4, os.cpus().length >> 1)) }, worker));
console.log(`\n${ids.length} lessons looked at, ${failures} with a problem`);
process.exit(failures ? 1 : 0);
