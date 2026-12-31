(window.BUILD=window.BUILD||{})["6.1"]={"say":["So far, our embeddings lived in a table, one column per node. Today that changes. Instead of looking the numbers up, we work them out, with a network that reads the graph.","These are graph neural networks, the heart of this course.","Why is a table not enough? Three reasons. One: it grows with the graph. A million nodes need a million columns, and the nodes share nothing. With a hundred numbers per node, that is a hundred million numbers to learn.","Two: new nodes. Somebody joins tomorrow, and has no column. You must train again.","Three: it ignores the facts. Age, text, or atom type: the table never looks at them.","Here is the new idea. The encoder is no longer a table. It is a network with several layers. The graph goes in, and every layer does a small calculation, guided by the edges.","At the end, every node has its embedding. It was calculated, not looked up.","So a new node is no problem. Run the same network, and its embedding comes out too.","With these embeddings, one network can do many jobs. Label a node. Predict a missing link. Find groups of nodes. Or compare whole graphs.","Why did we need something new? Normal networks were built for tidy data. A photo is a grid. Every pixel has a fixed place, and a neighbor on each side.","A graph has no fixed size, no first node, and no left or right. One node has two neighbors, another has two thousand.","So we need a network that works on any graph, in any order. In the next lesson, we refresh the basics of neural networks. Then we build one for graphs.","Three things to remember. A table grows with the graph, cannot handle new nodes, and ignores the facts. A graph neural network works the embedding out, layer by layer. And it has to work on any graph, in any order."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["w1",0,0],["a",0,0.3626],["b",1,0]],"g1":1},{"g0":2,"cues":[["a",2,0.1935],["w1",2,0.3318],["b",3,0],["c",4,0]],"g1":4},{"g0":5,"cues":[["a",5,0.3218],["b",6,0],["c",7,0]],"g1":7},{"g0":8,"cues":[["a",8,0.3869],["b",8,0.4891],["c",8,0.6642],["d",8,0.8248]],"g1":8},{"g0":9,"cues":[["a",9,0.4834],["b",10,0],["c",11,0]],"g1":11},{"g0":12,"cues":[["a",12,0.1215],["b",12,0.486],["c",12,0.785]],"g1":12}],"glyphs":["M347 338Q337 338 294 349T231 360Q211 360 197 356T174 346T162 335T155 324L153 320Q150 317 138 317Q117 317 117 325Q117 330 120 339Q133 378 163 406T229 440Q241 442 246 442Q271 442 291 425T329 392T367 375Q389 375 411 408T434 441Q435 442 449 442H462Q468 436 468 434Q468 430 463 420T449 399T432 377T418 358L411 349Q368 298 275 214T160 106L148 94L163 93Q185 93 227 82T290 71Q328 71 360 90T402 140Q406 149 409 151T424 153Q443 153 443 143Q443 138 442 134Q425 72 376 31T278 -11Q252 -11 232 6T193 40T155 57Q111 57 76 -3Q70 -11 59 -11H54H41Q35 -5 35 -2Q35 13 93 84Q132 129 225 214T340 322Q352 338 347 338Z","M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z","M740 435Q740 320 676 213T511 42T304 -22Q207 -22 138 35T51 201Q50 209 50 244Q50 346 98 438T227 601Q351 704 476 704Q514 704 524 703Q621 689 680 617T740 435ZM637 476Q637 565 591 615T476 665Q396 665 322 605Q242 542 200 428T157 216Q157 126 200 73T314 19Q404 19 485 98T608 313Q637 408 637 476Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M139 -249H137Q125 -249 119 -235V251L120 737Q130 750 139 750Q152 750 159 735V-235Q151 -249 141 -249H139Z","M52 648Q52 670 65 683H76Q118 680 181 680Q299 680 320 683H330Q336 677 336 674T334 656Q329 641 325 637H304Q282 635 274 635Q245 630 242 620Q242 618 271 369T301 118L374 235Q447 352 520 471T595 594Q599 601 599 609Q599 633 555 637Q537 637 537 648Q537 649 539 661Q542 675 545 679T558 683Q560 683 570 683T604 682T668 681Q737 681 755 683H762Q769 676 769 672Q769 655 760 640Q757 637 743 637Q730 636 719 635T698 630T682 623T670 615T660 608T652 599T645 592L452 282Q272 -9 266 -16Q263 -18 259 -21L241 -22H234Q216 -22 216 -15Q213 -9 177 305Q139 623 138 626Q133 637 76 637H59Q52 642 52 648Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z"],"math":{"$0":{"w":0.891,"h":0.442,"d":0.158,"p":[[0,1,1,0,0,0,0,0,468],[1,0.707,0.707,498,-150,0,0,0,467]],"b":{"0":[35,-158,828,442],"all":[35,-158,828,442]}},"$1":{"w":2.866,"h":0.75,"d":0.25,"p":[[2,1,1,0,0,0,0,0,740],[3,1,1,763,0,0,0,0,333],[4,1,1,1152,0,0,0,0,159],[5,1,1,1430,0,0,0,0,769],[4,1,1,2199,0,0,0,0,159],[6,1,1,2477,0,0,0,0,294]],"b":{"0":[50,-250,2771,750],"all":[50,-250,2771,750]}}},"symbols":[{"m":"$0","say":"z sub v","mean":"the embedding of node v","col":"#E0480E"},{"m":"$1","say":"grows with V","mean":"grows as fast as the number of nodes","col":"#2456F5"}],"words":[{"word":"shallow encoder","mean":"a table with one column of numbers per node"},{"word":"graph neural network (GNN)","mean":"a network that works out embeddings from the graph"},{"word":"parameters","mean":"the numbers a model has to learn"},{"word":"transductive","mean":"works only for the nodes it has seen in training"},{"word":"node features","mean":"what we know about a node, like age, text or atom type"},{"word":"deep encoder","mean":"works the embedding out, layer by layer"},{"word":"inductive","mean":"also works for nodes and graphs it has never seen"}]};
LESSON(
  (() => {
    return {
      id: "6.1",
      tex: {},
      symbols: [
        { tex: "z_v", col: "#E0480E", say: "z sub v", mean: "the embedding of node v" },
        { tex: "O(|V|)", col: "#2456F5", say: "grows with V", mean: "grows as fast as the number of nodes" },
      ],
      scenes: [
        {
          name: "Beyond the table",
          bg: "orange",
          open: {
            n: "6.1",
            t: "Graph neural|*networks*",
            sub: "From looking numbers up, to working them out",
            size: 116,
          },
          dot: [985, 720, 0.8],
          chips: [
            ["w1", "shallow encoder", "a table with one column of numbers per node"],
            ["b", "graph neural network (GNN)", "a network that works out embeddings from the graph"],
          ],
          say: [
            "[w1]So far, our embeddings lived in a table, one column per node. [a]Today that changes. Instead of looking the numbers up, we work them out, with a network that reads the graph.",
            "[b]These are graph neural networks, the heart of this course.",
          ],
          draw(S) {
            const { P } = S,
              k = S.q("a", 0.7);
            S.fade(1 - k, () =>
              S.mat(
                [
                  ["", "", "", ""],
                  ["", "", "", ""],
                  ["", "", "", ""],
                ],
                1270,
                420,
                96,
                96,
                {
                  q: (i, j) => S.q(1, 0.4, 0.6 + (i + j) * 0.06),
                  hot: (i, j) => 0.8,
                  hcol: (i, j) => [P.yellow, P.pink, P.sky, P.lilac][j],
                },
              ),
            );
            if (k > 0) {
              const a = { x: 1270, y: 250, r: 60 };
              const M = S.sBox(1270, 470, 330, 150, 6);
              S.arrow(S.sC(1270, 250, 60, 6), M, S.q("a", 0.5, 0.6));
              S.arrow(M, S.sBox(1270, 680, 260, 70, 6), S.q("a", 0.5, 1.2));
              S.net({ a: [1130, 215, ""], b: [1405, 210, ""], v: [1270, 250, ""] }, "a-v b-v", {
                at: "a",
                r: 38,
                rr: { v: 60 },
                col: { a: P.sky, b: P.sky, v: P.yellow },
              });
              S.mach("network", 1270, 470, 330, 150, { q: S.q("a", 0.5, 0.8) });
              S.vec([0.9, 0.3, 0.6, 0.2], 1270, 680, { dir: "h", w: 65, h: 70, q: S.q("a", 0.5, 1.4) });
            }
          },
        },
        {
          name: "Why the table is not enough",
          bg: "paper",
          t: [[1, "Three problems with *the table*"]],
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "parameters", "the numbers a model has to learn"],
            ["b", "transductive", "works only for the nodes it has seen in training"],
            ["c", "node features", "what we know about a node, like age, text or atom type"],
          ],
          say: [
            "Why is a table not enough? Three reasons. [a]One: it grows with the graph. [w1]A million nodes need a million columns, and the nodes share nothing. With a hundred numbers per node, that is a hundred million numbers to learn.",
            "[b]Two: new nodes. Somebody joins tomorrow, and has no column. You must train again.",
            "[c]Three: it ignores the facts. Age, text, or atom type: the table never looks at them.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "it grows",
                  "one column per node",
                  P.white,
                  () => {
                    const n = Math.floor(3 + S.cl(S.e("a", 0.8) / 2.4) * 9);
                    for (let i = 0; i < n; i++) {
                      S.rr(-150 + i * 25, -85, 22, 170, 6);
                      S.fill([P.orange, P.yellow, P.sky, P.pink][i % 4], P.ink, 4);
                    }
                  },
                ],
                [
                  "b",
                  "new nodes",
                  "no column yet",
                  P.white,
                  () => {
                    S.face("zoe", -70, 0, 80, { mood: "ask" });
                    S.rr(70, -85, 60, 170, 10);
                    S.c.setLineDash([12, 12]);
                    S.fill(null, P.orange, 6);
                    S.c.setLineDash([]);
                    S.txt("?", 100, 0, { size: 64, f: S.F.h });
                  },
                ],
                [
                  "c",
                  "the facts",
                  "never used",
                  P.white,
                  () => {
                    S.ico("doc", -105, 0, 56);
                    S.ico("music", 5, 0, 50);
                    S.ico("mol", 115, 0, 56);
                    S.poly(
                      [
                        [-170, 70],
                        [170, -70],
                      ],
                      { w: 14, col: P.mp, q: S.q("c", 0.5, 1.6) },
                    );
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "A deep encoder",
          bg: "blue",
          t: "A *deep* encoder",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "deep encoder", "works the embedding out, layer by layer"],
            ["c", "inductive", "also works for nodes and graphs it has never seen"],
          ],
          say: [
            "Here is the new idea. The encoder is no longer a table. [a]It is a network with several layers. The graph goes in, and every layer does a small calculation, guided by the edges.",
            "[b]At the end, every node has its embedding. It was calculated, not looked up.",
            "[c]So a new node is no problem. Run the same network, and its embedding comes out too.",
          ],
          draw(S) {
            const { P } = S,
              c = S.q("c", 0.5);
            S.net(
              { a: [190, 360, ""], b: [200, 580, ""], c: [330, 470, ""], d: [430, 340, ""], n: [420, 610, "new"] },
              "a-b a-c b-c c-d c~n",
              {
                r: 42,
                rr: { n: 50 },
                col: { a: P.yellow, b: P.pink, c: P.sky, d: P.lilac, n: P.orange },
                q: (k, i) => (k === "n" ? S.q("c", 0.5, 0.3) : S.q(1, 0.5, 0.4 + i * 0.08)),
                eq: (e, i) => (e === "c~n" ? S.q("c", 0.5, 0.7) : S.q(1, 0.5, 0.6)),
                hl: { "c~n": 1 },
              },
            );
            const B = [0, 1, 2].map((i) =>
              S.block("layer " + (i + 1), 640 + i * 165, 470, 125, 230, {
                q: S.q("a", 0.5, 0.3 + i * 0.5),
                col: S.mix(
                  P.white,
                  P.yellow,
                  S.win(["b", i * 0.3 - 0.9], ["b", i * 0.3 - 0.3], 0.2, 0.2) +
                    S.win(["c", 1.6 + i * 0.3], ["c", 2.2 + i * 0.3], 0.2, 0.2),
                ),
                size: 32,
              }),
            );
            S.arrow({ x: 400, y: 470, w: 120, h: 120, rad: 10 }, B[0], S.q("a", 0.5, 0.4));
            S.arrow(B[0], B[1], S.q("a", 0.4, 0.9));
            S.arrow(B[1], B[2], S.q("a", 0.4, 1.4));
            const V = [
              [0.9, 0.3, 0.6],
              [0.2, 0.8, 0.4],
              [0.5, 0.5, 0.9],
              [0.3, 0.9, 0.7],
            ];
            V.forEach((v, i) =>
              S.vec(v, 1140 + i * 82, 430, {
                w: 62,
                h: 62,
                q: S.q("b", 0.4, 0.3 + i * 0.15),
                col: [P.yellow, P.pink, P.blue, P.lilac][i],
              }),
            );
            S.arrow(B[2], S.sBox(1140, 470, 62, 186, 6), S.q("b", 0.4, 0.1));
            S.vec([0.7, 0.4, 0.8], 1180, 640, { dir: "h", w: 62, h: 62, q: S.q("c", 0.5, 2.6), col: P.orange });
          },
        },
        {
          name: "What it can do",
          bg: "yellow",
          t: "One network, *many jobs*",
          dot: [1400, 690, 0.8],
          say: [
            "With these embeddings, one network can do many jobs. [a]Label a node. [b]Predict a missing link. [c]Find groups of nodes. [d]Or compare whole graphs.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "label nodes",
                  "",
                  P.white,
                  () => {
                    S.circ(0, 0, 70, P.orange, P.ink, 6);
                    S.txt("?", 0, 0, { size: 80, f: S.F.h, col: P.white });
                  },
                ],
                [
                  "b",
                  "predict links",
                  "",
                  P.white,
                  () => {
                    const a = S.sC(-80, 0, 42, 6),
                      b = S.sC(80, 0, 42, 6);
                    S.link(a, b, { dash: [3, 18], w: 10, col: P.orange });
                    S.circ(-80, 0, 42, P.sky, P.ink, 6);
                    S.circ(80, 0, 42, P.sky, P.ink, 6);
                  },
                ],
                [
                  "c",
                  "find groups",
                  "",
                  P.white,
                  () => {
                    [
                      [-70, -50],
                      [-100, 20],
                      [-40, 20],
                    ].forEach((p) => S.circ(...p, 30, P.pink, P.ink, 5));
                    [
                      [70, -10],
                      [40, 60],
                      [100, 60],
                    ].forEach((p) => S.circ(...p, 30, P.blue, P.ink, 5));
                  },
                ],
                [
                  "d",
                  "compare graphs",
                  "",
                  P.white,
                  () => {
                    S.ico("mol", -65, 0, 54);
                    S.ico("mol", 70, 0, 54, { rot: 1 });
                  },
                ],
              ],
              { x0: 90, x1: 1290, y: 235, h: 440, ts: 36 },
            );
          },
        },
        {
          name: "Why it is hard",
          bg: "pink",
          t: "Why is this *hard?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Why did we need something new? Normal networks were built for tidy data. [a]A photo is a grid. Every pixel has a fixed place, and a neighbor on each side.",
            "[b]A graph has no fixed size, no first node, and no left or right. One node has two neighbors, another has two thousand.",
            "[c]So we need a network that works on any graph, in any order. In the next lesson, we refresh the basics of neural networks. Then we build one for graphs.",
          ],
          draw(S) {
            const { P } = S;
            for (let i = 0; i < 25; i++) {
              const x = 230 + (i % 5) * 70,
                y = 350 + Math.floor(i / 5) * 70,
                q = S.q("a", 0.35, 0.1 + ((i % 5) + Math.floor(i / 5)) * 0.07);
              S.at(
                x,
                y,
                () => {
                  S.rr(-31, -31, 62, 62, 10);
                  S.fill([P.yellow, P.orange, P.pink, "#FFE9B8"][(i * 7) % 4], P.ink, 4);
                },
                { k: S.back(q) },
              );
            }
            S.pill("photo: a tidy grid", 370, 745, { size: 36, fill: P.ink, q: S.q("a", 0.5, 1) });
            const m = (i, s) => Math.sin(S.t * 1.1 + i * 1.7 + s) * 9,
              N = {},
              R = [
                [760, 380],
                [930, 310],
                [900, 520],
                [1080, 430],
                [800, 640],
                [1040, 640],
                [1190, 320],
              ];
            R.forEach((p, i) => (N["n" + i] = [p[0] + m(i, 0), p[1] + m(i, 2), ""]));
            S.net(N, "n0-n1 n0-n2 n1-n2 n1-n3 n2-n3 n2-n4 n2-n5 n3-n6 n3-n5", {
              at: "b",
              r: 38,
              col: (k) => [P.sky, P.lilac, P.yellow, P.pink][k[1] % 4],
            });
            S.pill("graph: any size, any order", 960, 745, { size: 36, q: S.q("b", 0.5, 1) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A table cannot grow, cannot meet new nodes, and ignores the facts",
            "A graph neural network works the embedding out, layer by layer",
            "It has to work on any graph, in any order",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A table grows with the graph, cannot handle new nodes, and ignores the facts. [b]A graph neural network works the embedding out, layer by layer. [c]And it has to work on any graph, in any order.",
          ],
        },
      ],
    };
  })(),
);
