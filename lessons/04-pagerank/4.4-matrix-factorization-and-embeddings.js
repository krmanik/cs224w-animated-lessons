LESSON(
  (() => {
    const Z = [
        [0.77, 0.77, 0.9, 0.42],
        [0.21, 0.21, -0.14, -0.45],
      ],
      A = [
        [0, 1, 1, 0],
        [1, 0, 1, 0],
        [1, 1, 0, 1],
        [0, 0, 1, 0],
      ],
      K = ["A", "B", "C", "D"];
    return {
      id: "4.4",
      tex: {
        dw: "\\t1{\\log}\\Big(\\t2{\\mathrm{vol}(G)}\\,\\t3{\\Big(\\frac{1}{T}\\sum_{r=1}^{T}}\\,\\t4{(D^{-1}A)^r}\\t3{\\Big)}\\,\\t5{D^{-1}}\\Big)\\;-\\;\\t6{\\log b}",
        m: "\\t1{\\min_{Z}}\\;\\;\\t2{\\big\\|}\\;\\t3{A}\\;\\t4{-}\\;\\t5{Z^{\\top}Z}\\;\\t2{\\big\\|}",
      },
      symbols: [
        { tex: "A", col: "#7A45E6", say: "A", mean: "the adjacency matrix: 1 for an edge, 0 for none" },
        { tex: "Z", col: "#E0480E", say: "capital Z", mean: "the table of embeddings: one column for each node" },
        {
          tex: "Z^{\\top}Z",
          col: "#E0480E",
          say: "Z transpose Z",
          mean: "the dot product of every node with every node, all in one table",
        },
        {
          tex: "\\min_Z",
          col: "#2456F5",
          say: "minimize over Z",
          mean: "pick the Z that makes what follows as small as possible",
        },
        { tex: "\\|\\cdot\\|", col: "#2A2140", say: "norm", mean: "the total size of all the errors" },
        { tex: "D^{-1}", col: "#D42A68", say: "D to the minus one", mean: "divide by the degree of each node" },
        { tex: "T", col: "#E0480E", say: "T", mean: "the window: how many steps of a walk count as together" },
        { tex: "\\mathrm{vol}(G)", col: "#D42A68", say: "vol of G", mean: "the volume: the sum of all degrees" },
        { tex: "b", col: "#2456F5", say: "b", mean: "how many random strangers are used in training" },
      ],
      scenes: [
        {
          name: "One idea behind it all",
          bg: "orange",
          open: { n: "4.4", t: "A hidden|*connection*", sub: "Embeddings are a matrix, split in two", size: 120 },
          dot: [1000, 715, 0.85],
          say: [
            "We have seen embeddings, and we have seen matrices. [a]Here is the surprise. They are two views of the same thing.",
            "[b]Learning embeddings means splitting one big matrix into two thin ones.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.8, 0.3);
            const m = (x, y, w, h, c, q) =>
              S.at(
                x,
                y,
                () => {
                  S.rr(-w / 2, -h / 2, w, h, 18);
                  S.fill(c, P.ink, 6);
                  S.c.save();
                  S.rr(-w / 2, -h / 2, w, h, 18);
                  S.c.clip();
                  for (let i = -w / 2 + 45; i < w / 2 - 5; i += 45)
                    S.poly(
                      [
                        [i, -h / 2],
                        [i, h / 2],
                      ],
                      { w: 3, alpha: 0.35 },
                    );
                  for (let i = -h / 2 + 45; i < h / 2 - 5; i += 45)
                    S.poly(
                      [
                        [-w / 2, i],
                        [w / 2, i],
                      ],
                      { w: 3, alpha: 0.35 },
                    );
                  S.c.restore();
                },
                { k: S.back(q) },
              );
            m(1270, S.lerp(400, 320, b), S.lerp(315, 270, b), S.lerp(315, 270, b), P.lilac, S.q("a", 0.6, 0.2));
            S.lab("≈", 1270, 515, { size: 80, col: P.white, q: b });
            m(1150, 680, 90, 225, P.yellow, b);
            S.lab("×", 1235, 680, { size: 64, col: P.white, q: b });
            m(1390, 680, 225, 90, P.yellow, b);
          },
        },
        {
          name: "The simplest wish",
          bg: "paper",
          t: [[1, "The *simplest* wish"]],
          card: [840, 215, 670, 590, "b"],
          dot: [720, 740, 0.62],
          chips: [["a", "inner product decoder", "the dot product of two lists is the score of the pair"]],
          say: [
            "Take the simplest idea of similar: two nodes are similar if there is an edge between them. [a]Then we want the dot product to be about one for every edge, and about zero for every pair without one.",
            "[b]But ones and zeros for every pair: that is just the adjacency matrix {*A*|A}. So the dot products should copy that table.",
          ],
          draw(S) {
            const { P } = S,
              a = S.q("a", 0.6);
            S.net({ A: [260, 350], B: [270, 640], C: [500, 490], D: [720, 490] }, "A-B A-C B-C C-D", {
              r: 60,
              col: P.yellow,
              hl: a,
              el: {
                "A-B": ["1", S.q("a", 0.5, 0.6), P.orange, 38],
                "A-C": ["1", S.q("a", 0.5, 0.8), P.orange, 38],
                "B-C": ["1", S.q("a", 0.5, 1), P.orange, 38],
                "C-D": ["1", S.q("a", 0.5, 1.2), P.orange, 38],
              },
            });
            const p = S.link(S.sC(260, 350, 60), S.sC(720, 490, 60), {
                dash: [3, 20],
                w: 8,
                col: P.mb,
                q: S.q("a", 0.6, 3),
                bend: -0.12,
              }),
              m = S.along(p, 0.5);
            S.pill("0", m[0], m[1], { size: 38, fill: P.blue, q: S.q("a", 0.5, 3.4) });
            S.mat(A, 1200, 510, 112, 102, {
              at: "b",
              rl: K,
              cl: K,
              lc: [P.yellow],
              ls: 33,
              size: 46,
              name: "",
              hot: (i, j) => A[i][j] * 0.55 * S.q("b", 0.5, 1.5),
            });
          },
        },
        {
          name: "Two numbers per node",
          bg: "yellow",
          t: "Try it with *two numbers*",
          card: [90, 205, 1420, 610],
          dot: [1430, 745, 0.42],
          say: [
            "Let us try, with only two numbers per node. Here are the best ones. [a]A gets zero point seven seven, and zero point two one. C gets zero point nine, and minus zero point one four.",
            "[b]Multiply and add: A and C give zero point six six. They have an edge, so the wish was one. [c]A and D give zero point two three. No edge, so the wish was zero.",
            "[d]Not perfect. But edges get clearly higher scores than the missing edge. With more numbers per node, the copy gets better. But a perfect copy is usually out of reach, because the lists are much shorter than the table.",
          ],
          draw(S) {
            const { P } = S;
            S.mat(
              Z.map((r) => r.map((v) => v.toFixed(2).replace("-", "−"))),
              410,
              470,
              140,
              124,
              {
                cl: K,
                lc: [P.yellow],
                ls: 36,
                size: 42,
                hcol: (i, j) => (Z[i][j] < 0 ? P.sky : "#FFC7AD"),
                hot: (i, j) => Math.min(1, Math.abs(Z[i][j])) + 0,
                q: (i, j) => S.q(1, 0.45, 1.6 + (i + j) * 0.12),
              },
            );
            S.pill("two numbers each", 410, 700, { size: 38, fill: P.ink, q: S.q(1, 0.5, 2.6) });
            const T = [
                ["A–B", "0.64", 1],
                ["A–C", "0.66", 1],
                ["C–D", "0.44", 1],
                ["A–D", "0.23", 0],
              ],
              cu = [
                ["d", 0.2],
                ["b", 1.6],
                ["d", 0.6],
                ["c", 1.4],
              ];
            T.forEach(([k, v, e], i) => {
              const y = 310 + i * 108,
                x = 850,
                q = S.q(cu[i][0], 0.5, cu[i][1]),
                w = 380 * +v;
              if (!q) return;
              S.lab(k, x, y, { size: 46, q });
              S.rr(x + 90, y - 34, Math.max(16, w * q), 68, 14);
              S.fill(e ? P.orange : P.sky, P.ink, 5);
              S.lab(v, x + 90 + w * q + 62, y, { size: 44, q });
              S.pill(e ? "edge" : "no edge", x + 530, y, {
                size: 30,
                fill: e ? P.orange : P.blue,
                q: S.q(cu[i][0], 0.5, cu[i][1] + 0.8),
              });
            });
          },
        },
        {
          name: "The goal in symbols",
          bg: "blue",
          t: "The goal, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          chips: [
            ["c", "Frobenius norm", "the size of a table: square every number, add up, take the root"],
            ["w1", "matrix factorization", "splitting one big matrix into two thin ones"],
          ],
          say: [
            "In one line. [a]{*Z* transpose *Z*|Z transpose Z} is the table of all the dot products. [b]Subtract it from {*A*|A}, and you get the errors. [c]The bars measure the total size of the errors. [d]And we look for the table {*Z*|Z} that makes them as small as possible.",
            "[w1]This is called matrix factorization. So embeddings trained on edges, with a dot product, are really splitting the matrix {*A*|A}.",
          ],
          draw(S) {
            const { P } = S;
            S.read("m", {
              x: 740,
              y: 450,
              z: 165,
              cols: { 1: P.mb, 3: P.ml, 5: P.mo },
              ly: 665,
              st: [
                ["a", [5], "all the dot products", P.orange],
                ["b", [3, 4, 5], "the errors", P.ml],
                ["c", [2], "their total size", P.ink],
                ["d", [1], "make it small", P.blue],
                [2, null, "matrix factorization", P.ink],
              ],
            });
          },
        },
        {
          name: "Walks are matrices too",
          bg: "pink",
          t: "Random walks are *matrices too*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          say: [
            "And what about random walks? [a]DeepWalk and node2vec do the same thing. They also split a matrix. It is just a richer one.",
            "[b]It mixes the chances of getting from node to node in one step, in two steps, in three steps, and so on.",
            "[c]So PageRank, random walks, and embeddings are close relatives. They all come from the matrix of the graph.",
          ],
          draw(S) {
            const { P } = S;
            const mk = (x, t, c, q) => {
              S.at(
                x,
                430,
                () => {
                  S.rr(-95, -95, 190, 190, 20);
                  S.fill(c, P.ink, 6);
                  for (let i = 0; i < 4; i++)
                    for (let j = 0; j < 4; j++) {
                      const v = Math.abs(S.nz(i * 4 + j, x));
                      S.rr(-82 + j * 42, -82 + i * 42, 36, 36, 8);
                      S.fill(S.mix("#FFFFFF", P.ink, v * 0.6));
                    }
                },
                { k: S.back(q) },
              );
              S.lab(t, x, 575, { size: 38, q });
            };
            ["1 step", "2 steps", "3 steps"].forEach((t, i) => {
              mk(260 + i * 290, t, [P.orange, P.yellow, P.lilac][i], S.q("b", 0.5, 0.4 + i * 0.9));
              if (i < 2) S.lab("+", 405 + i * 290, 430, { size: 70, q: S.q("b", 0.5, 0.8 + i * 0.9) });
            });
            S.lab("+ …", 1010, 430, { size: 70, q: S.q("b", 0.5, 3) });
            S.show(1, "b", () => {
              const q = S.q(1, 0.5, 1);
              S.block("DeepWalk", 480, 470, 360, 130, { q, col: P.yellow });
              S.block("node2vec", 920, 470, 360, 130, { q: S.q(1, 0.5, 1.4), col: P.lilac });
            });
            S.pill("all from one matrix", 650, 710, { size: 46, fill: P.ink, q: S.q("c", 0.5, 0.4) });
          },
        },
        {
          name: "The table behind DeepWalk",
          bg: "yellow",
          t: "The table behind *DeepWalk*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "Curious? This is the exact table that DeepWalk splits. You do not need to learn it by heart, but you can read it. [a]{*D* to the minus one, times *A*|D to the minus one, times A} holds the chances for one step of a walk. The power {*r*|r} means {*r*|r} steps.",
            "[b]This part takes the average over one step, two steps, and so on, up to {*T*|T}. That is the window: how many steps still count as together.",
            "[c]The volume is the sum of all the degrees. Together with {*D* to the minus one|D to the minus one} at the end, it corrects for busy nodes. [d]And {*b*|b} is the number of random strangers we used in training.",
          ],
          draw(S) {
            const { P } = S;
            S.read("dw", {
              x: 795,
              y: 445,
              z: 112,
              b: 1480,
              cols: { 2: P.mp, 3: P.mo, 4: P.ml, 5: P.mp, 6: P.mb },
              ly: 700,
              st: [
                ["a", [4], "the chances after r steps", P.ml],
                ["b", [3], "average over the window", P.orange],
                ["c", [2, 5], "correct for busy nodes", P.pink],
                ["d", [6], "b random strangers", P.blue],
              ],
            });
          },
        },
        {
          name: "Three limits",
          bg: "lilac",
          t: "Three things they *cannot do*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "transductive", "works only for the nodes it has seen in training"],
            ["b", "structural similarity", "two nodes that play the same role, even if they are far apart"],
            ["c", "node features", "what we know about a node, like an age or a text"],
          ],
          say: [
            "These embeddings are useful, but they have three limits. [a]First, a new node. If somebody joins tomorrow, they have no column in the table, and you must train again. [w1]Methods like this are called transductive: they only work for the nodes they have seen.",
            "[b]Second, roles. These two nodes both sit in the corner of a triangle. But they are far apart, so their numbers look nothing alike.",
            "[c]Third, facts. An age, a text, or a photo: these methods cannot use what you know about a node.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "new nodes",
                  "no column in the table",
                  P.white,
                  () => {
                    const a = S.sC(-90, -50, 38, 5),
                      b = S.sC(-110, 70, 38, 5),
                      c = S.sC(0, 10, 38, 5),
                      d = S.sC(120, 10, 44, 5);
                    S.link(a, b, { w: 6 });
                    S.link(a, c, { w: 6 });
                    S.link(b, c, { w: 6 });
                    S.link(c, d, { w: 7, dash: [3, 16], col: P.orange });
                    for (const v of [a, b, c]) S.circ(v.x, v.y, 38, P.sky, P.ink, 5);
                    S.circ(120, 10, 44, P.orange, P.ink, 5);
                    S.txt("?", 120, 10, { size: 46, f: S.F.h, col: P.white });
                  },
                ],
                [
                  "b",
                  "same role",
                  "far apart, so not similar",
                  P.white,
                  () => {
                    const p = [
                        [-150, -10],
                        [-90, -75],
                        [-90, 55],
                        [-30, -10],
                        [30, -10],
                        [90, -75],
                        [90, 55],
                        [150, -10],
                      ],
                      s = p.map((v) => S.sC(...v, 26, 5));
                    [
                      [0, 1],
                      [0, 2],
                      [1, 2],
                      [1, 3],
                      [2, 3],
                      [3, 4],
                      [4, 5],
                      [4, 6],
                      [5, 6],
                      [5, 7],
                      [6, 7],
                    ].forEach(([a, b]) => S.link(s[a], s[b], { w: 5 }));
                    p.forEach((v, i) => S.circ(...v, 26, i === 0 || i === 7 ? P.orange : P.sky, P.ink, 5));
                  },
                ],
                [
                  "c",
                  "facts",
                  "age, text, photo",
                  P.white,
                  () => {
                    S.face("ana", -95, 0, 72);
                    S.ico("doc", 60, -45, 44);
                    S.ico("music", 145, 40, 44);
                    S.at(0, 0, () => S.ico("cross", 100, 0, 96, { q: S.q("c", 0.5, 1.6) }));
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Embeddings split a big matrix into two thin ones",
            "Random walk methods split a richer matrix",
            "New nodes, roles, and facts are a problem. Graph neural networks will fix that",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Learning embeddings means splitting a big matrix into two thin ones. [b]Random walk methods do it too, with a richer matrix. [c]New nodes, roles, and facts are still a problem. Graph neural networks will fix that, two lectures from now.",
          ],
        },
      ],
    };
  })(),
);
