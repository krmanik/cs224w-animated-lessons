(window.BUILD=window.BUILD||{})["19.1"]={"say":["Nobody plays a concert on the first day. You practice scales for years, and then you learn a new song in a week. Networks can do that too: first practice on a lot of easy data, and then learn the real task from a few examples.","In science, we often have two problems. Labels are rare. Is this molecule toxic? Each answer costs an experiment. But our network has millions of weights, so it just memorizes.","And the new molecules look different from the old ones. Then a network can learn the wrong thing. Show it polar bears only on snow, and brown bears only on grass. It looks at the snow, not at the bear! A polar bear on grass, and it fails.","Here is the plan. Take a huge pile of molecules, and practice on tasks for which we do have data. This phase is called pre training. The network learns the basic rules of chemistry.","Then take these weights as the starting point, and learn the real task with a few labels. This is called fine tuning. It is much better than starting from random weights. Well, if you do it right.","The simple way: practice on labels of full molecules. Researchers took more than one thousand such tasks, on about four hundred fifty thousand molecules. The result? Little gain. And sometimes, the network even got worse than without practice! This is called negative transfer.","Why? It learned something about the full molecule, but nothing solid about the single atoms. We have to practice on both levels: the small parts, and the full graph.","For the small parts, the network plays two games. They need no labels at all. In game one, we hide some atoms. The network must guess what is missing. To win, it has to understand the rules of chemistry. This is attribute masking.","In game two, we look at the area close to an atom, and at the ring further out. Do these two pieces belong together, or not? This is context prediction. So atoms with similar surroundings get similar embeddings. That is the word two vec idea again.","So the full recipe has three steps: practice on the small parts, practice on full graphs, then learn the real task.","Here are the scores on eight tests with molecules, on average. Fifty is guessing, one hundred is perfect. GIN goes up from sixty seven to seventy four point two. GCN and GraphSAGE gain less: about three points, and two.","The most powerful network gains the most from practice. It has more room to store what it learned.","Three things to remember. First practice on a lot of data, then learn the real task from a few labels. Practice on both levels, the small parts and the full graph. And bad practice can even hurt."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.5]],"g1":0},{"g0":1,"cues":[["a",1,0.2273],["b",2,0]],"g1":2},{"g0":3,"cues":[["a",3,0.0994],["w1",3,0.5414],["b",4,0],["w2",4,0.4592],["c",4,0.602]],"g1":4},{"g0":5,"cues":[["w1",5,0.8809],["a",6,0],["b",6,0.5636]],"g1":6},{"g0":7,"cues":[["w1",7,0.2174],["a",7,0.4826],["w2",7,0.887],["b",8,0],["w3",8,0.504],["c",8,0.6169]],"g1":8},{"g0":9,"cues":[["a",10,0],["b",10,0.7397],["c",11,0]],"g1":11},{"g0":12,"cues":[["a",12,0.1333],["b",12,0.5282],["c",12,0.841]],"g1":12}],"glyphs":["M35 200Q35 302 74 415T180 610T319 704Q320 704 327 704T339 705Q393 701 423 656Q462 596 462 495Q462 380 417 261T302 66T168 -10H161Q125 -10 99 10T60 63T41 130T35 200ZM383 566Q383 668 330 668Q294 668 260 623T204 521T170 421T157 371Q206 370 254 370L351 371Q352 372 359 404T375 484T383 566ZM113 132Q113 26 166 26Q181 26 198 36T239 74T287 161T335 307L340 324H145Q145 321 136 286T120 208T113 132Z","M36 -148H50Q89 -148 97 -134V-126Q97 -119 97 -107T97 -77T98 -38T98 6T98 55T98 106Q98 140 98 177T98 243T98 296T97 335T97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 61 434T98 436Q115 437 135 438T165 441T176 442H179V416L180 390L188 397Q247 441 326 441Q407 441 464 377T522 216Q522 115 457 52T310 -11Q242 -11 190 33L182 40V-45V-101Q182 -128 184 -134T195 -145Q216 -148 244 -148H260V-194H252L228 -193Q205 -192 178 -192T140 -191Q37 -191 28 -194H20V-148H36ZM424 218Q424 292 390 347T305 402Q234 402 182 337V98Q222 26 294 26Q345 26 384 80T424 218Z","M36 46H50Q89 46 97 60V68Q97 77 97 91T98 122T98 161T98 203Q98 234 98 269T98 328L97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 60 434T96 436Q112 437 131 438T160 441T171 442H174V373Q213 441 271 441H277Q322 441 343 419T364 373Q364 352 351 337T313 322Q288 322 276 338T263 372Q263 381 265 388T270 400T273 405Q271 407 250 401Q234 393 226 386Q179 341 179 207V154Q179 141 179 127T179 101T180 81T180 66V61Q181 59 183 57T188 54T193 51T200 49T207 48T216 47T225 47T235 46T245 46H276V0H267Q249 3 140 3Q37 3 28 0H20V46H36Z","M28 218Q28 273 48 318T98 391T163 433T229 448Q282 448 320 430T378 380T406 316T415 245Q415 238 408 231H126V216Q126 68 226 36Q246 30 270 30Q312 30 342 62Q359 79 369 104L379 128Q382 131 395 131H398Q415 131 415 121Q415 117 412 108Q393 53 349 21T250 -11Q155 -11 92 58T28 218ZM333 275Q322 403 238 411H236Q228 411 220 410T195 402T166 381T143 340T127 274V267H333V275Z"],"math":{"$0":{"w":1.536,"h":0.705,"d":0.287,"p":[[0,1,1,0,0,0,0,0,462],[1,0.707,0.707,502,-150,0,0,0,522],[2,0.707,0.707,895,-150,0,0,0,364],[3,0.707,0.707,1172,-150,0,0,0,415]],"b":{"0":[35,-287,1466,705],"all":[35,-287,1466,705]}}},"symbols":[{"m":"$0","say":"theta pre","mean":"the weights after the practice phase. They are the starting point for the real task","col":"#7A45E6"}],"words":[{"word":"label scarcity","mean":"too few examples with known answers"},{"word":"out-of-distribution","mean":"new data that looks different from the training data"},{"word":"pre-training","mean":"practice on other data first"},{"word":"fine-tuning","mean":"learn the real task, starting from the practiced weights"},{"word":"negative transfer","mean":"practice that makes the result worse"},{"word":"node level and graph level","mean":"the small parts, and the full graph"},{"word":"self-supervised","mean":"learning from the data itself, without labels"},{"word":"attribute masking","mean":"hide some atoms, and guess them"},{"word":"context prediction","mean":"guess if an area and a ring around it belong together"}]};
LESSON(
  (() => {
    return {
      id: "19.1",
      tex: {},
      symbols: [
        {
          tex: "\\theta_{\\text{pre}}",
          col: "#7A45E6",
          say: "theta pre",
          mean: "the weights after the practice phase. They are the starting point for the real task",
        },
      ],
      scenes: [
        {
          name: "Practice first",
          bg: "orange",
          open: { n: "19.1", t: "Practice|*first*", sub: "Pre-training graph neural networks", size: 150 },
          dot: [985, 720, 0.8],
          say: [
            "Nobody plays a concert on the first day. You practice scales for years, and then you learn a new song in a week. [a]Networks can do that too: first practice on a lot of easy data, and then learn the real task from a few examples.",
          ],
          draw(S) {
            const { P } = S;
            for (let i = 0; i < 8; i++)
              S.at(
                1070 + i * 62,
                600 - i * 42,
                () => {
                  S.rr(-26, 0, 52, 60 + i * 42, 10);
                  S.fill(i === 7 ? P.yellow : P.cream, P.ink, 5);
                },
                { k: S.back(S.q(1, 0.35, 0.4 + i * 0.12)) },
              );
            const u = S.cl(S.q(1, 2.6, 2)) * 7,
              i = Math.floor(u),
              f = u - i,
              x = 1070 + u * 62,
              y = 600 - (i + Math.min(1, f * 1)) * 42;
            S.ico("music", x, Math.min(600 - i * 42, y) - 52 - Math.sin(f * S.PI) * 26, 40, { q: S.q(1, 0.4, 1.6) });
          },
        },
        {
          name: "Two problems",
          bg: "yellow",
          t: "Two problems *in science*",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "label scarcity", "too few examples with known answers"],
            ["b", "out-of-distribution", "new data that looks different from the training data"],
          ],
          say: [
            "In science, we often have two problems. [a]Labels are rare. Is this molecule toxic? Each answer costs an experiment. But our network has millions of weights, so it just memorizes.",
            "[b]And the new molecules look different from the old ones. Then a network can learn the wrong thing. Show it polar bears only on snow, and brown bears only on grass. It looks at the snow, not at the bear! A polar bear on grass, and it fails.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                ["a", "few labels", "each costs an experiment", P.white, () => S.ico("flask", 0, 0, 88)],
                [
                  "b",
                  "new is different",
                  "snow, or the bear?",
                  P.white,
                  () => {
                    const bear = (x, c) => {
                      S.circ(x - 32, -42, 18, c, P.ink, 5);
                      S.circ(x + 32, -42, 18, c, P.ink, 5);
                      S.circ(x, 0, 54, c, P.ink, 6);
                      S.circ(x - 17, -8, 6, P.ink);
                      S.circ(x + 17, -8, 6, P.ink);
                      S.circ(x, 14, 9, P.ink);
                    };
                    [
                      [-105, "#DCEBFF", "#FFFFFF"],
                      [105, "#F6D9A6", "#9A5B34"],
                    ].forEach(([x, b, c]) => {
                      S.rr(x - 88, -85, 176, 170, 20);
                      S.fill(b, P.ink, 5);
                      bear(x, c);
                    });
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 48 },
            );
          },
        },
        {
          name: "The idea",
          bg: "lilac",
          t: "*Practice*, then the real task",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "pre-training", "practice on other data first"],
            ["w2", "fine-tuning", "learn the real task, starting from the practiced weights"],
          ],
          say: [
            "Here is the plan. [a]Take a huge pile of molecules, and practice on tasks for which we do have data. [w1]This phase is called pre training. The network learns the basic rules of chemistry.",
            "[b]Then take these weights as the starting point, and learn the real task with a few labels. [w2]This is called fine tuning. [c]It is much better than starting from random weights. Well, if you do it right.",
          ],
          draw(S) {
            const { P } = S,
              mol = (x, y, s, q) => {
                const n = [...Array(6).keys()].map((i) => [x + Math.cos(i * 1.047) * s, y + Math.sin(i * 1.047) * s]);
                n.forEach((a, i) => S.link(S.sC(...a, s * 0.3, 4), S.sC(...n[(i + 1) % 6], s * 0.3, 4), { w: 4, q }));
                n.forEach((a, i) =>
                  S.circ(...a, s * 0.3 * S.back(q), [P.orange, P.sky, P.sky, P.yellow, P.sky, P.blue][i], P.ink, 4),
                );
              };
            for (let i = 0; i < 9; i++)
              mol(190 + (i % 3) * 108, 320 + Math.floor(i / 3) * 108, 30, S.q("a", 0.4, 0.6 + i * 0.1));
            S.mach("GNN", 670, 430, 230, 170, { q: S.q("a", 0.5, 2), size: 54 });
            S.arrow(
              { x: 300, y: 430, w: 330, h: 320, rad: 20 },
              { x: 670, y: 430, w: 230, h: 170, rad: 24 },
              S.q("a", 0.5, 2.2),
            );
            S.lab("practice: lots of data", 310, 690, { size: 34, col: P.mg, q: S.q("a", 0.4, 1.4) });
            S.arrow(
              { x: 670, y: 430, w: 230, h: 170, rad: 24 },
              { x: 1090, y: 430, w: 230, h: 170, rad: 24 },
              S.q("b", 0.5, 0.6),
            );
            S.mach("GNN", 1090, 430, 230, 170, { q: S.q("b", 0.5, 1), size: 54, col: P.orange });
            S.lab("keep the weights", 880, 560, { size: 34, col: P.mg, q: S.q("b", 0.4, 1.2) });
            mol(1090, 620, 30, S.q("b", 0.4, 2.6));
            S.lab("real task: a few labels", 1090, 725, { size: 34, col: P.mg, q: S.q("b", 0.4, 2.8) });
          },
        },
        {
          name: "The simple way fails",
          bg: "pink",
          t: "The simple way *often fails*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "negative transfer", "practice that makes the result worse"],
            ["b", "node level and graph level", "the small parts, and the full graph"],
          ],
          say: [
            "The simple way: practice on labels of full molecules. Researchers took more than one thousand such tasks, on about four hundred fifty thousand molecules. The result? Little gain. And sometimes, the network even got worse than without practice! [w1]This is called negative transfer.",
            "[a]Why? It learned something about the full molecule, but nothing solid about the single atoms. [b]We have to practice on both levels: the small parts, and the full graph.",
          ],
          draw(S) {
            const { P } = S,
              n = [...Array(6).keys()].map((i) => [420 + Math.cos(i * 1.047) * 140, 470 + Math.sin(i * 1.047) * 140]),
              ex = [
                [620, 350],
                [640, 590],
              ],
              b = S.q("b", 0.5, 1.4);
            S.circ(470, 478, 246 * S.q("b", 0.6, 2.8), "#F4EEFF", P.ml, 6);
            n.forEach((p, i) =>
              S.link(S.sC(...p, 44, 6), S.sC(...n[(i + 1) % 6], 44, 6), { w: 9, q: S.q(1, 0.5, 0.7) }),
            );
            S.link(S.sC(...n[0], 44, 6), S.sC(...ex[0], 38, 6), { w: 9, q: S.q(1, 0.5, 1) });
            S.link(S.sC(...n[1], 44, 6), S.sC(...ex[1], 38, 6), { w: 9, q: S.q(1, 0.5, 1) });
            n.forEach((p, i) =>
              S.circ(...p, 44 * S.back(S.q(1, 0.4, 0.4 + i * 0.06)), S.mix(P.sky, P.yellow, b * 1), P.ink, 6),
            );
            ex.forEach((p) => S.circ(...p, 38 * S.back(S.q(1, 0.4, 0.9)), P.orange, P.ink, 6));
            S.pill("often no gain, or worse", 1130, 330, { size: 42, fill: P.mp, q: S.q(1, 0.5, 12) });
            S.pill("1. the small parts", 1130, 480, { size: 42, fill: P.yellow, ink: P.ink, q: S.q("b", 0.4, 1.6) });
            S.pill("2. the full graph", 1130, 580, { size: 42, fill: P.ml, q: S.q("b", 0.4, 2.8) });
          },
        },
        {
          name: "Practice on the small parts",
          bg: "paper",
          t: [
            [1, "Game 1: *hide an atom*"],
            ["b", "Game 2: *match the surroundings*"],
          ],
          dot: [1410, 700, 0.75],
          chips: [
            ["w1", "self-supervised", "learning from the data itself, without labels"],
            ["w2", "attribute masking", "hide some atoms, and guess them"],
            ["w3", "context prediction", "guess if an area and a ring around it belong together"],
          ],
          say: [
            "For the small parts, the network plays two games. [w1]They need no labels at all. In game one, we hide some atoms. [a]The network must guess what is missing. To win, it has to understand the rules of chemistry. [w2]This is attribute masking.",
            "[b]In game two, we look at the area close to an atom, and at the ring further out. Do these two pieces belong together, or not? [w3]This is context prediction. [c]So atoms with similar surroundings get similar embeddings. That is the word two vec idea again.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.6, 0.2),
              n = [
                [330, 400],
                [480, 320],
                [630, 400],
                [630, 570],
                [480, 650],
                [330, 570],
                [790, 320],
                [190, 650],
                [950, 400],
                [1090, 320],
              ],
              L = ["C", "C", "N", "C", "O", "C", "C", "F", "O", "C"],
              e = [
                [0, 1],
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 0],
                [2, 6],
                [5, 7],
                [6, 8],
                [8, 9],
              ],
              h = 2,
              F = { C: P.sky, O: P.orange, N: P.blue, F: P.yellow };
            const near = [2, 1, 3, 6],
              far = [0, 4, 8];
            e.forEach(([x, y]) => S.link(S.sC(...n[x], 52, 6), S.sC(...n[y], 52, 6), { w: 9, q: S.q(1, 0.5, 0.8) }));
            n.forEach((p, i) => {
              const hid = i === h ? S.q(1, 0.4, 4.6) * (1 - S.q("a", 0.4, 1.6)) : 0,
                base = S.mix(F[L[i]], "#FFFFFF", hid),
                c = b ? S.mix(base, near.includes(i) ? P.yellow : far.includes(i) ? P.lilac : "#EFE7D3", b) : base;
              S.circ(...p, 52 * S.back(S.q(1, 0.4, 0.3 + i * 0.06)), c, P.ink, 6);
            });
            n.forEach((p, i) => {
              if (i === h && !b)
                S.flip(
                  [
                    [1, L[i]],
                    [[1, 4.6], "?"],
                    [["a", 1.6], L[i]],
                  ],
                  (t) => S.txt(t, ...p, { size: 50 * S.q(1, 0.4, 0.5) + 0.1, f: S.F.h }),
                );
              else S.txt(L[i], p[0], p[1] + 2, { size: 50 * S.q(1, 0.4, 0.5 + i * 0.06) + 0.1, f: S.F.h });
            });
            S.pill("close by", 980, 560, { size: 42, fill: P.yellow, ink: P.ink, q: S.q("b", 0.4, 2.6) });
            S.pill("further out", 980, 660, { size: 42, fill: P.lilac, ink: P.ink, q: S.q("b", 0.4, 4.4) });
          },
        },
        {
          name: "Does it work?",
          bg: "blue",
          t: "Three steps, and *it works*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "So the full recipe has three steps: practice on the small parts, practice on full graphs, then learn the real task.",
            "[a]Here are the scores on eight tests with molecules, on average. Fifty is guessing, one hundred is perfect. GIN goes up from sixty seven to seventy four point two. [b]GCN and GraphSAGE gain less: about three points, and two.",
            "[c]The most powerful network gains the most from practice. It has more room to store what it learned.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["GIN", "a", 67, 74.2, 3.6],
              ["GCN", "b", 68.9, 72.2, 0.4],
              ["GraphSAGE", "b", 68.3, 70.3, 1],
            ].forEach(([t, c, u, v, d], i) => {
              const x = 300 + i * 350,
                q = S.q(c, 0.6, d + (i ? 0 : 2.2)),
                q2 = S.q(c, 0.6, d + (i ? 1 : 4.4)),
                H = (w) => (w - 50) * 13;
              S.poly(
                [
                  [x - 140, 690],
                  [x + 140, 690],
                ],
                { w: 6, q: S.q(c, 0.4, d - 0.3 + (i ? 0 : 2.2)) },
              );
              [
                [x - 62, u, q, P.sky],
                [x + 62, v, q2, P.orange],
              ].forEach(([X, w, k, f]) => {
                if (k > 0) {
                  S.rr(X - 50, 690 - H(w) * S.out(k), 100, Math.max(4, H(w) * S.out(k)), 14);
                  S.fill(f, P.ink, 6);
                }
                S.lab(String(w), X, 690 - H(w) - 34, { size: 40, q: S.cl(k * 2 - 1) });
              });
              S.lab(t, x, 738, { size: 42, q: S.q(c, 0.4, d + (i ? 0 : 2.2)) });
            });
            S.lab("the bars start at 50", 1330, 420, { size: 28, col: P.mg, q: S.q("a", 0.4, 8) });
            S.lab("without practice", 1330, 300, { size: 34, col: P.mg, q: S.q("a", 0.4, 5.8) });
            S.lab("with practice", 1330, 355, { size: 34, col: P.mo, q: S.q("a", 0.4, 8) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "First practice on a lot of data, then learn the real task from a few labels",
            "Practice on both levels: the small parts and the full graph",
            "Bad practice can even hurt",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]First practice on a lot of data, then learn the real task from a few labels. [b]Practice on both levels, the small parts and the full graph. [c]And bad practice can even hurt.",
          ],
        },
      ],
    };
  })(),
);
