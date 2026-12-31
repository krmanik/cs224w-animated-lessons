(window.BUILD=window.BUILD||{})["17.2"]={"say":["You want to know which phone to buy. Do you ask everybody you know, and everybody they know? No. You ask two or three friends, and that is good enough. Large graph neural networks do exactly the same.","Here is a useful fact. To compute the embedding of one node, we do not need the full graph. With two layers, we need its neighbors, and their neighbors. Nothing else. The rest of the graph can stay on the disk.","So a batch works like this: pick a few nodes. For each of them, cut out its own small area, and put only this on the fast chip.","There is a problem. The area grows very fast. If everybody has one hundred friends, then one step gives one hundred. Two steps: ten thousand. Three steps: one million! All that, for a single node.","And some nodes are hubs, like a star with millions of followers. Hit one of them, and the area explodes at once.","The idea of GraphSAGE: do not listen to everybody. In each step, keep at most a few random neighbors, and drop the rest.","Here we keep two. The orange node has three neighbors: keep two, drop one. Each of those has three neighbors of its own: again keep two, and drop one.","Now there are two times two, four leaves, instead of nine. In the next round we draw again, so over time, everybody gets heard.","Let us count. In the first step we keep at most S one neighbors. For each of them, at most S two in the second step, and so on. Multiply, and you have the largest possible number of leaves.","With ten in each of three steps, that is one thousand, and not one million. Much better. But each new layer still makes it ten times larger.","Two things to decide. How many should we keep? Few neighbors: fast, but the answer jumps around from draw to draw. That is called a high variance. Many neighbors: steady, but slow.","And whom do we keep? Purely random is quick, but often picks unimportant nodes. It is better to take short random walks from our node, always starting again, and to keep the neighbors that we visit most often.","Three things to remember. One node needs only its own area, not the full graph. The area explodes, so we keep at most a few neighbors in each step. Few are fast, but jumpy. Random walks help to pick the important ones."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.485]],"g1":0},{"g0":1,"cues":[["a",1,0.4381],["b",2,0]],"g1":2},{"g0":3,"cues":[["w1",3,0.102],["a",3,0.2347],["b",3,0.5969],["c",3,0.7245],["d",4,0]],"g1":4},{"g0":5,"cues":[["w1",5,0.425],["a",6,0],["b",7,0]],"g1":7},{"g0":8,"cues":[["a",8,0.0741],["b",8,0.3439],["c",8,0.6772],["d",9,0]],"g1":9},{"g0":10,"cues":[["a",10,0.2611],["w1",10,0.6389],["b",10,0.8167],["c",11,0],["w2",11,0.3828]],"g1":11},{"g0":12,"cues":[["a",12,0.1193],["b",12,0.367],["c",12,0.6789]],"g1":12}],"glyphs":["M42 46H56Q95 46 103 60V68Q103 77 103 91T103 124T104 167T104 217T104 272T104 329Q104 366 104 407T104 482T104 542T103 586T103 603Q100 622 89 628T44 637H26V660Q26 683 28 683L38 684Q48 685 67 686T104 688Q121 689 141 690T171 693T182 694H185V379Q185 62 186 60Q190 52 198 49Q219 46 247 46H263V0H255L232 1Q209 2 183 2T145 3T107 3T57 1L34 0H26V46H42Z","M28 218Q28 273 48 318T98 391T163 433T229 448Q282 448 320 430T378 380T406 316T415 245Q415 238 408 231H126V216Q126 68 226 36Q246 30 270 30Q312 30 342 62Q359 79 369 104L379 128Q382 131 395 131H398Q415 131 415 121Q415 117 412 108Q393 53 349 21T250 -11Q155 -11 92 58T28 218ZM333 275Q322 403 238 411H236Q228 411 220 410T195 402T166 381T143 340T127 274V267H333V275Z","M137 305T115 305T78 320T63 359Q63 394 97 421T218 448Q291 448 336 416T396 340Q401 326 401 309T402 194V124Q402 76 407 58T428 40Q443 40 448 56T453 109V145H493V106Q492 66 490 59Q481 29 455 12T400 -6T353 12T329 54V58L327 55Q325 52 322 49T314 40T302 29T287 17T269 6T247 -2T221 -8T190 -11Q130 -11 82 20T34 107Q34 128 41 147T68 188T116 225T194 253T304 268H318V290Q318 324 312 340Q290 411 215 411Q197 411 181 410T156 406T148 403Q170 388 170 359Q170 334 154 320ZM126 106Q126 75 150 51T209 26Q247 26 276 49T315 109Q317 116 318 175Q318 233 317 233Q309 233 296 232T251 223T193 203T147 166T126 106Z","M338 431Q344 429 422 429Q479 429 503 431H508V385H497Q439 381 423 345Q421 341 356 172T288 -2Q283 -11 263 -11Q244 -11 239 -2Q99 359 98 364Q93 378 82 381T43 385H19V431H25L33 430Q41 430 53 430T79 430T104 429T122 428Q217 428 232 431H240V385H226Q187 384 184 370Q184 366 235 234L286 102L377 341V349Q377 363 367 372T349 383T335 385H331V431H338Z","M295 316Q295 356 268 385T190 414Q154 414 128 401Q98 382 98 349Q97 344 98 336T114 312T157 287Q175 282 201 278T245 269T277 256Q294 248 310 236T342 195T359 133Q359 71 321 31T198 -10H190Q138 -10 94 26L86 19L77 10Q71 4 65 -1L54 -11H46H42Q39 -11 33 -5V74V132Q33 153 35 157T45 162H54Q66 162 70 158T75 146T82 119T101 77Q136 26 198 26Q295 26 295 104Q295 133 277 151Q257 175 194 187T111 210Q75 227 54 256T33 318Q33 357 50 384T93 424T143 442T187 447H198Q238 447 268 432L283 424L292 431Q302 440 314 448H322H326Q329 448 335 442V310L329 304H301Q295 310 295 316Z","M674 636Q682 636 688 630T694 615T687 601Q686 600 417 472L151 346L399 228Q687 92 691 87Q694 81 694 76Q694 58 676 56H670L382 192Q92 329 90 331Q83 336 83 348Q84 359 96 365Q104 369 382 500T665 634Q669 636 674 636ZM84 -118Q84 -108 99 -98H678Q694 -104 694 -118Q694 -130 679 -138H98Q84 -131 84 -118Z","M308 24Q367 24 416 76T466 197Q466 260 414 284Q308 311 278 321T236 341Q176 383 176 462Q176 523 208 573T273 648Q302 673 343 688T407 704H418H425Q521 704 564 640Q565 640 577 653T603 682T623 704Q624 704 627 704T632 705Q645 705 645 698T617 577T585 459T569 456Q549 456 549 465Q549 471 550 475Q550 478 551 494T553 520Q553 554 544 579T526 616T501 641Q465 662 419 662Q362 662 313 616T263 510Q263 480 278 458T319 427Q323 425 389 408T456 390Q490 379 522 342T554 242Q554 216 546 186Q541 164 528 137T492 78T426 18T332 -20Q320 -22 298 -22Q199 -22 144 33L134 44L106 13Q83 -14 78 -18T65 -22Q52 -22 52 -14Q52 -11 110 221Q112 227 130 227H143Q149 221 149 216Q149 214 148 207T144 186T142 153Q144 114 160 87T203 47T255 29T308 24Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M630 29Q630 9 609 9Q604 9 587 25T493 118L389 222L284 117Q178 13 175 11Q171 9 168 9Q160 9 154 15T147 29Q147 36 161 51T255 146L359 250L255 354Q174 435 161 449T147 471Q147 480 153 485T168 490Q173 490 175 489Q178 487 284 383L389 278L493 382Q570 459 587 475T609 491Q630 491 630 471Q630 464 620 453T522 355L418 250L522 145Q606 61 618 48T630 29Z","M109 429Q82 429 66 447T50 491Q50 562 103 614T235 666Q326 666 387 610T449 465Q449 422 429 383T381 315T301 241Q265 210 201 149L142 93L218 92Q375 92 385 97Q392 99 409 186V189H449V186Q448 183 436 95T421 3V0H50V19V31Q50 38 56 46T86 81Q115 113 136 137Q145 147 170 174T204 211T233 244T261 278T284 308T305 340T320 369T333 401T340 431T343 464Q343 527 309 573T212 619Q179 619 154 602T119 569T109 550Q109 549 114 549Q132 549 151 535T170 489Q170 464 154 447T109 429Z","M78 250Q78 274 95 292T138 310Q162 310 180 294T199 251Q199 226 182 208T139 190T96 207T78 250ZM525 250Q525 274 542 292T585 310Q609 310 627 294T646 251Q646 226 629 208T586 190T543 207T525 250ZM972 250Q972 274 989 292T1032 310Q1056 310 1074 294T1093 251Q1093 226 1076 208T1033 190T990 207T972 250Z","M228 637Q194 637 192 641Q191 643 191 649Q191 673 202 682Q204 683 217 683Q271 680 344 680Q485 680 506 683H518Q524 677 524 674T522 656Q517 641 513 637H475Q406 636 394 628Q387 624 380 600T313 336Q297 271 279 198T252 88L243 52Q243 48 252 48T311 46H328Q360 46 379 47T428 54T478 72T522 106T564 161Q580 191 594 228T611 270Q616 273 628 273H641Q647 264 647 262T627 203T583 83T557 9Q555 4 553 3T537 0T494 -1Q483 -1 418 -1T294 0H116Q32 0 32 10Q32 17 34 24Q39 43 44 45Q48 46 59 46H65Q92 46 125 49Q139 52 144 61Q147 65 216 339T285 628Q285 635 228 637Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z"],"math":{"s":{"w":12.761,"h":0.705,"d":0.15,"p":[[0,1,1,0,0,1,0,0,263],[1,1,1,278,0,1,0,0,415],[2,1,1,722,0,1,0,0,493],[3,1,1,1222,0,1,0,0,508],[1,1,1,1750,0,1,0,0,415],[4,1,1,2194,0,1,0,0,359],[5,1,1,3144,0,2,0,0,694],[6,1,1,4478,0,3,0,0,645],[7,0.707,0.707,5124,-150,3,0,0,427],[8,1,1,5749,0,2,0,0,630],[6,1,1,6750,0,4,0,0,645],[9,0.707,0.707,7396,-150,4,0,0,449],[8,1,1,8021,0,2,0,0,630],[10,1,1,9022,0,2,0,0,1093],[8,1,1,10416,0,2,0,0,630],[6,1,1,11583,0,5,0,0,645],[11,0.707,0.707,12229,-150,5,0,0,647]],"b":{"1":[26,-11,2553,694],"2":[3227,-138,11046,636],"3":[4530,-150,5425,705],"4":[6802,-150,7713,705],"5":[11635,-151,12686,705],"all":[26,-151,12686,705]}},"$0":{"w":2.711,"h":0.705,"d":0.194,"p":[[6,1,1,0,0,0,0,0,645],[7,0.707,0.707,646,-150,0,0,0,427],[12,1,1,1050,0,0,0,0,210],[6,1,1,1661,0,0,0,0,645],[9,0.707,0.707,2307,-150,0,0,0,449]],"b":{"0":[52,-194,2625,705],"all":[52,-194,2625,705]}},"$1":{"w":0.681,"h":0.683,"d":0,"p":[[11,1,1,0,0,0,0,0,647]],"b":{"0":[32,-1,647,683],"all":[32,-1,647,683]}},"$2":{"w":0.778,"h":0.636,"d":0.138,"p":[[5,1,1,0,0,0,0,0,694]],"b":{"0":[83,-138,694,636],"all":[83,-138,694,636]}}},"symbols":[{"m":"$0","say":"S one, S two","mean":"how many neighbors we keep, at most, in step 1 and in step 2","col":"#D42A62"},{"m":"$1","say":"L","mean":"the number of layers in the network","col":"#7A45E6"},{"m":"$2","say":"at most","mean":"this many, or fewer"}],"words":[{"word":"L-hop neighborhood","mean":"all nodes within L steps: all that L layers can hear"},{"word":"neighborhood explosion","mean":"each extra step multiplies the number of nodes"},{"word":"hub node","mean":"a node with very many links"},{"word":"neighbor sampling","mean":"keep at most a few random neighbors in each step"},{"word":"variance","mean":"how much an answer jumps around from draw to draw"},{"word":"random walk with restarts","mean":"short walks that always start again at the same node"}]};
LESSON(
  (() => {
    return {
      id: "17.2",
      tex: {
        s: "\\t1{\\text{leaves}}\\;\\t2{\\le}\\;\\t3{S_1}\\t2{\\times}\\t4{S_2}\\t2{\\times\\cdots\\times\\,}\\t5{S_L}",
      },
      symbols: [
        {
          tex: "S_1,\\,S_2",
          col: "#D42A62",
          say: "S one, S two",
          mean: "how many neighbors we keep, at most, in step 1 and in step 2",
        },
        { tex: "L", col: "#7A45E6", say: "L", mean: "the number of layers in the network" },
        { tex: "\\le", say: "at most", mean: "this many, or fewer" },
      ],
      scenes: [
        {
          name: "Ask only a few",
          bg: "orange",
          open: { n: "17.2", t: "Ask only|*a few friends*", sub: "Neighbor sampling", size: 128 },
          dot: [985, 720, 0.8],
          say: [
            "You want to know which phone to buy. Do you ask everybody you know, and everybody they know? No. [a]You ask two or three friends, and that is good enough. Large graph neural networks do exactly the same.",
          ],
          draw(S) {
            const { P } = S,
              n = 9,
              C = [1280, 440],
              on = [0, 3, 7];
            for (let i = 0; i < n; i++) {
              const a = (i / n) * S.PI * 2 - 1.2,
                p = [C[0] + Math.cos(a) * 210, C[1] + Math.sin(a) * 205],
                g = on.includes(i) ? 0 : S.q("a", 0.6, 0.8);
              S.link(S.sC(...p, 44, 6), S.sC(...C, 74, 6), {
                w: on.includes(i) ? 9 : 6,
                col: S.mix(P.ink, "#F0895F", g),
                q: S.q(1, 0.4, 0.6 + i * 0.05),
              });
              S.circ(
                ...p,
                44 * S.back(S.q(1, 0.4, 0.5 + i * 0.05)),
                S.mix(P.cream, "#FF9A70", g),
                S.mix(P.ink, "#F0895F", g),
                6,
              );
              if (on.includes(i)) S.ico("chat", p[0], p[1], 22, { q: S.q("a", 0.4, 1.2) });
            }
            S.face("cal", ...C, 74 * S.back(S.q(1, 0.5, 0.4)), { mood: S.on("a") ? "joy" : "ask" });
          },
        },
        {
          name: "What one node needs",
          bg: "blue",
          t: "What does *one node* need?",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["a", "L-hop neighborhood", "all nodes within L steps: all that L layers can hear"]],
          say: [
            "Here is a useful fact. To compute the embedding of one node, we do not need the full graph. [a]With two layers, we need its neighbors, and their neighbors. Nothing else. The rest of the graph can stay on the disk.",
            "[b]So a batch works like this: pick a few nodes. For each of them, cut out its own small area, and put only this on the fast chip.",
          ],
          draw(S) {
            const { P } = S,
              N = {},
              E = [],
              Q = [
                [640, 480],
                [480, 360],
                [520, 620],
                [790, 390],
                [340, 282],
                [330, 430],
                [380, 690],
                [650, 720],
                [930, 290],
                [950, 470],
                [200, 340],
                [200, 600],
                [1090, 380],
                [1100, 600],
                [820, 650],
              ],
              hop = { 0: 0, 1: 1, 2: 1, 3: 1, 4: 2, 5: 2, 6: 2, 7: 2, 8: 2, 9: 2 },
              g = S.q("a", 0.6, 4),
              e2 = [
                [0, 1],
                [0, 2],
                [0, 3],
                [1, 4],
                [1, 5],
                [2, 6],
                [2, 7],
                [3, 8],
                [3, 9],
                [4, 10],
                [5, 10],
                [6, 11],
                [9, 12],
                [9, 13],
                [8, 12],
                [7, 14],
                [13, 14],
              ];
            Q.forEach((p, i) => (N[i] = [...p, ""]));
            S.net(N, e2.map((e) => e.join("-")).join(" "), {
              r: 36,
              eq: () => S.q(1, 0.5, 0.8),
              q: (k) => S.q(1, 0.4, 0.3 + k * 0.04),
              ec: (e) => (e.split("-").every((k) => hop[k] != null) ? P.ink : S.mix(P.ink, "#DDD6E8", g)),
              col: (k) =>
                hop[k] === 0
                  ? P.orange
                  : hop[k] === 1
                    ? S.mix(P.sky, P.yellow, S.q("a", 0.5, 1.2))
                    : hop[k] === 2
                      ? S.mix(P.sky, P.lilac, S.q("a", 0.5, 2.4))
                      : S.mix(P.sky, "#F1EEF7", g),
            });
            S.pill("1 step away", 1285, 320, { size: 36, fill: P.yellow, ink: P.ink, q: S.q("a", 0.4, 1.2) });
            S.pill("2 steps away", 1285, 400, { size: 36, fill: P.lilac, ink: P.ink, q: S.q("a", 0.4, 2.4) });
          },
        },
        {
          name: "It explodes",
          bg: "pink",
          t: "But it *explodes*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "neighborhood explosion", "each extra step multiplies the number of nodes"],
            ["d", "hub node", "a node with very many links"],
          ],
          say: [
            "There is a problem. [w1]The area grows very fast. [a]If everybody has one hundred friends, then one step gives one hundred. [b]Two steps: ten thousand. [c]Three steps: one million! All that, for a single node.",
            "[d]And some nodes are hubs, like a star with millions of followers. Hit one of them, and the area explodes at once.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["a", "1 step", "100", 22, P.yellow],
              ["b", "2 steps", "10,000", 62, P.lilac],
              ["c", "3 steps", "1,000,000", 150, P.pink],
            ].forEach(([c, t, n, r, f], i) => {
              const x = [230, 480, 870][i];
              S.circ(x, 430, r * S.back(S.q(c, 0.6, 0.8)), f, P.ink, 6);
              S.lab(n, x, 640, { size: 52, q: S.q(c, 0.4, 1.2) });
              S.lab(t, x, 705, { size: 34, col: P.mg, q: S.q(c, 0.4, 0.6) });
            });
            S.pill("hubs make it worse", 1265, 330, { size: 40, fill: P.mp, q: S.q("d", 0.5, 1) });
          },
        },
        {
          name: "Sample a few",
          bg: "paper",
          t: [
            [1, "Keep *a few neighbors*"],
            ["b", "Only *4 leaves*, not 9"],
          ],
          dot: [1410, 700, 0.75],
          chips: [["w1", "neighbor sampling", "keep at most a few random neighbors in each step"]],
          say: [
            "The idea of GraphSAGE: do not listen to everybody. [w1]In each step, keep at most a few random neighbors, and drop the rest.",
            "[a]Here we keep two. The orange node has three neighbors: keep two, drop one. Each of those has three neighbors of its own: again keep two, and drop one.",
            "[b]Now there are two times two, four leaves, instead of nine. In the next round we draw again, so over time, everybody gets heard.",
          ],
          draw(S) {
            const { P } = S,
              N = { r: [700, 280, ""] },
              E = [],
              keep = new Set(["r", "0", "2", "00", "02", "21", "22"]),
              step = (k) => (k.length === 1 ? S.q("a", 0.5, 4.6) : S.q("a", 0.5, 9));
            [0, 1, 2].forEach((i) => {
              const a = String(i);
              N[a] = [330 + i * 370, 480, ""];
              E.push("r-" + a);
              [0, 1, 2].forEach((j) => {
                N[a + j] = [330 + i * 370 + (j - 1) * 112, 680, ""];
                E.push(a + "-" + a + j);
              });
            });
            const gone = (k) => (keep.has(k) ? 0 : Math.max(step(k), k[0] === "1" ? S.q("a", 0.5, 4.6) : 0));
            S.net(N, E.join(" "), {
              r: 42,
              rr: { r: 60 },
              q: (k) => S.q(1, 0.4, 0.3 + (k === "r" ? 0 : k.length * 0.4)),
              eq: (e) => S.q(1, 0.5, 0.6 + e.split("-")[1].length * 0.4),
              col: (k) => (k === "r" ? P.orange : S.mix(k.length === 1 ? P.yellow : P.lilac, "#F3EAD6", gone(k))),
              ec: (e) => S.mix(P.ink, "#E4DAC4", gone(e.split("-")[1])),
            });
          },
        },
        {
          name: "How big now?",
          bg: "lilac",
          t: "How big is it *now?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "Let us count. [a]In the first step we keep at most S one neighbors. [b]For each of them, at most S two in the second step, and so on. [c]Multiply, and you have the largest possible number of leaves.",
            "[d]With ten in each of three steps, that is one thousand, and not one million. Much better. But each new layer still makes it ten times larger.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("s", {
              x: 780,
              y: S.lerp(370, 330, u),
              z: S.lerp(135, 112, u),
              b: 1450,
              ly: S.lerp(585, 480, u),
              cols: { 1: P.mo, 3: P.mp, 4: P.mb, 5: P.ml },
              st: [
                ["a", [3], "step 1: keep S₁", P.mp],
                ["b", [4], "step 2: keep S₂", P.blue],
                ["c", [1], "multiply them all", P.orange],
                ["d", null],
              ],
            });
            if (S.on("d")) {
              S.lab("10 × 10 × 10 = 1,000", 500, 600, { size: 58, q: S.q("d", 0.5, 1.6) });
              S.lab("without sampling: 1,000,000", 500, 700, { size: 38, col: P.mg, q: S.q("d", 0.5, 4) });
            }
          },
        },
        {
          name: "How many, and whom?",
          bg: "yellow",
          t: "How many, and *whom?*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "variance", "how much an answer jumps around from draw to draw"],
            ["w2", "random walk with restarts", "short walks that always start again at the same node"],
          ],
          say: [
            "Two things to decide. How many should we keep? [a]Few neighbors: fast, but the answer jumps around from draw to draw. [w1]That is called a high variance. [b]Many neighbors: steady, but slow.",
            "[c]And whom do we keep? Purely random is quick, but often picks unimportant nodes. [w2]It is better to take short random walks from our node, always starting again, and to keep the neighbors that we visit most often.",
          ],
          draw(S) {
            const { P } = S,
              star = (n, j) => {
                const c = S.sC(0, 0, 34, 6);
                for (let i = 0; i < n; i++) {
                  const a = (i / n) * S.PI * 2 - 1.57 + j,
                    p = [Math.cos(a) * 115, Math.sin(a) * 88];
                  S.link(S.sC(...p, 20, 5), c, { w: 7 });
                  S.circ(...p, 20, P.sky, P.ink, 5);
                }
                S.circ(0, 0, 34, P.orange, P.ink, 6);
              };
            S.side(
              [
                ["a", "few", "fast, but jumpy", P.white, () => star(2, Math.sin(S.t * 1.6) * 0.5)],
                ["b", "many", "steady, but slow", P.white, () => star(9, 0)],
                [
                  "c",
                  "the important ones",
                  "by random walks",
                  P.white,
                  () => {
                    const c = S.sC(0, 0, 34, 6);
                    [
                      [-115, -45, 1],
                      [-85, 75, 0],
                      [110, -55, 0],
                      [95, 65, 1],
                      [0, -95, 0],
                    ].forEach(([x, y, b]) => {
                      S.link(S.sC(x, y, b ? 30 : 18, 5), c, { w: b ? 10 : 5 });
                      S.circ(x, y, b ? 30 : 18, b ? P.yellow : P.sky, P.ink, 5);
                    });
                    S.circ(0, 0, 34, P.orange, P.ink, 6);
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "One node needs only its own area, not the full graph",
            "The area explodes, so keep at most a few neighbors in each step",
            "Few are fast but jumpy. Random walks help to pick the important ones",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]One node needs only its own area, not the full graph. [b]The area explodes, so we keep at most a few neighbors in each step. [c]Few are fast, but jumpy. Random walks help to pick the important ones.",
          ],
        },
      ],
    };
  })(),
);
