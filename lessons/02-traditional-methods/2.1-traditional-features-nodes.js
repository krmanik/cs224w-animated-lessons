LESSON(
  (() => {
    const G = { A: [330, 340], C: [560, 340], B: [560, 620], D: [800, 480], E: [1040, 480] },
      GE = "A-C B-C B-D C-D D-E",
      YL = "#FFC933";
    return {
      id: "2.1",
      tex: {
        e: "\\t1{\\lambda}\\,\\t2{c}\\;\\t3{=}\\;\\t4{A}\\,\\t5{c}",
        cl: "\\t1{e_v}\\;\\t2{=}\\;\\frac{\\t3{\\text{links between friends}}}{\\t4{\\text{possible links}}}",
        cs: "\\t1{c_v}\\;\\t2{=}\\;\\t6{\\frac{\\t3{1}}{\\t4{\\text{sum of distances}}}}",
      },
      symbols: [
        { tex: "k_v", col: "#D42A68", say: "k sub v", mean: "the degree of node v: how many neighbors it has" },
        { tex: "c_v", col: "#E0480E", say: "c sub v", mean: "the centrality of node v: how important it is" },
        { tex: "A", col: "#7A45E6", say: "A", mean: "the adjacency matrix: 1 where two nodes are joined, 0 where not" },
        {
          tex: "\\lambda",
          col: "#2456F5",
          say: "lambda",
          mean: "one single number that rescales the scores, so they do not grow forever",
        },
        { tex: "e_v", col: "#2456F5", say: "e sub v", mean: "the clustering coefficient of node v, between 0 and 1" },
      ],
      scenes: [
        {
          name: "The old recipe",
          bg: "orange",
          open: { n: "2.1", t: "Describe|a *node*", sub: "Turning one node into useful numbers", size: 128 },
          dot: [1000, 715, 0.85],
          chips: [["a", "node features", "numbers that describe a node, for an ordinary model"]],
          say: [
            "Before neural networks for graphs, people used a simple recipe. [a]Describe each node with a few numbers, called features. [b]Then hand those numbers to an ordinary model, like a random forest, to make the prediction.",
            "[c]So the numbers matter most. Which numbers describe a node well?",
          ],
          draw(S) {
            const { P } = S,
              a = S.sC(1290, 250, 62, 6),
              b = S.sBox(1290, 470, 250, 110, 6),
              c = S.sBox(1290, 690, 250, 120, 6);
            S.arrow(a, b, S.q("a", 0.5, 0.4));
            S.arrow(b, c, S.q("b", 0.5, 0.4));
            S.circ(1290, 250, 62 * S.back(S.q(1, 0.5, 0.6)), P.yellow, P.ink, 6);
            S.vec([0.9, 0.4, 0.7, 0.2], 1290, 470, { dir: "h", w: 62, h: 100, q: S.q("a", 0.5, 0.6), col: P.blue });
            S.mach("model", 1290, 690, 250, 120, { q: S.q("b", 0.5, 0.6) });
          },
        },
        {
          name: "Count the friends",
          bg: "paper",
          t: [[1, "First idea: the *degree*"]],
          dot: [1390, 640, 1],
          chips: [["w1", "node degree", "how many neighbors a node has"]],
          say: [
            "[w1]The simplest number is the degree. Just count the neighbors. [a]C and D have three. [b]B has two. [c]A and E have one.",
            "But degree treats every neighbor the same. [d]B has two links and A has only one. But who are those links to? Degree does not say.",
          ],
          draw(S) {
            const { P } = S,
              t = (v, c, d) => ["k = " + v, S.q(c, 0.5, d), P.mp, 0, -104, 40];
            S.net(G, GE, {
              r: 62,
              id: "g",
              col: YL,
              tag: {
                C: t(3, "a", 0.2),
                D: t(3, "a", 0.6),
                B: ["k = 2", S.q("b", 0.5, 0.2), P.mp, -150, 0, 40],
                A: t(1, "c", 0.2),
                E: t(1, "c", 0.6),
              },
              hl: { "B-C": S.win("d", null), "B-D": S.win("d", null), "A-C": S.win("d", null) },
            });
            S.pill("who are they?", 820, 720, { size: 46, fill: P.ink, q: S.q("d", 0.5, 2) });
          },
        },
        {
          name: "Important friends",
          bg: "yellow",
          t: "Important friends make you *important*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [
            ["w1", "centrality", "a score for how important a node is in the graph"],
            ["w2", "eigenvector centrality", "you are important if your neighbors are important"],
          ],
          say: [
            "So let us ask how important a node is. [w1]A score for that is called a centrality, and there are several. Our first one says: you are important if your neighbors are important. [w2]This is eigenvector centrality.",
            "That sounds circular, but we can compute it. [a]Give every node a score of one. [b]Then replace each score by the sum of the neighbors' scores, [c]and shrink all of them, so the biggest is one again. Repeat until nothing changes.",
            "[d]Here is where it settles. C and D win, with a score of one. B gets zero point eight seven. A and E get zero point four three.",
          ],
          draw(S) {
            const { P } = S,
              on = S.on("d"),
              f = { A: "0.43", B: "0.87", C: "1", D: "1", E: "0.43" },
              sz = { A: 52, B: 68, C: 76, D: 76, E: 52 },
              g = S.q("d", 0.8),
              n = { A: "1", B: "2", C: "3", D: "3", E: "1" },
              h = { A: "0.33", B: "0.67", C: "1", D: "1", E: "0.33" };
            S.net(G, GE, {
              x: -20,
              rr: (k) => S.lerp(62, sz[k], g),
              col: (k) => S.mix(P.yellow, P.orange, g * { A: 0.1, B: 0.6, C: 1, D: 1, E: 0.1 }[k]),
              size: 36,
              txt: Object.fromEntries(
                "ABCDE".split("").map((k) => [
                  k,
                  [
                    [1, k],
                    ["a", "1"],
                    [["b", 2.2], n[k]],
                    [["c", 0.8], h[k]],
                    [["d", 0.3], f[k]],
                  ],
                ]),
              ),
              pk: ["A-C", "C-A", "B-C", "C-B", "B-D", "D-B", "C-D", "D-C", "D-E", "E-D"].map((e) => [e, "b", 0.5]),
            });
            S.pill("add up your neighbors", 1260, 320, { size: 36, fill: P.blue, q: S.q("b", 0.5, 0.4) });
            S.pill("shrink, then repeat", 1260, 420, { size: 36, fill: P.ink, q: S.q("c", 0.5, 0.3) });
            S.pill("settled", 1260, 520, { size: 40, fill: P.orange, q: S.q("d", 0.5, 0.6) });
          },
        },
        {
          name: "The same thing as math",
          bg: "blue",
          t: "The same rule, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          chips: [
            ["e", "eigenvector", "a list that a matrix only stretches or shrinks"],
            ["w1", "eigenvalue λ", "how much the matrix stretches its eigenvector"],
          ],
          say: [
            "Here is that rule as a formula. [a]Small {*c*|c} is the list of all the scores. [b]Multiplying by the matrix {*A*|A} adds up the neighbors, for every node at once.",
            "[c]And lambda is just one number, that does the shrinking. [d]Check it for node C. Its neighbors have zero point four three, zero point eight seven, and one. The sum is two point three. Lambda is also two point three, so C gets one.",
            "[e]A list that only gets rescaled by the matrix is called an eigenvector, [w1]and lambda is its eigenvalue. A graph has several. We take the largest one, because only that one gives every node a positive score.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7),
              y = S.lerp(440, 335, u),
              z = S.lerp(230, 150, u);
            S.read("e", {
              x: 720,
              y,
              z,
              cols: { 1: P.mb, 2: P.mo, 4: P.ml, 5: P.mo },
              ly: S.lerp(690, 500, u),
              st: [
                ["a", [2, 5], "all the scores", P.orange],
                ["b", [4], "add up the neighbors", P.ml],
                ["c", [1], "one number", P.blue],
                ["d", null],
              ],
            });
            if (S.on("d")) {
              S.lab("0.43 + 0.87 + 1 = 2.30", 720, 560, { size: 66, q: S.q("d", 0.5, 1.2) });
              S.lab("2.30 ÷ 2.30 = 1", 720, 660, { size: 66, col: P.mo, q: S.q("d", 0.5, 6.5) });
              S.pill("c = eigenvector", 480, 762, { size: 40, fill: P.orange, q: S.q("e", 0.5, 1.4) });
              S.pill("λ = largest eigenvalue", 930, 762, { size: 40, fill: P.blue, q: S.q("e", 0.5, 3.6) });
            }
          },
        },
        {
          name: "The bridge",
          bg: "pink",
          t: "Do paths go *through* you?",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [
            ["w1", "shortest path", "the way between two nodes with the fewest steps"],
            ["w2", "betweenness centrality", "how many shortest paths go through a node"],
          ],
          say: [
            "The next centrality. [w1]A node is important if many shortest paths go through it. [w2]This is betweenness centrality.",
            "[a]From A to B, the shortest way goes through C. [b]From A to D, through C again. [c]And from A to E, through C, and then D. [d]So C sits on three shortest paths. D sits on three as well. The others sit on none.",
            "Think of a bridge in a city. [e]Everybody has to cross it.",
          ],
          draw(S) {
            const { P } = S,
              a = S.win("a", "b"),
              b = S.win("b", "c"),
              c = S.win("c", "d"),
              d = S.win("d", null);
            S.net(G, GE, {
              x: -20,
              y: 25,
              r: 62,
              col: YL,
              hl: { "A-C": Math.max(a, b, c), "B-C": a, "C-D": Math.max(b, c), "D-E": c },
              ring: { C: [P.orange, Math.max(a, b, c, d)], D: [P.orange, Math.max(c, d)] },
              pk: [
                ["A-C", "a", 0.4],
                ["C-B", "a", 1.5],
                ["A-C", "b", 0.3],
                ["C-D", "b", 1.4],
                ["A-C", "c", 0.3],
                ["C-D", "c", 1.4],
                ["D-E", "c", 2.5],
              ],
              tag: {
                C: ["3 paths", S.q("d", 0.5, 0.3), P.orange, 0, -105, 38],
                D: ["3 paths", S.q("d", 0.5, 2.2), P.orange, 20, -105, 38],
              },
            });
            S.pill("like a bridge", 1260, 300, { size: 44, fill: P.ink, q: S.q("e", 0.5) });
          },
        },
        {
          name: "Close to everyone",
          bg: "lilac",
          t: "How *close* are you to everyone?",
          card: [90, 205, 1420, 610],
          dot: [1405, 705, 0.6],
          chips: [["w1", "closeness centrality", "one divided by the total distance to all other nodes"]],
          say: [
            "And one more. How near are you to all the others? [w1]This is closeness centrality. [a]Count the steps from D. Two to A, one to B, one to C, and one to E. That makes five.",
            "[b]Now from A. One to C, two to B, two to D, and three to E. That makes eight.",
            "[c]Closeness is one divided by that sum. So D gets one fifth, [d]and A gets one eighth. D is closer to everyone.",
          ],
          draw(S) {
            const { P } = S,
              D = { A: 2, B: 1, C: 1, E: 1, D: 0 },
              Q = { A: 0, C: 1, B: 2, D: 2, E: 3 },
              f = (k) => [
                [1, k],
                ["a", k === "D" ? "D" : String(D[k])],
                ["b", k === "A" ? "A" : String(Q[k])],
                ["c", k],
              ];
            S.net(G, GE, {
              x: -30,
              y: -20,
              r: 60,
              col: (k) =>
                S.mix(
                  S.mix(P.yellow, P.orange, k === "D" ? S.win("a", "b") + S.win("c", null) : 0),
                  P.blue,
                  k === "A" ? S.win("b", "c") + S.win("d", null) : 0,
                ),
              txt: Object.fromEntries("ABCDE".split("").map((k) => [k, f(k)])),
            });
            S.lab("D:  2 + 1 + 1 + 1 = 5", 1240, 300, { size: 40, col: P.mo, q: S.q("a", 0.5, 1.5) });
            S.lab("A:  1 + 2 + 2 + 3 = 8", 1240, 370, { size: 40, col: P.mb, q: S.q("b", 0.5, 1.5) });
            S.pill("D: 1/5", 1190, 590, { size: 46, fill: P.orange, q: S.q("c", 0.5, 2.2) });
            S.pill("A: 1/8", 1000, 700, { size: 46, fill: P.blue, q: S.q("d", 0.5, 0.2) });
          },
        },
        {
          name: "Are your friends friends?",
          bg: "paper",
          t: [[1, "Are your friends *friends?*"]],
          card: [860, 225, 640, 560, "c"],
          dot: [760, 300, 0.62],
          chips: [
            ["w1", "ego network", "a node, its neighbors, and the links between them"],
            ["w2", "clustering coefficient", "the share of a node's friend pairs that are linked"],
          ],
          say: [
            "So far, we measured importance. Now let us look at the shape around a node. Are your friends also friends with each other?",
            "[a]Take node v. It has four friends. [w1]Together with the links among them, they are its ego network. [b]Four friends can form six pairs. [c]Here, three of those pairs are linked.",
            "[d]Three out of six is one half. [w2]This is the clustering coefficient. One means all your friends know each other. Zero means none do.",
            "[e]And every linked pair makes a triangle with you. So we are really counting triangles.",
          ],
          draw(S) {
            const { P } = S,
              N = { v: [430, 505, "v"], a: [240, 320, ""], b: [620, 320, ""], c: [240, 690, ""], d: [620, 690, ""] },
              p = "a-b a-d a-c b-c b-d c-d".split(" "),
              q = S.win("b", "c");
            if (S.on("e"))
              S.fade(S.q("e", 0.6) * 0.8, () => {
                for (const [i, j] of ["ab", "ac", "cd"])
                  (S.c.beginPath(),
                    S.c.moveTo(430, 505),
                    S.c.lineTo(N[i][0], N[i][1]),
                    S.c.lineTo(N[j][0], N[j][1]),
                    S.c.closePath(),
                    S.fill("#FFD9A8"));
              });
            S.net(N, "v-a v-b v-c v-d a-b a-c c-d", {
              r: 58,
              col: (k) => (k === "v" ? P.orange : P.sky),
              eq: (e, i) => (i < 4 ? S.q(1, 0.5, 0.8 + i * 0.1) : S.q("c", 0.5, 0.2 + (i - 4) * 0.4)),
              hl: { "a-b": S.win("c", null), "a-c": S.win("c", null), "c-d": S.win("c", null) },
            });
            if (q > 0)
              p.forEach((e, i) => {
                const [a, b] = e.split("-");
                S.link(S.sC(N[a][0], N[a][1], 58), S.sC(N[b][0], N[b][1], 58), {
                  q: S.q("b", 0.4, 0.3 + i * 0.2),
                  dash: [3, 20],
                  w: 8,
                  col: P.mb,
                  alpha: q,
                  bend: e === "a-d" || e === "b-c" ? 0.22 : 0,
                });
              });
            S.lab("linked pairs: 3", 1180, 360, { size: 52, col: P.mo, q: S.q("c", 0.5, 1) });
            S.lab("possible pairs: 6", 1180, 450, { size: 52, col: P.mb, q: S.q("c", 0.5, 1.5) });
            S.lab("3 ÷ 6 = 0.5", 1180, 560, { size: 76, q: S.q("d", 0.5, 0.3) });
            S.pill("3 triangles", 1180, 690, { size: 44, fill: P.orange, q: S.q("e", 0.5, 0.6) });
          },
        },
        {
          name: "Count every small pattern",
          bg: "yellow",
          t: "Count every *small pattern*",
          card: [90, 205, 1420, 610],
          dot: [1405, 335, 0.55],
          chips: [
            ["a", "graphlet", "a small connected pattern of nodes, seen from one of its nodes"],
            ["w1", "orbit", "a place where you can stand in a graphlet"],
            ["w2", "graphlet degree vector", "how often a node stands in each orbit. GDV for short"],
          ],
          say: [
            "Why stop at triangles? [a]Take every small connected pattern, and every place you can stand in it. These are called graphlets. [b]With up to three nodes, [w1]there are four places, called orbits: the end of an edge, the middle of a path, a corner of a triangle, and the end of a path.",
            "[c]Now count, for node v, how often it stands in each place. [d]It ends two edges. It is the middle of one path. It is in no triangle. And it ends two paths.",
            "[e]So v becomes the list two, one, zero, two. [w2]This is its graphlet degree vector. With patterns of up to five nodes, you get seventy three numbers. That is a detailed fingerprint of the area around the node.",
          ],
          draw(S) {
            const { P } = S,
              r = 26,
              Y0 = S.lerp(420, 330, S.q("c", 0.6)),
              dot = (x, y, h, q) => S.circ(x, y, r * S.back(q), h ? P.orange : P.sky, P.ink, 5),
              X = [300, 560, 820, 1080],
              q = (i) => S.q("b", 0.5, 0.2 + i * 0.8),
              W = [
                [
                  [0, -45, 1],
                  [0, 45],
                ],
                [
                  [-55, 45],
                  [0, -35, 1],
                  [55, 45],
                ],
                [
                  [-55, 45],
                  [0, -40, 1],
                  [55, 45],
                ],
                [
                  [-55, -35, 1],
                  [0, 45],
                  [55, -35],
                ],
              ],
              E = [
                [[0, 1]],
                [
                  [0, 1],
                  [1, 2],
                ],
                [
                  [0, 1],
                  [1, 2],
                  [0, 2],
                ],
                [
                  [0, 1],
                  [1, 2],
                ],
              ],
              V = ["2", "1", "0", "2"];
            S.fade(1, () => {
              W.forEach((w, i) => {
                const e = S.on("b") ? q(i) : 0;
                if (!e) return;
                const p = w.map((v) => S.sC(X[i] + v[0], Y0 + v[1], r, 5));
                E[i].forEach(([a, b]) => S.link(p[a], p[b], { q: e, w: 7 }));
                w.forEach((v) => dot(X[i] + v[0], Y0 + v[1], v[2], e));
                S.cell(V[i], X[i], 460, 100, 88, {
                  q: S.q("d", 0.4, 0.4 + i * 1.9),
                  size: 48,
                  hot: S.win(["d", 0.4 + i * 1.9], ["d", 2.3 + i * 1.9]),
                });
              });
            });
            S.show(1, "b", () =>
              S.pill("graphlets = small patterns", 690, 430, { size: 52, fill: P.ink, q: S.q(1, 0.5, 0.8) }),
            );
            if (S.on("c")) {
              const s = (k) => S.win(["d", 0.4 + k * 1.9], ["d", 2.3 + k * 1.9]);
              S.net(
                { p: [330, 660, ""], x: [510, 660, ""], v: [690, 660, "v"], y: [870, 660, ""], w: [1050, 660, ""] },
                "v-x v-y x-p y-w",
                {
                  at: "c",
                  r: 50,
                  col: (k) => (k === "v" ? P.orange : P.sky),
                  hl: {
                    "v-x": Math.max(s(0), s(1), s(3)),
                    "v-y": Math.max(s(0), s(1), s(3)),
                    "x-p": s(3),
                    "y-w": s(3),
                  },
                  hc: P.blue,
                },
              );
            }
            S.pill("73 numbers", 1290, 660, { size: 40, fill: P.blue, q: S.q("e", 0.5, 4) });
          },
        },
        {
          name: "Remember",
          bg: "blue",
          recap: [
            "Degree counts neighbors. Centrality asks how important a node is",
            "Clustering and graphlets describe the shape around a node",
            "Importance finds the stars. Shape finds the role a node plays",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Degree counts neighbors, and centrality asks how important a node is. [b]Clustering and graphlets describe the shape around a node. [c]Importance helps you find the stars, like a famous user. Shape helps you find the role, like what a protein does in a cell.",
          ],
        },
      ],
    };
  })(),
);
