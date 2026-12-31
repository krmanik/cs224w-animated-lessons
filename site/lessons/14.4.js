(window.BUILD=window.BUILD||{})["14.4"]={"say":["Look at a fern. Each leaf looks like a small copy of the whole plant. Many networks are like that too. A department looks like a small company, and a company like a small economy. We can use this to grow huge networks from a tiny pattern.","Start with a tiny graph, as a table: three nodes. A filled cell means an edge.","Now replace every filled cell by a copy of the whole table, and every empty cell by an empty block. Three nodes become nine. Do it again, and nine become eighty one. Look: the same pattern, at every size.","This operation is called the Kronecker product. A few numbers in the first table decide everything.","A copy in every cell is too perfect. Real networks are messy. So we put chances into the table, instead of zeros and ones.","Start with this small table of two by two. Take the product with itself. The first cell is zero point five times the whole table: zero point two five, zero point one, zero point zero five, and zero point one five. And so on, for the other three cells.","Now each number is the chance of an edge. Flip one coin for each cell, and you have your graph.","In symbols: theta one is the small start table. The circle with the cross is the Kronecker product: one full copy for every cell. Theta two is the result, and you can multiply again, as often as you like. Two nodes become four, eight, sixteen. After thirty steps, it is more than a billion.","But flipping a coin for every cell takes too long for huge graphs. There is a trick: drop the edges one by one.","Take the big table, and split it into four quarters. Choose one of them at random, using the numbers of the small table. Split that quarter again, and choose again. Go on, until one single cell is left. That is your edge. If the cell is already taken, simply try again. Then drop the next one.","Yes, surprisingly well. You can fit the four numbers of the small table to a real network. Then the grown graph has uneven degrees, with a few stars and many small nodes, and short distances, much like the real one.","Look at a typical result. The first number is almost one, and the last one is small. That means: a dense core, and a loose edge around it. Many real networks are built that way.","Three things to remember. In many networks, the part looks like the whole. The Kronecker product puts a copy of a tiny table into every cell, again and again. Just four numbers can grow a huge network that looks real."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.2941],["b",0,0.7563]],"g1":0},{"g0":1,"cues":[["a",2,0],["b",2,0.6127],["c",3,0]],"g1":3},{"g0":4,"cues":[["a",5,0],["b",5,0.1713],["c",5,0.8526],["d",6,0]],"g1":6},{"g0":7,"cues":[["a",7,0.0414],["b",7,0.1655],["c",7,0.4483]],"g1":7},{"g0":8,"cues":[["w1",8,0.7658],["a",9,0],["b",9,0.413],["c",9,0.5631]],"g1":9},{"g0":10,"cues":[["a",10,0.1116],["b",11,0]],"g1":11},{"g0":12,"cues":[["a",12,0.1198],["b",12,0.3456],["c",12,0.7327]],"g1":12}],"glyphs":["M56 340Q56 423 86 494T164 610T270 680T388 705Q521 705 621 601T722 341Q722 260 693 191T617 75T510 4T388 -22T267 3T160 74T85 189T56 340ZM610 339Q610 428 590 495T535 598T463 651T384 668Q332 668 289 638T221 566Q168 485 168 339Q168 274 176 235Q189 158 228 105T324 28Q356 16 388 16Q415 16 442 24T501 54T555 111T594 205T610 339ZM223 263V422H263V388H514V422H554V263H514V297H263V263H223Z","M109 429Q82 429 66 447T50 491Q50 562 103 614T235 666Q326 666 387 610T449 465Q449 422 429 383T381 315T301 241Q265 210 201 149L142 93L218 92Q375 92 385 97Q392 99 409 186V189H449V186Q448 183 436 95T421 3V0H50V19V31Q50 38 56 46T86 81Q115 113 136 137Q145 147 170 174T204 211T233 244T261 278T284 308T305 340T320 369T333 401T340 431T343 464Q343 527 309 573T212 619Q179 619 154 602T119 569T109 550Q109 549 114 549Q132 549 151 535T170 489Q170 464 154 447T109 429Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M56 250Q56 394 156 488T384 583Q530 583 626 485T722 250Q722 110 625 14T390 -83Q249 -83 153 14T56 250ZM582 471Q531 510 496 523Q446 542 381 542Q324 542 272 519T196 471L389 278L485 375L582 471ZM167 442Q95 362 95 250Q95 137 167 58L359 250L167 442ZM610 58Q682 138 682 250Q682 363 610 442L418 250L610 58ZM196 29Q209 16 230 2T295 -27T388 -42Q409 -42 429 -40T465 -33T496 -23T522 -11T544 1T561 13T574 22T582 29L388 222L196 29Z"],"math":{"k":{"w":7.312,"h":0.705,"d":0.15,"p":[[0,1,1,0,0,1,0,0,722],[1,0.707,0.707,811,-150,1,0,0,449],[2,1,1,1770,0,2,0,0,722],[0,1,1,3104,0,3,0,0,722],[3,0.707,0.707,3915,-150,3,0,0,427],[4,1,1,4819,0,2,0,0,722],[0,1,1,6097,0,3,0,0,722],[3,0.707,0.707,6908,-150,3,0,0,427]],"b":{"1":[56,-150,1128,705],"2":[1826,-83,5541,583],"3":[3160,-150,7210,705],"all":[56,-150,7210,705]}},"$0":{"w":1.215,"h":0.705,"d":0.15,"p":[[0,1,1,0,0,0,0,0,722],[3,0.707,0.707,811,-150,0,0,0,427]],"b":{"0":[56,-150,1113,705],"all":[56,-150,1113,705]}},"$1":{"w":0.778,"h":0.583,"d":0.083,"p":[[4,1,1,0,0,0,0,0,722]],"b":{"0":[56,-83,722,583],"all":[56,-83,722,583]}},"$2":{"w":1.215,"h":0.705,"d":0.15,"p":[[0,1,1,0,0,0,0,0,722],[1,0.707,0.707,811,-150,0,0,0,449]],"b":{"0":[56,-150,1128,705],"all":[56,-150,1128,705]}}},"symbols":[{"m":"$0","say":"theta one","mean":"the small start table","col":"#2456F5"},{"m":"$1","say":"the Kronecker product","mean":"put a full copy of the second table into every cell of the first, multiplied by that cell","col":"#7A45E6"},{"m":"$2","say":"theta two","mean":"the bigger table that comes out","col":"#E0480E"}],"words":[{"word":"self-similar","mean":"the part looks like the whole"},{"word":"Kronecker product","mean":"put a copy of one table into every cell of another"},{"word":"stochastic Kronecker graph","mean":"a Kronecker table of chances, with one coin flip per cell"},{"word":"initiator matrix Θ₁","mean":"the small table that everything grows from"},{"word":"edge dropping","mean":"place edges one at a time, by choosing quarters"}]};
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
