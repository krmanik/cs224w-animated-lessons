(window.BUILD=window.BUILD||{})["2.2"]={"say":["Your app says: people you may know. How does it guess? It scores every pair of people who are not linked yet, sorts the scores, and shows you the top ones.","So we need numbers that describe a pair of nodes, not one node.","How do we know a guess is good? There are two ways to test. Hide some links at random, and see if the method finds them again.","Or use time. Look at the links up to today, predict the next ones, and later check which really appeared.","Either way, the score is easy. Say ten new links appeared. Take the ten best guesses, and count how many are right.","First idea: distance. How many steps from one node to the other? From A to B, the shortest way takes two steps. From B to H, also two.","But look closer. A and B meet through one node only. B and H meet through two. Distance says these pairs are equal. It cannot see how strongly they are tied.","Second idea: count the neighbors they share. This is called local overlap. A knows C. B knows C and D. They share one neighbor, C.","But busy nodes share a lot just by being busy. So divide by all the neighbors that either of them has. This is the Jaccard score. One shared, out of two in total. That is one half.","In symbols, it looks like this. *N(a)* is the set of neighbors of a. The cap means: in both sets. So the top counts the shared ones. The cup means: in one set or the other. So the bottom counts them all.","Now a smarter version. Suppose you and I both follow a singer with millions of fans. That says little about us. But if we share a friend who only knows three people, that says a lot.","So give each shared neighbor a weight: one divided by the logarithm of its degree. This is the Adamic Adar score.","A friend with three links counts zero point nine one. A star with a thousand links counts only zero point one four.","All these scores have a blind spot. A and E do not share a single neighbor.","So their score is zero?","Yes, always zero. But they may still connect one day. There is a longer way between them. So let us use the whole graph. That is called global overlap.","Third idea: count every walk between the two nodes. A walk is a trip along the edges. From A to D, there is no walk of length one. There is one walk of length two, through B. And one of length three, through C, and then B.","Here is a beautiful fact. The adjacency matrix *A* tells you the walks of length one. Multiply it by itself, and it tells you the walks of length two. Multiply again, for length three. The row is where you start, and the column is where you end.","The Katz index adds up all those walks. Take the walks of every length, from one, to two, to three, and on forever. But a long walk is a weak tie. So multiply by beta, a small number, once for every step.","With beta one tenth, the walk of length two counts one hundredth. The walk of length three counts one thousandth. Add the longer ones too, and A and D score about zero point zero one one five.","The sum never ends, but there is a shortcut. One matrix inverse gives the exact answer, for all pairs at once.","Three things to remember. Distance is simple, but it cannot see how strong a tie is. Shared neighbors measure strength, but they give zero when nothing is shared. Katz counts every walk in the graph, so it has something to say about any pair that can reach each other."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.2323],["w1",0,0.3548],["b",0,0.7097]],"g1":1},{"g0":2,"cues":[["a",2,0.4762],["b",3,0]],"g1":4},{"g0":5,"cues":[["w1",5,0.1642],["a",5,0.4851],["b",5,0.8358],["c",6,0.1083],["d",6,0.5032]],"g1":6},{"g0":7,"cues":[["w1",7,0.3462],["a",7,0.5769],["b",7,0.6615],["c",7,0.7923],["j",8,0],["w2",8,0.5722],["k",8,0.7222]],"g1":8},{"g0":9,"cues":[["a",9,0.1576],["b",9,0.3399],["c",9,0.6552]],"g1":9},{"g0":10,"cues":[["a",10,0.6154],["b",11,0],["w1",11,0.7345],["c",12,0],["d",12,0.4696]],"g1":12},{"g0":13,"cues":[["a",13,0.48],["b",15,0.3576],["w1",15,0.8013]],"g1":15},{"g0":16,"cues":[["w1",16,0.2342],["a",16,0.3874],["b",16,0.5901],["c",16,0.7883],["m",17,0.107],["n",17,0.3457],["o",17,0.6132]],"g1":17},{"g0":18,"cues":[["w1",18,0],["a",18,0.1961],["b",18,0.5686],["w2",18,0.7206],["c",19,0],["f",20,0]],"g1":20},{"g0":21,"cues":[["a",21,0.097],["b",21,0.3172],["c",21,0.6082]],"g1":21}],"glyphs":["M447 625Q447 637 354 637H329Q323 642 323 645T325 664Q329 677 335 683H352Q393 681 498 681Q541 681 568 681T605 682T619 682Q633 682 633 672Q633 670 630 658Q626 642 623 640T604 637Q552 637 545 623Q541 610 483 376Q420 128 419 127Q397 64 333 21T195 -22Q137 -22 97 8T57 88Q57 130 80 152T132 174Q177 174 182 130Q182 98 164 80T123 56Q115 54 115 53T122 44Q148 15 197 15Q235 15 271 47T324 130Q328 142 387 380T447 625Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M139 -249H137Q125 -249 119 -235V251L120 737Q130 750 139 750Q152 750 159 735V-235Q151 -249 141 -249H139Z","M234 637Q231 637 226 637Q201 637 196 638T191 649Q191 676 202 682Q204 683 299 683Q376 683 387 683T401 677Q612 181 616 168L670 381Q723 592 723 606Q723 633 659 637Q635 637 635 648Q635 650 637 660Q641 676 643 679T653 683Q656 683 684 682T767 680Q817 680 843 681T873 682Q888 682 888 672Q888 650 880 642Q878 637 858 637Q787 633 769 597L620 7Q618 0 599 0Q585 0 582 2Q579 5 453 305L326 604L261 344Q196 88 196 79Q201 46 268 46H278Q284 41 284 38T282 19Q278 6 272 0H259Q228 2 151 2Q123 2 100 2T63 2T46 1Q31 1 31 10Q31 14 34 26T39 40Q41 46 62 46Q130 49 150 85Q154 91 221 362L289 634Q287 635 234 637Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M33 157Q33 258 109 349T280 441Q331 441 370 392Q386 422 416 422Q429 422 439 414T449 394Q449 381 412 234T374 68Q374 43 381 35T402 26Q411 27 422 35Q443 55 463 131Q469 151 473 152Q475 153 483 153H487Q506 153 506 144Q506 138 501 117T481 63T449 13Q436 0 417 -8Q409 -10 393 -10Q359 -10 336 5T306 36L300 51Q299 52 296 50Q294 48 292 46Q233 -10 172 -10Q117 -10 75 30T33 157ZM351 328Q351 334 346 350T323 385T277 405Q242 405 210 374T160 293Q131 214 119 129Q119 126 119 118T118 106Q118 61 136 44T179 26Q217 26 254 59T298 110Q300 114 325 217T351 328Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M88 -21T75 -21T55 -7V200Q55 231 55 280Q56 414 60 428Q61 430 61 431Q77 500 152 549T332 598Q443 598 522 544T610 405Q611 399 611 194V-7Q604 -22 591 -22Q582 -22 572 -9L570 405Q563 433 556 449T529 485Q498 519 445 538T334 558Q251 558 179 518T96 401Q95 396 95 193V-7Q88 -21 75 -21Z","M73 647Q73 657 77 670T89 683Q90 683 161 688T234 694Q246 694 246 685T212 542Q204 508 195 472T180 418L176 399Q176 396 182 402Q231 442 283 442Q345 442 383 396T422 280Q422 169 343 79T173 -11Q123 -11 82 27T40 150V159Q40 180 48 217T97 414Q147 611 147 623T109 637Q104 637 101 637H96Q86 637 83 637T76 640T73 647ZM336 325V331Q336 405 275 405Q258 405 240 397T207 376T181 352T163 330L157 322L136 236Q114 150 114 114Q114 66 138 42Q154 26 178 26Q211 26 245 58Q270 81 285 114T318 219Q336 291 336 325Z","M591 598H592Q604 598 611 583V376Q611 345 611 296Q610 162 606 148Q605 146 605 145Q586 68 507 23T333 -22Q268 -22 209 -1T106 66T56 173Q55 180 55 384L56 585Q66 598 75 598Q85 598 95 585V378L96 172L98 162Q112 95 181 57T332 18Q415 18 487 58T570 175Q571 180 571 383V583Q579 598 591 598Z","M308 24Q367 24 416 76T466 197Q466 260 414 284Q308 311 278 321T236 341Q176 383 176 462Q176 523 208 573T273 648Q302 673 343 688T407 704H418H425Q521 704 564 640Q565 640 577 653T603 682T623 704Q624 704 627 704T632 705Q645 705 645 698T617 577T585 459T569 456Q549 456 549 465Q549 471 550 475Q550 478 551 494T553 520Q553 554 544 579T526 616T501 641Q465 662 419 662Q362 662 313 616T263 510Q263 480 278 458T319 427Q323 425 389 408T456 390Q490 379 522 342T554 242Q554 216 546 186Q541 164 528 137T492 78T426 18T332 -20Q320 -22 298 -22Q199 -22 144 33L134 44L106 13Q83 -14 78 -18T65 -22Q52 -22 52 -14Q52 -11 110 221Q112 227 130 227H143Q149 221 149 216Q149 214 148 207T144 186T142 153Q144 114 160 87T203 47T255 29T308 24Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z","M21 287Q21 295 30 318T55 370T99 420T158 442Q204 442 227 417T250 358Q250 340 216 246T182 105Q182 62 196 45T238 27T291 44T328 78L339 95Q341 99 377 247Q407 367 413 387T427 416Q444 431 463 431Q480 431 488 421T496 402L420 84Q419 79 419 68Q419 43 426 35T447 26Q469 29 482 57T512 145Q514 153 532 153Q551 153 551 144Q550 139 549 130T540 98T523 55T498 17T462 -8Q454 -10 438 -10Q372 -10 347 46Q345 45 336 36T318 21T296 6T267 -6T233 -11Q189 -11 155 7Q103 38 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z","M295 316Q295 356 268 385T190 414Q154 414 128 401Q98 382 98 349Q97 344 98 336T114 312T157 287Q175 282 201 278T245 269T277 256Q294 248 310 236T342 195T359 133Q359 71 321 31T198 -10H190Q138 -10 94 26L86 19L77 10Q71 4 65 -1L54 -11H46H42Q39 -11 33 -5V74V132Q33 153 35 157T45 162H54Q66 162 70 158T75 146T82 119T101 77Q136 26 198 26Q295 26 295 104Q295 133 277 151Q257 175 194 187T111 210Q75 227 54 256T33 318Q33 357 50 384T93 424T143 442T187 447H198Q238 447 268 432L283 424L292 431Q302 440 314 448H322H326Q329 448 335 442V310L329 304H301Q295 310 295 316Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 124T102 167T103 217T103 272T103 329Q103 366 103 407T103 482T102 542T102 586T102 603Q99 622 88 628T43 637H25V660Q25 683 27 683L37 684Q47 685 66 686T103 688Q120 689 140 690T170 693T181 694H184V367Q244 442 328 442Q451 442 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M137 305T115 305T78 320T63 359Q63 394 97 421T218 448Q291 448 336 416T396 340Q401 326 401 309T402 194V124Q402 76 407 58T428 40Q443 40 448 56T453 109V145H493V106Q492 66 490 59Q481 29 455 12T400 -6T353 12T329 54V58L327 55Q325 52 322 49T314 40T302 29T287 17T269 6T247 -2T221 -8T190 -11Q130 -11 82 20T34 107Q34 128 41 147T68 188T116 225T194 253T304 268H318V290Q318 324 312 340Q290 411 215 411Q197 411 181 410T156 406T148 403Q170 388 170 359Q170 334 154 320ZM126 106Q126 75 150 51T209 26Q247 26 276 49T315 109Q317 116 318 175Q318 233 317 233Q309 233 296 232T251 223T193 203T147 166T126 106Z","M36 46H50Q89 46 97 60V68Q97 77 97 91T98 122T98 161T98 203Q98 234 98 269T98 328L97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 60 434T96 436Q112 437 131 438T160 441T171 442H174V373Q213 441 271 441H277Q322 441 343 419T364 373Q364 352 351 337T313 322Q288 322 276 338T263 372Q263 381 265 388T270 400T273 405Q271 407 250 401Q234 393 226 386Q179 341 179 207V154Q179 141 179 127T179 101T180 81T180 66V61Q181 59 183 57T188 54T193 51T200 49T207 48T216 47T225 47T235 46T245 46H276V0H267Q249 3 140 3Q37 3 28 0H20V46H36Z","M28 218Q28 273 48 318T98 391T163 433T229 448Q282 448 320 430T378 380T406 316T415 245Q415 238 408 231H126V216Q126 68 226 36Q246 30 270 30Q312 30 342 62Q359 79 369 104L379 128Q382 131 395 131H398Q415 131 415 121Q415 117 412 108Q393 53 349 21T250 -11Q155 -11 92 58T28 218ZM333 275Q322 403 238 411H236Q228 411 220 410T195 402T166 381T143 340T127 274V267H333V275Z","M376 495Q376 511 376 535T377 568Q377 613 367 624T316 637H298V660Q298 683 300 683L310 684Q320 685 339 686T376 688Q393 689 413 690T443 693T454 694H457V390Q457 84 458 81Q461 61 472 55T517 46H535V0Q533 0 459 -5T380 -11H373V44L365 37Q307 -11 235 -11Q158 -11 96 50T34 215Q34 315 97 378T244 442Q319 442 376 393V495ZM373 342Q328 405 260 405Q211 405 173 369Q146 341 139 305T131 211Q131 155 138 120T173 59Q203 26 251 26Q322 26 373 103V342Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M42 46H56Q95 46 103 60V68Q103 77 103 91T103 124T104 167T104 217T104 272T104 329Q104 366 104 407T104 482T104 542T103 586T103 603Q100 622 89 628T44 637H26V660Q26 683 28 683L38 684Q48 685 67 686T104 688Q121 689 141 690T171 693T182 694H185V379Q185 62 186 60Q190 52 198 49Q219 46 247 46H263V0H255L232 1Q209 2 183 2T145 3T107 3T57 1L34 0H26V46H42Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M329 409Q373 453 429 453Q459 453 472 434T485 396Q485 382 476 371T449 360Q416 360 412 390Q410 404 415 411Q415 412 416 414V415Q388 412 363 393Q355 388 355 386Q355 385 359 381T368 369T379 351T388 325T392 292Q392 230 343 187T222 143Q172 143 123 171Q112 153 112 133Q112 98 138 81Q147 75 155 75T227 73Q311 72 335 67Q396 58 431 26Q470 -13 470 -72Q470 -139 392 -175Q332 -206 250 -206Q167 -206 107 -175Q29 -140 29 -75Q29 -39 50 -15T92 18L103 24Q67 55 67 108Q67 155 96 193Q52 237 52 292Q52 355 102 398T223 442Q274 442 318 416L329 409ZM299 343Q294 371 273 387T221 404Q192 404 171 388T145 343Q142 326 142 292Q142 248 149 227T179 192Q196 182 222 182Q244 182 260 189T283 207T294 227T299 242Q302 258 302 292T299 343ZM403 -75Q403 -50 389 -34T348 -11T299 -2T245 0H218Q151 0 138 -6Q118 -15 107 -34T95 -74Q95 -84 101 -97T122 -127T170 -155T250 -167Q319 -167 361 -139T403 -75Z","M121 647Q121 657 125 670T137 683Q138 683 209 688T282 694Q294 694 294 686Q294 679 244 477Q194 279 194 272Q213 282 223 291Q247 309 292 354T362 415Q402 442 438 442Q468 442 485 423T503 369Q503 344 496 327T477 302T456 291T438 288Q418 288 406 299T394 328Q394 353 410 369T442 390L458 393Q446 405 434 405H430Q398 402 367 380T294 316T228 255Q230 254 243 252T267 246T293 238T320 224T342 206T359 180T365 147Q365 130 360 106T354 66Q354 26 381 26Q429 26 459 145Q461 153 479 153H483Q499 153 499 144Q499 139 496 130Q455 -11 378 -11Q333 -11 305 15T277 90Q277 108 280 121T283 145Q283 167 269 183T234 206T200 217T182 220H180Q168 178 159 139T145 81T136 44T129 20T122 7T111 -2Q98 -11 83 -11Q66 -11 57 -1T48 16Q48 26 85 176T158 471L195 616Q196 629 188 632T149 637H144Q134 637 131 637T124 640T121 647Z","M117 59Q117 26 142 26Q179 26 205 131Q211 151 215 152Q217 153 225 153H229Q238 153 241 153T246 151T248 144Q247 138 245 128T234 90T214 43T183 6T137 -11Q101 -11 70 11T38 85Q38 97 39 102L104 360Q167 615 167 623Q167 626 166 628T162 632T157 634T149 635T141 636T132 637T122 637Q112 637 109 637T101 638T95 641T94 647Q94 649 96 661Q101 680 107 682T179 688Q194 689 213 690T243 693T254 694Q266 694 266 686Q266 675 193 386T118 83Q118 81 118 75T117 65V59Z","M55 217Q55 305 111 373T254 442Q342 442 419 381Q457 350 493 303L507 284L514 294Q618 442 747 442Q833 442 888 374T944 214Q944 128 889 59T743 -11Q657 -11 580 50Q542 81 506 128L492 147L485 137Q381 -11 252 -11Q166 -11 111 57T55 217ZM907 217Q907 285 869 341T761 397Q740 397 720 392T682 378T648 359T619 335T594 310T574 285T559 263T548 246L543 238L574 198Q605 158 622 138T664 94T714 61T765 51Q827 51 867 100T907 217ZM92 214Q92 145 131 89T239 33Q357 33 456 193L425 233Q364 312 334 337Q285 380 233 380Q171 380 132 331T92 214Z","M29 -194Q23 -188 23 -186Q23 -183 102 134T186 465Q208 533 243 584T309 658Q365 705 429 705H431Q493 705 533 667T573 570Q573 465 469 396L482 383Q533 332 533 252Q533 139 448 65T257 -10Q227 -10 203 -2T165 17T143 40T131 59T126 65L62 -188Q60 -194 42 -194H29ZM353 431Q392 431 427 419L432 422Q436 426 439 429T449 439T461 453T472 471T484 495T493 524T501 560Q503 569 503 593Q503 611 502 616Q487 667 426 667Q384 667 347 643T286 582T247 514T224 455Q219 439 186 308T152 168Q151 163 151 147Q151 99 173 68Q204 26 260 26Q302 26 349 51T425 137Q441 171 449 214T457 279Q457 337 422 372Q380 358 347 358H337Q258 358 258 389Q258 396 261 403Q275 431 353 431Z","M208 74Q208 50 254 46Q272 46 272 35Q272 34 270 22Q267 8 264 4T251 0Q249 0 239 0T205 1T141 2Q70 2 50 0H42Q35 7 35 11Q37 38 48 46H62Q132 49 164 96Q170 102 345 401T523 704Q530 716 547 716H555H572Q578 707 578 706L606 383Q634 60 636 57Q641 46 701 46Q726 46 726 36Q726 34 723 22Q720 7 718 4T704 0Q701 0 690 0T651 1T578 2Q484 2 455 0H443Q437 6 437 9T439 27Q443 40 445 43L449 46H469Q523 49 533 63L521 213H283L249 155Q208 86 208 74ZM516 260Q516 271 504 416T490 562L463 519Q447 492 400 412L310 260L413 259Q516 259 516 260Z","M43 1Q26 1 26 10Q26 12 29 24Q34 43 39 45Q42 46 54 46H60Q120 46 136 53Q137 53 138 54Q143 56 149 77T198 273Q210 318 216 344Q286 624 286 626Q284 630 284 631Q274 637 213 637H193Q184 643 189 662Q193 677 195 680T209 683H213Q285 681 359 681Q481 681 487 683H497Q504 676 504 672T501 655T494 639Q491 637 471 637Q440 637 407 634Q393 631 388 623Q381 609 337 432Q326 385 315 341Q245 65 245 59Q245 52 255 50T307 46H339Q345 38 345 37T342 19Q338 6 332 0H316Q279 2 179 2Q143 2 113 2T65 2T43 1Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z"],"math":{"j":{"w":8.92,"h":1.46,"d":0.96,"p":[[0,1,1,0,0,1,0,0,633],[1,1,1,1189,0,2,0,0,722],[2,1,1,2743,710,3,0,0,159],[3,1,1,3021,710,3,0,0,888],[4,1,1,3909,710,3,0,0,333],[5,1,1,4298,710,3,0,0,506],[6,1,1,4827,710,3,0,0,294],[7,1,1,5438,710,3,0,0,611],[3,1,1,6327,710,3,0,0,888],[4,1,1,7215,710,3,0,0,333],[8,1,1,7604,710,3,0,0,422],[6,1,1,8033,710,3,0,0,294],[2,1,1,8422,710,3,0,0,159],[2,1,1,2743,-710,4,0,0,159],[3,1,1,3021,-710,4,0,0,888],[4,1,1,3909,-710,4,0,0,333],[5,1,1,4298,-710,4,0,0,506],[6,1,1,4827,-710,4,0,0,294],[9,1,1,5438,-710,4,0,0,611],[3,1,1,6327,-710,4,0,0,888],[4,1,1,7215,-710,4,0,0,333],[8,1,1,7604,-710,4,0,0,422],[6,1,1,8033,-710,4,0,0,294],[2,1,1,8422,-710,4,0,0,159],[-1,1,1,2643,220,6,6157.4,60,6157.4]],"b":{"1":[57,-22,633,683],"2":[1245,133,1911,367],"3":[2862,460,8581,1460],"4":[2862,-960,8581,40],"6":[2643,220,8800,280],"all":[57,-960,8800,1460]}},"aa":{"w":8.463,"h":1.342,"d":1.216,"p":[[10,1,1,0,0,1,0,0,645],[1,1,1,1201,0,2,0,0,722],[11,1,1,3108,0,3,0,0,1388],[12,0.707,0.707,2535,-1108,4,0,0,551],[13,0.707,0.707,3116,-1108,4,0,0,359],[14,0.707,0.707,3394,-1108,4,0,0,542],[15,0.707,0.707,3787,-1108,4,0,0,493],[16,0.707,0.707,4141,-1108,4,0,0,364],[17,0.707,0.707,4418,-1108,4,0,0,415],[18,0.707,0.707,4732,-1108,4,0,0,535],[19,1,1,6767,676,5,0,0,427],[20,1,1,5790,-686,6,0,0,263],[21,1,1,6068,-686,6,0,0,471],[22,1,1,6568,-686,6,0,0,485],[23,1,1,7235,-686,6,0,0,503],[12,0.707,0.707,7789,-836,6,0,0,551],[-1,1,1,5690,220,7,2653.1,60,2653.1]],"b":{"1":[52,-22,645,705],"2":[1257,133,1923,367],"3":[3163,-450,4496,950],"4":[2549,-1115,5110,-617],"5":[6850,676,7194,1342],"6":[5816,-892,8178,8],"7":[5690,220,8343,280],"all":[52,-1115,8343,1342]}},"kz":{"w":6.494,"h":1.563,"d":1.266,"p":[[10,1,1,0,0,1,0,0,645],[1,1,1,1201,0,2,0,0,722],[11,1,1,2535,0,3,0,0,1388],[24,0.707,0.707,2699,-1108,4,0,0,266],[1,0.707,0.707,2910,-1108,4,0,0,722],[19,0.707,0.707,3460,-1108,4,0,0,427],[25,0.707,0.707,2903,1150,4,0,0,944],[26,1,1,4423,0,5,0,0,573],[24,0.707,0.707,5022,413,5,0,0,266],[27,1,1,5450,0,6,0,0,726],[24,0.707,0.707,6233,413,6,0,0,266]],"b":{"1":[52,-22,645,705],"2":[1257,133,1923,367],"3":[2590,-450,3923,950],"4":[2726,-1115,3762,1462],"5":[4446,-194,5210,904],"6":[5485,0,6421,904],"all":[52,-1115,6421,1462]}},"cf":{"w":10.18,"h":0.884,"d":0.25,"p":[[10,1,1,0,0,1,0,0,645],[1,1,1,1201,0,2,0,0,722],[4,1,1,2535,0,3,0,0,333],[28,1,1,2924,0,4,0,0,504],[29,1,1,3928,0,3,0,0,694],[26,1,1,5206,0,5,0,0,573],[27,1,1,5772,0,6,0,0,726],[6,1,1,6522,0,3,0,0,294],[29,0.707,0.707,6944,413,3,0,0,694],[19,0.707,0.707,7494,413,3,0,0,427],[29,1,1,8398,0,7,0,0,694],[28,1,1,9676,0,8,0,0,504]],"b":{"1":[52,-22,645,705],"2":[1257,133,1923,367],"3":[2629,-250,7796,884],"4":[2950,0,3428,683],"5":[5229,-194,5779,705],"6":[5807,0,6498,716],"7":[8482,230,9092,270],"8":[9702,0,10180,683],"all":[52,-250,10180,884]}},"$0":{"w":2.195,"h":0.75,"d":0.25,"p":[[3,1,1,0,0,0,0,0,888],[4,1,1,888,0,0,0,0,333],[5,1,1,1277,0,0,0,0,506],[6,1,1,1806,0,0,0,0,294]],"b":{"0":[31,-250,2100,750],"all":[31,-250,2100,750]}},"$1":{"w":0.667,"h":0.598,"d":0.022,"p":[[7,1,1,0,0,0,0,0,611]],"b":{"0":[55,-22,611,598],"all":[55,-22,611,598]}},"$2":{"w":0.667,"h":0.598,"d":0.022,"p":[[9,1,1,0,0,0,0,0,611]],"b":{"0":[55,-22,611,598],"all":[55,-22,611,598]}},"$3":{"w":1.008,"h":0.694,"d":0.158,"p":[[23,1,1,0,0,0,0,0,503],[12,0.707,0.707,554,-150,0,0,0,551]],"b":{"0":[48,-158,944,694],"all":[48,-158,944,694]}},"$4":{"w":1.044,"h":0.904,"d":0,"p":[[27,1,1,0,0,0,0,0,726],[24,0.707,0.707,783,413,0,0,0,266]],"b":{"0":[35,0,971,904],"all":[35,0,971,904]}},"$5":{"w":0.566,"h":0.705,"d":0.194,"p":[[26,1,1,0,0,0,0,0,573]],"b":{"0":[23,-194,573,705],"all":[23,-194,573,705]}},"$6":{"w":0.504,"h":0.683,"d":0,"p":[[28,1,1,0,0,0,0,0,504]],"b":{"0":[26,0,504,683],"all":[26,0,504,683]}}},"symbols":[{"m":"$0","say":"N of a","mean":"the set of neighbors of node a","col":"#2456F5"},{"m":"$1","say":"and","mean":"what is in both sets","col":"#E0480E"},{"m":"$2","say":"or","mean":"what is in at least one of the sets","col":"#2456F5"},{"m":"$3","say":"k sub u","mean":"the degree of the shared neighbor u","col":"#D42A68"},{"m":"$4","say":"A to the l","mean":"the adjacency matrix multiplied by itself l times. It counts walks of length l","col":"#7A45E6"},{"m":"$5","say":"beta","mean":"a small number that makes longer walks count less","col":"#E0480E"},{"m":"$6","say":"I","mean":"the identity matrix: ones on the diagonal, zeros elsewhere","col":"#2A2140"}],"words":[{"word":"link prediction","mean":"guessing which pairs of nodes will be linked"},{"word":"shortest-path distance","mean":"the smallest number of steps between two nodes"},{"word":"local overlap","mean":"scores that count shared neighbors"},{"word":"common neighbors","mean":"how many neighbors two nodes share"},{"word":"Jaccard score","mean":"shared neighbors, divided by all neighbors of the two"},{"word":"Adamic–Adar score","mean":"shared neighbors count more when they have few links"},{"word":"global overlap","mean":"scores that use the whole graph, not only shared neighbors"},{"word":"walk","mean":"a trip along the edges. Nodes may repeat"},{"word":"powers of A","mean":"the matrix times itself counts longer walks"},{"word":"Katz index","mean":"all walks between two nodes, where long walks count less"},{"word":"discount β","mean":"a number below one that makes long walks count less"}]};
LESSON(
  (() => {
    return {
      id: "2.2",
      tex: {
        j: "\\t1{J}\\;\\t2{=}\\;\\t6{\\frac{\\t3{|N(a)\\cap N(b)|}}{\\t4{|N(a)\\cup N(b)|}}}",
        aa: "\\t1{S}\\;\\t2{=}\\;\\mathop{\\t3{\\sum}}\\limits_{\\t4{u\\ \\text{shared}}}\\;\\t7{\\frac{\\t5{1}}{\\t6{\\log k_u}}}",
        kz: "\\t1{S}\\;\\t2{=}\\;\\mathop{\\t3{\\sum}}\\limits_{\\t4{l=1}}^{\\t4{\\infty}}\\;\\t5{\\beta^l}\\,\\t6{A^l}",
        cf: "\\t1{S}\\;\\t2{=}\\;\\t3{(}\\t4{I}\\;\\t3{-}\\;\\t5{\\beta}\\t6{A}\\t3{)^{-1}}\\;\\t7{-}\\;\\t8{I}",
      },
      symbols: [
        { tex: "N(a)", col: "#2456F5", say: "N of a", mean: "the set of neighbors of node a" },
        { tex: "\\cap", col: "#E0480E", say: "and", mean: "what is in both sets" },
        { tex: "\\cup", col: "#2456F5", say: "or", mean: "what is in at least one of the sets" },
        { tex: "k_u", col: "#D42A68", say: "k sub u", mean: "the degree of the shared neighbor u" },
        {
          tex: "A^l",
          col: "#7A45E6",
          say: "A to the l",
          mean: "the adjacency matrix multiplied by itself l times. It counts walks of length l",
        },
        { tex: "\\beta", col: "#E0480E", say: "beta", mean: "a small number that makes longer walks count less" },
        { tex: "I", col: "#2A2140", say: "I", mean: "the identity matrix: ones on the diagonal, zeros elsewhere" },
      ],
      scenes: [
        {
          name: "Who connects next?",
          bg: "blue",
          open: { n: "2.2", t: "Predict|a *link*", sub: "Which two nodes will connect next?", size: 132 },
          dot: [990, 715, 0.85],
          chips: [["w1", "link prediction", "guessing which pairs of nodes will be linked"]],
          say: [
            "Your app says: people you may know. [a]How does it guess? [w1]It scores every pair of people who are not linked yet, [b]sorts the scores, and shows you the top ones.",
            "So we need numbers that describe a pair of nodes, not one node.",
          ],
          draw(S) {
            const { P } = S,
              F = {
                ana: [1120, 250, "ana", "face"],
                ben: [1400, 300, "ben", "face"],
                cal: [1230, 470, "cal", "face"],
                dia: [1440, 620, "dia", "face"],
              };
            S.net(F, "ana-ben ana-cal ben-cal cal-dia", { r: 72, w: 8 });
            [
              ["ana", "dia", "0.4", 0],
              ["ben", "dia", "0.9", 0.5],
            ].forEach(([a, b, t, d]) => {
              const p = S.link(S.sFace(F[a][0], F[a][1], 72), S.sFace(F[b][0], F[b][1], 72), {
                  q: S.q("a", 0.7, 1 + d),
                  dash: [4, 24],
                  w: 12,
                  col: t === "0.9" ? P.yellow : P.cream,
                  bend: a === "ana" ? -0.2 : -0.12,
                }),
                m = S.along(p, 0.5);
              S.pill(t, m[0], m[1], {
                size: 36,
                fill: t === "0.9" ? S.mix(P.ink, P.orange, S.q("b")) : P.ink,
                q: S.q("a", 0.4, 2 + d),
              });
            });
          },
        },
        {
          name: "How to test it",
          bg: "paper",
          t: [[1, "How do we *test* it?"]],
          dot: [800, 775, 0.55],
          say: [
            "How do we know a guess is good? There are two ways to test. [a]Hide some links at random, and see if the method finds them again.",
            "[b]Or use time. Look at the links up to today, predict the next ones, and later check which really appeared.",
            "Either way, the score is easy. Say ten new links appeared. Take the ten best guesses, and count how many are right.",
          ],
          draw(S) {
            const { P } = S,
              N = { a: [-170, -70, ""], b: [-160, 80, ""], c: [0, 0, ""], d: [160, -80, ""], e: [170, 70, ""] };
            S.side(
              [
                [
                  "a",
                  "hide some links",
                  "then try to find them again",
                  P.white,
                  () => {
                    const h = S.q("a", 0.6, 1.2),
                      b = S.q("a", 0.6, 4);
                    S.net(N, "a-b a-c c-d c-e", { r: 38, q: 1, eq: 1 });
                    S.link(S.sC(-160, 80, 38, 6), S.sC(0, 0, 38, 6), { alpha: 1 - h * 0.99 });
                    S.link(S.sC(160, -80, 38, 6), S.sC(170, 70, 38, 6), { alpha: 1 - h * 0.99 });
                    S.link(S.sC(-160, 80, 38, 6), S.sC(0, 0, 38, 6), {
                      alpha: h,
                      dash: [2, 18],
                      w: 9,
                      col: S.mix(P.mg, P.orange, b),
                    });
                    S.link(S.sC(160, -80, 38, 6), S.sC(170, 70, 38, 6), {
                      alpha: h,
                      dash: [2, 18],
                      w: 9,
                      col: S.mix(P.mg, P.orange, b),
                    });
                  },
                ],
                [
                  "b",
                  "use time",
                  "predict the links of tomorrow",
                  P.white,
                  () => {
                    S.net(N, "a-b a-c c-d", { r: 38, q: 1, eq: 1 });
                    ["b-c", "d-e", "c-e"].forEach((e, i) => {
                      const [x, y] = e.split("-");
                      S.link(S.sC(N[x][0], N[x][1], 38, 6), S.sC(N[y][0], N[y][1], 38, 6), {
                        q: S.q("b", 0.5, 2.5 + i * 0.5),
                        col: P.orange,
                        w: 10,
                      });
                    });
                    S.ico("clock", 0, -110, 36, { q: S.q("b", 0.5, 0.4) });
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 225, h: 480 },
            );
          },
        },
        {
          name: "Idea 1: distance",
          bg: "yellow",
          t: "Idea 1: *how far* apart?",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [["w1", "shortest-path distance", "the smallest number of steps between two nodes"]],
          say: [
            "First idea: distance. [w1]How many steps from one node to the other? [a]From A to B, the shortest way takes two steps. [b]From B to H, also two.",
            "But look closer. [c]A and B meet through one node only. B and H meet through two. [d]Distance says these pairs are equal. It cannot see how strongly they are tied.",
          ],
          draw(S) {
            const { P } = S,
              a = S.win("a", "b"),
              b = S.win("b", 2),
              c = S.win("c", null);
            S.net(
              { A: [230, 510], C: [440, 330], B: [620, 510], D: [760, 690], H: [960, 500], E: [1130, 330] },
              "A-C B-C B-D C-H D-H H-E",
              {
                r: 58,
                col: P.yellow,
                hl: {
                  "A-C": Math.max(a, c * 0.99),
                  "B-C": Math.max(a, b, c),
                  "C-H": Math.max(b, c),
                  "B-D": c,
                  "D-H": c,
                },
                hc: { "C-H": P.blue, "B-D": P.blue, "D-H": P.blue },
                pk: [
                  ["A-C", "a", 0.4],
                  ["C-B", "a", 1.5],
                  ["B-C", "b", 0.2],
                  ["C-H", "b", 1.2],
                ],
                ring: { C: [P.orange, c], D: [P.blue, c] },
              },
            );
            S.pill("A to B: 2 steps", 1270, 440, { size: 38, fill: P.orange, q: S.q("a", 0.5, 1.6) });
            S.pill("B to H: 2 steps", 1270, 530, { size: 38, fill: P.blue, q: S.q("b", 0.5, 1.4) });
          },
        },
        {
          name: "Idea 2: shared friends",
          bg: "paper",
          t: [
            [1, "Idea 2: *shared* friends"],
            ["j", "A fair share: *Jaccard*"],
          ],
          card: [840, 215, 670, 590, ["j", 2]],
          dot: [770, 320, 0.6],
          chips: [
            ["w1", "local overlap", "scores that count shared neighbors"],
            ["c", "common neighbors", "how many neighbors two nodes share"],
            ["w2", "Jaccard score", "shared neighbors, divided by all neighbors of the two"],
          ],
          say: [
            "Second idea: count the neighbors they share. [w1]This is called local overlap. [a]A knows C. [b]B knows C and D. [c]They share one neighbor, C.",
            "[j]But busy nodes share a lot just by being busy. So divide by all the neighbors that either of them has. [w2]This is the Jaccard score. [k]One shared, out of two in total. That is one half.",
          ],
          draw(S) {
            const { P } = S,
              s = S.win("c", null);
            S.net({ A: [240, 340], C: [480, 480], B: [700, 630], D: [330, 700] }, "A-C B-C B-D", {
              r: 62,
              y: -10,
              col: { A: P.yellow, B: P.yellow, C: P.sky, D: P.sky },
              hl: { "A-C": S.q("a"), "B-C": S.q("b"), "B-D": S.q("b") },
              hc: { "A-C": P.blue, "B-C": P.orange, "B-D": P.orange },
              ring: { C: [P.ml, s] },
              tag: { C: ["shared", S.q("c", 0.5, 0.5), P.ml, 150, -50, 38] },
            });
            if (S.on("j")) {
              S.lab("shared", 1175, 330, { size: 62, col: P.ml, q: S.q("j", 0.5, 3) });
              S.rule(980, 390, 1370, 390, { q: S.q("j", 0.5, 3.3), w: 9 });
              S.lab("all of them", 1175, 450, { size: 62, col: P.mb, q: S.q("j", 0.5, 3.6) });
              S.lab("1 ÷ 2 = 0.5", 1175, 620, { size: 84, q: S.q("k", 0.5, 0.4) });
            }
          },
        },
        {
          name: "Jaccard as a formula",
          bg: "blue",
          t: "Jaccard, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          say: [
            "In symbols, it looks like this. [a]{*N(a)*|N of a} is the set of neighbors of a. [b]The cap means: in both sets. So the top counts the shared ones. [c]The cup means: in one set or the other. So the bottom counts them all.",
          ],
          draw(S) {
            const { P } = S;
            S.read("j", {
              x: 745,
              y: 450,
              z: 130,
              cols: { 1: P.ink, 3: P.ml, 4: P.mb },
              st: [
                ["a", [3, 4], "neighbors of a, and of b", P.ink],
                ["b", [3], "in both", P.ml],
                ["c", [4], "in at least one", P.blue],
              ],
            });
          },
        },
        {
          name: "A rare friend counts more",
          bg: "pink",
          t: "A *rare* friend counts more",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [["w1", "Adamic–Adar score", "shared neighbors count more when they have few links"]],
          say: [
            "Now a smarter version. Suppose you and I both follow a singer with millions of fans. That says little about us. [a]But if we share a friend who only knows three people, that says a lot.",
            "[b]So give each shared neighbor a weight: one divided by the logarithm of its degree. [w1]This is the Adamic Adar score.",
            "[c]A friend with three links counts zero point nine one. [d]A star with a thousand links counts only zero point one four.",
          ],
          draw(S) {
            const { P } = S;
            const L = (cx, k, q) => {
              const n = k ? 16 : 3,
                c = [cx, 400],
                pts = Array.from({ length: n }, (_, i) => {
                  const a = k ? (i / n) * 2 * S.PI : [2.6, 0.55, -1.57][i];
                  return [c[0] + Math.cos(a) * (k ? 165 : 150), c[1] + Math.sin(a) * (k ? 135 : 115)];
                });
              pts.forEach((p, i) =>
                S.link(S.sC(...c, 64, 6), S.sC(...p, k ? 20 : 32, 5), { q: S.cl(q * 2 - i * 0.03), w: 5 }),
              );
              pts.forEach((p, i) => S.circ(...p, (k ? 20 : 32) * S.back(S.cl(q * 2 - i * 0.03)), P.sky, P.ink, 5));
              S.circ(...c, 64 * S.back(q), k ? P.yellow : P.orange, P.ink, 6);
              if (k) S.ico("music", ...c, 34, { q });
            };
            L(1010, 1, S.q(1, 0.7, 0.5));
            L(420, 0, S.q("a", 0.7, 0.2));
            S.lab("1 ÷ log 3 = 0.91", 420, 640, { size: 54, col: P.mo, q: S.q("c", 0.5, 0.5) });
            S.lab("1 ÷ log 1000 = 0.14", 990, 640, { size: 54, q: S.q("d", 0.5, 0.5) });
            S.pill("counts a lot", 420, 730, { size: 38, fill: P.orange, q: S.q("c", 0.5, 1.8) });
            S.pill("counts little", 990, 730, { size: 38, fill: P.ink, q: S.q("d", 0.5, 2.2) });
          },
        },
        {
          name: "When nobody is shared",
          bg: "yellow",
          t: "What if *nothing* is shared?",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          bub: { 2: ["So the score is zero?", 1130, 650, 420, [1, 0.2]] },
          chips: [["w1", "global overlap", "scores that use the whole graph, not only shared neighbors"]],
          say: [
            "All these scores have a blind spot. [a]A and E do not share a single neighbor.",
            "Dot: So their score is zero?",
            "Yes, always zero. But they may still connect one day. [b]There is a longer way between them. So let us use the whole graph. [w1]That is called global overlap.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.6);
            S.net({ A: [220, 400], B: [430, 600], C: [640, 390], D: [850, 590], E: [1070, 390] }, "A-B B-C C-D D-E", {
              r: 60,
              col: (k) => ("AE".includes(k) ? P.orange : P.sky),
              hl: b,
              hc: P.blue,
              pk: [
                ["A-B", "b", 0.4],
                ["B-C", "b", 1.2],
                ["C-D", "b", 2],
                ["D-E", "b", 2.8],
              ],
              tag: { A: ["shared: 0", S.q("a", 0.5, 1), P.ink, 60, -105, 38] },
            });
            S.pill("a longer way", 650, 740, { size: 44, fill: P.blue, q: S.q("b", 0.5, 0.8) });
          },
        },
        {
          name: "Idea 3: count every walk",
          bg: "lilac",
          t: "Idea 3: count *every walk*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "walk", "a trip along the edges. Nodes may repeat"],
            ["n", "powers of A", "the matrix times itself counts longer walks"],
          ],
          say: [
            "Third idea: count every walk between the two nodes. [w1]A walk is a trip along the edges. [a]From A to D, there is no walk of length one. [b]There is one walk of length two, through B. [c]And one of length three, through C, and then B.",
            "Here is a beautiful fact. [m]The adjacency matrix {*A*|A} tells you the walks of length one. [n]Multiply it by itself, and it tells you the walks of length two. [o]Multiply again, for length three. The row is where you start, and the column is where you end.",
          ],
          draw(S) {
            const { P } = S,
              b = S.win("b", "c"),
              c = S.win("c", 2),
              M = [
                [
                  [0, 1, 1, 0],
                  [1, 0, 1, 1],
                  [1, 1, 0, 0],
                  [0, 1, 0, 0],
                ],
                [
                  [2, 1, 1, 1],
                  [1, 3, 1, 0],
                  [1, 1, 2, 1],
                  [1, 0, 1, 1],
                ],
                [
                  [2, 4, 3, 1],
                  [4, 2, 4, 3],
                  [3, 4, 2, 1],
                  [1, 3, 1, 0],
                ],
              ];
            S.net({ A: [220, 350], B: [430, 520], C: [210, 680], D: [640, 520] }, "A-B A-C B-C B-D", {
              r: 56,
              col: P.yellow,
              ring: { A: [P.orange, 1], D: [P.orange, 1] },
              hl: { "A-B": b, "B-D": Math.max(b, c), "A-C": c, "B-C": c },
              pk: [
                ["A-B", "b", 0.4],
                ["B-D", "b", 1.4],
                ["A-C", "c", 0.4],
                ["C-B", "c", 1.4],
                ["B-D", "c", 2.4],
              ],
            });
            const w = S.win("a", 2);
            if (w > 0)
              S.fade(w, () =>
                S.list(
                  [
                    ["a", "length 1: none", P.ink, 1],
                    ["b", "length 2: one walk", P.blue, 1],
                    ["c", "length 3: one walk", P.orange, 1],
                  ],
                  1080,
                  370,
                  { size: 44 },
                ),
              );
            if (S.on(2)) {
              const k = S.on("o") ? 2 : S.on("n") ? 1 : 0;
              ["m", "n", "o"].forEach((q, i) =>
                S.show(
                  q,
                  ["n", "o", null][i],
                  () =>
                    S.mat(M[i], 1080, 490, 96, 86, {
                      at: q,
                      d: 0.1,
                      rl: ["A", "B", "C", "D"],
                      cl: ["A", "B", "C", "D"],
                      ls: 36,
                      hot: (r, s) => (r === 0 && s === 3 ? S.win([q, 0.8], null) : 0),
                    }),
                  0.3,
                  0.3,
                ),
              );
              S.flip(
                [
                  [2, "A"],
                  ["n", "A × A"],
                  ["o", "A × A × A"],
                ],
                (t) => S.lab(t, 1080, 755, { size: 52, col: P.ml }),
              );
            }
          },
        },
        {
          name: "The Katz index",
          bg: "blue",
          t: [
            [1, "The *Katz* index"],
            ["f", "One step for the *whole* sum"],
          ],
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          chips: [
            ["w1", "Katz index", "all walks between two nodes, where long walks count less"],
            ["w2", "discount β", "a number below one that makes long walks count less"],
          ],
          say: [
            "[w1]The Katz index adds up all those walks. [a]Take the walks of every length, from one, to two, to three, and on forever. [b]But a long walk is a weak tie. [w2]So multiply by beta, a small number, once for every step.",
            "[c]With beta one tenth, the walk of length two counts one hundredth. The walk of length three counts one thousandth. Add the longer ones too, and A and D score about zero point zero one one five.",
            "[f]The sum never ends, but there is a shortcut. One matrix inverse gives the exact answer, for all pairs at once.",
          ],
          draw(S) {
            const { P } = S;
            S.show(1, "f", () => {
              const u = S.q("c", 0.7);
              S.read("kz", {
                x: 720,
                y: S.lerp(450, 385, u),
                z: S.lerp(180, 120, u),
                ly: S.lerp(735, 560, u),
                cols: { 3: P.ml, 4: P.ml, 5: P.mo, 6: P.ml },
                st: [
                  ["a", [3, 4, 6], "walks of every length", P.ml],
                  ["b", [5], "long walks count less", P.orange],
                  ["c", null],
                ],
              });
              S.lab("0.01 + 0.001 + … ≈ 0.0115", 720, 650, { size: 70, q: S.q("c", 0.5, 3) });
            });
            if (S.on("f"))
              S.read("cf", {
                cue: "f",
                d: 0.4,
                x: 720,
                y: 470,
                z: 150,
                cols: { 4: P.ink, 5: P.mo, 6: P.ml },
                ly: 680,
                st: [[["f", 3], null, "one matrix inverse", P.ink]],
              });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Distance is simple, but blind to how strong the tie is",
            "Shared neighbors see strength, but give zero when nothing is shared",
            "Katz counts every walk, so it always has something to say",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Distance is simple, but it cannot see how strong a tie is. [b]Shared neighbors measure strength, but they give zero when nothing is shared. [c]Katz counts every walk in the graph, so it has something to say about any pair that can reach each other.",
          ],
        },
      ],
    };
  })(),
);
