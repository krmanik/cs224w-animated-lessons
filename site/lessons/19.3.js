(window.BUILD=window.BUILD||{})["19.3"]={"say":["You have seen many building blocks in this course: layers, aggregations, skip connections. Now you have a new problem, and you want to build a network. Which blocks do you take? How many layers? Let us not guess. Let us measure.","Each choice multiplies the number of designs. Two, four, six, or eight layers. Sum, mean, or max. Several ways to skip, and so on. Together, that is about three hundred fifteen thousand designs.","And there are many tasks. With thirty two tasks, we would need about ten million experiments. Nobody can run all that. So we need a clever way.","Say we want to know: does batch norm help? The usual way: take one network and one task, and try it with and without. But maybe you were just lucky with this pair.","The better way: pick many random networks and random tasks. For each one, run it twice, with and without batch norm, and note who wins. Then count the wins. Here, with batch norm wins four times out of five. Now you can trust the answer.","The researchers did this for many choices, and some answers are clear. Batch norm helps in most cases. Sum is the best aggregation. And the training method Adam is a safe choice.","But other choices depend on the task: how many layers, which skip connections, and the batch size. There is no single best network for everything.","So it depends on the task. But maybe similar tasks like similar networks? Here is a neat way to compare tasks. Take a few fixed models, and rank them on each task: who is first, who is second?","On task A, the ranks are one, two, three, four, five. Task B is almost the same: only two models change places. Task C is very different.","Now take every pair of models. Do the two tasks agree on who is better? Count the pairs that agree, minus those that do not, divided by all pairs. A and B: nine agree, one does not. That gives zero point eight. A and C: three agree, seven do not. Minus zero point four.","Now you have a plan for any new task. Run only twelve fixed models. Find the known task that is most similar. And take the network that was best there.","They tried it on a hard task: which molecules stop the HIV virus? The best earlier score was zero point seven seven one. The best design from a similar task gave zero point seven eight five, a new record at that time. The best design from a very different task: only zero point seven three six.","All of these experiments were run with a free tool called GraphGym. You can use it for your own tasks, too.","Three things to remember. Test a choice on many random networks and tasks, not on one. Batch norm, sum, and Adam are good starts, but the depth depends on the task. For a new task, copy from the most similar known task.","And that was the last lesson of the course. You came from simple dots and lines to networks that help to find new drugs. Well done!"],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.3991]],"g1":0},{"g0":1,"cues":[["w2",1,0],["a",1,0.2371],["w1",1,0.768],["b",2,0],["c",2,0.6573]],"g1":2},{"g0":3,"cues":[["a",4,0],["b",4,0.5738]],"g1":4},{"g0":5,"cues":[["a",5,0.3989],["b",6,0]],"g1":6},{"g0":7,"cues":[["w1",7,0.5781],["a",8,0],["b",9,0],["w2",9,0.2677],["c",9,0.5465],["d",9,0.7844]],"g1":9},{"g0":10,"cues":[["w1",10,0.7285],["a",11,0],["b",11,0.4116],["c",11,0.7415],["w2",12,0.3645]],"g1":12},{"g0":13,"cues":[["a",13,0.1187],["b",13,0.3973],["c",13,0.7534]],"g1":14}],"glyphs":["M295 316Q295 356 268 385T190 414Q154 414 128 401Q98 382 98 349Q97 344 98 336T114 312T157 287Q175 282 201 278T245 269T277 256Q294 248 310 236T342 195T359 133Q359 71 321 31T198 -10H190Q138 -10 94 26L86 19L77 10Q71 4 65 -1L54 -11H46H42Q39 -11 33 -5V74V132Q33 153 35 157T45 162H54Q66 162 70 158T75 146T82 119T101 77Q136 26 198 26Q295 26 295 104Q295 133 277 151Q257 175 194 187T111 210Q75 227 54 256T33 318Q33 357 50 384T93 424T143 442T187 447H198Q238 447 268 432L283 424L292 431Q302 440 314 448H322H326Q329 448 335 442V310L329 304H301Q295 310 295 316Z","M69 609Q69 637 87 653T131 669Q154 667 171 652T188 609Q188 579 171 564T129 549Q104 549 87 564T69 609ZM247 0Q232 3 143 3Q132 3 106 3T56 1L34 0H26V46H42Q70 46 91 49Q100 53 102 60T104 102V205V293Q104 345 102 359T88 378Q74 385 41 385H30V408Q30 431 32 431L42 432Q52 433 70 434T106 436Q123 437 142 438T171 441T182 442H185V62Q190 52 197 50T232 46H255V0H247Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q351 442 364 440T387 434T406 426T421 417T432 406T441 395T448 384T452 374T455 366L457 361L460 365Q463 369 466 373T475 384T488 397T503 410T523 422T546 432T572 439T603 442Q729 442 740 329Q741 322 741 190V104Q741 66 743 59T754 49Q775 46 803 46H819V0H811L788 1Q764 2 737 2T699 3Q596 3 587 0H579V46H595Q656 46 656 62Q657 64 657 200Q656 335 655 343Q649 371 635 385T611 402T585 404Q540 404 506 370Q479 343 472 315T464 232V168V108Q464 78 465 68T468 55T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M42 46H56Q95 46 103 60V68Q103 77 103 91T103 124T104 167T104 217T104 272T104 329Q104 366 104 407T104 482T104 542T103 586T103 603Q100 622 89 628T44 637H26V660Q26 683 28 683L38 684Q48 685 67 686T104 688Q121 689 141 690T171 693T182 694H185V379Q185 62 186 60Q190 52 198 49Q219 46 247 46H263V0H255L232 1Q209 2 183 2T145 3T107 3T57 1L34 0H26V46H42Z","M137 305T115 305T78 320T63 359Q63 394 97 421T218 448Q291 448 336 416T396 340Q401 326 401 309T402 194V124Q402 76 407 58T428 40Q443 40 448 56T453 109V145H493V106Q492 66 490 59Q481 29 455 12T400 -6T353 12T329 54V58L327 55Q325 52 322 49T314 40T302 29T287 17T269 6T247 -2T221 -8T190 -11Q130 -11 82 20T34 107Q34 128 41 147T68 188T116 225T194 253T304 268H318V290Q318 324 312 340Q290 411 215 411Q197 411 181 410T156 406T148 403Q170 388 170 359Q170 334 154 320ZM126 106Q126 75 150 51T209 26Q247 26 276 49T315 109Q317 116 318 175Q318 233 317 233Q309 233 296 232T251 223T193 203T147 166T126 106Z","M36 46H50Q89 46 97 60V68Q97 77 97 91T98 122T98 161T98 203Q98 234 98 269T98 328L97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 60 434T96 436Q112 437 131 438T160 441T171 442H174V373Q213 441 271 441H277Q322 441 343 419T364 373Q364 352 351 337T313 322Q288 322 276 338T263 372Q263 381 265 388T270 400T273 405Q271 407 250 401Q234 393 226 386Q179 341 179 207V154Q179 141 179 127T179 101T180 81T180 66V61Q181 59 183 57T188 54T193 51T200 49T207 48T216 47T225 47T235 46T245 46H276V0H267Q249 3 140 3Q37 3 28 0H20V46H36Z","M27 422Q80 426 109 478T141 600V615H181V431H316V385H181V241Q182 116 182 100T189 68Q203 29 238 29Q282 29 292 100Q293 108 293 146V181H333V146V134Q333 57 291 17Q264 -10 221 -10Q187 -10 162 2T124 33T105 68T98 100Q97 107 97 248V385H18V422H27Z","M69 -66Q91 -66 104 -80T118 -116Q118 -134 109 -145T91 -160Q84 -163 97 -166Q104 -168 111 -168Q131 -168 148 -159T175 -138T197 -106T213 -75T225 -43L242 0L170 183Q150 233 125 297Q101 358 96 368T80 381Q79 382 78 382Q66 385 34 385H19V431H26L46 430Q65 430 88 429T122 428Q129 428 142 428T171 429T200 430T224 430L233 431H241V385H232Q183 385 185 366L286 112Q286 113 332 227L376 341V350Q376 365 366 373T348 383T334 385H331V431H337H344Q351 431 361 431T382 430T405 429T422 429Q477 429 503 431H508V385H497Q441 380 422 345Q420 343 378 235T289 9T227 -131Q180 -204 113 -204Q69 -204 44 -177T19 -116Q19 -89 35 -78T69 -66Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M329 409Q373 453 429 453Q459 453 472 434T485 396Q485 382 476 371T449 360Q416 360 412 390Q410 404 415 411Q415 412 416 414V415Q388 412 363 393Q355 388 355 386Q355 385 359 381T368 369T379 351T388 325T392 292Q392 230 343 187T222 143Q172 143 123 171Q112 153 112 133Q112 98 138 81Q147 75 155 75T227 73Q311 72 335 67Q396 58 431 26Q470 -13 470 -72Q470 -139 392 -175Q332 -206 250 -206Q167 -206 107 -175Q29 -140 29 -75Q29 -39 50 -15T92 18L103 24Q67 55 67 108Q67 155 96 193Q52 237 52 292Q52 355 102 398T223 442Q274 442 318 416L329 409ZM299 343Q294 371 273 387T221 404Q192 404 171 388T145 343Q142 326 142 292Q142 248 149 227T179 192Q196 182 222 182Q244 182 260 189T283 207T294 227T299 242Q302 258 302 292T299 343ZM403 -75Q403 -50 389 -34T348 -11T299 -2T245 0H218Q151 0 138 -6Q118 -15 107 -34T95 -74Q95 -84 101 -97T122 -127T170 -155T250 -167Q319 -167 361 -139T403 -75Z","M28 218Q28 273 48 318T98 391T163 433T229 448Q282 448 320 430T378 380T406 316T415 245Q415 238 408 231H126V216Q126 68 226 36Q246 30 270 30Q312 30 342 62Q359 79 369 104L379 128Q382 131 395 131H398Q415 131 415 121Q415 117 412 108Q393 53 349 21T250 -11Q155 -11 92 58T28 218ZM333 275Q322 403 238 411H236Q228 411 220 410T195 402T166 381T143 340T127 274V267H333V275Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M376 495Q376 511 376 535T377 568Q377 613 367 624T316 637H298V660Q298 683 300 683L310 684Q320 685 339 686T376 688Q393 689 413 690T443 693T454 694H457V390Q457 84 458 81Q461 61 472 55T517 46H535V0Q533 0 459 -5T380 -11H373V44L365 37Q307 -11 235 -11Q158 -11 96 50T34 215Q34 315 97 378T244 442Q319 442 376 393V495ZM373 342Q328 405 260 405Q211 405 173 369Q146 341 139 305T131 211Q131 155 138 120T173 59Q203 26 251 26Q322 26 373 103V342Z","M36 -148H50Q89 -148 97 -134V-126Q97 -119 97 -107T97 -77T98 -38T98 6T98 55T98 106Q98 140 98 177T98 243T98 296T97 335T97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 61 434T98 436Q115 437 135 438T165 441T176 442H179V416L180 390L188 397Q247 441 326 441Q407 441 464 377T522 216Q522 115 457 52T310 -11Q242 -11 190 33L182 40V-45V-101Q182 -128 184 -134T195 -145Q216 -148 244 -148H260V-194H252L228 -193Q205 -192 178 -192T140 -191Q37 -191 28 -194H20V-148H36ZM424 218Q424 292 390 347T305 402Q234 402 182 337V98Q222 26 294 26Q345 26 384 80T424 218Z"],"math":{"t":{"w":13.822,"h":1.37,"d":0.88,"p":[[0,1,1,0,0,1,0,0,359],[1,1,1,394,0,1,0,0,255],[2,1,1,672,0,1,0,0,819],[1,1,1,1505,0,1,0,0,255],[3,1,1,1783,0,1,0,0,263],[4,1,1,2061,0,1,0,0,493],[5,1,1,2561,0,1,0,0,364],[1,1,1,2953,0,1,0,0,255],[6,1,1,3231,0,1,0,0,333],[7,1,1,3620,0,1,0,0,508],[8,1,1,4704,0,2,0,0,722],[4,1,1,6258,676,3,0,0,493],[9,1,1,6758,676,3,0,0,485],[5,1,1,7258,676,3,0,0,364],[10,1,1,7650,676,3,0,0,415],[10,1,1,8094,676,3,0,0,415],[11,1,1,8927,676,2,0,0,694],[12,1,1,10094,676,4,0,0,535],[1,1,1,10650,676,4,0,0,255],[0,1,1,10928,676,4,0,0,359],[4,1,1,11322,676,4,0,0,493],[9,1,1,11822,676,4,0,0,485],[5,1,1,12322,676,4,0,0,364],[10,1,1,12714,676,4,0,0,415],[10,1,1,13158,676,4,0,0,415],[4,1,1,8217,-686,5,0,0,493],[3,1,1,8717,-686,5,0,0,263],[3,1,1,8995,-686,5,0,0,263],[13,1,1,9523,-686,5,0,0,522],[4,1,1,10079,-686,5,0,0,493],[1,1,1,10579,-686,5,0,0,255],[5,1,1,10857,-686,5,0,0,364],[0,1,1,11249,-686,5,0,0,359],[-1,1,1,6158,220,2,7544.4,60,7544.4]],"b":{"1":[33,-204,4128,694],"2":[4760,133,13702,946],"3":[6292,470,8509,1129],"4":[10128,470,13573,1370],"5":[8251,-880,11608,8],"all":[33,-880,13702,1370]}},"$0":{"w":4.148,"h":0.694,"d":0.204,"p":[[0,1,1,0,0,0,0,0,359],[1,1,1,394,0,0,0,0,255],[2,1,1,672,0,0,0,0,819],[1,1,1,1505,0,0,0,0,255],[3,1,1,1783,0,0,0,0,263],[4,1,1,2061,0,0,0,0,493],[5,1,1,2561,0,0,0,0,364],[1,1,1,2953,0,0,0,0,255],[6,1,1,3231,0,0,0,0,333],[7,1,1,3620,0,0,0,0,508]],"b":{"0":[33,-204,4128,694],"all":[33,-204,4128,694]}},"$1":{"w":1.726,"h":0.669,"d":0.194,"p":[[13,1,1,0,0,0,0,0,522],[4,1,1,556,0,0,0,0,493],[1,1,1,1056,0,0,0,0,255],[5,1,1,1334,0,0,0,0,364]],"b":{"0":[20,-194,1698,669],"all":[20,-194,1698,669]}}},"symbols":[{"m":"$0","say":"similarity","mean":"1 means the same ranking, minus 1 means exactly the opposite","col":"#E0480E"},{"m":"$1","say":"pair","mean":"two models. The tasks agree if the same one of the two wins in both","col":"#2456F5"}],"words":[{"word":"design space","mean":"all the networks you could build"},{"word":"design","mean":"one concrete network, with every choice made"},{"word":"task space","mean":"all the problems you could solve"},{"word":"controlled random search","mean":"compare one choice on many random networks and tasks"},{"word":"design dimension","mean":"one kind of choice, such as the number of layers"},{"word":"anchor models","mean":"a few fixed networks that are run on every task"},{"word":"rank correlation (Kendall)","mean":"how well two rankings agree, from minus one to one"},{"word":"transferring designs","mean":"using the best network of a similar task"},{"word":"GraphGym","mean":"a free tool for testing many network designs"}]};
LESSON(
  (() => {
    return {
      id: "19.3",
      tex: {
        t: "\\t1{\\text{similarity}}\\;\\t2{=}\\;\\t2{\\frac{\\t3{\\text{agree}}\\,-\\,\\t4{\\text{disagree}}}{\\t5{\\text{all pairs}}}}",
      },
      symbols: [
        {
          tex: "\\text{similarity}",
          col: "#E0480E",
          say: "similarity",
          mean: "1 means the same ranking, minus 1 means exactly the opposite",
        },
        {
          tex: "\\text{pair}",
          col: "#2456F5",
          say: "pair",
          mean: "two models. The tasks agree if the same one of the two wins in both",
        },
      ],
      scenes: [
        {
          name: "So many choices",
          bg: "yellow",
          open: { n: "19.3", t: "So many|*choices*", sub: "The design space of graph neural networks", size: 150 },
          dot: [985, 720, 0.8],
          say: [
            "You have seen many building blocks in this course: layers, aggregations, skip connections. [a]Now you have a new problem, and you want to build a network. Which blocks do you take? How many layers? Let us not guess. Let us measure.",
          ],
          draw(S) {
            const { P } = S,
              T = ["layers", "sum or mean?", "skip?", "batch norm?", "learning rate"];
            T.forEach((t, i) =>
              S.at(
                1290,
                250 + i * 96,
                () => {
                  S.rr(-190, -38, 380, 76, 20);
                  S.fill([P.orange, P.sky, P.pink, P.lilac, P.cream][i], P.ink, 6);
                  S.txt(t, -20, 2, { size: 36, f: S.F.h });
                  const u = Math.sin(S.t * (0.7 + i * 0.13) + i) * 0.5 + 0.5;
                  S.circ(152, 0, 20, P.white, P.ink, 5);
                  S.poly(
                    [
                      [152, 0],
                      [152 + Math.cos(u * 4 - 2) * 13, Math.sin(u * 4 - 2) * 13],
                    ],
                    { w: 6 },
                  );
                },
                { k: S.back(S.q(1, 0.4, 0.6 + i * 0.35)) },
              ),
            );
          },
        },
        {
          name: "Count the choices",
          bg: "blue",
          t: "How many *designs* are there?",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w2", "design space", "all the networks you could build"],
            ["w1", "design", "one concrete network, with every choice made"],
            ["b", "task space", "all the problems you could solve"],
          ],
          say: [
            "[w2]Each choice multiplies the number of designs. [a]Two, four, six, or eight layers. Sum, mean, or max. Several ways to skip, and so on. Together, that is [w1]about three hundred fifteen thousand designs.",
            "[b]And there are many tasks. With thirty two tasks, we would need about ten million experiments. [c]Nobody can run all that. So we need a clever way.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["layers", ["2", "4", "6", "8"]],
              ["aggregation", ["sum", "mean", "max"]],
              ["skip", ["none", "add", "stack"]],
            ].forEach(([t, o], i) => {
              const y = 310 + i * 105;
              S.lab(t, 150, y, { size: 42, al: "left", q: S.q("a", 0.4, 0.3 + i * 1.6) });
              o.forEach((v, j) =>
                S.cell(v, 500 + j * 150, y, 132, 74, { size: 36, q: S.q("a", 0.35, 0.6 + i * 1.6 + j * 0.15), hot: 0 }),
              );
            });
            S.lab("… and more", 1190, 520, { size: 34, col: P.mg, q: S.q("a", 0.4, 5.4) });
            S.lab("315,000 designs", 330, 650, { size: 48, col: P.mb, q: S.q("a", 0.5, 7) });
            S.lab("× 32 tasks", 690, 650, { size: 48, q: S.q("b", 0.5, 1.6) });
            S.pill("≈ 10 million", 1040, 650, { size: 50, fill: P.mp, q: S.q("b", 0.5, 3) });
          },
        },
        {
          name: "A fair test",
          bg: "paper",
          t: [
            [1, "The *usual* way"],
            ["a", "A *fairer* way"],
          ],
          dot: [1410, 700, 0.75],
          chips: [["a", "controlled random search", "compare one choice on many random networks and tasks"]],
          say: [
            "Say we want to know: does batch norm help? The usual way: take one network and one task, and try it with and without. But maybe you were just lucky with this pair.",
            "[a]The better way: pick many random networks and random tasks. For each one, run it twice, with and without batch norm, and note who wins. [b]Then count the wins. Here, with batch norm wins four times out of five. Now you can trust the answer.",
          ],
          draw(S) {
            const { P } = S,
              R = [
                ["3 layers · task 7", 1],
                ["8 layers · task 2", 1],
                ["4 layers · task 19", 0],
                ["6 layers · task 11", 1],
                ["2 layers · task 30", 1],
              ],
              a = S.on("a");
            S.lab("with", 820, 265, { size: 38, q: S.q(1, 0.4, 2) });
            S.lab("without", 1040, 265, { size: 38, q: S.q(1, 0.4, 2.2) });
            R.forEach(([t, w], i) => {
              const y = 335 + i * 88,
                c = i ? "a" : 1,
                d = i ? 2 + i * 0.7 : 3;
              S.lab(t, 470, y, { size: 40, q: S.q(c, 0.4, d) });
              [1, 0].forEach((k) =>
                S.at(
                  k ? 820 : 1040,
                  y,
                  () => {
                    S.circ(0, 0, 32, k === w ? P.yellow : P.white, P.ink, 5);
                    k === w ? S.ico("trophy", 0, 0, 17) : S.txt("2", 0, 2, { size: 34, f: S.F.h, col: P.mg });
                  },
                  { k: S.back(S.q(c, 0.4, d + 0.5)) },
                ),
              );
            });
            S.pill("4 of 5 wins", 700, 800 - 5, { size: 40, q: S.q("b", 0.5, 2) });
          },
        },
        {
          name: "What wins?",
          bg: "pink",
          t: "What *usually wins?*",
          dot: [800, 790, 0.5],
          chips: [["b", "design dimension", "one kind of choice, such as the number of layers"]],
          say: [
            "The researchers did this for many choices, and some answers are clear. [a]Batch norm helps in most cases. Sum is the best aggregation. And the training method Adam is a safe choice.",
            "[b]But other choices depend on the task: how many layers, which skip connections, and the batch size. There is no single best network for everything.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "clear winners",
                  "almost always good",
                  P.white,
                  () =>
                    ["batch norm", "sum", "Adam"].forEach((t, i) =>
                      S.pill(t, 0, -85 + i * 78, { size: 36, fill: [P.orange, P.blue, P.ml][i] }),
                    ),
                ],
                [
                  "b",
                  "it depends",
                  "on your task",
                  P.white,
                  () =>
                    ["how many layers", "which skips", "batch size"].forEach((t, i) =>
                      S.pill(t, 0, -85 + i * 78, { size: 36, fill: P.ink }),
                    ),
                ],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 50 },
            );
          },
        },
        {
          name: "Are two tasks alike?",
          bg: "lilac",
          t: "Are two tasks *alike?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "anchor models", "a few fixed networks that are run on every task"],
            ["w2", "rank correlation (Kendall)", "how well two rankings agree, from minus one to one"],
          ],
          say: [
            "So it depends on the task. But maybe similar tasks like similar networks? Here is a neat way to compare tasks. [w1]Take a few fixed models, and rank them on each task: who is first, who is second?",
            "[a]On task A, the ranks are one, two, three, four, five. Task B is almost the same: only two models change places. Task C is very different.",
            "[b]Now take every pair of models. Do the two tasks agree on who is better? [w2]Count the pairs that agree, minus those that do not, divided by all pairs. [c]A and B: nine agree, one does not. That gives zero point eight. [d]A and C: three agree, seven do not. Minus zero point four.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("b", 0.6),
              R = [
                ["A", [1, 2, 3, 4, 5], 1],
                ["B", [1, 3, 2, 4, 5], 6],
                ["C", [5, 1, 4, 3, 2], 10],
              ];
            R.forEach(([t, v, d], i) => {
              const y = S.lerp(330 + i * 125, 275 + i * 88, u),
                k = S.lerp(1, 0.78, u);
              S.lab("task " + t, 200, y, { size: 46 * k, q: S.q("a", 0.4, d - 0.6) });
              v.forEach((r, j) =>
                S.cell(String(r), 370 + j * S.lerp(120, 96, u), y, 104 * k, 96 * k, {
                  size: 48 * k,
                  hot: r === 1 ? 1 : 0,
                  hcol: P.yellow,
                  q: S.q("a", 0.35, d + j * 0.12),
                }),
              );
            });
            S.lab("5 models, ranked 1 to 5", 600, S.lerp(690, 700, 0), {
              size: 34,
              col: P.mg,
              q: S.q("a", 0.4, 2) * (1 - u),
            });
            if (S.on("b")) {
              S.eq("t", 740, 598, 80, { q: S.q("b", 0.6, 0.6), cols: { 1: P.mo, 3: P.mb, 4: P.mp, 5: P.ml } });
              S.pill("A and B: (9 − 1) / 10 = 0.8", 420, 740, { size: 38, fill: P.blue, q: S.q("c", 0.4, 3) });
              S.pill("A and C: (3 − 7) / 10 = −0.4", 980, 740, { size: 38, fill: P.mp, q: S.q("d", 0.4, 3) });
            }
          },
        },
        {
          name: "Use it",
          bg: "blue",
          t: "Copy from *a similar task*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "transferring designs", "using the best network of a similar task"],
            ["w2", "GraphGym", "a free tool for testing many network designs"],
          ],
          say: [
            "Now you have a plan for any new task. Run only twelve fixed models. Find the known task that is most similar. [w1]And take the network that was best there.",
            "[a]They tried it on a hard task: which molecules stop the HIV virus? The best earlier score was zero point seven seven one. [b]The best design from a similar task gave zero point seven eight five, a new record at that time. [c]The best design from a very different task: only zero point seven three six.",
            "All of these experiments were run with [w2]a free tool called GraphGym. You can use it for your own tasks, too.",
          ],
          draw(S) {
            const { P } = S;
            const B = [
              ["earlier best", 0.771, "a", 4.4, P.sky, ""],
              ["from a similar task", 0.785, "b", 2.4, P.orange, "0.47"],
              ["from a different task", 0.736, "c", 2.4, P.pink, "−0.61"],
            ];
            B.forEach(([t, v, c, d, f, s], i) => {
              const y = 330 + i * 140,
                q = S.q(c, 0.7, d),
                w = (v - 0.7) * 7000 * S.out(q);
              S.lab(t, 150, y, { size: 38, al: "left", q: S.q(c, 0.4, d - 0.6) });
              if (q > 0) {
                S.rr(560, y - 38, Math.max(8, w), 76, 16);
                S.fill(f, P.ink, 6);
              }
              S.lab(v.toFixed(3), 560 + (v - 0.7) * 7000 + 80, y, { size: 44, q: S.cl(q * 2 - 1) });
            });
            S.poly(
              [
                [560, 270],
                [560, 670],
              ],
              { w: 6, q: S.q("a", 0.4, 3.6) },
            );
            S.lab("the bars start at 0.7", 760, 735, { size: 30, col: P.mg, q: S.q("a", 0.4, 4.6) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Test a choice on many random networks and tasks, not on one",
            "Batch norm, sum and Adam are good starts. Depth depends on the task",
            "For a new task, copy from the most similar known task",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Test a choice on many random networks and tasks, not on one. [b]Batch norm, sum, and Adam are good starts, but the depth depends on the task. [c]For a new task, copy from the most similar known task.",
            "And that was the last lesson of the course. You came from simple dots and lines to networks that help to find new drugs. Well done!",
          ],
        },
      ],
    };
  })(),
);
