(window.BUILD=window.BUILD||{})["17.1"]={"say":["Our graphs had six nodes, or ten. A real shop has hundreds of millions of customers. A social network has billions of people. How do we train a network on that? It does not even fit into the computer.","Some examples. Online shops: up to a billion users, and up to a billion products. Social networks: up to three billion people. Research papers: about one hundred twenty million, with as many authors. In general, we talk about ten million to ten billion nodes, and even more edges.","Normal deep learning has a trick for large data. The error is an average over all examples. But we do not need all of them for each step.","Take a small random batch, only B examples. Compute the error of each one, and average them. Then improve the weights a little, and take the next batch. Each step is small and fast, even if the data is huge.","Let us try the same with a graph. We pick a few random nodes as our batch.","But look: the picked nodes are not connected to each other. Their neighbors stayed behind. And a graph neural network lives from its neighbors! Without them, there are no messages. So random batches do not work here.","Then take the full graph in each step? For a small graph, that is what everybody does. But the fast chip, the GPU, has only about ten to twenty gigabytes of memory. A normal processor can have a thousand gigabytes or more, but it is much too slow.","And the graph needs a lot. One hundred eighty million nodes, with one hundred numbers each: that alone is seventy two gigabytes.","There are three ways out, one for each of the next lessons. Neighbor sampling: for each node, take only a few of its neighbors. Cluster GCN: cut the graph into groups, and load one group after the other. Simplified GCN: do all the neighbor work once, before the training starts.","Three things to remember. Real graphs have up to billions of nodes, and do not fit on a fast chip. Random batches fail, because the neighbors are missing. There are three ways out: sample neighbors, load groups, or do the work ahead."],"who":[0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.17]],"g1":0},{"g0":1,"cues":[["a",1,0.0536],["b",1,0.2929],["c",1,0.4536]],"g1":1},{"g0":2,"cues":[["a",3,0],["b",3,0.2126],["c",3,0.4493]],"g1":3},{"g0":4,"cues":[["a",5,0],["b",5,0.6667]],"g1":5},{"g0":6,"cues":[["w1",6,0],["a",6,0.3522],["b",6,0.668],["c",7,0]],"g1":7},{"g0":8,"cues":[["a",8,0.2158],["b",8,0.4604],["c",8,0.7338]],"g1":8},{"g0":9,"cues":[["a",9,0.1116],["b",9,0.4249],["c",9,0.6652]],"g1":9}],"glyphs":["M62 -22T47 -22T32 -11Q32 -1 56 24T83 55Q113 96 138 172T180 320T234 473T323 609Q364 649 419 677T531 705Q559 705 578 696T604 671T615 645T618 623V611Q618 582 615 571T598 548Q581 531 558 520T518 509Q503 509 503 520Q503 523 505 536T507 560Q507 590 494 610T452 630Q423 630 410 617Q367 578 333 492T271 301T233 170Q211 123 204 112L198 103L224 102Q281 102 369 79T509 52H523Q535 64 544 87T579 128Q616 152 641 152Q656 152 656 142Q656 101 588 40T433 -22Q381 -22 289 1T156 28L141 29L131 20Q111 0 87 -11Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M35 200Q35 302 74 415T180 610T319 704Q320 704 327 704T339 705Q393 701 423 656Q462 596 462 495Q462 380 417 261T302 66T168 -10H161Q125 -10 99 10T60 63T41 130T35 200ZM383 566Q383 668 330 668Q294 668 260 623T204 521T170 421T157 371Q206 370 254 370L351 371Q352 372 359 404T375 484T383 566ZM113 132Q113 26 166 26Q181 26 198 36T239 74T287 161T335 307L340 324H145Q145 321 136 286T120 208T113 132Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M231 637Q204 637 199 638T194 649Q194 676 205 682Q206 683 335 683Q594 683 608 681Q671 671 713 636T756 544Q756 480 698 429T565 360L555 357Q619 348 660 311T702 219Q702 146 630 78T453 1Q446 0 242 0Q42 0 39 2Q35 5 35 10Q35 17 37 24Q42 43 47 45Q51 46 62 46H68Q95 46 128 49Q142 52 147 61Q150 65 219 339T288 628Q288 635 231 637ZM649 544Q649 574 634 600T585 634Q578 636 493 637Q473 637 451 637T416 636H403Q388 635 384 626Q382 622 352 506Q352 503 351 500L320 374H401Q482 374 494 376Q554 386 601 434T649 544ZM595 229Q595 273 572 302T512 336Q506 337 429 337Q311 337 310 336Q310 334 293 263T258 122L240 52Q240 48 252 48T333 46Q422 46 429 47Q491 54 543 105T595 229Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z","M184 600Q184 624 203 642T247 661Q265 661 277 649T290 619Q290 596 270 577T226 557Q211 557 198 567T184 600ZM21 287Q21 295 30 318T54 369T98 420T158 442Q197 442 223 419T250 357Q250 340 236 301T196 196T154 83Q149 61 149 51Q149 26 166 26Q175 26 185 29T208 43T235 78T260 137Q263 149 265 151T282 153Q302 153 302 143Q302 135 293 112T268 61T223 11T161 -11Q129 -11 102 10T74 74Q74 91 79 106T122 220Q160 321 166 341T173 380Q173 404 156 404H154Q124 404 99 371T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Z","M84 250Q84 372 166 450T360 539Q361 539 377 539T419 540T469 540H568Q583 532 583 520Q583 511 570 501L466 500Q355 499 329 494Q280 482 242 458T183 409T147 354T129 306T124 272V270H568Q583 262 583 250T568 230H124V228Q124 207 134 177T167 112T231 48T328 7Q355 1 466 0H570Q583 -10 583 -20Q583 -32 568 -40H471Q464 -40 446 -40T417 -41Q262 -41 172 45Q84 127 84 250Z","M307 -11Q234 -11 168 55L158 37Q156 34 153 28T147 17T143 10L138 1L118 0H98V298Q98 599 97 603Q94 622 83 628T38 637H20V660Q20 683 22 683L32 684Q42 685 61 686T98 688Q115 689 135 690T165 693T176 694H179V543Q179 391 180 391L183 394Q186 397 192 401T207 411T228 421T254 431T286 439T323 442Q401 442 461 379T522 216Q522 115 458 52T307 -11ZM182 98Q182 97 187 90T196 79T206 67T218 55T233 44T250 35T271 29T295 26Q330 26 363 46T412 113Q424 148 424 212Q424 287 412 323Q385 405 300 405Q270 405 239 390T188 347L182 339V98Z","M137 305T115 305T78 320T63 359Q63 394 97 421T218 448Q291 448 336 416T396 340Q401 326 401 309T402 194V124Q402 76 407 58T428 40Q443 40 448 56T453 109V145H493V106Q492 66 490 59Q481 29 455 12T400 -6T353 12T329 54V58L327 55Q325 52 322 49T314 40T302 29T287 17T269 6T247 -2T221 -8T190 -11Q130 -11 82 20T34 107Q34 128 41 147T68 188T116 225T194 253T304 268H318V290Q318 324 312 340Q290 411 215 411Q197 411 181 410T156 406T148 403Q170 388 170 359Q170 334 154 320ZM126 106Q126 75 150 51T209 26Q247 26 276 49T315 109Q317 116 318 175Q318 233 317 233Q309 233 296 232T251 223T193 203T147 166T126 106Z","M27 422Q80 426 109 478T141 600V615H181V431H316V385H181V241Q182 116 182 100T189 68Q203 29 238 29Q282 29 292 100Q293 108 293 146V181H333V146V134Q333 57 291 17Q264 -10 221 -10Q187 -10 162 2T124 33T105 68T98 100Q97 107 97 248V385H18V422H27Z","M370 305T349 305T313 320T297 358Q297 381 312 396Q317 401 317 402T307 404Q281 408 258 408Q209 408 178 376Q131 329 131 219Q131 137 162 90Q203 29 272 29Q313 29 338 55T374 117Q376 125 379 127T395 129H409Q415 123 415 120Q415 116 411 104T395 71T366 33T318 2T249 -11Q163 -11 99 53T34 214Q34 318 99 383T250 448T370 421T404 357Q404 334 387 320Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 124T102 167T103 217T103 272T103 329Q103 366 103 407T103 482T102 542T102 586T102 603Q99 622 88 628T43 637H25V660Q25 683 27 683L37 684Q47 685 66 686T103 688Q120 689 140 690T170 693T181 694H184V367Q244 442 328 442Q451 442 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M345 104T349 104T361 95T369 80T352 59Q268 -20 206 -20Q170 -20 146 3T113 53T99 104L94 129Q94 130 79 116T48 86T28 70Q22 70 15 79T7 94Q7 98 12 103T58 147L91 179V185Q91 186 91 191T92 200Q92 282 128 400T223 612T336 705Q397 705 397 636V627Q397 453 194 233Q185 223 180 218T174 211T171 208T165 201L163 186Q159 142 159 123Q159 17 208 17Q228 17 253 30T293 56T335 94Q345 104 349 104ZM360 634Q360 655 354 661T336 668Q328 668 322 666T302 645T272 592Q252 547 229 467T192 330L179 273Q179 272 186 280T204 300T221 322Q327 453 355 590Q360 612 360 634Z"],"math":{"l":{"w":10.35,"h":1.342,"d":1.236,"p":[[0,1,1,0,0,1,0,0,656],[1,1,1,690,0,1,0,0,333],[2,1,1,1079,0,1,0,0,462],[3,1,1,1548,0,1,0,0,294],[4,1,1,2493,0,2,0,0,722],[5,1,1,4176,676,3,0,0,427],[6,1,1,4047,-686,3,0,0,756],[-1,1,1,3947,220,3,959,60,959],[7,1,1,5970,0,4,0,0,1388],[8,0.707,0.707,5470,-1108,4,0,0,302],[9,0.707,0.707,5714,-1108,4,0,0,583],[10,0.707,0.707,6186,-1108,4,0,0,522],[11,0.707,0.707,6579,-1108,4,0,0,493],[12,0.707,0.707,6932,-1108,4,0,0,333],[13,0.707,0.707,7207,-1108,4,0,0,415],[14,0.707,0.707,7521,-1108,4,0,0,542],[15,1,1,8359,0,5,0,0,397],[8,0.707,0.707,8809,-150,5,0,0,302],[1,1,1,9103,0,5,0,0,333],[2,1,1,9492,0,5,0,0,462],[3,1,1,9961,0,5,0,0,294]],"b":{"1":[32,-250,1842,750],"2":[2549,133,3215,367],"3":[3947,-686,4906,1342],"4":[5485,-1137,7904,950],"5":[8366,-250,10255,750],"all":[32,-1137,10255,1342]}},"$0":{"w":1.937,"h":0.75,"d":0.25,"p":[[0,1,1,0,0,0,0,0,656],[1,1,1,690,0,0,0,0,333],[2,1,1,1079,0,0,0,0,462],[3,1,1,1548,0,0,0,0,294]],"b":{"0":[32,-250,1842,750],"all":[32,-250,1842,750]}},"$1":{"w":0.759,"h":0.683,"d":0,"p":[[6,1,1,0,0,0,0,0,756]],"b":{"0":[35,0,756,683],"all":[35,0,756,683]}},"$2":{"w":1.991,"h":0.75,"d":0.25,"p":[[15,1,1,0,0,0,0,0,397],[8,0.707,0.707,450,-150,0,0,0,302],[1,1,1,744,0,0,0,0,333],[2,1,1,1133,0,0,0,0,462],[3,1,1,1602,0,0,0,0,294]],"b":{"0":[7,-250,1896,750],"all":[7,-250,1896,750]}}},"symbols":[{"m":"$0","say":"L of theta","mean":"the average error of the network with the weights theta","col":"#E0480E"},{"m":"$1","say":"B","mean":"the batch size: how many examples we look at in one step","col":"#7A45E6"},{"m":"$2","say":"small l i","mean":"the error on one example, number i","col":"#D42A62"}],"words":[{"word":"mini-batch","mean":"a small random group of examples for one step"},{"word":"stochastic gradient descent (SGD)","mean":"gradient descent with a random batch in each step"},{"word":"full-batch training","mean":"use the whole graph in every step"},{"word":"GPU memory","mean":"the small, fast memory of the chip that does the training"}]};
LESSON(
  (() => {
    return {
      id: "17.1",
      tex: {
        l: "\\t1{\\mathcal L(\\theta)}\\;\\t2{=}\\;\\t3{\\frac{1}{B}}\\;\\t4{\\sum_{i\\in\\text{batch}}}\\;\\t5{\\ell_i(\\theta)}",
      },
      symbols: [
        {
          tex: "\\mathcal L(\\theta)",
          col: "#E0480E",
          say: "L of theta",
          mean: "the average error of the network with the weights theta",
        },
        { tex: "B", col: "#7A45E6", say: "B", mean: "the batch size: how many examples we look at in one step" },
        { tex: "\\ell_i(\\theta)", col: "#D42A62", say: "small l i", mean: "the error on one example, number i" },
      ],
      scenes: [
        {
          name: "Billions of nodes",
          bg: "blue",
          open: { n: "17.1", t: "Graphs that|*do not fit*", sub: "Why large graphs are a problem", size: 126 },
          dot: [985, 720, 0.8],
          say: [
            "Our graphs had six nodes, or ten. [a]A real shop has hundreds of millions of customers. A social network has billions of people. How do we train a network on that? It does not even fit into the computer.",
          ],
          draw(S) {
            const { P } = S,
              q = S.q("a", 2.2, 0.2);
            S.at(
              1290,
              520,
              () => {
                S.rr(-130, -75, 260, 150, 22);
                S.fill(P.cream, P.ink, 6);
                S.txt("GPU", 0, 2, { size: 64, f: S.F.h });
              },
              { k: S.back(S.q(1, 0.5, 0.5)) },
            );
            for (let i = 0; i < 70; i++) {
              const p = S.cl(q * 3 - i / 35),
                a = i * 2.4,
                r = 26 * Math.sqrt(i) * 0.98,
                x = 1290 + Math.cos(a) * r * 0.86,
                y = 300 + Math.sin(a) * r * 0.42;
              if (p > 0) S.circ(x, y, 15 * S.back(p), [P.orange, P.pink, P.yellow, P.sky][i % 4], P.ink, 4);
            }
          },
        },
        {
          name: "How big?",
          bg: "yellow",
          t: "How *big* are real graphs?",
          dot: [800, 790, 0.5],
          say: [
            "Some examples. [a]Online shops: up to a billion users, and up to a billion products. [b]Social networks: up to three billion people. [c]Research papers: about one hundred twenty million, with as many authors. In general, we talk about ten million to ten billion nodes, and even more edges.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                ["a", "shops", "up to 1 billion users", P.white, () => S.ico("cart", 0, 0, 86)],
                [
                  "b",
                  "social networks",
                  "up to 3 billion people",
                  P.white,
                  () => {
                    S.link(S.sFace(-80, 10, 66), S.sFace(80, 10, 66), { w: 9 });
                    S.face("cal", -80, 10, 66);
                    S.face("zoe", 80, 10, 66);
                  },
                ],
                ["c", "papers", "120 million", P.white, () => S.ico("doc", 0, 0, 86)],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Small batches",
          bg: "lilac",
          t: "The usual trick: *small batches*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["a", "mini-batch", "a small random group of examples for one step"],
            ["c", "stochastic gradient descent (SGD)", "gradient descent with a random batch in each step"],
          ],
          say: [
            "Normal deep learning has a trick for large data. The error is an average over all examples. But we do not need all of them for each step.",
            "[a]Take a small random batch, only B examples. [b]Compute the error of each one, and average them. [c]Then improve the weights a little, and take the next batch. Each step is small and fast, even if the data is huge.",
          ],
          draw(S) {
            const { P } = S;
            S.read("l", {
              x: 780,
              y: 385,
              z: 118,
              b: 1450,
              ly: 600,
              cols: { 1: P.mo, 3: P.ml, 4: P.ml, 5: P.mp },
              st: [
                ["a", [4], "a few random examples", P.ml],
                ["b", [3, 5], "their average error", P.mp],
                ["c", [1], "improve, and repeat", P.orange],
              ],
            });
          },
        },
        {
          name: "It breaks on graphs",
          bg: "paper",
          t: [
            [1, "Pick a few *random nodes*"],
            ["a", "The neighbors *are missing*"],
          ],
          dot: [1410, 700, 0.75],
          say: [
            "Let us try the same with a graph. We pick a few random nodes as our batch.",
            "[a]But look: the picked nodes are not connected to each other. Their neighbors stayed behind. And a graph neural network lives from its neighbors! [b]Without them, there are no messages. So random batches do not work here.",
          ],
          draw(S) {
            const { P } = S,
              N = {},
              E = [];
            const pts = [];
            for (let r = 0; r < 5; r++)
              for (let c = 0; c < 8; c++) {
                const x = 230 + c * 125 + ((r * 37 + c * 53) % 50) - 25,
                  y = 270 + r * 112 + ((r * 59 + c * 31) % 40) - 20;
                pts.push([x, y]);
                N[r * 8 + c] = [x, y, ""];
              }
            for (let r = 0; r < 5; r++)
              for (let c = 0; c < 8; c++) {
                const i = r * 8 + c;
                if (c < 7 && (r * 3 + c * 5) % 4) E.push(i + "-" + (i + 1));
                if (r < 4 && (r + c * 3) % 3) E.push(i + "-" + (i + 8));
              }
            const pick = [2, 15, 20, 25, 37],
              g = S.q("a", 0.8, 0.4);
            S.net(N, E.join(" "), {
              r: 26,
              w: 5,
              id: "g",
              ec: S.mix(P.ink, "#E4DCC8", g),
              col: (k) =>
                pick.includes(+k) ? S.mix(P.sky, P.orange, S.q([1, 0.4], 0.5, 4.4)) : S.mix(P.sky, "#EFE7D3", g),
              rr: Object.fromEntries(pick.map((k) => [k, 26 + S.q([1, 0.4], 0.5, 4.4) * 14])),
            });
          },
        },
        {
          name: "All at once?",
          bg: "pink",
          t: "What about *all at once?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "full-batch training", "use the whole graph in every step"],
            ["a", "GPU memory", "the small, fast memory of the chip that does the training"],
          ],
          say: [
            "[w1]Then take the full graph in each step? For a small graph, that is what everybody does. [a]But the fast chip, the GPU, has only about ten to twenty gigabytes of memory. [b]A normal processor can have a thousand gigabytes or more, but it is much too slow.",
            "[c]And the graph needs a lot. One hundred eighty million nodes, with one hundred numbers each: that alone is seventy two gigabytes.",
          ],
          draw(S) {
            const { P } = S;
            const T = [
              ["GPU", "10 to 20 GB", "fast", 220, P.lilac, "a", 0.8],
              ["CPU", "1,000 GB or more", "slow", 420, P.sky, "b", 0.4],
            ];
            T.forEach(([n, m, s, y, f, c, d], i) => {
              const Y = 330 + i * 160;
              S.at(
                270,
                Y,
                () => {
                  S.rr(-100, -52, 200, 104, 18);
                  S.fill(f, P.ink, 6);
                  S.txt(n, 0, 2, { size: 52, f: S.F.h });
                },
                { k: S.back(S.q(c, 0.5, d)) },
              );
              S.lab(m, 400, Y, { size: 46, al: "left", q: S.q(c, 0.4, d + 0.6) });
              S.pill(s, 930, Y, { size: 42, fill: i ? P.mp : P.blue, q: S.q(c, 0.4, d + 1.4) });
            });
            S.lab("180 million × 100 numbers × 4 bytes = 72 GB", 690, 670, { size: 46, q: S.q("c", 0.5, 3) });
          },
        },
        {
          name: "Three ways out",
          bg: "yellow",
          t: "Three *ways out*",
          dot: [800, 790, 0.5],
          say: [
            "There are three ways out, one for each of the next lessons. [a]Neighbor sampling: for each node, take only a few of its neighbors. [b]Cluster GCN: cut the graph into groups, and load one group after the other. [c]Simplified GCN: do all the neighbor work once, before the training starts.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "sample neighbors",
                  "lesson 17.2",
                  P.white,
                  () => {
                    const c = S.sC(0, 0, 36, 6);
                    for (let i = 0; i < 7; i++) {
                      const a = (i / 7) * S.PI * 2,
                        p = [Math.cos(a) * 125, Math.sin(a) * 92],
                        on = i % 3 === 0;
                      S.link(S.sC(...p, 22, 5), c, { w: on ? 8 : 5, col: on ? P.ink : "#D8D2E4" });
                      S.circ(...p, 22, on ? P.sky : "#EFEBF6", on ? P.ink : "#C9C2DA", 5);
                    }
                    S.circ(0, 0, 36, P.orange, P.ink, 6);
                  },
                ],
                [
                  "b",
                  "take one group",
                  "lesson 17.3",
                  P.white,
                  () => {
                    [
                      [-95, -35, P.orange],
                      [90, -45, "#EFEBF6"],
                      [5, 75, "#EFEBF6"],
                    ].forEach(([x, y, f], k) => {
                      S.circ(x, y, 58, null, k ? "#C9C2DA" : P.orange, 5, [10, 10]);
                      [0, 1, 2].forEach((i) => {
                        const a = i * 2.1;
                        S.circ(x + Math.cos(a) * 28, y + Math.sin(a) * 28, 15, f, k ? "#C9C2DA" : P.ink, 5);
                      });
                    });
                  },
                ],
                ["c", "work ahead", "lesson 17.4", P.white, () => S.ico("clock", 0, 0, 84)],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Real graphs have up to billions of nodes, and do not fit on a fast chip",
            "Random batches fail, because the neighbors are missing",
            "Three ways out: sample neighbors, load groups, or work ahead",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Real graphs have up to billions of nodes, and do not fit on a fast chip. [b]Random batches fail, because the neighbors are missing. [c]There are three ways out: sample neighbors, load groups, or do the work ahead.",
          ],
        },
      ],
    };
  })(),
);
