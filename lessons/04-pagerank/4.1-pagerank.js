LESSON(
  (() => {
    // a tiny web: News links to Blog and Shop, Blog links to Shop, Shop links to News
    const N = ["A", "B", "C"],
      OUT = { A: ["B", "C"], B: ["C"], C: ["A"] },
      BAR = { A: "#3F6BFF", B: "#FFC933", C: "#FF8FB3" },
      NM = { A: "News", B: "Blog", C: "Shop" };
    const step = (r) => {
      const n = { A: 0, B: 0, C: 0 };
      for (const i of N) for (const j of OUT[i]) n[j] += r[i] / OUT[i].length;
      return n;
    };
    const IT = [{ A: 1 / 3, B: 1 / 3, C: 1 / 3 }];
    for (let i = 0; i < 40; i++) IT.push(step(IT[i]));
    const two = (v) => v.toFixed(2);
    // a fixed random surf, so it looks the same every time
    const SURF = (() => {
      let p = "A",
        s = 20148;
      const r = [],
        c = { A: 0, B: 0, C: 0 };
      for (let i = 0; i < 4001; i++) {
        c[p]++;
        r.push([p, { ...c }]);
        s = (s * 48271) % 2147483647;
        const o = OUT[p];
        p = o[Math.floor((s / 2147483647) * o.length)];
      }
      return r;
    })();
    const EDG = [
        ["A", "B", 0.0],
        ["A", "C", -0.13],
        ["B", "C", 0.0],
        ["C", "A", -0.13],
      ],
      POS = { A: [-390, -145], B: [0, 145], C: [390, -145] },
      PW = 210;
    // the little web. It is one shared thing, so it glides from scene to scene
    const web = (S, x, y, k, o = {}) =>
      S.shared("web", x, y, k, () => {
        const L = {},
          Z = (n) => S.sPage(...POS[n], PW);
        EDG.forEach(([a, b, bd], i) => {
          const e = a + b,
            h = o.hl?.[e] || 0;
          L[e] = S.link(Z(a), Z(b), {
            bend: bd,
            arrow: 1,
            w: 7 + h * 4,
            q: o.q ? o.q(i) : 1,
            col: S.mix(S.P.ink, o.hc?.[e] || S.P.orange, h),
            alpha: 1 - (o.dim?.[e] || 0) * 0.78,
          });
        });
        N.forEach((n, i) =>
          S.page(...POS[n], PW, {
            label: NM[n],
            bar: BAR[n],
            q: o.pq ? o.pq(i) : 1,
            ring: o.ring?.[n]?.[0],
            rq: o.ring?.[n]?.[1],
            score: o.score?.[n],
            sa: o.sa ?? 1,
          }),
        );
        o.over?.(L);
      });
    const at = (x, y, k, n) => [x + POS[n][0] * k, y + POS[n][1] * k];
    // a big question mark: a number we do not know yet
    const ask = (S, t, x, y, [c, d]) => {
      S.lab(t, x, y - 100, { size: 54, q: S.q(c, 0.6, d) });
      S.at(
        x,
        y + 60,
        () => {
          S.circ(0, 0, 100, S.P.orange);
          S.txt("?", 0, 0, { size: 130, f: S.F.h, col: S.P.white });
        },
        { k: S.back(S.e(c, d + 0.3) / 0.6) },
      );
    };
    return {
      id: "4.1",
      tex: {
        rj: "\\t1{r}_{\\t2{j}}",
        ri: "r_i",
        di: "d_i",
        s: "\\mathop{\\t5{\\sum}}\\limits_{\\t6{i\\rightarrow j}}\\;\\t7{\\frac{\\t3{r_i}}{\\t4{d_i}}}",
        a: "\\t1{r_j}\\;\\t2{=}\\;\\mathop{\\t5{\\sum}}\\limits_{\\t6{i\\rightarrow j}}\\;\\t7{\\frac{\\t3{r_i}}{\\t4{d_i}}}",
        f: "\\t7{\\frac{\\t3{r_i}}{\\t4{d_i}}}",
        m: "\\t1{r}\\;\\t2{=}\\;\\t3{M}\\;\\t4{r}",
        M: "M",
        r: "r",
      },
      symbols: [
        { tex: "r_j", col: "#E0480E", say: "r sub j", mean: "the score of page j. The small j is a name tag" },
        { tex: "r_i", col: "#2456F5", say: "r sub i", mean: "the score of a page i that links to j" },
        { tex: "d_i", col: "#D42A68", say: "d sub i", mean: "how many links go out of page i" },
        {
          tex: "\\frac{r_i}{d_i}",
          col: "#2A2140",
          say: "r sub i over d sub i",
          mean: "the share of its score that i sends along each link",
        },
        { tex: "\\sum", col: "#7A45E6", say: "sum, or sigma", mean: "add them all up" },
        {
          tex: "i\\rightarrow j",
          col: "#7A45E6",
          say: "i links to j",
          mean: "which pages to add: every page i with a link to page j",
        },
        {
          tex: "M",
          col: "#7A45E6",
          say: "M",
          mean: "a table of shares. The column is the page that gives, the row is the page that gets",
        },
        { tex: "r", col: "#E0480E", say: "r", mean: "the list of all the scores, one per page" },
      ],
      scenes: [
        {
          name: "Which page comes first?",
          bg: "blue",
          chips: [["w1", "PageRank", "a score for how important a web page is"]],
          say: [
            "You search for something, [a]and thousands of web pages match. [b]Which one should come first?",
            "[w1]PageRank answers that. It was the big idea behind the early Google. [c]By the end of this lesson, you will be able to work it out by hand.",
          ],
          draw(S) {
            const { P } = S;
            S.pill("Lesson 4.1", 170, 230, { al: "l", fill: P.ink, size: 34, q: S.q(1, 0.5, 0.2) });
            S.title("*PageRank*", {
              x: 170,
              y: 375,
              size: 150,
              al: "l",
              mcol: P.yellow,
              col: P.white,
              mtext: P.ink,
              e: S.s - 0.2,
            });
            S.para("Which page matters most?", 170, 535, {
              size: 52,
              al: "l",
              max: 800,
              col: P.white,
              a: S.q(1, 0.6, 0.8),
            });
            const g = S.q("b", 0.7);
            for (let i = 0; i < 9; i++) {
              if (i === 4) continue;
              const x = 1050 + (i % 3) * 185,
                y = 250 + ((i / 3) | 0) * 190;
              S.layer(1 - g * 0.6, () =>
                S.page(x, y, 150, {
                  label: "?",
                  bar: [P.orange, P.yellow, P.pink, P.lilac][i % 4],
                  q: S.e(1, 0.5 + i * 0.09) / 0.5,
                }),
              );
            }
            S.page(1235, 440, S.lerp(150, 205, S.q("b", 0.7, 0.2)), {
              label: "",
              bar: P.orange,
              q: S.e(1, 0.86) / 0.5,
              ring: P.yellow,
              rq: S.q("b", 0.6, 0.3),
            });
            S.at(
              1235,
              454,
              () =>
                S.flip(
                  [
                    [1, "?"],
                    [["b", 0.3], "1"],
                  ],
                  (v) => S.txt(v, 0, 0, { size: v === "1" ? 86 : 60, f: S.F.h }),
                ),
              { k: S.back(S.e(1, 0.86) / 0.5) },
            );
            S.dot(830, 725, 0.95, {
              q: S.q(1, 0.7, 1.2),
              mood: [
                [1, "happy"],
                [2, "wow"],
                ["c", "joy"],
              ],
              look: [1, -0.6],
              R: [
                [1, [1.45, 0.5]],
                ["b", [1.4, -0.6]],
              ],
            });
            if (S.on("c"))
              S.bubble("By hand? Really?", 525, 745, { w: 380, size: 38, q: S.q("c", 0.6, 0.5), tail: [1, 0] });
          },
        },
        {
          name: "A tiny web",
          bg: "paper",
          chips: [
            ["e", "web graph", "pages are nodes, links are arrows"],
            ["w1", "link = vote", "a link says that the other page is worth a visit"],
          ],
          say: [
            "Here is a tiny web with only three pages. [e]Each page is a node. Each link is an edge with an arrow, from the page that has the link, to the page it opens.",
            "[l1]News links to Blog, and to Shop. [l2]Blog links to Shop. [l3]And Shop links back to News.",
            "[w1]Now think of a link as a vote. [v]When News links to Shop, it is saying: this page is worth a visit.",
            "Dot: So the page with the most links pointing at it wins?",
            "Almost. [f]But a vote from a famous page should count more than a vote from a page that nobody reads.",
          ],
          draw(S) {
            const { P } = S;
            S.titles([
              [1, "A tiny *web*"],
              [3, "A link is a *vote*", { mcol: P.orange, mtext: P.white }],
              [5, "Votes are not *equal*", { mcol: P.orange, mtext: P.white }],
            ]);
            const o = 1 - S.q(3, 0.5),
              hl = { AB: S.q("l1") * o, AC: S.q("l1") * o + S.win("v", 5), BC: S.q("l2") * o, CA: S.q("l3") * o };
            web(S, 680, 495, 1, {
              hl,
              pq: (i) => S.e(1, 0.5 + i * 0.2) / 0.5,
              q: (i) => S.q("e", 0.7, 1.2 + i * 0.45),
              over: (E) => {
                for (let k = 0; k < 3; k++)
                  S.packet(E.AC, S.e("v", 0.6 + k * 1.3) / 1.7, {
                    label: "vote",
                    fill: P.orange,
                    ink: P.white,
                    size: 34,
                  });
                if (S.on("f")) {
                  for (let k = 0; k < 2; k++) {
                    S.packet(E.AC, S.e("f", 0.2 + k * 2.3) / 2, {
                      label: "BIG vote",
                      fill: P.orange,
                      ink: P.white,
                      size: 46,
                    });
                    S.packet(E.BC, S.e("f", 2 + k * 2) / 1.7, { label: "vote", fill: P.sky, size: 26 });
                  }
                  S.doodle("spark", -520, -250, 38, P.yellow, { q: S.q("f") });
                  S.doodle("spark", -260, -262, 28, P.orange, { q: S.q("f", 0.5, 0.2) });
                  S.pill("famous", -390, -16, { size: 32, fill: P.yellow, col: P.ink, q: S.q("f", 0.5, 0.3) });
                  S.pill("hardly read", 0, 274, { size: 32, fill: P.sky, col: P.ink, q: S.q("f", 0.5, 2) });
                }
              },
            });
            S.dot(1432, 635, 1, {
              mood: [
                [1, "happy"],
                [4, "ask"],
                [5, "wow"],
              ],
              look: [-1, -0.4],
              L: [
                [1, [-1.45, 0.5]],
                ["v", [-1.4, -0.5]],
                [4, [-1.45, 0.5]],
              ],
            });
            S.show(
              [4, 0.1],
              5,
              () => S.bubble("Most links wins?", 1060, 780, { w: 400, size: 42, tail: [1, -0.2] }),
              0.45,
            );
          },
        },
        {
          name: "The rules",
          bg: "yellow",
          say: [
            "So here are the rules. [a]One. Every page has a score. The score says how important the page is.",
            "[b]Two. A page shares its score equally among its links. [b2]Say News has a score of twelve, and two links. Then it sends six to Blog, and six to Shop.",
            "[c]Three. The score of a page is everything it receives, added up. [c2]Shop gets six from News. It also gets all six from Blog, because Blog has only one link. So Shop has a score of twelve.",
          ],
          draw(S) {
            const { P } = S,
              b = { mcol: P.blue, mtext: P.white };
            S.titles([
              [1, "The *rules*", b],
              [2, "Share your score *equally*", b],
              [3, "Add up what you *get*", b],
            ]);
            S.card(90, 205, 1420, 610, { sh: "#E3A400" });
            const c = S.q("c"),
              bb = S.q("b") * (1 - c);
            web(S, 740, 505, 1.02, {
              sa: S.q("a", 0.5),
              score: {
                A: [
                  [1, "?"],
                  [["b2", 0.9], "12"],
                ],
                B: [
                  [1, "?"],
                  [["b2", 4.6], "6"],
                ],
                C: [
                  [1, "?"],
                  [["c2", 7], "12"],
                ],
              },
              hl: { AB: bb, AC: S.q("b"), BC: c },
              dim: { BC: bb, CA: S.q("b"), AB: c },
              over: (E) => {
                for (const e of ["AB", "AC"])
                  S.packet(E[e], S.e("b2", 2.8) / 1.9, { label: "6", size: 46, fill: P.orange, ink: P.white });
                S.packet(E.AC, S.e("c2", 0.2) / 1.9, { label: "6", size: 46, fill: P.orange, ink: P.white });
                S.packet(E.BC, S.e("c2", 2.2) / 1.9, { label: "6", size: 46, fill: P.orange, ink: P.white });
                S.pill("12 ÷ 2 = 6", -390, 72, { size: 48, fill: P.ink, q: S.q("b2", 0.6, 2) });
                S.pill("6 + 6 = 12", 390, 72, { size: 48, fill: P.ink, q: S.q("c2", 0.6, 5.6) });
              },
            });
            S.dot(1390, 690, 0.8, {
              mood: [
                [1, "happy"],
                ["b2", "think"],
                [["b2", 4.4], "happy"],
                [["c2", 5.8], "joy"],
              ],
              look: [-1, -0.5],
            });
          },
        },
        {
          name: "The score of a page",
          bg: "paper",
          say: [
            "Now let us write those rules as math. [a]We will build it slowly, one symbol at a time.",
            "[r1]We want the score of one page. Call that page {*j*|jay}. [r2]Its score is written {*r* sub *j*|r sub jay}. The small letter is only a name tag. It tells you whose score this is.",
          ],
          draw(S) {
            const { P } = S;
            S.titles([
              [1, "The rules, as *math*", { mcol: P.orange, mtext: P.white }],
              ["r1", "The score of *one* page", { mcol: P.orange, mtext: P.white }],
            ]);
            const j = S.win("r1", null);
            web(S, 470, 455, 0.84, {
              score: { A: "?", B: "?", C: "?" },
              ring: { C: [P.orange, j] },
              over: () =>
                S.pill("page j", POS.C[0], POS.C[1] - 140, { size: 52, fill: P.orange, q: S.q("r1", 0.6, 2.6) }),
            });
            S.card(930, 225, 560, 560, { q: S.e(1, 0.5) / 0.6 });
            S.show(1, ["r1", 0.3], () => {
              S.pill("share equally", 1210, 440, { size: 46, fill: P.ink, q: S.q(1, 0.6, 0.6), rot: -0.03 });
              S.pill("add up what you get", 1210, 570, { size: 46, fill: P.blue, q: S.q(1, 0.6, 1.3), rot: 0.02 });
            });
            S.show(["r1", 0.3], ["r2", 0.1], () => ask(S, "its score", 1210, 515, ["r1", 0.5]));
            const a = at(470, 455, 0.84, "C");
            S.fly("?", [a[0], a[1] + 42], [1190, 440], S.e("r2", -0.1) / 1.2, { size: 44 });
            S.eq("rj", 1200, 440, 330, { cols: { 1: P.mo, 2: P.mb }, q: (k) => S.q("r2", 0.6, k === 1 ? 0.8 : 1.9) });
            if (S.on("r2")) {
              const r = S.box("rj", 1200, 440, 330, 1),
                b = S.box("rj", 1200, 440, 330, 2);
              S.pill("score", r.cx - 20, 690, { size: 46, fill: P.orange, q: S.q("r2", 0.6, 1.2), rot: -0.02 });
              S.pill("of page j", b.cx + 70, 690, { size: 46, fill: P.blue, q: S.q("r2", 0.6, 2.3), rot: 0.02 });
            }
            S.dot(790, 735, 0.72, {
              mood: [
                [1, "happy"],
                ["r2", "wow"],
                [["r2", 4], "happy"],
              ],
              look: [0.6, -0.6],
              R: [
                [1, [1.45, 0.5]],
                ["r2", [1.35, -0.75]],
                [
                  ["r2", 4],
                  [1.45, 0.5],
                ],
              ],
            });
          },
        },
        {
          name: "Its score and its links",
          bg: "yellow",
          say: [
            "[ri]Now take a page that links to {*j*|jay}. Call it {*i*|eye}. Its own score is {*r* sub *i*|r sub eye}. [di]And {*d* sub *i*|d sub eye} counts how many links go out of page {*i*|eye}.",
          ],
          draw(S) {
            const { P } = S,
              b = { mcol: P.blue, mtext: P.white };
            S.titles([
              [1, "A page that *links* to it", b],
              ["di", "Count its *links*", b],
            ]);
            S.card(90, 205, 1420, 610, { sh: "#E3A400", q: S.e(1) / 0.6 });
            const i = S.win(1, null),
              d = S.q("di", 0.6, 0.3);
            web(S, 520, 505, 0.76, {
              score: { A: "?", B: "?", C: "?" },
              ring: { A: [P.blue, i] },
              hl: { AC: Math.max(S.q(1, 0.6, 0.6), d), AB: d },
              hc: { AC: S.mix(P.blue, P.mp, d), AB: P.mp },
              dim: { BC: i, CA: i },
              over: (E) => {
                S.pill("page j", POS.C[0], POS.C[1] - 140, { size: 52, fill: P.orange });
                S.pill("page i", POS.A[0], POS.A[1] - 140, { size: 52, fill: P.blue, q: S.q(1, 0.6, 1.8) });
                const n = (e, t, w) => {
                  const p = S.along(E[e], 0.5);
                  S.pill(t, p[0], p[1], { size: 46, fill: P.mp, q: S.q("di", 0.5, w) });
                };
                n("AC", "1", 1.4);
                n("AB", "2", 2);
              },
            });
            const t = S.time("di") - S.time(1),
              a = at(520, 505, 0.76, "A");
            S.fly("?", [a[0], a[1] + 42], [1080, 390], (S.e(1) - t * 0.62) / 1.2, { size: 44, fill: P.blue });
            const ri = S.io((S.e(1) - t * 0.62 - 0.9) / 0.6);
            if (ri > 0) {
              S.at(1090, 390, () => S.tex("ri", 0, 0, 230, { col: P.mb }), { k: S.back(ri), a: S.cl(ri * 3) });
              S.pill("its score", 1340, 390, {
                size: 46,
                fill: P.blue,
                q: S.io((S.e(1) - t * 0.62 - 1.4) / 0.6),
                rot: 0.02,
              });
            }
            if (S.on("di")) {
              const q = S.q("di", 0.6, 0.2);
              S.at(1090, 635, () => S.tex("di", 0, 0, 230, { col: P.mp }), { k: S.back(q), a: S.cl(q * 3) });
              S.pill("its links", 1340, 635, { size: 46, fill: P.mp, q: S.q("di", 0.6, 0.8), rot: -0.02 });
            }
            S.dot(790, 718, 0.66, {
              mood: [
                [1, "think"],
                ["di", "happy"],
              ],
              look: [
                [1, [-0.8, -0.5]],
                ["di", [0.5, -0.6]],
              ],
            });
          },
        },
        {
          name: "One share",
          bg: "paper",
          say: [
            "[fr]Put one over the other, and you get a division. Score, divided by number of links. That is the share page {*i*|eye} sends along each link.",
          ],
          draw(S) {
            const { P } = S;
            S.title("One link carries one *share*", { mcol: P.orange, mtext: P.white });
            web(S, 470, 470, 0.84, {
              score: { A: "?", B: "?", C: "?" },
              hl: { AC: 1, AB: 1 },
              hc: { AC: P.orange, AB: P.orange },
              dim: { BC: 1, CA: 1 },
              ring: { A: [P.blue, 1] },
              over: (E) => {
                S.pill("page j", POS.C[0], POS.C[1] - 140, { size: 52, fill: P.orange });
                S.pill("page i", POS.A[0], POS.A[1] - 140, { size: 52, fill: P.blue });
                for (let k = 0; k < 2; k++)
                  for (const e of ["AC", "AB"])
                    S.packet(E[e], S.e("fr", 3.7 + k * 1.9) / 1.7, {
                      label: "share",
                      fill: P.orange,
                      ink: P.white,
                      size: 42,
                    });
              },
            });
            S.card(930, 225, 560, 560, { q: S.e(1, 0.3) / 0.6 });
            S.eq("f", 1210, 500, 184, {
              cols: { 3: P.mb, 4: P.mp },
              q: (k) => (k === 3 ? S.q("fr", 0.6, 0.3) : k === 7 ? S.q("fr", 0.5, 1) : S.q("fr", 0.6, 1.4)),
            });
            S.pill("one share", 1210, 228, { size: 42, fill: P.ink, q: S.q("fr", 0.6, 4) });
            S.lab("score ÷ links", 1210, 735, { size: 50, q: S.q("fr", 0.6, 2.6) });
            S.dot(790, 735, 0.72, {
              mood: [
                [1, "happy"],
                [["fr", 4], "joy"],
              ],
              look: [
                [1, [0.6, -0.6]],
                [
                  ["fr", 4],
                  [-0.6, -0.7],
                ],
              ],
            });
          },
        },
        {
          name: "Add up the shares",
          bg: "pink",
          say: [
            "[sg]This tall letter is the Greek letter sigma. It only means: add them all up. [ij]And the small text under it tells you what to add. Every page {*i*|eye} that has a link to page {*j*|jay}.",
          ],
          draw(S) {
            const { P } = S,
              b = { mcol: P.ink, mtext: P.white };
            S.titles([
              [1, "*Add* up the shares", b],
              ["ij", "*Which* shares?", b],
            ]);
            S.card(90, 205, 1420, 610, { sh: "#F06E98", q: S.e(1) / 0.6 });
            const o = S.q(1, 0.8, 0.5);
            web(S, 520, 505, 0.76, {
              score: { A: "?", B: "?", C: "?" },
              hl: { AC: o, BC: o },
              hc: { AC: P.orange, BC: P.orange },
              dim: { AB: o, CA: o },
              ring: { C: [P.orange, o] },
              over: (E) => {
                S.pill("page j", POS.C[0], POS.C[1] - 140, { size: 52, fill: P.orange });
                for (let k = 0; k < 7; k++)
                  for (const e of ["AC", "BC"])
                    S.packet(E[e], S.e(1, 1.6 + k * 2.3) / 2, {
                      label: "share",
                      fill: P.orange,
                      ink: P.white,
                      size: 42,
                    });
                S.pill("page i", POS.A[0], POS.A[1] - 140, { size: 52, fill: P.blue, q: S.q("ij", 0.6, 3) });
                S.pill("page i", POS.B[0] - 210, POS.B[1], { size: 52, fill: P.blue, q: S.q("ij", 0.6, 3.4) });
              },
            });
            S.eq("s", 1220, 440, 150, {
              cols: { 3: P.mb, 4: P.mp, 5: P.ml, 6: P.ml },
              q: (k) => (k === 5 ? S.q("sg", 0.6, 0.4) : k === 6 ? S.q("ij", 0.6, 0.4) : S.q(1, 0.6, 0.2)),
              focus: [
                [1, null],
                ["sg", [5]],
                ["ij", [6]],
                [["ij", 4.4], null],
              ],
            });
            S.show(["sg", 1.8], ["ij", 0.1], () =>
              S.pill("add them all up", 1220, 705, { size: 46, fill: P.ml, q: S.q("sg", 0.6, 1.9), rot: -0.02 }),
            );
            S.pill("pages that link to j", 1220, 705, { size: 46, fill: P.ml, q: S.q("ij", 0.6, 2.2), rot: 0.02 });
            S.dot(800, 718, 0.66, {
              mood: [
                [1, "wow"],
                [["sg", 2], "happy"],
                ["ij", "think"],
                [["ij", 4], "joy"],
              ],
              look: [
                [1, [0.6, -0.6]],
                [
                  ["ij", 2],
                  [-0.7, -0.5],
                ],
              ],
            });
          },
        },
        {
          name: "The whole formula",
          bg: "blue",
          chips: [["w1", "flow equation", "a page's score is the sum of the shares that arrive over its links"]],
          say: [
            "[rd]So, read it aloud. [x1]The score of page {*j*|jay} [x2]is the sum, [x3]over every page {*i*|eye} that links to {*j*|jay}, [x4]of the score of {*i*|eye}, [x5]divided by how many links {*i*|eye} has. [w1]This is called the flow equation, because score flows along the links.",
          ],
          draw(S) {
            const { P } = S;
            S.title("The whole *formula*", { col: P.white, mcol: P.yellow, mtext: P.ink });
            S.card(90, 205, 1420, 610, { sh: "#2C50D0", q: S.e(1) / 0.6 });
            const Z = 168,
              X = 745,
              Y = 455,
              B = (k) => S.box("a", X, Y, Z, k);
            S.eq("a", X, Y, Z, {
              cols: { 1: P.mo, 3: P.mb, 4: P.mp, 5: P.ml, 6: P.ml },
              q: (k) => S.q(1, 0.6, 0.2 + { 1: 0, 2: 0.12, 5: 0.24, 6: 0.36, 3: 0.48, 7: 0.6, 4: 0.72 }[k]),
              focus: [
                [1, null],
                ["x1", [1]],
                ["x2", [2, 5]],
                ["x3", [6]],
                ["x4", [3]],
                ["x5", [4, 7]],
                [["x5", 2], null],
              ],
            });
            // one short label at a time, under the part that is being read
            [
              ["x1", "x2", "the score of page j", 1, P.orange, 40],
              ["x2", "x3", "is the sum", 5, P.ml, 0],
              ["x3", "x4", "every page i that links to j", 6, P.ml, 0],
              ["x4", "x5", "the score of i", 3, P.blue, 0],
              ["x5", ["x5", 2.1], "its links", 4, P.mp, 0],
            ].forEach(([a, b, t, k, f, dx]) => {
              const v = S.win(a, b, 0.3, 0.3);
              if (v > 0) S.fade(v, () => S.pin(t, B(k).cx + dx, 735, { size: 46, fill: f, q: S.q(a, 0.5) }));
            });
            S.pill("add up the shares", X, 735, { size: 46, fill: P.ink, q: S.q("x5", 0.6, 2.5) });
            S.dot(1412, 700, 0.66, {
              mood: [
                [1, "happy"],
                ["x5", "joy"],
              ],
              look: [-0.8, -0.5],
              L: [
                [1, [-1.45, 0.5]],
                [
                  ["x5", 2],
                  [-1.35, -0.8],
                ],
              ],
            });
          },
        },
        {
          name: "Try it with numbers",
          bg: "lilac",
          say: [
            "Let us try it with real numbers. [a]Say News has a score of zero point four, and Blog has zero point two. We want the score of Shop.",
            "[b]First question: who links to Shop? [b2]Follow the arrows backwards. News does, and Blog does. So we add two shares.",
            "[c]News. Its score is zero point four, and it has two links. Zero point four divided by two is zero point two.",
            "[d]Blog. Its score is zero point two, and it has only one link. Zero point two divided by one is zero point two.",
            "[e]Add the two shares, and we get zero point four. That is the score of Shop.",
            "Dot: But who told us the scores of News and Blog?",
          ],
          draw(S) {
            const { P } = S;
            S.titles([[1, "What is the score of *Shop?*", { mcol: P.ink, mtext: P.white }]]);
            S.card(90, 205, 1420, 610, { sh: "#8E70E0", q: S.e(1) / 0.6 });
            const X = 505,
              Y = 468,
              K = 0.75,
              hb = S.q("b2"),
              c1 = S.win("c", "d"),
              d1 = S.win("d", "e"),
              xs = 1165,
              xe = 1275,
              xv = 1395,
              y1 = 325,
              y2 = 505,
              y3 = 705,
              pA = at(X, Y, K, "A"),
              pB = at(X, Y, K, "B");
            // numbers travel behind the pages, so they never cover a word
            S.fly("0.4", [pA[0], pA[1] + 40], [xs, y1 - 44], S.e("c", 1.3) / 1.2, { size: 42, up: -70 });
            S.fly("0.2", [pB[0], pB[1] + 40], [xs, y2 - 44], S.e("d", 1.3) / 1.2, { size: 42, up: 0 });
            web(S, X, Y, K, {
              score: {
                A: [
                  [1, "?"],
                  [["a", 0.8], "0.4"],
                ],
                B: [
                  [1, "?"],
                  [["a", 2.8], "0.2"],
                ],
                C: [
                  [1, "?"],
                  [["e", 3.4], "0.4"],
                ],
              },
              hl: { AC: hb, BC: hb },
              dim: { AB: hb, CA: hb },
              ring: { A: [P.yellow, c1], B: [P.yellow, d1], C: [P.orange, S.win("b", "c") + S.win(["e", 3], 6)] },
              over: (E) => {
                S.packet(E.AC, S.e("c", 5.4) / 1.6, { label: "0.2", size: 44, fill: P.orange, ink: P.white });
                S.packet(E.BC, S.e("d", 5.4) / 1.6, { label: "0.2", size: 44, fill: P.orange, ink: P.white });
              },
            });
            S.show([1, 1], ["b2", 1.2], () => {
              ask(S, "score of Shop", 1220, 510, [1, 1.2]);
            });
            S.show(["b2", 1.6], ["c", -0.1], () => {
              S.pill("share from News", 1220, 410, { size: 50, fill: P.blue, q: S.q("b2", 0.5, 1.8) });
              S.lab("+", 1220, 510, { size: 80, q: S.q("b2", 0.4, 2.6) });
              S.pill("share from Blog", 1220, 610, { size: 50, fill: P.yellow, col: P.ink, q: S.q("b2", 0.5, 3) });
            });
            const row = (cue, y, who, s, d, v, f, col, off) => {
              if (!S.on(cue)) return;
              S.fade(1 - off * 0.62, () => {
                S.pill(who, 1000, y, { size: 42, fill: f, col, q: S.q(cue, 0.5) });
                S.lab(s, xs, y - 44, { size: 74, col: P.mb, q: S.q(cue, 0.4, 2.4) });
                S.rule(xs - 66, y, xs + 66, y, { q: S.q(cue, 0.4, 3), w: 8 });
                S.lab(d, xs, y + 50, { size: 74, col: P.mp, q: S.q(cue, 0.4, 3.4) });
                S.lab("=", xe, y, { size: 70, q: S.q(cue, 0.3, 4.6) });
                S.lab(v, xv, y, { size: 88, q: S.q(cue, 0.5, 5) });
              });
            };
            const both = S.win("e", null);
            row("c", y1, "News", "0.4", "2", "0.2", P.blue, P.white, d1);
            row("d", y2, "Blog", "0.2", "1", "0.2", P.yellow, P.ink, 0);
            if (S.on("e")) {
              S.rule(930, y3 - 96, 1470, y3 - 96, { q: S.q("e", 0.6), w: 6 });
              S.lab("0.2 + 0.2 =", 1110, y3, { size: 74, q: S.q("e", 0.5, 0.4) });
              S.pill("0.4", xv, y3, { size: 84, fill: P.orange, padx: 0.35, q: S.q("e", 0.6, 1.9) });
              S.doodle("spark", 1488, y3 - 66, 28, P.yellow, { q: S.q("e", 0.5, 2.5) });
            }
            S.dot(210, 712, 0.68, {
              mood: [
                [1, "happy"],
                ["b", "think"],
                ["c", "happy"],
                ["e", "joy"],
                [6, "ask"],
              ],
              look: [0.7, -0.7],
            });
            S.show([6, 0.1], [7, -1.65], () =>
              S.bubble("Who told us those scores?", 560, 722, { w: 440, size: 38, tail: [-1, -0.1] }),
            );
          },
        },
        {
          name: "Guess, improve, repeat",
          bg: "paper",
          chips: [["g", "power iteration", "guess the scores, improve them, and repeat until they settle"]],
          say: [
            "Good catch. Nobody did. We do not know them yet. [a]So we start with a fair guess. Three pages, so each one gets a third.",
            "[b]Now use the formula on all three pages at once. The scores move. [c]Those are better guesses, so use the formula again. [d]And again. And again.",
            "[e]After a while, the numbers stop moving. News has zero point four, Blog has zero point two, and Shop has zero point four. [f]Those are the PageRank scores.",
            "[g]This is called power iteration. It is a big name for a simple habit. You guess. You improve. You repeat.",
            "[h]One nice thing. The scores always add up to one. Score is passed around, but never lost.",
          ],
          draw(S) {
            const { P } = S,
              b = { mcol: P.blue, mtext: P.white };
            S.titles([
              [1, "Start with a *guess*", b],
              ["e", "The numbers *settle*", b],
              ["g", "Guess, improve, *repeat*", b],
            ]);
            // which round are we in? A number that only ever moves forward, smoothly
            const t4 = S.time("d"),
              t5 = S.time("e") + 1.2,
              r = S.q("b", 1.1, 1.5) + S.q("c", 1.1, 2) + S.cl((S.t - t4 - 0.2) / (t5 - t4)) * 16,
              i = Math.min(20, Math.floor(r)),
              val = (n) => S.lerp(IT[i][n], IT[i + 1][n], S.io(r - i));
            const sc = Object.fromEntries(N.map((n) => [n, two(val(n))]));
            const on = S.q("a", 0.5);
            web(S, 470, 455, 0.84, {
              score: Object.fromEntries(
                N.map((n) => [
                  n,
                  [
                    [1, "?"],
                    ["a", sc[n]],
                  ],
                ]),
              ),
              over: (E) => {
                for (const e in E) {
                  const n = OUT[e[0]].length;
                  S.packet(E[e], S.e("b", 0.1) / 1.5, { label: two(IT[0][e[0]] / n), size: 30 });
                  S.packet(E[e], S.e("c", 0.6) / 1.5, { label: two(IT[1][e[0]] / n), size: 30 });
                  for (let k = 0; k < 4; k++) S.packet(E[e], S.e("d", 0.2 + k * 0.85) / 1.2, { r: 26 });
                }
              },
            });
            S.card(930, 225, 560, 560, { q: S.e(1, 0.5) / 0.6 });
            S.fade(S.q(1, 0.5, 0.8), () => {
              N.forEach((n, j) =>
                S.bar(1035 + j * 175, 700, 112, 700, val(n) * on, {
                  fill: BAR[n],
                  label: NM[n],
                  val: [
                    [1, "?"],
                    ["a", two(val(n))],
                  ],
                }),
              );
              S.poly(
                [
                  [965, 702],
                  [1455, 702],
                ],
                { w: 6 },
              );
            });
            S.fade(S.win(["b", 1.7], null), () =>
              S.flip(
                [
                  [1, "round " + Math.max(1, Math.min(17, Math.round(r)))],
                  ["e", "settled"],
                ],
                (v) => S.pill(v, 1210, 275, { size: 36, fill: v === "settled" ? P.orange : P.ink }),
              ),
            );
            S.doodle("spark", 915, 235, 46, P.yellow, { q: S.q("f") });
            S.doodle("spark", 1500, 520, 34, P.orange, { q: S.q("f", 0.5, 0.2) });
            S.pill("0.4 + 0.2 + 0.4 = 1", 400, 770, { size: 44, fill: P.yellow, col: P.ink, q: S.q("h", 0.6, 1) });
            S.dot(790, 735, 0.72, {
              mood: [
                [1, "happy"],
                ["b", "think"],
                ["e", "joy"],
                ["g", "happy"],
                ["h", "joy"],
              ],
              look: [
                [1, [0.6, -0.6]],
                ["g", [-0.4, -0.6]],
              ],
              L: [
                [1, [-1.45, 0.5]],
                ["f", [-1.3, -0.9]],
                ["g", [-1.45, 0.5]],
              ],
              R: [
                [1, [1.45, 0.5]],
                ["f", [1.3, -0.9]],
                ["g", [1.45, 0.5]],
              ],
            });
          },
        },
        {
          name: "All the shares in one table",
          bg: "blue",
          chips: [
            ["w1", "stochastic matrix M", "a table where every column adds up to one"],
            ["w2", "eigenvector", "a list that the matrix only rescales. Here it does not change at all"],
          ],
          say: [
            "The real web has billions of pages. So we store all the shares in one table. [a]A table of numbers like this is called a matrix. We name it M.",
            "Think of a small spreadsheet. [c1]The column says who gives. The News column gives one half, that is zero point five, to Blog, and the same to Shop. [c2]The Blog column gives everything to Shop. [c3]The Shop column gives everything to News. [w1]Every column adds up to one, so this is called a stochastic matrix.",
            "[r]Next to it, we stack the three scores into a list. We call that list r.",
            "[x]To multiply the table by the list, take one row. Match its numbers with the list, multiply each pair, and add. [y]For the Shop row, that is one half times zero point four, [y2]plus one times zero point two, [y3]plus zero times zero point four. [z]Again, we get zero point four.",
            "[m]So the whole method fits in one tiny line: {*r* = *M* *r*|r equals M times r}. [m2]In words: share out all the scores, add up what arrives, and you get the same scores back. Everything is in balance. We met such a list in lesson two point one. [w2]It is an eigenvector. Here it belongs to the eigenvalue one.",
          ],
          draw(S) {
            const { P } = S,
              o = { col: P.white, mcol: P.yellow, mtext: P.ink };
            S.titles([
              [1, "All the shares in one *table*", o],
              ["m", "The whole method in *one* line", o],
            ]);
            S.card(90, 205, 1420, 610, { sh: "#2C50D0", q: S.e(1) / 0.6 });
            S.show(
              1,
              "m",
              () => {
                const w = 138,
                  h = 118,
                  x0 = 330,
                  y0 = 325,
                  M = [
                    ["0", "0", "1"],
                    ["0.5", "0", "0"],
                    ["0.5", "1", "0"],
                  ],
                  cq = ["c1", "c2", "c3"],
                  CX = (j) => x0 + (j + 0.5) * w,
                  CY = (i) => y0 + (i + 0.5) * h,
                  F = [P.blue, P.yellow, P.pink],
                  T = [P.white, P.ink, P.ink];
                const cu = (i) =>
                    i === 0
                      ? S.win("y", "y2", 0.4, 0.4)
                      : i === 1
                        ? S.win("y2", "y3", 0.4, 0.4)
                        : S.win("y3", "z", 0.4, 0.4),
                  hc = (j) => (j === 0 ? S.win("c1", "c2") : j === 1 ? S.win("c2", "c3") : S.win("c3", "r")),
                  row = S.win(["x", 1.2], null),
                  old = S.q(["x", 1.2], 0.5);
                N.forEach((n, j) => {
                  S.pill(NM[n], CX(j), y0 - 46, {
                    size: 34,
                    fill: F[j],
                    col: T[j],
                    padx: 0.55,
                    q: S.q(1, 0.5, 1.6 + j * 0.12),
                  });
                  S.pill(NM[n], x0 - 84, CY(j), {
                    size: 34,
                    fill: F[j],
                    col: T[j],
                    padx: 0.55,
                    q: S.q(1, 0.5, 2 + j * 0.12),
                  });
                  M.forEach((r, i) => {
                    const now = i === 2 ? 1 : 1 - old * 0.6;
                    S.fade(now, () => {
                      S.cell("", CX(j), CY(i), w - 12, h - 12, {
                        q: S.q(1, 0.5, 1.2 + (i + j) * 0.1),
                        hot: Math.max(hc(j) * 0.45, i === 2 ? cu(j) : 0),
                        lw: 5,
                      });
                      if (S.on(cq[j]))
                        S.lab(r[j], CX(j), CY(i), {
                          size: 58,
                          col: r[j] === "0" ? P.mg : P.ink,
                          q: S.q(cq[j], 0.5, (r[j] !== "0" ? 1.6 : 0.3) + i * 0.35),
                        });
                    });
                  });
                });
                S.show(["c1", 0.1], "r", () =>
                  S.lab("gives →", x0 - 84, y0 - 46, { size: 34, q: S.q("c1", 0.6, 0.1) }),
                );
                if (S.on("a")) S.fade(S.q("a", 0.5, 1.6), () => S.tex("M", CX(1), y0 + 3 * h + 48, 74, { col: P.ml }));
                // the same shares on the little web: a column is what leaves a page
                S.show(1, "r", () => {
                  const g1 = hc(0),
                    g2 = hc(1),
                    g3 = hc(2);
                  web(S, 1165, 455, 0.62, {
                    hl: { AB: g1, AC: g1, BC: g2, CA: g3 },
                    over: (E) => {
                      const p = (e, q, d, t) =>
                        S.packet(E[e], S.e(q, d) / 2.2, { label: t, size: 58, fill: P.orange, ink: P.white });
                      p("AB", "c1", 2, "0.5");
                      p("AC", "c1", 4, "0.5");
                      p("BC", "c2", 0.6, "1");
                      p("CA", "c3", 0.4, "1");
                    },
                  });
                });
                const rx = 890;
                if (S.on("r")) {
                  ["0.4", "0.2", "0.4"].forEach((v, i) => {
                    S.cell("", rx, CY(i), w - 12, h - 12, { q: S.q("r", 0.5, i * 0.15), hot: cu(i), lw: 5 });
                    S.lab(v, rx, CY(i), { size: 58, col: P.mo, q: S.q("r", 0.5, 0.6 + i * 0.3) });
                  });
                  S.fade(S.q("r", 0.5, 2.4), () => S.tex("r", rx, y0 + 3 * h + 48, 74, { col: P.mo }));
                }
                if (S.on("x")) {
                  S.lab("×", 786, CY(1), { size: 74, q: S.q("x", 0.4) });
                  [
                    ["y", "0.5 × 0.4 = 0.2", "y2"],
                    ["y2", "1 × 0.2 = 0.2", "y3"],
                    ["y3", "0 × 0.4 = 0", "z"],
                  ].forEach(
                    ([c, t, n], i) =>
                      S.on(c) &&
                      S.fade(1 - S.q(n, 0.5) * 0.55, () =>
                        S.lab(t, 1010, y0 + 20 + i * 92, { size: 60, al: "l", q: S.q(c, 0.6, 0.3) }),
                      ),
                  );
                  if (S.on("z")) {
                    S.rule(1010, y0 + 268, 1470, y0 + 268, { q: S.q("z", 0.5), w: 6 });
                    S.pill("0.4", 1120, y0 + 352, { size: 78, fill: P.orange, padx: 0.35, q: S.q("z", 0.6, 0.5) });
                  }
                }
              },
              0.4,
              0.5,
            );
            if (S.on("m")) {
              const Z = 222,
                X = 690,
                Y = 440;
              S.eq("m", X, Y, Z, {
                cols: { 1: P.mo, 3: P.ml, 4: P.mo },
                q: (k) => S.q("m", 0.6, k * 0.2),
                focus: [
                  ["m", null],
                  ["m2", [4]],
                  [["m2", 1.4], [3]],
                  [["m2", 3.6], [1]],
                  [["m2", 5.6], null],
                ],
              });
              [
                [0.2, 1.4, "take all the scores", 4, P.orange],
                [1.5, 3.6, "share out, and add up", 3, P.ml],
                [3.7, 5.6, "the same scores again", 1, P.orange],
              ].forEach(([a, b, t, k, f]) => {
                const v = S.win(["m2", a], ["m2", b], 0.3, 0.3);
                if (v > 0)
                  S.fade(v, () =>
                    S.pin(t, S.box("m", X, Y, Z, k).cx, 645, { size: 46, fill: f, q: S.q("m2", 0.5, a) }, 125, 1270),
                  );
              });
              S.pill("in balance", X, 645, { size: 46, fill: P.ink, q: S.q("m2", 0.6, 5.9) });
            }
            S.dot(1405, 712, 0.68, {
              mood: [
                [1, "wow"],
                [2, "happy"],
                ["x", "think"],
                ["z", "joy"],
                ["m", "wow"],
                ["m2", "joy"],
              ],
              look: [-0.8, -0.5],
              L: [
                [1, [-1.45, 0.5]],
                ["m", [-1.35, -0.8]],
              ],
            });
          },
        },
        {
          name: "The random surfer",
          bg: "lilac",
          chips: [
            ["a", "random surfer", "somebody who clicks random links forever"],
            ["w1", "stationary distribution", "the chances that no longer change from step to step"],
          ],
          say: [
            "Here is another way to see it. [a]Dot is surfing the web. On every page, Dot clicks a random link, and keeps going.",
            "[b]Now count the visits. [c]After thousands of clicks, Dot spent about forty percent of the time on News, twenty percent on Blog, and forty percent on Shop.",
            "[d]The same numbers! [w1]So the PageRank of a page is the chance of finding a random surfer on it. These chances no longer change from click to click. They are called the stationary distribution.",
          ],
          draw(S) {
            const { P } = S;
            S.titles([
              [1, "The random *surfer*"],
              ["d", "Rank = *chance* of a visit"],
            ]);
            S.card(90, 215, 860, 600, { sh: "#8E70E0", q: S.e(1) / 0.6 });
            S.card(990, 215, 520, 600, { sh: "#8E70E0", q: S.e(1, 0.15) / 0.6 });
            // Dot's trip: calm hops that slowly get quicker, then a gentle stop. The place depends only on the time.
            const u = Math.max(0, S.e("a", 0.4)),
              tb = S.time("b") - S.time("a") - 0.4,
              ph = (v) => {
                const x = Math.max(0, v - tb),
                  y = Math.min(x, 4);
                return v / 1.45 + 0.035 * y * y + 0.28 * Math.max(0, x - 4);
              },
              stop = Math.ceil(ph(S.time("d") + 1.4 - S.time("a") - 0.4)),
              f = Math.min(stop, ph(u)),
              h = Math.min(Math.floor(f), stop - 1),
              z = f - h,
              p = SURF[h][0],
              n = SURF[h + 1][0];
            const mv = S.cl((z - 0.14) / 0.72),
              m = S.soft(mv),
              air = 0.5 - 0.5 * Math.cos(mv * 2 * S.PI),
              kd = 0.62,
              st = (q) => [POS[q][0], POS[q][1] - PW * 0.43 - 3 - 112 * kd],
              a = st(p),
              b = st(n),
              sq =
                (z < 0.2 ? Math.sin((z / 0.2) * S.PI) ** 2 * 0.6 : 0) +
                (z > 0.8 ? Math.sin(((z - 0.8) / 0.2) * S.PI) ** 2 * 0.5 : 0) -
                air * 0.22;
            const X = 520,
              Y = 555,
              K = 0.7;
            web(S, X, Y, K, { hl: { [p + n]: u > 0 && f < stop ? air : 0 } });
            S.dot(X + S.lerp(a[0], b[0], m) * K, Y + (S.lerp(a[1], b[1], m) - air * 70) * K, kd * K * 1.25, {
              mood: [
                [1, "happy"],
                ["a", "joy"],
                ["d", "happy"],
              ],
              stay: 1,
              sq,
              lean: Math.sign(b[0] - a[0]) * air * 0.16,
              look: [Math.sign(b[0] - a[0]) * 0.7, 0.3],
            });
            const clicks = Math.min(4000, 1 + f + (S.on("b") ? Math.pow(Math.max(0, S.e("b", 0.4)), 2.6) * 9 : 0)),
              ci = Math.min(3999, Math.floor(clicks - 1)),
              cn = (j) =>
                S.lerp(
                  SURF[ci][1][j] / (ci + 1),
                  SURF[ci + 1][1][j] / (ci + 2),
                  clicks - 1 - ci < 1 ? S.cl(clicks - 1 - ci) : 0,
                ),
              bq = S.q("b", 0.9, 0.1);
            S.fade(S.q(1, 0.5, 0.5), () => {
              N.forEach((q, j) =>
                S.bar(1085 + j * 165, 700, 105, 820, cn(q) * bq, {
                  fill: BAR[q],
                  label: NM[q],
                  val: [
                    [1, " "],
                    [["b", 0.1], Math.round(cn(q) * 100) + "%"],
                  ],
                }),
              );
              S.poly(
                [
                  [1015, 702],
                  [1485, 702],
                ],
                { w: 6 },
              );
            });
            S.pill(Math.floor(clicks).toLocaleString("en-US") + (clicks < 2 ? " click" : " clicks"), 1250, 275, {
              size: 34,
              fill: P.ink,
              q: S.q("b"),
            });
          },
        },
        {
          name: "PageRank in three lines",
          bg: "orange",
          say: [
            "Let us wrap up. [a]A link is a vote. [b]A page shares its score equally among its links, and its own score is whatever it receives. [c]Start with a guess, improve it, and repeat, until the numbers settle.",
            "Dot: Can anything go wrong?",
            "[z]Yes, two things can! What happens when a page has no links at all? That is the next lesson.",
          ],
          draw(S) {
            const { P } = S;
            S.title("PageRank in *three* lines", { col: P.cream, mcol: P.yellow, mtext: P.ink });
            [
              ["a", "A link is a vote", P.blue],
              ["b", "Share your score equally. Your own score is what you receive.", P.pink],
              ["c", "Guess, improve, repeat, until it settles", P.lilac],
            ].forEach(([cue, t, f], i) => {
              const y = 225 + i * 190;
              S.slot(120, y, 980, 155, { q: S.q(1, 0.5, 0.4 + i * 0.12) * (1 - S.q(cue)), col: P.white, a: 0.5 });
              if (S.on(cue))
                S.layer(S.win(cue, null, 0.5), () => {
                  S.card(120, y, 980, 155, { q: S.e(cue) / 0.5, sh: "#D9501F" });
                  S.circ(205, y + 77, 46 * S.back(S.e(cue, 0.1) / 0.5), f, P.ink, 5);
                  S.txt(i + 1, 205, y + 77, { size: 50, f: S.F.h, a: S.q(cue, 0.4, 0.2), col: i ? P.ink : P.white });
                  S.fade(S.q(cue, 0.4, 0.2), () => S.para(t, 280, y + 77, { al: "l", size: 42, max: 780, f: S.F.h }));
                });
            });
            S.dot(1330, 575, 1.55, {
              mood: [
                [1, "happy"],
                [2, "ask"],
                ["z", "wow"],
              ],
              look: [-0.8, 0],
              L: [
                [1, [-1.5, 0.1]],
                ["z", [-1.35, -0.9]],
              ],
            });
            S.show([2, 0.1], "z", () => S.bubble("Can it go wrong?", 1300, 250, { w: 400, size: 46, tail: [0.2, 1] }));
            if (S.on("z"))
              S.bubble("In two ways!", 1300, 250, {
                w: 360,
                size: 46,
                q: S.q("z", 0.5, 0.2),
                tail: [0.2, 1],
                fill: P.yellow,
              });
          },
        },
      ],
    };
  })(),
);
