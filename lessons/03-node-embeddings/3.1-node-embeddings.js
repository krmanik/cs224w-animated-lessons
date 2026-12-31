LESSON(
  (() => {
    const V = { ana: [0.9, 0.2], ben: [0.8, 0.1], cal: [0.62, 0.34], zoe: [0.1, 0.9], eli: [0.24, 0.76] },
      FR = {
        ana: [230, 330, "ana", "face"],
        ben: [430, 300, "ben", "face"],
        cal: [350, 510, "cal", "face"],
        eli: [270, 700, "eli", "face"],
        zoe: [480, 700, "zoe", "face"],
      },
      E = "ana-ben ana-cal ben-cal cal-eli eli-zoe";
    return {
      id: "3.1",
      tex: {
        s: "\\t1{\\text{similarity}(u,v)}\\;\\t2{\\approx}\\;\\t3{z_u}^{\\t4{\\top}}\\,\\t5{z_v}",
        e: "\\t1{z_v}\\;\\t2{=}\\;\\t3{Z}\\;\\t4{v}",
      },
      symbols: [
        { tex: "u,v", col: "#2A2140", say: "u and v", mean: "two nodes" },
        { tex: "z_u", col: "#E0480E", say: "z sub u", mean: "the embedding of node u: its list of numbers" },
        {
          tex: "z_u^{\\top}z_v",
          col: "#7A45E6",
          say: "z u dot z v",
          mean: "the dot product: multiply number by number, then add up",
        },
        { tex: "\\approx", col: "#2A2140", say: "is about", mean: "should be close to" },
        { tex: "Z", col: "#2456F5", say: "capital Z", mean: "the big table: one column of numbers for each node" },
        {
          tex: "v",
          col: "#E0480E",
          say: "v",
          mean: "in the lookup: a list with a one at node v, and zeros everywhere else",
        },
      ],
      scenes: [
        {
          name: "Stop designing by hand",
          bg: "orange",
          open: { n: "3.1", t: "Node|*embeddings*", sub: "Let the computer find the numbers", size: 120 },
          dot: [1000, 715, 0.85],
          chips: [["w1", "node embedding", "a list of numbers for a node, found by the computer"]],
          say: [
            "In the last lessons, we designed the numbers for a node by hand. And for every new task, we had to start again.",
            "[a]Now let the computer find the numbers itself. [w1]One list per node, called an embedding. [b]And use the same list for many tasks: label the nodes, group them, or guess missing links.",
          ],
          draw(S) {
            const { P } = S;
            const a = S.sFace(1120, 300, 92),
              b = S.sBox(1390, 300, 150, 330, 6);
            S.arrow(a, b, S.q("a", 0.6, 0.4));
            S.face("ana", 1120, 300, 92, { q: S.q(1, 0.5, 0.7) });
            S.vec([0.9, 0.2, 0.6, 0.4, 0.8], 1390, 300, { w: 110, h: 66, q: S.q("a", 0.5, 0.7), col: P.blue });
            S.list(
              [
                ["b", "find groups", P.yellow, 0.2],
                ["b", "predict links", P.pink, 0.6],
                ["b", "label nodes", P.lilac, 1],
              ],
              1330,
              560,
              { dy: 84, size: 38 },
            );
          },
        },
        {
          name: "The goal",
          bg: "paper",
          t: [[1, "Close in the graph, *close on the map*"]],
          card: [790, 215, 720, 590],
          dot: [660, 300, 0.62],
          say: [
            "Here is the goal. Every node becomes a point on a map. [a]Ana, Ben, and Cal are friends, so their points should land close together. [b]Eli and Zoe should land in another place.",
            "[c]So similar nodes in the graph become close points on the map. The real maps have many more than two directions, often a hundred or more. But the idea is the same.",
          ],
          draw(S) {
            const { P } = S,
              q = S.q(1, 0.8, 0.5),
              pl = S.plane(880, 270, 540, 440, { q });
            S.net(FR, E, {
              r: 72,
              ring: {
                ana: [P.orange, S.win("a", "b")],
                ben: [P.orange, S.win("a", "b")],
                cal: [P.orange, S.win("a", "b")],
                eli: [P.ml, S.win("b", "c")],
                zoe: [P.ml, S.win("b", "c")],
              },
            });
            const c = S.q("c", 0.7);
            S.fade(c, () => {
              const g = pl(0.78, 0.21);
              S.circ(g[0], g[1], 140, "#FFE3D3");
              const h = pl(0.17, 0.83);
              S.circ(h[0], h[1], 105, "#E7DDFF");
            });
            Object.entries(V).forEach(([k, v], i) => {
              const cue = i < 3 ? "a" : "b",
                e = S.io(S.e(cue, 0.4 + (i % 3) * 0.35) / 1.4);
              if (e > 0) {
                const t = pl(...v);
                S.face(
                  k,
                  S.lerp(FR[k][0], t[0], e),
                  S.lerp(FR[k][1], t[1], e) - Math.sin(e * S.PI) * 90,
                  S.lerp(66, 46, e),
                  { a: S.cl(e * 8) },
                );
              }
            });
          },
        },
        {
          name: "Measuring closeness",
          bg: "yellow",
          t: "How do we *measure* close?",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [["w1", "dot product", "multiply two lists number by number, and add up"]],
          say: [
            "We need a way to score two lists. [w1]We use the dot product. [a]Multiply the first numbers, multiply the second numbers, and add up.",
            "[b]Ana and Ben: zero point nine times zero point eight, plus zero point two times zero point one. That is zero point seven four.",
            "[c]Ana and Zoe: zero point nine times zero point one, plus zero point two times zero point nine. Only zero point two seven. [d]A bigger score means more alike.",
          ],
          draw(S) {
            const { P } = S;
            const row = (y, b, cue, v, eqn, ans, col) => {
              S.face("ana", 190, y, 64, { q: S.q(cue === 1 ? 1 : cue, 0.4, 0.2) });
              S.vec(V.ana, 340, y, { dir: "h", w: 84, h: 74, num: 1, q: S.q(cue, 0.4, 0.4) });
              S.lab("·", 460, y, { size: 80, q: S.q(cue, 0.4, 0.7) });
              S.vec(v, 580, y, { dir: "h", w: 84, h: 74, num: 1, q: S.q(cue, 0.4, 0.9), col: P.blue });
              S.face(b, 730, y, 64, { q: S.q(cue, 0.4, 1) });
              S.lab(eqn, 560, y + 118, { size: 46, q: S.q(cue, 0.5, 1.8) });
              S.pill(ans, 1130, y + 20, { size: 70, fill: col, q: S.q(cue, 0.5, 5.4) });
            };
            S.show(1, "b", () => {
              S.lab("first × first", 560, 400, { size: 64, col: P.mo, q: S.q("a", 0.5, 0.2) });
              S.lab("+", 560, 490, { size: 64, q: S.q("a", 0.5, 2.6) });
              S.lab("second × second", 560, 580, { size: 64, col: P.mb, q: S.q("a", 0.5, 1.4) });
              S.pill("dot product", 1130, 490, { size: 54, fill: P.ink, q: S.q(1, 0.5, 1.4) });
            });
            if (S.on("b")) row(310, "ben", "b", V.ben, "0.9 × 0.8 + 0.2 × 0.1", "0.74", P.orange);
            if (S.on("c")) row(580, "zoe", "c", V.zoe, "0.9 × 0.1 + 0.2 × 0.9", "0.27", P.ink);
            S.pill("more alike", 1130, 430, { size: 38, fill: P.yellow, q: S.q("d", 0.5, 0.4) });
          },
        },
        {
          name: "The plan",
          bg: "blue",
          t: "The whole plan, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          say: [
            "So here is the whole plan in one line. [a]On the left, how similar two nodes really are, in the graph. [b]On the right, the dot product of their embeddings. Remember, the small T just means: multiply number by number, and add up.",
            "[c]The curly sign in the middle says that both sides should be about equal. Training means changing the lists until they are.",
          ],
          draw(S) {
            const { P } = S;
            S.read("s", {
              x: 730,
              y: 455,
              z: 135,
              cols: { 1: P.mb, 3: P.mo, 5: P.mo },
              ly: 640,
              st: [
                ["a", [1], "in the graph", P.blue],
                ["b", [3, 4, 5], "on the map", P.orange],
                ["c", [2], "should match", P.ink],
              ],
            });
          },
        },
        {
          name: "Three choices",
          bg: "pink",
          t: "Three *choices*",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "encoder", "turns a node into its list of numbers"],
            ["b", "decoder", "turns two lists into one score, for example the dot product"],
            ["c", "similarity function", "the rule that says which nodes count as similar in the graph"],
          ],
          say: [
            "Every method has to make three choices. [a]One, the encoder: how does a node become a list of numbers? [b]Two, the decoder: how do two lists become one score? We picked the dot product. [c]And three, the big one: what does similar mean in the graph?",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "encoder",
                  "node to numbers",
                  P.white,
                  () => {
                    const a = S.sC(-110, 0, 46, 6),
                      b = S.sBox(100, 0, 70, 190, 6);
                    S.arrow(a, b, 1, { w: 7 });
                    S.circ(-110, 0, 46, P.yellow, P.ink, 6);
                    S.vec([0.9, 0.2, 0.6, 0.4], 100, 0, { w: 70, h: 48, col: P.orange });
                  },
                ],
                [
                  "b",
                  "decoder",
                  "two lists to one score",
                  P.white,
                  () => {
                    const a = S.sBox(-140, 0, 56, 170, 6),
                      b = S.sBox(-60, 0, 56, 170, 6);
                    S.vec([0.9, 0.2, 0.6, 0.4], -140, 0, { w: 56, h: 42 });
                    S.vec([0.8, 0.1, 0.7, 0.3], -60, 0, { w: 56, h: 42, col: P.blue });
                    S.arrow(b, { x: 125, y: 0, w: 130, h: 80, rad: 30 }, 1, { w: 7 });
                    S.pill("0.74", 125, 0, { size: 46, fill: P.ink });
                  },
                ],
                [
                  "c",
                  "similar?",
                  "linked? shared friends? same role?",
                  P.white,
                  () => {
                    const a = S.sFace(-85, 0, 72),
                      b = S.sFace(85, 0, 72);
                    S.link(a, b, { dash: [3, 18], w: 9, col: P.orange });
                    S.face("ana", -85, 0, 72);
                    S.face("ben", 85, 0, 72);
                    S.pill("?", 0, -96, { size: 46 });
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "The simplest encoder",
          bg: "lilac",
          t: "The simplest encoder: *a table*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "embedding matrix Z", "the big table: one column of numbers for each node"],
            ["b", "embedding lookup", "taking out the column that belongs to a node"],
          ],
          say: [
            "Remember, an encoder turns a node into its list of numbers. [w1]The simplest encoder is just a big table, called {*Z*|capital Z}. [a]Every node owns one column. And the numbers in that column are its embedding. [b]Want the embedding of Ben? Take out his column. That is all. No calculation, just a lookup.",
            "[c]At the start, the columns hold random numbers. Then we train the numbers in the table directly, until close nodes get similar columns.",
            "So the table is all there is to learn. It needs no labels, and no extra facts about the nodes. That is why one table can serve many tasks.",
          ],
          draw(S) {
            const { P } = S,
              K = ["ana", "ben", "cal", "eli", "zoe"],
              R = [
                [0.4, -0.7, 0.8, -0.3, 0.6],
                [-0.5, 0.9, 0.1, 0.7, -0.8],
                [0.7, -0.2, -0.6, 0.5, 0.3],
                [-0.1, 0.6, 0.4, -0.9, 0.2],
              ],
              F = [
                [0.9, 0.8, 0.6, 0.2, 0.1],
                [0.2, 0.1, 0.3, 0.8, 0.9],
                [0.7, 0.8, 0.6, -0.3, -0.4],
                [-0.5, -0.4, -0.3, 0.6, 0.7],
              ],
              t = S.q("c", 3, 2.5);
            K.forEach((k, j) => {
              const x = 250 + j * 140,
                on = j === 1 ? S.win("b", "c") : 0;
              S.face(k, x, 290, 52, { q: S.q("a", 0.4, 0.1 + j * 0.15) });
              for (let i = 0; i < 4; i++) {
                const v = S.lerp(R[i][j], F[i][j], t);
                S.cell(v.toFixed(1).replace("-", "−"), x, 410 + i * 98, 126, 90, {
                  q: S.q(1, 0.4, 0.5 + (i + j) * 0.05),
                  size: 36,
                  hcol: v < 0 ? P.sky : "#FFC7AD",
                  hot: Math.abs(v),
                  r: 14,
                  lw: 5,
                });
              }
              if (on > 0)
                S.fade(on, () => {
                  S.rr(x - 74, 354, 148, 406, 24);
                  S.fill(null, P.orange, 10);
                });
            });
            S.show("b", "c", () => {
              S.face("ben", 1010, 400, 58);
              R.forEach((r, i) =>
                S.cell(r[1].toFixed(1).replace("-", "−"), 1160, 340 + i * 92, 120, 84, {
                  q: S.q("b", 0.4, 1 + i * 0.12),
                  size: 36,
                  hcol: r[1] < 0 ? P.sky : "#FFC7AD",
                  hot: Math.abs(r[1]),
                  r: 14,
                  lw: 5,
                }),
              );
              S.pill("his embedding", 1160, 735, { size: 36, fill: P.orange, q: S.q("b", 0.5, 1.6) });
            });
            S.show("c", null, () =>
              S.flip(
                [
                  ["c", "training…"],
                  [["c", 5.5], "similar nodes, similar columns"],
                ],
                (v) => S.pill(v, 1170, 410, { size: 36, fill: P.ink, q: S.q("c", 0.5, 2) }),
              ),
            );
          },
        },
        {
          name: "The lookup in symbols",
          bg: "blue",
          t: "The lookup *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["b", "one-hot vector", "a list with a single one, and zeros everywhere else"]],
          say: [
            "The lookup can be written as math, too. [a]Take the table {*Z*|Z}. [b]Then make a list with one place for each node. Put a one at Ben, and a zero everywhere else. This is a one hot vector, and we call it {*v*|v}.",
            "[c]Now multiply the table by that list. Every column gets multiplied by zero, and disappears. Only the column of Ben is multiplied by one, so it stays. [d]And that is the answer: the embedding of Ben.",
          ],
          draw(S) {
            const { P } = S,
              K = ["ana", "ben", "cal", "eli", "zoe"],
              Z = [
                [0.9, 0.8, 0.6, 0.2, 0.1],
                [0.2, 0.1, 0.3, 0.8, 0.9],
                [0.7, 0.8, 0.6, -0.3, -0.4],
              ],
              n = (v) => String(v).replace("-", "−"),
              c = S.q("c", 0.8, 1.6),
              w = 112,
              X = (j) => 215 + j * w,
              Y = (i) => 510 + i * 96;
            S.read("e", { x: 790, y: 290, z: 130, cols: { 1: P.mo, 3: P.mb, 4: P.ml } });
            if (S.on("a"))
              K.forEach((k, j) => {
                S.face(k, X(j), 412, 36, { q: S.q("a", 0.4, 0.1 + j * 0.1) });
                S.fade(j === 1 ? 1 : 1 - c * 0.7, () =>
                  Z.forEach((r, i) =>
                    S.cell(n(r[j]), X(j), Y(i), w - 12, 84, {
                      q: S.q("a", 0.4, 0.2 + (i + j) * 0.07),
                      size: 36,
                      hot: j === 1 ? c : 0,
                      lw: 5,
                      r: 14,
                    }),
                  ),
                );
              });
            S.lab("×", 775, 600, { size: 60, q: S.q("b", 0.5, 0.2) });
            if (S.on("b"))
              K.forEach((k, i) => {
                S.face(k, 852, 432 + i * 78, 28, { q: S.q("b", 0.4, 0.3 + i * 0.1) });
                S.cell(i === 1 ? "1" : "0", 935, 432 + i * 78, 92, 68, {
                  q: S.q("b", 0.4, 0.4 + i * 0.1),
                  size: 36,
                  hot: i === 1 ? S.q("b", 0.5, 2.6) : 0,
                  col: i === 1 ? P.ink : P.mg,
                  lw: 5,
                  r: 14,
                });
              });
            S.lab("=", 1050, 600, { size: 60, q: S.q("d", 0.5, 0) });
            if (S.on("d")) {
              S.face("ben", 1170, 412, 36, { q: S.q("d", 0.4, 0.2) });
              Z.forEach((r, i) =>
                S.cell(n(r[1]), 1170, Y(i), w - 12, 84, {
                  q: S.q("d", 0.4, 0.3 + i * 0.12),
                  size: 36,
                  hot: 1,
                  lw: 5,
                  r: 14,
                }),
              );
            }
          },
        },
        {
          name: "Why shallow?",
          bg: "yellow",
          t: "Why is it called *shallow?*",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "shallow encoder", "an encoder that only looks up a column in a table"],
            ["b", "deep encoder", "an encoder that computes the list in several layers, like a graph neural network"],
          ],
          say: [
            "Why is this called a shallow encoder? [a]Because there is only one step between the node and its numbers: the lookup. There are no layers.",
            "[b]A deep encoder is different. It computes the numbers in several layers, from the neighbors, and from facts about the node. That is a graph neural network, and we build one in lecture six.",
            "[c]Shallow is simple, but it has a price. Every node needs its own column. With a million nodes, and a hundred numbers each, that is a hundred million numbers to learn. And a node that joins tomorrow has no column at all.",
          ],
          draw(S) {
            const { P } = S,
              v = [0.8, 0.3, 0.6, 0.2];
            S.side(
              [
                [
                  "a",
                  "Shallow",
                  "one step: look up a column",
                  P.white,
                  () => {
                    const a = S.sC(-130, -10, 52, 6),
                      b = S.sBox(110, -10, 60, 208, 6);
                    S.arrow(a, b, S.q("a", 0.6, 0.6));
                    S.face("ben", -130, -10, 52);
                    S.vec(v, 110, -10, { w: 60, h: 52 });
                    S.lab("look up", -12, -56, { size: 32 });
                  },
                ],
                [
                  "b",
                  "Deep",
                  "several layers of calculation",
                  P.white,
                  () => {
                    const a = S.sC(-166, -10, 36, 6),
                      l = [-82, -8, 66].map((x, i) =>
                        S.block("", x, -10, 44, 190 - i * 34, { q: S.q("b", 0.5, 0.7 + i * 0.5), col: P.lilac, r: 14 }),
                      ),
                      b = S.sBox(160, -10, 52, 176, 6);
                    [a, ...l].forEach((s, i) => S.arrow(s, [...l, b][i], S.q("b", 0.4, 0.6 + i * 0.5), { w: 6 }));
                    S.face("ben", -166, -10, 36);
                    S.vec(v, 160, -10, { w: 52, h: 44, q: S.q("b", 0.5, 2.4) });
                  },
                ],
                [
                  "c",
                  "The price",
                  "a column for every node, and none for a new one",
                  P.white,
                  () => {
                    for (let j = 0; j < 6; j++)
                      S.vec(
                        [0.7, 0.3, 0.5].map((q, i) => ((q * 7 + j * 3 + i * 5) % 10) / 10),
                        -165 + j * 50,
                        -10,
                        {
                          w: 40,
                          h: 52,
                          q: S.q("c", 0.4, 0.6 + j * 0.2),
                          col: P.blue,
                        },
                      );
                    S.rr(130, -92, 48, 164, 12);
                    S.c.save();
                    S.c.globalAlpha *= S.q("c", 0.5, 7);
                    S.c.setLineDash([10, 12]);
                    S.fill(null, P.ink, 5);
                    S.c.restore();
                    S.lab("?", 154, -10, { size: 54, col: P.mo, q: S.q("c", 0.5, 7) });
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
            "An embedding is a list of numbers that the computer learns for each node",
            "The dot product scores how alike two lists are",
            "Similar nodes in the graph should get a high dot product",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]An embedding is a list of numbers, that the computer learns for each node. [b]The dot product scores how alike two lists are. [c]We train until nodes that are similar in the graph also get a high dot product.",
          ],
        },
      ],
    };
  })(),
);
