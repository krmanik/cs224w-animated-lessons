(window.BUILD=window.BUILD||{})["16.2"]={"say":["You are lost in a city where all the streets look the same. How do you find out where you are? You look for landmarks. The tower is two blocks away, and the station is five. Now you know. Nodes can do the same.","There are two kinds of labels. Sometimes the label depends on the role: is this node at an end, or in the middle? A normal graph neural network is good at that. Sometimes the label depends on the place: left side, or right side. There, a normal network fails, because both sides look alike.","Here is a ring. For a normal network, all six nodes look the same.","Now pick one node as a landmark. We call it an anchor. Each node measures how many steps away it is. F gets zero, A and E get one, B and D get two, and C gets three. Now many of them are different.","But A and E still have the same number. So pick a second anchor: A. Now every node has a pair of numbers, and all the pairs are different. Together, they work like coordinates on a map.","In a huge graph, a single anchor is often far away from everybody. Then its number says little. So we also use groups of nodes. The distance to a group is the distance to its nearest member.","With F and A as one group, F and A get zero, B and E get one, and C and D get two. We take many random groups, some small, some large. A few of them are enough to describe every position well. That is a theorem by Bourgain: the number of groups grows only like a logarithm, squared.","Now each node has a list: one distance for each anchor set. The simple way: add this list to the features of the node, and use any graph neural network. This works well in practice.","There is one small catch. The order of the anchor sets is random. If you shuffle them, nothing really changes, but a normal network would be confused. So the position aware network, called PGNN, has special layers that do not care about this order.","There are other coordinates, too. Newer networks, such as graph transformers, often use eigenvectors of a matrix of the graph.","Three things to remember. If the label depends on the place, then nodes that look alike must be told apart. Measure the steps to a few random anchors, or groups of anchors. Add these distances to the features of each node."],"who":[0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.4524]],"g1":0},{"g0":1,"cues":[["a",1,0.1069],["b",1,0.5552]],"g1":1},{"g0":2,"cues":[["a",3,0],["w1",3,0.1675],["b",4,0],["w2",4,0.7514]],"g1":4},{"g0":5,"cues":[["a",5,0.5053],["b",6,0],["c",6,0.2943],["w1",6,0.6844]],"g1":6},{"g0":7,"cues":[["a",7,0.3315],["b",8,0],["c",8,0.6089]],"g1":9},{"g0":10,"cues":[["a",10,0.1171],["b",10,0.4865],["c",10,0.7793]],"g1":10}],"glyphs":["M137 305T115 305T78 320T63 359Q63 394 97 421T218 448Q291 448 336 416T396 340Q401 326 401 309T402 194V124Q402 76 407 58T428 40Q443 40 448 56T453 109V145H493V106Q492 66 490 59Q481 29 455 12T400 -6T353 12T329 54V58L327 55Q325 52 322 49T314 40T302 29T287 17T269 6T247 -2T221 -8T190 -11Q130 -11 82 20T34 107Q34 128 41 147T68 188T116 225T194 253T304 268H318V290Q318 324 312 340Q290 411 215 411Q197 411 181 410T156 406T148 403Q170 388 170 359Q170 334 154 320ZM126 106Q126 75 150 51T209 26Q247 26 276 49T315 109Q317 116 318 175Q318 233 317 233Q309 233 296 232T251 223T193 203T147 166T126 106Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M370 305T349 305T313 320T297 358Q297 381 312 396Q317 401 317 402T307 404Q281 408 258 408Q209 408 178 376Q131 329 131 219Q131 137 162 90Q203 29 272 29Q313 29 338 55T374 117Q376 125 379 127T395 129H409Q415 123 415 120Q415 116 411 104T395 71T366 33T318 2T249 -11Q163 -11 99 53T34 214Q34 318 99 383T250 448T370 421T404 357Q404 334 387 320Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 124T102 167T103 217T103 272T103 329Q103 366 103 407T103 482T102 542T102 586T102 603Q99 622 88 628T43 637H25V660Q25 683 27 683L37 684Q47 685 66 686T103 688Q120 689 140 690T170 693T181 694H184V367Q244 442 328 442Q451 442 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M36 46H50Q89 46 97 60V68Q97 77 97 91T98 122T98 161T98 203Q98 234 98 269T98 328L97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 60 434T96 436Q112 437 131 438T160 441T171 442H174V373Q213 441 271 441H277Q322 441 343 419T364 373Q364 352 351 337T313 322Q288 322 276 338T263 372Q263 381 265 388T270 400T273 405Q271 407 250 401Q234 393 226 386Q179 341 179 207V154Q179 141 179 127T179 101T180 81T180 66V61Q181 59 183 57T188 54T193 51T200 49T207 48T216 47T225 47T235 46T245 46H276V0H267Q249 3 140 3Q37 3 28 0H20V46H36Z","M295 316Q295 356 268 385T190 414Q154 414 128 401Q98 382 98 349Q97 344 98 336T114 312T157 287Q175 282 201 278T245 269T277 256Q294 248 310 236T342 195T359 133Q359 71 321 31T198 -10H190Q138 -10 94 26L86 19L77 10Q71 4 65 -1L54 -11H46H42Q39 -11 33 -5V74V132Q33 153 35 157T45 162H54Q66 162 70 158T75 146T82 119T101 77Q136 26 198 26Q295 26 295 104Q295 133 277 151Q257 175 194 187T111 210Q75 227 54 256T33 318Q33 357 50 384T93 424T143 442T187 447H198Q238 447 268 432L283 424L292 431Q302 440 314 448H322H326Q329 448 335 442V310L329 304H301Q295 310 295 316Z","M28 218Q28 273 48 318T98 391T163 433T229 448Q282 448 320 430T378 380T406 316T415 245Q415 238 408 231H126V216Q126 68 226 36Q246 30 270 30Q312 30 342 62Q359 79 369 104L379 128Q382 131 395 131H398Q415 131 415 121Q415 117 412 108Q393 53 349 21T250 -11Q155 -11 92 58T28 218ZM333 275Q322 403 238 411H236Q228 411 220 410T195 402T166 381T143 340T127 274V267H333V275Z","M27 422Q80 426 109 478T141 600V615H181V431H316V385H181V241Q182 116 182 100T189 68Q203 29 238 29Q282 29 292 100Q293 108 293 146V181H333V146V134Q333 57 291 17Q264 -10 221 -10Q187 -10 162 2T124 33T105 68T98 100Q97 107 97 248V385H18V422H27Z"],"math":{"$0":{"w":2.948,"h":0.694,"d":0.011,"p":[[0,1,1,0,0,0,0,0,493],[1,1,1,500,0,0,0,0,542],[2,1,1,1056,0,0,0,0,415],[3,1,1,1500,0,0,0,0,542],[4,1,1,2056,0,0,0,0,471],[5,1,1,2556,0,0,0,0,364]],"b":{"0":[34,-11,2920,694],"all":[34,-11,2920,694]}},"$1":{"w":4.425,"h":0.694,"d":0.011,"p":[[0,1,1,0,0,0,0,0,493],[1,1,1,500,0,0,0,0,542],[2,1,1,1056,0,0,0,0,415],[3,1,1,1500,0,0,0,0,542],[4,1,1,2056,0,0,0,0,471],[5,1,1,2556,0,0,0,0,364],[6,1,1,3198,0,0,0,0,359],[7,1,1,3592,0,0,0,0,415],[8,1,1,4036,0,0,0,0,333]],"b":{"0":[34,-11,4369,694],"all":[34,-11,4369,694]}}},"symbols":[{"m":"$0","say":"anchor","mean":"a node that we pick as a landmark","col":"#E0480E"},{"m":"$1","say":"anchor set","mean":"a small group of landmarks. The nearest one counts","col":"#7A45E6"}],"words":[{"word":"anchor","mean":"a landmark node. The others measure their distance to it"},{"word":"position encoding","mean":"numbers that say where a node is"},{"word":"anchor set","mean":"a group of landmarks. The nearest one counts"},{"word":"Bourgain theorem","mean":"a few random groups keep all distances almost right"},{"word":"P-GNN","mean":"a position-aware network with layers that ignore the order of the anchor sets"}]};
LESSON(
  (() => {
    const G = { A: [330, 330], B: [560, 330], C: [690, 500], D: [560, 670], E: [330, 670], F: [200, 500] },
      GE = "A-B B-C C-D D-E E-F A-F",
      D1 = { A: 1, B: 2, C: 3, D: 2, E: 1, F: 0 },
      D2 = { A: 0, B: 1, C: 2, D: 3, E: 2, F: 1 },
      D3 = { A: 0, B: 1, C: 2, D: 2, E: 1, F: 0 };
    return {
      id: "16.2",
      tex: {},
      symbols: [
        { tex: "\\text{anchor}", col: "#E0480E", say: "anchor", mean: "a node that we pick as a landmark" },
        {
          tex: "\\text{anchor set}",
          col: "#7A45E6",
          say: "anchor set",
          mean: "a small group of landmarks. The nearest one counts",
        },
      ],
      scenes: [
        {
          name: "Where am I?",
          bg: "blue",
          open: { n: "16.2", t: "Where|*am I?*", sub: "Position-aware graph neural networks", size: 150 },
          dot: [985, 720, 0.8],
          say: [
            "You are lost in a city where all the streets look the same. How do you find out where you are? [a]You look for landmarks. The tower is two blocks away, and the station is five. Now you know. Nodes can do the same.",
          ],
          draw(S) {
            const { P } = S;
            for (let i = 0; i < 4; i++) {
              S.poly(
                [
                  [1070, 260 + i * 125],
                  [1500, 260 + i * 125],
                ],
                { w: 12, col: "#6B8DFF", q: S.q(1, 0.5, 0.4 + i * 0.05) },
              );
              S.poly(
                [
                  [1090 + i * 130, 230],
                  [1090 + i * 130, 665],
                ],
                { w: 12, col: "#6B8DFF", q: S.q(1, 0.5, 0.5 + i * 0.05) },
              );
            }
            const me = [1220, 510];
            [
              [1480, 260, P.yellow, "flask"],
              [1090, 260, P.pink, "house"],
            ].forEach(([x, y, c, ic], i) => {
              const q = S.q("a", 0.6, 2.6 + i * 1.4);
              S.link(S.sC(...me, 60, 6), S.sC(x, y, 50, 6), { w: 9, col: P.cream, dash: [3, 18], q });
              S.circ(x, y, 50 * S.back(S.q("a", 0.4, 2.2 + i * 1.4)), c, P.ink, 6);
              S.ico(i ? "house" : "trophy", x, y, 28, { q: S.q("a", 0.4, 2.3 + i * 1.4) });
            });
            S.face("ben", ...me, 60 * S.back(S.q(1, 0.5, 0.7)), { mood: S.on("a", 4) ? "joy" : "ask" });
          },
        },
        {
          name: "Two kinds of tasks",
          bg: "yellow",
          t: "Two kinds of *tasks*",
          dot: [800, 790, 0.5],
          say: [
            "There are two kinds of labels. [a]Sometimes the label depends on the role: is this node at an end, or in the middle? A normal graph neural network is good at that. [b]Sometimes the label depends on the place: left side, or right side. There, a normal network fails, because both sides look alike.",
          ],
          draw(S) {
            const { P } = S,
              g = (col) => {
                const N = [
                    [-150, 0],
                    [-75, -75],
                    [-75, 75],
                    [75, -75],
                    [75, 75],
                    [150, 0],
                  ],
                  E = [
                    [0, 1],
                    [0, 2],
                    [1, 2],
                    [1, 3],
                    [2, 4],
                    [3, 4],
                    [3, 5],
                    [4, 5],
                  ];
                E.forEach(([a, b]) => S.link(S.sC(...N[a], 30, 5), S.sC(...N[b], 30, 5), { w: 7 }));
                N.forEach((n, i) => S.circ(...n, 30, col(i), P.ink, 5));
              };
            S.side(
              [
                ["a", "by role", "end or middle", P.white, () => g((i) => (i % 5 ? P.sky : P.orange))],
                ["b", "by place", "left or right", P.white, () => g((i) => (i < 3 ? P.yellow : P.blue))],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 50 },
            );
          },
        },
        {
          name: "Pick a landmark",
          bg: "paper",
          t: [
            [1, "All nodes *look the same*"],
            ["a", "Pick an *anchor*"],
            ["b", "A *second* one helps"],
          ],
          dot: [1410, 700, 0.75],
          chips: [
            ["w1", "anchor", "a landmark node. The others measure their distance to it"],
            ["w2", "position encoding", "numbers that say where a node is"],
          ],
          say: [
            "Here is a ring. For a normal network, all six nodes look the same.",
            "[a]Now pick one node as a landmark. [w1]We call it an anchor. Each node measures how many steps away it is. F gets zero, A and E get one, B and D get two, and C gets three. Now many of them are different.",
            "[b]But A and E still have the same number. So pick a second anchor: A. Now every node has a pair of numbers, and all the pairs are different. [w2]Together, they work like coordinates on a map.",
          ],
          draw(S) {
            const { P } = S,
              N = {};
            for (const k in G) N[k] = [...G[k], k];
            S.net(N, GE, {
              r: 58,
              ring: { F: [P.orange, S.q("a", 0.4, 0.6)], A: [P.blue, S.q("b", 0.4, 3)] },
              col: (k) => S.mix(P.sky, P.yellow, S.q("a", 0.4, 2.4 + D1[k] * 1.6)),
              size: 46,
            });
            for (const k in G) {
              const sd = k === "F" ? -1 : k === "C" ? 1 : 0,
                m = S.q("b", 0.4, 4.4),
                x = G[k][0] + sd * 108,
                y = G[k][1] + (sd ? 0 : G[k][1] >= 600 ? 98 : -98);
              S.pill(String(D1[k]), x - (sd ? 0 : m * 36), y - (sd ? m * 36 : 0), {
                size: 40,
                q: S.q("a", 0.4, 2.6 + D1[k] * 1.6),
              });
              S.pill(String(D2[k]), x + (sd ? 0 : 36), y + (sd ? 36 : 0), {
                size: 40,
                fill: P.blue,
                q: S.q("b", 0.4, 4.8 + D2[k] * 0.4),
              });
            }
            S.pill("anchor 1: F", 1100, 330, { size: 42, q: S.q("a", 0.4, 0.8) });
            S.pill("anchor 2: A", 1100, 430, { size: 42, fill: P.blue, q: S.q("b", 0.4, 3.2) });
          },
        },
        {
          name: "Groups as landmarks",
          bg: "pink",
          t: "A *group* can be a landmark",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "anchor set", "a group of landmarks. The nearest one counts"],
            ["w1", "Bourgain theorem", "a few random groups keep all distances almost right"],
          ],
          say: [
            "In a huge graph, a single anchor is often far away from everybody. Then its number says little. [a]So we also use groups of nodes. The distance to a group is the distance to its nearest member.",
            "[b]With F and A as one group, F and A get zero, B and E get one, and C and D get two. [c]We take many random groups, some small, some large. A few of them are enough to describe every position well. [w1]That is a theorem by Bourgain: the number of groups grows only like a logarithm, squared.",
          ],
          draw(S) {
            const { P } = S,
              N = {};
            for (const k in G) N[k] = [G[k][0] + 90, G[k][1], k];
            const m = S.q("a", 0.6, 3.4);
            S.net(N, GE, {
              r: 56,
              ring: { F: [P.ml, m], A: [P.ml, m] },
              col: (k) => S.mix(P.sky, P.lilac, k === "F" || k === "A" ? m : 0),
              size: 44,
            });
            for (const k in G) {
              S.pill(String(D3[k]), G[k][0] + 90 + (G[k][0] > 450 ? 102 : -102), G[k][1], {
                size: 38,
                fill: P.ml,
                q: S.q("b", 0.4, 1.8 + D3[k] * 1.5),
              });
            }
            S.pill("anchor set: F and A", 1200, 330, { size: 40, fill: P.ml, q: S.q("a", 0.5, 3.6) });
            S.pill("many random sets", 1200, 440, { size: 40, fill: P.ink, q: S.q("c", 0.5, 0.8) });
          },
        },
        {
          name: "Use it",
          bg: "blue",
          t: "Use it *as a feature*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["c", "P-GNN", "a position-aware network with layers that ignore the order of the anchor sets"]],
          say: [
            "Now each node has a list: one distance for each anchor set. [a]The simple way: add this list to the features of the node, and use any graph neural network. This works well in practice.",
            "[b]There is one small catch. The order of the anchor sets is random. If you shuffle them, nothing really changes, but a normal network would be confused. [c]So the position aware network, called PGNN, has special layers that do not care about this order.",
            "There are other coordinates, too. Newer networks, such as graph transformers, often use eigenvectors of a matrix of the graph.",
          ],
          draw(S) {
            const { P } = S,
              sh = S.io(S.e("b", 2) / 1);
            S.circ(230, 430, 62 * S.back(S.q(1, 0.5, 0.4)), P.orange, P.ink, 6);
            ["1", "0", "2"].forEach((v, i) =>
              S.cell(
                v,
                450 + (i === 0 ? S.lerp(0, 2, sh) : i === 2 ? S.lerp(2, 0, sh) : 1) * 100,
                430 - Math.sin(sh * S.PI) * (i === 1 ? 0 : i ? -60 : 60),
                90,
                96,
                { size: 46, hot: 1, hcol: [P.yellow, P.lilac, P.pink][i], q: S.q(1, 0.4, 1 + i * 0.3) },
              ),
            );
            S.lab("distances", 550, 530, { size: 36, col: P.mg, q: S.q(1, 0.4, 1.6) });
            S.arrow({ x: 550, y: 430, w: 300, h: 100, rad: 14 }, S.sBox(960, 430, 260, 150, 6), S.q("a", 0.5, 1));
            S.mach("GNN", 960, 430, 260, 150, { q: S.q("a", 0.5, 1.2), size: 56 });
            S.pill("any order, same answer: PGNN", 720, 680, { size: 42, fill: P.ink, q: S.q("c", 0.5, 1.4) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "If the label depends on the place, look alikes must be told apart",
            "Measure the steps to a few random anchors, or groups of anchors",
            "Add these distances to the features",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]If the label depends on the place, then nodes that look alike must be told apart. [b]Measure the steps to a few random anchors, or groups of anchors. [c]Add these distances to the features of each node.",
          ],
        },
      ],
    };
  })(),
);
