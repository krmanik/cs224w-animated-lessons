(window.BUILD=window.BUILD||{})["14.2"]={"say":["What is the simplest recipe for a graph? Take some nodes. Then, for every pair, flip a coin. Heads: draw an edge. Tails: no edge. That is all. This model is named after two mathematicians, Erdős and Rényi.","The recipe has two numbers. *n* is the number of nodes, and *p* is the chance of an edge. Run it three times with ten nodes and a chance of one in six, and you get three different graphs. But on average, they behave alike. There is also a sister recipe. It fixes the number of edges instead, and places them at random.","How many links does a node get? There are *n* minus one others, and we choose which *k* of them it is linked to. Those *k* coins came up heads. All the other coins came up tails.","With ten nodes and one in six, nineteen percent of the nodes have no link at all, and thirty five percent have one. Then it falls quickly. The average is nine times one sixth: one and a half. This shape is called the binomial distribution.","Now something surprising. Turn the chance up slowly. At first, there are only tiny pieces. But when the average degree passes one, a giant piece appears, almost at once. It soon holds most of the nodes. So one link per person, on average, is the tipping point.","Compare it with the chat network from the last lesson. Same number of people, same average degree. The distances are short in both. Good. Both have a giant piece. Good.","But the clustering is hopeless. In the real network, it is zero point one one. In the coin flip graph, my friends know each other only by pure chance, about eight in a hundred million. It is just the average degree, divided by the number of people. And the degrees are wrong as well: there are no stars, everybody is close to the average.","Why are the ways so short, even in a random graph? Say everybody has fourteen friends. One step reaches fourteen people. Two steps reach about fourteen times fourteen. That is almost two hundred.","Each step multiplies by fourteen, as long as you rarely meet somebody twice. This is called expansion. After seven steps, it is already more than a hundred million people.","So the number of steps grows very slowly, like a logarithm. If the network becomes ten times bigger, you need less than one more step.","So real networks are not random. Is the model useless? Not at all. It is a ruler. We hold it next to a real network, and see at once what is special. Here, the special thing is the clustering.","And the simple model teaches us which things come for free. Short distances come for free. Clustering does not. Somebody has to explain it. We try that in the next lesson.","Three things to remember. Flip a coin for every pair of nodes. That is the whole recipe. When the average degree passes one, a giant piece appears. The distances are short, but the clustering and the stars are missing."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.2829],["w1",0,0.6976]],"g1":0},{"g0":1,"cues":[["w1",1,0],["a",1,0.2739],["w2",1,0.6975]],"g1":1},{"g0":2,"cues":[["a",2,0.186],["b",2,0.6337],["c",2,0.8023],["d",3,0],["w1",3,0.8033]],"g1":3},{"g0":4,"cues":[["a",4,0.1],["b",4,0.35],["w1",4,0.5038],["c",4,0.7808],["w2",4,0.9192]],"g1":4},{"g0":5,"cues":[["a",5,0.5893],["b",5,0.8214],["c",6,0],["d",6,0.7367]],"g1":6},{"g0":7,"cues":[["a",7,0.2615],["b",8,0],["c",8,0.6023],["d",9,0]],"g1":9},{"g0":10,"cues":[["a",10,0.349],["b",11,0]],"g1":11},{"g0":12,"cues":[["a",12,0.1193],["b",12,0.4083],["c",12,0.6789]],"g1":12}],"glyphs":["M287 628Q287 635 230 637Q206 637 199 638T192 648Q192 649 194 659Q200 679 203 681T397 683Q587 682 600 680Q664 669 707 631T751 530Q751 453 685 389Q616 321 507 303Q500 302 402 301H307L277 182Q247 66 247 59Q247 55 248 54T255 50T272 48T305 46H336Q342 37 342 35Q342 19 335 5Q330 0 319 0Q316 0 282 1T182 2Q120 2 87 2T51 1Q33 1 33 11Q33 13 36 25Q40 41 44 43T67 46Q94 46 127 49Q141 52 146 61Q149 65 218 339T287 628ZM645 554Q645 567 643 575T634 597T609 619T560 635Q553 636 480 637Q463 637 445 637T416 636T404 636Q391 635 386 627Q384 621 367 550T332 412T314 344Q314 342 395 342H407H430Q542 342 590 392Q617 419 631 471T645 554Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M121 647Q121 657 125 670T137 683Q138 683 209 688T282 694Q294 694 294 686Q294 679 244 477Q194 279 194 272Q213 282 223 291Q247 309 292 354T362 415Q402 442 438 442Q468 442 485 423T503 369Q503 344 496 327T477 302T456 291T438 288Q418 288 406 299T394 328Q394 353 410 369T442 390L458 393Q446 405 434 405H430Q398 402 367 380T294 316T228 255Q230 254 243 252T267 246T293 238T320 224T342 206T359 180T365 147Q365 130 360 106T354 66Q354 26 381 26Q429 26 459 145Q461 153 479 153H483Q499 153 499 144Q499 139 496 130Q455 -11 378 -11Q333 -11 305 15T277 90Q277 108 280 121T283 145Q283 167 269 183T234 206T200 217T182 220H180Q168 178 159 139T145 81T136 44T129 20T122 7T111 -2Q98 -11 83 -11Q66 -11 57 -1T48 16Q48 26 85 176T158 471L195 616Q196 629 188 632T149 637H144Q134 637 131 637T124 640T121 647Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M701 -940Q701 -943 695 -949H664Q662 -947 636 -922T591 -879T537 -818T475 -737T412 -636T350 -511T295 -362T250 -186T221 17T209 251Q209 962 573 1361Q596 1386 616 1405T649 1437T664 1450H695Q701 1444 701 1441Q701 1436 681 1415T629 1356T557 1261T476 1118T400 927T340 675T308 359Q306 321 306 250Q306 -139 400 -430T690 -924Q701 -936 701 -940Z","M21 287Q22 293 24 303T36 341T56 388T89 425T135 442Q171 442 195 424T225 390T231 369Q231 367 232 367L243 378Q304 442 382 442Q436 442 469 415T503 336T465 179T427 52Q427 26 444 26Q450 26 453 27Q482 32 505 65T540 145Q542 153 560 153Q580 153 580 145Q580 144 576 130Q568 101 554 73T508 17T439 -10Q392 -10 371 17T350 73Q350 92 386 193T423 345Q423 404 379 404H374Q288 404 229 303L222 291L189 157Q156 26 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 112 180T152 343Q153 348 153 366Q153 405 129 405Q91 405 66 305Q60 285 60 284Q58 278 41 278H27Q21 284 21 287Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M34 1438Q34 1446 37 1448T50 1450H56H71Q73 1448 99 1423T144 1380T198 1319T260 1238T323 1137T385 1013T440 864T485 688T514 485T526 251Q526 134 519 53Q472 -519 162 -860Q139 -885 119 -904T86 -936T71 -949H56Q43 -949 39 -947T34 -937Q88 -883 140 -813Q428 -430 428 251Q428 453 402 628T338 922T245 1146T145 1309T46 1425Q44 1427 42 1429T39 1433T36 1436L34 1438Z","M23 287Q24 290 25 295T30 317T40 348T55 381T75 411T101 433T134 442Q209 442 230 378L240 387Q302 442 358 442Q423 442 460 395T497 281Q497 173 421 82T249 -10Q227 -10 210 -4Q199 1 187 11T168 28L161 36Q160 35 139 -51T118 -138Q118 -144 126 -145T163 -148H188Q194 -155 194 -157T191 -175Q188 -187 185 -190T172 -194Q170 -194 161 -194T127 -193T65 -192Q-5 -192 -24 -194H-32Q-39 -187 -39 -183Q-37 -156 -26 -148H-6Q28 -147 33 -136Q36 -130 94 103T155 350Q156 355 156 364Q156 405 131 405Q109 405 94 377T71 316T59 280Q57 278 43 278H29Q23 284 23 287ZM178 102Q200 26 252 26Q282 26 310 49T356 107Q374 141 392 215T411 325V331Q411 405 350 405Q339 405 328 402T306 393T286 380T269 365T254 350T243 336T235 326L232 322Q232 321 229 308T218 264T204 212Q178 106 178 102Z"],"math":{"b":{"w":14.744,"h":1.45,"d":0.95,"p":[[0,1,1,0,0,1,0,0,751],[1,1,1,751,0,1,0,0,333],[2,1,1,1140,0,1,0,0,503],[3,1,1,1661,0,1,0,0,294],[4,1,1,2606,0,2,0,0,722],[5,1,1,3940,0,3,0,0,701],[6,1,1,4676,676,3,0,0,580],[7,1,1,5498,676,3,0,0,694],[8,1,1,6498,676,3,0,0,427],[2,1,1,5576,-686,3,0,0,503],[9,1,1,6998,0,3,0,0,526],[10,1,1,8012,0,4,0,0,497],[2,0.707,0.707,8548,413,4,0,0,503],[1,1,1,9244,0,5,0,0,333],[8,1,1,9633,0,5,0,0,427],[7,1,1,10356,0,5,0,0,694],[10,1,1,11356,0,5,0,0,497],[3,1,1,11859,0,5,0,0,294],[6,0.707,0.707,12448,413,5,0,0,580],[7,0.707,0.707,12872,413,5,0,0,694],[8,0.707,0.707,13422,413,5,0,0,427],[7,0.707,0.707,13776,413,5,0,0,694],[2,0.707,0.707,14326,413,5,0,0,503]],"b":{"1":[33,-250,1955,750],"2":[2662,133,3328,367],"3":[4149,-949,7524,1450],"4":[7973,-194,8904,904],"5":[9338,-250,14681,904],"all":[33,-949,14681,1450]}},"$0":{"w":0.6,"h":0.442,"d":0.011,"p":[[6,1,1,0,0,0,0,0,580]],"b":{"0":[21,-11,580,442],"all":[21,-11,580,442]}},"$1":{"w":0.503,"h":0.442,"d":0.194,"p":[[10,1,1,0,0,0,0,0,497]],"b":{"0":[-39,-194,497,442],"all":[-39,-194,497,442]}},"$2":{"w":2.05,"h":0.75,"d":0.25,"p":[[0,1,1,0,0,0,0,0,751],[1,1,1,751,0,0,0,0,333],[2,1,1,1140,0,0,0,0,503],[3,1,1,1661,0,0,0,0,294]],"b":{"0":[33,-250,1955,750],"all":[33,-250,1955,750]}},"$3":{"w":3.794,"h":1.45,"d":0.95,"p":[[5,1,1,0,0,0,0,0,701],[6,1,1,736,676,0,0,0,580],[7,1,1,1558,676,0,0,0,694],[8,1,1,2558,676,0,0,0,427],[2,1,1,1637,-686,0,0,0,503],[9,1,1,3058,0,0,0,0,526]],"b":{"0":[209,-949,3584,1450],"all":[209,-949,3584,1450]}}},"symbols":[{"m":"$0","say":"n","mean":"the number of nodes","col":"#2456F5"},{"m":"$1","say":"p","mean":"the chance of an edge between any two nodes","col":"#E0480E"},{"m":"$2","say":"P of k","mean":"the share of nodes with k edges","col":"#E0480E"},{"m":"$3","say":"n minus one, choose k","mean":"in how many ways you can pick k out of the n minus one others","col":"#7A45E6"}],"words":[{"word":"Erdős–Rényi graph","mean":"a random graph: one coin flip for every pair of nodes"},{"word":"G(n, p)","mean":"n nodes, and every edge appears with chance p"},{"word":"G(n, m)","mean":"n nodes and exactly m edges, placed at random"},{"word":"binomial distribution","mean":"how many heads you get from many coin flips"},{"word":"giant component","mean":"one piece that holds most of the nodes"},{"word":"phase transition","mean":"a sudden change when a number passes a limit"},{"word":"expansion","mean":"each step reaches many more nodes than the step before"},{"word":"logarithm","mean":"how often you must multiply to reach a number"}]};
LESSON(
  (() => {
    return {
      id: "14.2",
      tex: { b: "\\t1{P(k)}\\;\\t2{=}\\;\\t3{\\binom{n-1}{k}}\\;\\t4{p^{k}}\\;\\t5{(1-p)^{\\,n-1-k}}" },
      symbols: [
        { tex: "n", col: "#2456F5", say: "n", mean: "the number of nodes" },
        { tex: "p", col: "#E0480E", say: "p", mean: "the chance of an edge between any two nodes" },
        { tex: "P(k)", col: "#E0480E", say: "P of k", mean: "the share of nodes with k edges" },
        {
          tex: "\\binom{n-1}{k}",
          col: "#7A45E6",
          say: "n minus one, choose k",
          mean: "in how many ways you can pick k out of the n minus one others",
        },
      ],
      scenes: [
        {
          name: "The coin flip graph",
          bg: "lilac",
          open: { n: "14.2", t: "Graphs made|*by coin flips*", sub: "The Erdős–Rényi random graph", size: 112 },
          dot: [985, 720, 0.8],
          chips: [["w1", "Erdős–Rényi graph", "a random graph: one coin flip for every pair of nodes"]],
          say: [
            "What is the simplest recipe for a graph? Take some nodes. [a]Then, for every pair, flip a coin. Heads: draw an edge. Tails: no edge. That is all. [w1]This model is named after two mathematicians, Erdős and Rényi.",
          ],
          draw(S) {
            const { P } = S,
              n = 7,
              N = [],
              E = [];
            for (let i = 0; i < n; i++)
              N.push([
                1285 + Math.cos((i / n) * S.PI * 2 - 1.57) * 185,
                420 + Math.sin((i / n) * S.PI * 2 - 1.57) * 185,
              ]);
            for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) E.push([j, i]);
            const on = [1, 4, 5, 9, 11, 14, 16, 19],
              t = S.e("a", 0.4) / 0.32;
            E.forEach(([a, b], i) => {
              const u = S.cl(t - i);
              if (S.on("a", 0.4) && u > 0 && u < 1)
                S.link(S.sC(...N[a], 44, 6), S.sC(...N[b], 44, 6), { w: 6, dash: [3, 16], col: P.cream, id: "t" });
              if (on.includes(i))
                S.link(S.sC(...N[a], 44, 6), S.sC(...N[b], 44, 6), {
                  w: 8,
                  q: S.on("a") ? S.cl((t - i - 0.6) * 2.5) : 0,
                  id: "e" + i,
                });
            });
            N.forEach((p, i) => S.circ(...p, 44 * S.back(S.q(1, 0.4, 0.4 + i * 0.08)), P.yellow, P.ink, 6));
          },
        },
        {
          name: "Same recipe, different graphs",
          bg: "yellow",
          t: "Same recipe, *different graphs*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "G(n, p)", "n nodes, and every edge appears with chance p"],
            ["w2", "G(n, m)", "n nodes and exactly m edges, placed at random"],
          ],
          say: [
            "[w1]The recipe has two numbers. {*n*|n} is the number of nodes, and {*p*|p} is the chance of an edge. [a]Run it three times with ten nodes and a chance of one in six, and you get three different graphs. But on average, they behave alike. [w2]There is also a sister recipe. It fixes the number of edges instead, and places them at random.",
          ],
          draw(S) {
            const { P } = S;
            const R = (s) => () => {
              let x = s;
              return ((x = (x * 16807) % 2147483647), (x - 1) / 2147483646);
            };
            const g = (seed) => () => {
              let x = seed;
              const r = () => ((x = (x * 16807) % 2147483647), (x - 1) / 2147483646),
                N = [...Array(10).keys()].map((i) => [
                  Math.cos((i / 10) * S.PI * 2) * 120,
                  Math.sin((i / 10) * S.PI * 2) * 105,
                ]);
              for (let i = 0; i < 10; i++)
                for (let j = 0; j < i; j++)
                  if (r() < 1 / 6) S.link(S.sC(...N[i], 20, 5), S.sC(...N[j], 20, 5), { w: 6 });
              N.forEach((p) => S.circ(...p, 20, P.orange, P.ink, 5));
            };
            S.side(
              [
                [["a", 0.2], "try 1", "10 nodes, p = 1/6", P.white, g(1234)],
                [["a", 0.9], "try 2", "10 nodes, p = 1/6", P.white, g(777)],
                [["a", 1.6], "try 3", "10 nodes, p = 1/6", P.white, g(4021)],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "The degrees",
          bg: "blue",
          t: "How many links *does a node get?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "binomial distribution", "how many heads you get from many coin flips"]],
          say: [
            "How many links does a node get? [a]There are {*n*|n} minus one others, and we choose which {*k*|k} of them it is linked to. [b]Those {*k*|k} coins came up heads. [c]All the other coins came up tails.",
            "[d]With ten nodes and one in six, nineteen percent of the nodes have no link at all, and thirty five percent have one. Then it falls quickly. The average is nine times one sixth: one and a half. [w1]This shape is called the binomial distribution.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("b", {
              x: 750,
              y: S.lerp(440, 322, u),
              z: S.lerp(135, 80, u),
              ly: S.lerp(660, 410, u),
              cols: { 1: P.mo, 3: P.ml, 4: P.mb, 5: P.mp },
              st: [
                ["a", [3], "which k of the others?", P.ml],
                ["b", [4], "k heads", P.blue],
                ["c", [5], "the rest are tails", P.mp],
                ["d", null],
              ],
            });
            if (S.on("d")) {
              const V = [0.194, 0.349, 0.279, 0.13, 0.039, 0.008];
              S.poly(
                [
                  [210, 720],
                  [1010, 720],
                ],
                { w: 6, q: S.q("d", 0.4, 0.4) },
              );
              S.show(["d", 0.5], null, () =>
                V.forEach((v, i) =>
                  S.bar(280 + i * 130, 720, 86, 280, (v / 0.38) * S.q("d", 0.7, 0.8 + i * 0.4), {
                    fill: i === 1 ? P.orange : P.sky,
                    val: Math.round(v * 100) + "%",
                    label: String(i),
                  }),
                ),
              );
              S.lab("links", 1080, 757, { size: 34, col: P.mg, q: S.q("d", 0.4, 0.6) });
            }
          },
        },
        {
          name: "The giant appears",
          bg: "pink",
          t: "Suddenly, *a giant appears*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "giant component", "one piece that holds most of the nodes"],
            ["w2", "phase transition", "a sudden change when a number passes a limit"],
          ],
          say: [
            "Now something surprising. [a]Turn the chance up slowly. At first, there are only tiny pieces. [b]But when the average degree passes one, [w1]a giant piece appears, almost at once. It soon holds most of the nodes. [c]So one link per person, on average, [w2]is the tipping point.",
          ],
          draw(S) {
            const { P } = S;
            const n = 60;
            if (!S.gz) {
              let x = 99;
              const r = () => ((x = (x * 16807) % 2147483647), (x - 1) / 2147483646),
                p = [],
                E = [];
              for (let i = 0; i < n; i++) {
                const a = i * 2.39996,
                  d = Math.sqrt(i + 0.5) * 32;
                p.push([460 + Math.cos(a) * d * 1.25, 480 + Math.sin(a) * d * 0.95]);
              }
              const all = [];
              for (let i = 0; i < n; i++)
                for (let j = 0; j < i; j++)
                  all.push([i, j, r() + Math.max(0, Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1]) - 170) * 0.01]);
              all.sort((a, b) => a[2] - b[2]);
              S.gz = { p, all };
            }
            const { p, all } = S.gz,
              d = S.key(
                [
                  [1, 0],
                  ["a", 0.8],
                  ["b", 1.9],
                ],
                3.4,
              ),
              m = Math.floor((d * n) / 2),
              par = [...Array(n).keys()],
              f = (i) => (par[i] === i ? i : (par[i] = f(par[i])));
            for (let i = 0; i < m; i++) par[f(all[i][0])] = f(all[i][1]);
            const c = {};
            for (let i = 0; i < n; i++) c[f(i)] = (c[f(i)] || 0) + 1;
            const big = +Object.keys(c).sort((a, b) => c[b] - c[a])[0],
              g = S.cl((d - 0.95) * 4);
            for (let i = 0; i < m; i++) {
              const [a, b] = all[i];
              S.poly([p[a], p[b]], { w: 6, col: f(a) === big ? S.mix(P.ink, P.orange, g) : P.ink });
            }
            p.forEach((q, i) =>
              S.circ(
                ...q,
                15 * S.back(S.q(1, 0.4, 0.3 + i * 0.01)),
                f(i) === big ? S.mix(P.sky, P.orange, g) : P.sky,
                P.ink,
                4,
              ),
            );
            S.pill("average degree " + d.toFixed(1), 1150, 330, { size: 44, fill: P.ink, q: S.q(1, 0.5, 1) });
            S.pill("biggest: " + c[big] + " of 60", 1150, 435, { size: 44, q: S.q("a", 0.5, 0.6) });
          },
        },
        {
          name: "Is it like real life?",
          bg: "blue",
          t: "Is it *like real life?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Compare it with the chat network from the last lesson. Same number of people, same average degree. [a]The distances are short in both. Good. [b]Both have a giant piece. Good.",
            "[c]But the clustering is hopeless. In the real network, it is zero point one one. In the coin flip graph, my friends know each other only by pure chance, about eight in a hundred million. It is just the average degree, divided by the number of people. [d]And the degrees are wrong as well: there are no stars, everybody is close to the average.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["short distances", "a", 1, 1],
              ["a giant piece", "b", 1, 1],
              ["clustering", "c", 1, 0],
              ["degrees", "d", 1, 0],
            ].forEach(([t, c, a, b], i) => {
              const y = 355 + i * 108;
              S.lab(t, 370, y, { size: 44, q: S.q(c, 0.4, 0.1) });
              [a, b].forEach((v, j) => {
                const q = S.q(c, 0.4, 0.6 + j * 0.8);
                S.at(
                  760 + j * 300,
                  y,
                  () => {
                    S.rr(-120, -40, 240, 80, 20);
                    S.fill(v ? "#DCEBFF" : "#FFE0EA", P.ink, 5);
                    S.ico(v ? "check" : "cross", 0, 0, 25);
                  },
                  { k: S.back(q), a: S.cl(q * 3) },
                );
              });
            });
            S.lab("real", 760, 265, { size: 44, q: S.q(1, 0.4, 1) });
            S.lab("coin flips", 1060, 265, { size: 44, q: S.q(1, 0.4, 1.4) });
          },
        },
        {
          name: "Why the ways are short",
          bg: "lilac",
          t: "Why are the ways so *short?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["b", "expansion", "each step reaches many more nodes than the step before"],
            ["d", "logarithm", "how often you must multiply to reach a number"],
          ],
          say: [
            "Why are the ways so short, even in a random graph? [a]Say everybody has fourteen friends. One step reaches fourteen people. Two steps reach about fourteen times fourteen. That is almost two hundred.",
            "[b]Each step multiplies by fourteen, as long as you rarely meet somebody twice. This is called expansion. [c]After seven steps, it is already more than a hundred million people.",
            "[d]So the number of steps grows very slowly, like a logarithm. If the network becomes ten times bigger, you need less than one more step.",
          ],
          draw(S) {
            const { P } = S,
              V = ["14", "196", "2,744", "38,416", "537,824", "7.5 million", "105 million"];
            V.forEach((v, i) => {
              const y = 262 + i * 68,
                q =
                  i < 2 ? S.q("a", 0.5, 1.6 + i * 2.6) : S.q(i < 6 ? "b" : "c", 0.5, i < 6 ? 0.4 + (i - 2) * 0.7 : 0.6);
              S.lab(i + 1 + (i ? " steps" : " step"), 230, y, { size: 38, q });
              if (q > 0) {
                S.c.save();
                S.c.globalAlpha *= Math.min(1, q * 2);
                S.rr(330, y - 23, 60 + 78 * i * S.io(q), 46, 14);
                S.fill(i === 6 ? P.orange : P.sky, P.ink, 5);
                S.c.restore();
              }
              S.lab(v, 330 + 60 + 78 * i + 24, y, { size: 38, al: "l", q });
            });
            S.pill("× 14 each step", 1180, 330, { size: 44, fill: P.blue, q: S.q("b", 0.5, 0.3) });
            S.pill("10 times bigger: +1 step at most", 1150, 440, { size: 36, fill: P.ink, q: S.q("d", 0.5, 4) });
          },
        },
        {
          name: "So, is it useless?",
          bg: "yellow",
          t: "So what is it *good for?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "So real networks are not random. Is the model useless? Not at all. [a]It is a ruler. We hold it next to a real network, and see at once what is special. Here, the special thing is the clustering.",
            "[b]And the simple model teaches us which things come for free. Short distances come for free. Clustering does not. Somebody has to explain it. We try that in the next lesson.",
          ],
          draw(S) {
            const { P } = S,
              V = [
                ["distance", 0.5, 0.55],
                ["giant", 0.95, 0.97],
                ["clustering", 0.62, 0.015],
              ];
            S.poly(
              [
                [190, 680],
                [1130, 680],
              ],
              { w: 6, q: S.q(1, 0.5, 0.5) },
            );
            V.forEach(([t, a, b], i) => {
              const x = 330 + i * 300;
              S.bar(x - 52, 680, 90, 380, a * S.q("a", 0.7, 0.4 + i * 0.4), { fill: P.blue, label: "" });
              S.bar(x + 52, 680, 90, 380, b * S.q("a", 0.7, 0.8 + i * 0.4), { fill: P.yellow, label: "" });
              S.lab(t, x, 725, { size: 40, q: S.q(1, 0.4, 0.8 + i * 0.1) });
            });
            S.pill("real", 1240, 300, { size: 40, fill: P.blue, q: S.q("a", 0.4, 0.6) });
            S.pill("coin flips", 1240, 385, { size: 40, fill: P.yellow, q: S.q("a", 0.4, 0.9) });
            S.lab("a sketch, not to scale", 660, 772, { size: 26, col: P.mg, q: S.q("a", 0.4, 1) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Flip a coin for every pair of nodes. That is the whole recipe",
            "When the average degree passes one, a giant piece appears",
            "Distances are short, but clustering and stars are missing",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Flip a coin for every pair of nodes. That is the whole recipe. [b]When the average degree passes one, a giant piece appears. [c]The distances are short, but the clustering and the stars are missing.",
          ],
        },
      ],
    };
  })(),
);
