LESSON(
  (() => {
    // a tree in the round world (the Poincare disk): every node has three links, and every link has the same true length L
    const L = 1.3,
      mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
      conj = (a) => [a[0], -a[1]],
      add = (a, b) => [a[0] + b[0], a[1] + b[1]],
      div = (a, b) => {
        const n = b[0] * b[0] + b[1] * b[1],
          c = mul(a, conj(b));
        return [c[0] / n, c[1] / n];
      };
    // a move of the disk: z -> turn * (z + c) / (1 + conj(c) z)
    const TR = (() => {
      const N = [],
        E = [],
        go = (f, l, p, path) => {
          const o = f([0, 0]),
            i = N.push({ l, x: o[0], y: o[1] }) - 1;
          if (p != null) E.push({ a: p, b: i, path });
          if (l < 5)
            (l
              ? [-1, 1].map((k) => (k * Math.PI) / 3)
              : [0, 1, 2].map((k) => (k * Math.PI * 2) / 3 + Math.PI / 2)
            ).forEach((t) => {
              const u = [Math.cos(t), Math.sin(t)],
                r = Math.tanh(L / 2);
              go(
                (z) => f(mul(u, div(add(z, [r, 0]), add([1, 0], [z[0] * r, z[1] * r])))),
                l + 1,
                i,
                [...Array(9).keys()].map((k) => f(mul(u, [Math.tanh((L * k) / 16), 0]))),
              );
            });
        };
      go((z) => z, 0, null);
      return { N, E };
    })();
    const disk = (S, cx, cy, R, q, o = {}) => {
      const { P } = S,
        F = [P.orange, P.yellow, P.pink, P.lilac, P.sky, P.cream];
      S.circ(cx, cy, R * S.back(S.q(o.at || 1, 0.6, 0.3)), o.bg || P.white, P.ink, 7);
      TR.E.forEach((e) => {
        const l = TR.N[e.b].l,
          k = q(l);
        if (k > 0)
          S.poly(
            e.path.map((p) => [cx + p[0] * R, cy + p[1] * R]),
            { w: Math.max(2.5, 7 - l * 1.1), q: k },
          );
      });
      TR.N.forEach((n) => {
        const k = q(n.l);
        if (k > 0)
          S.circ(
            cx + n.x * R,
            cy + n.y * R,
            Math.max(4, R * 0.075 * (1 - (n.x * n.x + n.y * n.y)) + 4) * S.back(k),
            F[n.l],
            P.ink,
            n.l > 3 ? 2.5 : 4,
          );
      });
    };
    return {
      id: "19.2",
      tex: { d: "\\t1{d}\\;\\t2{=}\\;\\t3{\\ln}\\,\\t4{\\frac{1+r}{1-r}}" },
      symbols: [
        {
          tex: "r",
          col: "#2456F5",
          say: "r",
          mean: "how far a point is from the middle in the picture: 0 is the middle, 1 is the edge",
        },
        { tex: "d", col: "#E0480E", say: "d", mean: "the true distance from the middle, inside the curved space" },
        {
          tex: "\\ln",
          col: "#7A45E6",
          say: "the logarithm",
          mean: "how many times you must multiply by 2.72 to reach a number",
        },
      ],
      scenes: [
        {
          name: "More room at the edge",
          bg: "lilac",
          open: { n: "19.2", t: "A space|*made for trees*", sub: "Hyperbolic graph embeddings", size: 128 },
          dot: [890, 745, 0.68],
          say: [
            "Draw your family tree on paper. You, two parents, four grandparents, eight great grandparents. [a]After ten steps back, there are one thousand twenty four people in one row. No paper is wide enough! What we need is a different kind of space.",
          ],
          draw(S) {
            const { P } = S;
            const X = 1260;
            for (let l = 0; l < 6; l++) {
              const n = 1 << l,
                y = 650 - l * 82,
                w = 430;
              for (let i = 0; i < n; i++) {
                const x = X - w / 2 + ((i + 0.5) * w) / n,
                  q = S.q(1, 0.35, 1 + l * 0.8);
                if (l) {
                  const px = X - w / 2 + ((Math.floor(i / 2) + 0.5) * w) / (n / 2);
                  if (q > 0)
                    S.poly(
                      [
                        [px, y + 82],
                        [S.lerp(px, x, q), S.lerp(y + 82, y, q)],
                      ],
                      { w: Math.max(2.5, 7 - l) },
                    );
                }
              }
            }
            for (let l = 0; l < 6; l++) {
              const n = 1 << l,
                y = 650 - l * 82,
                w = 430;
              for (let i = 0; i < n; i++) {
                const x = X - w / 2 + ((i + 0.5) * w) / n;
                S.circ(
                  x,
                  y,
                  [34, 28, 22, 17, 10, 5.5][l] * S.back(S.q(1, 0.35, 1.2 + l * 0.8)),
                  [P.orange, P.yellow, P.pink, P.sky, P.cream, P.cream][l],
                  P.ink,
                  l > 3 ? 3 : 5,
                );
              }
            }
          },
        },
        {
          name: "Trees need room",
          bg: "yellow",
          t: "Trees need *too much room*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "Euclidean space", "the normal, flat space we know from school"],
            ["w2", "tree-like graph", "a graph that branches, with almost no circles"],
          ],
          say: [
            "So far, our embeddings lived in [w1]normal, flat space. How much room is there at distance ten from the middle? [a]A circle with radius ten is about sixty three units long. [b]But a tree has one thousand twenty four nodes at step ten. If each needs one unit, they do not fit.",
            "[c]So in flat space, different branches get squeezed together, and the embedding gives wrong distances. [w2]And many graphs look like trees: companies, families, animals, and the way a disease spreads.",
          ],
          draw(S) {
            const { P } = S;
            S.circ(330, 450, 150 * S.back(S.q("a", 0.5, 0.4)), "#EAF3FF", P.blue, 8);
            S.poly(
              [
                [330, 450],
                [480, 450],
              ],
              { w: 7, q: S.q("a", 0.4, 1) },
            );
            S.lab("10", 405, 420, { size: 38, q: S.q("a", 0.4, 1.2) });
            S.pill("63 units of room", 330, 665, { size: 42, fill: P.blue, q: S.q("a", 0.5, 3) });
            for (let i = 0; i < 64; i++) {
              const x = 640 + (i % 16) * 36,
                y = 340 + Math.floor(i / 16) * 46;
              S.circ(x, y, 13 * S.back(S.q("b", 0.3, 0.6 + i * 0.025)), P.yellow, P.ink, 3);
            }
            S.lab("… and many more", 910, 560, { size: 34, col: P.mg, q: S.q("b", 0.4, 2.6) });
            S.pill("1,024 nodes", 910, 665, { size: 42, fill: P.mp, q: S.q("b", 0.5, 2.2) });
          },
        },
        {
          name: "The round world",
          bg: "blue",
          t: "A space that *grows faster*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "hyperbolic space", "a curved space with more and more room toward the edge"],
            ["w2", "Poincaré disk", "a way to draw hyperbolic space as a disk"],
            ["w3", "geodesic", "the shortest way between two points in a curved space"],
          ],
          say: [
            "Now the new space. [w1]It is called hyperbolic space, and it has much more room near the edge. We can draw it as a disk, [w2]called the Poincaré disk.",
            "[a]Put the root in the middle, then the children, and their children. Things near the edge look tiny. But that is only the picture. In the true space, all these links have exactly the same length!",
            "[b]It is like a world map: Greenland looks huge on it, but it is not. Here it is the other way round. The edge looks small, but the space there is endless. So the shortest way between two points bends toward the middle. [w3]It is called a geodesic.",
          ],
          draw(S) {
            const { P } = S;
            disk(S, 430, 510, 272, (l) => S.q("a", 0.6, 0.5 + l * 1.1));
            S.pill("every link: same length", 1010, 340, { size: 42, q: S.q("a", 0.5, 9) });
            S.pill("the edge is infinitely far", 1010, 450, { size: 42, fill: P.ink, q: S.q("b", 0.5, 6) });
          },
        },
        {
          name: "Measure it",
          bg: "lilac",
          t: "How far is *the edge?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "We can calculate it. [a]r is the distance from the middle in the picture. Zero is the middle, and one is the edge. [b]d is the true distance.",
            "[c]Halfway to the edge, r is one half, and the true distance is one point one. At zero point nine, it is two point nine four. At zero point nine nine, it is five point two nine. [d]The closer to the edge, the faster it grows. You never arrive.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("d", {
              x: S.lerp(780, 560, u),
              y: S.lerp(430, 335, u),
              z: S.lerp(145, 96, u),
              b: 1450,
              ly: 640,
              cols: { 1: P.mo, 3: P.ml, 4: P.mb },
              st: [
                ["a", [4], "the picture", P.blue],
                ["b", [1], "the truth", P.orange],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              const x0 = 190,
                w = 1010,
                y = 590;
              S.poly(
                [
                  [x0, y],
                  [x0 + w, y],
                ],
                { w: 9, q: S.q("c", 0.5, 0.3) },
              );
              S.circ(x0, y, 18 * S.q("c", 0.4, 0.3), P.orange, P.ink, 5);
              S.poly(
                [
                  [x0 + w, y - 42],
                  [x0 + w, y + 42],
                ],
                { w: 9, q: S.q("c", 0.4, 0.6) },
              );
              S.lab("middle", x0 + 10, y + 68, { size: 34, col: P.mg, q: S.q("c", 0.4, 0.5) });
              S.lab("edge", x0 + w + 70, y, { size: 34, col: P.mg, q: S.q("c", 0.4, 0.7) });
              [
                [0.5, "1.10", 3.6, 0],
                [0.9, "2.94", 7.6, -48],
                [0.99, "5.29", 11.8, 46],
              ].forEach(([r, t, d, dx], i) => {
                const q = S.q("c", 0.4, d);
                S.circ(x0 + w * r, y, 16 * S.back(q), [P.yellow, P.pink, P.blue][i], P.ink, 5);
                S.pill(t, x0 + w * r + dx, y - 84, { size: 40, fill: [P.mo, P.mp, P.blue][i], q });
                S.lab("r = " + r, x0 + w * r + dx, y + 68, { size: 32, q });
              });
            }
          },
        },
        {
          name: "Neural networks there",
          bg: "paper",
          t: [
            [1, "Step 1: *flatten*"],
            ["b", "Step 2: *do the math*"],
            ["c", "Step 3: *curve it back*"],
          ],
          dot: [1410, 700, 0.75],
          chips: [
            ["a", "log map", "moves points from the curved space to the flat sheet"],
            ["w1", "tangent space", "a flat sheet that touches the curved space at one point"],
            ["c", "exp map", "moves points from the flat sheet back"],
            ["w2", "hyperboloid", "the same curved space, stored as a bowl"],
          ],
          say: [
            "How do we run a neural network in there? You cannot simply add or average in a curved space. But there is a trick. On a small spot, a curved world looks flat, like the ground under your feet.",
            "[a]Step one: the log map moves the points onto [w1]a flat sheet that touches the curved space. [b]Step two: on the flat sheet, do the normal things: weights, average, activation. [c]Step three: the exp map moves the result back into the curved space.",
            "That is a hyperbolic graph neural network, one layer. Inside the computer, [w2]the same space is often stored in another form, the hyperboloid. It looks like a bowl, and the numbers behave better there.",
          ],
          draw(S) {
            const { P } = S,
              bow = [];
            for (let x = 200; x <= 1000; x += 20)
              bow.push([x, 700 - (Math.sqrt(1 + ((x - 600) / 170) ** 2) - 1) * 120]);
            S.poly(bow, { w: 11, col: P.ml, q: S.q(1, 0.8, 0.6) });
            const yb = (x) => 700 - (Math.sqrt(1 + ((x - 600) / 170) ** 2) - 1) * 120,
              f = S.q("a", 0.9, 0.8),
              g = S.q("b", 0.9, 3),
              h = S.q("c", 0.9, 1);
            S.poly(
              [
                [270, 700 + 0 - 0],
                [930, 700],
              ],
              { w: 9, col: P.blue, q: S.q("a", 0.5, 0.4) },
            );
            const pts = [380, 600, 800];
            pts.forEach((x, i) => {
              const fx = 600 + (x - 600) * (1 + 0.0 * i),
                y0 = yb(x),
                x1 = S.lerp(x, fx, f),
                y1 = S.lerp(y0, 700, f);
              const X = S.lerp(x1, 770, g),
                Y = y1;
              if ((g < 1 || i === 1) && h <= 0)
                S.circ(
                  X,
                  Y,
                  30 * S.back(S.q(1, 0.4, 1.2 + i * 0.2)),
                  S.mix([P.orange, P.yellow, P.pink][i], P.orange, g),
                  P.ink,
                  6,
                );
            });
            if (h > 0) {
              S.poly(
                [
                  [770, 700],
                  [770, S.lerp(700, yb(770), h)],
                ],
                { w: 6, col: P.mg },
              );
              S.circ(770, S.lerp(700, yb(770), h), 30, P.orange, P.ink, 6);
            }
            S.pill("flat sheet", 270, 755, { size: 36, fill: P.blue, q: S.q("a", 0.4, 1) });
            S.pill("curved space", 290, 425, { size: 36, fill: P.ml, q: S.q(1, 0.4, 1.4) });
            S.pill("log", 500, 300, { size: 46, q: S.q("a", 0.4, 1.4) });
            S.pill("weights, average", 780, 300, { size: 46, fill: P.ink, q: S.q("b", 0.4, 1.2) });
            S.pill("exp", 1070, 300, { size: 46, q: S.q("c", 0.4, 0.8) });
          },
        },
        {
          name: "How curved?",
          bg: "pink",
          t: "How *curved* should it be?",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "curvature", "how strongly a space is curved"],
            ["w2", "hyperbolicity δ", "how far a graph is from a tree. Zero means: it is a tree"],
          ],
          say: [
            "How curved should the space be? [a]If it is almost flat, there is not enough room for the tree. [b]If it is curved too much, the training becomes unstable. [c]Somewhere in between is best. [w1]So we let the network learn the curvature by itself, one value for each layer.",
            "And if your graph is not like a tree? A grid fits well into flat space, and graphs with many large circles fit onto a ball. You can measure how close a graph is to a tree. [w2]The number is called delta, and zero means: it is a tree.",
          ],
          draw(S) {
            const { P } = S,
              arc = (k, H, c) => {
                const p = [];
                for (let i = -20; i <= 20; i++) {
                  const x = i * 7;
                  p.push([x, 75 - (H * (Math.sqrt(1 + (x * k) ** 2) - 1)) / (Math.sqrt(1 + (140 * k) ** 2) - 1)]);
                }
                S.poly(p, { w: 12, col: c });
              };
            S.side(
              [
                ["a", "almost flat", "no room", P.white, () => arc(0.004, 18, P.blue)],
                [
                  "c",
                  "just right",
                  "the network learns it",
                  P.white,
                  () => {
                    arc(0.02, 95, P.orange);
                    S.ico("check", 0, -35, 34);
                  },
                ],
                ["b", "too curved", "not stable", P.white, () => arc(0.09, 165, P.mp)],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A tree grows too fast for flat space",
            "Hyperbolic space has endless room near the edge",
            "Go to a flat sheet, do the math there, and come back",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A tree grows too fast for flat space. [b]Hyperbolic space has endless room near the edge. [c]To compute there, go to a flat sheet, do the math, and come back.",
          ],
        },
      ],
    };
  })(),
);
