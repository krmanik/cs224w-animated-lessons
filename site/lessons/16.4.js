(window.BUILD=window.BUILD||{})["16.4"]={"say":["Take a photo of a panda. Change a few dots, so little that no human can see it. And the computer says: this is a gibbon. Image networks can be fooled like that. What about graph neural networks?","Would anybody do that to a graph? Of course, because there is money in it. Buy fake likes, and a shop recommends your product. Build a farm of web pages that link to each other, and you climb in the search results. Make friends with honest people, and your fake account looks honest.","There is one target, whose label the attacker wants to change. In a direct attack, the attacker changes the target itself. For example: change its text, add links, or remove some.","In an indirect attack, the target is not touched. The attacker works through its neighbors: hijack a friend, and change the friend. That is harder, but also harder to notice.","Let us write down the goal of the attacker. The chance of a new, wrong class should go up. The chance of the old, right class should go down. The difference of the logarithms is called the margin.","Before the attack: five percent against ninety. The margin is minus two point nine. After it: eighty percent against ten. Now it is plus two point one. Above zero, the attack has worked.","And there is one condition: change only very little. Otherwise somebody notices.","Finding the best attack is hard, for two reasons. An edge is there, or it is not. You cannot change it by a tiny bit, so walking downhill step by step does not work. And after each change, the network may be trained again. To test every option, you would have to train it thousands of times.","So the attackers use clever shortcuts, that give a good answer quickly.","Researchers tried it on a network of about two thousand eight hundred scientific papers. The network had to guess the topic of each paper. Without an attack, it was right, and very sure. Then they changed just five links of one paper. After that, the network was sure of the wrong topic.","Random changes did much less harm, and indirect attacks were weaker too. So a plain GCN can withstand noise, but not a clever enemy.","Three things to remember. Graph neural networks can be fooled by a few clever changes. A direct attack changes the target itself, and an indirect one works through its neighbors. Five links were enough. Random noise does far less harm."],"who":[0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["w1",0,0.1289],["a",0,0.6237]],"g1":0},{"g0":1,"cues":[["a",1,0.265],["b",1,0.4488],["c",1,0.7597]],"g1":1},{"g0":2,"cues":[["w1",2,0],["a",2,0.352],["b",3,0],["w2",3,0.2874]],"g1":3},{"g0":4,"cues":[["a",4,0.2245],["b",4,0.4643],["w1",4,0.8929],["c",5,0],["d",5,0.4516],["e",6,0]],"g1":6},{"g0":7,"cues":[["a",7,0.1718],["b",7,0.5704]],"g1":8},{"g0":9,"cues":[["a",9,0.4843],["b",9,0.6516],["c",10,0],["w1",10,0.553]],"g1":10},{"g0":11,"cues":[["a",11,0.1106],["b",11,0.3702],["c",11,0.7617]],"g1":11}],"glyphs":["M312 622Q310 623 307 625T303 629T297 631T286 634T270 635T246 636T211 637H184V683H196Q220 680 361 680T526 683H538V637H511Q468 637 447 635T422 631T411 622V533L425 531Q525 519 595 466T665 342Q665 301 642 267T583 209T506 172T425 152L411 150V61Q417 55 421 53T447 48T511 46H538V0H526Q502 3 361 3T196 0H184V46H211Q231 46 245 46T270 47T286 48T297 51T303 54T307 57T312 61V150H310Q309 151 289 153T232 166T160 195Q149 201 136 210T103 238T69 284T56 342Q56 414 128 467T294 530Q309 532 310 533H312V622ZM170 342Q170 207 307 188H312V495H309Q301 495 282 491T231 469T186 423Q170 389 170 342ZM415 188Q487 199 519 236T551 342Q551 384 539 414T507 459T470 481T434 491T415 495H410V188H415Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M42 46H56Q95 46 103 60V68Q103 77 103 91T103 124T104 167T104 217T104 272T104 329Q104 366 104 407T104 482T104 542T103 586T103 603Q100 622 89 628T44 637H26V660Q26 683 28 683L38 684Q48 685 67 686T104 688Q121 689 141 690T171 693T182 694H185V379Q185 62 186 60Q190 52 198 49Q219 46 247 46H263V0H255L232 1Q209 2 183 2T145 3T107 3T57 1L34 0H26V46H42Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M329 409Q373 453 429 453Q459 453 472 434T485 396Q485 382 476 371T449 360Q416 360 412 390Q410 404 415 411Q415 412 416 414V415Q388 412 363 393Q355 388 355 386Q355 385 359 381T368 369T379 351T388 325T392 292Q392 230 343 187T222 143Q172 143 123 171Q112 153 112 133Q112 98 138 81Q147 75 155 75T227 73Q311 72 335 67Q396 58 431 26Q470 -13 470 -72Q470 -139 392 -175Q332 -206 250 -206Q167 -206 107 -175Q29 -140 29 -75Q29 -39 50 -15T92 18L103 24Q67 55 67 108Q67 155 96 193Q52 237 52 292Q52 355 102 398T223 442Q274 442 318 416L329 409ZM299 343Q294 371 273 387T221 404Q192 404 171 388T145 343Q142 326 142 292Q142 248 149 227T179 192Q196 182 222 182Q244 182 260 189T283 207T294 227T299 242Q302 258 302 292T299 343ZM403 -75Q403 -50 389 -34T348 -11T299 -2T245 0H218Q151 0 138 -6Q118 -15 107 -34T95 -74Q95 -84 101 -97T122 -127T170 -155T250 -167Q319 -167 361 -139T403 -75Z","M23 287Q24 290 25 295T30 317T40 348T55 381T75 411T101 433T134 442Q209 442 230 378L240 387Q302 442 358 442Q423 442 460 395T497 281Q497 173 421 82T249 -10Q227 -10 210 -4Q199 1 187 11T168 28L161 36Q160 35 139 -51T118 -138Q118 -144 126 -145T163 -148H188Q194 -155 194 -157T191 -175Q188 -187 185 -190T172 -194Q170 -194 161 -194T127 -193T65 -192Q-5 -192 -24 -194H-32Q-39 -187 -39 -183Q-37 -156 -26 -148H-6Q28 -147 33 -136Q36 -130 94 103T155 350Q156 355 156 364Q156 405 131 405Q109 405 94 377T71 316T59 280Q57 278 43 278H29Q23 284 23 287ZM178 102Q200 26 252 26Q282 26 310 49T356 107Q374 141 392 215T411 325V331Q411 405 350 405Q339 405 328 402T306 393T286 380T269 365T254 350T243 336T235 326L232 322Q232 321 229 308T218 264T204 212Q178 106 178 102Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M28 218Q28 273 48 318T98 391T163 433T229 448Q282 448 320 430T378 380T406 316T415 245Q415 238 408 231H126V216Q126 68 226 36Q246 30 270 30Q312 30 342 62Q359 79 369 104L379 128Q382 131 395 131H398Q415 131 415 121Q415 117 412 108Q393 53 349 21T250 -11Q155 -11 92 58T28 218ZM333 275Q322 403 238 411H236Q228 411 220 410T195 402T166 381T143 340T127 274V267H333V275Z","M90 368Q84 378 76 380T40 385H18V431H24L43 430Q62 430 84 429T116 428Q206 428 221 431H229V385H215Q177 383 177 368Q177 367 221 239L265 113L339 328L333 345Q323 374 316 379Q308 384 278 385H258V431H264Q270 428 348 428Q439 428 454 431H461V385H452Q404 385 404 369Q404 366 418 324T449 234T481 143L496 100L537 219Q579 341 579 347Q579 363 564 373T530 385H522V431H529Q541 428 624 428Q692 428 698 431H703V385H697Q696 385 691 385T682 384Q635 377 619 334L559 161Q546 124 528 71Q508 12 503 1T487 -11H479Q460 -11 456 -4Q455 -3 407 133L361 267Q359 263 266 -4Q261 -11 243 -11H238Q225 -11 220 -3L90 368Z","M370 305T349 305T313 320T297 358Q297 381 312 396Q317 401 317 402T307 404Q281 408 258 408Q209 408 178 376Q131 329 131 219Q131 137 162 90Q203 29 272 29Q313 29 338 55T374 117Q376 125 379 127T395 129H409Q415 123 415 120Q415 116 411 104T395 71T366 33T318 2T249 -11Q163 -11 99 53T34 214Q34 318 99 383T250 448T370 421T404 357Q404 334 387 320Z","M137 305T115 305T78 320T63 359Q63 394 97 421T218 448Q291 448 336 416T396 340Q401 326 401 309T402 194V124Q402 76 407 58T428 40Q443 40 448 56T453 109V145H493V106Q492 66 490 59Q481 29 455 12T400 -6T353 12T329 54V58L327 55Q325 52 322 49T314 40T302 29T287 17T269 6T247 -2T221 -8T190 -11Q130 -11 82 20T34 107Q34 128 41 147T68 188T116 225T194 253T304 268H318V290Q318 324 312 340Q290 411 215 411Q197 411 181 410T156 406T148 403Q170 388 170 359Q170 334 154 320ZM126 106Q126 75 150 51T209 26Q247 26 276 49T315 109Q317 116 318 175Q318 233 317 233Q309 233 296 232T251 223T193 203T147 166T126 106Z","M295 316Q295 356 268 385T190 414Q154 414 128 401Q98 382 98 349Q97 344 98 336T114 312T157 287Q175 282 201 278T245 269T277 256Q294 248 310 236T342 195T359 133Q359 71 321 31T198 -10H190Q138 -10 94 26L86 19L77 10Q71 4 65 -1L54 -11H46H42Q39 -11 33 -5V74V132Q33 153 35 157T45 162H54Q66 162 70 158T75 146T82 119T101 77Q136 26 198 26Q295 26 295 104Q295 133 277 151Q257 175 194 187T111 210Q75 227 54 256T33 318Q33 357 50 384T93 424T143 442T187 447H198Q238 447 268 432L283 424L292 431Q302 440 314 448H322H326Q329 448 335 442V310L329 304H301Q295 310 295 316Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M376 495Q376 511 376 535T377 568Q377 613 367 624T316 637H298V660Q298 683 300 683L310 684Q320 685 339 686T376 688Q393 689 413 690T443 693T454 694H457V390Q457 84 458 81Q461 61 472 55T517 46H535V0Q533 0 459 -5T380 -11H373V44L365 37Q307 -11 235 -11Q158 -11 96 50T34 215Q34 315 97 378T244 442Q319 442 376 393V495ZM373 342Q328 405 260 405Q211 405 173 369Q146 341 139 305T131 211Q131 155 138 120T173 59Q203 26 251 26Q322 26 373 103V342Z","M78 250Q78 274 95 292T138 310Q162 310 180 294T199 251Q199 226 182 208T139 190T96 207T78 250Z"],"math":{"m":{"w":17.417,"h":0.75,"d":0.25,"p":[[0,1,1,0,0,1,0,0,665],[1,1,1,1278,0,2,0,0,722],[2,1,1,2612,0,3,0,0,263],[3,1,1,2890,0,3,0,0,471],[4,1,1,3390,0,3,0,0,485],[5,1,1,4056,0,3,0,0,497],[6,1,1,4559,0,3,0,0,333],[7,1,1,4948,0,3,0,0,542],[8,1,1,5504,0,3,0,0,415],[9,1,1,5948,0,3,0,0,703],[10,1,1,6920,0,3,0,0,415],[2,1,1,7364,0,3,0,0,263],[11,1,1,7642,0,3,0,0,493],[12,1,1,8142,0,3,0,0,359],[12,1,1,8536,0,3,0,0,359],[13,1,1,8930,0,3,0,0,294],[14,1,1,9819,0,2,0,0,694],[2,1,1,11098,0,4,0,0,263],[3,1,1,11376,0,4,0,0,471],[4,1,1,11876,0,4,0,0,485],[5,1,1,12542,0,4,0,0,497],[6,1,1,13045,0,4,0,0,333],[3,1,1,13434,0,4,0,0,471],[2,1,1,13934,0,4,0,0,263],[15,1,1,14212,0,4,0,0,535],[10,1,1,15018,0,4,0,0,415],[2,1,1,15462,0,4,0,0,263],[11,1,1,15740,0,4,0,0,493],[12,1,1,16240,0,4,0,0,359],[12,1,1,16634,0,4,0,0,359],[13,1,1,17028,0,4,0,0,294]],"b":{"1":[56,0,665,683],"2":[1334,133,10513,367],"3":[2638,-250,9224,750],"4":[11124,-250,17322,750],"all":[56,-250,17322,750]}},"$0":{"w":0.722,"h":0.683,"d":0,"p":[[0,1,1,0,0,0,0,0,665]],"b":{"0":[56,0,665,683],"all":[56,0,665,683]}},"$1":{"w":1.559,"h":0.75,"d":0.25,"p":[[5,1,1,0,0,0,0,0,497],[6,1,1,503,0,0,0,0,333],[16,1,1,892,0,0,0,0,199],[13,1,1,1170,0,0,0,0,294]],"b":{"0":[-39,-250,1464,750],"all":[-39,-250,1464,750]}},"$2":{"w":1.278,"h":0.694,"d":0.206,"p":[[2,1,1,0,0,0,0,0,263],[3,1,1,278,0,0,0,0,471],[4,1,1,778,0,0,0,0,485]],"b":{"0":[26,-206,1263,694],"all":[26,-206,1263,694]}}},"symbols":[{"m":"$0","say":"big phi","mean":"the margin of the attack. Above zero: the attack worked","col":"#E0480E"},{"m":"$1","say":"p of a class","mean":"the chance that the network gives to this class","col":"#2456F5"},{"m":"$2","say":"the logarithm","mean":"it turns a ratio into a difference","col":"#7A45E6"}],"words":[{"word":"adversarial example","mean":"an input with tiny changes that fool a network"},{"word":"target node","mean":"the node whose label the attacker wants to change"},{"word":"direct attack","mean":"change the target itself"},{"word":"indirect attack","mean":"change only other nodes, not the target"},{"word":"attacker node","mean":"a node that the attacker controls"},{"word":"margin","mean":"log chance of the wrong class, minus log chance of the right one"},{"word":"robustness","mean":"how well a network keeps its answers when the data is changed"}]};
LESSON(
  (() => {
    return {
      id: "16.4",
      tex: {
        m: "\\t1{\\Phi}\\;\\t2{=}\\;\\t3{\\log p(\\text{new class})}\\;\\t2{-}\\;\\t4{\\log p(\\text{old class})}",
      },
      symbols: [
        {
          tex: "\\Phi",
          col: "#E0480E",
          say: "big phi",
          mean: "the margin of the attack. Above zero: the attack worked",
        },
        {
          tex: "p(\\cdot)",
          col: "#2456F5",
          say: "p of a class",
          mean: "the chance that the network gives to this class",
        },
        { tex: "\\log", col: "#7A45E6", say: "the logarithm", mean: "it turns a ratio into a difference" },
      ],
      scenes: [
        {
          name: "Can you fool it?",
          bg: "orange",
          open: { n: "16.4", t: "Can you|*fool it?*", sub: "Attacks on graph neural networks", size: 150 },
          dot: [985, 720, 0.8],
          chips: [["w1", "adversarial example", "an input with tiny changes that fool a network"]],
          say: [
            "Take a photo of a panda. [w1]Change a few dots, so little that no human can see it. And the computer says: this is a gibbon. [a]Image networks can be fooled like that. What about graph neural networks?",
          ],
          draw(S) {
            const { P } = S;
            S.at(
              1280,
              390,
              () => {
                S.rr(-170, -150, 340, 300, 24);
                S.fill(P.cream, P.ink, 6);
                S.circ(-78, -68, 38, P.ink);
                S.circ(78, -68, 38, P.ink);
                S.circ(0, 10, 100, P.white, P.ink, 6);
                [-38, 38].forEach((x) => {
                  S.c.beginPath();
                  S.c.ellipse(x, -2, 24, 32, x > 0 ? -0.4 : 0.4, 0, 7);
                  S.fill(P.ink);
                  S.circ(x, -4, 9, P.white);
                });
                S.c.beginPath();
                S.c.ellipse(0, 38, 17, 12, 0, 0, 7);
                S.fill(P.ink);
                if (S.on(1, 4.6))
                  for (let i = 0; i < 40; i++) {
                    const q = S.q(1, 0.2, 4.6 + i * 0.03);
                    S.rr(-150 + ((i * 97) % 300), -130 + ((i * 61) % 260), 9 * q + 0.1, 9 * q + 0.1, 2);
                    S.fill([P.orange, P.blue, P.pink][i % 3]);
                  }
              },
              { k: S.back(S.q(1, 0.5, 0.5)) },
            );
            S.flip(
              [
                [1, "panda"],
                [[1, 8], "gibbon!"],
              ],
              (t) => S.pill(t, 1280, 610, { size: 52, fill: t[0] === "p" ? P.ink : P.mp, q: S.q(1, 0.5, 1.4) }),
            );
          },
        },
        {
          name: "Why it matters",
          bg: "yellow",
          t: "Why would anybody *do that?*",
          dot: [800, 790, 0.5],
          say: [
            "Would anybody do that to a graph? Of course, because there is money in it. [a]Buy fake likes, and a shop recommends your product. [b]Build a farm of web pages that link to each other, and you climb in the search results. [c]Make friends with honest people, and your fake account looks honest.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "fake likes",
                  "push a product",
                  P.white,
                  () => {
                    S.ico("cart", -60, 20, 66);
                    S.ico("thumb", 75, -30, 50);
                  },
                ],
                [
                  "b",
                  "link farms",
                  "climb in the search",
                  P.white,
                  () => {
                    const c = S.sC(0, 0, 40, 6);
                    for (let i = 0; i < 7; i++) {
                      const a = (i / 7) * S.PI * 2,
                        p = [Math.cos(a) * 120, Math.sin(a) * 90];
                      S.link(S.sC(...p, 18, 5), c, { w: 6, arrow: 1 });
                      S.circ(...p, 18, P.pink, P.ink, 5);
                    }
                    S.circ(0, 0, 40, P.orange, P.ink, 6);
                  },
                ],
                [
                  "c",
                  "fake friends",
                  "look honest",
                  P.white,
                  () => {
                    S.link(S.sFace(-80, 10, 68), S.sFace(85, 10, 68), { w: 9 });
                    S.face("ana", -80, 10, 68);
                    S.face("eli", 85, 10, 68, { mood: "think" });
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Two ways to attack",
          bg: "pink",
          t: "Direct, or *through a friend*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "target node", "the node whose label the attacker wants to change"],
            ["a", "direct attack", "change the target itself"],
            ["b", "indirect attack", "change only other nodes, not the target"],
            ["w2", "attacker node", "a node that the attacker controls"],
          ],
          say: [
            "[w1]There is one target, whose label the attacker wants to change. [a]In a direct attack, the attacker changes the target itself. For example: change its text, add links, or remove some.",
            "[b]In an indirect attack, the target is not touched. [w2]The attacker works through its neighbors: hijack a friend, and change the friend. That is harder, but also harder to notice.",
          ],
          draw(S) {
            const { P } = S,
              N = {
                t: [560, 480, ""],
                a: [330, 330, ""],
                b: [320, 600, ""],
                c: [780, 340, ""],
                d: [800, 620, ""],
                x: [1030, 480, ""],
              };
            S.net(N, "t-a t-b t-c t-d d-x", {
              r: 54,
              rr: { t: 76 },
              col: (k) => (k === "t" ? P.yellow : k === "d" ? S.mix(P.sky, P.pink, S.q("b", 0.5, 3.4)) : P.sky),
              q: (k) => (k === "x" ? S.q("b", 0.4, 4.4) : 1 * S.q(1, 0.4, 0.5)),
              eq: (e) =>
                e === "d-x"
                  ? S.q("b", 0.4, 5)
                  : e === "t-a"
                    ? S.q(1, 0.5, 0.8) * (1 - S.q("a", 0.5, 6.4) * (1 - S.q("b", 0.4)))
                    : S.q(1, 0.5, 0.8),
              hl: { "d-x": 1 },
              hc: P.mp,
            });
            S.link(S.sC(560, 480, 76, 6), S.sC(560, 730, 40, 6), {
              w: 12,
              col: P.mp,
              q: S.q("a", 0.5, 4.4) * (1 - S.q("b", 0.4)),
              id: "nw",
            });
            S.circ(560, 730, 40 * S.back(S.q("a", 0.4, 4.2) * (1 - S.q("b", 0.4))), P.pink, P.ink, 6);
            S.txt("target", 560, 482, { size: 36 * S.q(1, 0.4, 0.7) + 0.1, f: S.F.h });
            S.pill("direct", 1290, 330, { size: 46, fill: P.mp, q: S.q("a", 0.4, 0.3) });
            S.pill("indirect", 1290, 435, { size: 46, fill: P.ink, q: S.q("b", 0.4, 0.3) });
          },
        },
        {
          name: "What the attacker wants",
          bg: "blue",
          t: "The goal, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "margin", "log chance of the wrong class, minus log chance of the right one"]],
          say: [
            "Let us write down the goal of the attacker. [a]The chance of a new, wrong class should go up. [b]The chance of the old, right class should go down. The difference of the logarithms [w1]is called the margin.",
            "[c]Before the attack: five percent against ninety. The margin is minus two point nine. [d]After it: eighty percent against ten. Now it is plus two point one. Above zero, the attack has worked.",
            "[e]And there is one condition: change only very little. Otherwise somebody notices.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("m", {
              x: 780,
              y: S.lerp(440, 330, u),
              z: S.lerp(125, 98, u),
              a: 125,
              b: 1450,
              ly: S.lerp(650, 450, u),
              cols: { 1: P.mo, 3: P.mp, 4: P.mb },
              st: [
                ["a", [3], "push the wrong one up", P.mp],
                ["b", [4], "push the right one down", P.blue],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              S.lab("before:  5% against 90%", 440, 530, { size: 46, q: S.q("c", 0.4, 0.4) });
              S.pill("−2.9", 860, 530, { size: 50, fill: P.blue, q: S.q("c", 0.5, 4.4) });
              S.lab("after:  80% against 10%", 440, 635, { size: 46, q: S.q("d", 0.4, 0.4) });
              S.pill("+2.1", 860, 635, { size: 50, fill: P.mp, q: S.q("d", 0.5, 4) });
              S.pill("change only a little", 620, 745, { size: 40, fill: P.ink, q: S.q("e", 0.5, 1.2) });
            }
          },
        },
        {
          name: "Why it is hard",
          bg: "lilac",
          t: "Not easy *for the attacker*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Finding the best attack is hard, for two reasons. [a]An edge is there, or it is not. You cannot change it by a tiny bit, so walking downhill step by step does not work. [b]And after each change, the network may be trained again. To test every option, you would have to train it thousands of times.",
            "So the attackers use clever shortcuts, that give a good answer quickly.",
          ],
          draw(S) {
            const { P } = S,
              on = Math.floor(S.t / 1.3) % 2;
            S.at(
              400,
              470,
              () => {
                const A = S.sC(-130, 0, 54, 6),
                  B = S.sC(130, 0, 54, 6);
                S.link(A, B, {
                  w: 12,
                  col: P.orange,
                  q: on ? S.cl(((S.t / 1.3) % 1) * 5) : 1 - S.cl(((S.t / 1.3) % 1) * 5),
                });
                S.circ(-130, 0, 54, P.sky, P.ink, 6);
                S.circ(130, 0, 54, P.sky, P.ink, 6);
              },
              { k: S.back(S.q("a", 0.5, 0.4)) },
            );
            S.pill("there, or not there", 400, 620, { size: 40, fill: P.ink, q: S.q("a", 0.5, 2) });
            S.mach("train", 900, 470, 290, 150, { q: S.q("b", 0.5, 0.8), size: 52 });
            if (S.on("b", 1)) {
              S.at(900, 470, () => {
                const pts = [];
                for (let i = 0; i <= 30; i++) {
                  const a = -2.4 + (i / 30) * 4.6;
                  pts.push([Math.cos(a) * 190, Math.sin(a) * 130]);
                }
                S.poly(pts, { w: 11, col: P.orange, q: S.q("b", 0.8, 1.4) });
              });
            }
            S.pill("again, and again", 900, 650, { size: 40, fill: P.mp, q: S.q("b", 0.5, 3) });
          },
        },
        {
          name: "How bad is it?",
          bg: "yellow",
          t: "How *bad* is it?",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "robustness", "how well a network keeps its answers when the data is changed"]],
          say: [
            "Researchers tried it on a network of about two thousand eight hundred scientific papers. The network had to guess the topic of each paper. [a]Without an attack, it was right, and very sure. [b]Then they changed just five links of one paper. After that, the network was sure of the wrong topic.",
            "[c]Random changes did much less harm, and indirect attacks were weaker too. [w1]So a plain GCN can withstand noise, but not a clever enemy.",
          ],
          draw(S) {
            const { P } = S;
            const V = [
              ["no attack", 0.92, "a", 0.6, P.blue],
              ["5 clever links", -0.85, "b", 1.4, P.mp],
              ["random links", 0.5, "c", 0.6, P.sky],
              ["indirect", 0.3, "c", 2.4, P.lilac],
            ];
            S.poly(
              [
                [190, 480],
                [1180, 480],
              ],
              { w: 6, q: S.q(1, 0.5, 0.5) },
            );
            V.forEach(([t, v, c, d, f], i) => {
              const x = 300 + i * 250,
                q = S.q(c, 0.7, d),
                h = v * 200 * S.out(q);
              if (q > 0) {
                S.rr(x - 60, h > 0 ? 480 - h : 480, 120, Math.max(6, Math.abs(h)), 18);
                S.fill(f, P.ink, 6);
              }
              S.lab(t, x, v > 0 ? 522 : 445, { size: 34, q: S.q(c, 0.4, d) });
            });
            S.lab("right and sure", 360, 248, { size: 32, col: P.mg, q: S.q(1, 0.4, 0.8) });
            S.lab("wrong and sure", 360, 712, { size: 32, col: P.mg, q: S.q(1, 0.4, 0.8) });
            S.lab("a sketch of the result", 700, 765, { size: 30, col: P.mg, q: S.q("c", 0.4, 1) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Graph neural networks can be fooled by a few clever changes",
            "A direct attack changes the target. An indirect one works through its neighbors",
            "Five links were enough. Random noise does far less harm",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Graph neural networks can be fooled by a few clever changes. [b]A direct attack changes the target itself, and an indirect one works through its neighbors. [c]Five links were enough. Random noise does far less harm.",
          ],
        },
      ],
    };
  })(),
);
