LESSON(
  (() => {
    const G = { 1: [260, 330], 2: [260, 630], 3: [460, 480], 4: [730, 480], 5: [930, 330], 6: [930, 630] },
      E = "1-2 1-3 2-3 3-4 4-5 4-6 5-6",
      NN = () => Object.fromEntries(Object.entries(G).map(([k, p]) => [k, [...p, ""]]));
    return {
      id: "13.3",
      tex: {
        g: "\\t1{\\Delta Q}\\;=\\;\\t6{\\frac{\\t2{k_{i,\\mathrm{in}}}}{\\t3{m}}}\\;-\\;\\t7{\\frac{2\\,\\t4{\\Sigma_{\\mathrm{tot}}}\\,\\t5{k_i}}{(2m)^2}}",

        c: "\\t1{Q(C)}\\;\\t2{=}\\;\\t3{\\frac{\\Sigma_{\\mathrm{in}}}{2m}}\\;\\t2{-}\\;\\t4{\\Big(\\frac{\\Sigma_{\\mathrm{tot}}}{2m}\\Big)^2}",
      },
      symbols: [
        {
          tex: "\\Sigma_{\\mathrm{in}}",
          col: "#2456F5",
          say: "sigma in",
          mean: "the ends that stay inside the group. An edge inside has two ends",
        },
        {
          tex: "\\Sigma_{\\mathrm{tot}}",
          col: "#D42A68",
          say: "sigma total",
          mean: "all the ends of the nodes in the group",
        },
        { tex: "2m", col: "#7A45E6", say: "two m", mean: "all the ends in the whole graph" },
        {
          tex: "\\Delta Q",
          col: "#E0480E",
          say: "delta Q",
          mean: "how much the modularity changes when one node moves",
        },
        { tex: "k_{i,\\mathrm{in}}", col: "#2456F5", say: "k i in", mean: "how many edges node i has into the group" },
      ],
      scenes: [
        {
          name: "Fast and greedy",
          bg: "blue",
          open: { n: "13.3", t: "The Louvain|*method*", sub: "Finding groups in huge networks, quickly", size: 128 },
          dot: [985, 720, 0.8],
          chips: [
            ["a", "Louvain method", "a fast way to find communities in small, greedy steps"],
            ["w1", "greedy", "always take the best next step"],
          ],
          say: [
            "Trying every possible grouping would take forever. [a]The Louvain method takes small steps instead, and [w1]always the best small step. It finds groups in networks with millions of nodes. It also shows groups inside of groups.",
          ],
          draw(S) {
            const { P } = S,
              m = S.q("a", 1, 0.8);
            const C = [
              [1140, 300, P.orange],
              [1410, 330, P.yellow],
              [1270, 600, P.pink],
            ];
            C.forEach(([x, y, c], g) => {
              for (let i = 0; i < 7; i++) {
                const a = i * 2.4 + g,
                  r = Math.sqrt(i + 0.3) * 36,
                  sx = 1280 + Math.cos(i * 3.7 + g * 2.1) * 200,
                  sy = 440 + Math.sin(i * 2.9 + g * 1.3) * 190;
                S.circ(
                  S.lerp(sx, x + Math.cos(a) * r, m),
                  S.lerp(sy, y + Math.sin(a) * r, m),
                  24 * S.back(S.q(1, 0.4, 0.4 + i * 0.05 + g * 0.1)),
                  S.mix(P.cream, c, m),
                  P.ink,
                  5,
                );
              }
            });
          },
        },
        {
          name: "Two phases",
          bg: "yellow",
          t: "Two phases, *again and again*",
          dot: [800, 790, 0.5],
          chips: [["b", "super-node", "a whole group, shrunk into one node"]],
          say: [
            "Louvain repeats two phases. [a]Phase one: every node looks at the groups of its neighbors, and moves to the one that raises the modularity the most. [b]Phase two: each group shrinks into one single node. Then start again with the smaller graph.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "phase 1: move",
                  "each node picks the best group",
                  P.white,
                  () => {
                    const s =
                      S.io(S.cl(((S.e("a", 0.5) % 4) - 1) / 1)) * (1 - S.io(S.cl(((S.e("a", 0.5) % 4) - 3.2) / 0.7)));
                    S.circ(-110, -20, 95, null, P.orange, 6);
                    S.circ(110, -20, 95, null, P.blue, 6);
                    [
                      [-150, -50],
                      [-105, 30],
                    ].forEach((p) => S.circ(...p, 26, P.orange, P.ink, 5));
                    [
                      [90, -60],
                      [150, -5],
                      [95, 35],
                    ].forEach((p) => S.circ(...p, 26, P.blue, P.ink, 5));
                    S.circ(S.lerp(0, -75, s), S.lerp(-85, -65, s), 26, S.mix(P.cream, P.orange, s), P.ink, 5);
                  },
                ],
                [
                  "b",
                  "phase 2: shrink",
                  "each group becomes one node",
                  P.white,
                  () => {
                    const s = S.io(S.e("b", 1.6) / 1.2);
                    [
                      [-120, P.orange],
                      [120, P.blue],
                    ].forEach(([x, c]) => {
                      [
                        [-30, -45],
                        [35, -20],
                        [-10, 40],
                      ].forEach(([a, b]) => S.circ(x + a * (1 - s), b * (1 - s), S.lerp(26, 62, s), c, P.ink, 5));
                    });
                    S.link(S.sC(-120, 0, 62, 5), S.sC(120, 0, 62, 5), { w: 8, q: s });
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 50 },
            );
          },
        },
        {
          name: "The score of one group",
          bg: "blue",
          t: "The score of *one group*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["a", "Σ in", "the edge ends that stay inside the group"],
            ["b", "Σ tot", "all the edge ends of the group"],
          ],
          say: [
            "To choose the best move, we need the score of a single group. It is the modularity from the last lesson, written for one group. [a]Take the ends that stay inside the group, as a share of all ends. [b]Subtract the share that chance would give: all the ends of the group, over all ends, squared.",
            "[c]Our triangle has three edges inside, so six ends inside, and seven ends in total, out of fourteen. Six fourteenths, minus one half squared, is zero point one eight. Two triangles give zero point three six, as before.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("c", {
              x: 740,
              y: S.lerp(430, 345, u),
              z: S.lerp(140, 100, u),
              ly: S.lerp(670, 470, u),
              cols: { 1: P.mo, 3: P.mb, 4: P.mp },
              st: [
                ["a", [3], "the share inside", P.blue],
                ["b", [4], "the share by chance", P.mp],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              S.net({ a: [210, 540, ""], b: [210, 720, ""], c: [350, 630, ""], d: [480, 630, ""] }, "a-b a-c b-c c~d", {
                at: "c",
                r: 34,
                col: { a: P.orange, b: P.orange, c: P.orange, d: "#EFEAF6" },
              });
              S.lab("6/14 − (7/14)²  =", 790, 630, { size: 52, q: S.q("c", 0.5, 6) });
              S.pill("0.18", 1100, 630, { size: 54, q: S.q("c", 0.5, 11) });
            }
          },
        },
        {
          name: "Phase one",
          bg: "paper",
          t: [
            [1, "At first, everyone *alone*"],
            ["b", "Move, if it *helps*"],
          ],
          dot: [1410, 700, 0.75],
          say: [
            "Watch it on our graph. [a]At first, every node is its own group.",
            "[b]Node one tries its neighbors. Moving to node two gains zero point one. Moving to node three gains a little less, because node three has a higher degree. So it joins node two.",
            "[c]Then node three tries. It could join its left neighbors, or node four. The left side is better. [d]The same happens on the right. When no move helps any more, phase one is over.",
          ],
          draw(S) {
            const { P } = S,
              C0 = { 1: P.yellow, 2: P.orange, 3: P.lilac, 4: P.sky, 5: P.pink, 6: P.blue },
              w = (c, d) => S.q(c, 0.6, d);
            S.net(NN(), E, {
              r: 60,
              at: 1,
              col: (k) =>
                k === "1"
                  ? S.mix(C0[1], P.orange, w("b", 7.6))
                  : k === "3"
                    ? S.mix(C0[3], P.orange, w("c", 4.6))
                    : k === "4"
                      ? S.mix(C0[4], P.blue, w("d", 1.6))
                      : k === "5"
                        ? S.mix(C0[5], P.blue, w("d", 0.8))
                        : C0[k],
              ring: {
                1: [P.ink, S.win("b", "c")],
                3: [P.ink, S.win("c", "d")],
                5: [P.ink, S.win("d", ["d", 1.2])],
                4: [P.ink, S.win(["d", 1.4], ["d", 3])],
              },
              txt: Object.fromEntries("123456".split("").map((k) => [k, k])),
            });
            S.pill("+0.10", 150, 480, { size: 36, fill: P.blue, q: S.q("b", 0.4, 3) * (1 - S.q("c", 0.3)) });
            S.pill("+0.08", 430, 355, { size: 36, fill: P.mg, q: S.q("b", 0.4, 5.4) * (1 - S.q("c", 0.3)) });
            S.flip(
              [
                ["a", "6 groups"],
                [["b", 7.6], "5 groups"],
                [["c", 4.6], "4 groups"],
                [["d", 0.8], "3 groups"],
                [["d", 1.6], "2 groups"],
              ],
              (t) => S.pill(t, 1290, 340, { size: 50, fill: P.ink, q: S.q("a", 0.5, 0.8) }),
            );
          },
        },
        {
          name: "The gain of one move",
          bg: "yellow",
          t: "The *gain* of one move",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["g", "modularity gain ΔQ", "how much Q changes when one node moves"]],
          say: [
            "Where does zero point one come from? This is the [g]gain, when a node that stands alone joins a group. [a]Count its edges into the group, and divide by all the edges, {*m*|m}. That is good. [b]Then subtract what chance would give: all the ends of the group, times the ends of the node.",
            "[c]Node one joins node two. One edge out of seven is zero point one four. Chance gives two times two times two, over fourteen squared, which is zero point zero four. The gain is zero point one zero.",
            "[d]If the node already has a group, it must leave it first. So the full gain is: leave the old group, then join the new one. The node moves only if the sum is above zero.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("g", {
              x: 740,
              y: S.lerp(440, 335, u),
              z: S.lerp(135, 92, u),
              cols: { 1: P.mo, 2: P.mb, 3: P.ink, 4: P.ml, 5: P.ml, 6: P.ink, 7: P.ink },
              ly: S.lerp(690, 470, u),
              st: [
                ["a", [6, 2, 3], "edges into the group", P.blue],
                ["b", [7, 4, 5], "what chance would give", P.ml],
                ["c", null],
              ],
            });
            S.show("c", ["d", -0.1], () => {
              S.lab("1/7 − (2 × 2 × 2)/14²", 720, 545, { size: 58, q: S.q("c", 0.5, 2) });
              S.lab("0.14 − 0.04 = 0.10", 720, 670, { size: 66, col: P.mo, q: S.q("c", 0.5, 9) });
            });
            if (S.on("d")) {
              const a = S.block("leave the old group", 380, 610, 420, 120, {
                  q: S.q("d", 0.5, 1),
                  size: 40,
                  col: "#FFE0EA",
                }),
                b = S.block("join the new group", 960, 610, 420, 120, {
                  q: S.q("d", 0.5, 4.5),
                  size: 40,
                  col: "#DCEBFF",
                });
              S.lab("+", 670, 610, { size: 70, q: S.q("d", 0.5, 4.5) });
            }
          },
        },
        {
          name: "Phase two",
          bg: "lilac",
          t: "Shrink, *and go again*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Phase two. [a]Each group melts into one node. The three edges inside become a loop on the new node, and the edge between the groups stays an edge, with weight one.",
            "[b]Now phase one starts again, on the smaller graph. Should the two big nodes merge? Then Q would drop from zero point three six to zero. So no. [c]Nothing helps any more, and Louvain stops.",
          ],
          draw(S) {
            const { P } = S,
              m = S.q("a", 1, 0.8),
              A = [430, 490],
              B = [860, 490];
            const p = (k) => {
              const t = +k < 4 ? A : B;
              return [S.lerp(G[k][0] + 40, t[0], m), S.lerp(G[k][1] + 10, t[1], m)];
            };
            if (m < 1)
              S.fade(1 - m, () =>
                E.split(" ")
                  .filter((e) => e !== "3-4")
                  .forEach((e, i) => {
                    const [a, b] = e.split("-");
                    S.link(S.sC(...p(a), 46, 6), S.sC(...p(b), 46, 6), { w: 9, id: "i" + i });
                  }),
              );
            const R = S.lerp(46, 88, m);
            S.link(S.sC(...p("3"), R, 6), S.sC(...p("4"), R, 6), { w: S.lerp(9, 12, m), id: "mid" });
            if (m > 0.5)
              [A, B].forEach(([x, y], i) => {
                const q = S.q("a", 0.6, 1.6),
                  pt = [];
                for (let j = 0; j <= 24; j++) {
                  const a = S.PI * 0.82 + (j / 24) * S.PI * 1.36;
                  pt.push([x + Math.cos(a) * 54, y - 108 + Math.sin(a) * 52]);
                }
                S.poly(pt, { w: 12, col: [P.orange, P.blue][i], q });
              });
            for (const k in G) S.circ(...p(k), R * S.back(S.q(1, 0.4, 0.3)), +k < 4 ? P.orange : P.blue, P.ink, 6);
            S.pill("3 edges inside", 430, 290, { size: 0.1, q: 0 });
            if (m > 0.9) {
              S.txt("3", A[0], A[1] + 2, { size: 70 * S.q("a", 0.4, 2.4) + 0.1, f: S.F.h, col: P.white });
              S.txt("3", B[0], B[1] + 2, { size: 70 * S.q("a", 0.4, 2.4) + 0.1, f: S.F.h, col: P.white });
              S.pill("1", 645, 440, { size: 38, fill: P.ink, q: S.q("a", 0.4, 5) });
            }
            S.pill("merge? Q falls to 0. No!", 645, 690, { size: 44, fill: P.mp, q: S.q("b", 0.5, 5) });
          },
        },
        {
          name: "Groups inside groups",
          bg: "pink",
          t: "Groups *inside groups*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "hierarchy (dendrogram)", "groups inside groups, drawn as a tree"]],
          say: [
            "In a big network, this goes on for a few rounds. [a]Small groups first, then groups of groups. [w1]You get a family tree of communities.",
            "[b]In a phone network with two million people in Belgium, Louvain found the two big language groups, French and Dutch, without ever hearing a word. And it is fast, because each step only looks at the neighbors. The nodes can be visited in any order. That changes the result only a little.",
          ],
          draw(S) {
            const { P } = S,
              l0 = [...Array(12).keys()].map((i) => [190 + i * 88, 700]),
              l1 = [0, 1, 2, 3].map((i) => [278 + i * 264, 540]),
              l2 = [0, 1].map((i) => [410 + i * 528, 370]),
              q = (i) => S.q("a", 0.5, 0.4 + i * 1.4);
            l0.forEach((p, i) =>
              S.link(S.sC(...p, 24, 5), S.sC(...l1[Math.floor(i / 3)], 36, 5), { w: 6, q: q(0), id: "x" + i }),
            );
            l1.forEach((p, i) =>
              S.link(S.sC(...p, 36, 5), S.sC(...l2[Math.floor(i / 2)], 54, 5), { w: 7, q: q(1), id: "y" + i }),
            );
            l0.forEach((p, i) =>
              S.circ(
                ...p,
                24 * S.back(S.q(1, 0.4, 0.3 + i * 0.05)),
                [P.yellow, P.orange, P.sky, P.blue][Math.floor(i / 3)],
                P.ink,
                5,
              ),
            );
            l1.forEach((p, i) => S.circ(...p, 36 * S.back(q(0)), [P.yellow, P.orange, P.sky, P.blue][i], P.ink, 5));
            l2.forEach((p, i) => S.circ(...p, 54 * S.back(q(1)), [P.orange, P.blue][i], P.ink, 6));
            S.pill("French", 410, 285, { size: 38, fill: P.ink, q: S.q("b", 0.5, 4.6) });
            S.pill("Dutch", 938, 285, { size: 38, fill: P.ink, q: S.q("b", 0.5, 5.2) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Phase one: each node moves to the group that raises Q the most",
            "Phase two: each group shrinks into one node. Then repeat",
            "It is greedy and fast, and it shows groups inside groups",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]In phase one, each node moves to the group that raises Q the most. [b]In phase two, each group shrinks into one node, and then we repeat. [c]It is greedy and fast, and it shows groups inside groups.",
          ],
        },
      ],
    };
  })(),
);
