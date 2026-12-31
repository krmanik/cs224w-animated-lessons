LESSON(
  (() => {
    const G = {
        1: [210, 330, "0"],
        2: [210, 660, "0"],
        3: [430, 495, ""],
        4: [670, 495, ""],
        5: [900, 620, ""],
        6: [880, 330, "1"],
        7: [1120, 480, "1"],
      },
      E = "1-3 2-3 3-4 4-5 4-6 5-6 5-7",
      O = "#FF6B35",
      B = "#3F6BFF",
      mixc = (S, v) => S.mix("#A5DAFF", "#FF6B35", v);
    return {
      id: "5.2",
      tex: {
        w: "\\t1{P(Y_v{=}1)}\\;\\t2{=}\\;\\frac{\\t3{\\mathop{\\sum}\\limits_{u\\in N_v}}\\,\\t4{A_{vu}}\\,\\t5{P(Y_u{=}1)}}{\\t6{\\mathop{\\sum}\\limits_{u\\in N_v}A_{vu}}}",

        r: "\\t1{P(Y_v{=}1)}\\;\\t2{=}\\;\\t3{\\frac{1}{k_v}}\\,\\mathop{\\t4{\\sum}}\\limits_{\\t4{u\\in N_v}}\\,\\t5{P(Y_u{=}1)}",
        a: "\\t1{\\phi_1}(\\t3{x_v})",
        b: "\\t1{\\phi_2}(\\t3{x_v},\\,\\t4{z_v})",
      },
      symbols: [
        { tex: "P(Y_v=1)", col: "#E0480E", say: "P of Y v equals one", mean: "the chance that node v has label 1" },
        { tex: "k_v", col: "#2456F5", say: "k sub v", mean: "how many neighbors v has" },
        { tex: "x_v", col: "#2456F5", say: "x sub v", mean: "the features of node v: the facts we know about it" },
        { tex: "z_v", col: "#D42A68", say: "z sub v", mean: "in this lesson: a summary of the labels around v" },
        { tex: "\\phi_1,\\phi_2", col: "#7A45E6", say: "phi one and phi two", mean: "two trained classifiers" },
        {
          tex: "A_{vu}",
          col: "#7A45E6",
          say: "A sub v u",
          mean: "the weight of the edge between v and u: how strong the tie is",
        },
      ],
      scenes: [
        {
          name: "Two simple methods",
          bg: "orange",
          open: { n: "5.2", t: "Ask the|*neighbors*", sub: "Two simple ways to guess a label", size: 126 },
          dot: [985, 720, 0.8],
          say: [
            "Some nodes have a label, and some do not. Today we meet two simple methods that ask the neighbors. [a]The first one only averages. [b]The second one also uses the facts about each node.",
          ],
          draw(S) {
            const { P } = S;
            const g = (y, q, f) => {
              const v = S.sC(1290, y, 66, 6);
              [
                [1120, y - 70],
                [1110, y + 60],
                [1465, y - 60],
                [1455, y + 70],
              ].forEach((p, i) => {
                S.link(S.sC(...p, 36, 5), v, { q, w: 7 });
                S.circ(...p, 36 * S.back(q), [P.yellow, P.yellow, P.blue, P.yellow][i], P.ink, 5);
              });
              S.circ(1290, y, 66 * S.back(q), P.cream, P.ink, 6);
              f && S.ico("doc", 1290, y, 34, { q });
            };
            g(300, S.q("a", 0.5, 0.2));
            g(570, S.q("b", 0.5, 0.2), 1);
          },
        },
        {
          name: "Method 1: average",
          bg: "paper",
          t: [
            [1, "Method 1: the *average*"],
            [4, "Round after *round*"],
          ],
          dot: [1420, 700, 0.75],
          chips: [["w1", "relational classification", "each unknown node takes the average of its neighbors"]],
          say: [
            "[w1]Method one is called relational classification. The number in a node is the chance that its label is one. [a]Known nodes keep their label: zero, or one. [b]Unknown nodes start in the middle, at zero point five.",
            "[c]Now visit the unknown nodes one by one, in any order. Take node three. Its neighbors have zero, zero, and zero point five. The average is zero point one seven.",
            "[d]Next, node four. Its neighbors have zero point one seven, zero point five, and one. The average is zero point five six. [e]Then node five: zero point eight five.",
            "[f]Repeat, round after round. The numbers settle at zero point two four, zero point seven one, and zero point nine. [g]Below one half means label zero. Above one half means label one.",
          ],
          draw(S) {
            const { P } = S,
              w = (a, b) => S.win(a, b),
              v3 = S.key(
                [
                  [1, 0.5],
                  [["c", 3.5], 0.17],
                  [["f", 1], 0.19],
                  [["f", 2.5], 0.24],
                ],
                0.6,
              ),
              v4 = S.key(
                [
                  [1, 0.5],
                  [["d", 3.6], 0.56],
                  [["f", 1.3], 0.68],
                  [["f", 2.8], 0.71],
                ],
                0.6,
              ),
              v5 = S.key(
                [
                  [1, 0.5],
                  [["e", 0.8], 0.85],
                  [["f", 1.6], 0.89],
                  [["f", 3.1], 0.9],
                ],
                0.6,
              ),
              f = (v) => (v === 0.5 ? "0.5" : v.toFixed(2)),
              c = w("c", "d"),
              d = w("d", "e"),
              e = w("e", "f");
            S.net(G, E, {
              r: 62,
              x: 20,
              y: 0,
              size: 42,
              col: {
                1: P.sky,
                2: P.sky,
                6: O,
                7: O,
                3: S.mix("#EFEAF6", mixc(S, v3), S.q("b", 0.5)),
                4: S.mix("#EFEAF6", mixc(S, v4), S.q("b", 0.5)),
                5: S.mix("#EFEAF6", mixc(S, v5), S.q("b", 0.5)),
              },
              txt: { 3: S.on("b") ? f(v3) : "", 4: S.on("b") ? f(v4) : "", 5: S.on("b") ? f(v5) : "" },
              ring: { 3: [P.ink, c], 4: [P.ink, d], 5: [P.ink, e] },
              hl: { "1-3": c, "2-3": c, "3-4": Math.max(c, d), "4-5": Math.max(d, e), "4-6": d, "5-6": e, "5-7": e },
              hc: P.blue,
              tag: { 3: ["3", 1, P.ink, 0, -92, 30], 4: ["4", 1, P.ink, 0, -92, 30], 5: ["5", 1, P.ink, 0, 92, 30] },
            });
            S.show("c", "d", () =>
              S.pill("(0 + 0 + 0.5) ÷ 3 = 0.17", 640, 770, { size: 44, fill: P.blue, q: S.q("c", 0.5, 1.4) }),
            );
            S.show("d", "e", () =>
              S.pill("(0.17 + 0.5 + 1) ÷ 3 = 0.56", 640, 770, { size: 44, fill: P.blue, q: S.q("d", 0.5, 1.4) }),
            );
            S.show("g", null, () => {
              S.pill("label 0", 430, 770, { size: 44, fill: P.sky, q: S.q("g", 0.5, 0.2) });
              S.pill("label 1", 760, 770, { size: 44, q: S.q("g", 0.5, 1.6) });
            });
          },
        },
        {
          name: "The average in symbols",
          bg: "blue",
          t: "The average, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "convergence", "the numbers stop changing. It is not guaranteed here"]],
          say: [
            "In symbols: [a]the chance that node {*v*|v} has label one [b]is the sum of the same chances, over all its neighbors, [c]divided by how many neighbors there are. [d]If the edges have weights, strong ties count more.",
            "[e]Two weak points. [w1]It may never settle. And it ignores everything we know about the nodes themselves.",
          ],
          draw(S) {
            const { P } = S;
            S.read("r", {
              x: 770,
              y: 440,
              z: 118,
              b: 1420,
              ly: 640,
              cols: { 1: P.mo, 3: P.mb, 4: P.mp, 5: P.mo },
              st: [
                ["a", [1], "the chance for v", P.orange],
                ["b", [4, 5], "add up the neighbors", P.mp],
                ["c", [3], "divide by how many", P.blue],
                ["d", null, "strong ties count more", P.ink],
                ["e", null, "may not settle, ignores the facts", P.ink],
              ],
            });
          },
        },
        {
          name: "When ties have weights",
          bg: "lilac",
          t: "When ties have *weights*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["a", "weighted average", "an average where strong ties count more"]],
          say: [
            "And if the edges have weights? The formula changes only a little. [a]Multiply the chance of each neighbor by the weight of the edge, {*A* sub *vu*|A sub v u}. [b]Then divide by the sum of the weights, instead of the number of neighbors.",
            "[c]Say one neighbor has a chance of one, and a strong tie, with weight three. Another one has zero, with weight one. [d]A plain average gives one half. The weighted one gives three divided by four: zero point seven five. The strong tie wins.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("w", {
              x: 780,
              y: S.lerp(430, 358, u),
              z: S.lerp(108, 60, u),
              b: 1470,
              cols: { 1: P.mo, 3: P.ink, 4: P.ml, 5: P.mo, 6: P.ml },
              ly: S.lerp(745, 520, u),
              st: [
                ["a", [4, 5], "chance times weight", P.ml],
                ["b", [6], "sum of the weights", P.ml],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              const s = S.q("d", 0.6, 1.5);
              S.net({ a: [260, 640, "1"], v: [560, 640, "v"], b: [860, 640, "0"] }, "a-v b-v", {
                at: "c",
                r: 58,
                col: (k) => (k === "a" ? P.orange : k === "v" ? P.yellow : P.sky),
                hl: { "a-v": S.q("c", 0.6, 3) },
                el: { "a-v": ["3", S.q("c", 0.5, 3.4), P.ml, 38], "b-v": ["1", S.q("c", 0.5, 6), P.ml, 38] },
              });
              S.lab("plain: 1 ÷ 2 = 0.5", 1150, 545, { size: 42, col: P.soft, q: S.q("d", 0.5, 0.2) });
              S.lab("weighted: 3 ÷ 4 = 0.75", 1150, 615, { size: 42, col: P.mo, q: s });
            }
          },
        },
        {
          name: "Method 2: use the facts",
          bg: "yellow",
          t: "Method 2: use the *facts* too",
          dot: [800, 790, 0.5],
          chips: [
            [
              "w1",
              "iterative classification",
              "guess from the facts, then guess again with the labels around the node",
            ],
            ["w2", "classifier φ", "a model that picks a label"],
            ["c", "summary vector z", "a short list that sums up the labels around a node"],
          ],
          say: [
            "[w1]Method two is called iterative classification. It trains two classifiers. [w2]A classifier is a model that picks a label.",
            "[a]The first one, phi one, sees only the facts about the node. For a web page, that is its words.",
            "[b]The second one, phi two, sees the facts, and also a summary of the labels around the node, called {*z*|z}.",
            "[c]The summary can be very simple. For example, count the labels: two neighbors with label zero, one with label one. Or take the most common label. Or say how many different labels there are.",
          ],
          draw(S) {
            const { P } = S;
            const bx = (x, y, t, c) => S.block(t, x, y, 110, 80, { col: c, size: 34 }),
              m = (t, extra) => {
                const M = S.sBox(25, 0, 150, 120, 6);
                const a = bx(-138, extra ? -58 : 0, "facts", P.yellow);
                S.arrow(a, M, 1, { w: 7 });
                if (extra) {
                  const b = bx(-138, 58, "z", P.pink);
                  S.arrow(b, M, 1, { w: 7 });
                }
                S.arrow(M, S.sC(168, 0, 32, 5), 1, { w: 7 });
                S.mach(t, 25, 0, 150, 120, { gear: 0, size: 60 });
                S.circ(168, 0, 32, P.orange, P.ink, 5);
              };
            S.side(
              [
                ["a", "first guess", "facts only", P.white, () => m("φ1")],
                ["b", "better guess", "facts and neighbors", P.white, () => m("φ2", 1)],
                [
                  "c",
                  "z: a summary",
                  "count the labels around",
                  P.white,
                  () => {
                    const v = S.sC(-90, 0, 44, 5);
                    [
                      [-160, -85, P.sky],
                      [-165, 60, P.sky],
                      [-10, -80, P.orange],
                    ].forEach(([x, y, c]) => {
                      S.link(S.sC(x, y, 30, 5), v, { w: 6 });
                      S.circ(x, y, 30, c, P.ink, 5);
                    });
                    S.circ(-90, 0, 44, P.cream, P.ink, 5);
                    S.cell("2", 70, 0, 84, 96, { size: 50, hot: 1, hcol: P.sky });
                    S.cell("1", 152, 0, 84, 96, { size: 50, hot: 1, hcol: P.orange, col: P.white });
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "How it runs",
          bg: "pink",
          t: "How it *runs*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "First, both classifiers are trained on pages with known labels. Then they run on the new pages, like this. [a]First, phi one guesses every page from its words. One page is wrong. Its words sound like sport, but it is about news.",
            "[b]Now each page counts the labels around it. [c]Phi two looks again, at the words and the neighbors together. All the neighbors say news. So the page changes its mind.",
            "[d]Its neighbors now see a new label, so we go around again. Stop when nothing changes, or after a fixed number of rounds.",
          ],
          draw(S) {
            const { P } = S,
              fx = S.q("c", 0.6, 3.6),
              N = {
                a: [260, 340, "", "page"],
                b: [230, 620, "", "page"],
                c: [510, 480, "", "page"],
                d: [770, 330, "", "page"],
                e: [770, 650, "", "page"],
              };
            const tx = (k) =>
              k === "c"
                ? [
                    [1, " "],
                    [["a", 0.6], "sport"],
                    [["c", 3.6], "news"],
                  ]
                : [
                    [1, " "],
                    [["a", 0.6], "news"],
                  ];
            S.net(N, "a-c b-c c-d c-e a-b d-e", {
              r: 70,
              col: { a: P.blue, b: P.blue, d: P.blue, e: P.blue, c: S.mix(P.orange, P.blue, fx) },
              q: S.q(1, 0.5, 0.4),
              pk: [
                ...["a-c", "b-c", "d-c", "e-c"].map((e, i) => [e, "b", 0.3 + i * 0.15, undefined, P.blue]),
                ...["c-a", "c-b", "c-d", "c-e"].map((e, i) => [e, "d", 0.3 + i * 0.1, undefined, P.blue]),
              ],
              over: () => {
                for (const k in N) S.flip(tx(k), (t) => S.txt(t, N[k][0], N[k][1] + 12, { size: 36, f: S.F.h }));
              },
              ring: { c: [P.orange, S.win(["a", 2], ["c", 3.4])] },
            });
            S.pill("φ1: words only", 1200, 320, { size: 40, fill: P.ink, q: S.q("a", 0.5, 0.2) });
            S.pill("news 4, sport 0", 1200, 425, { size: 40, fill: P.blue, q: S.q("b", 0.5, 1) });
            S.pill("φ2: words + neighbors", 1200, 530, { size: 36, fill: P.ml, q: S.q("c", 0.5, 0.2) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Relational: every unknown node takes the average of its neighbors, again and again",
            "Iterative: one classifier for the facts, a second one that also sees the neighbors",
            "Neither is sure to settle, so set a limit on the rounds",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Relational classification: every unknown node takes the average of its neighbors, again and again. [b]Iterative classification: one classifier for the facts, and a second one that also sees the neighbors. [c]Neither one is guaranteed to settle, so we set a limit on the number of rounds.",
          ],
        },
      ],
    };
  })(),
);
