(window.BUILD=window.BUILD||{})["3.1"]={"say":["In the last lessons, we designed the numbers for a node by hand. And for every new task, we had to start again.","Now let the computer find the numbers itself. One list per node, called an embedding. And use the same list for many tasks: label the nodes, group them, or guess missing links.","Here is the goal. Every node becomes a point on a map. Ana, Ben, and Cal are friends, so their points should land close together. Eli and Zoe should land in another place.","So similar nodes in the graph become close points on the map. The real maps have many more than two directions, often a hundred or more. But the idea is the same.","We need a way to score two lists. We use the dot product. Multiply the first numbers, multiply the second numbers, and add up.","Ana and Ben: zero point nine times zero point eight, plus zero point two times zero point one. That is zero point seven four.","Ana and Zoe: zero point nine times zero point one, plus zero point two times zero point nine. Only zero point two seven. A bigger score means more alike.","So here is the whole plan in one line. On the left, how similar two nodes really are, in the graph. On the right, the dot product of their embeddings. Remember, the small T just means: multiply number by number, and add up.","The curly sign in the middle says that both sides should be about equal. Training means changing the lists until they are.","Every method has to make three choices. One, the encoder: how does a node become a list of numbers? Two, the decoder: how do two lists become one score? We picked the dot product. And three, the big one: what does similar mean in the graph?","Remember, an encoder turns a node into its list of numbers. The simplest encoder is just a big table, called *Z*. Every node owns one column. And the numbers in that column are its embedding. Want the embedding of Ben? Take out his column. That is all. No calculation, just a lookup.","At the start, the columns hold random numbers. Then we train the numbers in the table directly, until close nodes get similar columns.","So the table is all there is to learn. It needs no labels, and no extra facts about the nodes. That is why one table can serve many tasks.","The lookup can be written as math, too. Take the table *Z*. Then make a list with one place for each node. Put a one at Ben, and a zero everywhere else. This is a one hot vector, and we call it *v*.","Now multiply the table by that list. Every column gets multiplied by zero, and disappears. Only the column of Ben is multiplied by one, so it stays. And that is the answer: the embedding of Ben.","Why is this called a shallow encoder? Because there is only one step between the node and its numbers: the lookup. There are no layers.","A deep encoder is different. It computes the numbers in several layers, from the neighbors, and from facts about the node. That is a graph neural network, and we build one in lecture six.","Shallow is simple, but it has a price. Every node needs its own column. With a million nodes, and a hundred numbers each, that is a hundred million numbers to learn. And a node that joins tomorrow has no column at all.","Three things to remember. An embedding is a list of numbers, that the computer learns for each node. The dot product scores how alike two lists are. We train until nodes that are similar in the graph also get a high dot product."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",1,0],["w1",1,0.2614],["b",1,0.4886]],"g1":1},{"g0":2,"cues":[["a",2,0.3216],["b",2,0.7602],["c",3,0]],"g1":3},{"g0":4,"cues":[["w1",4,0.2698],["a",4,0.4603],["b",5,0],["c",6,0],["d",6,0.7908]],"g1":6},{"g0":7,"cues":[["a",7,0.1749],["b",7,0.4484],["c",8,0]],"g1":8},{"g0":9,"cues":[["a",9,0.1667],["b",9,0.4167],["c",9,0.75]],"g1":9},{"g0":10,"cues":[["w1",10,0.2076],["a",10,0.4152],["b",10,0.6851],["c",11,0]],"g1":12},{"g0":13,"cues":[["a",13,0.2062],["b",13,0.299],["c",14,0],["d",14,0.768]],"g1":14},{"g0":15,"cues":[["a",15,0.2815],["b",16,0],["c",17,0]],"g1":17},{"g0":18,"cues":[["a",18,0.114],["b",18,0.443],["c",18,0.6535]],"g1":18}],"glyphs":["M295 316Q295 356 268 385T190 414Q154 414 128 401Q98 382 98 349Q97 344 98 336T114 312T157 287Q175 282 201 278T245 269T277 256Q294 248 310 236T342 195T359 133Q359 71 321 31T198 -10H190Q138 -10 94 26L86 19L77 10Q71 4 65 -1L54 -11H46H42Q39 -11 33 -5V74V132Q33 153 35 157T45 162H54Q66 162 70 158T75 146T82 119T101 77Q136 26 198 26Q295 26 295 104Q295 133 277 151Q257 175 194 187T111 210Q75 227 54 256T33 318Q33 357 50 384T93 424T143 442T187 447H198Q238 447 268 432L283 424L292 431Q302 440 314 448H322H326Q329 448 335 442V310L329 304H301Q295 310 295 316Z","M69 609Q69 637 87 653T131 669Q154 667 171 652T188 609Q188 579 171 564T129 549Q104 549 87 564T69 609ZM247 0Q232 3 143 3Q132 3 106 3T56 1L34 0H26V46H42Q70 46 91 49Q100 53 102 60T104 102V205V293Q104 345 102 359T88 378Q74 385 41 385H30V408Q30 431 32 431L42 432Q52 433 70 434T106 436Q123 437 142 438T171 441T182 442H185V62Q190 52 197 50T232 46H255V0H247Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q351 442 364 440T387 434T406 426T421 417T432 406T441 395T448 384T452 374T455 366L457 361L460 365Q463 369 466 373T475 384T488 397T503 410T523 422T546 432T572 439T603 442Q729 442 740 329Q741 322 741 190V104Q741 66 743 59T754 49Q775 46 803 46H819V0H811L788 1Q764 2 737 2T699 3Q596 3 587 0H579V46H595Q656 46 656 62Q657 64 657 200Q656 335 655 343Q649 371 635 385T611 402T585 404Q540 404 506 370Q479 343 472 315T464 232V168V108Q464 78 465 68T468 55T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M42 46H56Q95 46 103 60V68Q103 77 103 91T103 124T104 167T104 217T104 272T104 329Q104 366 104 407T104 482T104 542T103 586T103 603Q100 622 89 628T44 637H26V660Q26 683 28 683L38 684Q48 685 67 686T104 688Q121 689 141 690T171 693T182 694H185V379Q185 62 186 60Q190 52 198 49Q219 46 247 46H263V0H255L232 1Q209 2 183 2T145 3T107 3T57 1L34 0H26V46H42Z","M137 305T115 305T78 320T63 359Q63 394 97 421T218 448Q291 448 336 416T396 340Q401 326 401 309T402 194V124Q402 76 407 58T428 40Q443 40 448 56T453 109V145H493V106Q492 66 490 59Q481 29 455 12T400 -6T353 12T329 54V58L327 55Q325 52 322 49T314 40T302 29T287 17T269 6T247 -2T221 -8T190 -11Q130 -11 82 20T34 107Q34 128 41 147T68 188T116 225T194 253T304 268H318V290Q318 324 312 340Q290 411 215 411Q197 411 181 410T156 406T148 403Q170 388 170 359Q170 334 154 320ZM126 106Q126 75 150 51T209 26Q247 26 276 49T315 109Q317 116 318 175Q318 233 317 233Q309 233 296 232T251 223T193 203T147 166T126 106Z","M36 46H50Q89 46 97 60V68Q97 77 97 91T98 122T98 161T98 203Q98 234 98 269T98 328L97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 60 434T96 436Q112 437 131 438T160 441T171 442H174V373Q213 441 271 441H277Q322 441 343 419T364 373Q364 352 351 337T313 322Q288 322 276 338T263 372Q263 381 265 388T270 400T273 405Q271 407 250 401Q234 393 226 386Q179 341 179 207V154Q179 141 179 127T179 101T180 81T180 66V61Q181 59 183 57T188 54T193 51T200 49T207 48T216 47T225 47T235 46T245 46H276V0H267Q249 3 140 3Q37 3 28 0H20V46H36Z","M27 422Q80 426 109 478T141 600V615H181V431H316V385H181V241Q182 116 182 100T189 68Q203 29 238 29Q282 29 292 100Q293 108 293 146V181H333V146V134Q333 57 291 17Q264 -10 221 -10Q187 -10 162 2T124 33T105 68T98 100Q97 107 97 248V385H18V422H27Z","M69 -66Q91 -66 104 -80T118 -116Q118 -134 109 -145T91 -160Q84 -163 97 -166Q104 -168 111 -168Q131 -168 148 -159T175 -138T197 -106T213 -75T225 -43L242 0L170 183Q150 233 125 297Q101 358 96 368T80 381Q79 382 78 382Q66 385 34 385H19V431H26L46 430Q65 430 88 429T122 428Q129 428 142 428T171 429T200 430T224 430L233 431H241V385H232Q183 385 185 366L286 112Q286 113 332 227L376 341V350Q376 365 366 373T348 383T334 385H331V431H337H344Q351 431 361 431T382 430T405 429T422 429Q477 429 503 431H508V385H497Q441 380 422 345Q420 343 378 235T289 9T227 -131Q180 -204 113 -204Q69 -204 44 -177T19 -116Q19 -89 35 -78T69 -66Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M21 287Q21 295 30 318T55 370T99 420T158 442Q204 442 227 417T250 358Q250 340 216 246T182 105Q182 62 196 45T238 27T291 44T328 78L339 95Q341 99 377 247Q407 367 413 387T427 416Q444 431 463 431Q480 431 488 421T496 402L420 84Q419 79 419 68Q419 43 426 35T447 26Q469 29 482 57T512 145Q514 153 532 153Q551 153 551 144Q550 139 549 130T540 98T523 55T498 17T462 -8Q454 -10 438 -10Q372 -10 347 46Q345 45 336 36T318 21T296 6T267 -6T233 -11Q189 -11 155 7Q103 38 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z","M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M55 319Q55 360 72 393T114 444T163 472T205 482Q207 482 213 482T223 483Q262 483 296 468T393 413L443 381Q502 346 553 346Q609 346 649 375T694 454Q694 465 698 474T708 483Q722 483 722 452Q722 386 675 338T555 289Q514 289 468 310T388 357T308 404T224 426Q164 426 125 393T83 318Q81 289 69 289Q55 289 55 319ZM55 85Q55 126 72 159T114 210T163 238T205 248Q207 248 213 248T223 249Q262 249 296 234T393 179L443 147Q502 112 553 112Q609 112 649 141T694 220Q694 249 708 249T722 217Q722 153 675 104T555 55Q514 55 468 76T388 123T308 170T224 192Q164 192 125 159T83 84Q80 55 69 55Q55 55 55 85Z","M347 338Q337 338 294 349T231 360Q211 360 197 356T174 346T162 335T155 324L153 320Q150 317 138 317Q117 317 117 325Q117 330 120 339Q133 378 163 406T229 440Q241 442 246 442Q271 442 291 425T329 392T367 375Q389 375 411 408T434 441Q435 442 449 442H462Q468 436 468 434Q468 430 463 420T449 399T432 377T418 358L411 349Q368 298 275 214T160 106L148 94L163 93Q185 93 227 82T290 71Q328 71 360 90T402 140Q406 149 409 151T424 153Q443 153 443 143Q443 138 442 134Q425 72 376 31T278 -11Q252 -11 232 6T193 40T155 57Q111 57 76 -3Q70 -11 59 -11H54H41Q35 -5 35 -2Q35 13 93 84Q132 129 225 214T340 322Q352 338 347 338Z","M55 642T55 648T59 659T66 666T71 668H708Q723 660 723 648T708 628H409V15Q402 2 391 0Q387 0 384 1T379 3T375 6T373 9T371 13T369 16V628H71Q70 628 67 630T59 637Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M58 8Q58 23 64 35Q64 36 329 334T596 635L586 637Q575 637 512 637H500H476Q442 637 420 635T365 624T311 598T266 548T228 469Q227 466 226 463T224 458T223 453T222 450L221 448Q218 443 202 443Q185 443 182 453L214 561Q228 606 241 651Q249 679 253 681Q256 683 487 683H718Q723 678 723 675Q723 673 717 649Q189 54 188 52L185 49H274Q369 50 377 51Q452 60 500 100T579 247Q587 272 590 277T603 282H607Q628 282 628 271Q547 5 541 2Q538 0 300 0H124Q58 0 58 8Z"],"math":{"s":{"w":10.473,"h":0.885,"d":0.255,"p":[[0,1,1,0,0,1,0,0,359],[1,1,1,394,0,1,0,0,255],[2,1,1,672,0,1,0,0,819],[1,1,1,1505,0,1,0,0,255],[3,1,1,1783,0,1,0,0,263],[4,1,1,2061,0,1,0,0,493],[5,1,1,2561,0,1,0,0,364],[1,1,1,2953,0,1,0,0,255],[6,1,1,3231,0,1,0,0,333],[7,1,1,3620,0,1,0,0,508],[8,1,1,4148,0,1,0,0,333],[9,1,1,4537,0,1,0,0,551],[10,1,1,5109,0,1,0,0,210],[11,1,1,5554,0,1,0,0,467],[12,1,1,6039,0,1,0,0,294],[13,1,1,6983,0,2,0,0,722],[14,1,1,8317,0,3,0,0,468],[15,0.707,0.707,8815,413,4,0,0,723],[9,0.707,0.707,8815,-247,3,0,0,551],[14,1,1,9582,0,5,0,0,468],[11,0.707,0.707,10080,-150,5,0,0,467]],"b":{"1":[33,-250,6333,750],"2":[7038,55,7705,483],"3":[8352,-255,9205,442],"4":[8854,413,9326,885],"5":[9617,-158,10411,442],"all":[33,-255,10411,885]}},"e":{"w":4.266,"h":0.683,"d":0.158,"p":[[14,1,1,0,0,1,0,0,468],[11,0.707,0.707,498,-150,1,0,0,467],[16,1,1,1447,0,2,0,0,722],[17,1,1,2781,0,3,0,0,723],[11,1,1,3782,0,4,0,0,467]],"b":{"1":[35,-158,828,442],"2":[1503,133,2169,367],"3":[2839,0,3504,683],"4":[3803,-11,4249,443],"all":[35,-158,4249,683]}},"$0":{"w":1.502,"h":0.443,"d":0.194,"p":[[9,1,1,0,0,0,0,0,551],[10,1,1,572,0,0,0,0,210],[11,1,1,1017,0,0,0,0,467]],"b":{"0":[21,-194,1484,443],"all":[21,-194,1484,443]}},"$1":{"w":0.953,"h":0.442,"d":0.158,"p":[[14,1,1,0,0,0,0,0,468],[9,0.707,0.707,498,-150,0,0,0,551]],"b":{"0":[35,-158,888,442],"all":[35,-158,888,442]}},"$2":{"w":1.989,"h":0.885,"d":0.255,"p":[[14,1,1,0,0,0,0,0,468],[15,0.707,0.707,498,413,0,0,0,723],[9,0.707,0.707,498,-247,0,0,0,551],[14,1,1,1098,0,0,0,0,468],[11,0.707,0.707,1596,-150,0,0,0,467]],"b":{"0":[35,-255,1926,885],"all":[35,-255,1926,885]}},"$3":{"w":0.778,"h":0.483,"d":-0.055,"p":[[13,1,1,0,0,0,0,0,722]],"b":{"0":[55,55,722,483],"all":[55,55,722,483]}},"$4":{"w":0.723,"h":0.683,"d":0,"p":[[17,1,1,0,0,0,0,0,723]],"b":{"0":[58,0,723,683],"all":[58,0,723,683]}},"$5":{"w":0.485,"h":0.443,"d":0.011,"p":[[11,1,1,0,0,0,0,0,467]],"b":{"0":[21,-11,467,443],"all":[21,-11,467,443]}}},"symbols":[{"m":"$0","say":"u and v","mean":"two nodes","col":"#2A2140"},{"m":"$1","say":"z sub u","mean":"the embedding of node u: its list of numbers","col":"#E0480E"},{"m":"$2","say":"z u dot z v","mean":"the dot product: multiply number by number, then add up","col":"#7A45E6"},{"m":"$3","say":"is about","mean":"should be close to","col":"#2A2140"},{"m":"$4","say":"capital Z","mean":"the big table: one column of numbers for each node","col":"#2456F5"},{"m":"$5","say":"v","mean":"in the lookup: a list with a one at node v, and zeros everywhere else","col":"#E0480E"}],"words":[{"word":"node embedding","mean":"a list of numbers for a node, found by the computer"},{"word":"dot product","mean":"multiply two lists number by number, and add up"},{"word":"encoder","mean":"turns a node into its list of numbers"},{"word":"decoder","mean":"turns two lists into one score, for example the dot product"},{"word":"similarity function","mean":"the rule that says which nodes count as similar in the graph"},{"word":"embedding matrix Z","mean":"the big table: one column of numbers for each node"},{"word":"embedding lookup","mean":"taking out the column that belongs to a node"},{"word":"one-hot vector","mean":"a list with a single one, and zeros everywhere else"},{"word":"shallow encoder","mean":"an encoder that only looks up a column in a table"},{"word":"deep encoder","mean":"an encoder that computes the list in several layers, like a graph neural network"}]};
LESSON(
  (() => {
    const V = { ana: [0.9, 0.2], ben: [0.8, 0.1], cal: [0.62, 0.34], zoe: [0.1, 0.9], eli: [0.24, 0.76] },
      FR = {
        ana: [230, 330, "ana", "face"],
        ben: [430, 300, "ben", "face"],
        cal: [350, 510, "cal", "face"],
        eli: [270, 700, "eli", "face"],
        zoe: [480, 700, "zoe", "face"],
      },
      E = "ana-ben ana-cal ben-cal cal-eli eli-zoe";
    return {
      id: "3.1",
      tex: {
        s: "\\t1{\\text{similarity}(u,v)}\\;\\t2{\\approx}\\;\\t3{z_u}^{\\t4{\\top}}\\,\\t5{z_v}",
        e: "\\t1{z_v}\\;\\t2{=}\\;\\t3{Z}\\;\\t4{v}",
      },
      symbols: [
        { tex: "u,v", col: "#2A2140", say: "u and v", mean: "two nodes" },
        { tex: "z_u", col: "#E0480E", say: "z sub u", mean: "the embedding of node u: its list of numbers" },
        {
          tex: "z_u^{\\top}z_v",
          col: "#7A45E6",
          say: "z u dot z v",
          mean: "the dot product: multiply number by number, then add up",
        },
        { tex: "\\approx", col: "#2A2140", say: "is about", mean: "should be close to" },
        { tex: "Z", col: "#2456F5", say: "capital Z", mean: "the big table: one column of numbers for each node" },
        {
          tex: "v",
          col: "#E0480E",
          say: "v",
          mean: "in the lookup: a list with a one at node v, and zeros everywhere else",
        },
      ],
      scenes: [
        {
          name: "Stop designing by hand",
          bg: "orange",
          open: { n: "3.1", t: "Node|*embeddings*", sub: "Let the computer find the numbers", size: 120 },
          dot: [1000, 715, 0.85],
          chips: [["w1", "node embedding", "a list of numbers for a node, found by the computer"]],
          say: [
            "In the last lessons, we designed the numbers for a node by hand. And for every new task, we had to start again.",
            "[a]Now let the computer find the numbers itself. [w1]One list per node, called an embedding. [b]And use the same list for many tasks: label the nodes, group them, or guess missing links.",
          ],
          draw(S) {
            const { P } = S;
            const a = S.sFace(1120, 300, 92),
              b = S.sBox(1390, 300, 150, 330, 6);
            S.arrow(a, b, S.q("a", 0.6, 0.4));
            S.face("ana", 1120, 300, 92, { q: S.q(1, 0.5, 0.7) });
            S.vec([0.9, 0.2, 0.6, 0.4, 0.8], 1390, 300, { w: 110, h: 66, q: S.q("a", 0.5, 0.7), col: P.blue });
            S.list(
              [
                ["b", "find groups", P.yellow, 0.2],
                ["b", "predict links", P.pink, 0.6],
                ["b", "label nodes", P.lilac, 1],
              ],
              1330,
              560,
              { dy: 84, size: 38 },
            );
          },
        },
        {
          name: "The goal",
          bg: "paper",
          t: [[1, "Close in the graph, *close on the map*"]],
          card: [790, 215, 720, 590],
          dot: [660, 300, 0.62],
          say: [
            "Here is the goal. Every node becomes a point on a map. [a]Ana, Ben, and Cal are friends, so their points should land close together. [b]Eli and Zoe should land in another place.",
            "[c]So similar nodes in the graph become close points on the map. The real maps have many more than two directions, often a hundred or more. But the idea is the same.",
          ],
          draw(S) {
            const { P } = S,
              q = S.q(1, 0.8, 0.5),
              pl = S.plane(880, 270, 540, 440, { q });
            S.net(FR, E, {
              r: 72,
              ring: {
                ana: [P.orange, S.win("a", "b")],
                ben: [P.orange, S.win("a", "b")],
                cal: [P.orange, S.win("a", "b")],
                eli: [P.ml, S.win("b", "c")],
                zoe: [P.ml, S.win("b", "c")],
              },
            });
            const c = S.q("c", 0.7);
            S.fade(c, () => {
              const g = pl(0.78, 0.21);
              S.circ(g[0], g[1], 140, "#FFE3D3");
              const h = pl(0.17, 0.83);
              S.circ(h[0], h[1], 105, "#E7DDFF");
            });
            Object.entries(V).forEach(([k, v], i) => {
              const cue = i < 3 ? "a" : "b",
                e = S.io(S.e(cue, 0.4 + (i % 3) * 0.35) / 1.4);
              if (e > 0) {
                const t = pl(...v);
                S.face(
                  k,
                  S.lerp(FR[k][0], t[0], e),
                  S.lerp(FR[k][1], t[1], e) - Math.sin(e * S.PI) * 90,
                  S.lerp(66, 46, e),
                  { a: S.cl(e * 8) },
                );
              }
            });
          },
        },
        {
          name: "Measuring closeness",
          bg: "yellow",
          t: "How do we *measure* close?",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [["w1", "dot product", "multiply two lists number by number, and add up"]],
          say: [
            "We need a way to score two lists. [w1]We use the dot product. [a]Multiply the first numbers, multiply the second numbers, and add up.",
            "[b]Ana and Ben: zero point nine times zero point eight, plus zero point two times zero point one. That is zero point seven four.",
            "[c]Ana and Zoe: zero point nine times zero point one, plus zero point two times zero point nine. Only zero point two seven. [d]A bigger score means more alike.",
          ],
          draw(S) {
            const { P } = S;
            const row = (y, b, cue, v, eqn, ans, col) => {
              S.face("ana", 190, y, 64, { q: S.q(cue === 1 ? 1 : cue, 0.4, 0.2) });
              S.vec(V.ana, 340, y, { dir: "h", w: 84, h: 74, num: 1, q: S.q(cue, 0.4, 0.4) });
              S.lab("·", 460, y, { size: 80, q: S.q(cue, 0.4, 0.7) });
              S.vec(v, 580, y, { dir: "h", w: 84, h: 74, num: 1, q: S.q(cue, 0.4, 0.9), col: P.blue });
              S.face(b, 730, y, 64, { q: S.q(cue, 0.4, 1) });
              S.lab(eqn, 560, y + 118, { size: 46, q: S.q(cue, 0.5, 1.8) });
              S.pill(ans, 1130, y + 20, { size: 70, fill: col, q: S.q(cue, 0.5, 5.4) });
            };
            S.show(1, "b", () => {
              S.lab("first × first", 560, 400, { size: 64, col: P.mo, q: S.q("a", 0.5, 0.2) });
              S.lab("+", 560, 490, { size: 64, q: S.q("a", 0.5, 2.6) });
              S.lab("second × second", 560, 580, { size: 64, col: P.mb, q: S.q("a", 0.5, 1.4) });
              S.pill("dot product", 1130, 490, { size: 54, fill: P.ink, q: S.q(1, 0.5, 1.4) });
            });
            if (S.on("b")) row(310, "ben", "b", V.ben, "0.9 × 0.8 + 0.2 × 0.1", "0.74", P.orange);
            if (S.on("c")) row(580, "zoe", "c", V.zoe, "0.9 × 0.1 + 0.2 × 0.9", "0.27", P.ink);
            S.pill("more alike", 1130, 430, { size: 38, fill: P.yellow, q: S.q("d", 0.5, 0.4) });
          },
        },
        {
          name: "The plan",
          bg: "blue",
          t: "The whole plan, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          say: [
            "So here is the whole plan in one line. [a]On the left, how similar two nodes really are, in the graph. [b]On the right, the dot product of their embeddings. Remember, the small T just means: multiply number by number, and add up.",
            "[c]The curly sign in the middle says that both sides should be about equal. Training means changing the lists until they are.",
          ],
          draw(S) {
            const { P } = S;
            S.read("s", {
              x: 730,
              y: 455,
              z: 135,
              cols: { 1: P.mb, 3: P.mo, 5: P.mo },
              ly: 640,
              st: [
                ["a", [1], "in the graph", P.blue],
                ["b", [3, 4, 5], "on the map", P.orange],
                ["c", [2], "should match", P.ink],
              ],
            });
          },
        },
        {
          name: "Three choices",
          bg: "pink",
          t: "Three *choices*",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "encoder", "turns a node into its list of numbers"],
            ["b", "decoder", "turns two lists into one score, for example the dot product"],
            ["c", "similarity function", "the rule that says which nodes count as similar in the graph"],
          ],
          say: [
            "Every method has to make three choices. [a]One, the encoder: how does a node become a list of numbers? [b]Two, the decoder: how do two lists become one score? We picked the dot product. [c]And three, the big one: what does similar mean in the graph?",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "encoder",
                  "node to numbers",
                  P.white,
                  () => {
                    const a = S.sC(-110, 0, 46, 6),
                      b = S.sBox(100, 0, 70, 190, 6);
                    S.arrow(a, b, 1, { w: 7 });
                    S.circ(-110, 0, 46, P.yellow, P.ink, 6);
                    S.vec([0.9, 0.2, 0.6, 0.4], 100, 0, { w: 70, h: 48, col: P.orange });
                  },
                ],
                [
                  "b",
                  "decoder",
                  "two lists to one score",
                  P.white,
                  () => {
                    const a = S.sBox(-140, 0, 56, 170, 6),
                      b = S.sBox(-60, 0, 56, 170, 6);
                    S.vec([0.9, 0.2, 0.6, 0.4], -140, 0, { w: 56, h: 42 });
                    S.vec([0.8, 0.1, 0.7, 0.3], -60, 0, { w: 56, h: 42, col: P.blue });
                    S.arrow(b, { x: 125, y: 0, w: 130, h: 80, rad: 30 }, 1, { w: 7 });
                    S.pill("0.74", 125, 0, { size: 46, fill: P.ink });
                  },
                ],
                [
                  "c",
                  "similar?",
                  "linked? shared friends? same role?",
                  P.white,
                  () => {
                    const a = S.sFace(-85, 0, 72),
                      b = S.sFace(85, 0, 72);
                    S.link(a, b, { dash: [3, 18], w: 9, col: P.orange });
                    S.face("ana", -85, 0, 72);
                    S.face("ben", 85, 0, 72);
                    S.pill("?", 0, -96, { size: 46 });
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "The simplest encoder",
          bg: "lilac",
          t: "The simplest encoder: *a table*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "embedding matrix Z", "the big table: one column of numbers for each node"],
            ["b", "embedding lookup", "taking out the column that belongs to a node"],
          ],
          say: [
            "Remember, an encoder turns a node into its list of numbers. [w1]The simplest encoder is just a big table, called {*Z*|capital Z}. [a]Every node owns one column. And the numbers in that column are its embedding. [b]Want the embedding of Ben? Take out his column. That is all. No calculation, just a lookup.",
            "[c]At the start, the columns hold random numbers. Then we train the numbers in the table directly, until close nodes get similar columns.",
            "So the table is all there is to learn. It needs no labels, and no extra facts about the nodes. That is why one table can serve many tasks.",
          ],
          draw(S) {
            const { P } = S,
              K = ["ana", "ben", "cal", "eli", "zoe"],
              R = [
                [0.4, -0.7, 0.8, -0.3, 0.6],
                [-0.5, 0.9, 0.1, 0.7, -0.8],
                [0.7, -0.2, -0.6, 0.5, 0.3],
                [-0.1, 0.6, 0.4, -0.9, 0.2],
              ],
              F = [
                [0.9, 0.8, 0.6, 0.2, 0.1],
                [0.2, 0.1, 0.3, 0.8, 0.9],
                [0.7, 0.8, 0.6, -0.3, -0.4],
                [-0.5, -0.4, -0.3, 0.6, 0.7],
              ],
              t = S.q("c", 3, 2.5);
            K.forEach((k, j) => {
              const x = 250 + j * 140,
                on = j === 1 ? S.win("b", "c") : 0;
              S.face(k, x, 290, 52, { q: S.q("a", 0.4, 0.1 + j * 0.15) });
              for (let i = 0; i < 4; i++) {
                const v = S.lerp(R[i][j], F[i][j], t);
                S.cell(v.toFixed(1).replace("-", "−"), x, 410 + i * 98, 126, 90, {
                  q: S.q(1, 0.4, 0.5 + (i + j) * 0.05),
                  size: 36,
                  hcol: v < 0 ? P.sky : "#FFC7AD",
                  hot: Math.abs(v),
                  r: 14,
                  lw: 5,
                });
              }
              if (on > 0)
                S.fade(on, () => {
                  S.rr(x - 74, 354, 148, 406, 24);
                  S.fill(null, P.orange, 10);
                });
            });
            S.show("b", "c", () => {
              S.face("ben", 1010, 400, 58);
              R.forEach((r, i) =>
                S.cell(r[1].toFixed(1).replace("-", "−"), 1160, 340 + i * 92, 120, 84, {
                  q: S.q("b", 0.4, 1 + i * 0.12),
                  size: 36,
                  hcol: r[1] < 0 ? P.sky : "#FFC7AD",
                  hot: Math.abs(r[1]),
                  r: 14,
                  lw: 5,
                }),
              );
              S.pill("his embedding", 1160, 735, { size: 36, fill: P.orange, q: S.q("b", 0.5, 1.6) });
            });
            S.show("c", null, () =>
              S.flip(
                [
                  ["c", "training…"],
                  [["c", 5.5], "similar nodes, similar columns"],
                ],
                (v) => S.pill(v, 1170, 410, { size: 36, fill: P.ink, q: S.q("c", 0.5, 2) }),
              ),
            );
          },
        },
        {
          name: "The lookup in symbols",
          bg: "blue",
          t: "The lookup *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["b", "one-hot vector", "a list with a single one, and zeros everywhere else"]],
          say: [
            "The lookup can be written as math, too. [a]Take the table {*Z*|Z}. [b]Then make a list with one place for each node. Put a one at Ben, and a zero everywhere else. This is a one hot vector, and we call it {*v*|v}.",
            "[c]Now multiply the table by that list. Every column gets multiplied by zero, and disappears. Only the column of Ben is multiplied by one, so it stays. [d]And that is the answer: the embedding of Ben.",
          ],
          draw(S) {
            const { P } = S,
              K = ["ana", "ben", "cal", "eli", "zoe"],
              Z = [
                [0.9, 0.8, 0.6, 0.2, 0.1],
                [0.2, 0.1, 0.3, 0.8, 0.9],
                [0.7, 0.8, 0.6, -0.3, -0.4],
              ],
              n = (v) => String(v).replace("-", "−"),
              c = S.q("c", 0.8, 1.6),
              w = 112,
              X = (j) => 215 + j * w,
              Y = (i) => 510 + i * 96;
            S.read("e", { x: 790, y: 290, z: 130, cols: { 1: P.mo, 3: P.mb, 4: P.ml } });
            if (S.on("a"))
              K.forEach((k, j) => {
                S.face(k, X(j), 412, 36, { q: S.q("a", 0.4, 0.1 + j * 0.1) });
                S.fade(j === 1 ? 1 : 1 - c * 0.7, () =>
                  Z.forEach((r, i) =>
                    S.cell(n(r[j]), X(j), Y(i), w - 12, 84, {
                      q: S.q("a", 0.4, 0.2 + (i + j) * 0.07),
                      size: 36,
                      hot: j === 1 ? c : 0,
                      lw: 5,
                      r: 14,
                    }),
                  ),
                );
              });
            S.lab("×", 775, 600, { size: 60, q: S.q("b", 0.5, 0.2) });
            if (S.on("b"))
              K.forEach((k, i) => {
                S.face(k, 852, 432 + i * 78, 28, { q: S.q("b", 0.4, 0.3 + i * 0.1) });
                S.cell(i === 1 ? "1" : "0", 935, 432 + i * 78, 92, 68, {
                  q: S.q("b", 0.4, 0.4 + i * 0.1),
                  size: 36,
                  hot: i === 1 ? S.q("b", 0.5, 2.6) : 0,
                  col: i === 1 ? P.ink : P.mg,
                  lw: 5,
                  r: 14,
                });
              });
            S.lab("=", 1050, 600, { size: 60, q: S.q("d", 0.5, 0) });
            if (S.on("d")) {
              S.face("ben", 1170, 412, 36, { q: S.q("d", 0.4, 0.2) });
              Z.forEach((r, i) =>
                S.cell(n(r[1]), 1170, Y(i), w - 12, 84, {
                  q: S.q("d", 0.4, 0.3 + i * 0.12),
                  size: 36,
                  hot: 1,
                  lw: 5,
                  r: 14,
                }),
              );
            }
          },
        },
        {
          name: "Why shallow?",
          bg: "yellow",
          t: "Why is it called *shallow?*",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "shallow encoder", "an encoder that only looks up a column in a table"],
            ["b", "deep encoder", "an encoder that computes the list in several layers, like a graph neural network"],
          ],
          say: [
            "Why is this called a shallow encoder? [a]Because there is only one step between the node and its numbers: the lookup. There are no layers.",
            "[b]A deep encoder is different. It computes the numbers in several layers, from the neighbors, and from facts about the node. That is a graph neural network, and we build one in lecture six.",
            "[c]Shallow is simple, but it has a price. Every node needs its own column. With a million nodes, and a hundred numbers each, that is a hundred million numbers to learn. And a node that joins tomorrow has no column at all.",
          ],
          draw(S) {
            const { P } = S,
              v = [0.8, 0.3, 0.6, 0.2];
            S.side(
              [
                [
                  "a",
                  "Shallow",
                  "one step: look up a column",
                  P.white,
                  () => {
                    const a = S.sC(-130, -10, 52, 6),
                      b = S.sBox(110, -10, 60, 208, 6);
                    S.arrow(a, b, S.q("a", 0.6, 0.6));
                    S.face("ben", -130, -10, 52);
                    S.vec(v, 110, -10, { w: 60, h: 52 });
                    S.lab("look up", -12, -56, { size: 32 });
                  },
                ],
                [
                  "b",
                  "Deep",
                  "several layers of calculation",
                  P.white,
                  () => {
                    const a = S.sC(-166, -10, 36, 6),
                      l = [-82, -8, 66].map((x, i) =>
                        S.block("", x, -10, 44, 190 - i * 34, { q: S.q("b", 0.5, 0.7 + i * 0.5), col: P.lilac, r: 14 }),
                      ),
                      b = S.sBox(160, -10, 52, 176, 6);
                    [a, ...l].forEach((s, i) => S.arrow(s, [...l, b][i], S.q("b", 0.4, 0.6 + i * 0.5), { w: 6 }));
                    S.face("ben", -166, -10, 36);
                    S.vec(v, 160, -10, { w: 52, h: 44, q: S.q("b", 0.5, 2.4) });
                  },
                ],
                [
                  "c",
                  "The price",
                  "a column for every node, and none for a new one",
                  P.white,
                  () => {
                    for (let j = 0; j < 6; j++)
                      S.vec(
                        [0.7, 0.3, 0.5].map((q, i) => ((q * 7 + j * 3 + i * 5) % 10) / 10),
                        -165 + j * 50,
                        -10,
                        {
                          w: 40,
                          h: 52,
                          q: S.q("c", 0.4, 0.6 + j * 0.2),
                          col: P.blue,
                        },
                      );
                    S.rr(130, -92, 48, 164, 12);
                    S.c.save();
                    S.c.globalAlpha *= S.q("c", 0.5, 7);
                    S.c.setLineDash([10, 12]);
                    S.fill(null, P.ink, 5);
                    S.c.restore();
                    S.lab("?", 154, -10, { size: 54, col: P.mo, q: S.q("c", 0.5, 7) });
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
            "An embedding is a list of numbers that the computer learns for each node",
            "The dot product scores how alike two lists are",
            "Similar nodes in the graph should get a high dot product",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]An embedding is a list of numbers, that the computer learns for each node. [b]The dot product scores how alike two lists are. [c]We train until nodes that are similar in the graph also get a high dot product.",
          ],
        },
      ],
    };
  })(),
);
