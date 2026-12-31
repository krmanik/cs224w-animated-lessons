LESSON(
  (() => {
    return {
      id: "8.2",
      tex: {
        rm: "\\t1{\\mathrm{RMSE}}\\;=\\;\\sqrt{\\t3{\\frac{1}{N}}\\,\\t4{\\sum\\,(y-\\hat{y})^2}}",
        ma: "\\t1{\\mathrm{MAE}}\\;=\\;\\t3{\\frac{1}{N}}\\,\\t4{\\sum\\,|y-\\hat{y}|}",

        h: "\\t1{\\hat{y}_{uv}}\\;\\t2{=}\\;\\t3{h_u^{\\top}}\\,\\t4{h_v}",
        l: "\\t1{\\mathrm{loss}}\\;\\t2{=}\\;\\t3{\\sum_i}\\;\\t4{\\big(y_i-\\hat{y}_i\\big)^2}",
        p: "\\t1{P}\\t2{=}\\frac{\\t3{TP}}{\\t3{TP}\\;\\t2{+}\\;\\t4{FP}}\\qquad\\t5{R}\\t2{=}\\frac{\\t3{TP}}{\\t3{TP}\\;\\t2{+}\\;\\t6{FN}}",
      },
      symbols: [
        { tex: "h_v", col: "#2456F5", say: "h sub v", mean: "the final embedding of node v" },
        { tex: "\\hat{y}", col: "#E0480E", say: "y hat", mean: "what the model predicts. The hat means: a guess" },
        { tex: "y", col: "#D42A68", say: "y", mean: "the true answer" },
        { tex: "TP", col: "#2456F5", say: "true positives", mean: "cheats that we caught" },
        { tex: "FP", col: "#D42A68", say: "false positives", mean: "honest people that we accused by mistake" },
        { tex: "FN", col: "#AD6500", say: "false negatives", mean: "cheats that we missed" },
        { tex: "N", col: "#2456F5", say: "N", mean: "how many answers we check" },
      ],
      scenes: [
        {
          name: "From embedding to answer",
          bg: "orange",
          open: { n: "8.2", t: "Training|*a GNN*", sub: "From embeddings to answers, and back", size: 130 },
          dot: [985, 720, 0.8],
          say: [
            "Our network gives every node an embedding. But nobody asked for embeddings. We want answers. [a]So we need four more things: a head that makes a prediction, a true answer, a loss, and a score.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["head", P.yellow],
              ["true answer", P.pink],
              ["loss", P.lilac],
              ["score", P.sky],
            ].forEach(([t, c], i) => {
              const y = 240 + i * 135,
                q = S.q("a", 0.5, 1 + i * 0.75);
              if (i) S.link(S.sBox(1290, y - 135, 340, 92, 6), S.sBox(1290, y, 340, 92, 6), { w: 9, col: P.cream, q });
              S.block(t, 1290, y, 340, 92, { col: c, q, size: 46 });
            });
          },
        },
        {
          name: "Three kinds of heads",
          bg: "yellow",
          t: "Three kinds of *heads*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "prediction head", "the last small step that turns embeddings into an answer"],
            ["w2", "global pooling", "one list for the whole graph: the mean, maximum or sum of all nodes"],
          ],
          say: [
            "[w1]A prediction head is the last small step. It turns embeddings into an answer. [a]For a node: multiply its embedding by one more table of weights. [b]For an edge: take the embeddings of both ends, and combine them. [c]For a whole graph: combine the embeddings of all its nodes, by their average, their maximum, or their sum. [w2]That is called global pooling.",
          ],
          draw(S) {
            const { P } = S,
              w = (x, y, c) => S.vec([0.8, 0.4, 0.6], x, y, { w: 44, h: 44, col: c });
            S.side(
              [
                [
                  "a",
                  "node head",
                  "one embedding in",
                  P.white,
                  () => {
                    w(-90, 0, P.orange);
                    S.arrow(S.sBox(-90, 0, 44, 132, 5), S.sC(80, 0, 54, 6), 1);
                    S.circ(80, 0, 54, P.yellow, P.ink, 6);
                    S.txt("?", 80, 2, { size: 60, f: S.F.h });
                  },
                ],
                [
                  "b",
                  "edge head",
                  "two embeddings in",
                  P.white,
                  () => {
                    w(-140, 0, P.orange);
                    w(140, 0, P.blue);
                    S.link(S.sBox(-140, 0, 44, 132, 5), S.sBox(140, 0, 44, 132, 5), { dash: [3, 18], w: 9 });
                    S.circ(0, 0, 46, P.yellow, P.ink, 6);
                    S.txt("?", 0, 2, { size: 52, f: S.F.h });
                  },
                ],
                [
                  "c",
                  "graph head",
                  "all of them in",
                  P.white,
                  () => {
                    [P.orange, P.blue, P.ml, P.mp].forEach((c, i) => w(-170 + i * 56, 0, c));
                    S.arrow({ x: -86, y: 0, w: 222, h: 140, rad: 10 }, S.sC(135, 0, 46, 6), 1);
                    S.circ(135, 0, 46, P.yellow, P.ink, 6);
                    S.txt("?", 135, 2, { size: 52, f: S.F.h });
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "The edge head",
          bg: "blue",
          t: "Two nodes, *one number*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "dot product head", "score an edge by the dot product of its two ends"],
            ["w2", "concatenation head", "put both ends side by side, and let a layer decide"],
          ],
          say: [
            "For an edge, [w1]the simplest head is the dot product. [a]Take the embedding of {*u*|u}, [b]and the embedding of {*v*|v}, multiply place by place, and add. If they point the same way, the number is high.",
            "[c]One and two, with two and one: one times two, plus two times one. That is four. A high number says: this edge probably exists.",
            "[d]If you need more than a yes or a no, [w2]put the two embeddings side by side, and let one more layer decide.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("h", {
              x: 750,
              y: S.lerp(440, 330, u),
              z: S.lerp(200, 150, u),
              ly: S.lerp(660, 480, u),
              cols: { 1: P.mo, 3: P.mb, 4: P.ml },
              st: [
                ["a", [3], "one end", P.blue],
                ["b", [4], "the other end", P.ml],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              S.vec([0.4, 0.9], 330, 600, { w: 80, h: 80, num: ["1", "2"], col: P.blue, q: S.q("c", 0.4, 0.4) });
              S.lab("·", 415, 600, { size: 80, q: S.q("c", 0.4, 0.8) });
              S.vec([0.9, 0.4], 500, 600, { w: 80, h: 80, num: ["2", "1"], col: P.lilac, q: S.q("c", 0.4, 1) });
              S.lab("=  1 × 2 + 2 × 1  =", 770, 600, { size: 50, q: S.q("c", 0.4, 3) });
              S.pill("4", 1010, 600, { size: 60, q: S.q("c", 0.5, 6) });
              S.pill("or side by side, plus a layer", 620, 745, { size: 38, fill: P.ink, q: S.q("d", 0.5, 1.5) });
            }
          },
        },
        {
          name: "The trap of adding up",
          bg: "pink",
          t: "A *trap* with whole graphs",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "hierarchical pooling", "pool in steps, group by group"]],
          say: [
            "For a whole graph, we could just add everything up. But look at this. [a]Graph one has the numbers minus one, minus two, zero, one, and two. Graph two has ten times bigger numbers. [b]Both sums are zero! We cannot tell the two graphs apart.",
            "[c]The fix: add in steps. First the group of two, then the group of three, and bend after each sum with ReLU. A negative sum becomes zero. [d]Graph one gives three. Graph two gives thirty. Now we see the difference. [w1]This is called hierarchical pooling.",
          ],
          draw(S) {
            const { P } = S,
              g = (v, y, r, c) => {
                v.forEach((n, i) => {
                  const x = 190 + i * 112 + (i > 1 ? S.q("c", 0.6, 0.6) * 46 : 0);
                  S.circ(x, y, 46 * S.back(S.q("a", 0.4, (c ? 3.4 : 0.2) + i * 0.2)), i < 2 ? P.pink : P.sky, P.ink, 6);
                  S.txt(String(n).replace("-", "−"), x, y + 2, {
                    size: (Math.abs(n) > 9 ? 34 : 40) * S.q("a", 0.4, (c ? 3.4 : 0.2) + i * 0.2) + 0.1,
                    f: S.F.h,
                  });
                });
                S.show("b", "c", () => S.pill("sum 0", 1010, y, { size: 52, fill: P.mp, q: S.q("b", 0.5, 0.3) }));
                if (S.on("c")) {
                  S.pill("0", 245, y + 105, { size: 42, fill: P.ink, q: S.q("c", 0.5, 5) });
                  S.pill(String(r), 572, y + 105, { size: 42, fill: P.ink, q: S.q("c", 0.5, 5.8) });
                  S.pill("0 + " + r + " = " + r, 1010, y + 50, { size: 54, q: S.q("d", 0.5, c ? 1.8 : 0.3) });
                }
              };
            g([-1, -2, 0, 1, 2], 320, 3);
            g([-10, -20, 0, 10, 20], 560, 30, 1);
          },
        },
        {
          name: "DiffPool: learn the groups",
          bg: "lilac",
          t: "*Learn* the groups",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "DiffPool", "a network that learns which nodes to melt together"]],
          say: [
            "But who belongs to which group? [w1]The method DiffPool learns that too. [a]One network makes the embeddings. [b]A second one decides which nodes belong together.",
            "[c]Each group melts into one new node, and we get a smaller graph. [d]Do it again, until a single node is left. That one speaks for the whole graph.",
          ],
          draw(S) {
            const { P } = S,
              c = S.q("c", 0.9, 0.6),
              d = S.q("d", 0.9, 0.6),
              b = S.q("b", 0.6, 0.5),
              G = [
                [
                  [210, 300],
                  [330, 290],
                  [250, 400],
                ],
                [
                  [560, 330],
                  [680, 300],
                  [670, 420],
                ],
                [
                  [380, 620],
                  [500, 600],
                  [440, 720],
                ],
              ],
              M = [
                [265, 340],
                [640, 355],
                [440, 650],
              ],
              Z = [450, 470],
              C = [P.orange, P.blue, P.yellow];
            const cen = M.map((m) => [S.lerp(m[0], Z[0], d), S.lerp(m[1], Z[1], d)]);
            const pos = (i, j) => [
                S.lerp(S.lerp(G[i][j][0], M[i][0], c), Z[0], d),
                S.lerp(S.lerp(G[i][j][1], M[i][1], c), Z[1], d),
              ],
              R = S.lerp(S.lerp(34, 46, c), 76, d);
            const L = [
              [0, 1, 1, 0],
              [1, 2, 2, 1],
              [0, 2, 2, 0],
            ];
            L.forEach(([i, a, j, b2], k) =>
              S.fade(1 - d, () =>
                S.link(S.sC(...pos(i, a), R, 5), S.sC(...pos(j, b2), R, 5), { w: 7, q: S.q(1, 0.5, 0.6), id: "L" + k }),
              ),
            );
            G.forEach((g, i) => {
              if (c < 1)
                S.fade(1 - c, () =>
                  [
                    [0, 1],
                    [1, 2],
                    [0, 2],
                  ].forEach(([p, q], k) =>
                    S.link(S.sC(...pos(i, p), R, 5), S.sC(...pos(i, q), R, 5), {
                      w: 7,
                      q: S.q(1, 0.5, 0.5),
                      id: "g" + i + k,
                    }),
                  ),
                );
            });
            G.forEach((g, i) =>
              g.forEach((_, j) =>
                S.circ(
                  ...pos(i, j),
                  R * S.back(S.q(1, 0.4, 0.3 + (i * 3 + j) * 0.05)),
                  S.mix(S.mix("#EFEAF6", C[i], b), P.mp, d),
                  P.ink,
                  6,
                ),
              ),
            );
            S.list(
              [
                ["a", "1. embed the nodes", P.blue, 0.3],
                ["b", "2. pick the groups", P.orange, 0.3],
                ["c", "3. melt each group", P.ink, 0.3],
                ["d", "4. repeat", P.mp, 0.3],
              ],
              1160,
              300,
              { dy: 100, size: 40 },
            );
          },
        },
        {
          name: "Where do answers come from?",
          bg: "yellow",
          t: "Where do the *true answers* come from?",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "supervised learning", "the right answers come from people"],
            ["w2", "self-supervised learning", "the right answers come from the graph itself"],
          ],
          say: [
            "Now we need true answers to learn from. [a]Sometimes people give them to us: this account is a cheat, this molecule is a good medicine. [w1]This is supervised learning.",
            "[b]And sometimes we have no labels. Then the graph itself can be the teacher. Hide an edge, and ask the network to find it. For a node, ask for its PageRank. For two graphs, ask if they have the same shape. [w2]This is self supervised learning.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "supervised",
                  "the answers come from people",
                  P.white,
                  () => {
                    S.face("ana", -120, 0, 84);
                    S.pill("honest", 120, -50, { size: 44, fill: P.sky, q: S.q("a", 0.5, 1) });
                    S.pill("cheat", 120, 50, { size: 44, fill: P.pink, q: S.q("a", 0.5, 1.6) });
                  },
                ],
                [
                  "b",
                  "self supervised",
                  "the graph is the teacher",
                  P.white,
                  () => {
                    const N = [
                      [-150, -70],
                      [0, -95],
                      [150, -40],
                      [-80, 70],
                      [80, 75],
                    ];
                    const h = S.win(["b", 2], ["b", 5]) * 0.85;
                    [
                      [0, 1],
                      [1, 2],
                      [0, 3],
                      [3, 4],
                    ].forEach(([a, b]) => S.link(S.sC(...N[a], 36, 5), S.sC(...N[b], 36, 5), { w: 7 }));
                    S.fade(1 - h, () => S.link(S.sC(...N[4], 36, 5), S.sC(...N[2], 36, 5), { w: 9, col: P.orange }));
                    N.forEach((p) => S.circ(...p, 36, P.lilac, P.ink, 5));
                    S.pill("?", 122, 18, { size: 40, q: h > 0.4 ? S.cl(h) : 0.001 });
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 50 },
            );
          },
        },
        {
          name: "The loss",
          bg: "blue",
          t: "How *wrong* are we?",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "cross entropy", "the loss for labels: minus the logarithm of the chance of the right one"],
            ["w2", "squared error (MSE)", "the loss for numbers: the difference, squared"],
          ],
          say: [
            "The loss says how wrong we are. If the answer is a class, such as honest or cheat, [w1]we use the cross entropy from lesson six point two. If the answer is a number, such as a price, [w2]we use the squared error.",
            "[a]Take the true number, minus the guess, and square it. [b]Add this up over all the numbers.",
            "[c]Here are five of them. The first is one point four, and we said zero point nine. That is zero point five off, and squared it is zero point two five. All five together give one point five eight.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7),
              Y = [1.4, 2.3, 1, 0.5, 0.6],
              H = [0.9, 2.8, 2, 0.3, 0.8],
              D = [0.25, 0.25, 1, 0.04, 0.04];
            S.read("l", {
              x: 750,
              y: S.lerp(440, 335, u),
              z: S.lerp(155, 92, u),
              ly: S.lerp(660, 470, u),
              cols: { 1: P.mo, 3: P.mp, 4: P.mb },
              st: [
                ["a", [4], "true minus guess, squared", P.blue],
                ["b", [3], "add them all", P.mp],
                ["c", null],
              ],
            });
            if (S.on("c"))
              [
                ["true", Y, P.sky],
                ["guess", H, P.lilac],
                ["squared", D, P.yellow],
              ].forEach(([n, v, c], r) => {
                S.lab(n, 250, 510 + r * 92, { size: 36, q: S.q("c", 0.4, 0.4 + r * 1.2) });
                v.forEach((z, i) =>
                  S.cell(String(z), 420 + i * 122, 510 + r * 92, 112, 80, {
                    size: 38,
                    hot: 0.9,
                    hcol: c,
                    q: S.q("c", 0.4, 0.6 + r * 2.6 + (r === 2 ? 1.6 : 0) + i * 0.1),
                  }),
                );
              });
            S.pill("1.58", 1140, 694, { size: 54, q: S.q("c", 0.5, 11) });
          },
        },
        {
          name: "Scores for numbers",
          bg: "yellow",
          t: "How far off, *on average?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "MAE", "mean absolute error: the average size of the errors"],
            ["b", "RMSE", "root mean squared error: the root of the average squared error"],
          ],
          say: [
            "A loss is for the network. For people, we want a score that is easy to read. When the answer is a number, there are two common ones.",
            "[a]The mean absolute error: how far off are we, on average? Our five errors are zero point five, zero point five, one, zero point two, and zero point two. The average is zero point four eight.",
            "[b]And the root mean squared error. Take the squared errors, average them, and take the root. One point five eight, divided by five, is zero point three two. The root is zero point five six. It is bigger, because it punishes the large mistake more.",
          ],
          draw(S) {
            const { P } = S,
              C = { 1: P.mo, 3: P.mb, 4: P.ml };
            [0.5, 0.5, 1, 0.2, 0.2].forEach((v, i) =>
              S.cell(String(v), 350 + i * 130, 500, 116, 84, {
                size: 40,
                hot: v * S.q("a", 0.4, 4 + i * 0.9),
                q: S.q(1, 0.4, 3 + i * 0.2),
              }),
            );
            S.lab("errors", 215, 500, { size: 36, q: S.q(1, 0.5, 2.8) });
            if (S.on("a")) {
              S.eq("ma", 545, 345, 68, { cols: C, q: (k) => S.q("a", 0.5, 0.2 + k * 0.1) });
              S.pill("0.48", 1120, 345, { size: 60, fill: P.orange, q: S.q("a", 0.5, 12) });
            }
            if (S.on("b")) {
              S.eq("rm", 600, 680, 68, { cols: C, q: (k) => S.q("b", 0.5, 0.2 + k * 0.1) });
              S.pill("0.56", 1180, 680, { size: 60, fill: P.blue, q: S.q("b", 0.5, 12.5) });
            }
          },
        },
        {
          name: "The score",
          bg: "pink",
          t: "Accuracy can *fool you*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "accuracy", "the share of right answers"],
            ["w2", "true positive", "a real cheat that was found. Also TP"],
            ["w3", "false positive", "an honest person who was accused. Also FP"],
            ["w4", "false negative", "a cheat who was missed. Also FN"],
          ],
          say: [
            "In the end we want a score that people understand. [w1]Accuracy is the share of right answers. But it can fool you.",
            "[a]Take one hundred accounts, and ten of them are cheats. A lazy model says everybody is honest. It is right ninety times out of a hundred, and it never catches a single cheat!",
            "[b]So look closer. A better model raises twelve alarms. [w2]Eight are real cheats, [w3]and four are honest people. [w4]Two cheats got away.",
          ],
          draw(S) {
            const { P } = S,
              cheat = (i) => i < 10,
              flag = (i) => i < 8 || (i >= 10 && i < 14);
            for (let i = 0; i < 100; i++) {
              const x = 170 + (i % 20) * 47,
                y = 310 + Math.floor(i / 20) * 70,
                b = S.q("b", 0.4, 2 + (i % 14) * 0.06),
                f = flag(i) ? b : 0;
              S.circ(
                x,
                y,
                19 * S.back(S.q(1, 0.4, 0.3 + i * 0.008)),
                S.mix(P.sky, P.mp, S.q("a", 0.4, 2 + (i % 10) * 0.06) * (cheat(i) ? 1 : 0)),
                P.ink,
                4,
              );
              if (f > 0) S.circ(x, y, 29 * S.back(f), null, P.orange, 6);
            }
            S.show("a", "b", () =>
              S.pill("lazy: 90% right, 0 caught", 620, 735, { size: 44, fill: P.ink, q: S.q("a", 0.5, 5) }),
            );
            if (S.on("b")) {
              S.list(
                [
                  ["b", "8 caught", P.blue, 4.4],
                  ["b", "4 wrong alarms", P.mp, 6.4],
                  ["b", "2 missed", P.ink, 7.4],
                ],
                1290,
                320,
                { dy: 100, size: 38 },
              );
            }
          },
        },
        {
          name: "Precision and recall",
          bg: "blue",
          t: "*Precision* and *recall*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["a", "precision", "of all alarms, how many were real"],
            ["b", "recall", "of all real cases, how many were found"],
            ["w1", "F1 score", "precision and recall together in one number"],
          ],
          say: [
            "That gives two better numbers. [a]Precision asks: of all my alarms, how many were real? Eight out of twelve, sixty seven percent. [b]Recall asks: of all the cheats, how many did I catch? Eight out of ten, eighty percent.",
            "[c]You can put the two together [w1]in one number, called F one. Here it is zero point seven three.",
            "[d]Move the bar for raising an alarm, and both numbers change. A higher bar means fewer false alarms, but more cheats get away.",
          ],
          draw(S) {
            const { P } = S;
            S.read("p", {
              x: 790,
              y: 400,
              z: 118,
              a: 125,
              b: 1470,
              ly: 640,
              cols: { 1: P.mo, 5: P.ml, 3: P.mb, 4: P.mp, 6: P.my },
              st: [
                ["a", [1, 4], "8 ÷ 12 = 67%", P.orange],
                ["b", [5, 6], "8 ÷ 10 = 80%", P.ml],
                ["c", null, "F1 = 0.73", P.ink],
                ["d", null, "a higher bar: fewer alarms", P.blue],
              ],
            });
          },
        },
        {
          name: "Every bar at once",
          bg: "lilac",
          t: "Look at *every bar* at once",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["b", "ROC curve", "for every bar: how many cheats you catch, and how many honest people you accuse"],
            ["c", "AUC", "the area under the ROC curve: 1 is perfect, 0.5 is a coin flip"],
          ],
          say: [
            "So which bar is right? Let us look at all of them. [a]For one bar, count two things. How many of the cheats do we catch? Eighty percent. And how many of the honest people do we accuse? Four out of ninety, about four percent. That gives one point.",
            "[b]Every other bar gives another point. Together, they draw a line, called the {ROC|R O C} curve. The dashed line is what a coin flip would do.",
            "[c]The area under the curve is one number for all bars. It is called the {AUC|A U C}. There is a nice way to read it. Take a random cheat, and a random honest person. How often does the cheat get the higher score? One is perfect, and one half is a coin flip.",
          ],
          draw(S) {
            const { P } = S,
              pl = S.plane(250, 255, 560, 455, { xl: "honest people accused", yl: "cheats caught" }),
              f = (u) => Math.pow(u, 0.0715);
            if (S.on("c")) {
              S.c.save();
              S.c.globalAlpha *= S.q("c", 0.6, 0.5) * 0.55;
              S.c.beginPath();
              S.c.moveTo(...pl(0, 0));
              for (let i = 0; i <= 60; i++) S.c.lineTo(...pl((i / 60) ** 3, f((i / 60) ** 3) * 1));
              S.c.lineTo(...pl(1, 0));
              S.c.closePath();
              S.fill("#D9CCFF");
              S.c.restore();
            }
            S.poly([pl(0, 0), pl(1, 1)], { col: P.mg, w: 6, dash: [4, 18], q: S.q("b", 0.8, 5) });
            S.poly(
              Array.from({ length: 61 }, (_, i) => pl((i / 60) ** 3, f((i / 60) ** 3))),
              { col: P.ml, w: 11, q: S.q("b", 1.6, 1) },
            );
            S.circ(...pl(0.044, 0.8), 20 * S.back(S.q("a", 0.5, 9)), P.orange, P.ink, 6);
            S.show("a", ["b", -0.1], () => {
              S.pill("caught: 80%", 1110, 340, { size: 44, fill: P.orange, q: S.q("a", 0.5, 3) });
              S.pill("accused: 4%", 1110, 450, { size: 44, fill: P.blue, q: S.q("a", 0.5, 7) });
            });
            S.show("b", ["c", -0.1], () =>
              S.pill("one point for each bar", 1130, 340, { size: 40, fill: P.ink, q: S.q("b", 0.5, 0.8) }),
            );
            S.pill("AUC = the area", 1120, 340, { size: 44, fill: P.ml, q: S.q("c", 0.5, 1) });
            S.lab("1 = perfect", 1120, 450, { size: 42, q: S.q("c", 0.5, 14) });
            S.lab("0.5 = a coin flip", 1120, 525, { size: 42, q: S.q("c", 0.5, 15.5) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A head turns embeddings into answers for nodes, edges, or whole graphs",
            "Answers come from people, or from the graph itself",
            "Choose a loss that fits, and never trust accuracy alone",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A head turns embeddings into answers, for nodes, edges, or whole graphs. [b]The true answers come from people, or from the graph itself. [c]Choose a loss that fits the answer, and never trust accuracy alone.",
          ],
        },
      ],
    };
  })(),
);
