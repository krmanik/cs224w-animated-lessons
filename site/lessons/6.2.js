(window.BUILD=window.BUILD||{})["6.2"]={"say":["Before we build networks for graphs, let us refresh how any neural network learns. There are only a few ideas: a guess, a mistake, and a small correction. Then repeat, many times.","Take a photo of a digit. It is really a three. The model looks at it, and gives a chance to each digit. For three, it says forty percent.","How bad is that? We take minus the logarithm of the chance it gave to the right answer. That gives zero point nine two. This is called the cross entropy loss.","If the model were ninety percent sure of the right answer, the loss would be only zero point one one. If it gave the right answer only ten percent, the loss would be two point three. So the loss is small when the model is right, and sure.","Which digit is it? The answer is one of ten labels. That is called classification, and cross entropy is the usual loss.","Sometimes the answer is a number, like the price of a house, or the travel time. That is called regression. Then we take the difference, and square it. That is the L2 loss. Say the truth is five, and the guess is three. The difference is two, so the loss is four. If the guess is right, the loss is zero.","Here is that idea in symbols. *y* is the true answer. *f(x)* is the guess for the input *x*. The curly L is the loss. It compares the two.","And theta stands for all the numbers inside the model. Learning means: pick the numbers that make the loss as small as possible.","How do we find those numbers? Think of the loss as a landscape. We stand somewhere on a slope, and we want to get to the valley. The gradient tells us which way is up, and how steep it is. So we take a step the other way.","Here is a tiny model with one number, w. It guesses w times two, and the answer should be six. We start with w equal to one. The guess is two, and the loss is four squared, sixteen.","After one step, w is two point six, and the loss is zero point six four. After another, w is two point nine two. The loss is almost zero. The best value is three.","One step, in symbols. This upside down triangle, with the loss, is the gradient: which way is uphill, for every number in the model. The minus sign turns us downhill. Eta is the learning rate, the size of the step. Too small, and it takes forever. Too big, and you jump over the valley. Then replace the old numbers by the new ones, and repeat. Smarter versions, like Adam, also adjust the size of the step by themselves.","Real data sets have millions of examples. Using all of them for every step is too slow. So we take a small random handful, called a batch, make one step, and take the next handful. This is stochastic gradient descent.","When every example has been used once, we call it one epoch. Here, twenty examples in batches of five make four steps per epoch.","And when do we stop? We keep some examples aside, and never train on them. When the results on those stop getting better, training is over.","What is inside the model? Layers. One layer multiplies the input by a table of numbers, and adds them up. Here, the input is one and two. The first output is one times one, minus one times two. That is minus one. The second is two times one, plus one times two. That is four.","Then comes a bend, called ReLU. It turns every negative number into zero, and keeps the rest. So we get zero, and four. Another classic bend is the sigmoid. It squeezes every number into the range from zero to one.","Why bend at all? Without it, two layers melt into one. Times two, and then times three, is just times six. The bend is what makes deep networks powerful.","So one layer looks like this. Take the numbers that come in, *x* of layer *l*. Multiply by the weights, *W*. Add the bias, *b*, a small shift. Then bend, with sigma. Out come the numbers for the next layer. Stack a few of these, and you have a multi layer perceptron, an M L P.","One question is left. There may be millions of weights. How do we know which way to change each one?","First, run forward. The numbers flow through the layers, and we get the loss. Then run backward. Every layer passes its share of the blame to the layer before. This is back propagation. It is the chain rule from school, used again and again.","Now every weight knows its own slope, and we take one step downhill. Libraries do this part for you.","Three things to remember. The loss says how wrong the guess is, and learning makes it smaller. We take small steps downhill, one small batch at a time. A layer multiplies, adds, and bends. And the blame flows backward, so every weight knows how to change."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.4637],["b",0,0.8659]],"g1":0},{"g0":1,"cues":[["w1",1,0],["a",1,0.3431],["b",2,0],["w2",2,0.7595],["c",3,0],["d",3,0.4286]],"g1":3},{"g0":4,"cues":[["a",4,0.1597],["b",5,0.2638],["c",5,0.3518],["d",5,0.5733]],"g1":5},{"g0":6,"cues":[["a",6,0.2239],["b",6,0.3881],["c",6,0.6642],["d",7,0],["w1",7,0.4297]],"g1":7},{"g0":8,"cues":[["a",8,0.2896],["w1",8,0.5837],["w2",8,0.8552],["b",9,0],["c",10,0],["d",10,0.4506]],"g1":10},{"g0":11,"cues":[["a",11,0.0523],["b",11,0.3159],["c",11,0.3967],["d",11,0.6817],["w1",11,0.8195]],"g1":11},{"g0":12,"cues":[["a",12,0.4055],["w1",12,0.8341],["b",13,0],["c",13,0.4766]],"g1":14},{"g0":15,"cues":[["a",15,0.1236],["b",16,0],["w1",16,0.5607],["c",17,0]],"g1":17},{"g0":18,"cues":[["a",18,0.1115],["b",18,0.2788],["c",18,0.3829],["d",18,0.5019],["e",18,0.5874],["w1",18,0.7398]],"g1":18},{"g0":19,"cues":[["a",20,0],["b",20,0.3237],["w1",20,0.6639],["w2",20,0.7718],["c",21,0]],"g1":21},{"g0":22,"cues":[["a",22,0.102],["b",22,0.3725],["c",22,0.5961]],"g1":22}],"glyphs":["M62 -22T47 -22T32 -11Q32 -1 56 24T83 55Q113 96 138 172T180 320T234 473T323 609Q364 649 419 677T531 705Q559 705 578 696T604 671T615 645T618 623V611Q618 582 615 571T598 548Q581 531 558 520T518 509Q503 509 503 520Q503 523 505 536T507 560Q507 590 494 610T452 630Q423 630 410 617Q367 578 333 492T271 301T233 170Q211 123 204 112L198 103L224 102Q281 102 369 79T509 52H523Q535 64 544 87T579 128Q616 152 641 152Q656 152 656 142Q656 101 588 40T433 -22Q381 -22 289 1T156 28L141 29L131 20Q111 0 87 -11Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M21 287Q21 301 36 335T84 406T158 442Q199 442 224 419T250 355Q248 336 247 334Q247 331 231 288T198 191T182 105Q182 62 196 45T238 27Q261 27 281 38T312 61T339 94Q339 95 344 114T358 173T377 247Q415 397 419 404Q432 431 462 431Q475 431 483 424T494 412T496 403Q496 390 447 193T391 -23Q363 -106 294 -155T156 -205Q111 -205 77 -183T43 -117Q43 -95 50 -80T69 -58T89 -48T106 -45Q150 -45 150 -87Q150 -107 138 -122T115 -142T102 -147L99 -148Q101 -153 118 -160T152 -167H160Q177 -167 186 -165Q219 -156 247 -127T290 -65T313 -9T321 21L315 17Q309 13 296 6T270 -6Q250 -11 231 -11Q185 -11 150 11T104 82Q103 89 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M118 -162Q120 -162 124 -164T135 -167T147 -168Q160 -168 171 -155T187 -126Q197 -99 221 27T267 267T289 382V385H242Q195 385 192 387Q188 390 188 397L195 425Q197 430 203 430T250 431Q298 431 298 432Q298 434 307 482T319 540Q356 705 465 705Q502 703 526 683T550 630Q550 594 529 578T487 561Q443 561 443 603Q443 622 454 636T478 657L487 662Q471 668 457 668Q445 668 434 658T419 630Q412 601 403 552T387 469T380 433Q380 431 435 431Q480 431 487 430T498 424Q499 420 496 407T491 391Q489 386 482 386T428 385H372L349 263Q301 15 282 -47Q255 -132 212 -173Q175 -205 139 -205Q107 -205 81 -186T55 -132Q55 -95 76 -78T118 -61Q162 -61 162 -103Q162 -122 151 -136T127 -157L118 -162Z","M52 289Q59 331 106 386T222 442Q257 442 286 424T329 379Q371 442 430 442Q467 442 494 420T522 361Q522 332 508 314T481 292T458 288Q439 288 427 299T415 328Q415 374 465 391Q454 404 425 404Q412 404 406 402Q368 386 350 336Q290 115 290 78Q290 50 306 38T341 26Q378 26 414 59T463 140Q466 150 469 151T485 153H489Q504 153 504 145Q504 144 502 134Q486 77 440 33T333 -11Q263 -11 227 52Q186 -10 133 -10H127Q78 -10 57 16T35 71Q35 103 54 123T99 143Q142 143 142 101Q142 81 130 66T107 46T94 41L91 40Q91 39 97 36T113 29T132 26Q168 26 194 71Q203 87 217 139T245 247T261 313Q266 340 266 352Q266 380 251 392T217 404Q177 404 142 372T93 290Q91 281 88 280T72 278H58Q52 284 52 289Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M109 429Q82 429 66 447T50 491Q50 562 103 614T235 666Q326 666 387 610T449 465Q449 422 429 383T381 315T301 241Q265 210 201 149L142 93L218 92Q375 92 385 97Q392 99 409 186V189H449V186Q448 183 436 95T421 3V0H50V19V31Q50 38 56 46T86 81Q115 113 136 137Q145 147 170 174T204 211T233 244T261 278T284 308T305 340T320 369T333 401T340 431T343 464Q343 527 309 573T212 619Q179 619 154 602T119 569T109 550Q109 549 114 549Q132 549 151 535T170 489Q170 464 154 447T109 429Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q351 442 364 440T387 434T406 426T421 417T432 406T441 395T448 384T452 374T455 366L457 361L460 365Q463 369 466 373T475 384T488 397T503 410T523 422T546 432T572 439T603 442Q729 442 740 329Q741 322 741 190V104Q741 66 743 59T754 49Q775 46 803 46H819V0H811L788 1Q764 2 737 2T699 3Q596 3 587 0H579V46H595Q656 46 656 62Q657 64 657 200Q656 335 655 343Q649 371 635 385T611 402T585 404Q540 404 506 370Q479 343 472 315T464 232V168V108Q464 78 465 68T468 55T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M69 609Q69 637 87 653T131 669Q154 667 171 652T188 609Q188 579 171 564T129 549Q104 549 87 564T69 609ZM247 0Q232 3 143 3Q132 3 106 3T56 1L34 0H26V46H42Q70 46 91 49Q100 53 102 60T104 102V205V293Q104 345 102 359T88 378Q74 385 41 385H30V408Q30 431 32 431L42 432Q52 433 70 434T106 436Q123 437 142 438T171 441T182 442H185V62Q190 52 197 50T232 46H255V0H247Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M56 340Q56 423 86 494T164 610T270 680T388 705Q521 705 621 601T722 341Q722 260 693 191T617 75T510 4T388 -22T267 3T160 74T85 189T56 340ZM610 339Q610 428 590 495T535 598T463 651T384 668Q332 668 289 638T221 566Q168 485 168 339Q168 274 176 235Q189 158 228 105T324 28Q356 16 388 16Q415 16 442 24T501 54T555 111T594 205T610 339ZM223 263V422H263V388H514V422H554V263H514V297H263V263H223Z","M152 251Q152 646 388 850H416Q422 844 422 841Q422 837 403 816T357 753T302 649T255 482T236 250Q236 124 255 19T301 -147T356 -251T403 -315T422 -340Q422 -343 416 -349H388Q359 -325 332 -296T271 -213T212 -97T170 56T152 251Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z","M305 251Q305 -145 69 -349H56Q43 -349 39 -347T35 -338Q37 -333 60 -307T108 -239T160 -136T204 27T221 250T204 473T160 636T108 740T60 807T35 839Q35 850 50 850H56H69Q197 743 256 566Q305 425 305 251Z","M944 261T944 250T929 230H165Q167 228 182 216T211 189T244 152T277 96T303 25Q308 7 308 0Q308 -11 288 -11Q281 -11 278 -11T272 -7T267 2T263 21Q245 94 195 151T73 236Q58 242 55 247Q55 254 59 257T73 264Q121 283 158 314T215 375T247 434T264 480L267 497Q269 503 270 505T275 509T288 511Q308 511 308 500Q308 493 303 475Q293 438 278 406T246 352T215 315T185 287T165 270H929Q944 261 944 250Z","M21 287Q22 290 23 295T28 317T38 348T53 381T73 411T99 433T132 442Q156 442 175 435T205 417T221 395T229 376L231 369Q231 367 232 367L243 378Q304 442 382 442Q436 442 469 415T503 336V326Q503 302 439 53Q381 -182 377 -189Q364 -216 332 -216Q319 -216 310 -208T299 -186Q299 -177 358 57L420 307Q423 322 423 345Q423 404 379 404H374Q288 404 229 303L222 291L189 157Q156 26 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 114 189T154 366Q154 405 128 405Q107 405 92 377T68 316T57 280Q55 278 41 278H27Q21 284 21 287Z","M46 676Q46 679 51 683H781Q786 679 786 676Q786 674 617 326T444 -26Q439 -33 416 -33T388 -26Q385 -22 216 326T46 676ZM697 596Q697 597 445 597T193 596Q195 591 319 336T445 80L697 596Z","M117 59Q117 26 142 26Q179 26 205 131Q211 151 215 152Q217 153 225 153H229Q238 153 241 153T246 151T248 144Q247 138 245 128T234 90T214 43T183 6T137 -11Q101 -11 70 11T38 85Q38 97 39 102L104 360Q167 615 167 623Q167 626 166 628T162 632T157 634T149 635T141 636T132 637T122 637Q112 637 109 637T101 638T95 641T94 647Q94 649 96 661Q101 680 107 682T179 688Q194 689 213 690T243 693T254 694Q266 694 266 686Q266 675 193 386T118 83Q118 81 118 75T117 65V59Z","M56 237T56 250T70 270H369V420L370 570Q380 583 389 583Q402 583 409 568V270H707Q722 262 722 250T707 230H409V-68Q401 -82 391 -82H389H387Q375 -82 369 -68V230H70Q56 237 56 250Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M184 -11Q116 -11 74 34T31 147Q31 247 104 333T274 430Q275 431 414 431H552Q553 430 555 429T559 427T562 425T565 422T567 420T569 416T570 412T571 407T572 401Q572 357 507 357Q500 357 490 357T476 358H416L421 348Q439 310 439 263Q439 153 359 71T184 -11ZM361 278Q361 358 276 358Q152 358 115 184Q114 180 114 178Q106 141 106 117Q106 67 131 47T188 26Q242 26 287 73Q316 103 334 153T356 233T361 278Z","M436 683Q450 683 486 682T553 680Q604 680 638 681T677 682Q695 682 695 674Q695 670 692 659Q687 641 683 639T661 637Q636 636 621 632T600 624T597 615Q597 603 613 377T629 138L631 141Q633 144 637 151T649 170T666 200T690 241T720 295T759 362Q863 546 877 572T892 604Q892 619 873 628T831 637Q817 637 817 647Q817 650 819 660Q823 676 825 679T839 682Q842 682 856 682T895 682T949 681Q1015 681 1034 683Q1048 683 1048 672Q1048 666 1045 655T1038 640T1028 637Q1006 637 988 631T958 617T939 600T927 584L923 578L754 282Q586 -14 585 -15Q579 -22 561 -22Q546 -22 542 -17Q539 -14 523 229T506 480L494 462Q472 425 366 239Q222 -13 220 -15T215 -19Q210 -22 197 -22Q178 -22 176 -15Q176 -12 154 304T131 622Q129 631 121 633T82 637H58Q51 644 51 648Q52 671 64 683H76Q118 680 176 680Q301 680 313 683H323Q329 677 329 674T327 656Q322 641 318 637H297Q236 634 232 620Q262 160 266 136L501 550L499 587Q496 629 489 632Q483 636 447 637Q428 637 422 639T416 648Q416 650 418 660Q419 664 420 669T421 676T424 680T428 682T436 683Z","M73 647Q73 657 77 670T89 683Q90 683 161 688T234 694Q246 694 246 685T212 542Q204 508 195 472T180 418L176 399Q176 396 182 402Q231 442 283 442Q345 442 383 396T422 280Q422 169 343 79T173 -11Q123 -11 82 27T40 150V159Q40 180 48 217T97 414Q147 611 147 623T109 637Q104 637 101 637H96Q86 637 83 637T76 640T73 647ZM336 325V331Q336 405 275 405Q258 405 240 397T207 376T181 352T163 330L157 322L136 236Q114 150 114 114Q114 66 138 42Q154 26 178 26Q211 26 245 58Q270 81 285 114T318 219Q336 291 336 325Z"],"math":{"r2":{"w":7.407,"h":0.884,"d":0.25,"p":[[0,1,1,0,0,1,0,0,656],[1,1,1,1246,0,2,0,0,722],[2,1,1,2580,0,3,0,0,333],[3,1,1,2969,0,4,0,0,496],[4,1,1,3681,0,3,0,0,694],[5,1,1,4681,0,5,0,0,550],[2,1,1,5231,0,5,0,0,333],[6,1,1,5620,0,5,0,0,522],[7,1,1,6192,0,5,0,0,294],[7,1,1,6581,0,3,0,0,294],[8,0.707,0.707,7003,413,3,0,0,449]],"b":{"1":[32,-22,656,705],"2":[1302,133,1968,367],"3":[2674,-250,7320,884],"4":[2990,-205,3465,442],"5":[4736,-250,6486,750],"all":[32,-250,7320,884]}},"l":{"w":7.164,"h":0.85,"d":0.781,"p":[[9,1,1,0,0,1,0,0,819],[10,1,1,833,0,1,0,0,255],[11,1,1,1111,0,1,0,0,542],[12,0.707,0.707,558,-665,1,0,0,722],[0,1,1,2390,0,2,0,0,656],[13,1,1,3080,0,0,0,0,422],[3,1,1,3538,0,3,0,0,496],[14,1,1,4195,0,0,0,0,210],[5,1,1,4806,0,4,0,0,550],[2,1,1,5356,0,4,0,0,333],[6,1,1,5745,0,4,0,0,522],[7,1,1,6317,0,4,0,0,294],[15,1,1,6706,0,0,0,0,305]],"b":{"0":[3232,-349,7011,850],"1":[25,-681,1653,669],"2":[2422,-22,3046,705],"3":[3559,-205,4034,442],"4":[4861,-250,6611,750],"all":[25,-681,7011,850]}},"g":{"w":7.744,"h":0.705,"d":0.216,"p":[[12,1,1,0,0,1,0,0,722],[16,1,1,1334,0,2,0,0,944],[12,1,1,2890,0,1,0,0,722],[4,1,1,4168,0,3,0,0,694],[17,1,1,5446,0,4,0,0,503],[18,1,1,6221,0,5,0,0,786],[0,1,1,7054,0,5,0,0,656]],"b":{"1":[56,-22,3612,705],"2":[1389,-11,2278,511],"3":[4252,230,4862,270],"4":[5467,-216,5949,442],"5":[6267,-33,7710,705],"all":[56,-216,7710,705]}},"n":{"w":11.018,"h":0.943,"d":0.349,"p":[[6,1,1,0,0,1,0,0,522],[2,0.707,0.707,605,413,1,0,0,333],[19,0.707,0.707,880,413,1,0,0,266],[20,0.707,0.707,1091,413,1,0,0,722],[21,0.707,0.707,1641,413,1,0,0,427],[7,0.707,0.707,1994,413,1,0,0,294],[1,1,1,2875,0,2,0,0,722],[22,1,1,4209,0,3,0,0,572],[13,1,1,4780,0,0,0,0,422],[23,1,1,5238,0,4,0,0,1048],[19,0.707,0.707,6215,-150,4,0,0,266],[6,1,1,6643,0,5,0,0,522],[2,0.707,0.707,7248,413,5,0,0,333],[19,0.707,0.707,7523,413,5,0,0,266],[7,0.707,0.707,7734,413,5,0,0,294],[20,1,1,8559,0,2,0,0,722],[24,1,1,9837,0,6,0,0,422],[19,0.707,0.707,10299,-150,6,0,0,266],[15,1,1,10560,0,0,0,0,305]],"b":{"0":[4932,-349,10865,850],"1":[35,-11,2202,943],"2":[2931,-82,9281,583],"3":[4240,-11,4781,431],"4":[5289,-158,6403,683],"5":[6678,-11,7941,943],"6":[9877,-158,10487,694],"all":[35,-349,10865,943]}},"$0":{"w":0.572,"h":0.442,"d":0.011,"p":[[6,1,1,0,0,0,0,0,522]],"b":{"0":[35,-11,522,442],"all":[35,-11,522,442]}},"$1":{"w":1.9,"h":0.75,"d":0.25,"p":[[5,1,1,0,0,0,0,0,550],[2,1,1,550,0,0,0,0,333],[6,1,1,939,0,0,0,0,522],[7,1,1,1511,0,0,0,0,294]],"b":{"0":[55,-250,1805,750],"all":[55,-250,1805,750]}},"$2":{"w":0.49,"h":0.442,"d":0.205,"p":[[3,1,1,0,0,0,0,0,496]],"b":{"0":[21,-205,496,442],"all":[21,-205,496,442]}},"$3":{"w":0.69,"h":0.705,"d":0.022,"p":[[0,1,1,0,0,0,0,0,656]],"b":{"0":[32,-22,656,705],"all":[32,-22,656,705]}},"$4":{"w":0.778,"h":0.705,"d":0.022,"p":[[12,1,1,0,0,0,0,0,722]],"b":{"0":[56,-22,722,705],"all":[56,-22,722,705]}},"$5":{"w":1.523,"h":0.705,"d":0.033,"p":[[18,1,1,0,0,0,0,0,786],[0,1,1,833,0,0,0,0,656]],"b":{"0":[46,-33,1489,705],"all":[46,-33,1489,705]}},"$6":{"w":0.497,"h":0.442,"d":0.216,"p":[[17,1,1,0,0,0,0,0,503]],"b":{"0":[21,-216,503,442],"all":[21,-216,503,442]}},"$7":{"w":0.571,"h":0.431,"d":0.011,"p":[[22,1,1,0,0,0,0,0,572]],"b":{"0":[31,-11,572,431],"all":[31,-11,572,431]}},"$8":{"w":2.572,"h":0.694,"d":0.194,"p":[[23,1,1,0,0,0,0,0,1048],[19,0.707,0.707,977,-150,0,0,0,266],[14,1,1,1238,0,0,0,0,210],[24,1,1,1849,0,0,0,0,422],[19,0.707,0.707,2311,-150,0,0,0,266]],"b":{"0":[51,-194,2499,694],"all":[51,-194,2499,694]}}},"symbols":[{"m":"$0","say":"x","mean":"the input","col":"#2456F5"},{"m":"$1","say":"f of x","mean":"the guess of the model","col":"#7A45E6"},{"m":"$2","say":"y","mean":"the true answer","col":"#E0480E"},{"m":"$3","say":"the loss","mean":"one number that says how wrong the guess is","col":"#D42A68"},{"m":"$4","say":"theta","mean":"all the numbers inside the model that can be trained","col":"#7A45E6"},{"m":"$5","say":"the gradient of the loss","mean":"which way is uphill, and how steep, for every number","col":"#D42A68"},{"m":"$6","say":"eta","mean":"the learning rate: the size of one step","col":"#2456F5"},{"m":"$7","say":"sigma","mean":"here: a bend, such as ReLU","col":"#E0480E"},{"m":"$8","say":"W and b of layer l","mean":"the numbers of layer l that are trained","col":"#7A45E6"}],"words":[{"word":"supervised learning","mean":"learning from examples with known answers"},{"word":"cross entropy","mean":"minus the logarithm of the chance given to the right answer"},{"word":"classification","mean":"the answer is one of a few labels"},{"word":"regression","mean":"the answer is a number"},{"word":"L2 loss","mean":"the difference, squared. Also called squared error"},{"word":"loss function","mean":"a number that says how wrong a guess is"},{"word":"parameters Θ","mean":"all the numbers inside the model that training may change"},{"word":"objective","mean":"what training tries to reach: the smallest loss"},{"word":"gradient","mean":"which way is uphill, and how steep it is"},{"word":"gradient descent","mean":"walk downhill in small steps to make the loss smaller"},{"word":"learning rate η","mean":"the size of one step"},{"word":"Adam","mean":"gradient descent that adjusts its own step size"},{"word":"batch","mean":"a small group of examples used for one step"},{"word":"stochastic gradient descent (SGD)","mean":"gradient descent with a random batch for each step"},{"word":"epoch","mean":"one pass over all the training examples"},{"word":"linear layer","mean":"multiply by a table of numbers, and add up"},{"word":"ReLU","mean":"negative numbers become zero, the rest stays"},{"word":"sigmoid","mean":"squeezes any number into the range from zero to one"},{"word":"weights W","mean":"the table of numbers inside a layer"},{"word":"bias b","mean":"a small shift that is added in a layer"},{"word":"multi-layer perceptron (MLP)","mean":"a few layers with bends in between"},{"word":"backpropagation","mean":"passing the blame back through the layers, to find every slope"},{"word":"chain rule","mean":"the slope of a chain is the product of the slopes"}]};
LESSON(
  (() => {
    return {
      id: "6.2",
      tex: {
        r2: "\\t1{\\mathcal{L}}\\;\\t2{=}\\;\\t3{(\\t4{y}-\\t5{f(x)})^2}",

        l: "\\t1{\\min_{\\Theta}}\\;\\;\\t2{\\mathcal{L}}\\big(\\t3{y}\\,,\\,\\t4{f(x)}\\big)",
        g: "\\t1{\\Theta}\\;\\t2{\\leftarrow}\\;\\t1{\\Theta}\\;\\t3{-}\\;\\t4{\\eta}\\;\\t5{\\nabla\\mathcal{L}}",
        n: "\\t1{x^{(l+1)}}\\;\\t2{=}\\;\\t3{\\sigma}\\big(\\t4{W_l}\\,\\t5{x^{(l)}}\\;\\t2{+}\\;\\t6{b_l}\\big)",
      },
      symbols: [
        { tex: "x", col: "#2456F5", say: "x", mean: "the input" },
        { tex: "f(x)", col: "#7A45E6", say: "f of x", mean: "the guess of the model" },
        { tex: "y", col: "#E0480E", say: "y", mean: "the true answer" },
        { tex: "\\mathcal{L}", col: "#D42A68", say: "the loss", mean: "one number that says how wrong the guess is" },
        { tex: "\\Theta", col: "#7A45E6", say: "theta", mean: "all the numbers inside the model that can be trained" },
        {
          tex: "\\nabla\\mathcal{L}",
          col: "#D42A68",
          say: "the gradient of the loss",
          mean: "which way is uphill, and how steep, for every number",
        },
        { tex: "\\eta", col: "#2456F5", say: "eta", mean: "the learning rate: the size of one step" },
        { tex: "\\sigma", col: "#E0480E", say: "sigma", mean: "here: a bend, such as ReLU" },
        {
          tex: "W_l,\\,b_l",
          col: "#7A45E6",
          say: "W and b of layer l",
          mean: "the numbers of layer l that are trained",
        },
      ],
      scenes: [
        {
          name: "A quick refresher",
          bg: "blue",
          open: { n: "6.2", t: "Deep learning|*basics*", sub: "Everything you need, in a few minutes", size: 112 },
          dot: [985, 720, 0.8],
          say: [
            "Before we build networks for graphs, let us refresh how any neural network learns. [a]There are only a few ideas: a guess, a mistake, and a small correction. [b]Then repeat, many times.",
          ],
          draw(S) {
            const { P } = S;
            ["guess", "mistake", "correct"].forEach((t, i) => {
              const n = (i + 1) % 3,
                at = (j) => [
                  1270 + Math.cos(-S.PI / 2 + (j * S.PI * 2) / 3) * 200,
                  430 + Math.sin(-S.PI / 2 + (j * S.PI * 2) / 3) * 180,
                ],
                a = at(i),
                b = at(n);
              S.link(
                { x: a[0], y: a[1], w: 240, h: 92, rad: 46 },
                { x: b[0], y: b[1], w: 240, h: 92, rad: 46 },
                { arrow: 1, w: 9, bend: -0.25, col: P.cream, q: S.q("b", 0.5, i * 0.25) },
              );
            });
            ["guess", "mistake", "correct"].forEach((t, i) =>
              S.pill(
                t,
                1270 + Math.cos(-S.PI / 2 + (i * S.PI * 2) / 3) * 200,
                430 + Math.sin(-S.PI / 2 + (i * S.PI * 2) / 3) * 180,
                { size: 50, fill: [P.yellow, P.pink, P.lilac][i], q: S.q("a", 0.5, 0.6 + i * 0.7) },
              ),
            );
          },
        },
        {
          name: "Guess and mistake",
          bg: "paper",
          t: [[1, "A *guess*, and a *mistake*"]],
          dot: [1390, 690, 0.85],
          chips: [
            ["w1", "supervised learning", "learning from examples with known answers"],
            ["w2", "cross entropy", "minus the logarithm of the chance given to the right answer"],
          ],
          say: [
            "[w1]Take a photo of a digit. It is really a three. [a]The model looks at it, and gives a chance to each digit. For three, it says forty percent.",
            "[b]How bad is that? We take minus the logarithm of the chance it gave to the right answer. That gives zero point nine two. [w2]This is called the cross entropy loss.",
            "[c]If the model were ninety percent sure of the right answer, the loss would be only zero point one one. [d]If it gave the right answer only ten percent, the loss would be two point three. So the loss is small when the model is right, and sure.",
          ],
          draw(S) {
            const { P } = S,
              v = S.key(
                [
                  [1, 0.4],
                  ["c", 0.9],
                  ["d", 0.1],
                ],
                0.8,
              );
            const I = S.sBox(240, 470, 220, 220, 6),
              M = S.sBox(530, 470, 200, 150, 6);
            S.arrow(I, M, S.q("a", 0.4, 0.2));
            S.at(
              240,
              470,
              () => {
                S.rr(-110, -110, 220, 220, 24);
                S.fill(P.white, P.ink, 6);
                S.poly(
                  [
                    [-45, -60],
                    [15, -72],
                    [48, -40],
                    [8, -6],
                    [50, 30],
                    [14, 72],
                    [-48, 58],
                  ],
                  { w: 22 },
                );
              },
              { k: S.back(S.q(1, 0.5, 0.5)) },
            );
            S.mach("model", 530, 470, 200, 150, { size: 40, q: S.q("a", 0.5, 0.3) });
            const r = (1 - v) / 4,
              B = [
                ["1", r],
                ["2", r],
                ["3", v],
                ["4", r],
                ["5", r],
              ];
            S.fade(S.q("a", 0.5, 0.8), () => {
              S.arrow(M, { x: 720, y: 470, w: 20, h: 60, rad: 4 }, S.q("a", 0.4, 0.8));
              B.forEach(([k, p], i) =>
                S.bar(790 + i * 92, 640, 72, 340, p * S.q("a", 0.8, 1), {
                  fill: i === 2 ? P.orange : P.sky,
                  label: k,
                  val: i === 2 ? Math.round(p * 100) + "%" : undefined,
                }),
              );
              S.poly(
                [
                  [740, 642],
                  [1210, 642],
                ],
                { w: 6 },
              );
            });
            S.pill("loss = −log " + v.toFixed(1), 1330, 300, { size: 42, fill: P.ink, q: S.q("b", 0.5, 0.6) });
            if (S.on("b", 2.4))
              S.pill((-Math.log(v)).toFixed(2), 1330, 400, {
                size: 64,
                fill: S.mix(P.mb, P.mp, S.cl(-Math.log(v) / 2.3)),
                q: S.q("b", 0.5, 2.4),
              });
          },
        },
        {
          name: "Labels or numbers",
          bg: "lilac",
          t: "A *label*, or a *number?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["a", "classification", "the answer is one of a few labels"],
            ["b", "regression", "the answer is a number"],
            ["c", "L2 loss", "the difference, squared. Also called squared error"],
          ],
          say: [
            "Which digit is it? [a]The answer is one of ten labels. That is called classification, and cross entropy is the usual loss.",
            "Sometimes the answer is a number, like the price of a house, or the travel time. [b]That is called regression. [c]Then we take the difference, and square it. That is the {L2|L two} loss. [d]Say the truth is five, and the guess is three. The difference is two, so the loss is four. If the guess is right, the loss is zero.",
          ],
          draw(S) {
            const { P } = S;
            S.show(1, ["b", -0.2], () => {
              for (let i = 0; i < 10; i++)
                S.cell(String(i), 245 + i * 110, 420, 96, 110, {
                  q: S.q(1, 0.4, 0.5 + i * 0.07),
                  size: 54,
                  hot: i === 3 ? S.q("a", 0.5, 0.4) : 0,
                });
              S.pill("pick one label", 740, 600, { size: 46, fill: P.orange, q: S.q("a", 0.5, 0.6) });
            });
            if (S.on("b")) {
              S.read("r2", {
                cue: "c",
                x: 740,
                y: 400,
                z: 165,
                cols: { 1: P.mp, 4: P.mo, 5: P.mb },
                ly: 560,
                st: [["d", null]],
              });
              S.lab("(5 − 3)² = 2² = 4", 740, 630, { size: 70, q: S.q("d", 0.5, 2) });
              S.show("b", ["c", -0.1], () => {
                S.ico("house", 520, 440, 90, { q: S.q("b", 0.5, 0.1) });
                S.ico("clock", 940, 440, 90, { q: S.q("b", 0.5, 0.3) });
              });
            }
          },
        },
        {
          name: "Learning means less loss",
          bg: "yellow",
          t: "Learning = *less loss*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [
            ["c", "loss function", "a number that says how wrong a guess is"],
            ["d", "parameters Θ", "all the numbers inside the model that training may change"],
            ["w1", "objective", "what training tries to reach: the smallest loss"],
          ],
          say: [
            "Here is that idea in symbols. [a]{*y*|y} is the true answer. [b]{*f(x)*|f of x} is the guess for the input {*x*|x}. [c]The curly L is the loss. It compares the two.",
            "[d]And theta stands for all the numbers inside the model. [w1]Learning means: pick the numbers that make the loss as small as possible.",
          ],
          draw(S) {
            const { P } = S;
            S.read("l", {
              x: 740,
              y: 440,
              z: 190,
              ly: 665,
              cols: { 1: P.ml, 2: P.mp, 3: P.mo, 4: P.mb },
              st: [
                ["a", [3], "the true answer", P.orange],
                ["b", [4], "the guess", P.blue],
                ["c", [2], "how wrong is it?", P.mp],
                ["d", [1], "pick the best numbers", P.ml],
              ],
            });
          },
        },
        {
          name: "Walk downhill",
          bg: "pink",
          t: "Walk *downhill*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "gradient", "which way is uphill, and how steep it is"],
            ["w2", "gradient descent", "walk downhill in small steps to make the loss smaller"],
          ],
          say: [
            "How do we find those numbers? Think of the loss as a landscape. [a]We stand somewhere on a slope, and we want to get to the valley. [w1]The gradient tells us which way is up, and how steep it is. [w2]So we take a step the other way.",
            "[b]Here is a tiny model with one number, w. It guesses w times two, and the answer should be six. We start with w equal to one. The guess is two, and the loss is four squared, sixteen.",
            "[c]After one step, w is two point six, and the loss is zero point six four. [d]After another, w is two point nine two. The loss is almost zero. The best value is three.",
          ],
          draw(S) {
            const { P } = S,
              pl = S.plane(190, 270, 720, 440, { xl: "w" }),
              f = (w) => (6 - 2 * w) ** 2,
              sx = (w) => (w - 0) / 6,
              sy = (l) => l / 36,
              W = S.key(
                [
                  [1, 1],
                  [["c", 0.4], 2.6],
                  [["d", 0.4], 2.92],
                ],
                1.1,
              );
            S.graphOf((u) => sy(f(u * 6)), pl, { q: S.q(1, 1, 0.6), n: 60, a: 0.02, b: 0.98 });
            const p = pl(sx(W), sy(f(W)));
            S.circ(p[0], p[1] - 14, 28, P.blue, P.ink, 6);
            S.pill("w = " + (W === 1 ? "1" : W.toFixed(2)), 1180, 320, {
              size: 50,
              fill: P.blue,
              q: S.q("b", 0.5, 0.6),
            });
            S.pill("guess " + (2 * W).toFixed(W === 1 ? 0 : 2).replace(/0$/, "") + ", answer 6", 1180, 430, {
              size: 42,
              fill: P.ink,
              q: S.q("b", 0.5, 3),
            });
            S.pill("loss " + (W === 1 ? "16" : f(W) < 0.1 ? "0.03" : f(W).toFixed(2)), 1180, 540, {
              size: 50,
              fill: P.mp,
              q: S.q("b", 0.5, 7),
            });
          },
        },
        {
          name: "One step in symbols",
          bg: "blue",
          t: "One step, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          chips: [
            ["c", "learning rate η", "the size of one step"],
            ["w1", "Adam", "gradient descent that adjusts its own step size"],
          ],
          say: [
            "One step, in symbols. [a]This upside down triangle, with the loss, is the gradient: which way is uphill, for every number in the model. [b]The minus sign turns us downhill. [c]Eta is the learning rate, the size of the step. Too small, and it takes forever. Too big, and you jump over the valley. [d]Then replace the old numbers by the new ones, and repeat. [w1]Smarter versions, like Adam, also adjust the size of the step by themselves.",
          ],
          draw(S) {
            const { P } = S;
            S.read("g", {
              x: 740,
              y: 440,
              z: 190,
              ly: 665,
              cols: { 1: P.ml, 4: P.mb, 5: P.mp },
              st: [
                ["a", [5], "which way is uphill", P.mp],
                ["b", [3], "so go the other way", P.ink],
                ["c", [4], "the size of the step", P.blue],
                ["d", [1, 2], "new numbers for old", P.ml],
              ],
            });
          },
        },
        {
          name: "Small batches",
          bg: "lilac",
          t: "Small *batches*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "batch", "a small group of examples used for one step"],
            ["w1", "stochastic gradient descent (SGD)", "gradient descent with a random batch for each step"],
            ["b", "epoch", "one pass over all the training examples"],
          ],
          say: [
            "Real data sets have millions of examples. Using all of them for every step is too slow. [a]So we take a small random handful, called a batch, make one step, and take the next handful. [w1]This is stochastic gradient descent.",
            "[b]When every example has been used once, we call it one epoch. [c]Here, twenty examples in batches of five make four steps per epoch.",
            "And when do we stop? We keep some examples aside, and never train on them. When the results on those stop getting better, training is over.",
          ],
          draw(S) {
            const { P } = S,
              ord = [3, 11, 6, 18, 0, 9, 14, 2, 16, 7, 12, 5, 19, 1, 8, 17, 4, 10, 15, 13],
              st = Math.max(0, S.e("a", 1)) / 1.7,
              col = [P.orange, P.yellow, P.pink, P.lilac];
            for (let i = 0; i < 20; i++) {
              const b = Math.floor(ord.indexOf(i) / 5),
                k = ord.indexOf(i) % 5,
                m = S.on("a") ? S.io(S.cl(st - b)) : 0,
                x0 = 200 + (i % 5) * 92,
                y0 = 350 + Math.floor(i / 5) * 92,
                x1 = 840 + k * 78,
                y1 = 350 + b * 92;
              S.circ(
                S.lerp(x0, x1, m),
                S.lerp(y0, y1, m) - Math.sin(m * S.PI) * 40,
                34 * S.back(S.q(1, 0.4, 0.3 + i * 0.03)),
                S.mix(P.sky, col[b], m),
                P.ink,
                5,
              );
            }
            [0, 1, 2, 3].forEach((b) =>
              S.pill("step " + (b + 1), 1310, 350 + b * 92, { size: 34, fill: P.ink, q: S.cl((st - b - 0.8) * 4) }),
            );
            S.pill("1 epoch = 4 steps", 700, 745, { size: 44, q: S.q("c", 0.5, 0.8) });
          },
        },
        {
          name: "One layer",
          bg: "paper",
          t: [
            [1, "Inside *one layer*"],
            ["b", "The bend: *ReLU*"],
          ],
          card: [880, 225, 620, 560, "b"],
          dot: [770, 745, 0.6],
          chips: [
            ["a", "linear layer", "multiply by a table of numbers, and add up"],
            ["b", "ReLU", "negative numbers become zero, the rest stays"],
            ["w1", "sigmoid", "squeezes any number into the range from zero to one"],
          ],
          say: [
            "What is inside the model? Layers. [a]One layer multiplies the input by a table of numbers, and adds them up. Here, the input is one and two. The first output is one times one, minus one times two. That is minus one. The second is two times one, plus one times two. That is four.",
            "[b]Then comes a bend, called ReLU. It turns every negative number into zero, and keeps the rest. So we get zero, and four. [w1]Another classic bend is the sigmoid. It squeezes every number into the range from zero to one.",
            "[c]Why bend at all? Without it, two layers melt into one. Times two, and then times three, is just times six. The bend is what makes deep networks powerful.",
          ],
          draw(S) {
            const { P } = S;
            const X = { x1: [240, 350, "1"], x2: [240, 640, "2"], h1: [620, 350, ""], h2: [620, 640, ""] };
            S.net(X, "x1>h1 x2>h1 x1>h2 x2>h2", {
              r: 62,
              col: { x1: P.sky, x2: P.sky, h1: P.yellow, h2: P.yellow },
              eq: (e, i) => S.q("a", 0.5, 0.3 + i * 0.15),
              el: {},
              txt: {
                h1: [
                  [1, ""],
                  [["a", 9], "−1"],
                  [["b", 3], "0"],
                ],
                h2: [
                  [1, ""],
                  [["a", 14], "4"],
                ],
              },
            });
            [
              [430, 318, "1"],
              [350, 520, "−1"],
              [350, 465, "2"],
              [430, 675, "1"],
            ].forEach(([x, y, t], i) =>
              S.pill(t, [430, 535, 360, 430][i], [318, 430, 440, 672][i], {
                size: 34,
                fill: P.ink,
                q: S.q("a", 0.4, 0.9 + i * 0.15),
              }),
            );
            if (S.on("b")) {
              const u = S.q("c", 0.6),
                pl = S.plane(960, 300, 460, 300, { q: S.q("b", 0.6, 0.3) });
              S.poly([pl(0, 0.12), pl(0.5, 0.12)], { col: P.orange, w: 13, q: S.q("b", 0.5, 1) });
              S.poly([pl(0.5, 0.12), pl(1, 0.95)], { col: P.orange, w: 13, q: S.q("b", 0.6, 1.5) });
              S.graphOf((u) => 0.12 + 0.45 / (1 + Math.exp(-(u - 0.5) * 12)), pl, {
                q: S.q("w1", 1.2, 0.8),
                col: P.blue,
                w: 9,
              });
              S.lab("ReLU", 1290, 330, { size: 36, col: P.mo, q: S.q("b", 0.5, 2) });
              S.lab("sigmoid", 1085, 430, { size: 36, col: P.mb, q: S.q("w1", 0.5, 1.4) });
              S.lab("0", 1190, 642, { size: 36, q: S.q("b", 0.4, 0.6) });
              S.pill("× 2, then × 3  =  × 6", 1190, 720, { size: 36, fill: P.ink, q: S.q("c", 0.5, 3) });
            }
          },
        },
        {
          name: "The layer in symbols",
          bg: "yellow",
          t: "One layer, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["b", "weights W", "the table of numbers inside a layer"],
            ["c", "bias b", "a small shift that is added in a layer"],
            ["w1", "multi-layer perceptron (MLP)", "a few layers with bends in between"],
          ],
          say: [
            "So one layer looks like this. [a]Take the numbers that come in, {*x* of layer *l*|x of layer l}. [b]Multiply by the weights, {*W*|W}. [c]Add the bias, {*b*|b}, a small shift. [d]Then bend, with sigma. [e]Out come the numbers for the next layer. [w1]Stack a few of these, and you have a multi layer perceptron, an M L P.",
          ],
          draw(S) {
            const { P } = S;
            S.read("n", {
              x: 760,
              y: 440,
              z: 140,
              b: 1400,
              ly: 640,
              cols: { 1: P.mb, 3: P.mo, 4: P.ml, 5: P.mb, 6: P.ml },
              st: [
                ["a", [5], "what comes in", P.blue],
                ["b", [4], "the weights", P.ml],
                ["c", [6], "a small shift", P.ml],
                ["d", [3], "the bend", P.orange],
                ["e", [1], "what goes out", P.blue],
              ],
            });
          },
        },
        {
          name: "Blame flows back",
          bg: "pink",
          t: "Blame flows *backward*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "backpropagation", "passing the blame back through the layers, to find every slope"],
            ["w2", "chain rule", "the slope of a chain is the product of the slopes"],
          ],
          say: [
            "One question is left. There may be millions of weights. How do we know which way to change each one?",
            "[a]First, run forward. The numbers flow through the layers, and we get the loss. [b]Then run backward. Every layer passes its share of the blame to the layer before. [w1]This is back propagation. [w2]It is the chain rule from school, used again and again.",
            "[c]Now every weight knows its own slope, and we take one step downhill. Libraries do this part for you.",
          ],
          draw(S) {
            const { P } = S,
              N = {},
              E = [];
            [3, 3, 3, 1].forEach((n, l) => {
              for (let i = 0; i < n; i++) N[l + "_" + i] = [250 + l * 245, n === 1 ? 500 : 330 + i * 170, ""];
            });
            for (let l = 0; l < 3; l++)
              for (let i = 0; i < 3; i++)
                for (let j = 0; j < (l === 2 ? 1 : 3); j++) E.push(l + "_" + i + "-" + (l + 1) + "_" + j);
            const pk = [];
            for (let r = 0; r < 2; r++)
              E.forEach((e) => {
                const l = +e[0],
                  [a, b] = e.split("-");
                pk.push([e, "a", 0.2 + l * 0.7 + r * 2.4, undefined, P.sky, 0.8]);
                pk.push([b + "-" + a, "b", 0.3 + (2 - l) * 0.7 + r * 2.6, undefined, P.mp, 0.8]);
              });
            const b = S.win("b", "c");
            S.net(N, E.join(" "), {
              r: 46,
              w: 5,
              ec: S.mix(P.ink, P.mp, b),
              pk,
              col: (k) => S.mix([P.sky, P.yellow, P.yellow, P.orange][+k[0]], P.pink, b * 0.5),
            });
            S.pill("loss", 1170, 500, { size: 44, fill: P.mp, q: S.q("a", 0.5, 2.2) });
            S.pill("forward", 1230, 330, { size: 40, fill: P.blue, q: S.q("a", 0.4) * (1 - S.q("b", 0.3)) });
            S.pill("backward", 1230, 330, { size: 40, fill: P.mp, q: S.q("b", 0.4, 0.2) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "The loss says how wrong the guess is. Learning makes it smaller",
            "Take small steps downhill, one small batch at a time",
            "A layer multiplies, adds, and bends. Blame flows backward",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]The loss says how wrong the guess is, and learning makes it smaller. [b]We take small steps downhill, one small batch at a time. [c]A layer multiplies, adds, and bends. And the blame flows backward, so every weight knows how to change.",
          ],
        },
      ],
    };
  })(),
);
