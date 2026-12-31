// node tests/player.mjs id id [id ...] (the first two must follow each other in the course)
// Runs the real player in a simulated page with a fake audio clock and a real canvas. Checks captions for every sentence,
// then the controls: hiding, dragging, the three sizes, the list, phones, the end card and what is remembered.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { SITE, voiceTimings } from "../scripts/lib/paths.mjs";
const req = createRequire(import.meta.url);
const { JSDOM } = req("jsdom"),
  { createCanvas, Path2D } = req("@napi-rs/canvas");
const ids = process.argv.slice(2);
const html = fs
  .readFileSync(path.join(SITE, "index.html"), "utf8")
  .replace(/<script src=.*<\/script>/g, "")
  .replace(/<link[^>]*>/g, "");
let bad = 0,
  n = 0;
const ok = (v, s) => {
  n++;
  if (!v) {
    bad++;
    console.log("  FAILED:", s);
  }
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function page({ q = {}, fsMode = "ok", mem = {}, touch } = {}) {
  const dom = new JSDOM(html, { runScripts: "outside-only", url: "https://lessons.test/", pretendToBeVisual: true }),
    w = dom.window,
    d = w.document,
    X = { w, d, t: 0, p: true, $: (i) => d.getElementById(i) };
  for (const k in mem) w.localStorage.setItem("cs224w." + k, JSON.stringify(mem[k]));
  w.ResizeObserver = class {
    observe() {}
  };
  w.Path2D = Path2D;
  w.STUDIO_CANVAS = createCanvas;
  const cx = createCanvas(320, 180).getContext("2d");
  w.HTMLCanvasElement.prototype.getContext = () => cx;
  const M = {};
  X.media = (k, v) => {
    q[k] = v;
    for (const m of Object.values(M))
      if (m.k === k) {
        m.matches = v;
        m.l.forEach((f) => f());
      }
  };
  w.matchMedia = (s) =>
    M[s] ||
    (M[s] = (() => {
      const k = /max-height:500px/.test(s) ? "flat" : /portrait/.test(s) ? "tall" : /900px/.test(s) ? "small" : "?";
      return {
        k,
        matches: !!q[k],
        l: [],
        addEventListener(_, f) {
          this.l.push(f);
        },
      };
    })());
  let fe = null;
  Object.defineProperty(d, "fullscreenElement", { get: () => fe });
  const fire = () => d.dispatchEvent(new w.Event("fullscreenchange"));
  if (fsMode !== "none")
    w.Element.prototype.requestFullscreen = async function () {
      if (fsMode === "refuse") throw Error("no");
      fe = this;
      fire();
    };
  d.exitFullscreen = async () => {
    fe = null;
    fire();
  };
  const au = X.$("au");
  Object.defineProperty(au, "currentTime", {
    get: () => X.t,
    set: (v) => {
      X.t = v;
    },
  });
  Object.defineProperty(au, "paused", { get: () => X.p });
  let V = 1;
  Object.defineProperty(au, "volume", {
    get: () => V,
    set: (v) => {
      if (!touch) V = v;
    },
  });
  au.play = async () => {
    X.p = false;
    au.onplay?.();
  };
  au.pause = () => {
    if (!X.p) {
      X.p = true;
      au.onpause?.();
    }
  };
  w.Element.prototype.scrollIntoView = function () {
    X.scrolled = this.id;
  };
  w.Element.prototype.setPointerCapture = () => {};
  w.Element.prototype.getBoundingClientRect = function () {
    return this.id === "track"
      ? { left: 100, width: 1000, top: 0, height: 36 }
      : this.id === "bar"
        ? { left: 20, width: 1160, top: 0, height: 100 }
        : { left: 0, top: 0, width: 640, height: 360 };
  };
  const run = (f) => w.eval(fs.readFileSync(path.join(SITE, f), "utf8"));
  w.addEventListener("error", (e) => {
    bad++;
    console.log("page error", e.message);
  });
  w.addEventListener("unhandledrejection", (e) => {
    bad++;
    console.log("page error", e.reason);
  });
  d.head.append = (s) => {
    try {
      run(s.getAttribute("src"));
      setTimeout(() => s.onload(), 0);
    } catch (e) {
      setTimeout(() => s.onerror(e), 0);
    }
  };
  X.ev = (e, type, o = {}) => {
    const v = new w.MouseEvent(type, { bubbles: !/enter|leave/.test(type), cancelable: true, button: 0, ...o });
    Object.defineProperty(v, "pointerType", { value: o.pointerType || "mouse" });
    Object.defineProperty(v, "pointerId", { value: 1 });
    (typeof e === "string" ? X.$(e) : e).dispatchEvent(v);
  };
  X.key = (key, o = {}) =>
    (o.on || d.body).dispatchEvent(new w.KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...o }));
  X.click = (i) => X.$(i).click();
  X.has = (c) => X.$("player").classList.contains(c);
  X.get = (k) => JSON.parse(w.localStorage.getItem("cs224w." + k));
  run("course.js");
  run("audio/voices.js");
  run("assets/kit.js");
  run("assets/studio.js");
  run("assets/player.js");
  await sleep(200);
  return X;
}
if (ids.length) {
  const TT = voiceTimings();
  let pts = 0,
    X = await page({ mem: { voice: "kokoro" } });
  for (const id of ids) {
    X.d.querySelector(`a[data-id="${id}"]`).click();
    await sleep(80);
    const b = X.w.BUILD[id],
      say = b.say.map((q, i) => (b.who[i] ? "Dot: " : "") + q.replace(/\*/g, "")),
      T = TT[id];
    ok(X.d.querySelectorAll("#symlist li").length === b.symbols.length, id + " symbol list");
    ok(X.d.querySelectorAll("#wordlist li").length === b.words.length, id + " word list");
    ok(X.d.querySelectorAll("#segs span").length === b.scenes.length, id + " scene marks");
    if (!T || T.t.length !== say.length) {
      ok(0, id + " timings mismatch");
      continue;
    }
    X.p = true;
    for (const i of [...say.keys(), say.length - 1, 0, say.length >> 1]) {
      X.t = T.t[i] + 0.3;
      await sleep(24);
      pts++;
      if (X.$("cap").textContent !== say[i]) {
        await sleep(150);
        if (X.$("cap").textContent !== say[i])
          ok(0, `${id} point ${i} caption is ${X.$("cap").textContent.slice(0, 40)}`);
      }
    }
  }
  console.log(ids.length, "lessons,", pts, "sentences checked");
  const D = TT[ids[0]].d,
    h = X.d.querySelector(`a[data-id="${ids[0]}"]`);
  h.click();
  await sleep(80);
  // play, pause, keys
  ok(!X.p, "picking a lesson plays it");
  X.click("cv");
  ok(X.p, "a click on the picture pauses");
  X.click("cv");
  ok(!X.p, "and plays again");
  X.key(" ");
  ok(X.p, "space pauses");
  X.key(" ");
  X.t = 50;
  X.key("ArrowRight");
  ok(X.t === 60, "right arrow goes 10 seconds on");
  X.key("ArrowLeft");
  X.click("b10");
  ok(X.t === 40, "back 10 twice");
  X.key("ArrowRight", { shiftKey: true });
  ok(
    X.t > 40 && X.t < 60 && TT[ids[0]].t.some((v) => Math.abs(v + 0.01 - X.t) < 0.001),
    "shift and arrow goes one sentence",
  );
  X.key("m");
  ok(X.$("au").muted && X.get("muted"), "mute is remembered");
  X.key("m");
  X.d.querySelector('#speeds [data-v="1.5"]').click();
  ok(X.$("au").playbackRate === 1.5 && X.get("speed") === 1.5, "speed");
  X.d.querySelector('#speeds [data-v="1"]').click();
  // controls stay in the normal view and step aside when the picture fills the screen
  X.ev("player", "pointermove");
  await sleep(2800);
  ok(!X.has("idle"), "controls stay in the normal view");
  X.click("full");
  await sleep(30);
  ok(X.has("over") && X.has("fs"), "full screen");
  ok(X.has("nocap"), "captions start off in full screen");
  X.ev("player", "pointermove");
  await sleep(1200);
  ok(!X.has("idle"), "controls still there after 1 second");
  await sleep(1700);
  ok(X.has("idle"), "controls gone after 3 seconds");
  X.ev("player", "pointermove");
  ok(!X.has("idle"), "mouse brings them back");
  X.ev("bar", "pointerenter");
  await sleep(3300);
  ok(!X.has("idle"), "they stay under the pointer");
  X.ev("bar", "pointerleave");
  await sleep(2800);
  ok(X.has("idle"), "and go when it leaves");
  X.key("ArrowRight");
  ok(!X.has("idle"), "a key brings them back");
  X.click("set");
  await sleep(3300);
  ok(!X.has("idle") && !X.$("pop").hidden, "they stay while settings are open");
  X.key("Escape");
  ok(X.$("pop").hidden, "escape closes settings");
  X.key(" ");
  await sleep(3300);
  ok(X.p && !X.has("idle"), "they stay while paused");
  X.key(" ");
  X.key("c");
  ok(!X.has("nocap"), "captions on in full screen");
  X.key("c");
  X.key("f");
  await sleep(30);
  ok(!X.has("over") && !X.has("nocap"), "back to normal, captions as before");
  // filling the page
  X.key("e");
  ok(X.has("over") && !X.has("fs"), "fills the page");
  X.key("Escape");
  ok(!X.has("over"), "escape leaves");
  // progress bar
  X.t = 20;
  X.p = false;
  X.ev("track", "pointermove", { clientX: 600 });
  ok(!X.$("tip").hidden && X.$("tip").querySelector("b").textContent.length > 3, "hover names the scene");
  X.ev("track", "pointerleave");
  ok(X.$("tip").hidden, "and lets go");
  X.ev("track", "pointerdown", { clientX: 300 });
  ok(X.p, "dragging holds the sound");
  X.ev("track", "pointermove", { clientX: 850 });
  await sleep(60);
  ok(Math.abs(X.t - 20) < 1 && X.$("now").textContent !== "0:20", "the picture follows the drag");
  X.ev("track", "pointerup", { clientX: 850 });
  ok(Math.abs(X.t - D * 0.75) < 0.1 && !X.p, "letting go plays from there");
  // side bar
  X.key("b");
  ok(X.d.body.classList.contains("noside") && X.get("side") === false, "the list hides and that is remembered");
  X.click("menu");
  ok(!X.d.body.classList.contains("noside"), "and shows");
  // symbols
  X.click("sym");
  ok(!X.$("symbox").hidden && X.p, "symbols pause the lesson");
  X.click("symx");
  ok(X.$("symbox").hidden && !X.p, "closing plays on");
  // the end
  X.t = D;
  X.p = true;
  X.$("au").onended();
  ok(!X.$("end").hidden && /Play next in 8/.test(X.$("endgo").textContent), "end card counts down");
  X.click("endno");
  await sleep(1200);
  ok(!X.$("end").hidden && !/in/.test(X.$("endgo").textContent.slice(9)), "the countdown can be stopped");
  X.click("endre");
  ok(X.t === 0 && !X.p && X.$("end").hidden, "watch again");
  X.t = D;
  X.p = true;
  X.$("au").onended();
  await sleep(8400);
  ok(X.$("ttl").textContent.startsWith(ids[1] || "") && !X.p, "then the next lesson starts");
  X.t = 99;
  X.$("au").pause();
  ok(X.get("pos")[ids[1]] === 99, "the place is remembered");
  // full screen refused, or missing as on an iPhone
  for (const m of ["refuse", "none"]) {
    const Y = await page({ fsMode: m });
    Y.click("full");
    await sleep(30);
    ok(Y.has("over") && !Y.has("fs"), m + ": fills the page instead");
    Y.click("full");
    await sleep(20);
    ok(!Y.has("over"), m + ": and goes back");
  }
  // a second visit
  let Y = await page({ mem: { last: ids[1], pos: { [ids[1]]: 99 }, side: false, muted: true } });
  await sleep(80);
  Y.$("au").dispatchEvent(new Y.w.Event("loadedmetadata"));
  ok(
    Y.t === 99 && !Y.$("toast").hidden && Y.d.body.classList.contains("noside") && Y.$("au").muted,
    "a second visit goes on where you left",
  );
  Y.click("over0");
  ok(Y.t === 0, "or starts over");
  // phone held upright, then sideways
  Y = await page({ q: { small: 1, tall: 1 }, touch: 1 });
  ok(!Y.d.body.classList.contains("drawer") && Y.$("list").inert && Y.$("scrim").hidden, "drawer closed at first");
  ok(Y.$("volr").hidden, "no volume slider where the phone ignores it");
  Y.click("menu");
  ok(Y.d.body.classList.contains("drawer") && !Y.$("list").inert, "drawer opens");
  Y.click("scrim");
  ok(!Y.d.body.classList.contains("drawer"), "a tap outside closes it");
  Y.click("menu");
  Y.d.querySelector(`a[data-id="${ids[1]}"]`).click();
  await sleep(80);
  ok(!Y.d.body.classList.contains("drawer") && !Y.p, "picking a lesson closes it and plays");
  Y.click("sym");
  ok(Y.scrolled === "symbox" && !Y.p, "symbols are on the page");
  Y.media("tall", 0);
  Y.media("flat", 1);
  ok(Y.has("over"), "sideways fills the screen");
  await sleep(2800);
  ok(Y.has("idle"), "controls step aside");
  const tp = (x) => {
    Y.ev("cv", "pointerdown", { pointerType: "touch", clientX: x });
    Y.ev("cv", "click", { pointerType: "touch", clientX: x });
  };
  tp(320);
  ok(!Y.has("idle") && !Y.p, "first tap only brings the controls");
  await sleep(400);
  tp(320);
  ok(Y.p, "second tap pauses");
  tp(320);
  await sleep(400);
  Y.t = 100;
  tp(600);
  tp(600);
  ok(Y.t === 110 && !Y.p, "double tap at the right skips on");
  Y.media("flat", 0);
  Y.media("tall", 1);
  ok(!Y.has("over"), "upright again");
  console.log(n, "checks, problems:", bad);
  process.exit(bad ? 1 : 0);
}
