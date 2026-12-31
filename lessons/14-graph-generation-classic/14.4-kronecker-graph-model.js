LESSON(
  (() => {
    const K = [
        [1, 1, 0],
        [1, 1, 1],
        [0, 1, 1],
      ],
      kr = (A, B) => A.flatMap((r) => B.map((s) => r.flatMap((a) => s.map((b) => a * b)))),
      K2 = kr(K, K),
      K3 = kr(K2, K),
      T = [
        [0.5, 0.2],
        [0.1, 0.3],
      ],
      T2 = kr(T, T);
    return {
      id: "14.4",
      tex: { k: "\\t1{\\Theta_2}\\;\\t2{=}\\;\\t3{\\Theta_1}\\;\\t2{\\otimes}\\;\\t3{\\Theta_1}" },
      symbols: [
        { tex: "\\Theta_1", col: "#2456F5", say: "theta one", mean: "the small start table" },
        {
          tex: "\\otimes",
          col: "#7A45E6",
          say: "the Kronecker product",
          mean: "put a full copy of the second table into every cell of the first, multiplied by that cell",
        },
        { tex: "\\Theta_2", col: "#E0480E", say: "theta two", mean: "the bigger table that comes out" },
      ],
      scenes: [
        {
          name: "The part looks like the whole",
          bg: "blue",
          open: { n: "14.4", t: "The part looks|*like the whole*", sub: "Kronecker graphs", size: 108 },
          dot: [890, 745, 0.68],
          chips: [["a", "self-similar", "the part looks like the whole"]],
          say: [
            "Look at a fern. Each leaf looks like a small copy of the whole plant. [a]Many networks are like that too. A department looks like a small company, and a company like a small economy. [b]We can use this to grow huge networks from a tiny pattern.",
          ],
          draw(S) {
            const { P } = S,
              g = (x, y, r, d, q) => {
                if (q <= 0) return;
                const p = [
                  [0, -1],
                  [-0.9, 0.62],
                  [0.9, 0.62],
                ].map(([a, b]) => [x + a * r, y + b * r]);
                [
                  [0, 1],
                  [1, 2],
                  [0, 2],
                ].forEach(([a, b]) => S.poly([p[a], p[b]], { w: d ? 6 : 8, col: P.cream, q }));
                if (d) p.forEach((c, i) => g(...c, r * 0.42, d - 1, S.cl(q * 2 - 0.6)));
                else p.forEach((c, i) => S.circ(...c, r * 0.3 * S.back(q), [P.yellow, P.pink, P.orange][i], P.ink, 4));
              };
            g(1280, 440, 190, 1, S.q("a", 1.2, 0.6));
          },
        },
        {
          name: "Growing a table",
          bg: "paper",
          t: [
            [1, "Start with *a tiny table*"],
            ["a", "Put a *copy in every cell*"],
            ["b", "And *again*"],
          ],
          dot: [1410, 700, 0.75],
          chips: [["c", "Kronecker product", "put a copy of one table into every cell of another"]],
          say: [
            "Start with a tiny graph, as a table: three nodes. A filled cell means an edge.",
            "[a]Now replace every filled cell by a copy of the whole table, and every empty cell by an empty block. Three nodes become nine. [b]Do it again, and nine become eighty one. Look: the same pattern, at every size.",
            "[c]This operation is called the Kronecker product. A few numbers in the first table decide everything.",
          ],
          draw(S) {
            const { P } = S,
              D = (M, q, s0) => {
                if (q <= 0) return;
                const n = M.length,
                  s = 500 / n;
                S.fade(S.cl(q * 2), () => {
                  for (let i = 0; i < n; i++)
                    for (let j = 0; j < n; j++) {
                      const x = 340 + j * s,
                        y = 250 + i * s,
                        g = n > 30 ? 0.6 : n > 5 ? 2 : 5;
                      S.rr(x + g, y + g, s - g * 2, s - g * 2, Math.min(16, s * 0.18));
                      S.fill(M[i][j] ? P.orange : "#EFE8DA", n < 5 && P.ink, n < 5 ? 6 : 0);
                    }
                });
              };
            const a = S.q("a", 1, 2),
              b = S.q("b", 1, 1);
            if (a < 1) D(K, (1 - a) * S.q(1, 0.5, 0.5));
            if (b < 1) D(K2, Math.min(a, 1 - b));
            D(K3, b);
            S.flip(
              [
                [1, "3 nodes"],
                [["a", 2.4], "9 nodes"],
                [["b", 1.4], "81 nodes"],
              ],
              (t) => S.pill(t, 1130, 330, { size: 54, fill: P.ink, q: S.q(1, 0.5, 1) }),
            );
            S.pill("Kronecker product", 1150, 450, { size: 44, q: S.q("c", 0.5, 0.6) });
          },
        },
        {
          name: "Add some chance",
          bg: "yellow",
          t: "Now *add some chance*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["d", "stochastic Kronecker graph", "a Kronecker table of chances, with one coin flip per cell"]],
          say: [
            "A copy in every cell is too perfect. Real networks are messy. So we put chances into the table, instead of zeros and ones.",
            "[a]Start with this small table of two by two. [b]Take the product with itself. The first cell is zero point five times the whole table: zero point two five, zero point one, zero point zero five, and zero point one five. [c]And so on, for the other three cells.",
            "[d]Now each number is the chance of an edge. Flip one coin for each cell, and you have your graph.",
          ],
          draw(S) {
            const { P } = S;
            S.mat(
              T.map((r) => r.map(String)),
              290,
              440,
              110,
              100,
              {
                at: "a",
                size: 42,
                hot: (i, j) =>
                  i === 0 && j === 0
                    ? S.win(["b", 1.6], "c")
                    : S.win(["c", (i * 2 + j - 1) * 0.9], ["c", (i * 2 + j) * 0.9]),
              },
            );
            S.lab("×", 470, 440, { size: 70, q: S.q("b", 0.4, 0.3) });
            S.lab("itself", 470, 510, { size: 32, col: P.mg, q: S.q("b", 0.4, 0.5) });
            S.lab("=", 590, 440, { size: 70, q: S.q("b", 0.4, 0.6) });
            S.mat(
              T2.map((r) => r.map((v) => v.toFixed(2))),
              900,
              440,
              118,
              104,
              {
                at: "b",
                size: 36,
                q: (i, j) => {
                  const b = (i > 1 ? 2 : 0) + (j > 1 ? 1 : 0);
                  return b === 0 ? S.q("b", 0.4, 3 + (i * 2 + j) * 1.1) : S.q("c", 0.4, 0.3 + (b - 1) * 0.9);
                },
                hot: (i, j) =>
                  i < 2 && j < 2
                    ? S.win(["b", 2], "c")
                    : S.win(
                        ["c", ((i > 1 ? 2 : 0) + (j > 1 ? 1 : 0) - 1) * 0.9],
                        ["c", ((i > 1 ? 2 : 0) + (j > 1 ? 1 : 0)) * 0.9],
                      ),
              },
            );
            S.pill("each number: the chance of an edge", 800, 745, { size: 40, q: S.q("d", 0.5, 0.6) });
          },
        },
        {
          name: "In symbols",
          bg: "blue",
          t: "The product, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["a", "initiator matrix Θ₁", "the small table that everything grows from"]],
          say: [
            "In symbols: [a]theta one is the small start table. [b]The circle with the cross is the Kronecker product: one full copy for every cell. [c]Theta two is the result, and you can multiply again, as often as you like. Two nodes become four, eight, sixteen. After thirty steps, it is more than a billion.",
          ],
          draw(S) {
            const { P } = S;
            S.read("k", {
              x: 750,
              y: 440,
              z: 180,
              ly: 655,
              cols: { 1: P.mo, 2: P.ml, 3: P.mb },
              st: [
                ["a", [3], "the small start table", P.blue],
                ["b", [2], "a copy for every cell", P.ml],
                ["c", [1], "the bigger table", P.orange],
              ],
            });
          },
        },
        {
          name: "A faster way",
          bg: "pink",
          t: "A faster way: *drop the edges*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "edge dropping", "place edges one at a time, by choosing quarters"]],
          say: [
            "But flipping a coin for every cell takes too long for huge graphs. There is a trick: [w1]drop the edges one by one.",
            "[a]Take the big table, and split it into four quarters. Choose one of them at random, using the numbers of the small table. [b]Split that quarter again, and choose again. [c]Go on, until one single cell is left. That is your edge. If the cell is already taken, simply try again. Then drop the next one.",
          ],
          draw(S) {
            const { P } = S,
              X = 330,
              Y = 250,
              L = 512;
            S.rr(X, Y, L, L, 10);
            S.fill("#F6F2FF", P.ink, 6);
            const st = [
              ["a", 4.4, 0, 0],
              ["b", 0.6, 1, 1],
              ["b", 2.4, 0, 1],
              ["c", 0.6, 0, 0],
            ];
            let x = X,
              y = Y,
              l = L;
            st.forEach(([c, d, r, k], i) => {
              const q = S.q(c, 0.4, d - 0.4),
                h = S.q(c, 0.5, d + 0.5);
              if (q <= 0) return;
              S.poly(
                [
                  [x + l / 2, y],
                  [x + l / 2, y + l],
                ],
                { w: Math.max(3, 6 - i), q },
              );
              S.poly(
                [
                  [x, y + l / 2],
                  [x + l, y + l / 2],
                ],
                { w: Math.max(3, 6 - i), q },
              );
              x += (k * l) / 2;
              y += (r * l) / 2;
              l /= 2;
              if (h > 0)
                S.fade(h * (i === 3 ? 1 : 0.35), () => {
                  S.rr(x + 3, y + 3, l - 6, l - 6, 6);
                  S.fill(i === 3 ? P.orange : P.yellow);
                });
            });
            let z = 77;
            const rn = () => ((z = (z * 16807) % 2147483647), (z - 1) / 2147483646),
              W = [0.4545, 0.1818, 0.0909, 0.2727];
            for (let e = 0; e < 70; e++) {
              let a = 0,
                b = 0;
              for (let s = 16; s > 0; s /= 2) {
                const u = rn();
                let q = 0,
                  t = W[0];
                while (u > t && q < 3) t += W[++q];
                a += (q >> 1) * s;
                b += (q & 1) * s;
              }
              const q = S.q("c", 0.3, 2.6 + e * 0.045);
              if (q > 0) {
                S.rr(X + b * 16 + 2, Y + a * 16 + 2, 12 * S.out(q), 12 * S.out(q), 3);
                S.fill(P.orange);
              }
            }
            S.mat(
              [
                ["45%", "18%"],
                ["9%", "27%"],
              ],
              1130,
              400,
              130,
              110,
              { at: "a", d: 2, size: 40 },
            );
            S.lab("how often each quarter wins", 1130, 540, { size: 30, col: P.mg, q: S.q("a", 0.4, 2.6) });
          },
        },
        {
          name: "Does it look real?",
          bg: "lilac",
          t: "Does it *look real?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Yes, surprisingly well. [a]You can fit the four numbers of the small table to a real network. Then the grown graph has uneven degrees, with a few stars and many small nodes, and short distances, much like the real one.",
            "[b]Look at a typical result. The first number is almost one, and the last one is small. That means: a dense core, and a loose edge around it. Many real networks are built that way.",
          ],
          draw(S) {
            const { P } = S;
            S.mat(
              [
                ["0.99", "0.54"],
                ["0.49", "0.13"],
              ],
              340,
              450,
              170,
              140,
              {
                at: "b",
                size: 50,
                hot: (i, j) => (i === j ? S.win(["b", i ? 3.4 : 1.6], null) : 0),
                hcol: (i, j) => (i ? P.sky : P.orange),
              },
            );
            S.lab("fitted to a real network", 340, 640, { size: 32, col: P.mg, q: S.q("b", 0.4, 0.6) });
            for (let i = 0; i < 46; i++) {
              const a = i * 2.4,
                r = 18 + Math.sqrt(i) * 31,
                q = S.q("a", 0.35, 0.6 + i * 0.05),
                c = i < 12;
              if (i > 0) {
                const j = Math.floor(i * 0.35),
                  b = j * 2.4,
                  s = 18 + Math.sqrt(j) * 31;
                S.poly(
                  [
                    [930 + Math.cos(a) * r, 480 + Math.sin(a) * r],
                    [930 + Math.cos(b) * s, 480 + Math.sin(b) * s],
                  ],
                  { w: 4, col: P.mg, q },
                );
              }
            }
            for (let i = 0; i < 12; i++)
              for (let j = 0; j < i; j += 2)
                S.poly(
                  [
                    [
                      930 + Math.cos(i * 2.4) * (18 + Math.sqrt(i) * 31),
                      480 + Math.sin(i * 2.4) * (18 + Math.sqrt(i) * 31),
                    ],
                    [
                      930 + Math.cos(j * 2.4) * (18 + Math.sqrt(j) * 31),
                      480 + Math.sin(j * 2.4) * (18 + Math.sqrt(j) * 31),
                    ],
                  ],
                  { w: 4, col: P.orange, q: S.q("a", 0.4, 1 + i * 0.06) },
                );
            for (let i = 0; i < 46; i++) {
              const a = i * 2.4,
                r = 18 + Math.sqrt(i) * 31;
              S.circ(
                930 + Math.cos(a) * r,
                480 + Math.sin(a) * r,
                (i < 12 ? 18 : 12) * S.back(S.q("a", 0.35, 0.6 + i * 0.05)),
                i < 12 ? P.orange : P.sky,
                P.ink,
                4,
              );
            }
            S.pill("dense core", 1255, 330, { size: 36, q: S.q("b", 0.4, 4) });
            S.pill("loose edge", 1255, 410, { size: 36, fill: P.sky, q: S.q("b", 0.4, 5.4) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "In many networks, the part looks like the whole",
            "Kronecker: put a copy of a tiny table in every cell, again and again",
            "Four numbers can grow a huge network that looks real",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]In many networks, the part looks like the whole. [b]The Kronecker product puts a copy of a tiny table into every cell, again and again. [c]Just four numbers can grow a huge network that looks real.",
          ],
        },
      ],
    };
  })(),
);
