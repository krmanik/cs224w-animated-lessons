// Building blocks shared by all lessons, drawn in one look: stage, graphs, tables, vectors, bars, boxes, maps, formula walk-throughs.
(function (root) {
  root.KIT = (S, ctx) => {
    const { P, F, PI, cl, lerp, io, back, mix, soft } = S;
    const BG = {
      paper: [P.ink, P.orange, P.white, P.tan],
      yellow: [P.ink, P.blue, P.white, "#E3A400"],
      blue: [P.white, P.yellow, P.ink, "#2C50D0"],
      pink: [P.ink, P.ink, P.white, "#F06E98"],
      lilac: [P.ink, P.ink, P.white, "#8E70E0"],
      orange: [P.white, P.yellow, P.ink, "#D9501F"],
    };
    S.theme = () => BG[S.sc.bg];
    // words on a coloured shape: white on dark colours, ink on light ones
    const on = (S.onCol = (c) => {
      const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
      return v[0] * 0.3 + v[1] * 0.59 + v[2] * 0.11 < 150 ? P.white : P.ink;
    });
    const FACE = ["ana", "ben", "cal", "dia", "eli", "zoe"];
    const num = (v) => (typeof v === "function" ? v : () => v);
    // ---- what a scene can say as data: t (headlines), card, dot, bub (what Dot asks), open, recap
    S.stage = (s) => {
      const [t, m, mt, sh] = BG[s.bg],
        o = { col: t, mcol: m, mtext: mt };
      if (s.t)
        typeof s.t === "string"
          ? S.title(s.t, { ...o, ...fit(s.t) })
          : S.titles(s.t.map(([q, x]) => [q, x, { ...o, ...fit(x) }]));
      if (s.card)
        (typeof s.card[0] === "number" ? [s.card] : s.card).forEach(
          (r, i) =>
            S.on(r[4] || 1) &&
            S.card(r[0], r[1], r[2], r[3], { sh, q: S.e(r[4] || 1, r[4] ? 0 : 0.1 + i * 0.12) / 0.6 }),
        );
    };
    // concept chips: one row at the bottom of the picture. Each new idea gets its name there when the voice says it, and it stays for the scene.
    // s.chips: [[cue or [cue,delay], name, short meaning], ...]. The meanings are for the word list beside the player.
    const chipRow = (l) => {
      // Dot sometimes stands on the same line: leave room
      const room = S.sc.dot?.[1] > 760 ? 1290 : 1420;
      const gap = 16,
        wd = (t, z) => S.mw(t, z, F.h) + z * 2.35;
      let z = 37,
        w = 1e9;
      for (; z > 24; z--) {
        w = l.reduce((n, c) => n + wd(c[1], z) + gap, -gap);
        if (w <= room) break;
      }
      return { z, gap, x0: 90, x1: 90 + w, wd: (t) => wd(t, z) };
    };
    S.chips = (l) => {
      const { z, gap, x0, wd } = chipRow(l),
        h = z * 1.62,
        y = 860;
      let x = x0;
      for (const [cue, t] of l) {
        const w = wd(t),
          q = S.q(cue, 0.5, 0.05);
        if (q > 0) {
          const fresh = 1 - S.q(cue, 1, 1.6);
          S.at(
            x + w / 2,
            y + (1 - soft(q)) * 26,
            () => {
              S.rr(-w / 2, -h / 2, w, h, h / 2);
              S.fill(mix(P.cream, P.yellow, fresh), P.ink, 5);
              if (S.tb) S.note1(-w / 2, -h / 2, w / 2, h / 2, "chip " + t, { box: 1 });
              S.circ(
                -w / 2 + z * 0.82,
                0,
                z * 0.2 * (1 + 0.35 * Math.sin(PI * cl(S.e(cue, 0.4) / 0.7))),
                P.orange,
                P.ink,
                4,
              );
              S.txt(t, z * 0.42, 0, { size: z, f: F.h });
            },
            { k: back(q), a: cl(q * 3) },
          );
        }
        x += w + gap;
      }
    };
    // the largest formula size that fits a box
    S.fitz = (id, w, h = 400, max = 400) => {
      const M = S.texM(id),
        b = M.b.all;
      return Math.min(max, w / M.w, h / ((b[3] - b[1]) / 1000));
    };
    const fit = (x) => {
      const w = S.mw(x.replace(/\*/g, ""), 78, F.h) + 60;
      return w > 1230 ? { size: Math.floor((78 * 1230) / w) } : {};
    };
    S.guide = (s) => {
      let d = s.dot === undefined ? [1405, 712, 0.68] : s.dot;
      // where Dot stands under a row of cards, a long row of concept chips would reach it: step to the right of the row
      if (d && s.chips && d[1] > 760) {
        const end = chipRow(s.chips).x1 + 95;
        if (end > d[0] && end < 1500) d = [end, ...d.slice(1)];
      }
      if (s.bub)
        for (const g in s.bub) {
          const [x, X, Y, w = 440, tail = [1, 0.4], end] = s.bub[g];
          S.show([+g, 0.1], end || (+g + 1 <= s.g1 - s.g0 + 1 ? [+g + 1, -0.1] : null), () =>
            S.bubble(x, X, Y, { w, size: 40, tail }),
          );
        }
      if (d) {
        const talk = [];
        (S.who || []).slice(s.g0, s.g1 + 1).forEach((w, i) => {
          if (w) {
            talk.push([i + 1, "ask"]);
            if (s.g0 + i < s.g1) talk.push([i + 2, "happy"]);
          }
        });
        const o = d[3] || {};
        S.dot(d[0], d[1], d[2], { mood: [[1, "happy"], ...talk], look: d[0] > 800 ? [-0.8, -0.4] : [0.8, -0.4], ...o });
      }
    };
    // opening scene: lesson number, big title, one question, and a picture on the right
    S.open = (o) => {
      const [t, m, mt] = BG[S.sc.bg];
      let z = o.size || 124;
      while (z > 60 && S.mw(o.t.replace(/\*/g, ""), z, F.h) + z * 0.5 > (o.w || 840)) z -= 2;
      const L = o.t.split("|");
      S.pill("Lesson " + o.n, 165, L.length > 1 ? 205 : 250, { al: "l", fill: P.ink, size: 34, q: S.q(1, 0.5, 0.1) });
      L.forEach((q, i) =>
        S.title(q, {
          x: 160,
          y: (L.length > 1 ? 320 : 390) + i * z * 1.22,
          size: z,
          al: "l",
          col: t,
          mcol: m,
          mtext: mt,
          e: S.s - 0.2 - i * 0.25,
        }),
      );
      S.para(o.sub, 165, L.length > 1 ? 355 + L.length * z * 1.12 : 530, {
        size: 46,
        al: "l",
        max: o.w ? o.w - 60 : 740,
        col: t,
        a: S.q(1, 0.6, 0.8),
      });
    };
    // closing scene
    S.recap = (l) => {
      const [t, m, mt, sh] = BG[S.sc.bg],
        C = [P.orange, P.pink, P.lilac, P.sky],
        n = l.length,
        h = n > 3 ? 122 : 155,
        g = n > 3 ? 146 : 190;
      S.title(["", "", "Two", "Three", "Four"][n] + " things to *remember*", { col: t, mcol: m, mtext: mt });
      l.forEach((x, i) => {
        const cue = "abcd"[i],
          y = 225 + i * g;
        S.slot(120, y, 1000, h, { q: S.q(1, 0.5, 0.4 + i * 0.12) * (1 - S.q(cue)), col: t, a: 0.45 });
        if (S.on(cue))
          S.layer(S.win(cue, null, 0.5), () => {
            S.card(120, y, 1000, h, { q: S.e(cue) / 0.5, sh });
            S.circ(205, y + h / 2, Math.min(46, h * 0.32) * back(S.e(cue, 0.1) / 0.5), C[i], P.ink, 5);
            S.txt(i + 1, 205, y + h / 2, { size: h * 0.32, f: F.h, a: S.q(cue, 0.4, 0.2) });
            S.fade(S.q(cue, 0.4, 0.2), () =>
              S.para(x, 280, y + h / 2, { al: "l", size: n > 3 ? 37 : 41, max: 800, f: F.h }),
            );
          });
      });
    };
    // ---- graphs. N: {id:[x,y,label,kind]}, E: 'A-B A>C'. Everything in o may change with time.
    const E1 = {};
    S.edges = (E) =>
      E1[E] ||
      (E1[E] = E.trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((e) => {
          const m = /^(.+?)([->~])(.+)$/.exec(e);
          return { k: e, a: m[1], b: m[3], arrow: m[2] === ">", dash: m[2] === "~" };
        }));
    const pick = (o, e, d = 0) =>
      o === undefined
        ? d
        : typeof o === "number" || typeof o === "string"
          ? o
          : typeof o === "function"
            ? o(e.k || e, e)
            : (o[e.k] ?? (e.b ? (o[e.b + (e.arrow ? ">" : "-") + e.a] ?? o[e.b + "-" + e.a]) : undefined) ?? d);
    S.net = (N, E, o = {}) => {
      const L = {},
        r0 = o.r || 46,
        ids = Object.keys(N),
        es = S.edges(E),
        at = o.at ?? 1,
        sw = o.sw ?? 0.06,
        qn = (n, i) => (o.q ? num(o.q)(n, i) : S.q(at, 0.5, (o.d || 0.3) + i * sw)),
        qe = (e, i) =>
          o.eq
            ? num(o.eq)(e.k, i, e)
            : S.q(at, 0.5, (o.d || 0.3) + Math.max(ids.indexOf(e.a), ids.indexOf(e.b)) * sw + 0.35);
      const go = () => {
        const sh = (n) => {
          const [x, y, , k] = N[n];
          const rr = pick(o.rr, { k: n }, r0);
          return k === "page"
            ? S.sPage(x, y, rr * 2.4)
            : k === "box"
              ? S.sBox(x, y, ...(N[n][4] || [rr * 2.2, rr * 1.5]), 6)
              : k === "face"
                ? S.sFace(x, y, rr)
                : S.sC(x, y, rr, 6);
        };
        es.forEach((e, i) => {
          const h = pick(o.hl, e),
            dm = pick(o.dim, e),
            q = qe(e, i),
            col = mix(pick(o.ec, e, P.ink), pick(o.hc, e, P.orange), h);
          L[e.k] = S.link(sh(e.a), sh(e.b), {
            q,
            arrow: e.arrow,
            w: (o.w || 7) + h * 5,
            col,
            alpha: 1 - dm * 0.8,
            bend: pick(o.bend, e),
            dash: e.dash ? [2, 18] : undefined,
          });
          if (!L[e.a + "-" + e.b]) L[e.a + "-" + e.b] = L[e.k];
          L[e.b + "-" + e.a] = [...L[e.k]].reverse();
        });
        ids.forEach((n, i) => {
          const [x, y, lab = n, k] = N[n],
            q = qn(n, i),
            dm = pick(o.dim, { k: n }),
            rg = o.ring?.[n],
            c = pick(o.col, { k: n }, P.sky),
            rr = pick(o.rr, { k: n }, r0);
          if (q <= 0) return;
          S.fade(1 - dm * 0.72, () => {
            if (k === "face") {
              S.face(lab, x, y, rr, {
                q,
                ring: rg ? mix(P.ink, rg[0], rg[1]) : P.ink,
                lw: rg ? 6 + rg[1] * 9 : undefined,
                mood: o.mood?.[n] || "happy",
              });
              return;
            }
            if (k === "page") {
              S.page(x, y, rr * 2.4, { label: lab, bar: c, q, ring: rg?.[0], rq: rg?.[1], score: o.score?.[n] });
              return;
            }
            if (rg && rg[1] > 0 && k !== "box")
              S.at(x, y, () => S.circ(0, 0, rr + 4 + 10 * rg[1], rg[0]), { k: back(q) });
            if (k === "box") {
              const [w, h] = N[n][4] || [rr * 2.2, rr * 1.5];
              S.block(lab, x, y, w, h, { q, col: rg ? mix(c, rg[0], rg[1]) : c, size: o.size });
              return;
            }
            S.at(
              x,
              y,
              () => {
                S.circ(0, 0, rr, c, P.ink, 6);
                const t = o.txt?.[n] ?? lab,
                  z = o.size || rr * 0.82,
                  f = (v) => {
                    if (v === "") return;
                    if (S.ICO[v]) S.ico(v, 0, 0, rr * 0.62);
                    else {
                      let q = z;
                      while (q > 12 && S.mw(String(v), q, F.h) > rr * 1.72) q -= 2;
                      S.txt(v, 0, 0, { size: q, f: F.h, col: on(c) });
                    }
                  };
                Array.isArray(t) ? S.flip(t, f) : f(t);
              },
              { k: back(q) },
            );
          });
        });
        for (const [e, cue, d = 0, label, fill, dur = 1.3] of o.pk || []) {
          const p = S.e(cue, d) / dur;
          if (L[e])
            S.packet(L[e], p, { label, fill: fill || P.yellow, ink: on(fill || P.yellow), size: o.ps || 30, r: 26 });
          else throw Error("no edge " + e);
        }
        for (const e in o.el || {}) {
          const [t, q = 1, f = P.ink, z = 34] = o.el[e],
            p = S.along(L[e], 0.5);
          S.pill(t, p[0], p[1], { size: z, fill: f, col: on(f), q });
        }
        for (const n in o.tag || {}) {
          const [t, q = 1, f = P.orange, dx = 0, dy = -(r0 + 44), z = 34] = o.tag[n];
          S.pill(t, N[n][0] + dx, N[n][1] + dy, { size: z, fill: f, col: on(f), q });
        }
        if (o.over) o.over(L);
      };
      if (o.id) S.shared(o.id, o.x || 0, o.y || 0, o.k || 1, go);
      else S.at(o.x || 0, o.y || 0, go, { k: o.k || 1 });
      return L;
    };
    // ---- boxes
    S.block = (t, x, y, w, h, { q = 1, col = P.white, size, r = 22, line = P.ink, lw = 6, tc, sub } = {}) => {
      const s = S.sBox(x, y, w, h, lw);
      s.rad = r;
      if (q <= 0) return s;
      S.at(
        x,
        y,
        () => {
          S.reg({ x: 0, y: 0, w: w + lw, h: h + lw, rad: r });
          S.rr(-w / 2, -h / 2, w, h, r);
          S.fill(col, line, lw);
          if (!t) return;
          const l = String(t).split("|");
          let z = size || Math.min(h * 0.42, 44);
          for (const u of l) while (z > 14 && S.mw(u, z, F.h) > w - 24) z -= 1;
          l.forEach((u, i) =>
            S.txt(u, 0, (i - (l.length - 1) / 2) * z * 1.16 + (sub ? -z * 0.42 : 0), {
              size: z,
              f: F.h,
              col: tc || on(col),
            }),
          );
          if (sub) S.txt(sub, 0, z * 0.62, { size: z * 0.66, col: tc || on(col) });
        },
        { k: back(q), a: cl(q * 3) },
      );
      return s;
    };
    // a machine: lilac box with a turning wheel
    S.gear = (x, y, r, { col = P.yellow, q = 1 } = {}) =>
      S.at(
        x,
        y,
        () => {
          for (let i = 0; i < 8; i++) {
            const a = (i * PI) / 4;
            S.poly(
              [
                [Math.cos(a) * r, Math.sin(a) * r],
                [Math.cos(a) * r * 1.46, Math.sin(a) * r * 1.46],
              ],
              { w: r * 0.5 },
            );
          }
          S.circ(0, 0, r, col, P.ink, r * 0.3);
        },
        { rot: S.t * 0.9, k: back(q) },
      );
    S.mach = (t, x, y, w, h, { q = 1, col = P.lilac, size, gear = 1 } = {}) => {
      const s = S.sBox(x, y, w, h, 6);
      s.rad = 26;
      if (q <= 0) return s;
      const g = gear ? Math.min(26, h * 0.17) : 0;
      S.at(
        x,
        y,
        () => {
          S.reg({ x: 0, y: 0, w: w + 6, h: h + 6, rad: 26 });
          S.rr(-w / 2, -h / 2, w, h, 26);
          S.fill(col, P.ink, 6);
          const l = String(t).split("|");
          let z = size || Math.min(h * 0.36, 52);
          const room = w - (gear ? g * 3 + 48 : 30);
          for (const u of l) while (z > 14 && S.mw(u, z, F.h) > room) z -= 1;
          l.forEach((u, i) =>
            S.txt(u, gear ? -g * 1.45 - 2 : 0, (i - (l.length - 1) / 2) * z * 1.14, { size: z, f: F.h, col: on(col) }),
          );
          if (gear) S.gear(w / 2 - g * 1.46 - 20, 0, g);
        },
        { k: back(q), a: cl(q * 3) },
      );
      return s;
    };
    S.arrow = (a, b, q = 1, o = {}) => S.link(a, b, { arrow: 1, w: 8, q, ...o });
    // boxes in a row, joined by arrows. l: [label,colour,sub]; q(i) says how far box i has arrived
    S.chain = (
      l,
      y,
      { x0 = 150, x1 = 1450, h = 130, gap = 70, q = (i) => S.q(1, 0.5, 0.4 + i * 0.3), hot, mach, size } = {},
    ) => {
      const n = l.length,
        w = (x1 - x0 - gap * (n - 1)) / n,
        B = l.map(([t, c = P.white, sub], i) => {
          const x = x0 + w / 2 + i * (w + gap),
            k = hot ? hot(i) : 0;
          return (mach && mach.includes(i) ? S.mach : S.block)(t, x, y, w, h, {
            q: q(i),
            col: mix(c, P.yellow, k),
            sub,
            size,
          });
        }),
        A = [];
      for (let i = 0; i + 1 < n; i++) A.push(S.arrow(B[i], B[i + 1], q(i + 1)));
      return { B, A };
    };
    // ---- numbers
    // a table. rows of numbers or words; x,y is its middle. o.q(i,j), o.hot(i,j), o.a(i,j) change with time
    S.mat = (
      R,
      x,
      y,
      w,
      h,
      {
        q,
        hot,
        hcol = P.yellow,
        size,
        rl,
        cl: cls,
        gap = 10,
        col,
        fill,
        at = 1,
        d = 0.4,
        name,
        nc = P.ml,
        lc,
        ls,
        a,
      } = {},
    ) => {
      const m = R[0].length,
        n = R.length,
        X = (j) => x + (j - (m - 1) / 2) * w,
        Y = (i) => y + (i - (n - 1) / 2) * h,
        Q = q ? num(q) : (i, j) => S.q(at, 0.45, d + (i + j) * 0.07);
      R.forEach((r, i) =>
        r.forEach((v, j) => {
          const e = Q(i, j);
          if (e > 0)
            S.fade(a ? a(i, j) : 1, () =>
              S.cell(v === null ? "" : String(v), X(j), Y(i), w - gap, h - gap, {
                q: e,
                hot: hot ? cl(hot(i, j)) : 0,
                hcol: typeof hcol === "function" ? hcol(i, j) : hcol,
                size: size || Math.min(h * 0.46, w * 0.4),
                lw: 5,
                r: 16,
                col: col ? col(i, j, v) : v === 0 || v === "0" ? P.mg : P.ink,
              }),
            );
        }),
      );
      const lb = (t, X, Y, i, s) => {
        if (t === "" || t == null) return;
        const e = S.q(at, 0.4, d + i * 0.07);
        const f = lc?.[i % lc.length];
        f
          ? S.pill(t, X, Y, { size: ls || 32, fill: f, col: on(f), padx: 0.55, q: e })
          : S.lab(t, X, Y, { size: ls || 36, q: e });
      };
      (cls || []).forEach((t, j) => lb(t, X(j), Y(0) - h / 2 - 34, j));
      (rl || []).forEach((t, i) => {
        const z = ls || 32,
          wd = S.mw(String(t), z, F.h) / 2 + (lc ? z * 0.55 : 0);
        lb(t, X(0) - w / 2 - 22 - wd, Y(i), i);
      });
      if (name) S.lab(name, x, Y(n - 1) + h / 2 + 44, { size: 46, col: nc, q: S.q(at, 0.4, d + 0.5) });
      return { X, Y };
    };
    // a vector: a strip of coloured cells. Strong colour = large number
    S.vec = (
      v,
      x,
      y,
      { w = 46, h = 46, col = P.orange, q = 1, dir = "v", num: sn, size, neg = P.blue, hot = 0 } = {},
    ) => {
      const n = v.length,
        W = dir === "v" ? w : w * n,
        H = dir === "v" ? h * n : h,
        s = S.sBox(x, y, W, H, 6);
      if (q <= 0) return s;
      S.at(
        x,
        y,
        () => {
          S.reg({ x: 0, y: 0, w: W + 6, h: H + 6, rad: 14 });
          S.rr(-W / 2, -H / 2, W, H, 14);
          S.fill(P.white);
          ctx().save();
          S.rr(-W / 2, -H / 2, W, H, 14);
          ctx().clip();
          v.forEach((u, i) => {
            const X = dir === "v" ? -W / 2 : -W / 2 + i * w,
              Y = dir === "v" ? -H / 2 + i * h : -H / 2;
            ctx().fillStyle = mix("#FFFFFF", u < 0 ? neg : col, Math.min(1, Math.abs(u)) * 0.92);
            ctx().fillRect(X, Y, w, h);
          });
          ctx().restore();
          for (let i = 1; i < n; i++)
            dir === "v"
              ? S.poly(
                  [
                    [-W / 2, -H / 2 + i * h],
                    [W / 2, -H / 2 + i * h],
                  ],
                  { w: 4 },
                )
              : S.poly(
                  [
                    [-W / 2 + i * w, -H / 2],
                    [-W / 2 + i * w, H / 2],
                  ],
                  { w: 4 },
                );
          S.rr(-W / 2, -H / 2, W, H, 14);
          S.fill(null, hot ? mix(P.ink, P.orange, hot) : P.ink, 6 + hot * 4);
          if (sn)
            v.forEach((u, i) =>
              S.txt(
                typeof sn === "object" ? sn[i] : String(u).replace("-", "−"),
                dir === "v" ? 0 : -W / 2 + (i + 0.5) * w,
                dir === "v" ? -H / 2 + (i + 0.5) * h : 0,
                { size: size || Math.min(w * 0.42, h * 0.56), f: F.h },
              ),
            );
        },
        { k: back(q), a: cl(q * 3) },
      );
      return s;
    };
    // bars. d: [label, value, colour, words over the bar]
    S.bars = (d, x, y, w, h, { q = (i) => S.q(1, 0.7, 0.4 + i * 0.12), max, base = 1, size } = {}) => {
      const n = d.length,
        st = w / n,
        M = max || Math.max(...d.map((v) => (typeof v[1] === "number" ? v[1] : 1)));
      d.forEach(([t, v, c = P.orange, val], i) => {
        const e = num(q)(i);
        S.fade(cl(e * 3), () =>
          S.bar(x - w / 2 + (i + 0.5) * st, y, Math.min(110, st * 0.62), h, (v / M) * io(e), {
            fill: c,
            label: t,
            val,
          }),
        );
      });
      if (base)
        S.poly(
          [
            [x - w / 2 - 10, y + 2],
            [x + w / 2 + 10, y + 2],
          ],
          { w: 6, q: S.q(1, 0.6, 0.3) },
        );
    };
    // a map with two axes. gives back a function from (0..1, 0..1) to the screen
    S.plane = (x, y, w, h, { q = S.q(1, 0.8, 0.4), xl, yl } = {}) => {
      S.rule(x, y + h, x + w, y + h, { q, w: 6 });
      S.rule(x, y + h, x, y, { q, w: 6 });
      if (q > 0.02) {
        S.head(
          [
            [x + w - 40, y + h],
            [x + w + 12, y + h],
          ],
          q,
          P.ink,
          6,
        );
        S.head(
          [
            [x, y + 40],
            [x, y - 12],
          ],
          q,
          P.ink,
          6,
        );
      }
      if (xl) S.lab(xl, x + w / 2, y + h + 42, { size: 34, q });
      if (yl) S.at(x - 40, y + h / 2, () => S.lab(yl, 0, 0, { size: 34, q }), { rot: -PI / 2 });
      return (u, v) => [x + w * u, y + h * (1 - v)];
    };
    // a curve on a plane
    S.graphOf = (f, pl, { q = 1, col = P.orange, w = 12, n = 50, a = 0, b = 1 } = {}) =>
      S.poly(
        Array.from({ length: n + 1 }, (_, i) => {
          const u = lerp(a, b, i / n);
          return pl(u, f(u));
        }),
        { q, col, w },
      );
    // ---- a formula, read part by part. st: [cue or [cue,delay], parts or null, label, colour, shift]
    S.read = (
      id,
      {
        x = 745,
        y = 455,
        z = 168,
        cols = {},
        cue = 1,
        d = 0.2,
        order,
        st = [],
        ly = 735,
        ls = 46,
        a = 125,
        b = 1310,
        grow,
      } = {},
    ) => {
      z = Math.min(z, S.fitz(id, b - a - 30, 400));
      const M = Object.keys(S.texM(id).b)
          .filter((k) => k !== "all")
          .map(Number)
          .sort((i, j) => S.box(id, x, y, z, i).x - S.box(id, x, y, z, j).x),
        rk = (k) => (order || M).indexOf(k),
        B = (ks) => {
          const b = ks.map((k) => S.box(id, x, y, z, k)),
            x0 = Math.min(...b.map((v) => v.x)),
            x1 = Math.max(...b.map((v) => v.x + v.w));
          return (x0 + x1) / 2;
        };
      const first = {};
      if (grow) st.forEach(([c, ks]) => (ks || []).forEach((k) => (first[k] ??= c)));
      S.eq(id, x, y, z, {
        cols,
        q: (k) =>
          grow && first[k] !== undefined ? S.q(first[k], 0.5, 0.05) : S.q(cue, 0.55, d + Math.max(0, rk(k)) * 0.11),
        focus: [[1, null], ...st.map(([c, ks]) => [c, ks])],
      });
      st.forEach(([c, ks, t, f = P.ink, dx = 0], i) => {
        if (!t) return;
        const n = st[i + 1]?.[0] ?? null,
          v = S.win(c, n, 0.3, 0.3);
        if (v > 0)
          S.fade(v, () =>
            S.pin(
              t,
              (ks ? B(ks) : x) + dx,
              ly,
              { size: ls, fill: f, col: on(f), q: S.q(c, 0.5, 0.1) },
              a,
              Math.min(b, 1300),
            ),
          );
      });
    };
    // labels that pop up one under another: [cue,text,colour,delay]
    S.list = (l, x, y, { dy = 100, size = 44, al = "c" } = {}) =>
      l.forEach(([c, t, f = P.orange, d = 0.1], i) =>
        S.pill(t, x, y + i * dy, {
          size,
          fill: f,
          col: on(f),
          al,
          q: S.q(c, 0.5, d),
          rot: al === "c" ? [-0.02, 0.02, -0.015, 0.015][i % 4] : 0,
        }),
      );
    // cards side by side, each with a picture. l: [cue,title,line under it,colour,draw]
    S.side = (l, { y = 220, h = 560, x0 = 90, x1 = 1290, gap = 30, ps = 1, ty = 0.72, ts = 46 } = {}) => {
      const n = l.length,
        w = (x1 - x0 - gap * (n - 1)) / n,
        [tc, , , sh] = BG[S.sc.bg];
      l.forEach(([cue, t, sub, col = P.white, fn], i) => {
        const x = x0 + i * (w + gap),
          k = on(col);
        S.slot(x, y, w, h, { q: S.q(1, 0.5, 0.4 + i * 0.12) * (1 - S.q(cue)), col: tc, a: 0.4 });
        if (!S.on(cue)) return;
        S.layer(S.win(cue, null, 0.5), () => {
          S.card(x, y, w, h, { fill: col, q: S.e(cue) / 0.55, sh });
          S.at(x + w / 2, y + h * (sub ? 0.36 : 0.42), fn, { k: back(S.e(cue, 0.05) / 0.55) * ps });
          let z = ts;
          while (z > 20 && S.mw(t, z, F.h) > w - 36) z -= 1;
          S.txt(t, x + w / 2, y + h * (sub ? ty : 0.86), { size: z, f: F.h, col: k });
          if (sub) S.para(sub, x + w / 2, y + h * ty + h * 0.15, { size: 32, max: w - 44, col: k });
        });
      });
    };
    // a number that counts up or down
    S.count = (a, b, cue, dur = 1.5, d = 0, f = (v) => Math.round(v).toLocaleString("en-US")) =>
      f(lerp(a, b, S.q(cue, dur, d)));
    // ---- small pictures, all with the same ink outline. (x,y) is the middle, r about half the size
    const pl = (a, o = {}) => S.poly(a, { w: 0.09, ...o }),
      rr = (x, y, w, h, r, f) => {
        S.rr(x, y, w, h, r);
        S.fill(f, P.ink, 0.09);
      },
      ci = (x, y, r, f) => {
        ctx().beginPath();
        ctx().arc(x, y, r, 0, PI * 2);
        S.fill(f, P.ink, 0.09);
      },
      sh = (p, f) => {
        const c = ctx();
        c.beginPath();
        p.forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q)));
        c.closePath();
        S.fill(f, P.ink, 0.09);
      };
    S.ICO = {
      film: () => {
        rr(-0.9, -0.65, 1.8, 1.3, 0.16, P.lilac);
        sh(
          [
            [-0.25, -0.35],
            [-0.25, 0.35],
            [0.4, 0],
          ],
          P.white,
        );
      },
      book: () => {
        rr(-0.75, -0.85, 1.5, 1.7, 0.16, P.orange);
        rr(-0.45, -0.55, 0.9, 0.4, 0.08, P.cream);
        pl([
          [-0.45, 0.55],
          [0.45, 0.55],
        ]);
      },
      doc: () => {
        rr(-0.68, -0.88, 1.36, 1.76, 0.14, P.white);
        for (const y of [-0.45, -0.1, 0.25])
          pl([
            [-0.38, y],
            [0.38, y],
          ]);
        pl([
          [-0.38, 0.58],
          [0.1, 0.58],
        ]);
      },
      pill: () => {
        S.at(
          0,
          0,
          () => {
            rr(-0.95, -0.42, 1.9, 0.84, 0.42, P.white);
            ctx().save();
            S.rr(-0.95, -0.42, 0.95, 0.84, [0.42, 0, 0, 0.42]);
            S.fill(P.pink, P.ink, 0.09);
            ctx().restore();
          },
          { rot: -0.6 },
        );
      },
      flask: () => {
        sh(
          [
            [-0.25, -0.85],
            [0.25, -0.85],
            [0.25, -0.25],
            [0.8, 0.75],
            [-0.8, 0.75],
            [-0.25, -0.25],
          ],
          P.white,
        );
        sh(
          [
            [-0.5, 0.2],
            [0.5, 0.2],
            [0.8, 0.75],
            [-0.8, 0.75],
          ],
          P.sky,
        );
        pl([
          [-0.4, -0.85],
          [0.4, -0.85],
        ]);
      },
      car: () => {
        sh(
          [
            [-0.5, -0.12],
            [-0.32, -0.52],
            [0.32, -0.52],
            [0.55, -0.12],
          ],
          P.sky,
        );
        rr(-0.95, -0.14, 1.9, 0.52, 0.18, P.orange);
        ci(-0.5, 0.42, 0.24, P.white);
        ci(0.5, 0.42, 0.24, P.white);
      },
      cart: () => {
        pl([
          [-0.95, -0.65],
          [-0.65, -0.65],
          [-0.4, 0.3],
          [0.65, 0.3],
        ]);
        sh(
          [
            [-0.58, -0.4],
            [0.88, -0.4],
            [0.65, 0.12],
            [-0.45, 0.12],
          ],
          P.yellow,
        );
        ci(-0.25, 0.62, 0.16, P.white);
        ci(0.5, 0.62, 0.16, P.white);
      },
      pin: () => {
        rr(-0.62, -0.85, 1.24, 1.7, 0.2, P.pink);
        ci(0, -0.2, 0.34, P.white);
        pl([
          [-0.3, 0.5],
          [0.3, 0.5],
        ]);
      },
      gene: () => {
        pl(S.wave(-0.9, 0, 1.8, 0.42, 1, 30), { col: P.orange, w: 0.16 });
        pl(S.wave(-0.9, 0, 1.8, -0.42, 1, 30), { col: P.blue, w: 0.16 });
        for (const x of [-0.68, -0.45, -0.22, 0.22, 0.45, 0.68]) {
          const y = Math.sin(((x + 0.9) / 1.8) * PI * 2) * 0.42;
          pl(
            [
              [x, -y],
              [x, y],
            ],
            { w: 0.07 },
          );
        }
      },
      protein: () => {
        ci(-0.35, 0.1, 0.42, P.lilac);
        ci(0.3, -0.3, 0.46, P.pink);
        ci(0.35, 0.42, 0.36, P.sky);
      },
      star: () =>
        sh(
          Array.from({ length: 10 }, (_, i) => {
            const a = -PI / 2 + (i * PI) / 5,
              r = i % 2 ? 0.42 : 0.92;
            return [Math.cos(a) * r, Math.sin(a) * r];
          }),
          P.yellow,
        ),
      bug: () => {
        for (const y of [-0.3, 0.1, 0.5]) {
          pl([
            [-0.85, y - 0.12],
            [-0.4, y],
          ]);
          pl([
            [0.85, y - 0.12],
            [0.4, y],
          ]);
        }
        ctx().beginPath();
        ctx().ellipse(0, 0.12, 0.46, 0.62, 0, 0, PI * 2);
        S.fill(P.orange, P.ink, 0.09);
        ci(0, -0.55, 0.26, P.ink);
        pl([
          [0, -0.4],
          [0, 0.7],
        ]);
      },
      robot: () => {
        pl([
          [0, -0.6],
          [0, -0.9],
        ]);
        ci(0, -0.92, 0.1, P.orange);
        rr(-0.75, -0.6, 1.5, 1.25, 0.28, P.sky);
        ci(-0.3, -0.1, 0.15, P.white);
        ci(0.3, -0.1, 0.15, P.white);
        pl([
          [-0.3, 0.32],
          [0.3, 0.32],
        ]);
      },
      shield: () => {
        const c = ctx();
        c.beginPath();
        c.moveTo(0, -0.9);
        c.quadraticCurveTo(0.4, -0.6, 0.75, -0.6);
        c.quadraticCurveTo(0.75, 0.5, 0, 0.92);
        c.quadraticCurveTo(-0.75, 0.5, -0.75, -0.6);
        c.quadraticCurveTo(-0.4, -0.6, 0, -0.9);
        S.fill(P.sky, P.ink, 0.09);
        pl(
          [
            [-0.3, 0],
            [-0.05, 0.27],
            [0.36, -0.25],
          ],
          { w: 0.13 },
        );
      },
      chip: () => {
        for (const v of [-0.4, 0, 0.4]) {
          pl([
            [v, -0.9],
            [v, 0.9],
          ]);
          pl([
            [-0.9, v],
            [0.9, v],
          ]);
        }
        rr(-0.65, -0.65, 1.3, 1.3, 0.14, P.lilac);
        rr(-0.3, -0.3, 0.6, 0.6, 0.08, P.yellow);
      },
      disk: () => {
        const c = ctx();
        const e = (y, f) => {
          c.beginPath();
          c.ellipse(0, y, 0.7, 0.26, 0, 0, PI * 2);
          S.fill(f, P.ink, 0.09);
        };
        S.rr(-0.7, -0.6, 1.4, 1.2, 0);
        c.fillStyle = P.sky;
        c.fill();
        e(0.6, P.sky);
        c.fillStyle = P.sky;
        c.fillRect(-0.66, -0.6, 1.32, 1.16);
        pl([
          [-0.7, -0.6],
          [-0.7, 0.6],
        ]);
        pl([
          [0.7, -0.6],
          [0.7, 0.6],
        ]);
        e(-0.6, P.white);
      },
      clock: () => {
        ci(0, 0, 0.85, P.white);
        pl(
          [
            [0, -0.5],
            [0, 0],
            [0.36, 0.2],
          ],
          { w: 0.12 },
        );
      },
      dice: () => {
        rr(-0.72, -0.72, 1.44, 1.44, 0.26, P.white);
        for (const [x, y] of [
          [-0.34, -0.34],
          [0.34, -0.34],
          [0, 0],
          [-0.34, 0.34],
          [0.34, 0.34],
        ]) {
          ctx().beginPath();
          ctx().arc(x, y, 0.12, 0, PI * 2);
          S.fill(P.ink);
        }
      },
      city: () => {
        rr(-0.85, -0.2, 0.6, 1, 0.05, P.sky);
        rr(-0.2, -0.85, 0.62, 1.65, 0.05, P.pink);
        rr(0.45, -0.45, 0.45, 1.25, 0.05, P.yellow);
        for (const y of [-0.55, -0.2, 0.15])
          pl([
            [-0.02, y],
            [0.24, y],
          ]);
      },
      music: () => {
        ci(-0.42, 0.52, 0.27, P.orange);
        ci(0.42, 0.36, 0.27, P.orange);
        pl(
          [
            [-0.17, 0.5],
            [-0.17, -0.62],
            [0.67, -0.8],
            [0.67, 0.34],
          ],
          { w: 0.13 },
        );
      },
      heart: () => {
        const c = ctx();
        c.beginPath();
        c.moveTo(0, 0.8);
        c.bezierCurveTo(-1.5, -0.2, -0.7, -1.1, 0, -0.4);
        c.bezierCurveTo(0.7, -1.1, 1.5, -0.2, 0, 0.8);
        S.fill(P.pink, P.ink, 0.09);
      },
      lock: () => {
        ctx().beginPath();
        ctx().arc(0, -0.2, 0.42, PI, 0);
        S.fill(null, P.ink, 0.16);
        rr(-0.66, -0.2, 1.32, 1.05, 0.18, P.yellow);
        ci(0, 0.25, 0.12, P.ink);
        pl(
          [
            [0, 0.25],
            [0, 0.52],
          ],
          { w: 0.13 },
        );
      },
      cup: () => {
        rr(-0.62, -0.5, 1.05, 1.2, 0.16, P.white);
        ctx().beginPath();
        ctx().arc(0.45, 0.05, 0.28, -PI / 2, PI / 2);
        S.fill(null, P.ink, 0.12);
        pl([
          [-0.3, -0.72],
          [-0.22, -0.92],
        ]);
        pl([
          [0.05, -0.72],
          [0.13, -0.92],
        ]);
      },
      trophy: () => {
        sh(
          [
            [-0.5, -0.85],
            [0.5, -0.85],
            [0.36, 0.05],
            [-0.36, 0.05],
          ],
          P.yellow,
        );
        ctx().beginPath();
        ctx().arc(-0.5, -0.5, 0.28, PI / 2, PI * 1.5);
        S.fill(null, P.ink, 0.1);
        ctx().beginPath();
        ctx().arc(0.5, -0.5, 0.28, -PI / 2, PI / 2);
        S.fill(null, P.ink, 0.1);
        pl(
          [
            [0, 0.05],
            [0, 0.5],
          ],
          { w: 0.16 },
        );
        rr(-0.45, 0.5, 0.9, 0.3, 0.08, P.orange);
      },
      house: () => {
        rr(-0.6, -0.12, 1.2, 0.95, 0.05, P.cream);
        sh(
          [
            [-0.85, -0.08],
            [0, -0.85],
            [0.85, -0.08],
          ],
          P.orange,
        );
        rr(-0.18, 0.28, 0.36, 0.55, 0.04, P.blue);
      },
      chat: () => {
        sh(
          [
            [-0.3, 0.4],
            [-0.5, 0.9],
            [0.1, 0.45],
          ],
          P.white,
        );
        rr(-0.9, -0.72, 1.8, 1.18, 0.32, P.white);
        for (const x of [-0.42, 0, 0.42]) {
          ctx().beginPath();
          ctx().arc(x, -0.13, 0.1, 0, PI * 2);
          S.fill(P.ink);
        }
      },
      drop: () => {
        const c = ctx();
        c.beginPath();
        c.moveTo(0, -0.9);
        c.bezierCurveTo(0.3, -0.4, 0.7, 0, 0.7, 0.3);
        c.arc(0, 0.3, 0.7, 0, PI);
        c.bezierCurveTo(-0.7, 0, -0.3, -0.4, 0, -0.9);
        S.fill(P.sky, P.ink, 0.09);
      },
      mol: () => {
        const p = Array.from({ length: 6 }, (_, i) => [
          Math.cos(-PI / 2 + (i * PI) / 3) * 0.62,
          Math.sin(-PI / 2 + (i * PI) / 3) * 0.62,
        ]);
        sh(p, P.white);
        p.forEach((q, i) => ci(...q, 0.2, i === 1 ? P.orange : i === 4 ? P.blue : P.ink));
      },
      cross: () => {
        pl(
          [
            [-0.55, -0.55],
            [0.55, 0.55],
          ],
          { col: P.mp, w: 0.24 },
        );
        pl(
          [
            [0.55, -0.55],
            [-0.55, 0.55],
          ],
          { col: P.mp, w: 0.24 },
        );
      },
      check: () =>
        pl(
          [
            [-0.6, 0.05],
            [-0.15, 0.5],
            [0.65, -0.5],
          ],
          { col: P.ml, w: 0.24 },
        ),
      thumb: () => {
        sh(
          [
            [-0.2, -0.05],
            [0.12, -0.8],
            [0.4, -0.7],
            [0.3, -0.15],
            [0.8, -0.15],
            [0.66, 0.72],
            [-0.2, 0.72],
          ],
          P.yellow,
        );
        rr(-0.75, -0.1, 0.5, 0.86, 0.1, P.blue);
      },
    };
    S.ico = (k, x, y, r, { q = 1, rot = 0 } = {}) => {
      if (q <= 0) return;
      if (S.tb && r > 24) S.at(x, y, () => S.note1(-r * 0.8, -r * 0.8, r * 0.8, r * 0.8, "", { soft: 1 }));
      S.at(
        x,
        y,
        () => {
          if (r > 24) S.reg({ x: 0, y: 0, r: 0.9 });
          S.ICO[k]();
        },
        { k: r * back(q), rot },
      );
    };
  };
})(typeof window !== "undefined" ? window : globalThis);
