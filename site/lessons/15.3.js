(window.BUILD=window.BUILD||{})["15.3"]={"say":["GraphRNN asks a question for every pair of nodes. A new node could link to any node before it. With a thousand nodes, that is almost half a million questions. Today we make it faster. Then we ask: are the graphs any good?","The trick is the order of the nodes. In a random order, the last node may link to the very first one. So the model must remember everybody.","Now use a breadth first order. Start with one node, then take all its neighbors, then their neighbors. Like a ripple in water.","Here is the gain. If node four is not linked to node one, then all the neighbors of node one have already been here. So node five, and all the later ones, will not be linked to node one either. We can forget node one!","So a new node only has to look back a few steps. In the table, the answers can only sit in a narrow band. Everything else is surely zero, so we do not even ask.","And there is a second gain. Five nodes can be put in one hundred twenty different orders. The model would have to learn them all. With the breadth first rule, only a few orders are left.","Now we have a pile of real graphs, and a pile of generated ones. Are they alike? We could look at them. That helps, but it is not a measure. And we cannot match graph with graph, since they are all different.","So we compare numbers that describe them: the degrees, the clustering, and the counts of small patterns.","Each of these gives a shape, such as the share of nodes with one, two, or three links. To compare two shapes, imagine that they are piles of earth. How much work is it, to move the earth of the first pile, until it looks like the second one? This is the earth mover distance. Little work means: very similar.","Then we need to compare not two graphs, but two whole piles of graphs. For that, there is a second measure, called M M D. It asks: are the graphs of the two piles as close to each other, as they are within their own pile?","Here are the results for the clustering, on one kind of graph. Smaller is better. The coin flip model: one point two four. The Kronecker model: one point six seven. And GraphRNN: zero point zero zero two. The learned recipe wins by a very wide margin.","Three things to remember. Order the nodes breadth first, then only the last few matter. Judge the graphs by their degrees, their clustering, and their small patterns. The learned recipe comes far closer to real graphs than the old ones."],"who":[0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.2262]],"g1":0},{"g0":1,"cues":[["a",1,0.2662],["b",2,0],["c",3,0]],"g1":3},{"g0":4,"cues":[["a",4,0.3063],["w1",4,0.3937],["b",5,0]],"g1":5},{"g0":6,"cues":[["a",6,0.3894],["b",7,0],["w1",7,0.6827]],"g1":7},{"g0":8,"cues":[["a",8,0.4805],["w1",8,0.7857],["b",9,0],["w2",9,0.3665]],"g1":9},{"g0":10,"cues":[["a",10,0.3267],["b",10,0.49],["c",10,0.6574]],"g1":10},{"g0":11,"cues":[["a",11,0.1102],["b",11,0.3729],["c",11,0.7076]],"g1":11}],"glyphs":["M21 287Q22 293 24 303T36 341T56 388T89 425T135 442Q171 442 195 424T225 390T231 369Q231 367 232 367L243 378Q304 442 382 442Q436 442 469 415T503 336T465 179T427 52Q427 26 444 26Q450 26 453 27Q482 32 505 65T540 145Q542 153 560 153Q580 153 580 145Q580 144 576 130Q568 101 554 73T508 17T439 -10Q392 -10 371 17T350 73Q350 92 386 193T423 345Q423 404 379 404H374Q288 404 229 303L222 291L189 157Q156 26 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 112 180T152 343Q153 348 153 366Q153 405 129 405Q91 405 66 305Q60 285 60 284Q58 278 41 278H27Q21 284 21 287Z","M78 661Q78 682 96 699T138 716T180 700T199 661Q199 654 179 432T158 206Q156 198 139 198Q121 198 119 206Q118 209 98 431T78 661ZM79 61Q79 89 97 105T141 121Q164 119 181 104T198 61Q198 31 181 16T139 1Q114 1 97 16T79 61Z"],"math":{"$0":{"w":0.878,"h":0.716,"d":0.011,"p":[[0,1,1,0,0,0,0,0,580],[1,1,1,600,0,0,0,0,199]],"b":{"0":[21,-11,799,716],"all":[21,-11,799,716]}}},"symbols":[{"m":"$0","say":"n factorial","mean":"1 times 2 times 3, up to n: in how many orders you can put n things","col":"#7A45E6"}],"words":[{"word":"breadth-first ordering","mean":"one node, then its neighbors, then theirs"},{"word":"bandwidth","mean":"how far back a new node has to look"},{"word":"graph statistics","mean":"numbers that describe a graph, such as degrees and clustering"},{"word":"orbit counts","mean":"how often the nodes sit in each place of a small pattern"},{"word":"earth mover distance (EMD)","mean":"how much work it takes to turn one pile into another"},{"word":"maximum mean discrepancy (MMD)","mean":"how different two whole sets are"}]};
LESSON(
  (() => {
    return {
      id: "15.3",
      tex: {},
      symbols: [
        {
          tex: "n!",
          col: "#7A45E6",
          say: "n factorial",
          mean: "1 times 2 times 3, up to n: in how many orders you can put n things",
        },
      ],
      scenes: [
        {
          name: "Too many questions",
          bg: "yellow",
          open: { n: "15.3", t: "Faster, and|*is it good?*", sub: "Two problems of making graphs", size: 120 },
          dot: [890, 745, 0.68],
          say: [
            "GraphRNN asks a question for every pair of nodes. [a]A new node could link to any node before it. With a thousand nodes, that is almost half a million questions. Today we make it faster. Then we ask: are the graphs any good?",
          ],
          draw(S) {
            const { P } = S,
              n = 7;
            for (let i = 0; i < n; i++)
              for (let j = 0; j <= i; j++) {
                const q = S.q("a", 0.35, 0.2 + ((i * (i + 1)) / 2 + j) * 0.07);
                if (j < i) S.cell("?", 1090 + j * 66, 250 + i * 66, 58, 58, { size: 30, q, hot: 0.8, hcol: P.cream });
                else
                  S.at(
                    1090 + j * 66,
                    250 + i * 66,
                    () => S.circ(0, 0, 26, [P.orange, P.blue, P.pink][i % 3], P.ink, 5),
                    { k: S.back(S.q(1, 0.4, 0.4 + i * 0.07)) },
                  );
              }
          },
        },
        {
          name: "Choose a good order",
          bg: "paper",
          t: [
            [1, "The *order* matters"],
            ["b", "Go *in circles* outward"],
          ],
          dot: [1410, 700, 0.75],
          chips: [["b", "breadth-first ordering", "one node, then its neighbors, then theirs"]],
          say: [
            "The trick is the order of the nodes. [a]In a random order, the last node may link to the very first one. So the model must remember everybody.",
            "[b]Now use a breadth first order. Start with one node, then take all its neighbors, then their neighbors. Like a ripple in water.",
            "[c]Here is the gain. If node four is not linked to node one, then all the neighbors of node one have already been here. So node five, and all the later ones, will not be linked to node one either. We can forget node one!",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.8, 0.6),
              N = { a: [230, 480], b: [430, 330], c: [430, 630], d: [690, 480], e: [930, 480] },
              o1 = { a: "1", b: "4", c: "2", d: "3", e: "5" },
              o2 = { a: "1", b: "2", c: "3", d: "4", e: "5" },
              w = S.q("c", 0.5, 8);
            const wave = S.on("b") ? S.e("b", 1.4) / 1.5 : -1;
            S.net(Object.fromEntries(Object.entries(N).map(([k, p]) => [k, [...p, ""]])), "a-b a-c b-d c-d d-e", {
              r: 62,
              col: (k) => {
                const l = { a: 0, b: 1, c: 1, d: 2, e: 3 }[k];
                const c = S.mix(P.sky, [P.orange, P.yellow, P.pink, P.lilac][l], S.cl(wave - l + 0.6));
                return k === "a" ? S.mix(c, "#E7E0F0", w) : c;
              },
              txt: Object.fromEntries(
                Object.keys(N).map((k) => [
                  k,
                  [
                    [1, ""],
                    ["a", o1[k]],
                    [["b", 1], o2[k]],
                  ],
                ]),
              ),
              size: 50,
            });
            S.pill("forget it", 230, 370, { size: 38, fill: P.ink, q: S.q("c", 0.5, 8.4) });
          },
        },
        {
          name: "What this saves",
          bg: "blue",
          t: "Fewer steps *back*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "bandwidth", "how far back a new node has to look"]],
          say: [
            "So a new node only has to look back a few steps. [a]In the table, [w1]the answers can only sit in a narrow band. Everything else is surely zero, so we do not even ask.",
            "[b]And there is a second gain. Five nodes can be put in one hundred twenty different orders. The model would have to learn them all. With the breadth first rule, only a few orders are left.",
          ],
          draw(S) {
            const { P } = S,
              n = 10,
              s = 48,
              a = S.q("a", 1, 1);
            for (let i = 0; i < n; i++)
              for (let j = 0; j <= i; j++) {
                const x = 190 + j * s,
                  y = 270 + i * s,
                  band = i - j <= 3;
                const q = S.q(1, 0.3, 0.4 + (i + j) * 0.03);
                S.at(
                  x + s / 2,
                  y + s / 2,
                  () => {
                    S.rr(-21, -21, 42, 42, 9);
                    S.fill(
                      i === j ? P.ink : band ? S.mix("#CFE1FF", P.orange, a * 0.75) : S.mix("#CFE1FF", "#F3EEF8", a),
                      S.mix(P.ink, "#CFC6DE", band || i === j ? 0 : a),
                      4,
                    );
                  },
                  { k: S.back(q) },
                );
              }
            S.pill("only this band", 930, 330, { size: 44, q: S.q("a", 0.5, 1.6) });
            S.pill("120 orders", 930, 500, { size: 44, fill: P.ink, q: S.q("b", 0.5, 2.6) });
            S.pill("only a few are left", 930, 600, { size: 44, fill: P.blue, q: S.q("b", 0.5, 8) });
          },
        },
        {
          name: "Are they any good?",
          bg: "pink",
          t: "Do they *look real?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["b", "graph statistics", "numbers that describe a graph, such as degrees and clustering"],
            ["w1", "orbit counts", "how often the nodes sit in each place of a small pattern"],
          ],
          say: [
            "Now we have a pile of real graphs, and a pile of generated ones. Are they alike? [a]We could look at them. That helps, but it is not a measure. And we cannot match graph with graph, since they are all different.",
            "[b]So we compare numbers that describe them: the degrees, the clustering, [w1]and the counts of small patterns.",
          ],
          draw(S) {
            const { P } = S,
              g = (x, y, seed, c, q) => {
                if (q <= 0) return;
                S.at(
                  x,
                  y,
                  () => {
                    let z = seed;
                    const r = () => ((z = (z * 16807) % 2147483647), (z - 1) / 2147483646),
                      n = 6 + (seed % 2),
                      N = [...Array(n).keys()].map((i) => [
                        Math.cos((i / n) * 6.283 + seed) * 50 * (0.75 + r() * 0.4),
                        Math.sin((i / n) * 6.283 + seed) * 44 * (0.75 + r() * 0.4),
                      ]);
                    for (let i = 1; i < n; i++) S.poly([N[i], N[Math.floor(r() * i)]], { w: 5 });
                    S.poly([N[0], N[n - 1]], { w: 5 });
                    N.forEach((p) => S.circ(...p, 11, c, P.ink, 4));
                  },
                  { k: S.back(q) },
                );
              };
            [0, 1, 2, 3].forEach((i) => {
              g(230 + (i % 2) * 170, 370 + Math.floor(i / 2) * 180, 11 + i * 7, P.yellow, S.q(1, 0.4, 0.6 + i * 0.12));
              g(620 + (i % 2) * 170, 370 + Math.floor(i / 2) * 180, 58 + i * 5, P.orange, S.q(1, 0.4, 1.6 + i * 0.12));
            });
            S.lab("real", 315, 280, { size: 42, q: S.q(1, 0.4, 0.5) });
            S.lab("generated", 705, 280, { size: 42, q: S.q(1, 0.4, 1.5) });
            S.list(
              [
                ["b", "degrees", P.blue, 1.6],
                ["b", "clustering", P.ml, 2.8],
                ["b", "small patterns", P.ink, 4],
              ],
              1120,
              330,
              { dy: 105, size: 42 },
            );
          },
        },
        {
          name: "Moving sand",
          bg: "yellow",
          t: "How different *are two shapes?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "earth mover distance (EMD)", "how much work it takes to turn one pile into another"],
            ["w2", "maximum mean discrepancy (MMD)", "how different two whole sets are"],
          ],
          say: [
            "Each of these gives a shape, such as the share of nodes with one, two, or three links. To compare two shapes, imagine that they are piles of earth. [a]How much work is it, to move the earth of the first pile, until it looks like the second one? [w1]This is the earth mover distance. Little work means: very similar.",
            "[b]Then we need to compare not two graphs, but two whole piles of graphs. For that, [w2]there is a second measure, called M M D. It asks: are the graphs of the two piles as close to each other, as they are within their own pile?",
          ],
          draw(S) {
            const { P } = S,
              A = [0.75, 0.5, 0.2, 0.05],
              B = [0.25, 0.5, 0.45, 0.3],
              m = S.io(S.e("a", 3) / 3);
            const V = A.map((v, i) => S.lerp(v, B[i], m));
            S.poly(
              [
                [190, 620],
                [660, 620],
              ],
              { w: 6, q: S.q(1, 0.4, 0.4) },
            );
            S.poly(
              [
                [760, 620],
                [1230, 620],
              ],
              { w: 6, q: S.q(1, 0.4, 0.6) },
            );
            V.forEach((v, i) => {
              S.bar(245 + i * 120, 620, 92, 340, v * S.q(1, 0.6, 0.8 + i * 0.1), {
                fill: P.yellow,
                label: String(i + 1),
              });
              S.bar(815 + i * 120, 620, 92, 340, B[i] * S.q(1, 0.6, 1.2 + i * 0.1), {
                fill: P.orange,
                label: String(i + 1),
              });
            });
            if (m > 0 && m < 1)
              for (let i = 0; i < 5; i++) {
                const u = S.cl(m * 1.5 - i * 0.1);
                if (u > 0 && u < 1)
                  S.circ(S.lerp(245, 600, u), S.lerp(400, 520, u) - Math.sin(u * S.PI) * 90, 14, P.yellow, P.ink, 4);
              }
            S.lab("generated", 425, 720, { size: 40, q: S.q(1, 0.4, 1) });
            S.lab("real", 995, 720, { size: 40, q: S.q(1, 0.4, 1.4) });
            S.pill("MMD: compare whole piles", 700, 290, { size: 40, fill: P.ink, q: S.q("b", 0.5, 3) });
          },
        },
        {
          name: "The result",
          bg: "lilac",
          t: "So, who *wins?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Here are the results for the clustering, on one kind of graph. Smaller is better. [a]The coin flip model: one point two four. [b]The Kronecker model: one point six seven. [c]And GraphRNN: zero point zero zero two. The learned recipe wins by a very wide margin.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["coin flips", 1.24, "a", P.sky],
              ["Kronecker", 1.67, "b", P.pink],
              ["GraphRNN", 0.002, "c", P.orange],
            ].forEach(([t, v, c, f], i) => {
              const y = 340 + i * 135,
                q = S.q(c, 0.8, 1.6);
              S.lab(t, 270, y, { size: 46, q: S.q(c, 0.4, 0.1) });
              if (S.q(c, 0.4, 1.4) > 0) {
                const w = Math.max(14, ((620 * v) / 1.67) * q);
                S.rr(430, y - 40, w, 80, Math.min(20, w / 2));
                S.fill(f, P.ink, 6);
                S.lab(String(v), 430 + w + 70, y, { size: 46, q: S.q(c, 0.4, 2) });
              }
            });
            S.lab("smaller is better", 620, 745, { size: 36, col: P.mg, q: S.q(1, 0.4, 2) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Order the nodes breadth first, then only the last few matter",
            "Judge the graphs by their degrees, clustering and small patterns",
            "The learned recipe is far closer to real graphs than the old ones",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Order the nodes breadth first, then only the last few matter. [b]Judge the graphs by their degrees, their clustering, and their small patterns. [c]The learned recipe comes far closer to real graphs than the old ones.",
          ],
        },
      ],
    };
  })(),
);
