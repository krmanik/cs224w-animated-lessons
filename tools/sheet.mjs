// node tools/sheet.mjs out.png id ... : one sheet per lesson with two moments of every scene.
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const [, , out, ...ids] = process.argv;
if (!ids.length) {
  console.error("Use: node tools/sheet.mjs out.png 4.1 [more lessons]");
  process.exit(1);
}
const frames = fileURLToPath(new URL("frames.mjs", import.meta.url));
for (const id of ids)
  spawnSync(process.execPath, [frames, out.replace(/\.png$/, `-${id}-.png`), "4", id, "-", ".5,.93"], {
    stdio: "inherit",
  });
