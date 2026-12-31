LESSON(
  (() => {
    const T = { A: [-110, -80, ""], B: [110, -80, ""], C: [0, 40, ""], D: [0, 170, ""] },
      TE = "A-B A-C B-C C-D",
      Q = { A: [-100, -80, ""], B: [100, -80, ""], C: [100, 110, ""], D: [-100, 110, ""] },
      QE = "A-B B-C C-D D-A";
    return {
      id: "2.3",
      tex: {
        k: "\\t1{K(G,G')}\\;\\t2{=}\\;\\t3{\\phi(G)}^{\\t4{\\top}}\\;\\t5{\\phi(G')}",
        w: "\\t1{c^{(k+1)}(v)}\\;\\t2{=}\\;\\t3{\\text{HASH}}\\big(\\t4{c^{(k)}(v)}\\,,\\;\\t5{\\{c^{(k)}(u)\\}_{u\\in N(v)}}\\big)",
      },
      symbols: [
        { tex: "K(G,G')", col: "#7A45E6", say: "K of G and G prime", mean: "the kernel: how similar two graphs are" },
        { tex: "\\phi(G)", col: "#E0480E", say: "phi of G", mean: "the list of numbers that describes graph G" },
        {
          tex: "\\top",
          col: "#2A2140",
          say: "transpose",
          mean: "here: multiply the two lists item by item, and add up",
        },
        { tex: "c^{(k)}(v)", col: "#E0480E", say: "c k of v", mean: "the color of node v after k rounds" },
        {
          tex: "\\text{HASH}",
          col: "#7A45E6",
          say: "hash",
          mean: "a rule that gives every different input its own new color",
        },
      ],
      scenes: [
        {
          name: "Compare two graphs",
          bg: "orange",
          open: { n: "2.3", t: "Compare|*graphs*", sub: "How alike are two graphs?", size: 132 },
          dot: [960, 725, 0.8],
          say: [
            "Now we want to describe a whole graph at once. [a]For example, a molecule. If we can say how alike two molecules are, [b]then a new one that looks like a known poison is suspicious.",
            "So the question is: how alike are two graphs?",
          ],
          draw(S) {
            const { P } = S;
            S.circ(1140, 330, 150 * S.back(S.q("a", 0.6)), P.cream, P.ink, 6);
            S.circ(1410, 560, 150 * S.back(S.q("a", 0.6, 0.4)), P.yellow, P.ink, 6);
            S.ico("mol", 1140, 330, 92, { q: S.q("a", 0.6, 0.2) });
            S.ico("mol", 1410, 560, 92, { q: S.q("a", 0.6, 0.6), rot: 1 });
            S.pill("alike?", 1290, 435, { size: 46, fill: P.ink, q: S.q("b", 0.5, 0.3) });
          },
        },
        {
          name: "A score for two graphs",
          bg: "blue",
          t: "A *kernel*: one score for two graphs",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          chips: [
            ["w1", "kernel", "a score that says how alike two graphs are"],
            ["w2", "feature vector φ", "the list of numbers that stands for a graph"],
          ],
          say: [
            "[w1]The classic tool is called a kernel. It takes two graphs, and gives back one number. A big number means very alike.",
            "[a]Inside, [w2]each graph is turned into a list of numbers, written {*φ*|phi}. [b]Then we multiply the two lists, item by item, and add up. That is all that the small T sign asks for.",
            "So everything depends on one question. What do we put in the list?",
          ],
          draw(S) {
            const { P } = S;
            S.read("k", {
              x: 720,
              y: 430,
              z: 145,
              cols: { 1: P.ml, 3: P.mo, 5: P.mb },
              ly: 640,
              st: [
                ["a", [3, 5], "each graph becomes a list", P.orange],
                ["b", [4], "multiply and add up", P.ink],
                [3, null],
              ],
            });
            S.pill("what goes in the list?", 720, 640, { size: 50, fill: P.ml, q: S.q(3, 0.5, 2) });
          },
        },
        {
          name: "A bag of things",
          bg: "paper",
          t: [[1, "Just *count* things"]],
          dot: [800, 790, 0.5],
          chips: [["w1", "bag of words", "describing a text by counting its words, without their order"]],
          say: [
            "Think of a page of text. [w1]You can describe it by counting its words. Let us do the same with a graph.",
            "[a]Here is a simple try: count the nodes by degree. The left graph has one node of degree one, two nodes of degree two, and one of degree three. [b]That gives the list one, two, one.",
            "[c]The right graph has none, two, and two. [d]The lists differ, so we can tell the graphs apart. The two famous kernels do the same, but they count something richer.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "1, 2, 1",
                  "",
                  P.white,
                  () => {
                    S.net(T, TE, {
                      r: 42,
                      y: -40,
                      x: -160,
                      k: 0.88,
                      col: { D: P.sky, A: P.yellow, B: P.yellow, C: P.orange },
                    });
                    S.bars(
                      [
                        ["1", 1, P.sky],
                        ["2", 2, P.yellow],
                        ["3", 1, P.orange],
                      ],
                      150,
                      70,
                      290,
                      110,
                      { max: 2, q: (i) => S.q("b", 0.6, -0.4 + i * 0.2) },
                    );
                  },
                ],
                [
                  "c",
                  "0, 2, 2",
                  "",
                  P.white,
                  () => {
                    S.net({ A: Q.A, B: Q.B, C: Q.C, D: Q.D }, QE + " A-C", {
                      r: 42,
                      y: -20,
                      x: -165,
                      k: 0.88,
                      col: { A: P.orange, C: P.orange, B: P.yellow, D: P.yellow },
                    });
                    S.bars(
                      [
                        ["1", 0, P.sky],
                        ["2", 2, P.yellow],
                        ["3", 2, P.orange],
                      ],
                      150,
                      70,
                      290,
                      110,
                      { max: 2, q: (i) => S.q("c", 0.6, 0.8 + i * 0.2) },
                    );
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 225, h: 490, ts: 60 },
            );
          },
        },
        {
          name: "Kernel 1: graphlets",
          bg: "yellow",
          t: "Kernel 1: count *small patterns*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "graphlet kernel", "compares two graphs by counting their small patterns"]],
          say: [
            "[w1]Kernel one counts graphlets: every way to pick three nodes. [a]Three nodes can have three edges, two, one, or none. So here, the pieces may even fall apart.",
            "[b]Take this graph with five nodes. There are ten ways to pick three of them. [c]One of them is a triangle. Three have two edges. Six have one edge. None is empty.",
            "[d]So the list is one, three, six, zero. For big graphs, divide by the total, so size does not decide everything.",
            "[e]The trouble is cost. With a million nodes, there are far too many groups to look at. And for big patterns, nobody knows a fast way.",
          ],
          draw(S) {
            const { P } = S,
              X = [660, 850, 1040, 1230],
              p = [
                [0, -42],
                [-48, 38],
                [48, 38],
              ],
              E = [
                [
                  [0, 1],
                  [0, 2],
                  [1, 2],
                ],
                [
                  [0, 1],
                  [0, 2],
                ],
                [[1, 2]],
                [],
              ];
            S.net(
              { A: [220, 340, ""], B: [220, 560, ""], C: [380, 450, ""], D: [380, 640, ""], E: [220, 740, ""] },
              "A-B A-C B-C C-D D-E",
              {
                r: 42,
                col: P.sky,
                hl: { "A-B": S.win("c", ["c", 1.6]), "A-C": S.win("c", ["c", 1.6]), "B-C": S.win("c", ["c", 1.6]) },
              },
            );
            X.forEach((x, i) => {
              const q = S.q("a", 0.5, 0.2 + i * 0.45);
              if (!q) return;
              const s = p.map((v) => S.sC(x + v[0], 360 + v[1], 24, 5));
              E[i].forEach(([a, b]) => S.link(s[a], s[b], { q, w: 7 }));
              p.forEach((v) => S.circ(x + v[0], 360 + v[1], 24 * S.back(q), P.yellow, P.ink, 5));
              S.cell(["1", "3", "6", "0"][i], x, 520, 110, 96, {
                q: S.q("c", 0.4, 0.6 + i * 1.6),
                size: 52,
                hot: S.win(["c", 0.6 + i * 1.6], ["c", 2.2 + i * 1.6]),
              });
            });
            S.pill("1 + 3 + 6 + 0 = 10 groups", 945, 640, { size: 42, fill: P.blue, q: S.q("d", 0.5, 1.2) });
            S.pill("slow for big graphs", 945, 735, { size: 42, fill: P.ink, q: S.q("e", 0.5, 0.4) });
          },
        },
        {
          name: "Kernel 2: spread the colors",
          bg: "paper",
          t: [
            [1, "Kernel 2: *spread* the colors"],
            ["b", "New color = me + my *neighbors*"],
          ],
          card: [850, 215, 660, 590, ["c", -0.4]],
          dot: [770, 745, 0.6],
          chips: [
            ["w1", "Weisfeiler–Lehman kernel", "compares two graphs by counting colors that spread. WL for short"],
            ["w2", "color refinement", "each round, a node gets a new color from its own and its neighbors' colors"],
          ],
          say: [
            "Kernel two is much faster. [w1]It is named after Weisfeiler and Lehman, and [w2]it works by spreading colors. [a]Start by giving every node the same color.",
            "[b]Now each node looks at its own color, and at the colors of its neighbors. Every different combination gets its own new color.",
            "[c]One neighbor: blue. [d]Two neighbors: yellow. [e]Three neighbors: orange. After one round, the color tells you the degree. After two rounds, it tells you about neighbors of neighbors. After ten rounds, it sums up everything within ten steps.",
          ],
          draw(S) {
            const { P } = S,
              W = "#EFEAF6",
              c = (k, cue) => S.mix(W, k, S.q(cue, 0.6, 0.4));
            const N = { A: [210, 340, ""], B: [560, 340, ""], C: [385, 510, ""], D: [385, 720, ""] };
            S.net(N, TE, {
              r: 66,
              col: { A: c(P.yellow, "d"), B: c(P.yellow, "d"), C: c(P.orange, "e"), D: c(P.blue, "c") },
              pk: ["A-B", "B-A", "A-C", "C-A", "B-C", "C-B", "C-D", "D-C"].map((e) => [e, "b", 1.2, undefined, W]),
            });
            [
              ["c", 1, P.blue],
              ["d", 2, P.yellow],
              ["e", 3, P.orange],
            ].forEach(([q, n, f], i) => {
              const y = 330 + i * 165,
                e = S.q(q, 0.5, 0.1);
              if (!e) return;
              S.circ(930, y, 38 * S.back(e), W, P.ink, 5);
              S.txt("+", 1000, y, { size: 50, f: S.F.h, a: e });
              for (let j = 0; j < n; j++) S.circ(1065 + j * 62, y, 28 * S.back(e), W, P.ink, 5);
              S.link(S.sC(1065 + (n - 1) * 62, y, 32), S.sC(1420, y, 44, 6), { arrow: 1, q: S.q(q, 0.5, 0.4), w: 7 });
              S.circ(1420, y, 44 * S.back(S.q(q, 0.5, 0.7)), f, P.ink, 6);
            });
          },
        },
        {
          name: "The rule in symbols",
          bg: "lilac",
          t: "The coloring rule, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["d", "hash function", "a rule that turns each input into its own short code"]],
          say: [
            "Here is that rule in symbols. [a]The new color of node {*v*|v}, in round {*k* plus one|k plus one}, [b]comes from its own old color, [c]and from the old colors of all its neighbors. [d]Hash is only a name for the rule that picks a new color. The same input always gets the same color, and different inputs get different colors.",
          ],
          draw(S) {
            const { P } = S;
            S.read("w", {
              x: 800,
              y: 460,
              z: 98,
              cols: { 1: P.mo, 3: P.ml, 4: P.mo, 5: P.mb },
              a: 125,
              b: 1480,
              ly: 640,
              st: [
                ["a", [1], "the new color of v", P.orange],
                ["b", [4], "its old color", P.orange],
                ["c", [5], "the colors of its neighbors", P.blue],
                ["d", [3], "pick a new color", P.ml],
              ],
            });
          },
        },
        {
          name: "Count and compare",
          bg: "blue",
          t: "Count the colors, *compare*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Now compare two graphs. [a]In the first round, all four nodes on each side have the same color. Four times four is sixteen.",
            "[b]In the next round, the left graph has one blue, two yellow, and one orange. The right graph has four yellow. [c]Only yellow is on both sides. Two times four is eight.",
            "[d]Sixteen plus eight is twenty four. That is the score for these two graphs.",
          ],
          draw(S) {
            const { P } = S,
              W = "#EFEAF6",
              c = (k) => S.mix(W, k, S.q("b", 0.6, 0.3));
            S.net(T, TE, {
              x: 300,
              y: 395,
              r: 48,
              col: { A: c(P.yellow), B: c(P.yellow), C: c(P.orange), D: c(P.blue) },
            });
            S.net(Q, QE, { x: 680, y: 425, r: 48, col: c(P.yellow) });
            S.lab("4 × 4 = 16", 1160, 320, { size: 70, q: S.q("a", 0.5, 3.5) });
            S.lab("2 × 4 = 8", 1160, 430, { size: 70, col: P.my, q: S.q("c", 0.5, 2) });
            S.rule(960, 500, 1360, 500, { q: S.q("d", 0.5), w: 7 });
            S.pill("24", 1160, 590, { size: 72, fill: P.orange, q: S.q("d", 0.5, 1.4) });
            S.pill("1 blue, 2 yellow, 1 orange", 335, 715, { size: 32, fill: P.ink, q: S.q("b", 0.5, 1) });
            S.pill("4 yellow", 690, 715, { size: 32, fill: P.ink, q: S.q("b", 0.5, 4) });
          },
        },
        {
          name: "Why it is fast",
          bg: "pink",
          t: "Why it is *fast*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          say: [
            "Why is this so much faster? [a]In each round, colors only travel along the edges. So the work grows with the number of edges, and no faster. Twice the edges, twice the work.",
            "[b]Keep this idea in mind. Each node collects from its neighbors, and updates itself. In a few lessons, a graph neural network will do the very same thing, with numbers instead of colors.",
          ],
          draw(S) {
            const { P } = S,
              W = [P.yellow, P.orange, P.sky, P.lilac, P.pink];
            const N = {
                a: [230, 350, ""],
                b: [250, 660, ""],
                c: [470, 500, ""],
                d: [700, 340, ""],
                e: [720, 660, ""],
                f: [930, 490, ""],
              },
              E = "a-b a-c b-c c-d c-e d-f e-f";
            const pk = [];
            for (let r = 0; r < 4; r++)
              E.split(" ").forEach((e) => {
                const [a, b] = e.split("-");
                pk.push([e, "a", 0.6 + r * 2.4], [b + "-" + a, "a", 0.6 + r * 2.4]);
              });
            S.net(N, E, {
              r: 54,
              pk,
              col: (k) => {
                const u = Math.max(0, S.e("a", 1.9) / 2.4),
                  n = Math.floor(u),
                  i = "abcdef".indexOf(k),
                  c = (j) => W[(i + j * (i + 1)) % 5];
                return S.mix(c(Math.max(0, n - 1)), c(n), S.cl((u - n) * 7));
              },
            });
            S.pill("work = number of edges", 1225, 330, { size: 36, fill: P.ink, q: S.q("a", 0.5, 2) });
            S.pill("coming soon: numbers", 1225, 430, { size: 36, fill: P.orange, q: S.q("b", 0.5, 5) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A kernel gives one score: how alike two graphs are",
            "Graphlets count small patterns. Good, but slow",
            "Spreading colors is fast, and it is the seed of graph neural networks",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A kernel gives one score, that says how alike two graphs are. [b]The graphlet kernel counts small patterns. It works, but it is slow. [c]The color spreading kernel is fast, and it is the seed of the graph neural networks to come.",
          ],
        },
      ],
    };
  })(),
);
