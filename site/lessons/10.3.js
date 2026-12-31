(window.BUILD=window.BUILD||{})["10.3"]={"say":["How can a computer guess a missing fact? Turn every thing into a point, and every relation into a move. Then a fact is a short journey: start at the head, follow the relation, and arrive at the tail.","The first way is TransE. Put the head at one, two. The relation is an arrow: two to the right, and one up. We land at three, three. If the tail sits exactly there, the fact is probably true.","Now try another tail, at one, four. It is two point two four away from where we landed. That is a bad fit, so this fact is probably false.","In symbols. Head plus relation, minus tail, is the gap that is left. The double bars measure its length. The minus sign turns a small gap into a high score. The best score is zero.","Where do the points and arrows come from? They are learned. Take a true fact, and break it: swap the tail for a random one. That is a corrupted fact.","The true fact should fit better, and by a safe distance, called the margin. In symbols: the margin, plus the distance of the true fact, minus the distance of the wrong one. If that is below zero, the loss is zero, and nothing has to change.","Say the margin is one, and the true fact is off by zero point five. If the wrong one is off by two, all is well. But if it is off by only zero point eight, the loss is zero point seven. So push the wrong one away, and pull the true one closer.","TransE is simple, and good at many things. You can go backward, by turning the arrow around. You can chain relations: mother, then husband, gives father. Just add the arrows.","But it has two weak spots. One: relations that work both ways, like roommate. Ana plus the arrow must be Ben, and Ben plus the same arrow must be Ana. That only works if the arrow has length zero, and then Ana and Ben sit on the same point.","Two: one head with many tails. A teacher has many students. One arrow lands on one point, so all the students would have to be the same.","The second way, TransR, fixes both. Every relation gets its own view of the world. It is a matrix, that moves all the points into a new space. In that view, the students may fall on the same spot, while they stay different people in the real space.","The price: a big matrix for each relation. And chains get harder, because each relation lives in a space of its own.","The third way, DistMult, does not move. It multiplies. Take the head, the relation, and the tail, multiply them place by place, and add. A big number means a likely fact.","For example: one times two times three is six, two times one times one is two. Together, eight.","But swap the head and the tail, and you get the same number. So DistMult is perfect for roommate, but it cannot understand mother. If you are my mother, I am not yours.","The fourth way, ComplEx, is DistMult with complex numbers. A complex number has two parts, a real one, and an imaginary one. You can see it as a point in a plane.","Before we multiply, we flip the tail: we change the sign of its imaginary part. Because only the tail is flipped, swapping head and tail now gives a different score. Take a head of one, and let the relation and the tail both be i. Forward, the score is plus one. Backward, it is minus one. So it can say: she is my mother, and I am not hers. It is still not made for chains.","The fifth way is called RotatE. It uses complex numbers, too. Here, the relation is a turn. Take the head, turn it by some angle, and you should land on the tail. The score is minus the distance that is left.","Turn by half a circle, twice, and you are back where you started. So it can do roommate. And two turns, one after the other, are again one turn. So it can do chains, too.","But one head and one turn still lead to one place only. So one to many stays a problem, just as in TransE.","Here they are, side by side. Both ways, like roommate: TransE cannot. One way only, like mother: DistMult cannot. Going backward: DistMult cannot. Chains: TransE and RotatE do it naturally. One to many: TransE and RotatE cannot.","No model wins everywhere. Try TransE first, as a quick test. If your graph has many two way relations, move on to a stronger one, such as ComplEx.","Three things to remember. In TransE, head plus relation lands on the tail. TransR changes the view first, DistMult multiplies, ComplEx flips the tail, and RotatE turns the head. Each one can express some relations and not others, so look at your graph first."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["w1",0,0],["a",0,0.206]],"g1":0},{"g0":1,"cues":[["w1",1,0],["a",1,0.1316],["b",1,0.2684],["c",1,0.5632],["d",2,0]],"g1":2},{"g0":3,"cues":[["a",3,0.0667],["b",3,0.3833],["c",3,0.5833]],"g1":3},{"g0":4,"cues":[["a",4,0.4027],["b",5,0],["c",5,0.3167],["d",6,0],["e",6,0.465]],"g1":6},{"g0":7,"cues":[["w1",7,0.2471],["w2",7,0.5345],["a",8,0.1125],["b",9,0]],"g1":9},{"g0":10,"cues":[["w1",10,0],["a",10,0.1452],["b",10,0.5766],["c",11,0]],"g1":11},{"g0":12,"cues":[["w1",12,0],["a",12,0.3235],["b",12,0.5765],["c",13,0],["d",14,0]],"g1":14},{"g0":15,"cues":[["w1",15,0],["a",15,0.3642],["b",16,0],["w2",16,0.1016],["c",16,0.7754]],"g1":16},{"g0":17,"cues":[["r",17,0.0192],["a",17,0.2981],["b",17,0.7837],["c",18,0],["d",18,0.5235],["e",19,0]],"g1":19},{"g0":20,"cues":[["a",20,0.1272],["b",20,0.307],["c",20,0.5],["d",20,0.6447],["e",20,0.8333]],"g1":21},{"g0":22,"cues":[["a",22,0.1008],["b",22,0.2907],["c",22,0.6899]],"g1":22}],"glyphs":["M62 -22T47 -22T32 -11Q32 -1 56 24T83 55Q113 96 138 172T180 320T234 473T323 609Q364 649 419 677T531 705Q559 705 578 696T604 671T615 645T618 623V611Q618 582 615 571T598 548Q581 531 558 520T518 509Q503 509 503 520Q503 523 505 536T507 560Q507 590 494 610T452 630Q423 630 410 617Q367 578 333 492T271 301T233 170Q211 123 204 112L198 103L224 102Q281 102 369 79T509 52H523Q535 64 544 87T579 128Q616 152 641 152Q656 152 656 142Q656 101 588 40T433 -22Q381 -22 289 1T156 28L141 29L131 20Q111 0 87 -11Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q351 442 364 440T387 434T406 426T421 417T432 406T441 395T448 384T452 374T455 366L457 361L460 365Q463 369 466 373T475 384T488 397T503 410T523 422T546 432T572 439T603 442Q729 442 740 329Q741 322 741 190V104Q741 66 743 59T754 49Q775 46 803 46H819V0H811L788 1Q764 2 737 2T699 3Q596 3 587 0H579V46H595Q656 46 656 62Q657 64 657 200Q656 335 655 343Q649 371 635 385T611 402T585 404Q540 404 506 370Q479 343 472 315T464 232V168V108Q464 78 465 68T468 55T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M137 305T115 305T78 320T63 359Q63 394 97 421T218 448Q291 448 336 416T396 340Q401 326 401 309T402 194V124Q402 76 407 58T428 40Q443 40 448 56T453 109V145H493V106Q492 66 490 59Q481 29 455 12T400 -6T353 12T329 54V58L327 55Q325 52 322 49T314 40T302 29T287 17T269 6T247 -2T221 -8T190 -11Q130 -11 82 20T34 107Q34 128 41 147T68 188T116 225T194 253T304 268H318V290Q318 324 312 340Q290 411 215 411Q197 411 181 410T156 406T148 403Q170 388 170 359Q170 334 154 320ZM126 106Q126 75 150 51T209 26Q247 26 276 49T315 109Q317 116 318 175Q318 233 317 233Q309 233 296 232T251 223T193 203T147 166T126 106Z","M201 0Q189 3 102 3Q26 3 17 0H11V46H25Q48 47 67 52T96 61T121 78T139 96T160 122T180 150L226 210L168 288Q159 301 149 315T133 336T122 351T113 363T107 370T100 376T94 379T88 381T80 383Q74 383 44 385H16V431H23Q59 429 126 429Q219 429 229 431H237V385Q201 381 201 369Q201 367 211 353T239 315T268 274L272 270L297 304Q329 345 329 358Q329 364 327 369T322 376T317 380T310 384L307 385H302V431H309Q324 428 408 428Q487 428 493 431H499V385H492Q443 385 411 368Q394 360 377 341T312 257L296 236L358 151Q424 61 429 57T446 50Q464 46 499 46H516V0H510H502Q494 1 482 1T457 2T432 2T414 3Q403 3 377 3T327 1L304 0H295V46H298Q309 46 320 51T331 63Q331 65 291 120L250 175Q249 174 219 133T185 88Q181 83 181 74Q181 63 188 55T206 46Q208 46 208 23V0H201Z","M152 251Q152 646 388 850H416Q422 844 422 841Q422 837 403 816T357 753T302 649T255 482T236 250Q236 124 255 19T301 -147T356 -251T403 -315T422 -340Q422 -343 416 -349H388Q359 -325 332 -296T271 -213T212 -97T170 56T152 251Z","M96 585Q152 666 249 666Q297 666 345 640T423 548Q460 465 460 320Q460 165 417 83Q397 41 362 16T301 -15T250 -22Q224 -22 198 -16T137 16T82 83Q39 165 39 320Q39 494 96 585ZM321 597Q291 629 250 629Q208 629 178 597Q153 571 145 525T137 333Q137 175 145 125T181 46Q209 16 250 16Q290 16 318 46Q347 76 354 130T362 333Q362 478 354 524T321 597Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z","M31 249Q11 249 11 258Q11 275 26 304T66 365T129 418T206 441Q233 441 239 440Q287 429 318 386T371 255Q385 195 385 170Q385 166 386 166L398 193Q418 244 443 300T486 391T508 430Q510 431 524 431H537Q543 425 543 422Q543 418 522 378T463 251T391 71Q385 55 378 6T357 -100Q341 -165 330 -190T303 -216Q286 -216 286 -188Q286 -138 340 32L346 51L347 69Q348 79 348 100Q348 257 291 317Q251 355 196 355Q148 355 108 329T51 260Q49 251 47 251Q45 249 31 249Z","M56 237T56 250T70 270H369V420L370 570Q380 583 389 583Q402 583 409 568V270H707Q722 262 722 250T707 230H409V-68Q401 -82 391 -82H389H387Q375 -82 369 -68V230H70Q56 237 56 250Z","M366 683Q367 683 438 688T511 694Q523 694 523 686Q523 679 450 384T375 83T374 68Q374 26 402 26Q411 27 422 35Q443 55 463 131Q469 151 473 152Q475 153 483 153H487H491Q506 153 506 145Q506 140 503 129Q490 79 473 48T445 8T417 -8Q409 -10 393 -10Q359 -10 336 5T306 36L300 51Q299 52 296 50Q294 48 292 46Q233 -10 172 -10Q117 -10 75 30T33 157Q33 205 53 255T101 341Q148 398 195 420T280 442Q336 442 364 400Q369 394 369 396Q370 400 396 505T424 616Q424 629 417 632T378 637H357Q351 643 351 645T353 664Q358 683 366 683ZM352 326Q329 405 277 405Q242 405 210 374T160 293Q131 214 119 129Q119 126 119 118T118 106Q118 61 136 44T179 26Q233 26 290 98L298 109L352 326Z","M27 422Q80 426 109 478T141 600V615H181V431H316V385H181V241Q182 116 182 100T189 68Q203 29 238 29Q282 29 292 100Q293 108 293 146V181H333V146V134Q333 57 291 17Q264 -10 221 -10Q187 -10 162 2T124 33T105 68T98 100Q97 107 97 248V385H18V422H27Z","M36 46H50Q89 46 97 60V68Q97 77 97 91T98 122T98 161T98 203Q98 234 98 269T98 328L97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 60 434T96 436Q112 437 131 438T160 441T171 442H174V373Q213 441 271 441H277Q322 441 343 419T364 373Q364 352 351 337T313 322Q288 322 276 338T263 372Q263 381 265 388T270 400T273 405Q271 407 250 401Q234 393 226 386Q179 341 179 207V154Q179 141 179 127T179 101T180 81T180 66V61Q181 59 183 57T188 54T193 51T200 49T207 48T216 47T225 47T235 46T245 46H276V0H267Q249 3 140 3Q37 3 28 0H20V46H36Z","M383 58Q327 -10 256 -10H249Q124 -10 105 89Q104 96 103 226Q102 335 102 348T96 369Q86 385 36 385H25V408Q25 431 27 431L38 432Q48 433 67 434T105 436Q122 437 142 438T172 441T184 442H187V261Q188 77 190 64Q193 49 204 40Q224 26 264 26Q290 26 311 35T343 58T363 90T375 120T379 144Q379 145 379 161T380 201T380 248V315Q380 361 370 372T320 385H302V431Q304 431 378 436T457 442H464V264Q464 84 465 81Q468 61 479 55T524 46H542V0Q540 0 467 -5T390 -11H383V58Z","M28 218Q28 273 48 318T98 391T163 433T229 448Q282 448 320 430T378 380T406 316T415 245Q415 238 408 231H126V216Q126 68 226 36Q246 30 270 30Q312 30 342 62Q359 79 369 104L379 128Q382 131 395 131H398Q415 131 415 121Q415 117 412 108Q393 53 349 21T250 -11Q155 -11 92 58T28 218ZM333 275Q322 403 238 411H236Q228 411 220 410T195 402T166 381T143 340T127 274V267H333V275Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M90 368Q84 378 76 380T40 385H18V431H24L43 430Q62 430 84 429T116 428Q206 428 221 431H229V385H215Q177 383 177 368Q177 367 221 239L265 113L339 328L333 345Q323 374 316 379Q308 384 278 385H258V431H264Q270 428 348 428Q439 428 454 431H461V385H452Q404 385 404 369Q404 366 418 324T449 234T481 143L496 100L537 219Q579 341 579 347Q579 363 564 373T530 385H522V431H529Q541 428 624 428Q692 428 698 431H703V385H697Q696 385 691 385T682 384Q635 377 619 334L559 161Q546 124 528 71Q508 12 503 1T487 -11H479Q460 -11 456 -4Q455 -3 407 133L361 267Q359 263 266 -4Q261 -11 243 -11H238Q225 -11 220 -3L90 368Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M329 409Q373 453 429 453Q459 453 472 434T485 396Q485 382 476 371T449 360Q416 360 412 390Q410 404 415 411Q415 412 416 414V415Q388 412 363 393Q355 388 355 386Q355 385 359 381T368 369T379 351T388 325T392 292Q392 230 343 187T222 143Q172 143 123 171Q112 153 112 133Q112 98 138 81Q147 75 155 75T227 73Q311 72 335 67Q396 58 431 26Q470 -13 470 -72Q470 -139 392 -175Q332 -206 250 -206Q167 -206 107 -175Q29 -140 29 -75Q29 -39 50 -15T92 18L103 24Q67 55 67 108Q67 155 96 193Q52 237 52 292Q52 355 102 398T223 442Q274 442 318 416L329 409ZM299 343Q294 371 273 387T221 404Q192 404 171 388T145 343Q142 326 142 292Q142 248 149 227T179 192Q196 182 222 182Q244 182 260 189T283 207T294 227T299 242Q302 258 302 292T299 343ZM403 -75Q403 -50 389 -34T348 -11T299 -2T245 0H218Q151 0 138 -6Q118 -15 107 -34T95 -74Q95 -84 101 -97T122 -127T170 -155T250 -167Q319 -167 361 -139T403 -75Z","M305 251Q305 -145 69 -349H56Q43 -349 39 -347T35 -338Q37 -333 60 -307T108 -239T160 -136T204 27T221 250T204 473T160 636T108 740T60 807T35 839Q35 850 50 850H56H69Q197 743 256 566Q305 425 305 251Z","M118 -162Q120 -162 124 -164T135 -167T147 -168Q160 -168 171 -155T187 -126Q197 -99 221 27T267 267T289 382V385H242Q195 385 192 387Q188 390 188 397L195 425Q197 430 203 430T250 431Q298 431 298 432Q298 434 307 482T319 540Q356 705 465 705Q502 703 526 683T550 630Q550 594 529 578T487 561Q443 561 443 603Q443 622 454 636T478 657L487 662Q471 668 457 668Q445 668 434 658T419 630Q412 601 403 552T387 469T380 433Q380 431 435 431Q480 431 487 430T498 424Q499 420 496 407T491 391Q489 386 482 386T428 385H372L349 263Q301 15 282 -47Q255 -132 212 -173Q175 -205 139 -205Q107 -205 81 -186T55 -132Q55 -95 76 -78T118 -61Q162 -61 162 -103Q162 -122 151 -136T127 -157L118 -162Z","M21 287Q22 290 23 295T28 317T38 348T53 381T73 411T99 433T132 442Q161 442 183 430T214 408T225 388Q227 382 228 382T236 389Q284 441 347 441H350Q398 441 422 400Q430 381 430 363Q430 333 417 315T391 292T366 288Q346 288 334 299T322 328Q322 376 378 392Q356 405 342 405Q286 405 239 331Q229 315 224 298T190 165Q156 25 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 114 189T154 366Q154 405 128 405Q107 405 92 377T68 316T57 280Q55 278 41 278H27Q21 284 21 287Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M137 683Q138 683 209 688T282 694Q294 694 294 685Q294 674 258 534Q220 386 220 383Q220 381 227 388Q288 442 357 442Q411 442 444 415T478 336Q478 285 440 178T402 50Q403 36 407 31T422 26Q450 26 474 56T513 138Q516 149 519 151T535 153Q555 153 555 145Q555 144 551 130Q535 71 500 33Q466 -10 419 -10H414Q367 -10 346 17T325 74Q325 90 361 192T398 345Q398 404 354 404H349Q266 404 205 306L198 293L164 158Q132 28 127 16Q114 -11 83 -11Q69 -11 59 -2T48 16Q48 30 121 320L195 616Q195 629 188 632T149 637H128Q122 643 122 645T124 664Q129 683 137 683Z","M26 385Q19 392 19 395Q19 399 22 411T27 425Q29 430 36 430T87 431H140L159 511Q162 522 166 540T173 566T179 586T187 603T197 615T211 624T229 626Q247 625 254 615T261 596Q261 589 252 549T232 470L222 433Q222 431 272 431H323Q330 424 330 420Q330 398 317 385H210L174 240Q135 80 135 68Q135 26 162 26Q197 26 230 60T283 144Q285 150 288 151T303 153H307Q322 153 322 145Q322 142 319 133Q314 117 301 95T267 48T216 6T155 -11Q125 -11 98 4T59 56Q57 64 57 83V101L92 241Q127 382 128 383Q128 385 77 385H26Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M133 736Q138 750 153 750Q164 750 170 739Q172 735 172 250T170 -239Q164 -250 152 -250Q144 -250 138 -244L137 -243Q133 -241 133 -179T132 250Q132 731 133 736ZM329 739Q334 750 346 750Q353 750 361 744L362 743Q366 741 366 679T367 250T367 -178T362 -243L361 -244Q355 -250 347 -250Q335 -250 329 -239Q327 -235 327 250T329 739Z","M55 251Q55 328 112 386T249 444T386 388T444 249Q444 171 388 113T250 55Q170 55 113 112T55 251ZM245 403Q188 403 142 361T96 250Q96 183 141 140T250 96Q284 96 313 109T354 135T375 160Q403 197 403 250Q403 313 360 358T245 403Z","M295 316Q295 356 268 385T190 414Q154 414 128 401Q98 382 98 349Q97 344 98 336T114 312T157 287Q175 282 201 278T245 269T277 256Q294 248 310 236T342 195T359 133Q359 71 321 31T198 -10H190Q138 -10 94 26L86 19L77 10Q71 4 65 -1L54 -11H46H42Q39 -11 33 -5V74V132Q33 153 35 157T45 162H54Q66 162 70 158T75 146T82 119T101 77Q136 26 198 26Q295 26 295 104Q295 133 277 151Q257 175 194 187T111 210Q75 227 54 256T33 318Q33 357 50 384T93 424T143 442T187 447H198Q238 447 268 432L283 424L292 431Q302 440 314 448H322H326Q329 448 335 442V310L329 304H301Q295 310 295 316Z","M370 305T349 305T313 320T297 358Q297 381 312 396Q317 401 317 402T307 404Q281 408 258 408Q209 408 178 376Q131 329 131 219Q131 137 162 90Q203 29 272 29Q313 29 338 55T374 117Q376 125 379 127T395 129H409Q415 123 415 120Q415 116 411 104T395 71T366 33T318 2T249 -11Q163 -11 99 53T34 214Q34 318 99 383T250 448T370 421T404 357Q404 334 387 320Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z","M184 600Q184 624 203 642T247 661Q265 661 277 649T290 619Q290 596 270 577T226 557Q211 557 198 567T184 600ZM21 287Q21 295 30 318T54 369T98 420T158 442Q197 442 223 419T250 357Q250 340 236 301T196 196T154 83Q149 61 149 51Q149 26 166 26Q175 26 185 29T208 43T235 78T260 137Q263 149 265 151T282 153Q302 153 302 143Q302 135 293 112T268 61T223 11T161 -11Q129 -11 102 10T74 74Q74 91 79 106T122 220Q160 321 166 341T173 380Q173 404 156 404H154Q124 404 99 371T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Z","M78 250Q78 274 95 292T138 310Q162 310 180 294T199 251Q199 226 182 208T139 190T96 207T78 250Z"],"math":{"g":{"w":15.199,"h":0.85,"d":0.349,"p":[[0,1,1,0,0,1,0,0,656],[1,1,1,1246,0,0,0,0,722],[2,1,1,2580,0,0,0,0,819],[3,1,1,3413,0,0,0,0,493],[4,1,1,3913,0,0,0,0,516],[5,1,1,4607,0,0,0,0,422],[6,1,1,5065,0,0,0,0,460],[7,1,1,5565,0,0,0,0,210],[8,1,1,6288,0,2,0,0,543],[9,1,1,7331,0,0,0,0,722],[10,1,1,8609,0,3,0,0,523],[11,0.707,0.707,9162,-150,3,0,0,333],[12,0.707,0.707,9437,-150,3,0,0,364],[13,0.707,0.707,9714,-150,3,0,0,542],[14,0.707,0.707,10108,-150,3,0,0,415],[15,1,1,10972,0,0,0,0,694],[10,1,1,12250,0,4,0,0,523],[16,0.707,0.707,12803,-150,4,0,0,703],[12,0.707,0.707,13314,-150,4,0,0,364],[17,0.707,0.707,13591,-150,4,0,0,471],[18,0.707,0.707,13944,-150,4,0,0,542],[19,0.707,0.707,14337,-150,4,0,0,485],[20,1,1,14741,0,0,0,0,305]],"b":{"0":[1302,-349,15046,850],"1":[32,-22,656,705],"2":[6299,-216,6831,441],"3":[8642,-158,10401,694],"4":[12283,-296,14680,694],"all":[32,-349,15046,850]}},"o":{"w":11.665,"h":0.75,"d":0.25,"p":[[21,1,1,0,0,1,0,0,550],[22,0.707,0.707,523,-150,1,0,0,430],[23,1,1,892,0,1,0,0,333],[24,1,1,1281,0,1,0,0,555],[7,1,1,1857,0,1,0,0,210],[25,1,1,2302,0,1,0,0,330],[26,1,1,2663,0,1,0,0,294],[1,1,1,3607,0,0,0,0,722],[15,1,1,4941,0,2,0,0,694],[27,1,1,5886,0,0,0,0,367],[24,1,1,6553,0,3,0,0,555],[28,1,1,7518,0,4,0,0,444],[22,1,1,8408,0,4,0,0,430],[15,1,1,9359,0,0,0,0,694],[25,1,1,10637,0,5,0,0,330],[27,1,1,11165,0,0,0,0,367]],"b":{"0":[3663,-250,11532,750],"1":[55,-250,2957,750],"2":[5025,230,5635,270],"3":[6601,-11,7108,694],"4":[7573,-11,8838,444],"5":[10656,-11,10967,626],"all":[55,-250,11532,750]}},"t":{"w":10.175,"h":0.75,"d":0.25,"p":[[29,1,1,0,0,1,0,0,359],[30,1,1,394,0,1,0,0,415],[17,1,1,838,0,1,0,0,471],[12,1,1,1338,0,1,0,0,364],[14,1,1,1730,0,1,0,0,415],[1,1,1,2730,0,2,0,0,722],[15,1,1,4064,0,3,0,0,694],[27,1,1,5009,0,4,0,0,367],[24,1,1,5676,0,5,0,0,555],[9,1,1,6474,0,2,0,0,722],[22,1,1,7474,0,6,0,0,430],[15,1,1,8147,0,2,0,0,694],[25,1,1,9147,0,7,0,0,330],[27,1,1,9675,0,4,0,0,367]],"b":{"1":[33,-11,2145,448],"2":[2786,-82,8841,583],"3":[4148,230,4758,270],"4":[5141,-250,10042,750],"5":[5724,-11,6231,694],"6":[7495,-11,7904,442],"7":[9166,-11,9477,626],"all":[33,-250,10042,750]}},"m":{"w":9.766,"h":0.95,"d":1.192,"p":[[29,1,1,0,0,1,0,0,359],[30,1,1,394,0,1,0,0,415],[17,1,1,838,0,1,0,0,471],[12,1,1,1338,0,1,0,0,364],[14,1,1,1730,0,1,0,0,415],[1,1,1,2730,0,2,0,0,722],[31,1,1,4064,0,3,0,0,1388],[32,0.707,0.707,4664,-1084,3,0,0,302],[24,1,1,5952,0,4,0,0,555],[32,0.707,0.707,6561,-150,4,0,0,302],[33,1,1,7077,0,0,0,0,199],[22,1,1,7578,0,5,0,0,430],[32,0.707,0.707,8062,-150,5,0,0,302],[33,1,1,8578,0,0,0,0,199],[25,1,1,9078,0,6,0,0,330],[32,0.707,0.707,9472,-150,6,0,0,302]],"b":{"0":[7155,190,8777,310],"1":[33,-11,2145,448],"2":[2786,133,3452,367],"3":[4119,-1092,5452,950],"4":[6000,-158,6775,694],"5":[7599,-158,8275,442],"6":[9097,-158,9686,626],"all":[33,-1092,9686,950]}},"$0":{"w":0.576,"h":0.694,"d":0.011,"p":[[24,1,1,0,0,0,0,0,555]],"b":{"0":[48,-11,555,694],"all":[48,-11,555,694]}},"$1":{"w":0.451,"h":0.442,"d":0.011,"p":[[22,1,1,0,0,0,0,0,430]],"b":{"0":[21,-11,430,442],"all":[21,-11,430,442]}},"$2":{"w":0.361,"h":0.626,"d":0.011,"p":[[25,1,1,0,0,0,0,0,330]],"b":{"0":[19,-11,330,626],"all":[19,-11,330,626]}},"$3":{"w":1.278,"h":0.75,"d":0.25,"p":[[27,1,1,0,0,0,0,0,367],[33,1,1,500,0,0,0,0,199],[27,1,1,778,0,0,0,0,367]],"b":{"0":[132,-250,1145,750],"all":[132,-250,1145,750]}},"$4":{"w":0.543,"h":0.441,"d":0.216,"p":[[8,1,1,0,0,0,0,0,543]],"b":{"0":[11,-216,543,441],"all":[11,-216,543,441]}},"$5":{"w":0.52,"h":0.694,"d":0.01,"p":[[10,1,1,0,0,0,0,0,523]],"b":{"0":[33,-10,523,694],"all":[33,-10,523,694]}},"$6":{"w":0.5,"h":0.444,"d":-0.055,"p":[[28,1,1,0,0,0,0,0,444]],"b":{"0":[55,55,444,444],"all":[55,55,444,444]}}},"symbols":[{"m":"$0","say":"h","mean":"the embedding of the head","col":"#2456F5"},{"m":"$1","say":"r","mean":"the embedding of the relation","col":"#E0480E"},{"m":"$2","say":"t","mean":"the embedding of the tail","col":"#7A45E6"},{"m":"$3","say":"length","mean":"the length of an arrow: how far apart two points are","col":"#D42A68"},{"m":"$4","say":"gamma","mean":"the margin: how much better the true fact has to be","col":"#7A45E6"},{"m":"$5","say":"d","mean":"the distance between where we land and the tail","col":"#2A2140"},{"m":"$6","say":"turned by","mean":"in RotatE: multiply place by place, which turns the point","col":"#7A45E6"}],"words":[{"word":"score function","mean":"a rule that gives each fact a number: high means likely"},{"word":"TransE","mean":"head plus relation should land on the tail"},{"word":"corrupted fact","mean":"a true fact with one end swapped, so that it is wrong"},{"word":"margin γ","mean":"how much better the true fact has to be"},{"word":"contrastive loss","mean":"a loss that compares a true example with a wrong one"},{"word":"inverse relation","mean":"the same relation, read backward, like parent and child"},{"word":"composition","mean":"two relations in a row make a third one"},{"word":"symmetric relation","mean":"works both ways, like roommate"},{"word":"one-to-many","mean":"one head with several correct tails"},{"word":"TransR","mean":"move the points into the view of the relation, then add the arrow"},{"word":"DistMult","mean":"multiply head, relation and tail place by place, and add up"},{"word":"ComplEx","mean":"DistMult with complex numbers"},{"word":"complex conjugate","mean":"a complex number with the sign of its imaginary part changed"},{"word":"RotatE","mean":"the relation turns the head around a circle, onto the tail"},{"word":"antisymmetric relation","mean":"works one way only, like mother"}]};
LESSON(
  (() => {
    const arr = (S, a, b, col, q = 1, o = {}) =>
      S.link(
        { x: a[0], y: a[1], w: 2, h: 2, rad: 1 },
        { x: b[0], y: b[1], w: 2, h: 2, rad: 1 },
        { arrow: 1, w: 11, col, q, ...o },
      );
    return {
      id: "10.3",
      tex: {
        g: "\\t1{\\mathcal{L}}\\;=\\;\\max\\big(0,\\;\\t2{\\gamma}\\;+\\;\\t3{d_{\\mathrm{true}}}\\;-\\;\\t4{d_{\\mathrm{wrong}}}\\big)",
        o: "\\t1{f_r(h,t)}\\;=\\;\\t2{-}\\,\\lVert\\,\\t3{h}\\,\\t4{\\circ\\,r}\\;-\\;\\t5{t}\\,\\rVert",

        t: "\\t1{\\mathrm{score}}\\;\\t2{=}\\;\\t3{-}\\,\\t4{\\lVert}\\,\\t5{h}\\t2{+}\\t6{r}\\t2{-}\\t7{t}\\,\\t4{\\rVert}",
        m: "\\t1{\\mathrm{score}}\\;\\t2{=}\\;\\t3{\\sum_i}\\;\\t4{h_i}\\cdot\\t5{r_i}\\cdot\\t6{t_i}",
      },
      symbols: [
        { tex: "h", col: "#2456F5", say: "h", mean: "the embedding of the head" },
        { tex: "r", col: "#E0480E", say: "r", mean: "the embedding of the relation" },
        { tex: "t", col: "#7A45E6", say: "t", mean: "the embedding of the tail" },
        {
          tex: "\\lVert\\cdot\\rVert",
          col: "#D42A68",
          say: "length",
          mean: "the length of an arrow: how far apart two points are",
        },
        { tex: "\\gamma", col: "#7A45E6", say: "gamma", mean: "the margin: how much better the true fact has to be" },
        { tex: "d", col: "#2A2140", say: "d", mean: "the distance between where we land and the tail" },
        {
          tex: "\\circ",
          col: "#7A45E6",
          say: "turned by",
          mean: "in RotatE: multiply place by place, which turns the point",
        },
      ],
      scenes: [
        {
          name: "Facts as arrows",
          bg: "blue",
          open: {
            n: "10.3",
            t: "Four ways to|*fill the holes*",
            sub: "TransE, TransR, DistMult and ComplEx",
            size: 112,
          },
          dot: [985, 720, 0.8],
          chips: [["w1", "score function", "a rule that gives each fact a number: high means likely"]],
          say: [
            "[w1]How can a computer guess a missing fact? [a]Turn every thing into a point, and every relation into a move. Then a fact is a short journey: start at the head, follow the relation, and arrive at the tail.",
          ],
          draw(S) {
            const { P } = S,
              a = [1130, 560],
              b = [1430, 260];
            arr(S, S.lerp ? [a[0] + 44, a[1] - 41] : a, [b[0] - 52, b[1] + 49], P.yellow, S.q("a", 0.9, 2.6), {
              w: 14,
            });
            S.circ(...a, 56 * S.back(S.q("a", 0.5, 0.4)), P.sky, P.ink, 6);
            S.txt("h", ...a, { size: 54 * S.q("a", 0.5, 0.4) + 0.1, f: S.F.h });
            S.circ(...b, 56 * S.back(S.q("a", 0.5, 1)), P.lilac, P.ink, 6);
            S.txt("t", ...b, { size: 54 * S.q("a", 0.5, 1) + 0.1, f: S.F.h });
            S.pill("r", 1272, 418, { size: 52, q: S.q("a", 0.4, 3) });
          },
        },
        {
          name: "TransE: add an arrow",
          bg: "yellow",
          t: "TransE: *add an arrow*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "TransE", "head plus relation should land on the tail"]],
          say: [
            "[w1]The first way is TransE. [a]Put the head at one, two. [b]The relation is an arrow: two to the right, and one up. [c]We land at three, three. If the tail sits exactly there, the fact is probably true.",
            "[d]Now try another tail, at one, four. It is two point two four away from where we landed. That is a bad fit, so this fact is probably false.",
          ],
          draw(S) {
            const { P } = S,
              pt = (x, y) => [210 + x * 150, 745 - y * 105];
            for (let i = 0; i <= 5; i++) {
              S.poly([pt(i, 0), pt(i, 4.6)], { w: 3, col: "#E9E1F3" });
            }
            for (let j = 0; j <= 4; j++) S.poly([pt(0, j), pt(5, j)], { w: 3, col: "#E9E1F3" });
            S.poly([pt(0, 0), pt(5.1, 0)], { w: 6 });
            S.poly([pt(0, 0), pt(0, 4.7)], { w: 6 });
            const h = pt(1, 2),
              e = pt(3, 3),
              w = pt(1, 4);
            arr(S, [h[0] + 38, h[1] - 12], [e[0] - 38, e[1] + 13], P.orange, S.q("b", 0.8, 0.6));
            S.poly(
              [
                [e[0] - 32, e[1] - 12],
                [w[0] + 34, w[1] + 13],
              ],
              { w: 7, col: P.mp, dash: [4, 18], q: S.q("d", 0.7, 2) },
            );
            const c = (p, t, f, q) => {
              S.circ(...p, 36 * S.back(q), f, P.ink, 6);
              S.txt(t, p[0], p[1] + 2, { size: 38 * q + 0.1, f: S.F.h });
            };
            c(h, "h", P.sky, S.q("a", 0.5, 0.3));
            c(e, "t", P.lilac, S.q("c", 0.5, 0.4));
            c(w, "?", P.pink, S.q("d", 0.5, 0.5));
            S.list(
              [
                ["a", "head (1, 2)", P.blue, 1],
                ["b", "relation (2, 1)", P.orange, 1.6],
                ["c", "lands at (3, 3)", P.ml, 0.6],
                ["d", "2.24 away", P.mp, 4.5],
              ],
              1210,
              300,
              { dy: 98, size: 40 },
            );
          },
        },
        {
          name: "TransE in symbols",
          bg: "blue",
          t: "TransE, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "In symbols. [a]Head plus relation, minus tail, is the gap that is left. [b]The double bars measure its length. [c]The minus sign turns a small gap into a high score. The best score is zero.",
          ],
          draw(S) {
            const { P } = S;
            S.read("t", {
              x: 750,
              y: 440,
              z: 160,
              ly: 650,
              cols: { 1: P.mo, 4: P.mp, 5: P.mb, 6: P.mo, 7: P.ml },
              st: [
                ["a", [5, 6, 7], "the gap that is left", P.ink],
                ["b", [4], "how long is it?", P.mp],
                ["c", [3], "small gap, high score", P.orange],
              ],
            });
          },
        },
        {
          name: "How it learns",
          bg: "lilac",
          t: "How the points are *learned*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["a", "corrupted fact", "a true fact with one end swapped, so that it is wrong"],
            ["b", "margin γ", "how much better the true fact has to be"],
            ["c", "contrastive loss", "a loss that compares a true example with a wrong one"],
          ],
          say: [
            "Where do the points and arrows come from? They are learned. [a]Take a true fact, and break it: swap the tail for a random one. That is a corrupted fact.",
            "[b]The true fact should fit better, and by a safe distance, called the margin. [c]In symbols: the margin, plus the distance of the true fact, minus the distance of the wrong one. If that is below zero, the loss is zero, and nothing has to change.",
            "[d]Say the margin is one, and the true fact is off by zero point five. If the wrong one is off by two, all is well. [e]But if it is off by only zero point eight, the loss is zero point seven. So push the wrong one away, and pull the true one closer.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.6);
            S.show(1, ["b", -0.1], () => {
              [
                ["aspirin", "treats", "headache", 380, P.blue, 1, 0.8],
                ["aspirin", "treats", "baldness", 600, P.mp, "a", 1],
              ].forEach(([h, r, t, y, c, q, d]) => {
                const a = S.block(h, 340, y, 270, 110, { q: S.q(q, 0.5, d), size: 44 }),
                  b = S.block(t, 1000, y, 290, 110, {
                    q: S.q(q, 0.5, d + 0.3),
                    size: 44,
                    col: q === "a" ? "#FFE0EA" : "#DCEBFF",
                  });
                S.arrow(a, b, S.q(q, 0.5, d + 0.2), { col: c });
                S.pill(r, 660, y - 44, { size: 34, fill: c, q: S.q(q, 0.5, d + 0.4) });
                S.pill(q === "a" ? "wrong" : "true", 1290, y, { size: 38, fill: c, q: S.q(q, 0.5, d + 0.6) });
              });
            });
            if (S.on("b"))
              S.read("g", {
                cue: "b",
                x: 770,
                y: S.lerp(440, 330, u),
                z: S.lerp(116, 96, u),
                b: 1470,
                cols: { 1: P.mo, 2: P.ml, 3: P.mb, 4: P.mp },
                ly: 640,
                st: [
                  [["b", 2], [2], "the margin", P.ml],
                  ["c", null],
                  ["d", null],
                ],
              });
            S.lab("1 + 0.5 − 2 = −0.5, so the loss is 0", 740, 520, { size: 52, col: P.mb, q: S.q("d", 0.5, 4) });
            S.lab("1 + 0.5 − 0.8 = 0.7", 740, 650, { size: 52, col: P.mp, q: S.q("e", 0.5, 2) });
          },
        },
        {
          name: "What it cannot do",
          bg: "pink",
          t: "What TransE *cannot do*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "inverse relation", "the same relation, read backward, like parent and child"],
            ["w2", "composition", "two relations in a row make a third one"],
            ["a", "symmetric relation", "works both ways, like roommate"],
            ["b", "one-to-many", "one head with several correct tails"],
          ],
          say: [
            "TransE is simple, and good at many things. [w1]You can go backward, by turning the arrow around. [w2]You can chain relations: mother, then husband, gives father. Just add the arrows.",
            "But it has two weak spots. [a]One: relations that work both ways, like roommate. Ana plus the arrow must be Ben, and Ben plus the same arrow must be Ana. That only works if the arrow has length zero, and then Ana and Ben sit on the same point.",
            "[b]Two: one head with many tails. A teacher has many students. One arrow lands on one point, so all the students would have to be the same.",
          ],
          draw(S) {
            const { P } = S;
            S.show(1, "a", () => {
              const p = [
                [250, 640],
                [610, 640],
                [840, 340],
              ];
              arr(S, [p[0][0] + 75, 640], [p[1][0] - 75, 640], P.blue, S.q(1, 0.6, 7));
              arr(S, [p[1][0] + 45, p[1][1] - 62], [p[2][0] - 46, p[2][1] + 62], P.ml, S.q(1, 0.6, 8));
              arr(S, [p[0][0] + 62, p[0][1] - 42], [p[2][0] - 70, p[2][1] + 32], P.orange, S.q(1, 0.6, 9.5));
              p.forEach((q, i) => S.face(["eli", "dia", "ben"][i], ...q, 68 * S.back(S.q(1, 0.5, 5 + i * 0.3))));
              S.pill("mother", 430, 700, { size: 34, fill: P.blue, q: S.q(1, 0.4, 7.4) });
              S.pill("husband", 840, 520, { size: 34, fill: P.ml, q: S.q(1, 0.4, 8.4) });
              S.pill("father", 480, 440, { size: 34, q: S.q(1, 0.4, 10) });
            });
            S.show("a", "b", () => {
              const s = S.io(S.e("a", 8) / 2),
                d = S.lerp(190, 34, s);
              const a = [720 - d, 480],
                b = [720 + d, 480];
              if (d > 95) {
                arr(S, [a[0] + 74, 455], [b[0] - 74, 455], P.orange, S.q("a", 0.6, 1.5));
                arr(S, [b[0] - 74, 510], [a[0] + 74, 510], P.orange, S.q("a", 0.6, 4));
              }
              S.face("ana", ...a, 70);
              S.face("ben", ...b, 70);
              S.pill("roommate", 720, 340, { size: 42, q: S.q("a", 0.5, 1) });
              S.pill("the same point?", 720, 640, { size: 42, fill: P.mp, q: S.q("a", 0.5, 10) });
            });
            if (S.on("b")) {
              const T = ["ben", "cal", "eli"],
                s = S.io(S.e("b", 5.5) / 1.4);
              S.face("zoe", 300, 480, 84 * S.back(S.q("b", 0.5, 0.35)));
              T.forEach((f, i) => {
                const p = [S.lerp(900, 900 + (i - 1) * 24, s), S.lerp(300 + i * 180, 480 + (i - 1) * 14, s)];
                arr(
                  S,
                  [390, 480 + (p[1] - 480) * 0.14],
                  [p[0] - 78, 480 + (p[1] - 480) * 0.86],
                  P.orange,
                  S.q("b", 0.5, 1.6 + i * 0.5),
                );
                S.face(f, ...p, 68 * S.back(S.q("b", 0.5, 0.6 + i * 0.12)));
              });
              S.pill("teaches", 590, 360, { size: 40, q: S.q("b", 0.4, 1.6) });
            }
          },
        },
        {
          name: "TransR: change the view first",
          bg: "lilac",
          t: "TransR: *change the view first*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "TransR", "move the points into the view of the relation, then add the arrow"]],
          say: [
            "[w1]The second way, TransR, fixes both. [a]Every relation gets its own view of the world. It is a matrix, that moves all the points into a new space. [b]In that view, the students may fall on the same spot, while they stay different people in the real space.",
            "[c]The price: a big matrix for each relation. And chains get harder, because each relation lives in a space of its own.",
          ],
          draw(S) {
            const { P } = S,
              m = S.q("b", 1, 0.5);
            S.rr(140, 250, 470, 460, 30);
            S.fill("#EEF6FF", P.ink, 5);
            S.lab("things", 375, 665, { size: 36, col: P.mg });
            S.at(
              1060,
              480,
              () => {
                S.rr(-235, -230, 470, 460, 30);
                S.fill("#FFF3E0", P.ink, 5);
                S.lab('"teaches" view', 0, 185, { size: 36, col: P.mg });
              },
              { k: S.back(S.q("a", 0.6, 0.4)) },
            );
            S.link(
              { x: 375, y: 480, w: 470, h: 460, rad: 30 },
              { x: 1060, y: 480, w: 470, h: 460, rad: 30 },
              { arrow: 1, w: 11, q: S.q("a", 0.5, 1.2) },
            );
            S.pill("M", 718, 420, { size: 42, fill: P.ink, q: S.q("a", 0.4, 1.6) });
            S.face("zoe", 215, 440, 52);
            [
              ["ben", 500, 320],
              ["cal", 420, 460],
              ["eli", 520, 580],
            ].forEach(([f, x, y], i) => S.face(f, x, y, 46));
            if (S.on("a", 2)) {
              const h = [920, 520],
                t = [1190, 400];
              arr(S, [h[0] + 50, h[1] - 22], [t[0] - 60, t[1] + 27], P.orange, S.q("b", 0.6, 2.4));
              S.face("zoe", ...h, 48 * S.back(S.q("a", 0.5, 2)));
              [
                ["ben", -60, -70],
                ["cal", -40, 80],
                ["eli", 40, 130],
              ].forEach(([f, x, y], i) =>
                S.face(
                  f,
                  t[0] + S.lerp(x, (i - 1) * 13, m),
                  t[1] + S.lerp(y, (i - 1) * 7, m),
                  42 * S.back(S.q("a", 0.5, 2.2 + i * 0.2)),
                ),
              );
            }
          },
        },
        {
          name: "DistMult: multiply",
          bg: "blue",
          t: "DistMult: *multiply*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "DistMult", "multiply head, relation and tail place by place, and add up"]],
          say: [
            "[w1]The third way, DistMult, does not move. It multiplies. [a]Take the head, the relation, and the tail, [b]multiply them place by place, and add. A big number means a likely fact.",
            "[c]For example: one times two times three is six, two times one times one is two. Together, eight.",
            "[d]But swap the head and the tail, and you get the same number. So DistMult is perfect for roommate, but it cannot understand mother. If you are my mother, I am not yours.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("m", {
              x: 750,
              y: S.lerp(440, 345, u),
              z: S.lerp(165, 96, u),
              ly: S.lerp(660, 480, u),
              cols: { 1: P.mo, 3: P.mp, 4: P.mb, 5: P.mo, 6: P.ml },
              st: [
                ["a", [4, 5, 6], "head, relation, tail", P.ink],
                ["b", [3], "add it all up", P.mp],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              const sw = S.io(S.e("d", 1.2) / 0.8);
              [
                [["1", "2"], P.sky, 300],
                [["2", "1"], P.orange, 520],
                [["3", "1"], P.lilac, 740],
              ].forEach(([v, c, x], i) => {
                const X = i === 1 ? x : S.lerp(x, i ? 300 : 740, sw);
                S.vec([0.7, 0.7], X, 620 - (i === 1 ? 0 : Math.sin(sw * S.PI) * (i ? -1 : 1) * 70), {
                  w: 84,
                  h: 84,
                  num: v,
                  size: 42,
                  col: c,
                  q: S.q("c", 0.4, 0.4 + i * 0.2),
                });
              });
              [410, 630].forEach((x, i) => S.lab("×", x, 620, { size: 56, q: S.q("c", 0.4, 0.8 + i * 0.2) }));
              S.lab("= 6 + 2 =", 900, 620, { size: 48, q: S.q("c", 0.4, 3) });
              S.pill("8", 1060, 620, { size: 60, q: S.q("c", 0.5, 7.4) });
              S.pill("still 8", 1090, 730, { size: 40, fill: P.mp, q: S.q("d", 0.5, 2.4) });
            }
          },
        },
        {
          name: "ComplEx: a small twist",
          bg: "yellow",
          t: "ComplEx: *a small twist*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "ComplEx", "DistMult with complex numbers"],
            ["w2", "complex conjugate", "a complex number with the sign of its imaginary part changed"],
          ],
          say: [
            "[w1]The fourth way, ComplEx, is DistMult with complex numbers. [a]A complex number has two parts, a real one, and an imaginary one. You can see it as a point in a plane.",
            "[b]Before we multiply, we flip the tail: [w2]we change the sign of its imaginary part. Because only the tail is flipped, swapping head and tail now gives a different score. Take a head of one, and let the relation and the tail both be i. Forward, the score is plus one. Backward, it is minus one. [c]So it can say: she is my mother, and I am not hers. It is still not made for chains.",
          ],
          draw(S) {
            const { P } = S,
              o = [430, 500],
              f = S.io(S.e("b", 1.6) / 1);
            S.poly(
              [
                [190, 500],
                [690, 500],
              ],
              { w: 6 },
            );
            S.poly(
              [
                [430, 270],
                [430, 740],
              ],
              { w: 6 },
            );
            S.lab("real", 640, 545, { size: 34, col: P.mg });
            S.lab("imaginary", 545, 285, { size: 34, col: P.mg });
            const y = S.lerp(-130, 130, f);
            S.poly([o, [430, 500 + y]], { w: 12, col: P.ml, q: S.q("a", 0.6, 2.4) });
            S.circ(430, 500 - 130, 22 * S.back(S.q("b", 0.4, 1.4)), "#E6DCFA", P.mg, 5);
            S.circ(430, 500 + y, 30 * S.back(S.q("a", 0.5, 3)), P.lilac, P.ink, 6);
            S.flip(
              [
                ["a", "tail = i"],
                [["b", 2.4], "tail = −i"],
              ],
              (T) => S.pill(T, 590, 500 + y, { size: 36, fill: P.ml, q: S.q("a", 0.4, 3.2) }),
            );
            S.pill("head to tail: +1", 1100, 420, { size: 46, fill: P.blue, q: S.q("b", 0.5, 14.5) });
            S.pill("h = 1,  r = i,  t = i", 1100, 300, { size: 42, fill: P.ink, q: S.q("b", 0.5, 10) });
            S.pill("tail to head: −1", 1100, 530, { size: 46, fill: P.mp, q: S.q("b", 0.5, 16.5) });
          },
        },
        {
          name: "RotatE: turn",
          bg: "blue",
          t: "RotatE: *turn* the head",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["r", "RotatE", "the relation turns the head around a circle, onto the tail"]],
          say: [
            "The [r]fifth way is called RotatE. It uses complex numbers, too. [a]Here, the relation is a turn. Take the head, turn it by some angle, and you should land on the tail. [b]The score is minus the distance that is left.",
            "[c]Turn by half a circle, twice, and you are back where you started. So it can do roommate. [d]And two turns, one after the other, are again one turn. So it can do chains, too.",
            "[e]But one head and one turn still lead to one place only. So one to many stays a problem, just as in TransE.",
          ],
          draw(S) {
            const { P } = S,
              o = [430, 520],
              R = 215,
              at = (a) => [o[0] + Math.cos(a) * R, o[1] - Math.sin(a) * R],
              D = S.PI / 180,
              g = S.key(
                [
                  [1, 20],
                  [["a", 2.6], 110],
                  [["c", 0.1], 20],
                  [["c", 1], 200],
                  [["c", 2.4], 380],
                  [["d", 0.4], 380],
                  [["d", 1.2], 430],
                  [["d", 2.4], 500],
                ],
                1,
              );
            S.circ(o[0], o[1], R * S.back(S.q(1, 0.6, 0.4)), null, "#D9D2E4", 6);
            S.circ(o[0], o[1], 9, P.ink);
            const arc = (a, b, c) =>
              S.poly(
                Array.from({ length: 41 }, (_, i) => {
                  const t = S.lerp(a, b, i / 40) * D;
                  return [o[0] + Math.cos(t) * (R - 45), o[1] - Math.sin(t) * (R - 45)];
                }),
                { col: c, w: 9 },
              );
            const A = S.on("d") ? 1 - S.q("d", 0.3) : 1;
            if (S.on("a") && !S.on("d", 0.3) && g > 21) S.fade(A, () => arc(20, g, P.ml));
            if (S.on("d", 0.3) && g > 381) arc(380, g, P.ml);
            S.show("a", "c", () => {
              const t = at(110 * D);
              S.circ(...t, 60 * S.back(S.q("a", 0.5, 1.2)), P.yellow, P.ink, 6);
              S.pill("t", t[0] - 95, t[1], { size: 40, fill: P.yellow, q: S.q("a", 0.5, 1.3) });
            });
            const h = at(20 * D),
              m = at(g * D);
            S.fade(0.35, () => S.circ(...h, 38, P.orange, P.ink, 5));
            S.circ(...m, 38 * S.back(S.q(1, 0.5, 0.7)), P.orange, P.ink, 6);
            S.txt("h", m[0], m[1] - 1, { size: 42, f: S.F.h, col: P.white, a: S.q(1, 0.4, 0.8) });
            if (S.on("b"))
              S.eq("o", 1085, 330, 60, {
                cols: { 1: P.mo, 3: P.mo, 4: P.ml, 5: P.my },
                q: (k) => S.q("b", 0.5, 0.1 + k * 0.1),
              });
            S.list(
              [
                ["c", "both ways: yes", P.blue, 3.4],
                ["d", "chains: yes", P.blue, 3.4],
                ["e", "one to many: no", P.mp, 2.6],
              ],
              1060,
              460,
              { dy: 100, size: 42 },
            );
          },
        },
        {
          name: "Which one to choose?",
          bg: "pink",
          t: "Which one *to choose?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.55],
          chips: [["b", "antisymmetric relation", "works one way only, like mother"]],
          say: [
            "Here they are, side by side. [a]Both ways, like roommate: TransE cannot. [b]One way only, like mother: DistMult cannot. [c]Going backward: DistMult cannot. [d]Chains: TransE and RotatE do it naturally. [e]One to many: TransE and RotatE cannot.",
            "No model wins everywhere. Try TransE first, as a quick test. If your graph has many two way relations, move on to a stronger one, such as ComplEx.",
          ],
          draw(S) {
            const { P } = S;
            const R = [
              ["both ways", "a", [0, 1, 1, 1, 1]],
              ["one way", "b", [1, 1, 0, 1, 1]],
              ["backward", "c", [1, 1, 0, 1, 1]],
              ["chains", "d", [1, 2, 0, 0, 1]],
              ["one to many", "e", [0, 1, 1, 1, 0]],
            ];
            ["TransE", "TransR", "DistMult", "ComplEx", "RotatE"].forEach((t, j) =>
              S.lab(t, 505 + j * 184, 265, { size: 38, q: S.q(1, 0.4, 0.6 + j * 0.15) }),
            );
            R.forEach(([n, c, v], i) => {
              const y = 355 + i * 92;
              S.lab(n, 255, y, { size: 40, q: S.q(c, 0.4, 0.1) });
              v.forEach((k, j) => {
                const q = S.q(c, 0.4, 0.4 + j * 0.15);
                S.at(
                  505 + j * 184,
                  y,
                  () => {
                    S.rr(-76, -36, 152, 72, 18);
                    S.fill(k === 2 ? "#FFF0C2" : k ? "#DCEBFF" : "#FFE0EA", P.ink, 5);
                    if (k === 2) S.txt("hard", 0, 0, { size: 34, f: S.F.h });
                    else if (k) S.ico("check", 0, 0, 24);
                    else S.ico("cross", 0, 0, 22);
                  },
                  { k: S.back(q), a: S.cl(q * 3) },
                );
              });
            });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "TransE: head plus relation lands on the tail",
            "TransR changes the view first. DistMult multiplies. ComplEx flips. RotatE turns",
            "Each one can express some relations and not others, so look at your graph first",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]In TransE, head plus relation lands on the tail. [b]TransR changes the view first, DistMult multiplies, ComplEx flips the tail, and RotatE turns the head. [c]Each one can express some relations and not others, so look at your graph first.",
          ],
        },
      ],
    };
  })(),
);
