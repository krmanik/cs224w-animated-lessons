LESSON(
  (() => {
    return {
      id: "17.4",
      tex: {
        g: "\\t1{H^{(k+1)}}\\,\\t2{=}\\,\\t3{\\text{ReLU}\\big(}\\,\\t4{\\hat A}\\,\\t5{H^{(k)}}\\,\\t6{W^{(k)}}\\,\\t3{\\big)}",
        s: "\\t1{Z}\\;\\t2{=}\\;\\t4{\\hat A\\,\\hat A\\cdots\\hat A}\\;\\t5{X}\\;\\t6{W}",
        f: "\\t1{z_v}\\;\\t2{=}\\;\\t6{W}\\;\\t5{\\bar x_v}",
      },
      symbols: [
        {
          tex: "\\hat A",
          col: "#2456F5",
          say: "A hat",
          mean: "one round of averaging: each node takes the average of itself and its neighbors",
        },
        {
          tex: "H^{(k)}",
          col: "#E0480E",
          say: "H k",
          mean: "the embeddings of all nodes after k layers. H zero is X, the features",
        },
        { tex: "W", col: "#7A45E6", say: "W", mean: "the weights, the only thing that is learned" },
        {
          tex: "\\bar x_v",
          col: "#E0480E",
          say: "x bar v",
          mean: "the features of node v, after all the averaging is done",
        },
      ],
      scenes: [
        {
          name: "Cook ahead",
          bg: "yellow",
          open: { n: "17.4", t: "Do the work|*ahead of time*", sub: "Simplified GCN", size: 120 },
          dot: [890, 745, 0.68],
          say: [
            "A good cook cuts all the vegetables in the morning. When the guests come, everything goes fast. [a]Can a graph neural network do that too? Yes, if we take out one small part.",
          ],
          draw(S) {
            const { P } = S,
              m = ["Morning", "Evening"];
            [0, 1].forEach((i) => {
              const x = 1130 + i * 280,
                q = S.back(S.q(i ? "a" : 1, 0.5, i ? 0.4 : 0.6));
              S.at(
                x,
                440,
                () => {
                  S.rr(-125, -170, 250, 340, 26);
                  S.fill(i ? P.orange : P.cream, P.ink, 6);
                  S.txt(m[i], 0, 115, { size: 42, f: S.F.h, col: i ? P.white : P.ink });
                  i ? S.mach("W", 0, -30, 150, 120, { size: 56, gear: 0 }) : S.ico("clock", 0, -30, 68);
                },
                { k: q },
              );
            });
            S.arrow(
              { x: 1130, y: 440, w: 250, h: 340, rad: 26 },
              { x: 1410, y: 440, w: 250, h: 340, rad: 26 },
              S.q("a", 0.4, 0.9),
            );
          },
        },
        {
          name: "One GCN layer",
          bg: "blue",
          t: "One layer, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "matrix form", "one layer written with tables, for all nodes at once"],
            ["b", "normalized adjacency Â", "the table that averages each node with its neighbors"],
          ],
          say: [
            "Here is one layer of a GCN, [w1]for all nodes at once. We know it from lesson six, in matrix form.",
            "[a]H k holds the embeddings that we have now. [b]A hat averages: each node takes the average of itself and its neighbors. [c]W are the learned weights. [d]And ReLU sets negative numbers to zero.",
            "This last part is the special one. What if we just leave it out?",
          ],
          draw(S) {
            const { P } = S;
            S.read("g", {
              x: 780,
              y: 380,
              z: 135,
              b: 1450,
              ly: 590,
              cols: { 1: P.mo, 3: P.mp, 4: P.mb, 5: P.mo, 6: P.ml },
              st: [
                ["a", [5], "what we have now", P.orange],
                ["b", [4], "average over neighbors", P.blue],
                ["c", [6], "learned weights", P.ml],
                ["d", [3], "no negative numbers", P.mp],
              ],
            });
          },
        },
        {
          name: "Leave out ReLU",
          bg: "lilac",
          t: "*Without* ReLU",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "simplified GCN (SGC)", "a GCN without the bends between the layers"],
            ["w2", "pre-processing", "work that is done once, before the training starts"],
          ],
          say: [
            "[w1]Without ReLU, the layers simply stack up. [a]All the averaging comes together on one side: average, and average again, once for each layer. [b]All the weights come together on the other side, and many weight matrices multiplied are just one weight matrix.",
            "[c]Now look at this part. There is nothing to learn in it! [w2]So we can compute it once, before the training starts, and save it. We call the result X bar.",
          ],
          draw(S) {
            const { P } = S;
            S.read("s", {
              x: 780,
              y: 380,
              z: 165,
              b: 1450,
              ly: 590,
              cols: { 1: P.mg, 4: P.mb, 5: P.mo, 6: P.ml },
              st: [
                ["a", [4], "average, again and again", P.blue],
                ["b", [6], "all weights in one", P.ml],
                ["c", [4, 5], "do this once, ahead", P.orange],
              ],
            });
          },
        },
        {
          name: "Averaging, step by step",
          bg: "paper",
          t: [
            [1, "Work ahead: *averaging*"],
            ["a", "After *round 1*"],
            ["b", "After *round 2*"],
          ],
          dot: [1410, 700, 0.75],
          say: [
            "Let us do it by hand. Three nodes in a row have the values six, zero, and zero.",
            "[a]Round one: everyone takes the average of itself and its neighbors. The first node: six and zero, average three. The middle: six, zero, and zero, average two. The last: zero.",
            "[b]Round two: three and two give two point five. Three, two, and zero give one point six seven. Two and zero give one. The value spreads out, and no learning was needed.",
          ],
          draw(S) {
            const { P } = S,
              V = [
                ["6", "3", "2.5"],
                ["0", "2", "1.67"],
                ["0", "0", "1"],
              ],
              num = [
                [6, 3, 2.5],
                [0, 2, 1.67],
                [0, 0, 1],
              ],
              T = [
                [3.2, 5],
                [5.8, 8.6],
                [9.4, 10.4],
              ],
              T2 = [2.6, 6.4, 9.4],
              X = [300, 680, 1060],
              y = 430;
            const v = (i) => {
              const a = S.on("b", T2[i]) ? 2 : S.on("a", T[i][0] * 1.05) ? 1 : 0;
              return a;
            };
            [
              [0, 1],
              [1, 2],
            ].forEach(([a, b]) => S.link(S.sC(X[a], y, 92, 7), S.sC(X[b], y, 92, 7), { w: 10, q: S.q(1, 0.5, 0.8) }));
            X.forEach((x, i) => {
              const q =
                S.lerp(S.lerp(num[i][0], num[i][1], S.q("a", 0.5, T[i][0] * 1.05)), num[i][2], S.q("b", 0.5, T2[i])) /
                6;
              S.circ(x, y, 92 * S.back(S.q(1, 0.5, 0.4 + i * 0.1)), S.mix("#FFF6E0", P.orange, q), P.ink, 7);
              S.flip(
                [
                  [1, V[i][0]],
                  [["a", T[i][0] * 1.05], V[i][1]],
                  [["b", T2[i]], V[i][2]],
                ],
                (t) => S.txt(t, x, y + 3, { size: 66 * S.q(1, 0.4, 0.6 + i * 0.1) + 0.1, f: S.F.h }),
              );
            });
            [
              ["a", 0, "(6 + 0) / 2"],
              ["a", 1, "(6 + 0 + 0) / 3"],
              ["a", 2, "(0 + 0) / 2"],
              ["b", 0, "(3 + 2) / 2"],
              ["b", 1, "(3 + 2 + 0) / 3"],
              ["b", 2, "(2 + 0) / 2"],
            ].forEach(([c, i, t]) => {
              const s = c === "a" ? T[i][0] * 1.05 : T2[i];
              S.lab(t, X[i], c === "a" ? 590 : 660, {
                size: 40,
                col: c === "a" ? P.mb : P.mp,
                q: S.q(c, 0.4, s - 0.6),
              });
            });
          },
        },
        {
          name: "Then it is easy",
          bg: "pink",
          t: "Then the training is *easy*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "After that, the training is very easy. [a]X bar v is a normal list of numbers for the node v, and its neighbors are already inside. [b]Multiply it by the weights, and you have the embedding.",
            "[c]No neighbors to load, no trees. Every node stands on its own. So we can take small random batches again, like in normal deep learning. That is extremely fast.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("f", {
              x: 780,
              y: S.lerp(390, 340, u),
              z: S.lerp(190, 150, u),
              b: 1450,
              ly: S.lerp(590, 490, u),
              cols: { 1: P.mg, 5: P.mo, 6: P.ml },
              st: [
                ["a", [5], "neighbors already inside", P.orange],
                ["b", [6], "learned weights", P.ml],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              for (let i = 0; i < 9; i++)
                S.circ(
                  260 + i * 82,
                  610,
                  28 * S.back(S.q("c", 0.4, 1 + i * 0.12)),
                  [1, 4, 5].includes(i) ? S.mix(P.sky, P.orange, S.q("c", 0.4, 6)) : P.sky,
                  P.ink,
                  5,
                );
              S.pill("any random batch works", 590, 715, { size: 42, fill: P.ink, q: S.q("c", 0.5, 6) });
            }
          },
        },
        {
          name: "What do we lose?",
          bg: "yellow",
          t: "What do we *lose?*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "expressive power", "how many different things a network can learn"],
            ["w2", "homophily", "connected nodes are often alike"],
          ],
          say: [
            "Is it too good to be true? Something is lost. [a]Without ReLU, [w1]the network can express less. Some patterns, it just cannot learn. [b]But surprisingly, it works very well on many tasks, almost as well as the full GCN.",
            "[c]Why? [w2]Because of homophily: friends are often alike. The averaging makes connected nodes similar, so they get the same label. And in many graphs, that is exactly right.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "learns less",
                  "no ReLU",
                  P.white,
                  () => {
                    S.poly(
                      [
                        [-130, 70],
                        [130, 70],
                      ],
                      { w: 6 },
                    );
                    S.poly(
                      [
                        [-130, 55],
                        [130, -70],
                      ],
                      { w: 12, col: P.orange },
                    );
                  },
                ],
                ["b", "works well", "on many tasks", P.white, () => S.ico("thumb", 0, 0, 82)],
                [
                  "c",
                  "friends are alike",
                  "so averaging helps",
                  P.white,
                  () => {
                    S.link(S.sFace(-85, 10, 66), S.sFace(85, 10, 66), { w: 9 });
                    S.face("dia", -85, 10, 66, { mood: "joy" });
                    S.face("ben", 85, 10, 66, { mood: "joy" });
                    S.ico("heart", 0, -75, 28);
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
            "Leave out ReLU, and all the averaging can be done ahead",
            "Then each node stands on its own, and training is very fast",
            "It learns less, but works well where neighbors are alike",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Leave out ReLU, and all the averaging can be done ahead. [b]Then each node stands on its own, and the training is very fast. [c]It can learn less, but it works well where neighbors are alike.",
          ],
        },
      ],
    };
  })(),
);
