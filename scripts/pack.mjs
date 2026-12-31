// Copies the finished lessons into dist/: one folder that plays on its own, ready to zip and share.
import fs from "node:fs";
import path from "node:path";
import { DIST, ROOT, SITE, VOICE } from "./lib/paths.mjs";

const out = path.join(DIST);
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(SITE, out, { recursive: true, filter: (p) => !["parts", "__pycache__"].includes(path.basename(p)) });
for (const f of ["make_voice.py", "pronounce.json"]) fs.copyFileSync(path.join(VOICE, f), path.join(out, f));
fs.copyFileSync(path.join(ROOT, "docs/viewer-readme.txt"), path.join(out, "README.txt"));
console.log("Ready in", path.relative(process.cwd(), out) || out);
