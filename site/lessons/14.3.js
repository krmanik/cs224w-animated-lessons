(window.BUILD=window.BUILD||{})["14.3"]={"say":["Your friends know each other. And still, you are only a few steps away from almost anyone on Earth. How can both be true at the same time? One famous model gives a beautiful answer.","Look at two extremes. First, a neat ring. Everybody knows the two people on the left, and the two on the right. Neighbors share friends, so the clustering is high: one half. But to reach the other side, you must walk the long way around.","Second, a random graph. A few random links take you anywhere. But your friends do not know each other. We want the best of both.","Here is the recipe. Start with the neat ring. Then go through all the edges. With a small chance, *p*, pick up one end, and drop it on a random node.","Just a few edges move. Most of the triangles are still there. But now there are shortcuts through the middle.","How many edges have to move? We tried it on a ring of four hundred nodes. Move only one edge in a hundred. The clustering is still at ninety seven percent of its old value. But the distance has fallen to thirty six percent!","So there is a wide region with many triangles and short ways, both at once. It takes a lot of disorder to destroy the triangles, but only a little to create shortcuts.","Real networks sit in this region. Take film actors, linked if they played in the same film. The distance is three point seven steps, and a random graph would have three. Almost the same. But the clustering is zero point seven nine. A random graph would have less than one in a thousand. It is the same story for a power grid, and for the brain of a tiny worm.","One thing is still missing: the stars. In this model, nobody has a hundred times more friends than the others.","Three things to remember. A ring has many triangles, but long ways. A random graph is the opposite. Move just a few edges, and you get the best of both: a small world. This explains the clustering, but not the stars."],"who":[0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.5525]],"g1":0},{"g0":1,"cues":[["a",1,0.0928],["b",2,0]],"g1":2},{"g0":3,"cues":[["a",3,0.1361],["b",3,0.3129],["w1",3,0.6871],["c",4,0],["w2",4,0.5688]],"g1":4},{"g0":5,"cues":[["a",5,0.3318],["b",5,0.7758],["c",6,0]],"g1":6},{"g0":7,"cues":[["a",7,0.0947],["b",7,0.5209],["c",8,0]],"g1":8},{"g0":9,"cues":[["a",9,0.1204],["b",9,0.463],["c",9,0.7778]],"g1":9}],"glyphs":["M23 287Q24 290 25 295T30 317T40 348T55 381T75 411T101 433T134 442Q209 442 230 378L240 387Q302 442 358 442Q423 442 460 395T497 281Q497 173 421 82T249 -10Q227 -10 210 -4Q199 1 187 11T168 28L161 36Q160 35 139 -51T118 -138Q118 -144 126 -145T163 -148H188Q194 -155 194 -157T191 -175Q188 -187 185 -190T172 -194Q170 -194 161 -194T127 -193T65 -192Q-5 -192 -24 -194H-32Q-39 -187 -39 -183Q-37 -156 -26 -148H-6Q28 -147 33 -136Q36 -130 94 103T155 350Q156 355 156 364Q156 405 131 405Q109 405 94 377T71 316T59 280Q57 278 43 278H29Q23 284 23 287ZM178 102Q200 26 252 26Q282 26 310 49T356 107Q374 141 392 215T411 325V331Q411 405 350 405Q339 405 328 402T306 393T286 380T269 365T254 350T243 336T235 326L232 322Q232 321 229 308T218 264T204 212Q178 106 178 102Z","M50 252Q50 367 117 473T286 641T490 704Q580 704 633 653Q642 643 648 636T656 626L657 623Q660 623 684 649Q691 655 699 663T715 679T725 690L740 705H746Q760 705 760 698Q760 694 728 561Q692 422 692 421Q690 416 687 415T669 413H653Q647 419 647 422Q647 423 648 429T650 449T651 481Q651 552 619 605T510 659Q484 659 454 652T382 628T299 572T226 479Q194 422 175 346T156 222Q156 108 232 58Q280 24 350 24Q441 24 512 92T606 240Q610 253 612 255T628 257Q648 257 648 248Q648 243 647 239Q618 132 523 55T319 -22Q206 -22 128 53T50 252Z"],"math":{"$0":{"w":0.503,"h":0.442,"d":0.194,"p":[[0,1,1,0,0,0,0,0,497]],"b":{"0":[-39,-194,497,442],"all":[-39,-194,497,442]}},"$1":{"w":0.76,"h":0.705,"d":0.022,"p":[[1,1,1,0,0,0,0,0,760]],"b":{"0":[50,-22,760,705],"all":[50,-22,760,705]}}},"symbols":[{"m":"$0","say":"p","mean":"the chance that an edge is moved to a random place","col":"#E0480E"},{"m":"$1","say":"C","mean":"the clustering coefficient: how many of my friends know each other","col":"#7A45E6"}],"words":[{"word":"lattice","mean":"a regular pattern, where everybody is joined to the nearest others"},{"word":"rewiring","mean":"moving one end of an edge to a random node"},{"word":"shortcut","mean":"an edge that joins two far places"},{"word":"small-world model","mean":"high clustering and short ways at the same time. Also called Watts–Strogatz"}]};
LESSON(
  (() => {
    return {
      id: "14.3",
      tex: {},
      symbols: [
        { tex: "p", col: "#E0480E", say: "p", mean: "the chance that an edge is moved to a random place" },
        {
          tex: "C",
          col: "#7A45E6",
          say: "C",
          mean: "the clustering coefficient: how many of my friends know each other",
        },
      ],
      scenes: [
        {
          name: "Friends, and a small world",
          bg: "yellow",
          open: {
            n: "14.3",
            t: "It is a|*small world*",
            sub: "Close friends, and still only a few steps to anyone",
            size: 134,
          },
          dot: [985, 720, 0.8],
          say: [
            "Your friends know each other. And still, you are only a few steps away from almost anyone on Earth. [a]How can both be true at the same time? One famous model gives a beautiful answer.",
          ],
          draw(S) {
            const { P } = S;
            const n = 12,
              p = (i) => [
                1285 + Math.cos((i / n) * S.PI * 2 - 1.57) * 205,
                430 + Math.sin((i / n) * S.PI * 2 - 1.57) * 205,
              ];
            for (let i = 0; i < n; i++)
              S.link(S.sC(...p(i), 34, 6), S.sC(...p(i + 1), 34, 6), {
                w: 8,
                q: S.q(1, 0.5, 0.8 + i * 0.03),
                id: "r" + i,
              });
            [
              [0, 5],
              [3, 9],
            ].forEach(([a, b], i) =>
              S.link(S.sC(...p(a), 34, 6), S.sC(...p(b), 34, 6), {
                w: 12,
                col: P.orange,
                q: S.q("a", 0.7, 1 + i * 0.6),
                id: "s" + i,
              }),
            );
            for (let i = 0; i < n; i++)
              S.circ(...p(i), 34 * S.back(S.q(1, 0.4, 0.3 + i * 0.05)), [P.pink, P.sky, P.lilac][i % 3], P.ink, 6);
          },
        },
        {
          name: "Two extremes",
          bg: "pink",
          t: "Two *extremes*",
          dot: [800, 790, 0.5],
          chips: [["a", "lattice", "a regular pattern, where everybody is joined to the nearest others"]],
          say: [
            "Look at two extremes. [a]First, a neat ring. Everybody knows the two people on the left, and the two on the right. Neighbors share friends, so the clustering is high: one half. But to reach the other side, you must walk the long way around.",
            "[b]Second, a random graph. A few random links take you anywhere. But your friends do not know each other. We want the best of both.",
          ],
          draw(S) {
            const { P } = S,
              n = 14,
              p = (i) => [Math.cos((i / n) * S.PI * 2 - 1.57) * 128, Math.sin((i / n) * S.PI * 2 - 1.57) * 112],
              dots = (c) => {
                for (let i = 0; i < n; i++) S.circ(...p(i), 17, c, P.ink, 4);
              };
            S.side(
              [
                [
                  "a",
                  "a ring",
                  "many triangles, long ways",
                  P.white,
                  () => {
                    for (let i = 0; i < n; i++)
                      for (const d of [1, 2])
                        S.link(S.sC(...p(i), 17, 4), S.sC(...p(i + d), 17, 4), { w: 5, bend: d > 1 ? -0.62 : 0 });
                    dots(P.yellow);
                  },
                ],
                [
                  "b",
                  "random",
                  "short ways, no triangles",
                  P.white,
                  () => {
                    [
                      [0, 5],
                      [1, 9],
                      [2, 12],
                      [3, 7],
                      [4, 10],
                      [6, 13],
                      [8, 2],
                      [11, 5],
                      [0, 8],
                      [3, 11],
                      [1, 6],
                      [9, 13],
                      [7, 12],
                      [4, 0],
                      [10, 2],
                    ].forEach(([a, b]) => S.link(S.sC(...p(a), 17, 4), S.sC(...p(b), 17, 4), { w: 5 }));
                    dots(P.sky);
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 50 },
            );
          },
        },
        {
          name: "Rewire a few",
          bg: "paper",
          t: [
            [1, "Start with *order*"],
            ["b", "Then *move a few edges*"],
          ],
          dot: [1410, 700, 0.75],
          chips: [
            ["w1", "rewiring", "moving one end of an edge to a random node"],
            ["w2", "shortcut", "an edge that joins two far places"],
          ],
          say: [
            "Here is the recipe. [a]Start with the neat ring. [b]Then go through all the edges. With a small chance, {*p*|p}, [w1]pick up one end, and drop it on a random node.",
            "[c]Just a few edges move. Most of the triangles are still there. [w2]But now there are shortcuts through the middle.",
          ],
          draw(S) {
            const { P } = S,
              n = 18,
              p = (i) => [
                560 + Math.cos((i / n) * S.PI * 2 - 1.57) * 285,
                495 + Math.sin((i / n) * S.PI * 2 - 1.57) * 245,
              ];
            const mv = { "0-1": 7, "5-7": 14, "11-12": 3 },
              ks = Object.keys(mv);
            for (let i = 0; i < n; i++)
              for (const d of [1, 2]) {
                const k = i + "-" + ((i + d) % n),
                  j = ks.indexOf(k),
                  q = S.q("a", 0.4, 0.4 + i * 0.04);
                if (j < 0) {
                  S.link(S.sC(...p(i), 26, 5), S.sC(...p(i + d), 26, 5), { w: 6, q, id: k, bend: d > 1 ? -0.62 : 0 });
                  continue;
                }
                const u = S.q("b", 0.9, 2.4 + j * 1.2),
                  A = p(i + d),
                  B = p(mv[k]),
                  e = [S.lerp(A[0], B[0], u), S.lerp(A[1], B[1], u)];
                S.link(
                  S.sC(...p(i), 26, 5),
                  u > 0 && u < 1 ? { x: e[0], y: e[1], w: 4, h: 4, rad: 2 } : S.sC(...(u < 1 ? A : B), 26, 5),
                  {
                    w: S.lerp(6, 12, S.q("b", 0.4, 2 + j * 1.2)),
                    col: S.mix(P.ink, P.orange, S.q("b", 0.4, 2 + j * 1.2)),
                    q,
                    id: k,
                  },
                );
              }
            for (let i = 0; i < n; i++) S.circ(...p(i), 26 * S.back(S.q("a", 0.4, 0.2 + i * 0.03)), P.yellow, P.ink, 5);
            S.list(
              [
                ["c", "triangles: still there", P.blue, 1.4],
                ["c", "shortcuts: new", P.orange, 4.4],
              ],
              1190,
              340,
              { dy: 110, size: 42 },
            );
          },
        },
        {
          name: "The sweet spot",
          bg: "blue",
          t: "The *sweet spot*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["c", "small-world model", "high clustering and short ways at the same time. Also called Watts–Strogatz"],
          ],
          say: [
            "How many edges have to move? We tried it on a ring of four hundred nodes. [a]Move only one edge in a hundred. The clustering is still at ninety seven percent of its old value. [b]But the distance has fallen to thirty six percent!",
            "[c]So there is a wide region with many triangles and short ways, both at once. It takes a lot of disorder to destroy the triangles, but only a little to create shortcuts.",
          ],
          draw(S) {
            const { P } = S,
              pl = S.plane(190, 280, 830, 410, { q: S.q(1, 0.5, 0.4) }),
              X = [0.0003, 0.001, 0.003, 0.01, 0.03, 0.1, 0.3, 1],
              C = [1, 1, 0.99, 0.97, 0.91, 0.74, 0.37, 0.03],
              L = [0.93, 0.86, 0.53, 0.36, 0.24, 0.18, 0.15, 0.14],
              x = (v) => 0.04 + ((Math.log10(v) + 3.55) / 3.55) * 0.92,
              c = S.q("c", 0.6, 0.6);
            if (c > 0)
              S.fade(c * 0.5, () => {
                const a = pl(x(0.004), 1.02),
                  b = pl(x(0.08), 0);
                S.rr(a[0], a[1], b[0] - a[0], b[1] - a[1], 14);
                S.fill(P.yellow);
              });
            const dr = (V, col, q) => {
              S.poly(
                V.map((v, i) => pl(x(X[i]), v * 0.93)),
                { col, w: 12, q },
              );
              V.forEach((v, i) => S.circ(...pl(x(X[i]), v * 0.93), 13 * S.back(S.cl(q * 8 - i)), col, P.ink, 4));
            };
            dr(C, P.ml, S.q("a", 1.2, 0.4));
            dr(L, P.orange, S.q("b", 1.2, 0.4));
            S.pill("clustering", 1200, 300, { size: 42, fill: P.ml, q: S.q("a", 0.4, 1) });
            S.pill("distance", 1200, 395, { size: 42, q: S.q("b", 0.4, 1) });
            S.pill("both good", pl(x(0.018), 0)[0], 630, { size: 38, fill: P.ink, q: S.q("c", 0.5, 1.4) });
            S.lab("share of moved edges", 600, 755, { size: 34, col: P.mg, q: S.q(1, 0.4, 0.8) });
            [
              [0.001, "0.1%"],
              [0.01, "1%"],
              [0.1, "10%"],
              [1, "100%"],
            ].forEach(([v, t]) => S.lab(t, pl(x(v), 0)[0], 715, { size: 26, col: P.mg, q: S.q(1, 0.4, 0.8) }));
          },
        },
        {
          name: "Real networks",
          bg: "pink",
          t: "Real networks *are like this*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Real networks sit in this region. [a]Take film actors, linked if they played in the same film. The distance is three point seven steps, and a random graph would have three. Almost the same. [b]But the clustering is zero point seven nine. A random graph would have less than one in a thousand. It is the same story for a power grid, and for the brain of a tiny worm.",
            "[c]One thing is still missing: the stars. In this model, nobody has a hundred times more friends than the others.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["distance", "a", 3.65, 2.99, "3.65", "2.99", 4],
              ["clustering", "b", 0.79, 0.00027, "0.79", "0.00027", 0.9],
            ].forEach(([t, c, a, b, la, lb, m], i) => {
              const x = 330 + i * 470;
              S.poly(
                [
                  [x - 160, 650],
                  [x + 160, 650],
                ],
                { w: 6, q: S.q(c, 0.4, 0.1) },
              );
              S.bar(x - 75, 650, 110, 310, (a / m) * S.q(c, 0.7, c === "a" ? 4 : 0.8), {
                fill: P.orange,
                val: la,
                label: "actors",
              });
              S.bar(x + 75, 650, 110, 310, Math.max(0.012, b / m) * S.q(c, 0.7, c === "a" ? 6.6 : 4), {
                fill: P.sky,
                val: lb,
                label: "random",
              });
              S.lab(t, x, 750, { size: 42, q: S.q(c, 0.4, 0.2) });
            });
            S.pill("no stars yet", 1240, 320, { size: 42, fill: P.ink, q: S.q("c", 0.5, 1) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A ring has many triangles, but long ways. A random graph is the opposite",
            "Move just a few edges, and you get both: the small world",
            "It explains the clustering, but not the stars",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A ring has many triangles, but long ways. A random graph is the opposite. [b]Move just a few edges, and you get the best of both: a small world. [c]This explains the clustering, but not the stars.",
          ],
        },
      ],
    };
  })(),
);
