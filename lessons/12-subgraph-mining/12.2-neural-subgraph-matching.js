LESSON(
  (() => {
    return {
      id: "12.2",
      tex: {
        e: "\\t1{E}\\;\\t2{=}\\;\\mathop{\\t3{\\sum}}\\limits_{\\t3{i}}\\;\\t4{\\big(}\\t5{\\max(0,}\\;\\t6{z_q[i]-z_t[i]}\\t5{)}\\t4{\\big)^2}",
      },
      symbols: [
        { tex: "z_q", col: "#E0480E", say: "z q", mean: "the embedding of the small graph, the query" },
        { tex: "z_t", col: "#2456F5", say: "z t", mean: "the embedding of the piece of the big graph, the target" },
        { tex: "z[i]", col: "#7A45E6", say: "z of i", mean: "the i-th number in the list" },
        {
          tex: "E",
          col: "#D42A68",
          say: "E",
          mean: "the violation: how badly the rule is broken. Zero means: it fits",
        },
      ],
      scenes: [
        {
          name: "Is it inside?",
          bg: "blue",
          open: {
            n: "12.2",
            t: "Is it hiding|*inside?*",
            sub: "Finding a small graph in a big one, with a neural network",
            size: 122,
          },
          dot: [985, 720, 0.8],
          say: [
            "Here is a small graph. Does it hide somewhere inside the big one? [a]We know that checking every possibility is painfully slow. So let us train a neural network to answer in one look.",
          ],
          draw(S) {
            const { P } = S,
              f = S.q("a", 0.6, 3),
              N = {
                a: [1100, 270, ""],
                b: [1290, 230, ""],
                c: [1210, 400, ""],
                d: [1420, 360, ""],
                e: [1450, 560, ""],
                f: [1300, 600, ""],
                g: [1120, 560, ""],
              };
            S.net(N, "a-b b-c b-d c-d d-e e-f f-g c-g a-c", {
              r: 46,
              col: (k) => ("bcd".includes(k) ? S.mix(P.cream, P.yellow, f) : P.cream),
              hl: { "b-c": f, "b-d": f, "c-d": f },
              hc: P.yellow,
            });
          },
        },
        {
          name: "Look around one node",
          bg: "yellow",
          t: "Look *around one node*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "anchor", "the fixed node that we compare"],
            ["w1", "k-hop neighborhood", "all nodes within k steps of a node"],
          ],
          say: [
            "We make the question smaller. [a]Pick one node of the small graph, the anchor. Pick one node of the big graph. Could these two be the same node?",
            "[b]For that, [w1]we only need the area around the node, a few steps out. [c]So the question is: does the area around the first one fit inside the area around the second one? If it fits somewhere, we have found our small graph, and we also know where.",
          ],
          draw(S) {
            const { P } = S,
              a = S.q("a", 0.5, 0.5),
              b = S.q("b", 0.8, 0.8);
            S.net({ p: [300, 350, ""], q: [210, 560, ""], r: [390, 560, ""] }, "p-q q-r p-r", {
              r: 50,
              col: { p: P.orange, q: P.yellow, r: P.yellow },
              ring: { p: [P.ink, a] },
              id: "qq",
            });
            const N = {
              v: [880, 470, ""],
              a: [760, 350, ""],
              b: [990, 340, ""],
              c: [770, 610, ""],
              d: [1000, 610, ""],
              e: [1150, 470, ""],
              f: [1200, 300, ""],
              g: [640, 480, ""],
              h: [1190, 650, ""],
            };
            const near = "vabcd";
            S.net(N, "v-a v-b a-b v-c v-d b-e d-e e-f a-g c-g d-h e-h", {
              r: 42,
              col: (k) => (k === "v" ? P.orange : S.mix(P.sky, near.includes(k) ? P.yellow : "#EFEAF6", b)),
              ring: { v: [P.ink, S.q("a", 0.5, 2.6)] },
            });
            if (b > 0) {
              S.c.setLineDash([16, 14]);
              S.circ(880, 478, 205 * S.out(b), null, P.orange, 7);
              S.c.setLineDash([]);
            }
            S.lab("small graph", 300, 660, { size: 36, col: P.mg, q: S.q(1, 0.4, 0.6) });
            S.lab("big graph", 900, 750, { size: 36, col: P.mg, q: S.q(1, 0.4, 0.8) });
          },
        },
        {
          name: "An ordered space",
          bg: "pink",
          t: "A space *with an order*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "order embedding space", "a map where a smaller graph lies to the lower left of a bigger one"],
          ],
          say: [
            "Now the clever part. A graph neural network turns each area into a point. But not anywhere! [a]We ask for this rule: [w1]if a graph is inside another, its point lies to the lower left. Smaller in every number.",
            "[b]The query sits at one, two, and the target at three, three. One is less than three, and two is less than three. So it fits inside. [c]Another query sits at two, four. Four is more than three, so the rule is broken. It cannot be inside.",
          ],
          draw(S) {
            const { P } = S,
              pt = (x, y) => [200 + x * 165, 745 - y * 105],
              t = pt(3, 3);
            for (let i = 0; i <= 5; i++) S.poly([pt(i, 0), pt(i, 4.6)], { w: 3, col: "#E9E1F3" });
            for (let j = 0; j <= 4; j++) S.poly([pt(0, j), pt(5.2, j)], { w: 3, col: "#E9E1F3" });
            S.poly([pt(0, 0), pt(5.3, 0)], { w: 6 });
            S.poly([pt(0, 0), pt(0, 4.7)], { w: 6 });
            S.fade(S.q("a", 0.6, 2.4) * 0.55, () => {
              const o = pt(0, 3);
              S.rr(o[0], o[1], t[0] - o[0], pt(0, 0)[1] - o[1], 0);
              S.fill(P.sky);
            });
            const c = (p, l, f, q) => {
              S.circ(...p, 36 * S.back(q), f, P.ink, 6);
              S.txt(l, p[0], p[1] + 2, { size: 38 * q + 0.1, f: S.F.h, col: S.onCol(f) });
            };
            c(t, "t", P.blue, S.q("a", 0.5, 1.6));
            c(pt(1, 2), "q", P.yellow, S.q("b", 0.5, 0.4));
            c(pt(2, 4), "q", P.pink, S.q("c", 0.5, 0.4));
            S.pill("target (3, 3)", 1240, 310, { size: 40, fill: P.blue, q: S.q("a", 0.5, 2) });
            S.pill("(1, 2): inside", 1240, 415, { size: 40, fill: P.yellow, q: S.q("b", 0.5, 6) });
            S.pill("(2, 4): not inside", 1240, 520, { size: 40, fill: P.pink, q: S.q("c", 0.5, 3.4) });
          },
        },
        {
          name: "Why this space fits",
          bg: "lilac",
          t: "Why this *fits so well*",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "transitivity", "if A is in B, and B is in C, then A is in C"],
            ["b", "antisymmetry", "if A is in B, and B is in A, they are the same"],
          ],
          say: [
            'Why does such a space make sense? Because "inside" behaves just like "smaller". [a]If one graph is inside a second, and the second is inside a third, then the first is inside the third. [b]If two graphs are inside each other, they are the same. [c]And a single node is inside every graph. It sits in the corner, at zero.',
          ],
          draw(S) {
            const { P } = S,
              sq = (x, y, s, c) => {
                S.rr(x - s / 2, y - s / 2, s, s, 14);
                S.fill(c, P.ink, 6);
              };
            S.side(
              [
                [
                  "a",
                  "a chain",
                  "one in two, two in three",
                  P.white,
                  () => {
                    sq(0, 0, 220, P.lilac);
                    sq(-20, 18, 145, P.sky);
                    sq(-38, 34, 72, P.yellow);
                  },
                ],
                [
                  "b",
                  "both ways",
                  "then they are equal",
                  P.white,
                  () => {
                    S.txt("=", 0, 0, { size: 120, f: S.F.h });
                    sq(-105, 0, 110, P.yellow);
                    sq(105, 0, 110, P.yellow);
                  },
                ],
                [
                  "c",
                  "one node",
                  "inside everything",
                  P.white,
                  () => {
                    S.poly(
                      [
                        [-110, 95],
                        [130, 95],
                      ],
                      { w: 7 },
                    );
                    S.poly(
                      [
                        [-110, 95],
                        [-110, -100],
                      ],
                      { w: 7 },
                    );
                    S.circ(-110, 95, 26, P.orange, P.ink, 6);
                    [
                      [-20, 20],
                      [60, -40],
                      [110, 30],
                    ].forEach((p) => S.circ(...p, 20, P.sky, P.ink, 5));
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Measure the violation",
          bg: "blue",
          t: "How badly is it *broken?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["a", "order constraint", "the query must be smaller than the target in every place"],
            ["w1", "violation E", "how badly the rule is broken. Zero means: it fits"],
          ],
          say: [
            "To train the network, we need a number that says how badly the rule is broken. [a]For every place in the list, take the query minus the target. [b]If this is negative, fine, count zero. Only a positive number is a problem. [c]Square it, and add up all the places.",
            "[d]One, two against three, three: nothing is broken, [w1]so E is zero. Two, four against three, three: four minus three is one, squared is one. So E is one.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("e", {
              x: 750,
              y: S.lerp(440, 345, u),
              z: S.lerp(135, 105, u),
              ly: S.lerp(660, 480, u),
              cols: { 1: P.mp, 3: P.ml, 4: P.ink, 5: P.mo, 6: P.mb },
              st: [
                ["a", [6], "query minus target", P.blue],
                ["b", [5], "only problems count", P.orange],
                ["c", [3, 4], "square, and add up", P.ml],
                ["d", null],
              ],
            });
            if (S.on("d")) {
              S.lab("(1, 2) and (3, 3)", 430, 570, { size: 46, q: S.q("d", 0.4, 0.3) });
              S.pill("E = 0", 900, 570, { size: 50, fill: P.yellow, q: S.q("d", 0.5, 4) });
              S.lab("(2, 4) and (3, 3)", 430, 680, { size: 46, q: S.q("d", 0.4, 5.5) });
              S.pill("E = 1", 900, 680, { size: 50, fill: P.pink, q: S.q("d", 0.5, 9.6) });
            }
          },
        },
        {
          name: "Training",
          bg: "yellow",
          t: "Learn from *yes* and *no*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "max-margin loss", "pushes wrong pairs apart, but only up to a limit"]],
          say: [
            "Where do the examples come from? We can make as many as we like. [a]For a yes, cut a piece out of the big graph. Start at a node, walk outward for a few steps, and take only some of the neighbors each time. It fits, because it came from there. Then E should be zero.",
            "[b]For a no, spoil the piece: add a wrong edge, or a wrong node. Now it does not fit, and E should be large, [w1]at least as large as a margin. Once it is large enough, we leave it alone, so the points do not run away forever.",
          ],
          draw(S) {
            const { P } = S,
              A = { a: [210, 350, ""], b: [380, 330, ""], c: [300, 480, ""], d: [470, 480, ""] },
              f = (dx, dy) => Object.fromEntries(Object.entries(A).map(([k, p]) => [k, [p[0] + dx, p[1] + dy, ""]]));
            S.net(f(0, 60), "a-b b-c a-c c-d", { r: 42, col: P.sky, id: "b0" });
            S.lab("from the big graph", 340, 650, { size: 34, col: P.mg, q: S.q(1, 0.4, 0.8) });
            const a = S.q("a", 1, 0.5);
            if (a > 0)
              S.net(f(S.lerp(0, 520, a), S.lerp(60, -60, a)), "a-b b-c a-c c-d", {
                at: "a",
                d: 0,
                r: 40,
                col: P.yellow,
                id: "b1",
              });
            if (S.on("b"))
              S.net(f(520, 190), "a-b b-c a-c c-d a~d b-d", {
                at: "b",
                d: 0.1,
                r: 40,
                col: P.pink,
                id: "b2",
                hl: { "b-d": 1, "a~d": 1 },
                hc: P.mp,
              });
            S.pill("yes: E near 0", 1220, 350, { size: 42, fill: P.blue, q: S.q("a", 0.5, 4) });
            S.pill("no: E large", 1220, 560, { size: 42, fill: P.mp, q: S.q("b", 0.5, 4) });
          },
        },
        {
          name: "Using it",
          bg: "pink",
          t: "Now it is *quick*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Once trained, it is quick. [a]Turn all the areas of the big graph into points, once. Then turn the small graph into a point. [b]Compare the numbers. If the violation is below a small limit, the answer is yes.",
            "[c]It is a guess, not a proof. The network can be wrong now and then. But it turns a very hard search into a simple comparison.",
          ],
          draw(S) {
            const { P } = S,
              B = S.sBox(330, 480, 280, 170, 6),
              C = S.sBox(1080, 480, 300, 170, 6);
            S.block("all areas", 330, 480, 280, 170, { q: S.q("a", 0.5, 0.2), col: P.sky, size: 48 });
            S.arrow(B, S.sBox(690, 480, 240, 150, 6), S.q("a", 0.5, 0.8));
            S.mach("GNN", 690, 480, 240, 150, { q: S.q("a", 0.5, 0.9), size: 50 });
            S.arrow(S.sBox(690, 480, 240, 150, 6), C, S.q("a", 0.5, 1.5));
            S.at(
              1080,
              480,
              () => {
                S.rr(-150, -110, 300, 220, 24);
                S.fill(P.white, P.ink, 6);
                [
                  [-90, 60],
                  [-40, -10],
                  [20, 30],
                  [60, -60],
                  [100, 10],
                  [-70, -60],
                ].forEach((p, i) => S.circ(...p, 14, P.blue, P.ink, 4));
                S.circ(-10, 70, 20 * S.back(S.q("b", 0.4, 0.4)), P.orange, P.ink, 5);
              },
              { k: S.back(S.q("a", 0.5, 1.8)) },
            );
            S.pill("E below the limit: yes", 800, 690, { size: 44, q: S.q("b", 0.5, 1.6) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Look at the area around one node, not at the whole graph",
            "Smaller graphs get smaller numbers, in every place",
            "Then a very hard search becomes a quick comparison",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Look at the area around one node, not at the whole graph. [b]Teach the network that smaller graphs get smaller numbers, in every place. [c]Then a very hard search becomes a quick comparison.",
          ],
        },
      ],
    };
  })(),
);
