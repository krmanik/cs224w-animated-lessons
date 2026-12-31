(window.BUILD=window.BUILD||{})["12.2"]={"say":["Here is a small graph. Does it hide somewhere inside the big one? We know that checking every possibility is painfully slow. So let us train a neural network to answer in one look.","We make the question smaller. Pick one node of the small graph, the anchor. Pick one node of the big graph. Could these two be the same node?","For that, we only need the area around the node, a few steps out. So the question is: does the area around the first one fit inside the area around the second one? If it fits somewhere, we have found our small graph, and we also know where.","Now the clever part. A graph neural network turns each area into a point. But not anywhere! We ask for this rule: if a graph is inside another, its point lies to the lower left. Smaller in every number.","The query sits at one, two, and the target at three, three. One is less than three, and two is less than three. So it fits inside. Another query sits at two, four. Four is more than three, so the rule is broken. It cannot be inside.","Why does such a space make sense? Because \"inside\" behaves just like \"smaller\". If one graph is inside a second, and the second is inside a third, then the first is inside the third. If two graphs are inside each other, they are the same. And a single node is inside every graph. It sits in the corner, at zero.","To train the network, we need a number that says how badly the rule is broken. For every place in the list, take the query minus the target. If this is negative, fine, count zero. Only a positive number is a problem. Square it, and add up all the places.","One, two against three, three: nothing is broken, so E is zero. Two, four against three, three: four minus three is one, squared is one. So E is one.","Where do the examples come from? We can make as many as we like. For a yes, cut a piece out of the big graph. Start at a node, walk outward for a few steps, and take only some of the neighbors each time. It fits, because it came from there. Then E should be zero.","For a no, spoil the piece: add a wrong edge, or a wrong node. Now it does not fit, and E should be large, at least as large as a margin. Once it is large enough, we leave it alone, so the points do not run away forever.","Once trained, it is quick. Turn all the areas of the big graph into points, once. Then turn the small graph into a point. Compare the numbers. If the violation is below a small limit, the answer is yes.","It is a guess, not a proof. The network can be wrong now and then. But it turns a very hard search into a simple comparison.","Three things to remember. Look at the area around one node, not at the whole graph. Teach the network that smaller graphs get smaller numbers, in every place. Then a very hard search becomes a quick comparison."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.3667]],"g1":0},{"g0":1,"cues":[["a",1,0.2128],["b",2,0],["w1",2,0.0417],["c",2,0.275]],"g1":2},{"g0":3,"cues":[["a",3,0.4554],["w1",3,0.5644],["b",4,0],["c",4,0.5647]],"g1":4},{"g0":5,"cues":[["a",5,0.2572],["b",5,0.5884],["c",5,0.7685]],"g1":5},{"g0":6,"cues":[["a",6,0.311],["b",6,0.5551],["c",6,0.8543],["d",7,0],["w1",7,0.3356]],"g1":7},{"g0":8,"cues":[["a",8,0.2471],["b",9,0],["w1",9,0.484]],"g1":9},{"g0":10,"cues":[["a",10,0.1337],["b",10,0.604],["c",11,0]],"g1":11},{"g0":12,"cues":[["a",12,0.1238],["b",12,0.4],["c",12,0.7571]],"g1":12}],"glyphs":["M492 213Q472 213 472 226Q472 230 477 250T482 285Q482 316 461 323T364 330H312Q311 328 277 192T243 52Q243 48 254 48T334 46Q428 46 458 48T518 61Q567 77 599 117T670 248Q680 270 683 272Q690 274 698 274Q718 274 718 261Q613 7 608 2Q605 0 322 0H133Q31 0 31 11Q31 13 34 25Q38 41 42 43T65 46Q92 46 125 49Q139 52 144 61Q146 66 215 342T285 622Q285 629 281 629Q273 632 228 634H197Q191 640 191 642T193 659Q197 676 203 680H757Q764 676 764 669Q764 664 751 557T737 447Q735 440 717 440H705Q698 445 698 453L701 476Q704 500 704 528Q704 558 697 578T678 609T643 625T596 632T532 634H485Q397 633 392 631Q388 629 386 622Q385 619 355 499T324 377Q347 376 372 376H398Q464 376 489 391T534 472Q538 488 540 490T557 493Q562 493 565 493T570 492T572 491T574 487T577 483L544 351Q511 218 508 216Q505 213 492 213Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z","M184 600Q184 624 203 642T247 661Q265 661 277 649T290 619Q290 596 270 577T226 557Q211 557 198 567T184 600ZM21 287Q21 295 30 318T54 369T98 420T158 442Q197 442 223 419T250 357Q250 340 236 301T196 196T154 83Q149 61 149 51Q149 26 166 26Q175 26 185 29T208 43T235 78T260 137Q263 149 265 151T282 153Q302 153 302 143Q302 135 293 112T268 61T223 11T161 -11Q129 -11 102 10T74 74Q74 91 79 106T122 220Q160 321 166 341T173 380Q173 404 156 404H154Q124 404 99 371T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Z","M152 251Q152 646 388 850H416Q422 844 422 841Q422 837 403 816T357 753T302 649T255 482T236 250Q236 124 255 19T301 -147T356 -251T403 -315T422 -340Q422 -343 416 -349H388Q359 -325 332 -296T271 -213T212 -97T170 56T152 251Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q351 442 364 440T387 434T406 426T421 417T432 406T441 395T448 384T452 374T455 366L457 361L460 365Q463 369 466 373T475 384T488 397T503 410T523 422T546 432T572 439T603 442Q729 442 740 329Q741 322 741 190V104Q741 66 743 59T754 49Q775 46 803 46H819V0H811L788 1Q764 2 737 2T699 3Q596 3 587 0H579V46H595Q656 46 656 62Q657 64 657 200Q656 335 655 343Q649 371 635 385T611 402T585 404Q540 404 506 370Q479 343 472 315T464 232V168V108Q464 78 465 68T468 55T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M137 305T115 305T78 320T63 359Q63 394 97 421T218 448Q291 448 336 416T396 340Q401 326 401 309T402 194V124Q402 76 407 58T428 40Q443 40 448 56T453 109V145H493V106Q492 66 490 59Q481 29 455 12T400 -6T353 12T329 54V58L327 55Q325 52 322 49T314 40T302 29T287 17T269 6T247 -2T221 -8T190 -11Q130 -11 82 20T34 107Q34 128 41 147T68 188T116 225T194 253T304 268H318V290Q318 324 312 340Q290 411 215 411Q197 411 181 410T156 406T148 403Q170 388 170 359Q170 334 154 320ZM126 106Q126 75 150 51T209 26Q247 26 276 49T315 109Q317 116 318 175Q318 233 317 233Q309 233 296 232T251 223T193 203T147 166T126 106Z","M201 0Q189 3 102 3Q26 3 17 0H11V46H25Q48 47 67 52T96 61T121 78T139 96T160 122T180 150L226 210L168 288Q159 301 149 315T133 336T122 351T113 363T107 370T100 376T94 379T88 381T80 383Q74 383 44 385H16V431H23Q59 429 126 429Q219 429 229 431H237V385Q201 381 201 369Q201 367 211 353T239 315T268 274L272 270L297 304Q329 345 329 358Q329 364 327 369T322 376T317 380T310 384L307 385H302V431H309Q324 428 408 428Q487 428 493 431H499V385H492Q443 385 411 368Q394 360 377 341T312 257L296 236L358 151Q424 61 429 57T446 50Q464 46 499 46H516V0H510H502Q494 1 482 1T457 2T432 2T414 3Q403 3 377 3T327 1L304 0H295V46H298Q309 46 320 51T331 63Q331 65 291 120L250 175Q249 174 219 133T185 88Q181 83 181 74Q181 63 188 55T206 46Q208 46 208 23V0H201Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M96 585Q152 666 249 666Q297 666 345 640T423 548Q460 465 460 320Q460 165 417 83Q397 41 362 16T301 -15T250 -22Q224 -22 198 -16T137 16T82 83Q39 165 39 320Q39 494 96 585ZM321 597Q291 629 250 629Q208 629 178 597Q153 571 145 525T137 333Q137 175 145 125T181 46Q209 16 250 16Q290 16 318 46Q347 76 354 130T362 333Q362 478 354 524T321 597Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z","M347 338Q337 338 294 349T231 360Q211 360 197 356T174 346T162 335T155 324L153 320Q150 317 138 317Q117 317 117 325Q117 330 120 339Q133 378 163 406T229 440Q241 442 246 442Q271 442 291 425T329 392T367 375Q389 375 411 408T434 441Q435 442 449 442H462Q468 436 468 434Q468 430 463 420T449 399T432 377T418 358L411 349Q368 298 275 214T160 106L148 94L163 93Q185 93 227 82T290 71Q328 71 360 90T402 140Q406 149 409 151T424 153Q443 153 443 143Q443 138 442 134Q425 72 376 31T278 -11Q252 -11 232 6T193 40T155 57Q111 57 76 -3Q70 -11 59 -11H54H41Q35 -5 35 -2Q35 13 93 84Q132 129 225 214T340 322Q352 338 347 338Z","M33 157Q33 258 109 349T280 441Q340 441 372 389Q373 390 377 395T388 406T404 418Q438 442 450 442Q454 442 457 439T460 434Q460 425 391 149Q320 -135 320 -139Q320 -147 365 -148H390Q396 -156 396 -157T393 -175Q389 -188 383 -194H370Q339 -192 262 -192Q234 -192 211 -192T174 -192T157 -193Q143 -193 143 -185Q143 -182 145 -170Q149 -154 152 -151T172 -148Q220 -148 230 -141Q238 -136 258 -53T279 32Q279 33 272 29Q224 -10 172 -10Q117 -10 75 30T33 157ZM352 326Q329 405 277 405Q242 405 210 374T160 293Q131 214 119 129Q119 126 119 118T118 106Q118 61 136 44T179 26Q233 26 290 98L298 109L352 326Z","M118 -250V750H255V710H158V-210H255V-250H118Z","M22 710V750H159V-250H22V-210H119V710H22Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M26 385Q19 392 19 395Q19 399 22 411T27 425Q29 430 36 430T87 431H140L159 511Q162 522 166 540T173 566T179 586T187 603T197 615T211 624T229 626Q247 625 254 615T261 596Q261 589 252 549T232 470L222 433Q222 431 272 431H323Q330 424 330 420Q330 398 317 385H210L174 240Q135 80 135 68Q135 26 162 26Q197 26 230 60T283 144Q285 150 288 151T303 153H307Q322 153 322 145Q322 142 319 133Q314 117 301 95T267 48T216 6T155 -11Q125 -11 98 4T59 56Q57 64 57 83V101L92 241Q127 382 128 383Q128 385 77 385H26Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M305 251Q305 -145 69 -349H56Q43 -349 39 -347T35 -338Q37 -333 60 -307T108 -239T160 -136T204 27T221 250T204 473T160 636T108 740T60 807T35 839Q35 850 50 850H56H69Q197 743 256 566Q305 425 305 251Z","M109 429Q82 429 66 447T50 491Q50 562 103 614T235 666Q326 666 387 610T449 465Q449 422 429 383T381 315T301 241Q265 210 201 149L142 93L218 92Q375 92 385 97Q392 99 409 186V189H449V186Q448 183 436 95T421 3V0H50V19V31Q50 38 56 46T86 81Q115 113 136 137Q145 147 170 174T204 211T233 244T261 278T284 308T305 340T320 369T333 401T340 431T343 464Q343 527 309 573T212 619Q179 619 154 602T119 569T109 550Q109 549 114 549Q132 549 151 535T170 489Q170 464 154 447T109 429Z"],"math":{"e":{"w":14.624,"h":1.048,"d":1.192,"p":[[0,1,1,0,0,1,0,0,764],[1,1,1,1320,0,2,0,0,722],[2,1,1,2654,0,3,0,0,1388],[3,0.707,0.707,3254,-1084,3,0,0,302],[4,1,1,4542,0,4,0,0,422],[5,1,1,5167,0,5,0,0,819],[6,1,1,6000,0,5,0,0,493],[7,1,1,6500,0,5,0,0,516],[8,1,1,7028,0,5,0,0,333],[9,1,1,7417,0,5,0,0,460],[10,1,1,7917,0,5,0,0,210],[11,1,1,8640,0,6,0,0,468],[12,0.707,0.707,9138,-150,6,0,0,460],[13,1,1,9513,0,6,0,0,255],[3,1,1,9791,0,6,0,0,302],[14,1,1,10136,0,6,0,0,159],[15,1,1,10636,0,6,0,0,694],[11,1,1,11636,0,6,0,0,468],[16,0.707,0.707,12134,-150,6,0,0,330],[13,1,1,12440,0,6,0,0,255],[3,1,1,12718,0,6,0,0,302],[14,1,1,13063,0,6,0,0,159],[17,1,1,13341,0,5,0,0,294],[18,1,1,13730,0,4,0,0,305],[19,0.707,0.707,14221,577,4,0,0,449]],"b":{"1":[31,0,764,680],"2":[1376,133,2042,367],"3":[2709,-1092,4042,950],"4":[4694,-349,14538,1047],"5":[5192,-250,13635,750],"6":[8675,-287,13222,750],"all":[31,-1092,14538,1047]}},"$0":{"w":0.873,"h":0.442,"d":0.287,"p":[[11,1,1,0,0,0,0,0,468],[12,0.707,0.707,498,-150,0,0,0,460]],"b":{"0":[35,-287,823,442],"all":[35,-287,823,442]}},"$1":{"w":0.803,"h":0.442,"d":0.158,"p":[[11,1,1,0,0,0,0,0,468],[16,0.707,0.707,498,-150,0,0,0,330]],"b":{"0":[35,-158,731,442],"all":[35,-158,731,442]}},"$2":{"w":1.366,"h":0.75,"d":0.25,"p":[[11,1,1,0,0,0,0,0,468],[13,1,1,465,0,0,0,0,255],[3,1,1,743,0,0,0,0,302],[14,1,1,1088,0,0,0,0,159]],"b":{"0":[35,-250,1247,750],"all":[35,-250,1247,750]}},"$3":{"w":0.764,"h":0.68,"d":0,"p":[[0,1,1,0,0,0,0,0,764]],"b":{"0":[31,0,764,680],"all":[31,0,764,680]}}},"symbols":[{"m":"$0","say":"z q","mean":"the embedding of the small graph, the query","col":"#E0480E"},{"m":"$1","say":"z t","mean":"the embedding of the piece of the big graph, the target","col":"#2456F5"},{"m":"$2","say":"z of i","mean":"the i-th number in the list","col":"#7A45E6"},{"m":"$3","say":"E","mean":"the violation: how badly the rule is broken. Zero means: it fits","col":"#D42A68"}],"words":[{"word":"anchor","mean":"the fixed node that we compare"},{"word":"k-hop neighborhood","mean":"all nodes within k steps of a node"},{"word":"order embedding space","mean":"a map where a smaller graph lies to the lower left of a bigger one"},{"word":"transitivity","mean":"if A is in B, and B is in C, then A is in C"},{"word":"antisymmetry","mean":"if A is in B, and B is in A, they are the same"},{"word":"order constraint","mean":"the query must be smaller than the target in every place"},{"word":"violation E","mean":"how badly the rule is broken. Zero means: it fits"},{"word":"max-margin loss","mean":"pushes wrong pairs apart, but only up to a limit"}]};
LESSON(
  (() => {
    return {
      id: "12.2",
      tex: {
        e: "\\t1{E}\\;\\t2{=}\\;\\mathop{\\t3{\\sum}}\\limits_{\\t3{i}}\\;\\t4{\\big(}\\t5{\\max(0,}\\;\\t6{z_q[i]-z_t[i]}\\t5{)}\\t4{\\big)^2}",
      },
      symbols: [
        { tex: "z_q", col: "#E0480E", say: "z q", mean: "the embedding of the small graph, the query" },
        { tex: "z_t", col: "#2456F5", say: "z t", mean: "the embedding of the piece of the big graph, the target" },
        { tex: "z[i]", col: "#7A45E6", say: "z of i", mean: "the i-th number in the list" },
        {
          tex: "E",
          col: "#D42A68",
          say: "E",
          mean: "the violation: how badly the rule is broken. Zero means: it fits",
        },
      ],
      scenes: [
        {
          name: "Is it inside?",
          bg: "blue",
          open: {
            n: "12.2",
            t: "Is it hiding|*inside?*",
            sub: "Finding a small graph in a big one, with a neural network",
            size: 122,
          },
          dot: [985, 720, 0.8],
          say: [
            "Here is a small graph. Does it hide somewhere inside the big one? [a]We know that checking every possibility is painfully slow. So let us train a neural network to answer in one look.",
          ],
          draw(S) {
            const { P } = S,
              f = S.q("a", 0.6, 3),
              N = {
                a: [1100, 270, ""],
                b: [1290, 230, ""],
                c: [1210, 400, ""],
                d: [1420, 360, ""],
                e: [1450, 560, ""],
                f: [1300, 600, ""],
                g: [1120, 560, ""],
              };
            S.net(N, "a-b b-c b-d c-d d-e e-f f-g c-g a-c", {
              r: 46,
              col: (k) => ("bcd".includes(k) ? S.mix(P.cream, P.yellow, f) : P.cream),
              hl: { "b-c": f, "b-d": f, "c-d": f },
              hc: P.yellow,
            });
          },
        },
        {
          name: "Look around one node",
          bg: "yellow",
          t: "Look *around one node*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "anchor", "the fixed node that we compare"],
            ["w1", "k-hop neighborhood", "all nodes within k steps of a node"],
          ],
          say: [
            "We make the question smaller. [a]Pick one node of the small graph, the anchor. Pick one node of the big graph. Could these two be the same node?",
            "[b]For that, [w1]we only need the area around the node, a few steps out. [c]So the question is: does the area around the first one fit inside the area around the second one? If it fits somewhere, we have found our small graph, and we also know where.",
          ],
          draw(S) {
            const { P } = S,
              a = S.q("a", 0.5, 0.5),
              b = S.q("b", 0.8, 0.8);
            S.net({ p: [300, 350, ""], q: [210, 560, ""], r: [390, 560, ""] }, "p-q q-r p-r", {
              r: 50,
              col: { p: P.orange, q: P.yellow, r: P.yellow },
              ring: { p: [P.ink, a] },
              id: "qq",
            });
            const N = {
              v: [880, 470, ""],
              a: [760, 350, ""],
              b: [990, 340, ""],
              c: [770, 610, ""],
              d: [1000, 610, ""],
              e: [1150, 470, ""],
              f: [1200, 300, ""],
              g: [640, 480, ""],
              h: [1190, 650, ""],
            };
            const near = "vabcd";
            S.net(N, "v-a v-b a-b v-c v-d b-e d-e e-f a-g c-g d-h e-h", {
              r: 42,
              col: (k) => (k === "v" ? P.orange : S.mix(P.sky, near.includes(k) ? P.yellow : "#EFEAF6", b)),
              ring: { v: [P.ink, S.q("a", 0.5, 2.6)] },
            });
            if (b > 0) {
              S.c.setLineDash([16, 14]);
              S.circ(880, 478, 205 * S.out(b), null, P.orange, 7);
              S.c.setLineDash([]);
            }
            S.lab("small graph", 300, 660, { size: 36, col: P.mg, q: S.q(1, 0.4, 0.6) });
            S.lab("big graph", 900, 750, { size: 36, col: P.mg, q: S.q(1, 0.4, 0.8) });
          },
        },
        {
          name: "An ordered space",
          bg: "pink",
          t: "A space *with an order*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "order embedding space", "a map where a smaller graph lies to the lower left of a bigger one"],
          ],
          say: [
            "Now the clever part. A graph neural network turns each area into a point. But not anywhere! [a]We ask for this rule: [w1]if a graph is inside another, its point lies to the lower left. Smaller in every number.",
            "[b]The query sits at one, two, and the target at three, three. One is less than three, and two is less than three. So it fits inside. [c]Another query sits at two, four. Four is more than three, so the rule is broken. It cannot be inside.",
          ],
          draw(S) {
            const { P } = S,
              pt = (x, y) => [200 + x * 165, 745 - y * 105],
              t = pt(3, 3);
            for (let i = 0; i <= 5; i++) S.poly([pt(i, 0), pt(i, 4.6)], { w: 3, col: "#E9E1F3" });
            for (let j = 0; j <= 4; j++) S.poly([pt(0, j), pt(5.2, j)], { w: 3, col: "#E9E1F3" });
            S.poly([pt(0, 0), pt(5.3, 0)], { w: 6 });
            S.poly([pt(0, 0), pt(0, 4.7)], { w: 6 });
            S.fade(S.q("a", 0.6, 2.4) * 0.55, () => {
              const o = pt(0, 3);
              S.rr(o[0], o[1], t[0] - o[0], pt(0, 0)[1] - o[1], 0);
              S.fill(P.sky);
            });
            const c = (p, l, f, q) => {
              S.circ(...p, 36 * S.back(q), f, P.ink, 6);
              S.txt(l, p[0], p[1] + 2, { size: 38 * q + 0.1, f: S.F.h, col: S.onCol(f) });
            };
            c(t, "t", P.blue, S.q("a", 0.5, 1.6));
            c(pt(1, 2), "q", P.yellow, S.q("b", 0.5, 0.4));
            c(pt(2, 4), "q", P.pink, S.q("c", 0.5, 0.4));
            S.pill("target (3, 3)", 1240, 310, { size: 40, fill: P.blue, q: S.q("a", 0.5, 2) });
            S.pill("(1, 2): inside", 1240, 415, { size: 40, fill: P.yellow, q: S.q("b", 0.5, 6) });
            S.pill("(2, 4): not inside", 1240, 520, { size: 40, fill: P.pink, q: S.q("c", 0.5, 3.4) });
          },
        },
        {
          name: "Why this space fits",
          bg: "lilac",
          t: "Why this *fits so well*",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "transitivity", "if A is in B, and B is in C, then A is in C"],
            ["b", "antisymmetry", "if A is in B, and B is in A, they are the same"],
          ],
          say: [
            'Why does such a space make sense? Because "inside" behaves just like "smaller". [a]If one graph is inside a second, and the second is inside a third, then the first is inside the third. [b]If two graphs are inside each other, they are the same. [c]And a single node is inside every graph. It sits in the corner, at zero.',
          ],
          draw(S) {
            const { P } = S,
              sq = (x, y, s, c) => {
                S.rr(x - s / 2, y - s / 2, s, s, 14);
                S.fill(c, P.ink, 6);
              };
            S.side(
              [
                [
                  "a",
                  "a chain",
                  "one in two, two in three",
                  P.white,
                  () => {
                    sq(0, 0, 220, P.lilac);
                    sq(-20, 18, 145, P.sky);
                    sq(-38, 34, 72, P.yellow);
                  },
                ],
                [
                  "b",
                  "both ways",
                  "then they are equal",
                  P.white,
                  () => {
                    S.txt("=", 0, 0, { size: 120, f: S.F.h });
                    sq(-105, 0, 110, P.yellow);
                    sq(105, 0, 110, P.yellow);
                  },
                ],
                [
                  "c",
                  "one node",
                  "inside everything",
                  P.white,
                  () => {
                    S.poly(
                      [
                        [-110, 95],
                        [130, 95],
                      ],
                      { w: 7 },
                    );
                    S.poly(
                      [
                        [-110, 95],
                        [-110, -100],
                      ],
                      { w: 7 },
                    );
                    S.circ(-110, 95, 26, P.orange, P.ink, 6);
                    [
                      [-20, 20],
                      [60, -40],
                      [110, 30],
                    ].forEach((p) => S.circ(...p, 20, P.sky, P.ink, 5));
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Measure the violation",
          bg: "blue",
          t: "How badly is it *broken?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["a", "order constraint", "the query must be smaller than the target in every place"],
            ["w1", "violation E", "how badly the rule is broken. Zero means: it fits"],
          ],
          say: [
            "To train the network, we need a number that says how badly the rule is broken. [a]For every place in the list, take the query minus the target. [b]If this is negative, fine, count zero. Only a positive number is a problem. [c]Square it, and add up all the places.",
            "[d]One, two against three, three: nothing is broken, [w1]so E is zero. Two, four against three, three: four minus three is one, squared is one. So E is one.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("e", {
              x: 750,
              y: S.lerp(440, 345, u),
              z: S.lerp(135, 105, u),
              ly: S.lerp(660, 480, u),
              cols: { 1: P.mp, 3: P.ml, 4: P.ink, 5: P.mo, 6: P.mb },
              st: [
                ["a", [6], "query minus target", P.blue],
                ["b", [5], "only problems count", P.orange],
                ["c", [3, 4], "square, and add up", P.ml],
                ["d", null],
              ],
            });
            if (S.on("d")) {
              S.lab("(1, 2) and (3, 3)", 430, 570, { size: 46, q: S.q("d", 0.4, 0.3) });
              S.pill("E = 0", 900, 570, { size: 50, fill: P.yellow, q: S.q("d", 0.5, 4) });
              S.lab("(2, 4) and (3, 3)", 430, 680, { size: 46, q: S.q("d", 0.4, 5.5) });
              S.pill("E = 1", 900, 680, { size: 50, fill: P.pink, q: S.q("d", 0.5, 9.6) });
            }
          },
        },
        {
          name: "Training",
          bg: "yellow",
          t: "Learn from *yes* and *no*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "max-margin loss", "pushes wrong pairs apart, but only up to a limit"]],
          say: [
            "Where do the examples come from? We can make as many as we like. [a]For a yes, cut a piece out of the big graph. Start at a node, walk outward for a few steps, and take only some of the neighbors each time. It fits, because it came from there. Then E should be zero.",
            "[b]For a no, spoil the piece: add a wrong edge, or a wrong node. Now it does not fit, and E should be large, [w1]at least as large as a margin. Once it is large enough, we leave it alone, so the points do not run away forever.",
          ],
          draw(S) {
            const { P } = S,
              A = { a: [210, 350, ""], b: [380, 330, ""], c: [300, 480, ""], d: [470, 480, ""] },
              f = (dx, dy) => Object.fromEntries(Object.entries(A).map(([k, p]) => [k, [p[0] + dx, p[1] + dy, ""]]));
            S.net(f(0, 60), "a-b b-c a-c c-d", { r: 42, col: P.sky, id: "b0" });
            S.lab("from the big graph", 340, 650, { size: 34, col: P.mg, q: S.q(1, 0.4, 0.8) });
            const a = S.q("a", 1, 0.5);
            if (a > 0)
              S.net(f(S.lerp(0, 520, a), S.lerp(60, -60, a)), "a-b b-c a-c c-d", {
                at: "a",
                d: 0,
                r: 40,
                col: P.yellow,
                id: "b1",
              });
            if (S.on("b"))
              S.net(f(520, 190), "a-b b-c a-c c-d a~d b-d", {
                at: "b",
                d: 0.1,
                r: 40,
                col: P.pink,
                id: "b2",
                hl: { "b-d": 1, "a~d": 1 },
                hc: P.mp,
              });
            S.pill("yes: E near 0", 1220, 350, { size: 42, fill: P.blue, q: S.q("a", 0.5, 4) });
            S.pill("no: E large", 1220, 560, { size: 42, fill: P.mp, q: S.q("b", 0.5, 4) });
          },
        },
        {
          name: "Using it",
          bg: "pink",
          t: "Now it is *quick*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Once trained, it is quick. [a]Turn all the areas of the big graph into points, once. Then turn the small graph into a point. [b]Compare the numbers. If the violation is below a small limit, the answer is yes.",
            "[c]It is a guess, not a proof. The network can be wrong now and then. But it turns a very hard search into a simple comparison.",
          ],
          draw(S) {
            const { P } = S,
              B = S.sBox(330, 480, 280, 170, 6),
              C = S.sBox(1080, 480, 300, 170, 6);
            S.block("all areas", 330, 480, 280, 170, { q: S.q("a", 0.5, 0.2), col: P.sky, size: 48 });
            S.arrow(B, S.sBox(690, 480, 240, 150, 6), S.q("a", 0.5, 0.8));
            S.mach("GNN", 690, 480, 240, 150, { q: S.q("a", 0.5, 0.9), size: 50 });
            S.arrow(S.sBox(690, 480, 240, 150, 6), C, S.q("a", 0.5, 1.5));
            S.at(
              1080,
              480,
              () => {
                S.rr(-150, -110, 300, 220, 24);
                S.fill(P.white, P.ink, 6);
                [
                  [-90, 60],
                  [-40, -10],
                  [20, 30],
                  [60, -60],
                  [100, 10],
                  [-70, -60],
                ].forEach((p, i) => S.circ(...p, 14, P.blue, P.ink, 4));
                S.circ(-10, 70, 20 * S.back(S.q("b", 0.4, 0.4)), P.orange, P.ink, 5);
              },
              { k: S.back(S.q("a", 0.5, 1.8)) },
            );
            S.pill("E below the limit: yes", 800, 690, { size: 44, q: S.q("b", 0.5, 1.6) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Look at the area around one node, not at the whole graph",
            "Smaller graphs get smaller numbers, in every place",
            "Then a very hard search becomes a quick comparison",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Look at the area around one node, not at the whole graph. [b]Teach the network that smaller graphs get smaller numbers, in every place. [c]Then a very hard search becomes a quick comparison.",
          ],
        },
      ],
    };
  })(),
);
