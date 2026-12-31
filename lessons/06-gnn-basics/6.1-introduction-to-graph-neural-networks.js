LESSON(
  (() => {
    return {
      id: "6.1",
      tex: {},
      symbols: [
        { tex: "z_v", col: "#E0480E", say: "z sub v", mean: "the embedding of node v" },
        { tex: "O(|V|)", col: "#2456F5", say: "grows with V", mean: "grows as fast as the number of nodes" },
      ],
      scenes: [
        {
          name: "Beyond the table",
          bg: "orange",
          open: {
            n: "6.1",
            t: "Graph neural|*networks*",
            sub: "From looking numbers up, to working them out",
            size: 116,
          },
          dot: [985, 720, 0.8],
          chips: [
            ["w1", "shallow encoder", "a table with one column of numbers per node"],
            ["b", "graph neural network (GNN)", "a network that works out embeddings from the graph"],
          ],
          say: [
            "[w1]So far, our embeddings lived in a table, one column per node. [a]Today that changes. Instead of looking the numbers up, we work them out, with a network that reads the graph.",
            "[b]These are graph neural networks, the heart of this course.",
          ],
          draw(S) {
            const { P } = S,
              k = S.q("a", 0.7);
            S.fade(1 - k, () =>
              S.mat(
                [
                  ["", "", "", ""],
                  ["", "", "", ""],
                  ["", "", "", ""],
                ],
                1270,
                420,
                96,
                96,
                {
                  q: (i, j) => S.q(1, 0.4, 0.6 + (i + j) * 0.06),
                  hot: (i, j) => 0.8,
                  hcol: (i, j) => [P.yellow, P.pink, P.sky, P.lilac][j],
                },
              ),
            );
            if (k > 0) {
              const a = { x: 1270, y: 250, r: 60 };
              const M = S.sBox(1270, 470, 330, 150, 6);
              S.arrow(S.sC(1270, 250, 60, 6), M, S.q("a", 0.5, 0.6));
              S.arrow(M, S.sBox(1270, 680, 260, 70, 6), S.q("a", 0.5, 1.2));
              S.net({ a: [1130, 215, ""], b: [1405, 210, ""], v: [1270, 250, ""] }, "a-v b-v", {
                at: "a",
                r: 38,
                rr: { v: 60 },
                col: { a: P.sky, b: P.sky, v: P.yellow },
              });
              S.mach("network", 1270, 470, 330, 150, { q: S.q("a", 0.5, 0.8) });
              S.vec([0.9, 0.3, 0.6, 0.2], 1270, 680, { dir: "h", w: 65, h: 70, q: S.q("a", 0.5, 1.4) });
            }
          },
        },
        {
          name: "Why the table is not enough",
          bg: "paper",
          t: [[1, "Three problems with *the table*"]],
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "parameters", "the numbers a model has to learn"],
            ["b", "transductive", "works only for the nodes it has seen in training"],
            ["c", "node features", "what we know about a node, like age, text or atom type"],
          ],
          say: [
            "Why is a table not enough? Three reasons. [a]One: it grows with the graph. [w1]A million nodes need a million columns, and the nodes share nothing. With a hundred numbers per node, that is a hundred million numbers to learn.",
            "[b]Two: new nodes. Somebody joins tomorrow, and has no column. You must train again.",
            "[c]Three: it ignores the facts. Age, text, or atom type: the table never looks at them.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "it grows",
                  "one column per node",
                  P.white,
                  () => {
                    const n = Math.floor(3 + S.cl(S.e("a", 0.8) / 2.4) * 9);
                    for (let i = 0; i < n; i++) {
                      S.rr(-150 + i * 25, -85, 22, 170, 6);
                      S.fill([P.orange, P.yellow, P.sky, P.pink][i % 4], P.ink, 4);
                    }
                  },
                ],
                [
                  "b",
                  "new nodes",
                  "no column yet",
                  P.white,
                  () => {
                    S.face("zoe", -70, 0, 80, { mood: "ask" });
                    S.rr(70, -85, 60, 170, 10);
                    S.c.setLineDash([12, 12]);
                    S.fill(null, P.orange, 6);
                    S.c.setLineDash([]);
                    S.txt("?", 100, 0, { size: 64, f: S.F.h });
                  },
                ],
                [
                  "c",
                  "the facts",
                  "never used",
                  P.white,
                  () => {
                    S.ico("doc", -105, 0, 56);
                    S.ico("music", 5, 0, 50);
                    S.ico("mol", 115, 0, 56);
                    S.poly(
                      [
                        [-170, 70],
                        [170, -70],
                      ],
                      { w: 14, col: P.mp, q: S.q("c", 0.5, 1.6) },
                    );
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "A deep encoder",
          bg: "blue",
          t: "A *deep* encoder",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "deep encoder", "works the embedding out, layer by layer"],
            ["c", "inductive", "also works for nodes and graphs it has never seen"],
          ],
          say: [
            "Here is the new idea. The encoder is no longer a table. [a]It is a network with several layers. The graph goes in, and every layer does a small calculation, guided by the edges.",
            "[b]At the end, every node has its embedding. It was calculated, not looked up.",
            "[c]So a new node is no problem. Run the same network, and its embedding comes out too.",
          ],
          draw(S) {
            const { P } = S,
              c = S.q("c", 0.5);
            S.net(
              { a: [190, 360, ""], b: [200, 580, ""], c: [330, 470, ""], d: [430, 340, ""], n: [420, 610, "new"] },
              "a-b a-c b-c c-d c~n",
              {
                r: 42,
                rr: { n: 50 },
                col: { a: P.yellow, b: P.pink, c: P.sky, d: P.lilac, n: P.orange },
                q: (k, i) => (k === "n" ? S.q("c", 0.5, 0.3) : S.q(1, 0.5, 0.4 + i * 0.08)),
                eq: (e, i) => (e === "c~n" ? S.q("c", 0.5, 0.7) : S.q(1, 0.5, 0.6)),
                hl: { "c~n": 1 },
              },
            );
            const B = [0, 1, 2].map((i) =>
              S.block("layer " + (i + 1), 640 + i * 165, 470, 125, 230, {
                q: S.q("a", 0.5, 0.3 + i * 0.5),
                col: S.mix(
                  P.white,
                  P.yellow,
                  S.win(["b", i * 0.3 - 0.9], ["b", i * 0.3 - 0.3], 0.2, 0.2) +
                    S.win(["c", 1.6 + i * 0.3], ["c", 2.2 + i * 0.3], 0.2, 0.2),
                ),
                size: 32,
              }),
            );
            S.arrow({ x: 400, y: 470, w: 120, h: 120, rad: 10 }, B[0], S.q("a", 0.5, 0.4));
            S.arrow(B[0], B[1], S.q("a", 0.4, 0.9));
            S.arrow(B[1], B[2], S.q("a", 0.4, 1.4));
            const V = [
              [0.9, 0.3, 0.6],
              [0.2, 0.8, 0.4],
              [0.5, 0.5, 0.9],
              [0.3, 0.9, 0.7],
            ];
            V.forEach((v, i) =>
              S.vec(v, 1140 + i * 82, 430, {
                w: 62,
                h: 62,
                q: S.q("b", 0.4, 0.3 + i * 0.15),
                col: [P.yellow, P.pink, P.blue, P.lilac][i],
              }),
            );
            S.arrow(B[2], S.sBox(1140, 470, 62, 186, 6), S.q("b", 0.4, 0.1));
            S.vec([0.7, 0.4, 0.8], 1180, 640, { dir: "h", w: 62, h: 62, q: S.q("c", 0.5, 2.6), col: P.orange });
          },
        },
        {
          name: "What it can do",
          bg: "yellow",
          t: "One network, *many jobs*",
          dot: [1400, 690, 0.8],
          say: [
            "With these embeddings, one network can do many jobs. [a]Label a node. [b]Predict a missing link. [c]Find groups of nodes. [d]Or compare whole graphs.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "label nodes",
                  "",
                  P.white,
                  () => {
                    S.circ(0, 0, 70, P.orange, P.ink, 6);
                    S.txt("?", 0, 0, { size: 80, f: S.F.h, col: P.white });
                  },
                ],
                [
                  "b",
                  "predict links",
                  "",
                  P.white,
                  () => {
                    const a = S.sC(-80, 0, 42, 6),
                      b = S.sC(80, 0, 42, 6);
                    S.link(a, b, { dash: [3, 18], w: 10, col: P.orange });
                    S.circ(-80, 0, 42, P.sky, P.ink, 6);
                    S.circ(80, 0, 42, P.sky, P.ink, 6);
                  },
                ],
                [
                  "c",
                  "find groups",
                  "",
                  P.white,
                  () => {
                    [
                      [-70, -50],
                      [-100, 20],
                      [-40, 20],
                    ].forEach((p) => S.circ(...p, 30, P.pink, P.ink, 5));
                    [
                      [70, -10],
                      [40, 60],
                      [100, 60],
                    ].forEach((p) => S.circ(...p, 30, P.blue, P.ink, 5));
                  },
                ],
                [
                  "d",
                  "compare graphs",
                  "",
                  P.white,
                  () => {
                    S.ico("mol", -65, 0, 54);
                    S.ico("mol", 70, 0, 54, { rot: 1 });
                  },
                ],
              ],
              { x0: 90, x1: 1290, y: 235, h: 440, ts: 36 },
            );
          },
        },
        {
          name: "Why it is hard",
          bg: "pink",
          t: "Why is this *hard?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Why did we need something new? Normal networks were built for tidy data. [a]A photo is a grid. Every pixel has a fixed place, and a neighbor on each side.",
            "[b]A graph has no fixed size, no first node, and no left or right. One node has two neighbors, another has two thousand.",
            "[c]So we need a network that works on any graph, in any order. In the next lesson, we refresh the basics of neural networks. Then we build one for graphs.",
          ],
          draw(S) {
            const { P } = S;
            for (let i = 0; i < 25; i++) {
              const x = 230 + (i % 5) * 70,
                y = 350 + Math.floor(i / 5) * 70,
                q = S.q("a", 0.35, 0.1 + ((i % 5) + Math.floor(i / 5)) * 0.07);
              S.at(
                x,
                y,
                () => {
                  S.rr(-31, -31, 62, 62, 10);
                  S.fill([P.yellow, P.orange, P.pink, "#FFE9B8"][(i * 7) % 4], P.ink, 4);
                },
                { k: S.back(q) },
              );
            }
            S.pill("photo: a tidy grid", 370, 745, { size: 36, fill: P.ink, q: S.q("a", 0.5, 1) });
            const m = (i, s) => Math.sin(S.t * 1.1 + i * 1.7 + s) * 9,
              N = {},
              R = [
                [760, 380],
                [930, 310],
                [900, 520],
                [1080, 430],
                [800, 640],
                [1040, 640],
                [1190, 320],
              ];
            R.forEach((p, i) => (N["n" + i] = [p[0] + m(i, 0), p[1] + m(i, 2), ""]));
            S.net(N, "n0-n1 n0-n2 n1-n2 n1-n3 n2-n3 n2-n4 n2-n5 n3-n6 n3-n5", {
              at: "b",
              r: 38,
              col: (k) => [P.sky, P.lilac, P.yellow, P.pink][k[1] % 4],
            });
            S.pill("graph: any size, any order", 960, 745, { size: 36, q: S.q("b", 0.5, 1) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A table cannot grow, cannot meet new nodes, and ignores the facts",
            "A graph neural network works the embedding out, layer by layer",
            "It has to work on any graph, in any order",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A table grows with the graph, cannot handle new nodes, and ignores the facts. [b]A graph neural network works the embedding out, layer by layer. [c]And it has to work on any graph, in any order.",
          ],
        },
      ],
    };
  })(),
);
