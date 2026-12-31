(window.BUILD=window.BUILD||{})["11.3"]={"say":["A single point cannot hold a group of answers. But a box can. Everything inside the box is an answer. And when two boxes overlap, the overlap is a box again. This idea is called Query2box.","A box needs only two things. A center, which says where it is, and an offset, which says how far it reaches to each side.","For example: center four, three, and offset two, one. Then the box goes from two to six, and from two to four. Every single thing, such as a drug, is a box too: a box of size zero.","Now the question becomes a journey of boxes. Start with the drug. It is a point, a box of size zero. Each relation has a center and an offset too. We add both. So the box moves, and grows. Inside are now all the side effects.","Add the next relation, and it moves and grows again. The center plus the center, the offset plus the offset. Now the proteins are inside.","And how do we do the word and? With the overlap. We have two boxes, one from each journey. The new center is an average of the old ones. A small network decides how much each one counts.","And the new box has to be smaller than both. So we take the smaller offset on each side, and shrink it a little more. Offsets two, three, and three, one give at most two, one.","In symbols, there are two short lines. The new center is a sum over all the boxes: each old center, times its weight. A small network gives every box a score, and softmax turns the scores into weights that add up to one. So the center always stays between the old ones.","For the new offset, take the smallest of the old offsets, on each side. Then multiply by a number between zero and one, that comes out of a sigmoid. So the new box can only get smaller, never bigger.","At the end, we need a score for every thing. The distance has two parts. The outside part is the way to the edge of the box. The inside part is the way from there to the middle. It counts less, because inside is already good. Here alpha is zero point two.","Take the box from before. The point five, three is inside. It is one away from the middle, so its distance is only zero point two. The point eight, three is outside: two to the edge, and two more to the middle, counted at one fifth. That makes two point four.","What about the word or? Which drug treats breast cancer, or lung cancer? Two boxes, far apart. One box around both would also catch many wrong things in between.","So keep them separate. Do every other step first, and leave the or for the very end. Then a thing is measured against each box, and the smallest distance counts.","Could a smarter map give every or its own box? Only with far too many directions. For a knowledge graph with about fifteen thousand things, it would take about thirteen thousand directions. So keeping the or for the end is the better way.","Where do all the centers and offsets come from? They are learned. Take a question, and one right answer. Its score should be high, so pull it into the box. Take a wrong answer of the same type. Its score should be low, so push it out.","The training questions come from the graph itself. Pick an answer, and walk backward to build a question that fits.","Three things to remember. A question is a box, and everything inside it is an answer. A relation moves and grows the box, and the word and is an overlap. The word or waits until the very end."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.2461],["b",0,0.534],["w1",0,0.8272]],"g1":0},{"g0":1,"cues":[["a",1,0.2397],["b",1,0.5207],["c",2,0],["d",2,0.6167]],"g1":2},{"g0":3,"cues":[["a",3,0.2],["b",3,0.4489],["c",4,0]],"g1":4},{"g0":5,"cues":[["a",5,0.2634],["b",5,0.4892],["c",6,0]],"g1":6},{"g0":7,"cues":[["a",7,0.145],["b",7,0.3086],["c",8,0],["d",8,0.3618]],"g1":8},{"g0":9,"cues":[["a",9,0.1765],["w1",9,0.2863],["b",9,0.4902],["c",10,0],["d",10,0.5058]],"g1":10},{"g0":11,"cues":[["w1",11,0],["a",11,0.4534],["b",12,0],["w2",12,0.1429],["c",12,0.528],["d",13,0]],"g1":13},{"g0":14,"cues":[["a",14,0.2821],["b",14,0.6667],["c",15,0],["w1",15,0.4435]],"g1":15},{"g0":16,"cues":[["a",16,0.1361],["b",16,0.4503],["c",16,0.8063]],"g1":16}],"glyphs":["M34 159Q34 268 120 355T306 442Q362 442 394 418T427 355Q427 326 408 306T360 285Q341 285 330 295T319 325T330 359T352 380T366 386H367Q367 388 361 392T340 400T306 404Q276 404 249 390Q228 381 206 359Q162 315 142 235T121 119Q121 73 147 50Q169 26 205 26H209Q321 26 394 111Q403 121 406 121Q410 121 419 112T429 98T420 83T391 55T346 25T282 0T202 -11Q127 -11 81 37T34 159Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z","M184 600Q184 624 203 642T247 661Q265 661 277 649T290 619Q290 596 270 577T226 557Q211 557 198 567T184 600ZM21 287Q21 295 30 318T54 369T98 420T158 442Q197 442 223 419T250 357Q250 340 236 301T196 196T154 83Q149 61 149 51Q149 26 166 26Q175 26 185 29T208 43T235 78T260 137Q263 149 265 151T282 153Q302 153 302 143Q302 135 293 112T268 61T223 11T161 -11Q129 -11 102 10T74 74Q74 91 79 106T122 220Q160 321 166 341T173 380Q173 404 156 404H154Q124 404 99 371T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Z","M580 385Q580 406 599 424T641 443Q659 443 674 425T690 368Q690 339 671 253Q656 197 644 161T609 80T554 12T482 -11Q438 -11 404 5T355 48Q354 47 352 44Q311 -11 252 -11Q226 -11 202 -5T155 14T118 53T104 116Q104 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Q21 293 29 315T52 366T96 418T161 441Q204 441 227 416T250 358Q250 340 217 250T184 111Q184 65 205 46T258 26Q301 26 334 87L339 96V119Q339 122 339 128T340 136T341 143T342 152T345 165T348 182T354 206T362 238T373 281Q402 395 406 404Q419 431 449 431Q468 431 475 421T483 402Q483 389 454 274T422 142Q420 131 420 107V100Q420 85 423 71T442 42T487 26Q558 26 600 148Q609 171 620 213T632 273Q632 306 619 325T593 357T580 385Z","M201 -11Q126 -11 80 38T34 156Q34 221 64 279T146 380Q222 441 301 441Q333 441 341 440Q354 437 367 433T402 417T438 387T464 338T476 268Q476 161 390 75T201 -11ZM121 120Q121 70 147 48T206 26Q250 26 289 58T351 142Q360 163 374 216T388 308Q388 352 370 375Q346 405 306 405Q243 405 195 347Q158 303 140 230T121 120Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q351 442 364 440T387 434T406 426T421 417T432 406T441 395T448 384T452 374T455 366L457 361L460 365Q463 369 466 373T475 384T488 397T503 410T523 422T546 432T572 439T603 442Q729 442 740 329Q741 322 741 190V104Q741 66 743 59T754 49Q775 46 803 46H819V0H811L788 1Q764 2 737 2T699 3Q596 3 587 0H579V46H595Q656 46 656 62Q657 64 657 200Q656 335 655 343Q649 371 635 385T611 402T585 404Q540 404 506 370Q479 343 472 315T464 232V168V108Q464 78 465 68T468 55T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M69 609Q69 637 87 653T131 669Q154 667 171 652T188 609Q188 579 171 564T129 549Q104 549 87 564T69 609ZM247 0Q232 3 143 3Q132 3 106 3T56 1L34 0H26V46H42Q70 46 91 49Q100 53 102 60T104 102V205V293Q104 345 102 359T88 378Q74 385 41 385H30V408Q30 431 32 431L42 432Q52 433 70 434T106 436Q123 437 142 438T171 441T182 442H185V62Q190 52 197 50T232 46H255V0H247Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z","M78 60Q78 84 95 102T138 120Q162 120 180 104T199 61Q199 36 182 18T139 0T96 17T78 60ZM525 60Q525 84 542 102T585 120Q609 120 627 104T646 61Q646 36 629 18T586 0T543 17T525 60ZM972 60Q972 84 989 102T1032 120Q1056 120 1074 104T1093 61Q1093 36 1076 18T1033 0T990 17T972 60Z","M21 287Q22 293 24 303T36 341T56 388T89 425T135 442Q171 442 195 424T225 390T231 369Q231 367 232 367L243 378Q304 442 382 442Q436 442 469 415T503 336T465 179T427 52Q427 26 444 26Q450 26 453 27Q482 32 505 65T540 145Q542 153 560 153Q580 153 580 145Q580 144 576 130Q568 101 554 73T508 17T439 -10Q392 -10 371 17T350 73Q350 92 386 193T423 345Q423 404 379 404H374Q288 404 229 303L222 291L189 157Q156 26 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 112 180T152 343Q153 348 153 366Q153 405 129 405Q91 405 66 305Q60 285 60 284Q58 278 41 278H27Q21 284 21 287Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M184 -11Q116 -11 74 34T31 147Q31 247 104 333T274 430Q275 431 414 431H552Q553 430 555 429T559 427T562 425T565 422T567 420T569 416T570 412T571 407T572 401Q572 357 507 357Q500 357 490 357T476 358H416L421 348Q439 310 439 263Q439 153 359 71T184 -11ZM361 278Q361 358 276 358Q152 358 115 184Q114 180 114 178Q106 141 106 117Q106 67 131 47T188 26Q242 26 287 73Q316 103 334 153T356 233T361 278Z","M78 250Q78 274 95 292T138 310Q162 310 180 294T199 251Q199 226 182 208T139 190T96 207T78 250ZM525 250Q525 274 542 292T585 310Q609 310 627 294T646 251Q646 226 629 208T586 190T543 207T525 250ZM972 250Q972 274 989 292T1032 310Q1056 310 1074 294T1093 251Q1093 226 1076 208T1033 190T990 207T972 250Z","M366 683Q367 683 438 688T511 694Q523 694 523 686Q523 679 450 384T375 83T374 68Q374 26 402 26Q411 27 422 35Q443 55 463 131Q469 151 473 152Q475 153 483 153H487H491Q506 153 506 145Q506 140 503 129Q490 79 473 48T445 8T417 -8Q409 -10 393 -10Q359 -10 336 5T306 36L300 51Q299 52 296 50Q294 48 292 46Q233 -10 172 -10Q117 -10 75 30T33 157Q33 205 53 255T101 341Q148 398 195 420T280 442Q336 442 364 400Q369 394 369 396Q370 400 396 505T424 616Q424 629 417 632T378 637H357Q351 643 351 645T353 664Q358 683 366 683ZM352 326Q329 405 277 405Q242 405 210 374T160 293Q131 214 119 129Q119 126 119 118T118 106Q118 61 136 44T179 26Q233 26 290 98L298 109L352 326Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M383 58Q327 -10 256 -10H249Q124 -10 105 89Q104 96 103 226Q102 335 102 348T96 369Q86 385 36 385H25V408Q25 431 27 431L38 432Q48 433 67 434T105 436Q122 437 142 438T172 441T184 442H187V261Q188 77 190 64Q193 49 204 40Q224 26 264 26Q290 26 311 35T343 58T363 90T375 120T379 144Q379 145 379 161T380 201T380 248V315Q380 361 370 372T320 385H302V431Q304 431 378 436T457 442H464V264Q464 84 465 81Q468 61 479 55T524 46H542V0Q540 0 467 -5T390 -11H383V58Z","M27 422Q80 426 109 478T141 600V615H181V431H316V385H181V241Q182 116 182 100T189 68Q203 29 238 29Q282 29 292 100Q293 108 293 146V181H333V146V134Q333 57 291 17Q264 -10 221 -10Q187 -10 162 2T124 33T105 68T98 100Q97 107 97 248V385H18V422H27Z","M56 237T56 250T70 270H369V420L370 570Q380 583 389 583Q402 583 409 568V270H707Q722 262 722 250T707 230H409V-68Q401 -82 391 -82H389H387Q375 -82 369 -68V230H70Q56 237 56 250Z","M34 156Q34 270 120 356T309 442Q379 442 421 402T478 304Q484 275 485 237V208Q534 282 560 374Q564 388 566 390T582 393Q603 393 603 385Q603 376 594 346T558 261T497 161L486 147L487 123Q489 67 495 47T514 26Q528 28 540 37T557 60Q559 67 562 68T577 70Q597 70 597 62Q597 56 591 43Q579 19 556 5T512 -10H505Q438 -10 414 62L411 69L400 61Q390 53 370 41T325 18T267 -2T203 -11Q124 -11 79 39T34 156ZM208 26Q257 26 306 47T379 90L403 112Q401 255 396 290Q382 405 304 405Q235 405 183 332Q156 292 139 224T121 120Q121 71 146 49T208 26Z","M78 250Q78 274 95 292T138 310Q162 310 180 294T199 251Q199 226 182 208T139 190T96 207T78 250Z","M42 46H56Q95 46 103 60V68Q103 77 103 91T103 124T104 167T104 217T104 272T104 329Q104 366 104 407T104 482T104 542T103 586T103 603Q100 622 89 628T44 637H26V660Q26 683 28 683L38 684Q48 685 67 686T104 688Q121 689 141 690T171 693T182 694H185V379Q185 62 186 60Q190 52 198 49Q219 46 247 46H263V0H255L232 1Q209 2 183 2T145 3T107 3T57 1L34 0H26V46H42Z","M295 316Q295 356 268 385T190 414Q154 414 128 401Q98 382 98 349Q97 344 98 336T114 312T157 287Q175 282 201 278T245 269T277 256Q294 248 310 236T342 195T359 133Q359 71 321 31T198 -10H190Q138 -10 94 26L86 19L77 10Q71 4 65 -1L54 -11H46H42Q39 -11 33 -5V74V132Q33 153 35 157T45 162H54Q66 162 70 158T75 146T82 119T101 77Q136 26 198 26Q295 26 295 104Q295 133 277 151Q257 175 194 187T111 210Q75 227 54 256T33 318Q33 357 50 384T93 424T143 442T187 447H198Q238 447 268 432L283 424L292 431Q302 440 314 448H322H326Q329 448 335 442V310L329 304H301Q295 310 295 316Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M329 409Q373 453 429 453Q459 453 472 434T485 396Q485 382 476 371T449 360Q416 360 412 390Q410 404 415 411Q415 412 416 414V415Q388 412 363 393Q355 388 355 386Q355 385 359 381T368 369T379 351T388 325T392 292Q392 230 343 187T222 143Q172 143 123 171Q112 153 112 133Q112 98 138 81Q147 75 155 75T227 73Q311 72 335 67Q396 58 431 26Q470 -13 470 -72Q470 -139 392 -175Q332 -206 250 -206Q167 -206 107 -175Q29 -140 29 -75Q29 -39 50 -15T92 18L103 24Q67 55 67 108Q67 155 96 193Q52 237 52 292Q52 355 102 398T223 442Q274 442 318 416L329 409ZM299 343Q294 371 273 387T221 404Q192 404 171 388T145 343Q142 326 142 292Q142 248 149 227T179 192Q196 182 222 182Q244 182 260 189T283 207T294 227T299 242Q302 258 302 292T299 343ZM403 -75Q403 -50 389 -34T348 -11T299 -2T245 0H218Q151 0 138 -6Q118 -15 107 -34T95 -74Q95 -84 101 -97T122 -127T170 -155T250 -167Q319 -167 361 -139T403 -75Z","M370 305T349 305T313 320T297 358Q297 381 312 396Q317 401 317 402T307 404Q281 408 258 408Q209 408 178 376Q131 329 131 219Q131 137 162 90Q203 29 272 29Q313 29 338 55T374 117Q376 125 379 127T395 129H409Q415 123 415 120Q415 116 411 104T395 71T366 33T318 2T249 -11Q163 -11 99 53T34 214Q34 318 99 383T250 448T370 421T404 357Q404 334 387 320Z","M36 46H50Q89 46 97 60V68Q97 77 97 91T98 122T98 161T98 203Q98 234 98 269T98 328L97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 60 434T96 436Q112 437 131 438T160 441T171 442H174V373Q213 441 271 441H277Q322 441 343 419T364 373Q364 352 351 337T313 322Q288 322 276 338T263 372Q263 381 265 388T270 400T273 405Q271 407 250 401Q234 393 226 386Q179 341 179 207V154Q179 141 179 127T179 101T180 81T180 66V61Q181 59 183 57T188 54T193 51T200 49T207 48T216 47T225 47T235 46T245 46H276V0H267Q249 3 140 3Q37 3 28 0H20V46H36Z","M28 218Q28 273 48 318T98 391T163 433T229 448Q282 448 320 430T378 380T406 316T415 245Q415 238 408 231H126V216Q126 68 226 36Q246 30 270 30Q312 30 342 62Q359 79 369 104L379 128Q382 131 395 131H398Q415 131 415 121Q415 117 412 108Q393 53 349 21T250 -11Q155 -11 92 58T28 218ZM333 275Q322 403 238 411H236Q228 411 220 410T195 402T166 381T143 340T127 274V267H333V275Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 124T102 167T103 217T103 272T103 329Q103 366 103 407T103 482T102 542T102 586T102 603Q99 622 88 628T43 637H25V660Q25 683 27 683L37 684Q47 685 66 686T103 688Q120 689 140 690T170 693T181 694H184V367Q244 442 328 442Q451 442 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M90 368Q84 378 76 380T40 385H18V431H24L43 430Q62 430 84 429T116 428Q206 428 221 431H229V385H215Q177 383 177 368Q177 367 221 239L265 113L339 328L333 345Q323 374 316 379Q308 384 278 385H258V431H264Q270 428 348 428Q439 428 454 431H461V385H452Q404 385 404 369Q404 366 418 324T449 234T481 143L496 100L537 219Q579 341 579 347Q579 363 564 373T530 385H522V431H529Q541 428 624 428Q692 428 698 431H703V385H697Q696 385 691 385T682 384Q635 377 619 334L559 161Q546 124 528 71Q508 12 503 1T487 -11H479Q460 -11 456 -4Q455 -3 407 133L361 267Q359 263 266 -4Q261 -11 243 -11H238Q225 -11 220 -3L90 368Z"],"math":{"c":{"w":5.903,"h":0.95,"d":1.192,"p":[[0,1,1,0,0,1,0,0,429],[1,1,1,989,0,0,0,0,722],[2,1,1,2323,0,2,0,0,1388],[3,0.707,0.707,2923,-1084,2,0,0,302],[4,1,1,3933,0,3,0,0,690],[3,0.707,0.707,4682,-150,3,0,0,302],[0,1,1,5143,0,4,0,0,429],[3,0.707,0.707,5609,-150,4,0,0,302]],"b":{"0":[1045,133,1711,367],"1":[34,-11,429,442],"2":[2378,-1092,3711,950],"3":[3954,-158,4896,443],"4":[5177,-158,5823,442],"all":[34,-1092,5823,950]}},"o":{"w":12.094,"h":0.75,"d":0.25,"p":[[5,1,1,0,0,1,0,0,476],[1,1,1,1041,0,0,0,0,722],[6,1,1,2375,0,5,0,0,819],[7,1,1,3208,0,5,0,0,255],[8,1,1,3486,0,5,0,0,542],[9,1,1,4042,0,5,0,0,333],[5,1,1,4431,0,5,0,0,476],[10,0.707,0.707,4949,-150,5,0,0,427],[11,1,1,5352,0,5,0,0,210],[12,1,1,5964,0,5,0,0,1093],[11,1,1,7303,0,5,0,0,210],[5,1,1,7914,0,5,0,0,476],[13,0.707,0.707,8432,-150,5,0,0,580],[14,1,1,8906,0,5,0,0,294],[15,1,1,9573,0,6,0,0,572],[9,1,1,10144,0,6,0,0,333],[16,1,1,10533,0,6,0,0,1093],[14,1,1,11705,0,6,0,0,294]],"b":{"0":[1097,133,1763,367],"1":[34,-11,476,441],"5":[2400,-250,9200,750],"6":[9604,-250,11999,750],"all":[34,-250,11999,750]}},"d":{"w":8.368,"h":0.694,"d":0.158,"p":[[17,1,1,0,0,1,0,0,523],[1,1,1,1076,0,2,0,0,722],[17,1,1,2410,0,3,0,0,523],[18,0.707,0.707,2963,-150,3,0,0,471],[19,0.707,0.707,3316,-150,3,0,0,542],[20,0.707,0.707,3709,-150,3,0,0,333],[21,1,1,4535,0,2,0,0,722],[22,1,1,5813,0,4,0,0,603],[23,1,1,6675,0,0,0,0,199],[17,1,1,7175,0,5,0,0,523],[7,0.707,0.707,7728,-150,5,0,0,255],[8,0.707,0.707,7925,-150,5,0,0,542]],"b":{"0":[6753,190,6874,310],"1":[33,-10,523,694],"2":[1132,-82,5257,583],"3":[2443,-158,3945,694],"4":[5847,-11,6416,442],"5":[7208,-150,8308,694],"all":[33,-158,8308,694]}},"l":{"w":21.163,"h":0.75,"d":0.296,"p":[[24,1,1,0,0,1,0,0,263],[18,1,1,278,0,1,0,0,471],[25,1,1,778,0,1,0,0,359],[25,1,1,1172,0,1,0,0,359],[1,1,1,1844,0,2,0,0,722],[26,1,1,2900,0,3,0,0,694],[24,1,1,3844,0,3,0,0,263],[18,1,1,4122,0,3,0,0,471],[27,1,1,4622,0,3,0,0,485],[15,1,1,5289,0,3,0,0,572],[9,1,1,5860,0,3,0,0,333],[25,1,1,6249,0,3,0,0,359],[28,1,1,6643,0,3,0,0,415],[18,1,1,7087,0,3,0,0,471],[29,1,1,7587,0,3,0,0,364],[30,1,1,7979,0,3,0,0,415],[29,0.707,0.707,8456,-150,3,0,0,364],[7,0.707,0.707,8733,-150,3,0,0,255],[27,0.707,0.707,8930,-150,3,0,0,485],[31,0.707,0.707,9283,-150,3,0,0,542],[20,0.707,0.707,9676,-150,3,0,0,333],[14,1,1,10002,0,3,0,0,294],[26,1,1,10891,0,4,0,0,694],[24,1,1,11891,0,4,0,0,263],[18,1,1,12169,0,4,0,0,471],[27,1,1,12669,0,4,0,0,485],[9,1,1,13169,0,4,0,0,333],[10,1,1,13558,0,4,0,0,427],[26,1,1,14280,0,4,0,0,694],[15,1,1,15280,0,4,0,0,572],[9,1,1,15851,0,4,0,0,333],[25,1,1,16240,0,4,0,0,359],[28,1,1,16634,0,4,0,0,415],[18,1,1,17078,0,4,0,0,471],[29,1,1,17578,0,4,0,0,364],[30,1,1,17970,0,4,0,0,415],[32,0.707,0.707,18447,-150,4,0,0,703],[29,0.707,0.707,18958,-150,4,0,0,364],[18,0.707,0.707,19235,-150,4,0,0,471],[8,0.707,0.707,19588,-150,4,0,0,542],[27,0.707,0.707,19981,-150,4,0,0,485],[14,1,1,20385,0,4,0,0,294],[14,1,1,20774,0,4,0,0,294]],"b":{"1":[26,-11,1531,694],"2":[1900,133,2566,367],"3":[2984,-296,10296,750],"4":[10975,-296,21068,750],"all":[26,-296,21068,750]}},"$0":{"w":1.625,"h":0.694,"d":0.158,"p":[[17,1,1,0,0,0,0,0,523],[18,0.707,0.707,553,-150,0,0,0,471],[19,0.707,0.707,907,-150,0,0,0,542],[20,0.707,0.707,1300,-150,0,0,0,333]],"b":{"0":[33,-158,1535,694],"all":[33,-158,1535,694]}},"$1":{"w":1.193,"h":0.694,"d":0.15,"p":[[17,1,1,0,0,0,0,0,523],[7,0.707,0.707,553,-150,0,0,0,255],[8,0.707,0.707,750,-150,0,0,0,542]],"b":{"0":[33,-150,1133,694],"all":[33,-150,1133,694]}},"$2":{"w":0.64,"h":0.442,"d":0.011,"p":[[22,1,1,0,0,0,0,0,603]],"b":{"0":[34,-11,603,442],"all":[34,-11,603,442]}},"$3":{"w":0.571,"h":0.431,"d":0.011,"p":[[15,1,1,0,0,0,0,0,572]],"b":{"0":[31,-11,572,431],"all":[31,-11,572,431]}},"$4":{"w":0.433,"h":0.442,"d":0.011,"p":[[0,1,1,0,0,0,0,0,429]],"b":{"0":[34,-11,429,442],"all":[34,-11,429,442]}},"$5":{"w":0.485,"h":0.441,"d":0.011,"p":[[5,1,1,0,0,0,0,0,476]],"b":{"0":[34,-11,476,441],"all":[34,-11,476,441]}},"$6":{"w":1.043,"h":0.443,"d":0.158,"p":[[4,1,1,0,0,0,0,0,690],[3,0.707,0.707,749,-150,0,0,0,302]],"b":{"0":[21,-158,963,443],"all":[21,-158,963,443]}}},"symbols":[{"m":"$0","say":"d out","mean":"the way from the point to the edge of the box. Zero if it is inside","col":"#D42A68"},{"m":"$1","say":"d in","mean":"the way from there to the middle of the box","col":"#2456F5"},{"m":"$2","say":"alpha","mean":"a number between 0 and 1, so that the inside counts less","col":"#AD6500"},{"m":"$3","say":"sigma","mean":"here: the sigmoid, which turns any score into a number between 0 and 1","col":"#7A45E6"},{"m":"$4","say":"c","mean":"the center of a box","col":"#E0480E"},{"m":"$5","say":"o","mean":"the offset of a box: how far it reaches to each side","col":"#2456F5"},{"m":"$6","say":"w sub i","mean":"how much box i counts. All of them add up to one","col":"#7A45E6"}],"words":[{"word":"Query2box","mean":"a method that turns a question into a box"},{"word":"center","mean":"where the middle of the box is"},{"word":"offset","mean":"how far the box reaches to each side"},{"word":"projection operator","mean":"one step of the question: the relation moves the box and makes it bigger"},{"word":"intersection operator","mean":"the word and: several boxes become their overlap"},{"word":"attention weights","mean":"shares that add up to one, made by a softmax"},{"word":"outside distance","mean":"the way from a thing to the edge of the box"},{"word":"inside distance","mean":"the way from the edge to the middle. It counts less"},{"word":"union","mean":"the things that are in at least one of the groups"},{"word":"disjunctive normal form (DNF)","mean":"a question rewritten so that the word or comes last"},{"word":"query template","mean":"the shape of a question, which we fill with real things"}]};
LESSON(
  (() => {
    const box = (S, x, y, w, h, col, q = 1, o = {}) => {
      if (q <= 0) return;
      S.at(
        x,
        y,
        () => {
          S.rr(-w / 2, -h / 2, w, h, 20);
          S.fade(o.a ?? 0.5, () => S.fill(col));
          S.rr(-w / 2, -h / 2, w, h, 20);
          S.fill(null, o.line || S.P.ink, o.lw || 7);
        },
        { k: S.back(q), a: S.cl(q * 3) },
      );
    };
    return {
      id: "11.3",
      tex: {
        c: "\\t1{c}\\;=\\;\\mathop{\\t2{\\sum}}\\limits_{\\t2{i}}\\t3{w_i}\\,\\t4{c_i}",
        o: "\\t1{o}\\;=\\;\\t5{\\min(o_1,\\,\\dots,\\,o_n)}\\;\\t6{\\sigma(\\cdots)}",

        d: "\\t1{d}\\;\\t2{=}\\;\\t3{d_{\\mathrm{out}}}\\;\\t2{+}\\;\\t4{\\alpha}\\cdot\\t5{d_{\\mathrm{in}}}",
        l: "\\t1{\\mathrm{loss}}\\t2{=}\\t3{-\\log\\sigma(\\mathrm{score}_{\\mathrm{right}})}\\;\\t4{-\\log(1-\\sigma(\\mathrm{score}_{\\mathrm{wrong}}))}",
      },
      symbols: [
        {
          tex: "d_{\\mathrm{out}}",
          col: "#D42A68",
          say: "d out",
          mean: "the way from the point to the edge of the box. Zero if it is inside",
        },
        { tex: "d_{\\mathrm{in}}", col: "#2456F5", say: "d in", mean: "the way from there to the middle of the box" },
        {
          tex: "\\alpha",
          col: "#AD6500",
          say: "alpha",
          mean: "a number between 0 and 1, so that the inside counts less",
        },
        {
          tex: "\\sigma",
          col: "#7A45E6",
          say: "sigma",
          mean: "here: the sigmoid, which turns any score into a number between 0 and 1",
        },
        { tex: "c", col: "#E0480E", say: "c", mean: "the center of a box" },
        { tex: "o", col: "#2456F5", say: "o", mean: "the offset of a box: how far it reaches to each side" },
        { tex: "w_i", col: "#7A45E6", say: "w sub i", mean: "how much box i counts. All of them add up to one" },
      ],
      scenes: [
        {
          name: "Points are too small",
          bg: "blue",
          open: { n: "11.3", t: "Reasoning|*with boxes*", sub: "The method is called Query2box", size: 128 },
          dot: [985, 720, 0.8],
          chips: [["w1", "Query2box", "a method that turns a question into a box"]],
          say: [
            "A single point cannot hold a group of answers. [a]But a box can. Everything inside the box is an answer. [b]And when two boxes overlap, the overlap is a box again. [w1]This idea is called {Query2box|Query to box}.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.6, 0.4);
            box(S, 1220, 380, 290, 280, P.yellow, S.q("a", 0.6, 0.3), { line: P.ink, a: 1 });
            box(S, 1360, 510, 290, 280, P.pink, S.q("b", 0.6, 0.3), { line: P.ink, a: 1 });
            box(S, 1290, 445, 150, 150, P.orange, S.q("b", 0.5, 2), { line: P.ink, a: 1 });
            [
              [1130, 310],
              [1180, 430],
              [1265, 420],
              [1320, 470],
              [1440, 590],
              [1430, 440],
            ].forEach((p, i) =>
              S.circ(...p, 18 * S.back(S.q(i < 4 ? "a" : "b", 0.4, 0.8 + i * 0.1)), P.white, P.ink, 5),
            );
          },
        },
        {
          name: "What is a box?",
          bg: "yellow",
          t: "A box has *two parts*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "center", "where the middle of the box is"],
            ["b", "offset", "how far the box reaches to each side"],
          ],
          say: [
            "A box needs only two things. [a]A center, which says where it is, [b]and an offset, which says how far it reaches to each side.",
            "[c]For example: center four, three, and offset two, one. Then the box goes from two to six, and from two to four. [d]Every single thing, such as a drug, is a box too: a box of size zero.",
          ],
          draw(S) {
            const { P } = S,
              pt = (x, y) => [180 + x * 105, 750 - y * 98];
            for (let i = 0; i <= 8; i++) {
              S.poly([pt(i, 0), pt(i, 5)], { w: 3, col: "#E9E1F3" });
              S.lab(String(i), pt(i, 0)[0], 778, { size: 26, col: P.mg, q: S.q("c", 0.4) });
            }
            for (let j = 0; j <= 5; j++) S.poly([pt(0, j), pt(8, j)], { w: 3, col: "#E9E1F3" });
            const c = pt(4, 3);
            box(S, c[0], c[1], 420, 196, P.yellow, S.q("b", 0.7, 0.4));
            S.circ(...c, 16 * S.back(S.q("a", 0.5, 0.3)), P.ink);
            const l = (a, b, q) =>
              S.link(
                { x: a[0], y: a[1], w: 2, h: 2, rad: 1 },
                { x: b[0], y: b[1], w: 2, h: 2, rad: 1 },
                { arrow: 1, w: 8, col: P.orange, q },
              );
            l(c, [c[0] + 204, c[1]], S.q("b", 0.5, 1.4));
            l(c, [c[0], c[1] - 94], S.q("b", 0.5, 2));
            S.circ(...pt(1, 1), 18 * S.back(S.q("d", 0.5, 1)), P.sky, P.ink, 5);
            S.list(
              [
                ["a", "center (4, 3)", P.ink, 0.6],
                ["b", "offset (2, 1)", P.orange, 1.4],
                ["d", "one thing: size 0", P.blue, 1.4],
              ],
              1240,
              310,
              { dy: 105, size: 40 },
            );
          },
        },
        {
          name: "Step 1: move the box",
          bg: "pink",
          t: "A relation *moves* the box",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["b", "projection operator", "one step of the question: the relation moves the box and makes it bigger"],
          ],
          say: [
            "Now the question becomes a journey of boxes. [a]Start with the drug. It is a point, a box of size zero. [b]Each relation has a center and an offset too. We add both. So the box moves, and grows. Inside are now all the side effects.",
            "[c]Add the next relation, and it moves and grows again. The center plus the center, the offset plus the offset. Now the proteins are inside.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 1, 1.8),
              c = S.q("c", 1, 0.8),
              x = S.lerp(S.lerp(220, 560, b), 1010, c),
              y = S.lerp(S.lerp(600, 400, b), 510, c),
              w = S.lerp(S.lerp(36, 250, b), 400, c),
              h = S.lerp(S.lerp(36, 190, b), 320, c);
            const A = (p, q, col, k) =>
              S.link(
                { x: p[0], y: p[1], w: 2, h: 2, rad: 1 },
                { x: q[0], y: q[1], w: 2, h: 2, rad: 1 },
                { arrow: 1, w: 9, col, dash: [3, 18], q: k },
              );
            if (c > 0) box(S, 560, 400, 250, 190, P.sky, 1, { a: 0.3, line: P.mg });
            A([240, 588], [455, 462], P.mp, S.q("b", 0.6, 0.8));
            A([690, 425], [800, 460], P.blue, S.q("c", 0.6, 0.3));
            S.at(
              x,
              y,
              () => {
                S.rr(-w / 2, -h / 2, w, h, 20);
                S.fade(0.55, () => S.fill(S.mix(S.mix(P.yellow, P.sky, b), P.lilac, c)));
                S.rr(-w / 2, -h / 2, w, h, 20);
                S.fill(null, P.ink, 7);
              },
              { k: S.back(S.q("a", 0.5, 0.3)) },
            );
            [
              [500, 370],
              [600, 350],
              [590, 450],
            ].forEach((p, i) => {
              S.circ(...p, 26 * S.back(S.q("b", 0.4, 2.6 + i * 0.12)), P.orange, P.ink, 5);
              S.ico("drop", ...p, 13, { q: S.q("b", 0.4, 2.7 + i * 0.12) });
            });
            [
              [900, 440],
              [1010, 590],
              [1120, 450],
              [1090, 590],
            ].forEach((p, i) => {
              S.circ(...p, 28 * S.back(S.q("c", 0.4, 1.8 + i * 0.12)), P.lilac, P.ink, 5);
              S.ico("protein", ...p, 14, { q: S.q("c", 0.4, 1.9 + i * 0.12) });
            });
            S.circ(220, 600, 32 * S.back(S.q("a", 0.5, 0.2)), P.yellow, P.ink, 6);
            S.ico("pill", 220, 600, 18, { q: S.q("a", 0.5, 0.3) });
            S.pill("causes", 330, 440, { size: 36, fill: P.mp, q: S.q("b", 0.4, 1) });
            S.pill("linked to", 800, 285, { size: 36, fill: P.blue, q: S.q("c", 0.4, 0.5) });
          },
        },
        {
          name: "Step 2: overlap",
          bg: "blue",
          t: "The word *and:* overlap",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["a", "intersection operator", "the word and: several boxes become their overlap"]],
          say: [
            "And how do we do the word and? With the overlap. [a]We have two boxes, one from each journey. [b]The new center is an average of the old ones. A small network decides how much each one counts.",
            "[c]And the new box has to be smaller than both. So we take the smaller offset on each side, and shrink it a little more. Offsets two, three, and three, one give at most two, one.",
          ],
          draw(S) {
            const { P } = S;
            box(S, 430, 430, 440, 340, P.yellow, S.q("a", 0.6, 0.3), { a: 0.4 });
            box(S, 660, 560, 440, 300, P.pink, S.q("a", 0.6, 1), { a: 0.4 });
            S.circ(430, 430, 15 * S.back(S.q("a", 0.4, 0.6)), P.ink);
            S.circ(660, 560, 15 * S.back(S.q("a", 0.4, 1.3)), P.ink);
            const m = [552, 502];
            S.poly(
              [
                [430, 430],
                [660, 560],
              ],
              { w: 6, dash: [3, 16], q: S.q("b", 0.6, 0.4) },
            );
            box(S, ...m, 170, 160, P.orange, S.q("c", 0.7, 1.6), { a: 0.95 });
            S.circ(...m, 18 * S.back(S.q("b", 0.5, 1.2)), P.blue, P.ink, 5);
            S.list(
              [
                ["b", "center: an average", P.blue, 1.6],
                ["c", "size: smaller than both", P.orange, 1.6],
                ["c", "min of (2, 3) and (3, 1)", P.ink, 6.4],
                ["c", "is (2, 1)", P.ink, 8.6],
              ],
              1180,
              300,
              { dy: 95, size: 34 },
            );
          },
        },
        {
          name: "The overlap in symbols",
          bg: "lilac",
          t: "The overlap *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["b", "attention weights", "shares that add up to one, made by a softmax"]],
          say: [
            "In symbols, there are two short lines. [a]The new center is a sum over all the boxes: [b]each old center, times its weight. A small network gives every box a score, and softmax turns the scores into weights that add up to one. So the center always stays between the old ones.",
            "[c]For the new offset, take the smallest of the old offsets, on each side. [d]Then multiply by a number between zero and one, that comes out of a sigmoid. So the new box can only get smaller, never bigger.",
          ],
          draw(S) {
            const { P } = S,
              C = { 1: P.ink, 2: P.ink, 3: P.ml, 4: P.mo, 5: P.mb, 6: P.mp };
            S.eq("c", 520, 350, 100, {
              cols: { ...C, 1: P.mo },
              q: (k) => S.q(1, 0.5, 0.4 + k * 0.12),
              focus: [
                ["a", null],
                ["b", [3, 4]],
                ["c", null],
              ],
            });
            S.pill("weights add up to 1", 1160, 350, { size: 38, fill: P.ml, q: S.q("b", 0.5, 4) });
            if (S.on("c"))
              S.eq("o", 690, 615, 82, {
                cols: { ...C, 1: P.mb },
                q: (k) => (k === 6 ? S.q("d", 0.5, 0.3) : S.q("c", 0.5, 0.2 + k * 0.1)),
              });
            S.show("c", ["d", -0.1], () =>
              S.pill("the smallest one", 640, 745, { size: 38, fill: P.blue, q: S.q("c", 0.5, 1) }),
            );
            S.pill("shrinks a little more", 900, 745, { size: 38, fill: P.mp, q: S.q("d", 0.5, 0.8) });
          },
        },
        {
          name: "How far from the box?",
          bg: "yellow",
          t: "How far *from the box?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "outside distance", "the way from a thing to the edge of the box"],
            ["b", "inside distance", "the way from the edge to the middle. It counts less"],
          ],
          say: [
            "At the end, we need a score for every thing. [a]The distance has two parts. [w1]The outside part is the way to the edge of the box. [b]The inside part is the way from there to the middle. It counts less, because inside is already good. Here alpha is zero point two.",
            "[c]Take the box from before. The point five, three is inside. It is one away from the middle, so its distance is only zero point two. [d]The point eight, three is outside: two to the edge, and two more to the middle, counted at one fifth. That makes two point four.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("d", {
              x: 740,
              y: S.lerp(440, 310, u),
              z: S.lerp(190, 105, u),
              ly: S.lerp(660, 410, u),
              cols: { 1: P.mo, 3: P.mp, 4: P.my, 5: P.mb },
              st: [
                ["a", [3], "to the edge of the box", P.mp],
                ["b", [4, 5], "to the middle, counted less", P.blue],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              const pt = (x, y) => [130 + x * 95, 770 - y * 68],
                c = pt(4, 3);
              box(S, c[0], c[1], 380, 136, P.yellow, S.q("c", 0.5, 0.3));
              S.circ(...c, 12 * S.q("c", 0.4, 0.6), P.ink);
              const p = pt(5, 3),
                o = pt(8, 3),
                e = pt(6, 3);
              S.poly([c, p], { w: 9, col: P.blue, q: S.q("c", 0.5, 4) });
              S.poly([o, e], { w: 10, col: P.mp, q: S.q("d", 0.5, 2.4) });
              S.poly([e, c], { w: 9, col: P.blue, q: S.q("d", 0.5, 4) });
              S.circ(...p, 20 * S.back(S.q("c", 0.4, 1.6)), P.sky, P.ink, 5);
              S.circ(...o, 20 * S.back(S.q("d", 0.4, 0.6)), P.pink, P.ink, 5);
              S.pill("0 + 0.2 × 1 = 0.2", 1200, 470, { size: 40, fill: P.blue, q: S.q("c", 0.5, 6) });
              S.pill("2 + 0.2 × 2 = 2.4", 1200, 570, { size: 40, fill: P.mp, q: S.q("d", 0.5, 7) });
            }
          },
        },
        {
          name: "The word or",
          bg: "lilac",
          t: "The word *or*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "union", "the things that are in at least one of the groups"],
            ["w2", "disjunctive normal form (DNF)", "a question rewritten so that the word or comes last"],
          ],
          say: [
            "[w1]What about the word or? Which drug treats breast cancer, or lung cancer? [a]Two boxes, far apart. One box around both would also catch many wrong things in between.",
            "[b]So keep them separate. [w2]Do every other step first, and leave the or for the very end. [c]Then a thing is measured against each box, and the smallest distance counts.",
            "[d]Could a smarter map give every or its own box? Only with far too many directions. For a knowledge graph with about fifteen thousand things, it would take about thirteen thousand directions. So keeping the or for the end is the better way.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.6, 0.4);
            [
              [330, 460],
              [1010, 430],
            ].forEach((c, i) =>
              box(S, ...c, 230, 220, [P.yellow, P.pink][i], S.q("a", 0.5, 0.3 + i * 0.5), { a: 0.6 }),
            );
            const big = S.q("a", 0.7, 3) * (1 - b);
            if (big > 0) {
              S.fade(big, () => {
                S.c.setLineDash([18, 16]);
                S.rr(190, 300, 960, 300, 26);
                S.fill(null, P.mp, 8);
                S.c.setLineDash([]);
              });
            }
            [
              [290, 420],
              [360, 500],
              [970, 400],
              [1050, 470],
            ].forEach((p, i) => S.circ(...p, 24 * S.back(S.q("a", 0.4, 1 + i * 0.1)), P.blue, P.ink, 5));
            [
              [560, 400],
              [660, 520],
              [780, 380],
              [820, 540],
            ].forEach((p, i) => S.circ(...p, 24 * S.back(S.q("a", 0.4, 3.6 + i * 0.1)), P.mg, P.ink, 5));
            const c = S.q("c", 0.6, 1);
            const x = [600, 665];
            S.circ(...x, 26 * S.back(S.q("c", 0.4, 0.3)), P.orange, P.ink, 5);
            S.link(S.sC(...x, 26, 5), S.sBox(330, 460, 230, 220, 7), { w: 10, col: P.orange, q: c });
            S.link(S.sC(...x, 26, 5), S.sBox(1010, 430, 230, 220, 7), { w: 6, col: P.mg, dash: [3, 16], q: c });
            S.pill("15,000 things:", 1325, 290, { size: 34, fill: P.ink, q: S.q("d", 0.5, 4) });
            S.pill("13,000 directions", 1325, 370, { size: 34, fill: P.mp, q: S.q("d", 0.5, 7) });
            S.pill("the smaller one counts", 600, 755, { size: 38, fill: P.ink, q: S.q("c", 0.5, 2) });
          },
        },
        {
          name: "How it learns",
          bg: "blue",
          t: "How does it *learn?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "query template", "the shape of a question, which we fill with real things"]],
          say: [
            "Where do all the centers and offsets come from? They are learned. [a]Take a question, and one right answer. Its score should be high, so pull it into the box. [b]Take a wrong answer of the same type. Its score should be low, so push it out.",
            "[c]The training questions come from the graph itself. [w1]Pick an answer, and walk backward to build a question that fits.",
          ],
          draw(S) {
            const { P } = S;
            S.read("l", {
              x: 790,
              y: 430,
              z: 96,
              a: 125,
              b: 1470,
              ly: 640,
              cols: { 1: P.mo, 3: P.mb, 4: P.mp },
              st: [
                ["a", [3], "pull the right answer in", P.blue],
                ["b", [4], "push the wrong one out", P.mp],
                ["c", null, "questions come from the graph itself", P.ink],
              ],
            });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A question is a box, and everything inside is an answer",
            'A relation moves and grows the box. The word "and" is an overlap',
            'The word "or" waits until the very end',
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A question is a box, and everything inside it is an answer. [b]A relation moves and grows the box, and the word and is an overlap. [c]The word or waits until the very end.",
          ],
        },
      ],
    };
  })(),
);
