// Typesets a TeX formula with MathJax at build time and keeps only the outlines, so the player needs no math library.
// \t1{...} to \t9{...} in a formula name its parts. Each part can then be coloured, pointed at and revealed on its own.
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { mathjax } = require("mathjax-full/js/mathjax.js");
const { TeX } = require("mathjax-full/js/input/tex.js");
const { SVG } = require("mathjax-full/js/output/svg.js");
const { liteAdaptor } = require("mathjax-full/js/adaptors/liteAdaptor.js");
const { RegisterHTMLHandler } = require("mathjax-full/js/handlers/html.js");
const { AllPackages } = require("mathjax-full/js/input/tex/AllPackages.js");

const dom = liteAdaptor();
RegisterHTMLHandler(dom);
const doc = mathjax.document("", {
  InputJax: new TeX({ packages: AllPackages }),
  OutputJax: new SVG({ fontCache: "none" }),
});

const emptyBox = () => [1e9, 1e9, -1e9, -1e9];
const grow = (b, x0, y0, x1, y1) => {
  b[0] = Math.min(b[0], x0);
  b[1] = Math.min(b[1], y0);
  b[2] = Math.max(b[2], x1);
  b[3] = Math.max(b[3], y1);
};

/** Bounding box of a glyph outline, from its end and control points. */
const boxes = new Map();
function outlineBox(d) {
  if (boxes.has(d)) return boxes.get(d);
  const box = emptyBox();
  let x = 0;
  let y = 0;
  const visit = () => grow(box, x, y, x, y);
  for (const [, command, args] of d.matchAll(/([MLHVQTCSZ])([^MLHVQTCSZ]*)/g)) {
    const n = (args.match(/-?\d*\.?\d+/g) || []).map(Number);
    if (command === "H") for (x of n) visit();
    else if (command === "V") for (y of n) visit();
    else for (let i = 0; i + 1 < n.length; i += 2) (([x, y] = [n[i], n[i + 1]]), visit());
  }
  boxes.set(d, box);
  return box;
}

/**
 * @param {string} source the TeX
 * @param {string[]} glyphs outlines this lesson already uses; new ones are added
 * @returns size (w, h, d), placed pieces p = [glyph, scaleX, scaleY, x, y, part, w, h, right], a box per part, problems
 */
export function texToGlyphs(source, glyphs) {
  const node = doc.convert(source.replace(/\\t(\d)\{/g, "\\class{t$1}{"), { display: true, em: 16, ex: 8 });
  const svg = dom.firstChild(node);
  const view = dom.getAttribute(svg, "viewBox").split(" ").map(Number);
  const pieces = [];
  const problems = [];
  const parts = {};

  // a, d = scale and e, f = shift gathered on the way down
  (function walk(n, a, e, f, part, d) {
    const kind = dom.kind(n);
    if (kind === "#text") return;
    const attr = (name) => dom.getAttribute(n, name);
    if (kind === "merror" || attr("data-mjx-error")) problems.push(attr("data-mjx-error") || "error");
    const named = (attr("class") || "").match(/\bt(\d)\b/);
    if (named) part = +named[1];
    for (const [, type, args] of (attr("transform") || "").matchAll(/(translate|scale|matrix)\(([^)]*)\)/g)) {
      const v = args.split(/[ ,]+/).map(Number);
      if (type === "translate") {
        e += a * v[0];
        f += d * (v[1] || 0);
      } else if (type === "scale") {
        a *= v[0];
        d *= v[1] === undefined ? v[0] : v[1];
      }
    }
    const D = Math.abs(d);
    const cover = (x0, y0, x1, y1) =>
      grow((parts[part] ||= emptyBox()), e + a * x0, -f + D * y0, e + a * x1, -f + D * y1);
    const [sx, sy] = [+a.toFixed(4), +D.toFixed(4)];
    if (kind === "path") {
      const outline = attr("d");
      if (outline) {
        let g = glyphs.indexOf(outline);
        if (g < 0) g = glyphs.push(outline) - 1;
        const box = outlineBox(outline);
        pieces.push([g, sx, sy, Math.round(e), Math.round(-f), part, 0, 0, Math.round(box[2])]);
        cover(...box);
      }
    } else if (kind === "rect") {
      const num = (name) => +attr(name) || 0;
      const [x, y, w, h] = ["x", "y", "width", "height"].map(num);
      pieces.push([-1, sx, sy, Math.round(e + a * x), Math.round(-f + D * y), part, w, h, w]);
      cover(x, y, x + w, y + h);
    } else if (kind === "text") problems.push("the font lacks " + dom.textContent(n));
    for (const child of dom.childNodes(n)) walk(child, a, e, f, part, d);
  })(dom.childNodes(svg).find((n) => dom.kind(n) === "g") || svg, 1, 0, 0, 0, 1);

  for (const k in parts) parts[k] = parts[k].map(Math.round);
  const all = emptyBox();
  for (const b of Object.values(parts)) grow(all, ...b);
  parts.all = all;
  return {
    w: +(view[2] / 1000).toFixed(3),
    h: +(-view[1] / 1000).toFixed(3),
    d: +((view[3] + view[1]) / 1000).toFixed(3),
    p: pieces,
    b: parts,
    problems,
  };
}
