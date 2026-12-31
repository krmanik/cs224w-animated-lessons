LESSON(
  (() => {
    return {
      id: "2.2",
      tex: {
        j: "\\t1{J}\\;\\t2{=}\\;\\t6{\\frac{\\t3{|N(a)\\cap N(b)|}}{\\t4{|N(a)\\cup N(b)|}}}",
        aa: "\\t1{S}\\;\\t2{=}\\;\\mathop{\\t3{\\sum}}\\limits_{\\t4{u\\ \\text{shared}}}\\;\\t7{\\frac{\\t5{1}}{\\t6{\\log k_u}}}",
        kz: "\\t1{S}\\;\\t2{=}\\;\\mathop{\\t3{\\sum}}\\limits_{\\t4{l=1}}^{\\t4{\\infty}}\\;\\t5{\\beta^l}\\,\\t6{A^l}",
        cf: "\\t1{S}\\;\\t2{=}\\;\\t3{(}\\t4{I}\\;\\t3{-}\\;\\t5{\\beta}\\t6{A}\\t3{)^{-1}}\\;\\t7{-}\\;\\t8{I}",
      },
      symbols: [
        { tex: "N(a)", col: "#2456F5", say: "N of a", mean: "the set of neighbors of node a" },
        { tex: "\\cap", col: "#E0480E", say: "and", mean: "what is in both sets" },
        { tex: "\\cup", col: "#2456F5", say: "or", mean: "what is in at least one of the sets" },
        { tex: "k_u", col: "#D42A68", say: "k sub u", mean: "the degree of the shared neighbor u" },
        {
          tex: "A^l",
          col: "#7A45E6",
          say: "A to the l",
          mean: "the adjacency matrix multiplied by itself l times. It counts walks of length l",
        },
        { tex: "\\beta", col: "#E0480E", say: "beta", mean: "a small number that makes longer walks count less" },
        { tex: "I", col: "#2A2140", say: "I", mean: "the identity matrix: ones on the diagonal, zeros elsewhere" },
      ],
      scenes: [
        {
          name: "Who connects next?",
          bg: "blue",
          open: { n: "2.2", t: "Predict|a *link*", sub: "Which two nodes will connect next?", size: 132 },
          dot: [990, 715, 0.85],
          chips: [["w1", "link prediction", "guessing which pairs of nodes will be linked"]],
          say: [
            "Your app says: people you may know. [a]How does it guess? [w1]It scores every pair of people who are not linked yet, [b]sorts the scores, and shows you the top ones.",
            "So we need numbers that describe a pair of nodes, not one node.",
          ],
          draw(S) {
            const { P } = S,
              F = {
                ana: [1120, 250, "ana", "face"],
                ben: [1400, 300, "ben", "face"],
                cal: [1230, 470, "cal", "face"],
                dia: [1440, 620, "dia", "face"],
              };
            S.net(F, "ana-ben ana-cal ben-cal cal-dia", { r: 72, w: 8 });
            [
              ["ana", "dia", "0.4", 0],
              ["ben", "dia", "0.9", 0.5],
            ].forEach(([a, b, t, d]) => {
              const p = S.link(S.sFace(F[a][0], F[a][1], 72), S.sFace(F[b][0], F[b][1], 72), {
                  q: S.q("a", 0.7, 1 + d),
                  dash: [4, 24],
                  w: 12,
                  col: t === "0.9" ? P.yellow : P.cream,
                  bend: a === "ana" ? -0.2 : -0.12,
                }),
                m = S.along(p, 0.5);
              S.pill(t, m[0], m[1], {
                size: 36,
                fill: t === "0.9" ? S.mix(P.ink, P.orange, S.q("b")) : P.ink,
                q: S.q("a", 0.4, 2 + d),
              });
            });
          },
        },
        {
          name: "How to test it",
          bg: "paper",
          t: [[1, "How do we *test* it?"]],
          dot: [800, 775, 0.55],
          say: [
            "How do we know a guess is good? There are two ways to test. [a]Hide some links at random, and see if the method finds them again.",
            "[b]Or use time. Look at the links up to today, predict the next ones, and later check which really appeared.",
            "Either way, the score is easy. Say ten new links appeared. Take the ten best guesses, and count how many are right.",
          ],
          draw(S) {
            const { P } = S,
              N = { a: [-170, -70, ""], b: [-160, 80, ""], c: [0, 0, ""], d: [160, -80, ""], e: [170, 70, ""] };
            S.side(
              [
                [
                  "a",
                  "hide some links",
                  "then try to find them again",
                  P.white,
                  () => {
                    const h = S.q("a", 0.6, 1.2),
                      b = S.q("a", 0.6, 4);
                    S.net(N, "a-b a-c c-d c-e", { r: 38, q: 1, eq: 1 });
                    S.link(S.sC(-160, 80, 38, 6), S.sC(0, 0, 38, 6), { alpha: 1 - h * 0.99 });
                    S.link(S.sC(160, -80, 38, 6), S.sC(170, 70, 38, 6), { alpha: 1 - h * 0.99 });
                    S.link(S.sC(-160, 80, 38, 6), S.sC(0, 0, 38, 6), {
                      alpha: h,
                      dash: [2, 18],
                      w: 9,
                      col: S.mix(P.mg, P.orange, b),
                    });
                    S.link(S.sC(160, -80, 38, 6), S.sC(170, 70, 38, 6), {
                      alpha: h,
                      dash: [2, 18],
                      w: 9,
                      col: S.mix(P.mg, P.orange, b),
                    });
                  },
                ],
                [
                  "b",
                  "use time",
                  "predict the links of tomorrow",
                  P.white,
                  () => {
                    S.net(N, "a-b a-c c-d", { r: 38, q: 1, eq: 1 });
                    ["b-c", "d-e", "c-e"].forEach((e, i) => {
                      const [x, y] = e.split("-");
                      S.link(S.sC(N[x][0], N[x][1], 38, 6), S.sC(N[y][0], N[y][1], 38, 6), {
                        q: S.q("b", 0.5, 2.5 + i * 0.5),
                        col: P.orange,
                        w: 10,
                      });
                    });
                    S.ico("clock", 0, -110, 36, { q: S.q("b", 0.5, 0.4) });
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 225, h: 480 },
            );
          },
        },
        {
          name: "Idea 1: distance",
          bg: "yellow",
          t: "Idea 1: *how far* apart?",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [["w1", "shortest-path distance", "the smallest number of steps between two nodes"]],
          say: [
            "First idea: distance. [w1]How many steps from one node to the other? [a]From A to B, the shortest way takes two steps. [b]From B to H, also two.",
            "But look closer. [c]A and B meet through one node only. B and H meet through two. [d]Distance says these pairs are equal. It cannot see how strongly they are tied.",
          ],
          draw(S) {
            const { P } = S,
              a = S.win("a", "b"),
              b = S.win("b", 2),
              c = S.win("c", null);
            S.net(
              { A: [230, 510], C: [440, 330], B: [620, 510], D: [760, 690], H: [960, 500], E: [1130, 330] },
              "A-C B-C B-D C-H D-H H-E",
              {
                r: 58,
                col: P.yellow,
                hl: {
                  "A-C": Math.max(a, c * 0.99),
                  "B-C": Math.max(a, b, c),
                  "C-H": Math.max(b, c),
                  "B-D": c,
                  "D-H": c,
                },
                hc: { "C-H": P.blue, "B-D": P.blue, "D-H": P.blue },
                pk: [
                  ["A-C", "a", 0.4],
                  ["C-B", "a", 1.5],
                  ["B-C", "b", 0.2],
                  ["C-H", "b", 1.2],
                ],
                ring: { C: [P.orange, c], D: [P.blue, c] },
              },
            );
            S.pill("A to B: 2 steps", 1270, 440, { size: 38, fill: P.orange, q: S.q("a", 0.5, 1.6) });
            S.pill("B to H: 2 steps", 1270, 530, { size: 38, fill: P.blue, q: S.q("b", 0.5, 1.4) });
          },
        },
        {
          name: "Idea 2: shared friends",
          bg: "paper",
          t: [
            [1, "Idea 2: *shared* friends"],
            ["j", "A fair share: *Jaccard*"],
          ],
          card: [840, 215, 670, 590, ["j", 2]],
          dot: [770, 320, 0.6],
          chips: [
            ["w1", "local overlap", "scores that count shared neighbors"],
            ["c", "common neighbors", "how many neighbors two nodes share"],
            ["w2", "Jaccard score", "shared neighbors, divided by all neighbors of the two"],
          ],
          say: [
            "Second idea: count the neighbors they share. [w1]This is called local overlap. [a]A knows C. [b]B knows C and D. [c]They share one neighbor, C.",
            "[j]But busy nodes share a lot just by being busy. So divide by all the neighbors that either of them has. [w2]This is the Jaccard score. [k]One shared, out of two in total. That is one half.",
          ],
          draw(S) {
            const { P } = S,
              s = S.win("c", null);
            S.net({ A: [240, 340], C: [480, 480], B: [700, 630], D: [330, 700] }, "A-C B-C B-D", {
              r: 62,
              y: -10,
              col: { A: P.yellow, B: P.yellow, C: P.sky, D: P.sky },
              hl: { "A-C": S.q("a"), "B-C": S.q("b"), "B-D": S.q("b") },
              hc: { "A-C": P.blue, "B-C": P.orange, "B-D": P.orange },
              ring: { C: [P.ml, s] },
              tag: { C: ["shared", S.q("c", 0.5, 0.5), P.ml, 150, -50, 38] },
            });
            if (S.on("j")) {
              S.lab("shared", 1175, 330, { size: 62, col: P.ml, q: S.q("j", 0.5, 3) });
              S.rule(980, 390, 1370, 390, { q: S.q("j", 0.5, 3.3), w: 9 });
              S.lab("all of them", 1175, 450, { size: 62, col: P.mb, q: S.q("j", 0.5, 3.6) });
              S.lab("1 ÷ 2 = 0.5", 1175, 620, { size: 84, q: S.q("k", 0.5, 0.4) });
            }
          },
        },
        {
          name: "Jaccard as a formula",
          bg: "blue",
          t: "Jaccard, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          say: [
            "In symbols, it looks like this. [a]{*N(a)*|N of a} is the set of neighbors of a. [b]The cap means: in both sets. So the top counts the shared ones. [c]The cup means: in one set or the other. So the bottom counts them all.",
          ],
          draw(S) {
            const { P } = S;
            S.read("j", {
              x: 745,
              y: 450,
              z: 130,
              cols: { 1: P.ink, 3: P.ml, 4: P.mb },
              st: [
                ["a", [3, 4], "neighbors of a, and of b", P.ink],
                ["b", [3], "in both", P.ml],
                ["c", [4], "in at least one", P.blue],
              ],
            });
          },
        },
        {
          name: "A rare friend counts more",
          bg: "pink",
          t: "A *rare* friend counts more",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [["w1", "Adamic–Adar score", "shared neighbors count more when they have few links"]],
          say: [
            "Now a smarter version. Suppose you and I both follow a singer with millions of fans. That says little about us. [a]But if we share a friend who only knows three people, that says a lot.",
            "[b]So give each shared neighbor a weight: one divided by the logarithm of its degree. [w1]This is the Adamic Adar score.",
            "[c]A friend with three links counts zero point nine one. [d]A star with a thousand links counts only zero point one four.",
          ],
          draw(S) {
            const { P } = S;
            const L = (cx, k, q) => {
              const n = k ? 16 : 3,
                c = [cx, 400],
                pts = Array.from({ length: n }, (_, i) => {
                  const a = k ? (i / n) * 2 * S.PI : [2.6, 0.55, -1.57][i];
                  return [c[0] + Math.cos(a) * (k ? 165 : 150), c[1] + Math.sin(a) * (k ? 135 : 115)];
                });
              pts.forEach((p, i) =>
                S.link(S.sC(...c, 64, 6), S.sC(...p, k ? 20 : 32, 5), { q: S.cl(q * 2 - i * 0.03), w: 5 }),
              );
              pts.forEach((p, i) => S.circ(...p, (k ? 20 : 32) * S.back(S.cl(q * 2 - i * 0.03)), P.sky, P.ink, 5));
              S.circ(...c, 64 * S.back(q), k ? P.yellow : P.orange, P.ink, 6);
              if (k) S.ico("music", ...c, 34, { q });
            };
            L(1010, 1, S.q(1, 0.7, 0.5));
            L(420, 0, S.q("a", 0.7, 0.2));
            S.lab("1 ÷ log 3 = 0.91", 420, 640, { size: 54, col: P.mo, q: S.q("c", 0.5, 0.5) });
            S.lab("1 ÷ log 1000 = 0.14", 990, 640, { size: 54, q: S.q("d", 0.5, 0.5) });
            S.pill("counts a lot", 420, 730, { size: 38, fill: P.orange, q: S.q("c", 0.5, 1.8) });
            S.pill("counts little", 990, 730, { size: 38, fill: P.ink, q: S.q("d", 0.5, 2.2) });
          },
        },
        {
          name: "When nobody is shared",
          bg: "yellow",
          t: "What if *nothing* is shared?",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          bub: { 2: ["So the score is zero?", 1130, 650, 420, [1, 0.2]] },
          chips: [["w1", "global overlap", "scores that use the whole graph, not only shared neighbors"]],
          say: [
            "All these scores have a blind spot. [a]A and E do not share a single neighbor.",
            "Dot: So their score is zero?",
            "Yes, always zero. But they may still connect one day. [b]There is a longer way between them. So let us use the whole graph. [w1]That is called global overlap.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.6);
            S.net({ A: [220, 400], B: [430, 600], C: [640, 390], D: [850, 590], E: [1070, 390] }, "A-B B-C C-D D-E", {
              r: 60,
              col: (k) => ("AE".includes(k) ? P.orange : P.sky),
              hl: b,
              hc: P.blue,
              pk: [
                ["A-B", "b", 0.4],
                ["B-C", "b", 1.2],
                ["C-D", "b", 2],
                ["D-E", "b", 2.8],
              ],
              tag: { A: ["shared: 0", S.q("a", 0.5, 1), P.ink, 60, -105, 38] },
            });
            S.pill("a longer way", 650, 740, { size: 44, fill: P.blue, q: S.q("b", 0.5, 0.8) });
          },
        },
        {
          name: "Idea 3: count every walk",
          bg: "lilac",
          t: "Idea 3: count *every walk*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "walk", "a trip along the edges. Nodes may repeat"],
            ["n", "powers of A", "the matrix times itself counts longer walks"],
          ],
          say: [
            "Third idea: count every walk between the two nodes. [w1]A walk is a trip along the edges. [a]From A to D, there is no walk of length one. [b]There is one walk of length two, through B. [c]And one of length three, through C, and then B.",
            "Here is a beautiful fact. [m]The adjacency matrix {*A*|A} tells you the walks of length one. [n]Multiply it by itself, and it tells you the walks of length two. [o]Multiply again, for length three. The row is where you start, and the column is where you end.",
          ],
          draw(S) {
            const { P } = S,
              b = S.win("b", "c"),
              c = S.win("c", 2),
              M = [
                [
                  [0, 1, 1, 0],
                  [1, 0, 1, 1],
                  [1, 1, 0, 0],
                  [0, 1, 0, 0],
                ],
                [
                  [2, 1, 1, 1],
                  [1, 3, 1, 0],
                  [1, 1, 2, 1],
                  [1, 0, 1, 1],
                ],
                [
                  [2, 4, 3, 1],
                  [4, 2, 4, 3],
                  [3, 4, 2, 1],
                  [1, 3, 1, 0],
                ],
              ];
            S.net({ A: [220, 350], B: [430, 520], C: [210, 680], D: [640, 520] }, "A-B A-C B-C B-D", {
              r: 56,
              col: P.yellow,
              ring: { A: [P.orange, 1], D: [P.orange, 1] },
              hl: { "A-B": b, "B-D": Math.max(b, c), "A-C": c, "B-C": c },
              pk: [
                ["A-B", "b", 0.4],
                ["B-D", "b", 1.4],
                ["A-C", "c", 0.4],
                ["C-B", "c", 1.4],
                ["B-D", "c", 2.4],
              ],
            });
            const w = S.win("a", 2);
            if (w > 0)
              S.fade(w, () =>
                S.list(
                  [
                    ["a", "length 1: none", P.ink, 1],
                    ["b", "length 2: one walk", P.blue, 1],
                    ["c", "length 3: one walk", P.orange, 1],
                  ],
                  1080,
                  370,
                  { size: 44 },
                ),
              );
            if (S.on(2)) {
              const k = S.on("o") ? 2 : S.on("n") ? 1 : 0;
              ["m", "n", "o"].forEach((q, i) =>
                S.show(
                  q,
                  ["n", "o", null][i],
                  () =>
                    S.mat(M[i], 1080, 490, 96, 86, {
                      at: q,
                      d: 0.1,
                      rl: ["A", "B", "C", "D"],
                      cl: ["A", "B", "C", "D"],
                      ls: 36,
                      hot: (r, s) => (r === 0 && s === 3 ? S.win([q, 0.8], null) : 0),
                    }),
                  0.3,
                  0.3,
                ),
              );
              S.flip(
                [
                  [2, "A"],
                  ["n", "A × A"],
                  ["o", "A × A × A"],
                ],
                (t) => S.lab(t, 1080, 755, { size: 52, col: P.ml }),
              );
            }
          },
        },
        {
          name: "The Katz index",
          bg: "blue",
          t: [
            [1, "The *Katz* index"],
            ["f", "One step for the *whole* sum"],
          ],
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          chips: [
            ["w1", "Katz index", "all walks between two nodes, where long walks count less"],
            ["w2", "discount β", "a number below one that makes long walks count less"],
          ],
          say: [
            "[w1]The Katz index adds up all those walks. [a]Take the walks of every length, from one, to two, to three, and on forever. [b]But a long walk is a weak tie. [w2]So multiply by beta, a small number, once for every step.",
            "[c]With beta one tenth, the walk of length two counts one hundredth. The walk of length three counts one thousandth. Add the longer ones too, and A and D score about zero point zero one one five.",
            "[f]The sum never ends, but there is a shortcut. One matrix inverse gives the exact answer, for all pairs at once.",
          ],
          draw(S) {
            const { P } = S;
            S.show(1, "f", () => {
              const u = S.q("c", 0.7);
              S.read("kz", {
                x: 720,
                y: S.lerp(450, 385, u),
                z: S.lerp(180, 120, u),
                ly: S.lerp(735, 560, u),
                cols: { 3: P.ml, 4: P.ml, 5: P.mo, 6: P.ml },
                st: [
                  ["a", [3, 4, 6], "walks of every length", P.ml],
                  ["b", [5], "long walks count less", P.orange],
                  ["c", null],
                ],
              });
              S.lab("0.01 + 0.001 + … ≈ 0.0115", 720, 650, { size: 70, q: S.q("c", 0.5, 3) });
            });
            if (S.on("f"))
              S.read("cf", {
                cue: "f",
                d: 0.4,
                x: 720,
                y: 470,
                z: 150,
                cols: { 4: P.ink, 5: P.mo, 6: P.ml },
                ly: 680,
                st: [[["f", 3], null, "one matrix inverse", P.ink]],
              });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Distance is simple, but blind to how strong the tie is",
            "Shared neighbors see strength, but give zero when nothing is shared",
            "Katz counts every walk, so it always has something to say",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Distance is simple, but it cannot see how strong a tie is. [b]Shared neighbors measure strength, but they give zero when nothing is shared. [c]Katz counts every walk in the graph, so it has something to say about any pair that can reach each other.",
          ],
        },
      ],
    };
  })(),
);
