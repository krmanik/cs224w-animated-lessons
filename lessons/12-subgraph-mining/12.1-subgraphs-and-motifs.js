LESSON(
  (() => {
    return {
      id: "12.1",
      tex: {
        z: "\\t1{Z_i}\\;\\t2{=}\\;\\frac{\\t3{N_i^{\\mathrm{real}}}\\;\\t2{-}\\;\\t4{\\overline{N}_i^{\\,\\mathrm{rand}}}}{\\t5{\\mathrm{std}\\big(N_i^{\\mathrm{rand}}\\big)}}",
      },
      symbols: [
        {
          tex: "N_i^{\\mathrm{real}}",
          col: "#2456F5",
          say: "N real",
          mean: "how often pattern i appears in the real graph",
        },
        {
          tex: "\\overline{N}_i^{\\,\\mathrm{rand}}",
          col: "#D42A68",
          say: "average N random",
          mean: "how often it appears in random graphs, on average",
        },
        {
          tex: "\\mathrm{std}",
          col: "#7A45E6",
          say: "standard deviation",
          mean: "how much that number usually varies",
        },
        { tex: "Z_i", col: "#E0480E", say: "Z", mean: "how unusual the real count is. Zero means: nothing special" },
      ],
      scenes: [
        {
          name: "Small patterns",
          bg: "pink",
          open: { n: "12.1", t: "The building|*blocks*", sub: "Small patterns that say a lot", size: 134 },
          dot: [985, 720, 0.8],
          say: [
            "Look closely at a big network, and you find small patterns, again and again. [a]A triangle here. A square there. [b]These patterns are like building blocks. Two networks with the same blocks often do the same kind of job.",
          ],
          draw(S) {
            const { P } = S,
              N = {
                a: [1090, 280, ""],
                b: [1240, 230, ""],
                c: [1200, 390, ""],
                d: [1370, 340, ""],
                e: [1470, 480, ""],
                f: [1330, 560, ""],
                g: [1160, 560, ""],
                h: [1450, 660, ""],
              };
            const a = S.q("a", 0.5, 0.4),
              b = S.q("a", 0.5, 1.8);
            S.net(N, "a-b a-c b-c c-d b-d d-e d-f e-f f-g c-g f-h e-h", {
              r: 44,
              col: (k) =>
                "abc".includes(k)
                  ? S.mix(P.cream, P.yellow, a)
                  : "defh".includes(k) && k !== "d"
                    ? S.mix(P.cream, P.lilac, b)
                    : P.cream,
              hl: { "a-b": a, "a-c": a, "b-c": a, "c-g": b, "f-g": b, "d-f": b, "c-d": b },
              hc: {
                "a-b": P.yellow,
                "a-c": P.yellow,
                "b-c": P.yellow,
                "c-g": P.blue,
                "f-g": P.blue,
                "d-f": P.blue,
                "c-d": P.blue,
              },
            });
          },
        },
        {
          name: "Two ways to cut",
          bg: "yellow",
          t: "Two ways to *cut out a piece*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "node-induced subgraph", "some nodes, and all the edges between them"],
            ["w2", "edge-induced subgraph", "some edges, and the nodes at their ends"],
          ],
          say: [
            "How do you cut a piece out of a graph? There are two ways. [a]Pick some nodes, and keep all the edges between them. [w1]This is a node induced subgraph. Chemists use it, because a group of atoms comes with all its bonds.",
            "[b]Or pick some edges, and keep the nodes at their ends. [w2]This is an edge induced subgraph. It fits knowledge graphs, where each edge is a fact.",
          ],
          draw(S) {
            const { P } = S,
              g = (sel, he, c) => {
                const N = [
                    [-150, -70],
                    [0, -100],
                    [150, -60],
                    [-100, 70],
                    [70, 70],
                  ],
                  E = [
                    [0, 1],
                    [1, 2],
                    [0, 3],
                    [1, 3],
                    [3, 4],
                    [1, 4],
                    [2, 4],
                  ];
                E.forEach(([a, b], i) =>
                  S.link(S.sC(...N[a], 30, 5), S.sC(...N[b], 30, 5), {
                    w: he.includes(i) ? 13 : 5,
                    col: he.includes(i) ? c : P.mg,
                  }),
                );
                N.forEach((p, i) => S.circ(...p, 30, sel.includes(i) ? c : "#EFEAF6", P.ink, 5));
              };
            S.side(
              [
                ["a", "by nodes", "keep every edge between them", P.white, () => g([1, 3, 4], [3, 4, 5], P.orange)],
                ["b", "by edges", "keep only the edges you picked", P.white, () => g([1, 3, 4], [3, 4], P.blue)],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 50 },
            );
          },
        },
        {
          name: "Same shape?",
          bg: "blue",
          t: "Is it *the same shape?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "graph isomorphism", "two graphs have the same shape"],
            ["w2", "subgraph isomorphism", "a small graph hides somewhere inside a big one"],
            ["w3", "NP-hard", "so hard that nobody knows a fast way that always works"],
          ],
          say: [
            "When do two graphs have the same shape? When you can match their nodes one to one, so that all the edges match too. [a]Watch: A goes to X, B goes to Y, and so on. After moving the nodes, it is the same picture. [w1]This is called graph isomorphism.",
            "[b]The harder question is: does this small graph hide somewhere inside that big one? [w2]This is subgraph isomorphism. In general, it is a very hard problem. [w3]The word for that is {NP-hard|N P hard}. The work can explode as the graphs grow.",
          ],
          draw(S) {
            const { P } = S,
              m = S.io(S.e("a", 3) / 2.4),
              A = { A: [230, 330], B: [560, 330], C: [230, 650], D: [560, 650] },
              T = { A: [1010, 285], B: [1230, 460], C: [1010, 635], D: [790, 460] },
              E = "A-B B-D D-C C-A A-D".split(" "),
              cross = { A: [230, 330], B: [560, 650], C: [560, 330], D: [230, 650] };
            const C = { A: P.yellow, B: P.pink, C: P.sky, D: P.lilac };
            const N1 = {},
              N2 = {};
            for (const k in A) {
              N1[k] = [S.lerp(cross[k][0], T[k][0] - 600, m), S.lerp(cross[k][1], T[k][1], m), k];
              N2[{ A: "X", B: "Y", C: "Z", D: "W" }[k]] = [...T[k], { A: "X", B: "Y", C: "Z", D: "W" }[k]];
            }
            const mp = { A: "X", B: "Y", C: "Z", D: "W" };
            S.net(N1, E.join(" "), { r: 54, col: C, id: "g1" });
            S.net(
              N2,
              E.map((e) =>
                e
                  .split("-")
                  .map((k) => mp[k])
                  .join("-"),
              ).join(" "),
              { r: 54, col: { X: P.yellow, Y: P.pink, Z: P.sky, W: P.lilac }, id: "g2" },
            );
            S.pill("the same shape", 600, 756, { size: 42, fill: P.ink, q: S.q("a", 0.5, 5.6) * (1 - S.q("b", 0.3)) });
            S.pill("finding a small one inside a big one: very hard", 640, 756, {
              size: 36,
              fill: P.mp,
              q: S.q("b", 0.5, 2),
            });
          },
        },
        {
          name: "What is a motif?",
          bg: "pink",
          t: "What is a *motif?*",
          dot: [800, 790, 0.5],
          chips: [["w1", "motif", "a small pattern that appears more often than by chance"]],
          say: [
            "[w1]A motif is a small pattern with three properties. [a]It is a pattern: a small piece, cut out by nodes. [b]It is recurring: you find it many times. [c]And it is significant: you find it more often than you would by pure chance.",
            "The third one is the interesting one.",
          ],
          draw(S) {
            const { P } = S,
              tri = (x, y, s, c) => {
                const p = [
                  [x, y - s],
                  [x - s * 0.95, y + s * 0.7],
                  [x + s * 0.95, y + s * 0.7],
                ];
                [
                  [0, 1],
                  [1, 2],
                  [0, 2],
                ].forEach(([a, b]) =>
                  S.link(S.sC(...p[a], s * 0.34, 5), S.sC(...p[b], s * 0.34, 5), { w: Math.max(4, s * 0.1) }),
                );
                p.forEach((q) => S.circ(...q, s * 0.34, c, P.ink, 5));
              };
            S.side(
              [
                ["a", "a pattern", "small and connected", P.white, () => tri(0, 5, 85, P.yellow)],
                [
                  "b",
                  "recurring",
                  "found many times",
                  P.white,
                  () =>
                    [
                      [-110, -55],
                      [10, -75],
                      [125, -45],
                      [-70, 60],
                      [60, 50],
                    ].forEach((p, i) => tri(...p, 40, [P.yellow, P.orange][i % 2])),
                ],
                [
                  "c",
                  "significant",
                  "more than by chance",
                  P.white,
                  () => {
                    S.rr(-90, -90, 70, 180, 14);
                    S.fill(P.orange, P.ink, 6);
                    S.rr(20, 45, 70, 45, 14);
                    S.fill(P.mg, P.ink, 6);
                    S.lab("real", -55, 115, { size: 28 });
                    S.lab("chance", 55, 115, { size: 28 });
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Three famous motifs",
          bg: "yellow",
          t: "Three *famous* motifs",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "feed-forward loop", "A leads to B and to C, and B leads to C"],
            ["b", "parallel loop", "two ways from one node to another"],
            ["c", "single-input module", "one node controls several others"],
          ],
          say: [
            "Here are three famous ones. [a]In networks of brain cells, we often see this triangle: one cell talks to a second, and both talk to a third. It is a feed forward loop, and it helps to filter out noise.",
            "[b]In food webs, we often see two ways that end at the same place. A hunter eats two kinds of animals, and both of them eat the same plant. That is a parallel loop.",
            "[c]And in networks of genes, one gene often controls several others. That is a single input module.",
          ],
          draw(S) {
            const { P } = S,
              net = (N, E, cue, c) =>
                S.net(Object.fromEntries(Object.entries(N).map(([k, p]) => [k, [...p, ""]])), E, {
                  at: cue,
                  d: 0.1,
                  r: 36,
                  w: 7,
                  col: c,
                });
            S.side(
              [
                [
                  "a",
                  "Feed-forward loop",
                  "brain cells and genes",
                  P.white,
                  () => net({ a: [-110, -80], b: [110, -80], c: [0, 95] }, "a>b a>c b>c", "a", P.sky),
                ],
                [
                  "b",
                  "Parallel loop",
                  "food webs",
                  P.white,
                  () => net({ a: [0, -115], b: [-110, 0], c: [110, 0], d: [0, 115] }, "a>b a>c b>d c>d", "b", P.pink),
                ],
                [
                  "c",
                  "Single-input module",
                  "networks of genes",
                  P.white,
                  () => net({ a: [0, -100], b: [-140, 80], c: [0, 95], d: [140, 80] }, "a>b a>c a>d", "c", P.lilac),
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "How to count",
          bg: "paper",
          t: [[1, "How many times *is it there?*"]],
          dot: [1410, 700, 0.75],
          chips: [
            ["w1", "frequency", "how often a pattern appears"],
            ["w2", "anchor", "a fixed node of the pattern, so that we count nodes, not all ways"],
          ],
          say: [
            "[w1]First, count. That is trickier than it sounds. [a]Here is a star with ten arms. How often does a small star with three arms fit inside? You can choose three of the ten arms in one hundred twenty ways!",
            "[b]So one single star would dominate the whole count. [w2]A fairer way is to fix one node, the anchor. For how many nodes can this node be the center? Only for one. So the count is one.",
          ],
          draw(S) {
            const { P } = S,
              n = 10,
              N = { v: [480, 490, ""] },
              E = [];
            for (let i = 0; i < n; i++) {
              const a = -S.PI / 2 + (i * S.PI * 2) / n;
              N["u" + i] = [480 + Math.cos(a) * 265, 490 + Math.sin(a) * 235, ""];
              E.push("v-u" + i);
            }
            const T = [
                [0, 1, 2],
                [2, 5, 8],
                [1, 4, 7],
                [3, 4, 5],
                [0, 6, 9],
                [2, 3, 7],
                [1, 5, 9],
                [0, 4, 8],
              ],
              k = S.on("a", 1.5) && !S.on("b", 0.4) ? Math.floor(S.e("a", 1.5) / 0.85) % 8 : -1,
              f = k >= 0 ? S.cl(Math.sin(((S.e("a", 1.5) / 0.85) % 1) * S.PI) * 2.2) * (1 - S.q("b", 0.4)) : 0;
            S.net(N, E.join(" "), {
              r: 36,
              rr: { v: 58 },
              col: (u) => (u === "v" ? P.orange : S.mix(P.sky, P.yellow, k >= 0 && T[k].includes(+u.slice(1)) ? f : 0)),
              hl: Object.fromEntries(E.map((e, i) => [e, k >= 0 && T[k].includes(i) ? f : 0])),
              ring: { v: [P.ink, S.q("b", 0.4, 2)] },
            });
            S.net({ p: [1130, 330, ""], x: [1010, 430, ""], y: [1130, 460, ""], z: [1250, 430, ""] }, "p-x p-y p-z", {
              r: 32,
              col: { p: P.orange, x: P.yellow, y: P.yellow, z: P.yellow },
              id: "sm",
            });
            S.pill("120 ways", 1130, 580, { size: 48, fill: P.mp, q: S.q("a", 0.5, 8.5) });
            S.pill("with an anchor: 1", 1130, 680, { size: 42, fill: P.blue, q: S.q("b", 0.5, 8) });
          },
        },
        {
          name: "What is chance?",
          bg: "lilac",
          t: "What would *chance* do?",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "Erdős–Rényi graph", "a random graph where a coin decides about every pair"],
            ["b", "configuration model", "a random graph where every node keeps its degree"],
            ["w1", "rewiring", "swap the ends of two edges, many times"],
          ],
          say: [
            "Now we need something to compare with: random graphs. [a]The simplest kind: take the nodes, and flip a coin for every pair. But real graphs have a few hubs, and coins do not make hubs.",
            "[b]A better way is to keep the degree of each node. Take the real graph, [w1]pick two edges at random, and swap their ends. [c]Do that many times. The connections are random now, but every node still has as many links as before.",
          ],
          draw(S) {
            const { P } = S,
              sw = S.io(S.e("b", 5) / 1.2),
              N = {
                a: [260, 320, ""],
                b: [260, 640, ""],
                c: [520, 480, ""],
                d: [800, 320, ""],
                e: [800, 640, ""],
                f: [1040, 480, ""],
              };
            const deg = { a: 2, b: 2, c: 3, d: 2, e: 2, f: 1 };
            S.net(N, "a-b b-c c-e d-e", { r: 52, col: P.yellow });
            const h = S.win(["b", 3], null);
            [
              ["a", "c", "f"],
              ["d", "f", "c"],
            ].forEach(([s, t1, t2], i) => {
              const p = [S.lerp(N[t1][0], N[t2][0], sw), S.lerp(N[t1][1], N[t2][1], sw)];
              S.link(
                S.sC(N[s][0], N[s][1], 52, 6),
                sw > 0.02 && sw < 0.98
                  ? { x: p[0], y: p[1], w: 4, h: 4, rad: 2 }
                  : S.sC(sw < 0.5 ? N[t1][0] : N[t2][0], sw < 0.5 ? N[t1][1] : N[t2][1], 52, 6),
                { w: S.lerp(9, 14, h), col: S.mix(P.ink, [P.orange, P.blue][i], h), q: S.q(1, 0.5, 0.6), id: "sw" + i },
              );
            });
            for (const k in N) S.circ(N[k][0], N[k][1], 52 * S.back(S.q(1, 0.4, 0.3)), P.yellow, P.ink, 6);
            const D = { a: 2, b: 2, c: 3, d: 2, e: 2, f: 1 };
            for (const k in D)
              S.txt(String(D[k]), N[k][0], N[k][1] + 2, { size: 46 * S.q("b", 0.4, 1.4) + 0.1, f: S.F.h });
            S.pill("the degrees stay the same", 650, 745, { size: 40, fill: P.ink, q: S.q("c", 0.5, 2) });
          },
        },
        {
          name: "The score",
          bg: "blue",
          t: "How *unusual* is it?",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["c", "standard deviation", "how much a number usually varies"],
            ["w1", "Z-score", "how many usual spreads a count lies above the average"],
            ["w2", "anti-motif", "a pattern that appears less often than by chance"],
          ],
          say: [
            "Now compare. [a]Count the pattern in the real graph. [b]Subtract the average count in the random graphs. [c]Divide by the standard deviation, which says how much that count usually varies. [w1]This is called the Z score.",
            "[d]For example: forty in the real graph, ten on average by chance, and a usual spread of five. That gives thirty divided by five, a Z score of six. That is very unusual, so it is a motif. A negative score means that the pattern is avoided. [w2]That is called an anti motif.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("z", {
              x: 740,
              y: S.lerp(430, 395, u),
              z: S.lerp(135, 96, u),
              ly: S.lerp(690, 580, u),
              cols: { 1: P.mo, 3: P.mb, 4: P.mp, 5: P.ml },
              st: [
                ["a", [3], "count it in the real graph", P.blue],
                ["b", [4], "the count by chance", P.mp],
                ["c", [5], "the usual spread", P.ml],
                ["d", null],
              ],
            });
            S.lab("(40 − 10) ÷ 5  =", 620, 680, { size: 58, q: S.q("d", 0.5, 3) });
            S.pill("6", 905, 680, { size: 64, q: S.q("d", 0.5, 8) });
          },
        },
        {
          name: "A fingerprint",
          bg: "yellow",
          t: "A *fingerprint* for networks",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "significance profile", "the Z-scores of all patterns, scaled to length one"]],
          say: [
            "Do this for every small pattern, and you get a list of scores. [a]Scale the list to length one, so that you can compare big and small networks. [w1]This is the significance profile.",
            "[b]It works like a fingerprint. In this sketch, networks from the same field look alike: two gene networks share a profile, and social networks share a different one. For example, triangles are common among friends.",
          ],
          draw(S) {
            const { P } = S,
              A = [0.1, 0.15, 0.55, -0.35, -0.5, 0.45, 0.2],
              B = [0.08, 0.2, 0.5, -0.4, -0.45, 0.5, 0.15],
              C = [-0.4, -0.35, 0.1, 0.3, 0.45, -0.2, 0.55],
              y0 = 490,
              X = (i) => 210 + i * 150;
            S.poly(
              [
                [150, y0],
                [1160, y0],
              ],
              { w: 6, col: P.mg, q: S.q(1, 0.5, 0.4) },
            );
            const L = (v, col, q) => {
              S.poly(
                v.map((z, i) => [X(i), y0 - z * 330]),
                { col, w: 11, q },
              );
              v.forEach((z, i) => {
                const k = S.cl(q * 7 - i);
                S.circ(X(i), y0 - z * 330, 15 * S.back(k), col, P.ink, 5);
              });
            };
            L(C, P.pink, S.q("b", 1, 5));
            L(A, P.blue, S.q(1, 1, 2));
            L(B, P.sky, S.q("b", 1, 2));
            S.pill("gene network 1", 1320, 310, { size: 32, fill: P.blue, q: S.q(1, 0.4, 2.6) });
            S.pill("gene network 2", 1320, 390, { size: 32, fill: P.sky, q: S.q("b", 0.4, 2.6) });
            S.pill("social network", 1320, 470, { size: 32, fill: P.pink, q: S.q("b", 0.4, 5.6) });
            S.lab("seven small patterns (a sketch)", 650, 760, { size: 36, col: P.mg, q: S.q(1, 0.5, 2) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A motif is a small pattern that appears more often than by chance",
            "Compare with random graphs that keep every degree",
            "The Z score says how unusual it is",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A motif is a small pattern that appears more often than by chance. [b]Compare with random graphs that keep the degree of every node. [c]The Z score says how unusual the pattern is.",
          ],
        },
      ],
    };
  })(),
);
