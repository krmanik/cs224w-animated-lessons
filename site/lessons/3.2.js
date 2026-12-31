(window.BUILD=window.BUILD||{})["3.2"]={"say":["Last time, one question was left open. When are two nodes similar? Here is a lovely answer. Go for a random walk. If you often meet both of them on the same short walk, call them similar.","A random walk is easy. Start at a node. Pick one of its neighbors at random, and go there. Then do it again, and again.","This walk starts at A, and visits B, C, D, E, then D and C again. Nodes that are near, and well connected, keep showing up. Nodes that are far away almost never do.","This has two big advantages. A walk sees close nodes, and also nodes a few steps away. And training is cheap, because we only look at pairs that really met.","The full recipe has three steps. First, from every node, run several short walks.","Second, for each node *u*, write down all the nodes you met. Call that list *N(u)*. If you met someone twice, write it twice.","Third, train the embeddings, so that from the numbers of *u*, you can guess who is on its list.","How do we turn dot products into chances? Say node *u* has these dot products with three nodes: two, one, and zero.","Step one. Put each score on top of the number e. That makes every score positive, and makes big ones stand out. We get seven point four, two point seven, and one.","Step two. Divide each one by their sum, eleven point one. Now we have sixty seven percent, twenty four percent, and nine percent. They add up to one hundred. This is called the softmax.","Here is the same thing in symbols. On the left, the chance of meeting *v*, when we start from *u*. On top, e to the dot product of the two. Below, the same thing summed over every node *n* in the graph.","But look at that sum. With a million nodes, we need a million dot products for one single chance. That is far too slow.","And this is what we minimize. For every node *u*, and every node *v* on its list, take the chance of meeting *v*. Minus log turns it into a penalty. A sure thing costs nothing. An unlikely one costs a lot. So the training pushes the chances of real walk partners up.","Now the shortcut, called negative sampling. Do not compare with everyone. Take the real partner, and just a few random nodes. We call those the negatives.","Pull the partner closer. Push the strangers away. Five to twenty strangers are enough. Nodes with many links are picked more often.","DeepWalk was the first method to train embeddings on random walks like this.","In symbols, one real pair looks like this. The first part is about *u* and its real partner, *v*. It gets better when their dot product is large.","Sigma is a new symbol. It is the sigmoid. It squeezes any number into the range from zero to one, so that we can read it as a chance.","The second part adds up over the *k* strangers. Notice the minus sign. For strangers, we want a small dot product. Training pushes the whole line up, step by step.","DeepWalk wanders blindly. Another method, node2vec, steers. It remembers where it just came from.","Say we came from S, and now stand at W. Going back to S gets the weight one over *p*. Staying near S, by going to T, gets the weight one. Moving further away, to X or Y, gets one over *q*.","Take *p* equal to four, and *q* equal to two. The weights are one quarter, one, one half, and one half. They add up to two and a quarter. Divide, and you get the chances: eleven percent back, forty four percent to T, and twenty two percent each for X and Y.","With these two wheels, you choose what the walk sees. A small *p* keeps jumping back, so the walk stays close to home. You learn the local neighborhood. This is like breadth first search.","A small *q* pushes the walk outward. You learn the larger layout. This is like depth first search.","Neither is best for everything. In tests, node2vec was better at labeling nodes, and other methods were better at guessing links. So pick the walk that fits your task.","Three things to remember. Two nodes are similar if you often meet them on the same short random walk. We train by pulling real partners together, and pushing a few random strangers away. DeepWalk walks blindly, and node2vec steers, with p and q."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.3583]],"g1":0},{"g0":1,"cues":[["w1",1,0],["a",1,0.3361],["b",2,0],["c",2,0.4024],["d",3,0]],"g1":3},{"g0":4,"cues":[["a",4,0.4074],["b",5,0],["w1",5,0.4797],["c",6,0]],"g1":6},{"g0":7,"cues":[["a",8,0],["b",9,0],["c",9,0.3135],["w1",9,0.8541]],"g1":9},{"g0":10,"cues":[["a",10,0.1786],["b",10,0.4847],["c",10,0.6939],["d",11,0]],"g1":11},{"g0":12,"cues":[["a",12,0.1154],["b",12,0.1846],["c",12,0.3],["d",12,0.4154],["w1",12,0.7692]],"g1":12},{"g0":13,"cues":[["w1",13,0],["a",13,0.4805],["b",13,0.6299],["c",14,0],["w2",15,0]],"g1":15},{"g0":16,"cues":[["a",16,0.305],["b",17,0],["c",18,0],["d",18,0.2857]],"g1":18},{"g0":19,"cues":[["w1",19,0.268],["a",20,0],["b",20,0.2174],["c",20,0.4565],["w2",20,0.7391],["d",21,0],["e",21,0.5296]],"g1":21},{"g0":22,"cues":[["a",22,0.2919],["w1",22,0.8162],["b",23,0],["w2",23,0.6667],["c",24,0]],"g1":24},{"g0":25,"cues":[["a",25,0.1061],["b",25,0.4163],["c",25,0.7633]],"g1":25}],"glyphs":["M228 637Q194 637 192 641Q191 643 191 649Q191 673 202 682Q204 683 217 683Q271 680 344 680Q485 680 506 683H518Q524 677 524 674T522 656Q517 641 513 637H475Q406 636 394 628Q387 624 380 600T313 336Q297 271 279 198T252 88L243 52Q243 48 252 48T311 46H328Q360 46 379 47T428 54T478 72T522 106T564 161Q580 191 594 228T611 270Q616 273 628 273H641Q647 264 647 262T627 203T583 83T557 9Q555 4 553 3T537 0T494 -1Q483 -1 418 -1T294 0H116Q32 0 32 10Q32 17 34 24Q39 43 44 45Q48 46 59 46H65Q92 46 125 49Q139 52 144 61Q147 65 216 339T285 628Q285 635 228 637Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z","M21 287Q21 295 30 318T55 370T99 420T158 442Q204 442 227 417T250 358Q250 340 216 246T182 105Q182 62 196 45T238 27T291 44T328 78L339 95Q341 99 377 247Q407 367 413 387T427 416Q444 431 463 431Q480 431 488 421T496 402L420 84Q419 79 419 68Q419 43 426 35T447 26Q469 29 482 57T512 145Q514 153 532 153Q551 153 551 144Q550 139 549 130T540 98T523 55T498 17T462 -8Q454 -10 438 -10Q372 -10 347 46Q345 45 336 36T318 21T296 6T267 -6T233 -11Q189 -11 155 7Q103 38 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z","M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z","M84 250Q84 372 166 450T360 539Q361 539 377 539T419 540T469 540H568Q583 532 583 520Q583 511 570 501L466 500Q355 499 329 494Q280 482 242 458T183 409T147 354T129 306T124 272V270H568Q583 262 583 250T568 230H124V228Q124 207 134 177T167 112T231 48T328 7Q355 1 466 0H570Q583 -10 583 -20Q583 -32 568 -40H471Q464 -40 446 -40T417 -41Q262 -41 172 45Q84 127 84 250Z","M234 637Q231 637 226 637Q201 637 196 638T191 649Q191 676 202 682Q204 683 299 683Q376 683 387 683T401 677Q612 181 616 168L670 381Q723 592 723 606Q723 633 659 637Q635 637 635 648Q635 650 637 660Q641 676 643 679T653 683Q656 683 684 682T767 680Q817 680 843 681T873 682Q888 682 888 672Q888 650 880 642Q878 637 858 637Q787 633 769 597L620 7Q618 0 599 0Q585 0 582 2Q579 5 453 305L326 604L261 344Q196 88 196 79Q201 46 268 46H278Q284 41 284 38T282 19Q278 6 272 0H259Q228 2 151 2Q123 2 100 2T63 2T46 1Q31 1 31 10Q31 14 34 26T39 40Q41 46 62 46Q130 49 150 85Q154 91 221 362L289 634Q287 635 234 637Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M42 46H56Q95 46 103 60V68Q103 77 103 91T103 124T104 167T104 217T104 272T104 329Q104 366 104 407T104 482T104 542T103 586T103 603Q100 622 89 628T44 637H26V660Q26 683 28 683L38 684Q48 685 67 686T104 688Q121 689 141 690T171 693T182 694H185V379Q185 62 186 60Q190 52 198 49Q219 46 247 46H263V0H255L232 1Q209 2 183 2T145 3T107 3T57 1L34 0H26V46H42Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M329 409Q373 453 429 453Q459 453 472 434T485 396Q485 382 476 371T449 360Q416 360 412 390Q410 404 415 411Q415 412 416 414V415Q388 412 363 393Q355 388 355 386Q355 385 359 381T368 369T379 351T388 325T392 292Q392 230 343 187T222 143Q172 143 123 171Q112 153 112 133Q112 98 138 81Q147 75 155 75T227 73Q311 72 335 67Q396 58 431 26Q470 -13 470 -72Q470 -139 392 -175Q332 -206 250 -206Q167 -206 107 -175Q29 -140 29 -75Q29 -39 50 -15T92 18L103 24Q67 55 67 108Q67 155 96 193Q52 237 52 292Q52 355 102 398T223 442Q274 442 318 416L329 409ZM299 343Q294 371 273 387T221 404Q192 404 171 388T145 343Q142 326 142 292Q142 248 149 227T179 192Q196 182 222 182Q244 182 260 189T283 207T294 227T299 242Q302 258 302 292T299 343ZM403 -75Q403 -50 389 -34T348 -11T299 -2T245 0H218Q151 0 138 -6Q118 -15 107 -34T95 -74Q95 -84 101 -97T122 -127T170 -155T250 -167Q319 -167 361 -139T403 -75Z","M287 628Q287 635 230 637Q206 637 199 638T192 648Q192 649 194 659Q200 679 203 681T397 683Q587 682 600 680Q664 669 707 631T751 530Q751 453 685 389Q616 321 507 303Q500 302 402 301H307L277 182Q247 66 247 59Q247 55 248 54T255 50T272 48T305 46H336Q342 37 342 35Q342 19 335 5Q330 0 319 0Q316 0 282 1T182 2Q120 2 87 2T51 1Q33 1 33 11Q33 13 36 25Q40 41 44 43T67 46Q94 46 127 49Q141 52 146 61Q149 65 218 339T287 628ZM645 554Q645 567 643 575T634 597T609 619T560 635Q553 636 480 637Q463 637 445 637T416 636T404 636Q391 635 386 627Q384 621 367 550T332 412T314 344Q314 342 395 342H407H430Q542 342 590 392Q617 419 631 471T645 554Z","M139 -249H137Q125 -249 119 -235V251L120 737Q130 750 139 750Q152 750 159 735V-235Q151 -249 141 -249H139Z","M347 338Q337 338 294 349T231 360Q211 360 197 356T174 346T162 335T155 324L153 320Q150 317 138 317Q117 317 117 325Q117 330 120 339Q133 378 163 406T229 440Q241 442 246 442Q271 442 291 425T329 392T367 375Q389 375 411 408T434 441Q435 442 449 442H462Q468 436 468 434Q468 430 463 420T449 399T432 377T418 358L411 349Q368 298 275 214T160 106L148 94L163 93Q185 93 227 82T290 71Q328 71 360 90T402 140Q406 149 409 151T424 153Q443 153 443 143Q443 138 442 134Q425 72 376 31T278 -11Q252 -11 232 6T193 40T155 57Q111 57 76 -3Q70 -11 59 -11H54H41Q35 -5 35 -2Q35 13 93 84Q132 129 225 214T340 322Q352 338 347 338Z","M39 168Q39 225 58 272T107 350T174 402T244 433T307 442H310Q355 442 388 420T421 355Q421 265 310 237Q261 224 176 223Q139 223 138 221Q138 219 132 186T125 128Q125 81 146 54T209 26T302 45T394 111Q403 121 406 121Q410 121 419 112T429 98T420 82T390 55T344 24T281 -1T205 -11Q126 -11 83 42T39 168ZM373 353Q367 405 305 405Q272 405 244 391T199 357T170 316T154 280T149 261Q149 260 169 260Q282 260 327 284T373 353Z","M55 642T55 648T59 659T66 666T71 668H708Q723 660 723 648T708 628H409V15Q402 2 391 0Q387 0 384 1T379 3T375 6T373 9T371 13T369 16V628H71Q70 628 67 630T59 637Z","M61 748Q64 750 489 750H913L954 640Q965 609 976 579T993 533T999 516H979L959 517Q936 579 886 621T777 682Q724 700 655 705T436 710H319Q183 710 183 709Q186 706 348 484T511 259Q517 250 513 244L490 216Q466 188 420 134T330 27L149 -187Q149 -188 362 -188Q388 -188 436 -188T506 -189Q679 -189 778 -162T936 -43Q946 -27 959 6H999L913 -249L489 -250Q65 -250 62 -248Q56 -246 56 -239Q56 -234 118 -161Q186 -81 245 -11L428 206Q428 207 242 462L57 717L56 728Q56 744 61 748Z","M21 287Q22 293 24 303T36 341T56 388T89 425T135 442Q171 442 195 424T225 390T231 369Q231 367 232 367L243 378Q304 442 382 442Q436 442 469 415T503 336T465 179T427 52Q427 26 444 26Q450 26 453 27Q482 32 505 65T540 145Q542 153 560 153Q580 153 580 145Q580 144 576 130Q568 101 554 73T508 17T439 -10Q392 -10 371 17T350 73Q350 92 386 193T423 345Q423 404 379 404H374Q288 404 229 303L222 291L189 157Q156 26 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 112 180T152 343Q153 348 153 366Q153 405 129 405Q91 405 66 305Q60 285 60 284Q58 278 41 278H27Q21 284 21 287Z","M184 -11Q116 -11 74 34T31 147Q31 247 104 333T274 430Q275 431 414 431H552Q553 430 555 429T559 427T562 425T565 422T567 420T569 416T570 412T571 407T572 401Q572 357 507 357Q500 357 490 357T476 358H416L421 348Q439 310 439 263Q439 153 359 71T184 -11ZM361 278Q361 358 276 358Q152 358 115 184Q114 180 114 178Q106 141 106 117Q106 67 131 47T188 26Q242 26 287 73Q316 103 334 153T356 233T361 278Z","M56 237T56 250T70 270H369V420L370 570Q380 583 389 583Q402 583 409 568V270H707Q722 262 722 250T707 230H409V-68Q401 -82 391 -82H389H387Q375 -82 369 -68V230H70Q56 237 56 250Z","M184 600Q184 624 203 642T247 661Q265 661 277 649T290 619Q290 596 270 577T226 557Q211 557 198 567T184 600ZM21 287Q21 295 30 318T54 369T98 420T158 442Q197 442 223 419T250 357Q250 340 236 301T196 196T154 83Q149 61 149 51Q149 26 166 26Q175 26 185 29T208 43T235 78T260 137Q263 149 265 151T282 153Q302 153 302 143Q302 135 293 112T268 61T223 11T161 -11Q129 -11 102 10T74 74Q74 91 79 106T122 220Q160 321 166 341T173 380Q173 404 156 404H154Q124 404 99 371T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M121 647Q121 657 125 670T137 683Q138 683 209 688T282 694Q294 694 294 686Q294 679 244 477Q194 279 194 272Q213 282 223 291Q247 309 292 354T362 415Q402 442 438 442Q468 442 485 423T503 369Q503 344 496 327T477 302T456 291T438 288Q418 288 406 299T394 328Q394 353 410 369T442 390L458 393Q446 405 434 405H430Q398 402 367 380T294 316T228 255Q230 254 243 252T267 246T293 238T320 224T342 206T359 180T365 147Q365 130 360 106T354 66Q354 26 381 26Q429 26 459 145Q461 153 479 153H483Q499 153 499 144Q499 139 496 130Q455 -11 378 -11Q333 -11 305 15T277 90Q277 108 280 121T283 145Q283 167 269 183T234 206T200 217T182 220H180Q168 178 159 139T145 81T136 44T129 20T122 7T111 -2Q98 -11 83 -11Q66 -11 57 -1T48 16Q48 26 85 176T158 471L195 616Q196 629 188 632T149 637H144Q134 637 131 637T124 640T121 647Z","M52 289Q59 331 106 386T222 442Q257 442 286 424T329 379Q371 442 430 442Q467 442 494 420T522 361Q522 332 508 314T481 292T458 288Q439 288 427 299T415 328Q415 374 465 391Q454 404 425 404Q412 404 406 402Q368 386 350 336Q290 115 290 78Q290 50 306 38T341 26Q378 26 414 59T463 140Q466 150 469 151T485 153H489Q504 153 504 145Q504 144 502 134Q486 77 440 33T333 -11Q263 -11 227 52Q186 -10 133 -10H127Q78 -10 57 16T35 71Q35 103 54 123T99 143Q142 143 142 101Q142 81 130 66T107 46T94 41L91 40Q91 39 97 36T113 29T132 26Q168 26 194 71Q203 87 217 139T245 247T261 313Q266 340 266 352Q266 380 251 392T217 404Q177 404 142 372T93 290Q91 281 88 280T72 278H58Q52 284 52 289Z","M23 287Q24 290 25 295T30 317T40 348T55 381T75 411T101 433T134 442Q209 442 230 378L240 387Q302 442 358 442Q423 442 460 395T497 281Q497 173 421 82T249 -10Q227 -10 210 -4Q199 1 187 11T168 28L161 36Q160 35 139 -51T118 -138Q118 -144 126 -145T163 -148H188Q194 -155 194 -157T191 -175Q188 -187 185 -190T172 -194Q170 -194 161 -194T127 -193T65 -192Q-5 -192 -24 -194H-32Q-39 -187 -39 -183Q-37 -156 -26 -148H-6Q28 -147 33 -136Q36 -130 94 103T155 350Q156 355 156 364Q156 405 131 405Q109 405 94 377T71 316T59 280Q57 278 43 278H29Q23 284 23 287ZM178 102Q200 26 252 26Q282 26 310 49T356 107Q374 141 392 215T411 325V331Q411 405 350 405Q339 405 328 402T306 393T286 380T269 365T254 350T243 336T235 326L232 322Q232 321 229 308T218 264T204 212Q178 106 178 102Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z","M33 157Q33 258 109 349T280 441Q340 441 372 389Q373 390 377 395T388 406T404 418Q438 442 450 442Q454 442 457 439T460 434Q460 425 391 149Q320 -135 320 -139Q320 -147 365 -148H390Q396 -156 396 -157T393 -175Q389 -188 383 -194H370Q339 -192 262 -192Q234 -192 211 -192T174 -192T157 -193Q143 -193 143 -185Q143 -182 145 -170Q149 -154 152 -151T172 -148Q220 -148 230 -141Q238 -136 258 -53T279 32Q279 33 272 29Q224 -10 172 -10Q117 -10 75 30T33 157ZM352 326Q329 405 277 405Q242 405 210 374T160 293Q131 214 119 129Q119 126 119 118T118 106Q118 61 136 44T179 26Q233 26 290 98L298 109L352 326Z"],"math":{"o":{"w":13.436,"h":0.95,"d":1.424,"p":[[0,1,1,0,0,1,0,0,647],[1,1,1,1237,0,2,0,0,722],[2,1,1,2571,0,3,0,0,1388],[3,0.707,0.707,3090,-1050,3,0,0,551],[2,1,1,4936,0,4,0,0,1388],[4,0.707,0.707,4459,-1147,4,0,0,467],[5,0.707,0.707,4802,-1147,4,0,0,583],[6,0.707,0.707,5274,-1147,4,0,0,888],[7,0.707,0.707,5901,-1147,4,0,0,333],[3,0.707,0.707,6177,-1147,4,0,0,551],[8,0.707,0.707,6581,-1147,4,0,0,294],[9,1,1,7301,0,5,0,0,694],[10,1,1,8246,0,5,0,0,263],[11,1,1,8524,0,5,0,0,471],[12,1,1,9024,0,5,0,0,485],[13,1,1,9857,0,6,0,0,751],[7,1,1,10608,0,6,0,0,333],[4,1,1,10997,0,6,0,0,467],[14,1,1,11649,0,6,0,0,159],[15,1,1,12094,0,6,0,0,468],[3,0.707,0.707,12592,-150,6,0,0,551],[8,1,1,13047,0,6,0,0,294]],"b":{"1":[32,-1,647,683],"2":[1293,133,1959,367],"3":[2626,-1058,3959,950],"4":[4474,-1324,6789,950],"5":[7385,-206,9509,694],"6":[9890,-250,13341,750],"all":[32,-1324,13341,950]}},"p":{"w":9.818,"h":1.63,"d":1.082,"p":[[13,1,1,0,0,1,0,0,751],[7,1,1,751,0,1,0,0,333],[4,1,1,1140,0,1,0,0,467],[14,1,1,1792,0,1,0,0,159],[15,1,1,2237,0,1,0,0,468],[3,0.707,0.707,2735,-150,1,0,0,551],[8,1,1,3190,0,1,0,0,294],[1,1,1,4134,0,2,0,0,722],[16,1,1,6665,676,3,0,0,429],[15,0.707,0.707,7164,1039,3,0,0,468],[17,0.4998,0.4998,7516,1296,3,0,0,723],[3,0.4998,0.4998,7516,864,3,0,0,551],[15,0.707,0.707,7941,1039,3,0,0,468],[4,0.4998,0.4998,8293,933,3,0,0,467],[18,1,1,5688,-789,4,0,0,999],[19,0.707,0.707,6777,-1074,4,0,0,580],[16,1,1,7585,-789,4,0,0,429],[15,0.707,0.707,8084,-498,4,0,0,468],[17,0.4998,0.4998,8436,-294,4,0,0,723],[3,0.4998,0.4998,8436,-673,4,0,0,551],[15,0.707,0.707,8860,-498,4,0,0,468],[19,0.4998,0.4998,9212,-604,4,0,0,580],[-1,1,1,5588,220,6,4109.9,60,4109.9]],"b":{"1":[33,-250,3484,750],"2":[4190,133,4856,367],"3":[6704,665,8526,1630],"4":[5744,-1082,9502,40],"6":[5588,220,9698,280],"all":[33,-1082,9698,1630]}},"n":{"w":14.88,"h":1.741,"d":1.246,"p":[[10,1,1,0,0,1,0,0,263],[11,1,1,278,0,1,0,0,471],[12,1,1,778,0,1,0,0,485],[20,1,1,1612,0,2,0,0,572],[7,1,1,2350,0,3,0,0,333],[15,1,1,2739,0,3,0,0,468],[17,0.707,0.707,3237,413,3,0,0,723],[3,0.707,0.707,3237,-247,3,0,0,551],[15,1,1,3837,0,3,0,0,468],[4,0.707,0.707,4335,-150,3,0,0,467],[8,1,1,4728,0,3,0,0,294],[21,1,1,5617,0,4,0,0,722],[2,1,1,6895,0,5,0,0,1388],[22,0.707,0.707,7043,-1088,5,0,0,302],[1,0.707,0.707,7287,-1088,5,0,0,722],[23,0.707,0.707,7837,-1088,5,0,0,427],[24,0.707,0.707,7433,1150,5,0,0,503],[10,1,1,8673,0,6,0,0,263],[11,1,1,8951,0,6,0,0,471],[12,1,1,9451,0,6,0,0,485],[20,1,1,10285,0,7,0,0,572],[7,1,1,11023,0,8,0,0,333],[9,1,1,11412,0,8,0,0,694],[15,1,1,12190,0,8,0,0,468],[17,0.707,0.707,12688,413,8,0,0,723],[3,0.707,0.707,12688,-247,8,0,0,551],[15,1,1,13288,0,8,0,0,468],[19,0.707,0.707,13786,-150,8,0,0,580],[22,0.4998,0.4998,14233,-256,8,0,0,302],[8,1,1,14491,0,8,0,0,294]],"b":{"1":[26,-206,1263,694],"2":[1643,-11,2184,431],"3":[2444,-255,5022,885],"4":[5673,-82,6339,583],"5":[6950,-1096,8283,1641],"6":[8699,-206,9936,694],"7":[10316,-11,10857,431],"8":[11117,-262,14785,885],"all":[26,-1096,14785,1641]}},"$0":{"w":2.238,"h":0.75,"d":0.25,"p":[[6,1,1,0,0,0,0,0,888],[7,1,1,888,0,0,0,0,333],[3,1,1,1277,0,0,0,0,551],[8,1,1,1849,0,0,0,0,294]],"b":{"0":[31,-250,2143,750],"all":[31,-250,2143,750]}},"$1":{"w":3.244,"h":0.75,"d":0.25,"p":[[13,1,1,0,0,0,0,0,751],[7,1,1,751,0,0,0,0,333],[4,1,1,1140,0,0,0,0,467],[14,1,1,1625,0,0,0,0,159],[15,1,1,1903,0,0,0,0,468],[3,0.707,0.707,2401,-150,0,0,0,551],[8,1,1,2856,0,0,0,0,294]],"b":{"0":[33,-250,3150,750],"all":[33,-250,3150,750]}},"$2":{"w":1.278,"h":0.694,"d":0.206,"p":[[10,1,1,0,0,0,0,0,263],[11,1,1,278,0,0,0,0,471],[12,1,1,778,0,0,0,0,485]],"b":{"0":[26,-206,1263,694],"all":[26,-206,1263,694]}},"$3":{"w":0.954,"h":0.726,"d":0.011,"p":[[16,1,1,0,0,0,0,0,429],[25,0.707,0.707,499,413,0,0,0,522]],"b":{"0":[39,-11,868,725],"all":[39,-11,868,725]}},"$4":{"w":0.571,"h":0.431,"d":0.011,"p":[[20,1,1,0,0,0,0,0,572]],"b":{"0":[31,-11,572,431],"all":[31,-11,572,431]}},"$5":{"w":1.575,"h":0.442,"d":0.194,"p":[[26,1,1,0,0,0,0,0,497],[27,1,1,503,0,0,0,0,210],[28,1,1,1115,0,0,0,0,460]],"b":{"0":[-39,-194,1575,442],"all":[-39,-194,1575,442]}},"$6":{"w":0.927,"h":0.442,"d":0.158,"p":[[19,1,1,0,0,0,0,0,580],[22,0.707,0.707,633,-150,0,0,0,302]],"b":{"0":[21,-158,847,442],"all":[21,-158,847,442]}},"$7":{"w":0.521,"h":0.694,"d":0.011,"p":[[24,1,1,0,0,0,0,0,503]],"b":{"0":[48,-11,503,694],"all":[48,-11,503,694]}}},"symbols":[{"m":"$0","say":"N of u","mean":"in this lesson: all nodes met on random walks from u. Repeats count","col":"#D42A68"},{"m":"$1","say":"P of v, given z u","mean":"the chance of meeting v on a walk from u","col":"#2456F5"},{"m":"$2","say":"log","mean":"the logarithm. Here, minus log of a small chance is a big penalty","col":"#2A2140"},{"m":"$3","say":"e to the x","mean":"about 2.72 multiplied by itself x times. It is always positive, and grows fast","col":"#E0480E"},{"m":"$4","say":"sigma","mean":"the sigmoid: squeezes any number into the range from 0 to 1","col":"#7A45E6"},{"m":"$5","say":"p and q","mean":"the two steering wheels of node2vec","col":"#AD6500"},{"m":"$6","say":"n sub i","mean":"one of the random strangers, the negatives","col":"#2456F5"},{"m":"$7","say":"k","mean":"how many strangers we compare with, usually five to twenty","col":"#2456F5"}],"words":[{"word":"random walk","mean":"a trip through the graph that picks a random neighbor at each step"},{"word":"walk neighborhood N(u)","mean":"all nodes met on the walks from u, with repeats"},{"word":"softmax","mean":"turns scores into chances that add up to one"},{"word":"loss","mean":"the penalty that training makes as small as possible"},{"word":"−log likelihood","mean":"minus the log of a chance: small when a true thing gets a high chance"},{"word":"negative sampling","mean":"compare with a few random nodes, not with all of them"},{"word":"DeepWalk","mean":"embeddings trained on plain random walks"},{"word":"sigmoid σ","mean":"squeezes any number into the range from zero to one"},{"word":"node2vec","mean":"embeddings trained on walks that you can steer with p and q"},{"word":"return parameter p","mean":"controls how often the walk steps back"},{"word":"in-out parameter q","mean":"controls how often the walk moves outward"},{"word":"breadth-first search (BFS)","mean":"look at everything close by, before going further"},{"word":"depth-first search (DFS)","mean":"go far away first, step after step"}]};
LESSON(
  (() => {
    const N = { A: [210, 360], B: [400, 560], C: [600, 350], D: [800, 560], E: [1010, 370], F: [1040, 690] },
      E = "A-B A-C B-C C-D D-E D-F E-F",
      WALK = ["A", "B", "C", "D", "E", "D", "C"];
    return {
      id: "3.2",
      tex: {
        o: "\\t1{L}\\;\\t2{=}\\;\\mathop{\\t3{\\sum}}\\limits_{\\t3{u}}\\;\\mathop{\\t4{\\sum}}\\limits_{\\t4{v\\in N(u)}}\\;\\t5{-\\log}\\,\\t6{P(v\\,|\\,z_u)}",
        p: "\\t1{P(v\\,|\\,z_u)}\\;\\t2{=}\\;\\t6{\\frac{\\t3{e^{z_u^{\\top}z_v}}}{\\t4{\\sum_{n}\\,e^{z_u^{\\top}z_n}}}}",
        n: "\\t1{\\log}\\,\\t2{\\sigma}\\,\\t3{(z_u^{\\top}z_v)}\\;\\t4{+}\\;\\mathop{\\t5{\\sum}}\\limits_{\\t5{i=1}}^{\\t5{k}}\\,\\t6{\\log}\\,\\t7{\\sigma}\\,\\t8{(-z_u^{\\top}z_{n_i})}",
      },
      symbols: [
        {
          tex: "N(u)",
          col: "#D42A68",
          say: "N of u",
          mean: "in this lesson: all nodes met on random walks from u. Repeats count",
        },
        { tex: "P(v|z_u)", col: "#2456F5", say: "P of v, given z u", mean: "the chance of meeting v on a walk from u" },
        {
          tex: "\\log",
          col: "#2A2140",
          say: "log",
          mean: "the logarithm. Here, minus log of a small chance is a big penalty",
        },
        {
          tex: "e^{x}",
          col: "#E0480E",
          say: "e to the x",
          mean: "about 2.72 multiplied by itself x times. It is always positive, and grows fast",
        },
        {
          tex: "\\sigma",
          col: "#7A45E6",
          say: "sigma",
          mean: "the sigmoid: squeezes any number into the range from 0 to 1",
        },
        { tex: "p,\\,q", col: "#AD6500", say: "p and q", mean: "the two steering wheels of node2vec" },
        { tex: "n_i", col: "#2456F5", say: "n sub i", mean: "one of the random strangers, the negatives" },
        { tex: "k", col: "#2456F5", say: "k", mean: "how many strangers we compare with, usually five to twenty" },
      ],
      scenes: [
        {
          name: "What is similar?",
          bg: "blue",
          open: {
            n: "3.2",
            t: "Random|*walks*",
            sub: "Two nodes are similar if you often meet them on the same walk",
            size: 130,
          },
          dot: [1290, 560, 1.3, { L: [-1.45, -0.6] }],
          say: [
            "Last time, one question was left open. When are two nodes similar? [a]Here is a lovely answer. Go for a random walk. If you often meet both of them on the same short walk, call them similar.",
          ],
        },
        {
          name: "Take a walk",
          bg: "paper",
          t: [[1, "Take a *walk*"]],
          dot: [1400, 690, 0.9],
          chips: [["w1", "random walk", "a trip through the graph that picks a random neighbor at each step"]],
          say: [
            "[w1]A random walk is easy. Start at a node. [a]Pick one of its neighbors at random, and go there. Then do it again, and again.",
            "[b]This walk starts at A, and visits B, C, D, E, then D and C again. [c]Nodes that are near, and well connected, keep showing up. Nodes that are far away almost never do.",
            "[d]This has two big advantages. A walk sees close nodes, and also nodes a few steps away. And training is cheap, because we only look at pairs that really met.",
          ],
          draw(S) {
            const { P } = S,
              u = Math.max(0, S.e("a", 0.6)) / 1.15,
              i = Math.min(5, Math.floor(u)),
              f = Math.min(1, u - i),
              vis = (k) => {
                const j = WALK.indexOf(k);
                return j >= 0 ? S.cl((u - j) * 3 + (j === 0 ? 1 : 0)) : 0;
              };
            const hl = {};
            for (let j = 0; j <= i; j++)
              if (u > 0) {
                const e = WALK[j] + "-" + WALK[j + 1];
                hl[e] = j < i ? 1 : S.cl(f * 2);
              }
            const L = S.net(N, E, { r: 62, col: (k) => S.mix(P.sky, P.yellow, vis(k) * S.q("a", 0.4)), hl });
            if (u > 0) {
              const p = L[WALK[i] + "-" + WALK[i + 1]],
                a = N[WALK[i]],
                b = N[WALK[i + 1]],
                m = S.io(f);
              S.circ(S.lerp(a[0], b[0], m), S.lerp(a[1], b[1], m) - 64, 22, P.orange, P.ink, 6);
            }
            WALK.forEach((k, j) =>
              S.cell(k, 1210 + (j % 4) * 92, 300 + (j >> 2) * 92, 84, 80, {
                q: S.q("b", 0.4, 0.5 + j * 0.45),
                size: 40,
                hot: 0.5,
              }),
            );
          },
        },
        {
          name: "The recipe",
          bg: "yellow",
          t: "The recipe has *three steps*",
          dot: [800, 790, 0.5],
          chips: [["w1", "walk neighborhood N(u)", "all nodes met on the walks from u, with repeats"]],
          say: [
            "The full recipe has three steps. [a]First, from every node, run several short walks.",
            "[b]Second, for each node {*u*|u}, write down all the nodes you met. [w1]Call that list {*N(u)*|N of u}. If you met someone twice, write it twice.",
            "[c]Third, train the embeddings, so that from the numbers of {*u*|u}, you can guess who is on its list.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "1. walk",
                  "many short walks",
                  P.white,
                  () => {
                    const p = [
                        [-130, 70],
                        [-50, -60],
                        [40, 50],
                        [130, -50],
                      ],
                      s = p.map((v) => S.sC(...v, 34, 5));
                    for (let i = 0; i < 3; i++)
                      S.link(s[i], s[i + 1], { w: 8, col: P.orange, arrow: 1, q: S.q("a", 0.4, 0.5 + i * 0.35) });
                    p.forEach((v, i) => S.circ(...v, 34, i ? P.sky : P.yellow, P.ink, 5));
                  },
                ],
                [
                  "b",
                  "2. list",
                  "who did you meet?",
                  P.white,
                  () => {
                    ["B", "C", "B", "D"].forEach((k, i) =>
                      S.cell(k, -120 + i * 80, 0, 72, 80, {
                        q: S.q("b", 0.4, 0.5 + i * 0.3),
                        size: 38,
                        hot: k === "B" ? 0.6 : 0,
                      }),
                    );
                  },
                ],
                [
                  "c",
                  "3. train",
                  "guess the list",
                  P.white,
                  () => {
                    const a = S.sBox(-100, 0, 70, 190, 6);
                    S.vec([0.9, 0.2, 0.6, 0.4], -100, 0, { w: 70, h: 48 });
                    S.arrow(a, { x: 100, y: 0, w: 150, h: 100, rad: 20 }, 1, { w: 7 });
                    S.pill("B, C, D", 100, 0, { size: 38, fill: P.ink });
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "From scores to chances",
          bg: "lilac",
          t: "From scores to *chances*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "softmax", "turns scores into chances that add up to one"]],
          say: [
            "How do we turn dot products into chances? Say node {*u*|u} has these dot products with three nodes: two, one, and zero.",
            "[a]Step one. Put each score on top of the number e. That makes every score positive, and makes big ones stand out. We get seven point four, two point seven, and one.",
            "[b]Step two. Divide each one by their sum, eleven point one. [c]Now we have sixty seven percent, twenty four percent, and nine percent. They add up to one hundred. [w1]This is called the softmax.",
          ],
          draw(S) {
            const { P } = S;
            const R = [
              ["B", "2", "7.4", "67%", P.orange, 0.67],
              ["C", "1", "2.7", "24%", P.yellow, 0.24],
              ["D", "0", "1", "9%", P.sky, 0.09],
            ];
            ["score", "e to the score", "chance"].forEach((t, j) =>
              S.lab(t, [420, 680, 1040][j], 275, { size: 38, col: P.mg, q: S.q([1, "a", "c"][j], 0.4, 0.4) }),
            );
            R.forEach(([k, s, e, p, c, w], i) => {
              const y = 365 + i * 115;
              S.circ(230, y, 44 * S.back(S.q(1, 0.4, 0.5 + i * 0.12)), c, P.ink, 6);
              S.txt(k, 230, y, { size: 42, f: S.F.h, a: S.q(1, 0.4, 0.6 + i * 0.12) });
              S.cell(s, 420, y, 120, 92, { q: S.q(1, 0.4, 2.4 + i * 0.35), size: 50 });
              S.cell(e, 680, y, 140, 92, { q: S.q("a", 0.4, 2.8 + i * 0.4), size: 50 });
              const g = S.q("c", 0.8, 0.2 + i * 0.3);
              if (g > 0) {
                S.rr(880, y - 40, Math.max(20, 480 * w * g), 80, 14);
                S.fill(c, P.ink, 5);
                S.lab(p, 900 + 480 * w * g + 60, y, { size: 50, q: g });
              }
            });
            S.pill("÷ 11.1", 680, 725, { size: 48, fill: P.ink, q: S.q("b", 0.5, 0.6) });
          },
        },
        {
          name: "Softmax in symbols",
          bg: "blue",
          t: "The same, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          say: [
            "Here is the same thing in symbols. [a]On the left, the chance of meeting {*v*|v}, when we start from {*u*|u}. [b]On top, e to the dot product of the two. [c]Below, the same thing summed over every node {*n*|n} in the graph.",
            "[d]But look at that sum. With a million nodes, we need a million dot products for one single chance. That is far too slow.",
          ],
          draw(S) {
            const { P } = S;
            S.read("p", {
              x: 730,
              y: 450,
              z: 140,
              cols: { 1: P.mb, 3: P.mo, 4: P.mp },
              st: [
                ["a", [1], "the chance to meet v", P.blue],
                ["b", [3], "the score of v", P.orange],
                ["c", [4], "the scores of all nodes", P.mp],
                ["d", [4], "too slow!", P.ink],
              ],
            });
          },
        },
        {
          name: "The training goal",
          bg: "pink",
          t: "What training *minimizes*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["d", "loss", "the penalty that training makes as small as possible"],
            ["w1", "−log likelihood", "minus the log of a chance: small when a true thing gets a high chance"],
          ],
          say: [
            "And this is what we minimize. [a]For every node {*u*|u}, [b]and every node {*v*|v} on its list, [c]take the chance of meeting {*v*|v}. [d]Minus log turns it into a penalty. A sure thing costs nothing. An unlikely one costs a lot. [w1]So the training pushes the chances of real walk partners up.",
          ],
          draw(S) {
            const { P } = S;
            S.read("o", {
              x: 745,
              y: 450,
              z: 140,
              cols: { 3: P.mo, 4: P.mp, 6: P.mb },
              st: [
                ["a", [3], "every node u", P.orange],
                ["b", [4], "everyone on its list", P.mp],
                ["c", [6], "the chance to meet v", P.blue],
                ["d", [5], "penalty for a small chance", P.ink],
              ],
            });
          },
        },
        {
          name: "The shortcut",
          bg: "yellow",
          t: "The shortcut: *a few strangers*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "negative sampling", "compare with a few random nodes, not with all of them"],
            ["w2", "DeepWalk", "embeddings trained on plain random walks"],
          ],
          say: [
            "[w1]Now the shortcut, called negative sampling. Do not compare with everyone. [a]Take the real partner, [b]and just a few random nodes. We call those the negatives.",
            "[c]Pull the partner closer. Push the strangers away. Five to twenty strangers are enough. Nodes with many links are picked more often.",
            "[w2]DeepWalk was the first method to train embeddings on random walks like this.",
          ],
          draw(S) {
            const { P } = S,
              m = S.io(S.e("c", 0.3) / 2.2),
              bx = [
                [930, 330],
                [1080, 520],
                [900, 690],
                [330, 690],
                [250, 380],
              ],
              u = [600, 500],
              pt = [S.lerp(860, 740, m), S.lerp(430, 470, m)];
            const all = Array.from({ length: 22 }, (_, i) => [
              210 + S.cl(0.5 + S.nz(i, 5) * 0.5) * 940,
              280 + S.cl(0.5 + S.nz(i, 9) * 0.5) * 480,
            ]).filter((p) => Math.hypot(p[0] - 600, p[1] - 500) > 170);
            all.forEach((p, i) =>
              S.fade(0.35, () => S.circ(...p, 18 * S.back(S.q(1, 0.4, 0.3 + i * 0.03)), P.sky, P.ink, 4)),
            );
            S.link(S.sC(...u, 60), S.sC(...pt, 50), { col: P.orange, w: 12, q: S.q("a", 0.6, 0.3) });
            bx.forEach((b, i) => {
              const d = S.lerp(1, 1.13, m),
                x = u[0] + (b[0] - u[0]) * d,
                y = S.cl(u[1] + (b[1] - u[1]) * d, 270, 750);
              S.link(S.sC(...u, 60), S.sC(x, y, 40), {
                col: P.mb,
                w: 7,
                dash: [3, 18],
                q: S.q("b", 0.5, 0.4 + i * 0.12),
              });
              S.circ(x, y, 40 * S.back(S.q("b", 0.4, 0.3 + i * 0.12)), P.sky, P.ink, 6);
              S.txt("−", x, y, { size: 50, f: S.F.h, a: S.q("b", 0.4, 0.4 + i * 0.12) });
            });
            S.circ(...u, 60 * S.back(S.q(1, 0.5, 0.5)), P.orange, P.ink, 6);
            S.txt("u", ...u, { size: 54, f: S.F.h, col: P.white, a: S.q(1, 0.4, 0.6) });
            S.circ(...pt, 50 * S.back(S.q("a", 0.5, 0.3)), P.yellow, P.ink, 6);
            S.txt("v", ...pt, { size: 46, f: S.F.h, a: S.q("a", 0.4, 0.4) });
            S.pill("pull", 1280, 330, { size: 46, fill: P.orange, q: S.q("c", 0.5, 0.2) });
            S.pill("push", 1280, 430, { size: 46, fill: P.blue, q: S.q("c", 0.5, 1.4) });
          },
        },
        {
          name: "The shortcut in symbols",
          bg: "lilac",
          t: "The shortcut *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["b", "sigmoid σ", "squeezes any number into the range from zero to one"]],
          say: [
            "In symbols, one real pair looks like this. [a]The first part is about {*u*|u} and its real partner, {*v*|v}. It gets better when their dot product is large.",
            "[b]Sigma is a new symbol. It is the sigmoid. It squeezes any number into the range from zero to one, so that we can read it as a chance.",
            "[c]The second part adds up over the {*k*|k} strangers. [d]Notice the minus sign. For strangers, we want a small dot product. Training pushes the whole line up, step by step.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.7),
              c = S.q("c", 0.7),
              k = b * (1 - c);
            S.read("n", {
              x: 780,
              y: S.lerp(450, 350, k),
              z: S.lerp(118, 84, k),
              b: 1480,
              cols: { 1: P.ink, 2: P.ml, 3: P.mo, 5: P.mb, 6: P.ink, 7: P.ml, 8: P.mb },
              ly: S.lerp(690, 480, k),
              st: [
                ["a", [1, 2, 3], "real partner: large", P.orange],
                ["b", [2, 7], null],
                ["c", [5, 6, 7, 8], "k strangers", P.blue],
                ["d", [8], "strangers: small", P.blue],
              ],
            });
            if (k > 0.01)
              S.fade(k, () => {
                const pl = S.plane(480, 520, 460, 220, { q: S.q("b", 0.7, 0.5) });
                S.graphOf((u) => 0.92 / (1 + Math.exp(-(u - 0.5) * 11)), pl, { q: S.q("b", 1.6, 0.9), col: P.ml });
                S.lab("1", 452, 540, { size: 34, q: S.q("b", 0.5, 1.2) });
                S.lab("0", 452, 740, { size: 34, q: S.q("b", 0.5, 1.2) });
                S.lab("sigmoid", 1060, 600, { size: 44, col: P.ml, q: S.q("b", 0.5, 1.6) });
              });
          },
        },
        {
          name: "Steer the walk",
          bg: "paper",
          t: [[1, "node2vec: *steer* the walk"]],
          card: [880, 225, 620, 560, "d"],
          dot: [780, 755, 0.5],
          chips: [
            ["w1", "node2vec", "embeddings trained on walks that you can steer with p and q"],
            ["b", "return parameter p", "controls how often the walk steps back"],
            ["w2", "in-out parameter q", "controls how often the walk moves outward"],
          ],
          say: [
            "DeepWalk wanders blindly. [w1]Another method, node2vec, steers. It remembers where it just came from.",
            "[a]Say we came from S, and now stand at W. [b]Going back to S gets the weight one over {*p*|p}. [c]Staying near S, by going to T, gets the weight one. [w2]Moving further away, to X or Y, gets one over {*q*|q}.",
            "[d]Take {*p*|p} equal to four, and {*q*|q} equal to two. The weights are one quarter, one, one half, and one half. They add up to two and a quarter. [e]Divide, and you get the chances: eleven percent back, forty four percent to T, and twenty two percent each for X and Y.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.5),
              c = S.q("c", 0.5),
              far = S.q("c", 0.5, 3);
            S.net(
              { S: [220, 440], W: [450, 520], T: [340, 290], X: [690, 330], Y: [700, 620] },
              "S-W S-T W-T W-X W-Y",
              {
                r: 58,
                col: (k) => (k === "W" ? P.orange : k === "S" ? P.yellow : P.sky),
                pk: [["S-W", "a", 0.5]],
                hl: { "S-W": b, "W-T": c, "W-X": far, "W-Y": far },
                hc: { "S-W": P.ml, "W-T": P.orange, "W-X": P.blue, "W-Y": P.blue },
                el: {
                  "S-W": ["1/p", b, P.ml, 36],
                  "W-T": ["1", c, P.orange, 36],
                  "W-X": ["1/q", far, P.blue, 36],
                  "W-Y": ["1/q", far, P.blue, 36],
                },
              },
            );
            [
              ["S", "0.25", "11%", P.yellow],
              ["T", "1", "44%", P.sky],
              ["X", "0.5", "22%", P.sky],
              ["Y", "0.5", "22%", P.sky],
            ].forEach(([k, w, p, f], i) => {
              const y = 310 + i * 108;
              S.circ(980, y, 42 * S.back(S.q("d", 0.4, 1 + i * 0.3)), f, P.ink, 6);
              S.txt(k, 980, y, { size: 40, f: S.F.h, a: S.q("d", 0.4, 1.1 + i * 0.3) });
              S.lab(w, 1150, y, { size: 54, q: S.q("d", 0.4, 3.4 + i * 0.9) });
              S.pill(p, 1360, y, { size: 46, fill: P.orange, q: S.q("e", 0.4, 1.2 + i * 1.1) });
            });
            S.lab("sum 2.25", 1150, 735, { size: 40, col: P.mg, q: S.q("d", 0.4, 8) });
          },
        },
        {
          name: "Local or global",
          bg: "blue",
          t: "Stay *near*, or go *far*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "breadth-first search (BFS)", "look at everything close by, before going further"],
            ["w2", "depth-first search (DFS)", "go far away first, step after step"],
          ],
          say: [
            "With these two wheels, you choose what the walk sees. [a]A small {*p*|p} keeps jumping back, so the walk stays close to home. You learn the local neighborhood. [w1]This is like breadth first search.",
            "[b]A small {*q*|q} pushes the walk outward. You learn the larger layout. [w2]This is like depth first search.",
            "[c]Neither is best for everything. In tests, node2vec was better at labeling nodes, and other methods were better at guessing links. So pick the walk that fits your task.",
          ],
          draw(S) {
            const { P } = S;
            const G = [
                [0, 0],
                [-70, -60],
                [70, -60],
                [-80, 55],
                [60, 70],
                [160, -20],
                [-170, -20],
                [170, 90],
                [-170, 100],
                [0, -120],
              ],
              GE = [
                [0, 1],
                [0, 2],
                [0, 3],
                [0, 4],
                [2, 5],
                [1, 6],
                [4, 7],
                [3, 8],
                [1, 9],
              ],
              g = (w, cue) => {
                const s = G.map((p, i) => S.sC(...p, 24, 5)),
                  L = GE.map(([a, b]) =>
                    S.link(s[a], s[b], {
                      w: w.some((x) => x[0] === a && x[1] === b) ? 12 : 5,
                      col: w.some((x) => x[0] === a && x[1] === b) ? P.orange : P.ink,
                    }),
                  );
                G.forEach((p, i) => S.circ(...p, 24, i ? P.sky : P.yellow, P.ink, 5));
                const u = (Math.max(0, S.e(cue, 0.6)) / 0.9) % w.length,
                  e = w[Math.floor(u)],
                  f = S.io(u % 1);
                S.circ(S.lerp(G[e[0]][0], G[e[1]][0], f), S.lerp(G[e[0]][1], G[e[1]][1], f), 15, P.orange, P.ink, 5);
              };
            S.side(
              [
                [
                  "a",
                  "small p",
                  "stay close to home",
                  P.white,
                  () =>
                    g(
                      [
                        [0, 1],
                        [1, 0],
                        [0, 2],
                        [2, 0],
                        [0, 3],
                        [3, 0],
                        [0, 4],
                        [4, 0],
                      ],
                      "a",
                    ),
                ],
                [
                  "b",
                  "small q",
                  "explore far away",
                  P.white,
                  () =>
                    g(
                      [
                        [0, 4],
                        [4, 7],
                        [7, 4],
                        [4, 0],
                        [0, 1],
                        [1, 6],
                        [6, 1],
                        [1, 0],
                      ],
                      "b",
                    ),
                ],
              ],
              { x0: 110, x1: 1490, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Similar means: often met on the same short random walk",
            "Train by pulling real partners together and pushing a few strangers away",
            "DeepWalk walks blindly. node2vec steers with p and q",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Two nodes are similar if you often meet them on the same short random walk. [b]We train by pulling real partners together, and pushing a few random strangers away. [c]DeepWalk walks blindly, and node2vec steers, with p and q.",
          ],
        },
      ],
    };
  })(),
);
