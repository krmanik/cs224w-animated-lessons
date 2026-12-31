LESSON(
  (() => {
    const PT = [
      [1.2, 1],
      [1.8, 2.2],
      [2.6, 1.6],
      [2.2, 3.4],
      [3.2, 2.8],
      [3.8, 3.8],
      [4.2, 1.8],
      [4.6, 3.2],
      [3.4, 0.8],
      [1, 3.6],
    ];
    return {
      id: "12.3",
      tex: {},
      symbols: [
        { tex: "k", col: "#7A45E6", say: "k", mean: "how many nodes the pattern should have" },
        { tex: "S", col: "#E0480E", say: "S", mean: "the nodes that are in the pattern so far" },
      ],
      scenes: [
        {
          name: "The most common pattern",
          bg: "lilac",
          open: { n: "12.3", t: "Find the most|*common pattern*", sub: "Without counting them all", size: 112 },
          dot: [985, 720, 0.8],
          chips: [["w1", "frequent subgraph mining", "finding the most common patterns in a network"]],
          say: [
            "Now we turn the question around. We do not have a pattern in mind. We ask: [w1]which pattern is the most common in this network? [a]Say, among all the patterns with ten nodes.",
          ],
          draw(S) {
            const { P } = S;
            [
              [1120, 280, 3],
              [1330, 250, 4],
              [1450, 430, 5],
              [1120, 520, 4],
              [1320, 560, 6],
            ].forEach(([x, y, n], j) => {
              const N = {},
                E = [];
              for (let i = 0; i < n; i++) {
                const a = (i / n) * S.PI * 2 + S.t * 0.12 * (j % 2 ? 1 : -1);
                N["p" + i] = [x + Math.cos(a) * 62, y + Math.sin(a) * 62, ""];
                E.push("p" + i + "-p" + ((i + 1) % n));
              }
              S.net(N, E.join(" "), {
                r: 19,
                w: 6,
                id: "pp" + j,
                d: 0.3 + j * 0.2,
                col: [P.yellow, P.pink, P.sky, P.orange, P.cream][j],
              });
            });
          },
        },
        {
          name: "Why it is so slow",
          bg: "yellow",
          t: "Two *hard* problems at once",
          dot: [800, 790, 0.5],
          say: [
            "The honest way has two steps, and both are terrible. [a]First, list all the possible patterns. The number of shapes explodes with their size. [b]Second, count each one in the network. And every count is that very hard search from the last lesson.",
            "So the old methods stop at patterns of about seven nodes.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "list every shape",
                  "the number explodes",
                  P.white,
                  () => {
                    const h = [10, 18, 34, 62, 110, 190];
                    h.forEach((v, i) => {
                      const q = S.q("a", 0.4, 0.8 + i * 0.25);
                      S.rr(-165 + i * 56, 95 - v * q, 46, v * q + 0.1, 8);
                      S.fill(S.mix(P.yellow, P.mp, i / 5), P.ink, 5);
                    });
                  },
                ],
                [
                  "b",
                  "count each one",
                  "a very hard search",
                  P.white,
                  () => {
                    S.net;
                    const N = [
                      [-140, -60],
                      [-40, -90],
                      [70, -60],
                      [140, 20],
                      [40, 70],
                      [-80, 60],
                    ];
                    [
                      [0, 1],
                      [1, 2],
                      [2, 3],
                      [3, 4],
                      [4, 5],
                      [5, 0],
                      [1, 4],
                    ].forEach(([a, b]) => S.link(S.sC(...N[a], 26, 5), S.sC(...N[b], 26, 5), { w: 6 }));
                    N.forEach((p) => S.circ(...p, 26, P.sky, P.ink, 5));
                    const a = S.t * 1.1;
                    S.circ(Math.cos(a) * 90, Math.sin(a) * 45 - 10, 48, null, P.orange, 10);
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 50 },
            );
          },
        },
        {
          name: "Three parts",
          bg: "blue",
          t: "SPMiner: *three parts*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "SPMiner", "a neural network that finds common patterns by growing them"],
            ["a", "decomposition", "cutting the network into overlapping areas"],
          ],
          say: [
            "[w1]The method SPMiner avoids both problems. It has three parts. [a]Cut the big network into many overlapping areas, one around each chosen node. [b]Turn each area into a point, in the ordered space from the last lesson. [c]Then search for the best pattern by growing it, one node at a time.",
          ],
          draw(S) {
            const { P } = S;
            S.chain(
              [
                ["1. cut|into areas", P.sky],
                ["2. make|points", P.lilac],
                ["3. grow|a pattern", P.orange],
              ].map(([t, c]) => [t.replace("|", " "), c]),
              460,
              { x0: 140, x1: 1460, h: 180, gap: 90, size: 42, q: (i) => S.q("abc"[i], 0.5, 0.2) },
            );
          },
        },
        {
          name: "Counting without counting",
          bg: "pink",
          t: "Counting *without searching*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "super-graph region", "the corner to the upper right, where every area contains the pattern"]],
          say: [
            "Here is why the ordered space is so useful. [a]Each blue point is one area of the network. [b]Put a pattern into the same space. [w1]Everything to its upper right contains the pattern.",
            "[c]So to count, just look at the upper right corner, and see how many points are there. Here it is six out of ten. No search at all.",
          ],
          draw(S) {
            const { P } = S,
              pt = (x, y) => [190 + x * 175, 750 - y * 110],
              q = pt(2.1, 1.5),
              b = S.q("b", 0.6, 0.8);
            S.poly([pt(0, 0), pt(5.2, 0)], { w: 6 });
            S.poly([pt(0, 0), pt(0, 4.6)], { w: 6 });
            if (b > 0)
              S.fade(b * 0.45, () => {
                const t = pt(5.2, 4.5);
                S.rr(q[0], t[1], t[0] - q[0], q[1] - t[1], 0);
                S.fill(P.yellow);
              });
            PT.forEach((p, i) => {
              const in_ = p[0] >= 2.1 && p[1] >= 1.5;
              S.circ(
                ...pt(...p),
                20 * S.back(S.q("a", 0.4, 0.3 + i * 0.08)),
                in_ ? S.mix(P.blue, P.orange, S.q("c", 0.4, 1 + i * 0.12)) : P.blue,
                P.ink,
                5,
              );
            });
            S.circ(...q, 30 * S.back(S.q("b", 0.5, 0.4)), P.ink);
            S.txt("q", q[0], q[1] - 2, { size: 36 * S.q("b", 0.5, 0.4) + 0.1, f: S.F.h, col: P.white });
            S.pill("6 of 10", 1250, 360, { size: 56, q: S.q("c", 0.5, 4) });
          },
        },
        {
          name: "Grow it",
          bg: "paper",
          t: [
            [1, "*Grow* the pattern, step by step"],
            ["b", "Always keep *as many as possible*"],
          ],
          card: [840, 225, 660, 570],
          dot: [740, 740, 0.6],
          chips: [
            ["w1", "motif walk", "growing the pattern node by node, a walk through the space"],
            ["w2", "total violation", "how badly all the areas together miss the pattern"],
            ["w3", "greedy", "always take the best next step"],
          ],
          say: [
            "[w1]Now we grow. [a]Start with one node. It is inside every area, so the point sits in the corner, and all the areas count.",
            "[b]Then add a neighbor. The pattern gets bigger, so its point moves up, or to the right. Some areas drop out. [c]There are several neighbors we could add. We take the one that loses the fewest areas, [w2]in other words, the one with the smallest total violation. [w3]This is a greedy choice: the best next step.",
            "[d]Add node after node, until the pattern has the size we want.",
          ],
          draw(S) {
            const { P } = S;
            const n = S.on("d") ? 3 : S.on("c") ? 2 : S.on("b") ? 1 : 0,
              G = { a: [240, 480, ""], b: [430, 340, ""], c: [440, 620, ""], d: [640, 480, ""], e: [640, 270, ""] },
              IN = { a: "a", b: "b", c: "c", d: "d" };
            const on = (k) =>
              k === "a"
                ? S.q("a", 0.4, 0.3)
                : k === "b"
                  ? S.q("b", 0.4, 0.8)
                  : k === "c"
                    ? S.q("c", 0.4, 4)
                    : k === "d"
                      ? S.q("d", 0.4, 0.8)
                      : 0;
            const ed = (e) => Math.min(on(e[0]), on(e[2]));
            const E = ["a-b", "a-c", "b-c", "b-d", "c-d", "b-e", "d-e"];
            S.net(G, E.join(" "), {
              r: 52,
              col: (k) => S.mix("#EFEAF6", P.orange, on(k)),
              hl: Object.fromEntries(E.map((e) => [e, ed(e)])),
            });
            const pt = (x, y) => [890 + x * 108, 740 - y * 100],
              pos = S.key(
                [
                  [1, [0.15, 0.15]],
                  [
                    ["b", 0.8],
                    [1.1, 0.6],
                  ],
                  [
                    ["c", 4],
                    [1.5, 1.3],
                  ],
                  [
                    ["d", 0.8],
                    [2.1, 1.5],
                  ],
                ],
                0.8,
              ),
              q = pt(...pos);
            S.poly([pt(0, 0), pt(5.2, 0)], { w: 6 });
            S.poly([pt(0, 0), pt(0, 4.6)], { w: 6 });
            S.fade(0.4 * S.q("a", 0.5, 1), () => {
              const t = pt(5.2, 4.5);
              S.rr(q[0], t[1], t[0] - q[0], q[1] - t[1], 0);
              S.fill(P.yellow);
            });
            let cnt = 0;
            PT.forEach((p, i) => {
              const k = S.cl((p[0] - pos[0]) * 9 + 0.5) * S.cl((p[1] - pos[1]) * 9 + 0.5);
              if (k > 0.5) cnt++;
              S.circ(...pt(...p), 16 * S.back(S.q(1, 0.4, 0.6 + i * 0.06)), S.mix("#DAD3E8", P.blue, k), P.ink, 4);
            });
            S.circ(...q, 20 * S.back(S.q("a", 0.5, 0.6)), P.orange, P.ink, 5);
            S.pill(cnt + " of 10 areas", 1170, 790 - 30, { size: 0.1, q: 0 });
            S.pill(cnt + " of 10", 560, 770, { size: 46, fill: P.ink, q: S.q("a", 0.5, 1.6) });
          },
        },
        {
          name: "Does it work?",
          bg: "yellow",
          t: "*Does it work?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Does the shortcut find the truth? For small patterns, we can check against the slow and honest count. [a]Among the ten most common patterns, SPMiner found nine in one test, and eight in another.",
            "[b]For larger patterns, the honest count is impossible. There, the patterns it finds are ten to a hundred times more common than those of the older methods.",
          ],
          draw(S) {
            const { P } = S;
            [
              [9, "test 1", 340, 0.5],
              [8, "test 2", 470, 3],
            ].forEach(([n, t, y, d]) => {
              S.lab(t, 240, y, { size: 42, q: S.q("a", 0.4, d) });
              for (let i = 0; i < 10; i++) {
                const q = S.q("a", 0.35, d + 0.3 + i * 0.1);
                S.at(
                  400 + i * 78,
                  y,
                  () => {
                    S.circ(0, 0, 32, i < n ? P.orange : "#EFEAF6", P.ink, 5);
                    if (i < n) S.ico("check", 0, 0, 15);
                  },
                  { k: S.back(q) },
                );
              }
            });
            S.pill("10 to 100 times more common", 680, 660, { size: 52, fill: P.blue, q: S.q("b", 0.5, 4) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Listing and counting every pattern is far too slow",
            "In the ordered space, counting is just looking to the upper right",
            "Grow the pattern node by node, and always lose as few areas as possible",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Listing and counting every pattern is far too slow. [b]In the ordered space, counting means looking to the upper right. [c]Grow the pattern node by node, and always lose as few areas as possible.",
          ],
        },
      ],
    };
  })(),
);
