LESSON(
  (() => {
    const G = { A: [330, 330], B: [560, 330], C: [690, 500], D: [560, 670], E: [330, 670], F: [200, 500] },
      GE = "A-B B-C C-D D-E E-F A-F",
      D1 = { A: 1, B: 2, C: 3, D: 2, E: 1, F: 0 },
      D2 = { A: 0, B: 1, C: 2, D: 3, E: 2, F: 1 },
      D3 = { A: 0, B: 1, C: 2, D: 2, E: 1, F: 0 };
    return {
      id: "16.2",
      tex: {},
      symbols: [
        { tex: "\\text{anchor}", col: "#E0480E", say: "anchor", mean: "a node that we pick as a landmark" },
        {
          tex: "\\text{anchor set}",
          col: "#7A45E6",
          say: "anchor set",
          mean: "a small group of landmarks. The nearest one counts",
        },
      ],
      scenes: [
        {
          name: "Where am I?",
          bg: "blue",
          open: { n: "16.2", t: "Where|*am I?*", sub: "Position-aware graph neural networks", size: 150 },
          dot: [985, 720, 0.8],
          say: [
            "You are lost in a city where all the streets look the same. How do you find out where you are? [a]You look for landmarks. The tower is two blocks away, and the station is five. Now you know. Nodes can do the same.",
          ],
          draw(S) {
            const { P } = S;
            for (let i = 0; i < 4; i++) {
              S.poly(
                [
                  [1070, 260 + i * 125],
                  [1500, 260 + i * 125],
                ],
                { w: 12, col: "#6B8DFF", q: S.q(1, 0.5, 0.4 + i * 0.05) },
              );
              S.poly(
                [
                  [1090 + i * 130, 230],
                  [1090 + i * 130, 665],
                ],
                { w: 12, col: "#6B8DFF", q: S.q(1, 0.5, 0.5 + i * 0.05) },
              );
            }
            const me = [1220, 510];
            [
              [1480, 260, P.yellow, "flask"],
              [1090, 260, P.pink, "house"],
            ].forEach(([x, y, c, ic], i) => {
              const q = S.q("a", 0.6, 2.6 + i * 1.4);
              S.link(S.sC(...me, 60, 6), S.sC(x, y, 50, 6), { w: 9, col: P.cream, dash: [3, 18], q });
              S.circ(x, y, 50 * S.back(S.q("a", 0.4, 2.2 + i * 1.4)), c, P.ink, 6);
              S.ico(i ? "house" : "trophy", x, y, 28, { q: S.q("a", 0.4, 2.3 + i * 1.4) });
            });
            S.face("ben", ...me, 60 * S.back(S.q(1, 0.5, 0.7)), { mood: S.on("a", 4) ? "joy" : "ask" });
          },
        },
        {
          name: "Two kinds of tasks",
          bg: "yellow",
          t: "Two kinds of *tasks*",
          dot: [800, 790, 0.5],
          say: [
            "There are two kinds of labels. [a]Sometimes the label depends on the role: is this node at an end, or in the middle? A normal graph neural network is good at that. [b]Sometimes the label depends on the place: left side, or right side. There, a normal network fails, because both sides look alike.",
          ],
          draw(S) {
            const { P } = S,
              g = (col) => {
                const N = [
                    [-150, 0],
                    [-75, -75],
                    [-75, 75],
                    [75, -75],
                    [75, 75],
                    [150, 0],
                  ],
                  E = [
                    [0, 1],
                    [0, 2],
                    [1, 2],
                    [1, 3],
                    [2, 4],
                    [3, 4],
                    [3, 5],
                    [4, 5],
                  ];
                E.forEach(([a, b]) => S.link(S.sC(...N[a], 30, 5), S.sC(...N[b], 30, 5), { w: 7 }));
                N.forEach((n, i) => S.circ(...n, 30, col(i), P.ink, 5));
              };
            S.side(
              [
                ["a", "by role", "end or middle", P.white, () => g((i) => (i % 5 ? P.sky : P.orange))],
                ["b", "by place", "left or right", P.white, () => g((i) => (i < 3 ? P.yellow : P.blue))],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 50 },
            );
          },
        },
        {
          name: "Pick a landmark",
          bg: "paper",
          t: [
            [1, "All nodes *look the same*"],
            ["a", "Pick an *anchor*"],
            ["b", "A *second* one helps"],
          ],
          dot: [1410, 700, 0.75],
          chips: [
            ["w1", "anchor", "a landmark node. The others measure their distance to it"],
            ["w2", "position encoding", "numbers that say where a node is"],
          ],
          say: [
            "Here is a ring. For a normal network, all six nodes look the same.",
            "[a]Now pick one node as a landmark. [w1]We call it an anchor. Each node measures how many steps away it is. F gets zero, A and E get one, B and D get two, and C gets three. Now many of them are different.",
            "[b]But A and E still have the same number. So pick a second anchor: A. Now every node has a pair of numbers, and all the pairs are different. [w2]Together, they work like coordinates on a map.",
          ],
          draw(S) {
            const { P } = S,
              N = {};
            for (const k in G) N[k] = [...G[k], k];
            S.net(N, GE, {
              r: 58,
              ring: { F: [P.orange, S.q("a", 0.4, 0.6)], A: [P.blue, S.q("b", 0.4, 3)] },
              col: (k) => S.mix(P.sky, P.yellow, S.q("a", 0.4, 2.4 + D1[k] * 1.6)),
              size: 46,
            });
            for (const k in G) {
              const sd = k === "F" ? -1 : k === "C" ? 1 : 0,
                m = S.q("b", 0.4, 4.4),
                x = G[k][0] + sd * 108,
                y = G[k][1] + (sd ? 0 : G[k][1] >= 600 ? 98 : -98);
              S.pill(String(D1[k]), x - (sd ? 0 : m * 36), y - (sd ? m * 36 : 0), {
                size: 40,
                q: S.q("a", 0.4, 2.6 + D1[k] * 1.6),
              });
              S.pill(String(D2[k]), x + (sd ? 0 : 36), y + (sd ? 36 : 0), {
                size: 40,
                fill: P.blue,
                q: S.q("b", 0.4, 4.8 + D2[k] * 0.4),
              });
            }
            S.pill("anchor 1: F", 1100, 330, { size: 42, q: S.q("a", 0.4, 0.8) });
            S.pill("anchor 2: A", 1100, 430, { size: 42, fill: P.blue, q: S.q("b", 0.4, 3.2) });
          },
        },
        {
          name: "Groups as landmarks",
          bg: "pink",
          t: "A *group* can be a landmark",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "anchor set", "a group of landmarks. The nearest one counts"],
            ["w1", "Bourgain theorem", "a few random groups keep all distances almost right"],
          ],
          say: [
            "In a huge graph, a single anchor is often far away from everybody. Then its number says little. [a]So we also use groups of nodes. The distance to a group is the distance to its nearest member.",
            "[b]With F and A as one group, F and A get zero, B and E get one, and C and D get two. [c]We take many random groups, some small, some large. A few of them are enough to describe every position well. [w1]That is a theorem by Bourgain: the number of groups grows only like a logarithm, squared.",
          ],
          draw(S) {
            const { P } = S,
              N = {};
            for (const k in G) N[k] = [G[k][0] + 90, G[k][1], k];
            const m = S.q("a", 0.6, 3.4);
            S.net(N, GE, {
              r: 56,
              ring: { F: [P.ml, m], A: [P.ml, m] },
              col: (k) => S.mix(P.sky, P.lilac, k === "F" || k === "A" ? m : 0),
              size: 44,
            });
            for (const k in G) {
              S.pill(String(D3[k]), G[k][0] + 90 + (G[k][0] > 450 ? 102 : -102), G[k][1], {
                size: 38,
                fill: P.ml,
                q: S.q("b", 0.4, 1.8 + D3[k] * 1.5),
              });
            }
            S.pill("anchor set: F and A", 1200, 330, { size: 40, fill: P.ml, q: S.q("a", 0.5, 3.6) });
            S.pill("many random sets", 1200, 440, { size: 40, fill: P.ink, q: S.q("c", 0.5, 0.8) });
          },
        },
        {
          name: "Use it",
          bg: "blue",
          t: "Use it *as a feature*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["c", "P-GNN", "a position-aware network with layers that ignore the order of the anchor sets"]],
          say: [
            "Now each node has a list: one distance for each anchor set. [a]The simple way: add this list to the features of the node, and use any graph neural network. This works well in practice.",
            "[b]There is one small catch. The order of the anchor sets is random. If you shuffle them, nothing really changes, but a normal network would be confused. [c]So the position aware network, called PGNN, has special layers that do not care about this order.",
            "There are other coordinates, too. Newer networks, such as graph transformers, often use eigenvectors of a matrix of the graph.",
          ],
          draw(S) {
            const { P } = S,
              sh = S.io(S.e("b", 2) / 1);
            S.circ(230, 430, 62 * S.back(S.q(1, 0.5, 0.4)), P.orange, P.ink, 6);
            ["1", "0", "2"].forEach((v, i) =>
              S.cell(
                v,
                450 + (i === 0 ? S.lerp(0, 2, sh) : i === 2 ? S.lerp(2, 0, sh) : 1) * 100,
                430 - Math.sin(sh * S.PI) * (i === 1 ? 0 : i ? -60 : 60),
                90,
                96,
                { size: 46, hot: 1, hcol: [P.yellow, P.lilac, P.pink][i], q: S.q(1, 0.4, 1 + i * 0.3) },
              ),
            );
            S.lab("distances", 550, 530, { size: 36, col: P.mg, q: S.q(1, 0.4, 1.6) });
            S.arrow({ x: 550, y: 430, w: 300, h: 100, rad: 14 }, S.sBox(960, 430, 260, 150, 6), S.q("a", 0.5, 1));
            S.mach("GNN", 960, 430, 260, 150, { q: S.q("a", 0.5, 1.2), size: 56 });
            S.pill("any order, same answer: PGNN", 720, 680, { size: 42, fill: P.ink, q: S.q("c", 0.5, 1.4) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "If the label depends on the place, look alikes must be told apart",
            "Measure the steps to a few random anchors, or groups of anchors",
            "Add these distances to the features",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]If the label depends on the place, then nodes that look alike must be told apart. [b]Measure the steps to a few random anchors, or groups of anchors. [c]Add these distances to the features of each node.",
          ],
        },
      ],
    };
  })(),
);
