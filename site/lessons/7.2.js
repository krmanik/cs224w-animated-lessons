(window.BUILD=window.BUILD||{})["7.2"]={"say":["Today we open the box. What exactly happens inside one layer of a graph neural network? We build it from two simple steps. Then three famous designs will look easy: GCN, GraphSAGE, and GAT.","Here are the two steps in symbols. Neighbor *u* has some numbers, *h*. It multiplies them by a trained table, *W*. That is its message, *m*.","Then node *v* squeezes all the messages into one. It can add them, average them, or take the biggest. The order never matters, so the names of the nodes do not matter either. A bend, sigma, comes at the end.","One problem. If a node only listens to others, it forgets what it knew. So the node also sends a message to itself, often with its own table of weights. Then it combines both: what the neighbors said, and what it knew already.","Now the famous designs. The first is GCN, the graph convolutional network. Every neighbor sends its numbers, divided by the number of neighbors. The node adds them up. So it is simply an average.","Three neighbors hold two and zero, zero and two, four and one. The average is two, and one. Everybody has the same weight: one third.","The second is GraphSAGE. First, squeeze the neighbors, with an average, a maximum, or something fancier. Then put the result next to the node's own numbers, instead of mixing them. This is called concatenation. Then multiply by one table, and bend.","There is also an optional extra. Rescale every result to length one. For example, three and four become zero point six and zero point eight. The direction stays, only the length changes.","What does something fancier mean? GraphSAGE offers three ways to squeeze. The mean is just the average.","Pool sends every message through a small network first. Then it takes the largest value at each place.","And an LSTM reads the messages one by one. It was made for sequences, and a sequence has an order. Neighbors do not. So we shuffle them again and again, until the order stops mattering.","The third is GAT, the graph attention network. In GCN, all the neighbors count the same. But some neighbors matter more than others.","So a small network looks at the node and one neighbor, and gives a score. Say the scores are two, one, and zero. Softmax turns them into shares: sixty seven percent, twenty four percent, and nine percent. The shares add up to one.","Now the node takes a weighted sum. It listens a lot to the first neighbor, and barely to the last.","In symbols. On top is the score of one neighbor, made positive with an exponential. Below is the sum over all the neighbors. So alpha is a share between zero and one. And the layer is the same weighted sum as before, now with alpha in it. The scores are learned together with everything else. Nobody tells the network who is important.","And where does the score *e* come from? Take the two nodes, both multiplied by *W*. Put them side by side. Then one small layer turns that long list into a single number. This part is called the attention mechanism, and it is trained too.","Attention is handy for more reasons. All the scores can be computed at the same time. The small layer is the same for every edge, so it does not grow with the graph. It looks only at direct neighbors. And it works on graphs it has never seen.","Learning attention can be shaky. The trick is to do it several times in parallel. Each copy has its own weights, and looks for something else. The copies are called heads. Then we put their results side by side, or average them.","In practice, a layer also gets a few helpers. Batch normalization shifts and rescales the numbers, so that they have average zero, and a standard spread. Two, four, six becomes minus one point two two, zero, and one point two two. Then the layer learns its own best shift and spread. Training becomes calmer.","Dropout switches off random numbers during training. The network cannot rely on one single number. And the bend, such as ReLU, lets it learn more than straight lines. A popular version, PReLU, keeps a small part of the negative numbers, and learns how much.","Three things to remember. In one layer, the messages from your neighbors, and from yourself, are squeezed into one. GCN takes an average. GraphSAGE keeps the node and its neighbors side by side. And GAT learns who deserves attention."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.4656]],"g1":0},{"g0":1,"cues":[["a",1,0.2652],["w1",1,0.8258],["b",2,0],["w2",2,0.0585],["c",2,0.8439]],"g1":2},{"g0":3,"cues":[["a",3,0.3186],["b",3,0.677]],"g1":3},{"g0":4,"cues":[["w1",4,0.1231],["a",4,0.3846],["b",5,0]],"g1":5},{"g0":6,"cues":[["w1",6,0],["a",6,0.1008],["b",6,0.4234],["w2",6,0.7298],["c",6,0.8508],["d",7,0],["w3",7,0.1774]],"g1":7},{"g0":8,"cues":[["a",8,0.7184],["b",9,0],["c",10,0]],"g1":10},{"g0":11,"cues":[["w1",11,0],["a",12,0],["b",12,0.4913],["c",13,0]],"g1":13},{"g0":14,"cues":[["a",14,0.0358],["b",14,0.2507],["c",14,0.3731],["g",14,0.4985],["h",14,0.7134]],"g1":14},{"g0":15,"cues":[["a",15,0.1624],["b",15,0.3419],["c",15,0.4402],["d",16,0],["f",16,0.3554],["g",16,0.686],["h",16,0.8306]],"g1":16},{"g0":17,"cues":[["a",17,0.3596],["w1",17,0.6272],["b",17,0.7544]],"g1":17},{"g0":18,"cues":[["a",18,0.1494],["b",19,0],["c",19,0.3852],["w1",19,0.6498]],"g1":19},{"g0":20,"cues":[["a",20,0.1116],["b",20,0.4979],["c",20,0.8369]],"g1":20}],"glyphs":["M39 168Q39 225 58 272T107 350T174 402T244 433T307 442H310Q355 442 388 420T421 355Q421 265 310 237Q261 224 176 223Q139 223 138 221Q138 219 132 186T125 128Q125 81 146 54T209 26T302 45T394 111Q403 121 406 121Q410 121 419 112T429 98T420 82T390 55T344 24T281 -1T205 -11Q126 -11 83 42T39 168ZM373 353Q367 405 305 405Q272 405 244 391T199 357T170 316T154 280T149 261Q149 260 169 260Q282 260 327 284T373 353Z","M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z","M21 287Q21 295 30 318T55 370T99 420T158 442Q204 442 227 417T250 358Q250 340 216 246T182 105Q182 62 196 45T238 27T291 44T328 78L339 95Q341 99 377 247Q407 367 413 387T427 416Q444 431 463 431Q480 431 488 421T496 402L420 84Q419 79 419 68Q419 43 426 35T447 26Q469 29 482 57T512 145Q514 153 532 153Q551 153 551 144Q550 139 549 130T540 98T523 55T498 17T462 -8Q454 -10 438 -10Q372 -10 347 46Q345 45 336 36T318 21T296 6T267 -6T233 -11Q189 -11 155 7Q103 38 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M128 622Q121 629 117 631T101 634T58 637H25V683H36Q48 680 182 680Q324 680 348 683H360V637H333Q273 637 258 635T233 622L232 342V129Q232 57 237 52Q243 47 313 47Q384 47 410 53Q470 70 498 110T536 221Q536 226 537 238T540 261T542 272T562 273H582V268Q580 265 568 137T554 5V0H25V46H58Q100 47 109 49T128 61V622Z","M69 609Q69 637 87 653T131 669Q154 667 171 652T188 609Q188 579 171 564T129 549Q104 549 87 564T69 609ZM247 0Q232 3 143 3Q132 3 106 3T56 1L34 0H26V46H42Q70 46 91 49Q100 53 102 60T104 102V205V293Q104 345 102 359T88 378Q74 385 41 385H30V408Q30 431 32 431L42 432Q52 433 70 434T106 436Q123 437 142 438T171 441T182 442H185V62Q190 52 197 50T232 46H255V0H247Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M28 218Q28 273 48 318T98 391T163 433T229 448Q282 448 320 430T378 380T406 316T415 245Q415 238 408 231H126V216Q126 68 226 36Q246 30 270 30Q312 30 342 62Q359 79 369 104L379 128Q382 131 395 131H398Q415 131 415 121Q415 117 412 108Q393 53 349 21T250 -11Q155 -11 92 58T28 218ZM333 275Q322 403 238 411H236Q228 411 220 410T195 402T166 381T143 340T127 274V267H333V275Z","M137 305T115 305T78 320T63 359Q63 394 97 421T218 448Q291 448 336 416T396 340Q401 326 401 309T402 194V124Q402 76 407 58T428 40Q443 40 448 56T453 109V145H493V106Q492 66 490 59Q481 29 455 12T400 -6T353 12T329 54V58L327 55Q325 52 322 49T314 40T302 29T287 17T269 6T247 -2T221 -8T190 -11Q130 -11 82 20T34 107Q34 128 41 147T68 188T116 225T194 253T304 268H318V290Q318 324 312 340Q290 411 215 411Q197 411 181 410T156 406T148 403Q170 388 170 359Q170 334 154 320ZM126 106Q126 75 150 51T209 26Q247 26 276 49T315 109Q317 116 318 175Q318 233 317 233Q309 233 296 232T251 223T193 203T147 166T126 106Z","M36 46H50Q89 46 97 60V68Q97 77 97 91T98 122T98 161T98 203Q98 234 98 269T98 328L97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 60 434T96 436Q112 437 131 438T160 441T171 442H174V373Q213 441 271 441H277Q322 441 343 419T364 373Q364 352 351 337T313 322Q288 322 276 338T263 372Q263 381 265 388T270 400T273 405Q271 407 250 401Q234 393 226 386Q179 341 179 207V154Q179 141 179 127T179 101T180 81T180 66V61Q181 59 183 57T188 54T193 51T200 49T207 48T216 47T225 47T235 46T245 46H276V0H267Q249 3 140 3Q37 3 28 0H20V46H36Z","M180 96T180 250T205 541T266 770T353 944T444 1069T527 1150H555Q561 1144 561 1141Q561 1137 545 1120T504 1072T447 995T386 878T330 721T288 513T272 251Q272 133 280 56Q293 -87 326 -209T399 -405T475 -531T536 -609T561 -640Q561 -643 555 -649H527Q483 -612 443 -568T353 -443T266 -270T205 -41Z","M56 342Q56 428 89 500T174 615T283 681T391 705Q394 705 400 705T408 704Q499 704 569 636L582 624L612 663Q639 700 643 704Q644 704 647 704T653 705H657Q660 705 666 699V419L660 413H626Q620 419 619 430Q610 512 571 572T476 651Q457 658 426 658Q322 658 252 588Q173 509 173 342Q173 221 211 151Q232 111 263 84T328 45T384 29T428 24Q517 24 571 93T626 244Q626 251 632 257H660L666 251V236Q661 133 590 56T403 -21Q262 -21 159 83T56 342Z","M56 340Q56 423 86 494T164 610T270 680T388 705Q521 705 621 601T722 341Q722 260 693 191T617 75T510 4T388 -22T267 3T160 74T85 189T56 340ZM467 647Q426 665 388 665Q360 665 331 654T269 620T213 549T179 439Q174 411 174 354Q174 144 277 61Q327 20 385 20H389H391Q474 20 537 99Q603 188 603 354Q603 411 598 439Q577 592 467 647Z","M42 46Q74 48 94 56T118 69T128 86V634H124Q114 637 52 637H25V683H232L235 680Q237 679 322 554T493 303L578 178V598Q572 608 568 613T544 627T492 637H475V683H483Q498 680 600 680Q706 680 715 683H724V637H707Q634 633 622 598L621 302V6L614 0H600Q585 0 582 3T481 150T282 443T171 605V345L172 86Q183 50 257 46H274V0H265Q250 3 150 3Q48 3 33 0H25V46H42Z","M255 0Q240 3 140 3Q48 3 39 0H32V46H47Q119 49 139 88Q140 91 192 245T295 553T348 708Q351 716 366 716H376Q396 715 400 709Q402 707 508 390L617 67Q624 54 636 51T687 46H717V0H708Q699 3 581 3Q458 3 437 0H427V46H440Q510 46 510 64Q510 66 486 138L462 209H229L209 150Q189 91 189 85Q189 72 209 59T259 46H264V0H255ZM447 255L345 557L244 256Q244 255 345 255H447Z","M36 443Q37 448 46 558T55 671V677H666V671Q667 666 676 556T685 443V437H645V443Q645 445 642 478T631 544T610 593Q593 614 555 625Q534 630 478 630H451H443Q417 630 414 618Q413 616 413 339V63Q420 53 439 50T528 46H558V0H545L361 3Q186 1 177 0H164V46H194Q264 46 283 49T309 63V339V550Q309 620 304 625T271 630H244H224Q154 630 119 601Q101 585 93 554T81 486T76 443V437H36V443Z","M152 251Q152 646 388 850H416Q422 844 422 841Q422 837 403 816T357 753T302 649T255 482T236 250Q236 124 255 19T301 -147T356 -251T403 -315T422 -340Q422 -343 416 -349H388Q359 -325 332 -296T271 -213T212 -97T170 56T152 251Z","M436 683Q450 683 486 682T553 680Q604 680 638 681T677 682Q695 682 695 674Q695 670 692 659Q687 641 683 639T661 637Q636 636 621 632T600 624T597 615Q597 603 613 377T629 138L631 141Q633 144 637 151T649 170T666 200T690 241T720 295T759 362Q863 546 877 572T892 604Q892 619 873 628T831 637Q817 637 817 647Q817 650 819 660Q823 676 825 679T839 682Q842 682 856 682T895 682T949 681Q1015 681 1034 683Q1048 683 1048 672Q1048 666 1045 655T1038 640T1028 637Q1006 637 988 631T958 617T939 600T927 584L923 578L754 282Q586 -14 585 -15Q579 -22 561 -22Q546 -22 542 -17Q539 -14 523 229T506 480L494 462Q472 425 366 239Q222 -13 220 -15T215 -19Q210 -22 197 -22Q178 -22 176 -15Q176 -12 154 304T131 622Q129 631 121 633T82 637H58Q51 644 51 648Q52 671 64 683H76Q118 680 176 680Q301 680 313 683H323Q329 677 329 674T327 656Q322 641 318 637H297Q236 634 232 620Q262 160 266 136L501 550L499 587Q496 629 489 632Q483 636 447 637Q428 637 422 639T416 648Q416 650 418 660Q419 664 420 669T421 676T424 680T428 682T436 683Z","M137 683Q138 683 209 688T282 694Q294 694 294 685Q294 674 258 534Q220 386 220 383Q220 381 227 388Q288 442 357 442Q411 442 444 415T478 336Q478 285 440 178T402 50Q403 36 407 31T422 26Q450 26 474 56T513 138Q516 149 519 151T535 153Q555 153 555 145Q555 144 551 130Q535 71 500 33Q466 -10 419 -10H414Q367 -10 346 17T325 74Q325 90 361 192T398 345Q398 404 354 404H349Q266 404 205 306L198 293L164 158Q132 28 127 16Q114 -11 83 -11Q69 -11 59 -2T48 16Q48 30 121 320L195 616Q195 629 188 632T149 637H128Q122 643 122 645T124 664Q129 683 137 683Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z","M305 251Q305 -145 69 -349H56Q43 -349 39 -347T35 -338Q37 -333 60 -307T108 -239T160 -136T204 27T221 250T204 473T160 636T108 740T60 807T35 839Q35 850 50 850H56H69Q197 743 256 566Q305 425 305 251Z","M35 1138Q35 1150 51 1150H56H69Q113 1113 153 1069T243 944T330 771T391 541T416 250T391 -40T330 -270T243 -443T152 -568T69 -649H56Q43 -649 39 -647T35 -637Q65 -607 110 -548Q283 -316 316 56Q324 133 324 251Q324 368 316 445Q278 877 48 1123Q36 1137 35 1138Z","M21 287Q22 293 24 303T36 341T56 388T88 425T132 442T175 435T205 417T221 395T229 376L231 369Q231 367 232 367L243 378Q303 442 384 442Q401 442 415 440T441 433T460 423T475 411T485 398T493 385T497 373T500 364T502 357L510 367Q573 442 659 442Q713 442 746 415T780 336Q780 285 742 178T704 50Q705 36 709 31T724 26Q752 26 776 56T815 138Q818 149 821 151T837 153Q857 153 857 145Q857 144 853 130Q845 101 831 73T785 17T716 -10Q669 -10 648 17T627 73Q627 92 663 193T700 345Q700 404 656 404H651Q565 404 506 303L499 291L466 157Q433 26 428 16Q415 -11 385 -11Q372 -11 364 -4T353 8T350 18Q350 29 384 161L420 307Q423 322 423 345Q423 404 379 404H374Q288 404 229 303L222 291L189 157Q156 26 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 112 181Q151 335 151 342Q154 357 154 369Q154 405 129 405Q107 405 92 377T69 316T57 280Q55 278 41 278H27Q21 284 21 287Z","M184 -11Q116 -11 74 34T31 147Q31 247 104 333T274 430Q275 431 414 431H552Q553 430 555 429T559 427T562 425T565 422T567 420T569 416T570 412T571 407T572 401Q572 357 507 357Q500 357 490 357T476 358H416L421 348Q439 310 439 263Q439 153 359 71T184 -11ZM361 278Q361 358 276 358Q152 358 115 184Q114 180 114 178Q106 141 106 117Q106 67 131 47T188 26Q242 26 287 73Q316 103 334 153T356 233T361 278Z","M56 342Q56 428 89 500T174 615T283 681T391 705Q394 705 400 705T408 704Q499 704 569 636L582 624L612 663Q639 700 643 704Q644 704 647 704T653 705H657Q660 705 666 699V419L660 413H626Q620 419 619 430Q610 512 571 572T476 651Q457 658 426 658Q401 658 376 654T316 633T254 592T205 519T177 411Q173 369 173 335Q173 259 192 201T238 111T302 58T370 31T431 24Q478 24 513 45T559 100Q562 110 562 160V212Q561 213 557 216T551 220T542 223T526 225T502 226T463 227H437V273H449L609 270Q715 270 727 273H735V227H721Q674 227 668 215Q666 211 666 108V6Q660 0 657 0Q653 0 639 10Q617 25 600 42L587 54Q571 27 524 3T406 -22Q317 -22 238 22T108 151T56 342Z","M434 -231Q434 -244 428 -250H410Q281 -250 230 -184Q225 -177 222 -172T217 -161T213 -148T211 -133T210 -111T209 -84T209 -47T209 0Q209 21 209 53Q208 142 204 153Q203 154 203 155Q189 191 153 211T82 231Q71 231 68 234T65 250T68 266T82 269Q116 269 152 289T203 345Q208 356 208 377T209 529V579Q209 634 215 656T244 698Q270 724 324 740Q361 748 377 749Q379 749 390 749T408 750H428Q434 744 434 732Q434 719 431 716Q429 713 415 713Q362 710 332 689T296 647Q291 634 291 499V417Q291 370 288 353T271 314Q240 271 184 255L170 250L184 245Q202 239 220 230T262 196T290 137Q291 131 291 1Q291 -134 296 -147Q306 -174 339 -192T415 -213Q429 -213 431 -216Q434 -219 434 -231Z","M65 731Q65 745 68 747T88 750Q171 750 216 725T279 670Q288 649 289 635T291 501Q292 362 293 357Q306 312 345 291T417 269Q428 269 431 266T434 250T431 234T417 231Q380 231 345 210T298 157Q293 143 292 121T291 -28V-79Q291 -134 285 -156T256 -198Q202 -250 89 -250Q71 -250 68 -247T65 -230Q65 -224 65 -223T66 -218T69 -214T77 -213Q91 -213 108 -210T146 -200T183 -177T207 -139Q208 -134 209 3L210 139Q223 196 280 230Q315 247 330 250Q305 257 280 270Q225 304 212 352L210 362L209 498Q208 635 207 640Q195 680 154 696T77 713Q68 713 67 716T65 731Z","M78 250Q78 274 95 292T138 310Q162 310 180 294T199 251Q199 226 182 208T139 190T96 207T78 250Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M34 156Q34 270 120 356T309 442Q379 442 421 402T478 304Q484 275 485 237V208Q534 282 560 374Q564 388 566 390T582 393Q603 393 603 385Q603 376 594 346T558 261T497 161L486 147L487 123Q489 67 495 47T514 26Q528 28 540 37T557 60Q559 67 562 68T577 70Q597 70 597 62Q597 56 591 43Q579 19 556 5T512 -10H505Q438 -10 414 62L411 69L400 61Q390 53 370 41T325 18T267 -2T203 -11Q124 -11 79 39T34 156ZM208 26Q257 26 306 47T379 90L403 112Q401 255 396 290Q382 405 304 405Q235 405 183 332Q156 292 139 224T121 120Q121 71 146 49T208 26Z","M201 0Q189 3 102 3Q26 3 17 0H11V46H25Q48 47 67 52T96 61T121 78T139 96T160 122T180 150L226 210L168 288Q159 301 149 315T133 336T122 351T113 363T107 370T100 376T94 379T88 381T80 383Q74 383 44 385H16V431H23Q59 429 126 429Q219 429 229 431H237V385Q201 381 201 369Q201 367 211 353T239 315T268 274L272 270L297 304Q329 345 329 358Q329 364 327 369T322 376T317 380T310 384L307 385H302V431H309Q324 428 408 428Q487 428 493 431H499V385H492Q443 385 411 368Q394 360 377 341T312 257L296 236L358 151Q424 61 429 57T446 50Q464 46 499 46H516V0H510H502Q494 1 482 1T457 2T432 2T414 3Q403 3 377 3T327 1L304 0H295V46H298Q309 46 320 51T331 63Q331 65 291 120L250 175Q249 174 219 133T185 88Q181 83 181 74Q181 63 188 55T206 46Q208 46 208 23V0H201Z","M36 -148H50Q89 -148 97 -134V-126Q97 -119 97 -107T97 -77T98 -38T98 6T98 55T98 106Q98 140 98 177T98 243T98 296T97 335T97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 61 434T98 436Q115 437 135 438T165 441T176 442H179V416L180 390L188 397Q247 441 326 441Q407 441 464 377T522 216Q522 115 457 52T310 -11Q242 -11 190 33L182 40V-45V-101Q182 -128 184 -134T195 -145Q216 -148 244 -148H260V-194H252L228 -193Q205 -192 178 -192T140 -191Q37 -191 28 -194H20V-148H36ZM424 218Q424 292 390 347T305 402Q234 402 182 337V98Q222 26 294 26Q345 26 384 80T424 218Z","M61 748Q64 750 489 750H913L954 640Q965 609 976 579T993 533T999 516H979L959 517Q936 579 886 621T777 682Q724 700 655 705T436 710H319Q183 710 183 709Q186 706 348 484T511 259Q517 250 513 244L490 216Q466 188 420 134T330 27L149 -187Q149 -188 362 -188Q388 -188 436 -188T506 -189Q679 -189 778 -162T936 -43Q946 -27 959 6H999L913 -249L489 -250Q65 -250 62 -248Q56 -246 56 -239Q56 -234 118 -161Q186 -81 245 -11L428 206Q428 207 242 462L57 717L56 728Q56 744 61 748Z","M121 647Q121 657 125 670T137 683Q138 683 209 688T282 694Q294 694 294 686Q294 679 244 477Q194 279 194 272Q213 282 223 291Q247 309 292 354T362 415Q402 442 438 442Q468 442 485 423T503 369Q503 344 496 327T477 302T456 291T438 288Q418 288 406 299T394 328Q394 353 410 369T442 390L458 393Q446 405 434 405H430Q398 402 367 380T294 316T228 255Q230 254 243 252T267 246T293 238T320 224T342 206T359 180T365 147Q365 130 360 106T354 66Q354 26 381 26Q429 26 459 145Q461 153 479 153H483Q499 153 499 144Q499 139 496 130Q455 -11 378 -11Q333 -11 305 15T277 90Q277 108 280 121T283 145Q283 167 269 183T234 206T200 217T182 220H180Q168 178 159 139T145 81T136 44T129 20T122 7T111 -2Q98 -11 83 -11Q66 -11 57 -1T48 16Q48 26 85 176T158 471L195 616Q196 629 188 632T149 637H144Q134 637 131 637T124 640T121 647Z","M84 250Q84 372 166 450T360 539Q361 539 377 539T419 540T469 540H568Q583 532 583 520Q583 511 570 501L466 500Q355 499 329 494Q280 482 242 458T183 409T147 354T129 306T124 272V270H568Q583 262 583 250T568 230H124V228Q124 207 134 177T167 112T231 48T328 7Q355 1 466 0H570Q583 -10 583 -20Q583 -32 568 -40H471Q464 -40 446 -40T417 -41Q262 -41 172 45Q84 127 84 250Z","M234 637Q231 637 226 637Q201 637 196 638T191 649Q191 676 202 682Q204 683 299 683Q376 683 387 683T401 677Q612 181 616 168L670 381Q723 592 723 606Q723 633 659 637Q635 637 635 648Q635 650 637 660Q641 676 643 679T653 683Q656 683 684 682T767 680Q817 680 843 681T873 682Q888 682 888 672Q888 650 880 642Q878 637 858 637Q787 633 769 597L620 7Q618 0 599 0Q585 0 582 2Q579 5 453 305L326 604L261 344Q196 88 196 79Q201 46 268 46H278Q284 41 284 38T282 19Q278 6 272 0H259Q228 2 151 2Q123 2 100 2T63 2T46 1Q31 1 31 10Q31 14 34 26T39 40Q41 46 62 46Q130 49 150 85Q154 91 221 362L289 634Q287 635 234 637Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z"],"math":{"e":{"w":17.419,"h":1.149,"d":0.649,"p":[[0,1,1,0,0,1,0,0,429],[1,0.707,0.707,499,-150,1,0,0,467],[2,0.707,0.707,842,-150,1,0,0,551],[3,1,1,1852,0,2,0,0,722],[4,1,1,3186,0,3,0,0,582],[5,1,1,3811,0,3,0,0,255],[6,1,1,4089,0,3,0,0,542],[7,1,1,4645,0,3,0,0,415],[8,1,1,5089,0,3,0,0,493],[9,1,1,5589,0,3,0,0,364],[10,1,1,5981,0,0,0,0,561],[11,1,1,6578,0,4,0,0,666],[12,1,1,7300,0,4,0,0,722],[13,1,1,8078,0,4,0,0,724],[11,1,1,8828,0,4,0,0,666],[14,1,1,9550,0,4,0,0,717],[15,1,1,10300,0,4,0,0,685],[16,1,1,11022,0,0,0,0,422],[17,1,1,11480,0,5,0,0,1048],[18,1,1,12528,0,5,0,0,555],[1,0.707,0.707,13137,-150,5,0,0,467],[19,1,1,13530,0,0,0,0,210],[17,1,1,14253,0,6,0,0,1048],[18,1,1,15301,0,6,0,0,555],[2,0.707,0.707,15910,-150,6,0,0,551],[20,1,1,16364,0,0,0,0,305],[21,1,1,16822,0,0,0,0,416]],"b":{"0":[6161,-649,17238,1150],"1":[39,-158,1231,442],"2":[1908,133,2574,367],"3":[3211,-11,5953,683],"4":[6634,-22,10985,716],"5":[11531,-158,13467,694],"6":[14304,-158,16299,694],"all":[39,-649,17238,1150]}},"m":{"w":18.598,"h":0.85,"d":0.349,"p":[[22,1,1,0,0,1,0,0,857],[2,0.707,0.707,911,-150,1,0,0,551],[3,1,1,1921,0,2,0,0,722],[17,1,1,3255,0,3,0,0,1048],[18,1,1,4470,0,4,0,0,555],[2,0.707,0.707,5079,-150,4,0,0,551],[18,1,1,9534,0,5,0,0,555],[1,0.707,0.707,10143,-150,5,0,0,467],[3,1,1,11091,0,2,0,0,722],[23,1,1,12425,0,6,0,0,572],[16,1,1,12996,0,0,0,0,422],[14,1,1,13454,0,7,0,0,717],[24,1,1,14204,0,7,0,0,735],[24,1,1,14989,0,7,0,0,735],[25,1,1,15774,0,0,0,0,434],[22,1,1,16274,0,1,0,0,857],[2,0.707,0.707,17185,-150,1,0,0,551],[26,1,1,17640,0,0,0,0,434],[20,1,1,18140,0,0,0,0,305]],"b":{"0":[13148,-349,18445,850],"1":[21,-158,17575,442],"2":[1977,133,11813,367],"3":[3306,-22,4303,683],"4":[4518,-158,5469,694],"5":[9582,-158,10473,694],"6":[12456,-11,12997,431],"7":[13486,-22,15724,716],"all":[21,-349,18445,850]}},"s":{"w":17.368,"h":0.85,"d":0.349,"p":[[18,1,1,0,0,1,0,0,555],[1,0.707,0.707,609,-150,1,0,0,467],[3,1,1,1558,0,2,0,0,722],[23,1,1,2892,0,3,0,0,572],[16,1,1,3463,0,0,0,0,422],[17,1,1,3921,0,4,0,0,1048],[27,1,1,5191,0,0,0,0,199],[11,1,1,5691,0,5,0,0,666],[12,1,1,6413,0,5,0,0,722],[13,1,1,7191,0,5,0,0,724],[11,1,1,7941,0,5,0,0,666],[14,1,1,8663,0,5,0,0,717],[15,1,1,9413,0,5,0,0,685],[28,1,1,10135,0,0,0,0,333],[18,1,1,10524,0,6,0,0,555],[1,0.707,0.707,11133,-150,6,0,0,467],[19,1,1,11526,0,0,0,0,210],[14,1,1,12138,0,7,0,0,717],[24,1,1,12888,0,7,0,0,735],[24,1,1,13673,0,7,0,0,735],[25,1,1,14458,0,7,0,0,434],[18,1,1,14958,0,7,0,0,555],[2,0.707,0.707,15567,-150,7,0,0,551],[26,1,1,16021,0,7,0,0,434],[29,1,1,16521,0,0,0,0,294],[20,1,1,16910,0,0,0,0,305]],"b":{"0":[3615,-349,17215,850],"1":[48,-158,939,694],"2":[1614,133,2280,367],"3":[2923,-11,3464,431],"4":[3972,-22,4969,683],"5":[5747,-22,10098,716],"6":[10572,-158,11463,694],"7":[12170,-250,16455,750],"all":[48,-349,17215,850]}},"a":{"w":11.033,"h":1.46,"d":1.172,"p":[[30,1,1,0,0,1,0,0,603],[1,0.707,0.707,673,-150,1,0,0,467],[2,0.707,0.707,1016,-150,1,0,0,551],[3,1,1,2026,0,2,0,0,722],[7,1,1,5395,710,3,0,0,415],[31,1,1,5839,710,3,0,0,516],[32,1,1,6367,710,3,0,0,522],[28,1,1,6923,710,3,0,0,333],[0,1,1,7312,710,3,0,0,429],[1,0.707,0.707,7811,560,3,0,0,467],[2,0.707,0.707,8154,560,3,0,0,551],[29,1,1,8609,710,3,0,0,294],[33,1,1,3580,-710,4,0,0,999],[34,0.707,0.707,4669,-995,4,0,0,503],[35,0.707,0.707,5037,-995,4,0,0,583],[36,0.707,0.707,5509,-995,4,0,0,888],[28,0.707,0.707,6137,-995,4,0,0,333],[1,0.707,0.707,6412,-995,4,0,0,467],[29,0.707,0.707,6755,-995,4,0,0,294],[7,1,1,7247,-710,4,0,0,415],[31,1,1,7691,-710,4,0,0,516],[32,1,1,8219,-710,4,0,0,522],[28,1,1,8775,-710,4,0,0,333],[0,1,1,9164,-710,4,0,0,429],[1,0.707,0.707,9663,-860,4,0,0,467],[34,0.707,0.707,10006,-860,4,0,0,503],[29,1,1,10424,-710,4,0,0,294],[-1,1,1,3480,220,0,7433,60,7433]],"b":{"0":[3480,220,10913,280],"1":[34,-158,1405,442],"2":[2082,133,2748,367],"3":[5423,460,8903,1460],"4":[3636,-1172,10718,40],"all":[34,-1172,10913,1460]}},"g":{"w":11.303,"h":1.149,"d":1.424,"p":[[18,1,1,0,0,1,0,0,555],[1,0.707,0.707,609,-150,1,0,0,467],[3,1,1,1558,0,2,0,0,722],[23,1,1,2892,0,3,0,0,572],[10,1,1,3463,0,0,0,0,561],[37,1,1,4703,0,4,0,0,1388],[2,0.707,0.707,4226,-1147,4,0,0,551],[35,0.707,0.707,4631,-1147,4,0,0,583],[36,0.707,0.707,5102,-1147,4,0,0,888],[28,0.707,0.707,5730,-1147,4,0,0,333],[1,0.707,0.707,6005,-1147,4,0,0,467],[29,0.707,0.707,6348,-1147,4,0,0,294],[30,1,1,6790,0,5,0,0,603],[1,0.707,0.707,7463,-150,5,0,0,467],[2,0.707,0.707,7806,-150,5,0,0,551],[17,1,1,8427,0,6,0,0,1048],[18,1,1,9642,0,7,0,0,555],[2,0.707,0.707,10251,-150,7,0,0,551],[21,1,1,10706,0,0,0,0,416]],"b":{"0":[3643,-649,11122,1150],"1":[48,-158,939,694],"2":[1614,133,2280,367],"3":[2923,-11,3464,431],"4":[4241,-1324,6556,950],"5":[6824,-158,8195,442],"6":[8478,-22,9475,683],"7":[9690,-158,10641,694],"all":[48,-1324,11122,1150]}},"$0":{"w":1.063,"h":0.694,"d":0.158,"p":[[18,1,1,0,0,0,0,0,555],[2,0.707,0.707,609,-150,0,0,0,551]],"b":{"0":[48,-158,999,694],"all":[48,-158,999,694]}},"$1":{"w":1.365,"h":0.442,"d":0.158,"p":[[22,1,1,0,0,0,0,0,857],[2,0.707,0.707,911,-150,0,0,0,551]],"b":{"0":[21,-158,1301,442],"all":[21,-158,1301,442]}},"$2":{"w":1.048,"h":0.683,"d":0.022,"p":[[17,1,1,0,0,0,0,0,1048]],"b":{"0":[51,-22,1048,683],"all":[51,-22,1048,683]}},"$3":{"w":2.32,"h":0.716,"d":0.022,"p":[[14,1,1,0,0,0,0,0,717],[24,1,1,750,0,0,0,0,735],[24,1,1,1535,0,0,0,0,735]],"b":{"0":[32,-22,2270,716],"all":[32,-22,2270,716]}},"$4":{"w":4.444,"h":0.716,"d":0.022,"p":[[11,1,1,0,0,0,0,0,666],[12,1,1,722,0,0,0,0,722],[13,1,1,1500,0,0,0,0,724],[11,1,1,2250,0,0,0,0,666],[14,1,1,2972,0,0,0,0,717],[15,1,1,3722,0,0,0,0,685]],"b":{"0":[56,-22,4407,716],"all":[56,-22,4407,716]}},"$5":{"w":1.296,"h":0.442,"d":0.158,"p":[[0,1,1,0,0,0,0,0,429],[1,0.707,0.707,499,-150,0,0,0,467],[2,0.707,0.707,842,-150,0,0,0,551]],"b":{"0":[39,-158,1231,442],"all":[39,-158,1231,442]}},"$6":{"w":1.47,"h":0.442,"d":0.158,"p":[[30,1,1,0,0,0,0,0,603],[1,0.707,0.707,673,-150,0,0,0,467],[2,0.707,0.707,1016,-150,0,0,0,551]],"b":{"0":[34,-158,1405,442],"all":[34,-158,1405,442]}},"$7":{"w":0.571,"h":0.431,"d":0.011,"p":[[23,1,1,0,0,0,0,0,572]],"b":{"0":[31,-11,572,431],"all":[31,-11,572,431]}}},"symbols":[{"m":"$0","say":"h sub u","mean":"the numbers that neighbor u holds now","col":"#2456F5"},{"m":"$1","say":"m sub u","mean":"the message that u sends","col":"#E0480E"},{"m":"$2","say":"W","mean":"a table of trained numbers, the same for every node","col":"#7A45E6"},{"m":"$3","say":"aggregation","mean":"squeeze many messages into one: sum, average or maximum","col":"#D42A68"},{"m":"$4","say":"concatenate","mean":"put two lists of numbers one after the other","col":"#D42A68"},{"m":"$5","say":"e of v and u","mean":"a raw score: how much v cares about u","col":"#2456F5"},{"m":"$6","say":"alpha of v and u","mean":"the share of attention that v gives to u","col":"#E0480E"},{"m":"$7","say":"sigma","mean":"the bend, such as ReLU","col":"#AD6500"}],"words":[{"word":"message","mean":"what a neighbor sends: its numbers times a table of weights"},{"word":"aggregation","mean":"one list made from all the messages, by sum, average or maximum"},{"word":"activation","mean":"the bend at the end of a layer, such as ReLU"},{"word":"self-message","mean":"a message from a node to itself, so it keeps what it knew"},{"word":"GCN","mean":"graph convolutional network: average the neighbors"},{"word":"GraphSAGE","mean":"squeeze the neighbors, then put the result next to the node's own numbers"},{"word":"concatenation","mean":"putting two lists one after the other"},{"word":"L2 normalization","mean":"dividing a list by its length, so that the length becomes one"},{"word":"mean","mean":"the average of all messages"},{"word":"pool","mean":"a small network for each message, then the largest value at each place"},{"word":"LSTM","mean":"a network that reads a sequence step by step"},{"word":"GAT","mean":"graph attention network: the node learns which neighbors matter"},{"word":"attention weight α","mean":"the share of attention that one neighbor gets"},{"word":"attention mechanism","mean":"the small network that gives each neighbor a score"},{"word":"multi-head attention","mean":"several copies of attention, each with its own weights"},{"word":"batch normalization","mean":"rescale the numbers of a batch to average 0 and spread 1"},{"word":"dropout","mean":"switch off random numbers during training"},{"word":"PReLU","mean":"a ReLU that keeps a small, learned part of the negative numbers"}]};
LESSON(
  (() => {
    const st = (S, cue, x, y, t, c, d = 0.2, o = {}) =>
      S.vec(
        t.map(() => 0.25),
        x,
        y,
        { w: 80, h: 80, num: t, size: 38, q: S.q(cue, 0.45, d), col: c, ...o },
      );
    return {
      id: "7.2",
      tex: {
        e: "\\t1{e_{vu}}\\;\\t2{=}\\;\\t3{\\mathrm{Linear}}\\Big(\\t4{\\mathrm{CONCAT}}\\big(\\t5{W h_v},\\;\\t6{W h_u}\\big)\\Big)",

        m: "\\t1{m_u}\\;\\t2{=}\\;\\t3{W}\\,\\t4{h_u}\\qquad\\qquad\\t5{h_v}\\;\\t2{=}\\;\\t6{\\sigma}\\big(\\t7{\\mathrm{AGG}}\\{\\t1{m_u}\\}\\big)",
        s: "\\t1{h_v}\\;\\t2{=}\\;\\t3{\\sigma}\\big(\\t4{W}\\cdot\\t5{\\mathrm{CONCAT}}(\\t6{h_v},\\,\\t7{\\mathrm{AGG}\\{h_u\\}})\\big)",
        a: "\\t1{\\alpha_{vu}}\\;\\t2{=}\\;\\frac{\\t3{\\exp(e_{vu})}}{\\t4{\\sum_{k\\in N(v)}\\exp(e_{vk})}}",
        g: "\\t1{h_v}\\;\\t2{=}\\;\\t3{\\sigma}\\Big(\\mathop{\\t4{\\sum}}\\limits_{\\t4{u\\in N(v)}}\\t5{\\alpha_{vu}}\\,\\t6{W}\\,\\t7{h_u}\\Big)",
      },
      symbols: [
        { tex: "h_u", col: "#2456F5", say: "h sub u", mean: "the numbers that neighbor u holds now" },
        { tex: "m_u", col: "#E0480E", say: "m sub u", mean: "the message that u sends" },
        { tex: "W", col: "#7A45E6", say: "W", mean: "a table of trained numbers, the same for every node" },
        {
          tex: "\\mathrm{AGG}",
          col: "#D42A68",
          say: "aggregation",
          mean: "squeeze many messages into one: sum, average or maximum",
        },
        {
          tex: "\\mathrm{CONCAT}",
          col: "#D42A68",
          say: "concatenate",
          mean: "put two lists of numbers one after the other",
        },
        { tex: "e_{vu}", col: "#2456F5", say: "e of v and u", mean: "a raw score: how much v cares about u" },
        {
          tex: "\\alpha_{vu}",
          col: "#E0480E",
          say: "alpha of v and u",
          mean: "the share of attention that v gives to u",
        },
        { tex: "\\sigma", col: "#AD6500", say: "sigma", mean: "the bend, such as ReLU" },
      ],
      scenes: [
        {
          name: "Open the box",
          bg: "orange",
          open: { n: "7.2", t: "Inside|*one layer*", sub: "GCN, GraphSAGE and GAT, side by side", size: 130 },
          dot: [985, 720, 0.8],
          say: [
            "Today we open the box. What exactly happens inside one layer of a graph neural network? [a]We build it from two simple steps. Then three famous designs will look easy: GCN, GraphSAGE, and GAT.",
          ],
          draw(S) {
            const { P } = S,
              o = S.io(S.e("a", 0.3) / 1);
            ["GCN", "GraphSAGE", "GAT"].forEach((t, i) =>
              S.pill(t, 1290, S.lerp(560, 260 + i * 95, S.back(S.q("a", 0.6, 0.7 + i * 0.35))), {
                size: 54,
                fill: [P.yellow, P.pink, P.lilac][i],
                q: S.q("a", 0.4, 0.7 + i * 0.35),
              }),
            );
            S.rr(1110, 530, 360, 210, 30);
            S.fill(P.lilac, P.ink, 7);
            S.txt("layer", 1290, 640, { size: 58, f: S.F.h });
            S.at(
              1110,
              530,
              () => {
                S.rr(0, -52, 360, 56, 18);
                S.fill("#CDBBFF", P.ink, 7);
              },
              { rot: -o * 1.8 },
            );
          },
        },
        {
          name: "Two steps",
          bg: "blue",
          t: "Step 1: *message.* Step 2: *aggregate.*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "message", "what a neighbor sends: its numbers times a table of weights"],
            ["w2", "aggregation", "one list made from all the messages, by sum, average or maximum"],
            ["c", "activation", "the bend at the end of a layer, such as ReLU"],
          ],
          say: [
            "Here are the two steps in symbols. [a]Neighbor {*u*|u} has some numbers, {*h*|h}. It multiplies them by a trained table, {*W*|W}. [w1]That is its message, {*m*|m}.",
            "[b]Then node {*v*|v} [w2]squeezes all the messages into one. It can add them, average them, or take the biggest. The order never matters, so the names of the nodes do not matter either. [c]A bend, sigma, comes at the end.",
          ],
          draw(S) {
            const { P } = S;
            S.read("m", {
              x: 800,
              y: 440,
              z: 120,
              a: 125,
              b: 1480,
              ly: 620,
              cols: { 1: P.mo, 3: P.ml, 4: P.mb, 5: P.mo, 6: P.my, 7: P.mp },
              st: [
                ["a", [1, 3, 4], "what neighbor u sends", P.ml],
                ["b", [7], "sum, average or maximum", P.mp],
                ["c", [6], "the bend", P.ink],
              ],
            });
          },
        },
        {
          name: "Do not forget yourself",
          bg: "yellow",
          t: "Do not forget *yourself*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["a", "self-message", "a message from a node to itself, so it keeps what it knew"]],
          say: [
            "One problem. If a node only listens to others, it forgets what it knew. [a]So the node also sends a message to itself, often with its own table of weights. [b]Then it combines both: what the neighbors said, and what it knew already.",
          ],
          draw(S) {
            const { P } = S,
              q = S.q("a", 0.7, 0.3),
              N = { v: [700, 480, "v"], a: [330, 330, ""], b: [300, 520, ""], c: [380, 700, ""] };
            S.net(N, "a>v b>v c>v", {
              r: 52,
              rr: { v: 76 },
              col: { a: P.sky, b: P.sky, c: P.sky, v: P.yellow },
              pk: [0, 1, 2, 3, 4, 5].flatMap((r) =>
                ["a", "b", "c"].map((k, i) => [k + ">v", 1, 1.5 + r * 1.7 + i * 0.1, undefined, P.sky]),
              ),
            });
            const p = [];
            for (let i = 0; i <= 30; i++) {
              const a = -2.5 + (i / 30) * 5;
              p.push([830 + Math.cos(a + S.PI) * -1 * 0 + 95 * Math.cos(a), 480 + 70 * Math.sin(a)]);
            }
            S.poly(
              p.map(([x, y]) => [x - 10, y]),
              { col: P.orange, w: 10, q },
            );
            S.pill("neighbors", 1180, 350, { size: 44, fill: P.sky, q: S.q("b", 0.4, 0.8) });
            S.lab("+", 1180, 435, { size: 64, q: S.q("b", 0.4, 1.6) });
            S.pill("myself", 1180, 520, { size: 44, q: S.q("b", 0.4, 2) });
          },
        },
        {
          name: "GCN: a plain average",
          bg: "pink",
          t: "GCN: *a plain average*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "GCN", "graph convolutional network: average the neighbors"]],
          say: [
            "Now the famous designs. [w1]The first is GCN, the graph convolutional network. [a]Every neighbor sends its numbers, divided by the number of neighbors. The node adds them up. So it is simply an average.",
            "[b]Three neighbors hold two and zero, zero and two, four and one. The average is two, and one. Everybody has the same weight: one third.",
          ],
          draw(S) {
            const { P } = S;
            [
              [2, 0],
              [0, 2],
              [4, 1],
            ].forEach((v, i) => {
              const y = 340 + i * 150;
              S.circ(210, y, 46 * S.back(S.q(1, 0.4, 0.4 + i * 0.12)), P.sky, P.ink, 6);
              st(S, 1, 360, y, v, P.yellow, 0.6 + i * 0.12, { dir: "h" });
              S.link(S.sBox(360, y, 160, 80, 6), S.sC(890, 490, 80, 6), {
                arrow: 1,
                w: 8,
                q: S.q("a", 0.5, 0.4 + i * 0.2),
              });
              S.pill("1/3", 620, 340 + i * 150 + (490 - 340 - i * 150) * 0.42, {
                size: 36,
                fill: P.ink,
                q: S.q("a", 0.4, 2.4 + i * 0.2),
              });
            });
            S.circ(890, 490, 80 * S.back(S.q(1, 0.5, 0.7)), P.yellow, P.ink, 6);
            S.txt("v", 890, 490, { size: 60 * S.q(1, 0.5, 0.7) + 0.1, f: S.F.h });
            S.arrow(S.sC(890, 490, 80, 6), S.sBox(1190, 490, 160, 80, 6), S.q("b", 0.4, 4.2));
            st(S, "b", 1190, 490, [2, 1], P.orange, 4.5, { dir: "h" });
          },
        },
        {
          name: "GraphSAGE: keep them apart",
          bg: "blue",
          t: "GraphSAGE: *keep them apart*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "GraphSAGE", "squeeze the neighbors, then put the result next to the node's own numbers"],
            ["w2", "concatenation", "putting two lists one after the other"],
            ["w3", "L2 normalization", "dividing a list by its length, so that the length becomes one"],
          ],
          say: [
            "[w1]The second is GraphSAGE. [a]First, squeeze the neighbors, with an average, a maximum, or something fancier. [b]Then put the result next to the node's own numbers, instead of mixing them. [w2]This is called concatenation. [c]Then multiply by one table, and bend.",
            "[d]There is also an optional extra. [w3]Rescale every result to length one. For example, three and four become zero point six and zero point eight. The direction stays, only the length changes.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("s", {
              x: 800,
              y: S.lerp(440, 330, u),
              z: S.lerp(118, 92, u),
              a: 125,
              b: 1470,
              ly: S.lerp(620, 440, u),
              cols: { 1: P.mo, 3: P.my, 4: P.ml, 5: P.mp, 6: P.mo, 7: P.mb },
              st: [
                ["a", [7], "squeeze the neighbors", P.blue],
                ["b", [5, 6], "put them side by side", P.mp],
                ["c", [3, 4], "one table, then bend", P.ml],
                ["d", null],
              ],
            });
            if (S.on("d")) {
              S.poly(
                [
                  [260, 740],
                  [620, 740],
                ],
                { w: 6, q: S.q("d", 0.5, 0.4) },
              );
              S.poly(
                [
                  [260, 740],
                  [260, 500],
                ],
                { w: 6, q: S.q("d", 0.5, 0.4) },
              );
              const k = S.io(S.e("d", 5) / 1.4),
                L = S.lerp(1, 0.34, k),
                e = [260 + (300 * 0.6 * 1.15 * L) / 0.95, 740 - 300 * 0.8 * L];
              S.link(
                { x: 260, y: 740, w: 2, h: 2, rad: 1 },
                { x: e[0], y: e[1], w: 2, h: 2, rad: 1 },
                { arrow: 1, w: 12, col: P.orange, q: S.q("d", 0.5, 1.2) },
              );
              S.flip(
                [
                  ["d", "(3, 4), length 5"],
                  [["d", 6], "(0.6, 0.8), length 1"],
                ],
                (t) => S.pill(t, 900, 620, { size: 50, fill: P.orange, q: S.q("d", 0.5, 3) }),
              );
            }
          },
        },
        {
          name: "Three ways to squeeze",
          bg: "yellow",
          t: "Three ways to *squeeze*",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "mean", "the average of all messages"],
            ["b", "pool", "a small network for each message, then the largest value at each place"],
            ["c", "LSTM", "a network that reads a sequence step by step"],
          ],
          say: [
            "What does something fancier mean? GraphSAGE offers three ways to squeeze. [a]The mean is just the average.",
            "[b]Pool sends every message through a small network first. Then it takes the largest value at each place.",
            "[c]And an LSTM reads the messages one by one. It was made for sequences, and a sequence has an order. Neighbors do not. So we shuffle them again and again, until the order stops mattering.",
          ],
          draw(S) {
            const { P } = S,
              M = [
                [1, 3],
                [4, 0],
                [1, 3],
              ],
              row = (cue, out, d) => {
                M.forEach((v, i) =>
                  S.vec(
                    v.map((q) => q / 5),
                    -120,
                    -80 + i * 82,
                    { dir: "h", w: 58, h: 60, num: v.map(String), col: P.sky },
                  ),
                );
                S.arrow(S.sBox(-120, 2, 116, 120, 6), S.sBox(120, 2, 124, 66, 6), S.q(cue, 0.5, d));
                S.vec(
                  out.map((q) => q / 5),
                  120,
                  2,
                  { dir: "h", w: 62, h: 66, num: out.map(String), q: S.q(cue, 0.5, d + 0.3) },
                );
              };
            S.side(
              [
                ["a", "Mean", "the average", P.white, () => row("a", [2, 2], 0.8)],
                ["b", "Pool", "small network, then the largest", P.white, () => row("b", [4, 3], 3)],
                [
                  "c",
                  "LSTM",
                  "read one by one, in shuffled order",
                  P.white,
                  () => {
                    const k = Math.floor(Math.max(0, S.e("c", 6) / 1.4)) % 3,
                      f = S.io(S.cl(((Math.max(0, S.e("c", 6)) / 1.4) % 1) * 2));
                    [0, 1, 2].forEach((i) => {
                      const y = (n) => -80 + ((i + n) % 3) * 82;
                      S.vec(
                        M[i].map((q) => q / 5),
                        -130,
                        S.lerp(y(k), y(k + 1), S.e("c", 6) > 0 ? f : 0),
                        { dir: "h", w: 58, h: 60, num: M[i].map(String), col: [P.sky, P.pink, P.yellow][i] },
                      );
                    });
                    S.mach("LSTM", 100, 2, 190, 110, { size: 36 });
                    S.arrow(S.sBox(-130, 2, 116, 120, 6), S.sBox(100, 2, 190, 110, 6), S.q("c", 0.5, 0.8));
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "GAT: pay attention",
          bg: "lilac",
          t: "GAT: *pay attention*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "GAT", "graph attention network: the node learns which neighbors matter"],
            ["b", "attention weight α", "the share of attention that one neighbor gets"],
          ],
          say: [
            "[w1]The third is GAT, the graph attention network. In GCN, all the neighbors count the same. But some neighbors matter more than others.",
            "[a]So a small network looks at the node and one neighbor, and gives a score. Say the scores are two, one, and zero. [b]Softmax turns them into shares: sixty seven percent, twenty four percent, and nine percent. The shares add up to one.",
            "[c]Now the node takes a weighted sum. It listens a lot to the first neighbor, and barely to the last.",
          ],
          draw(S) {
            const { P } = S,
              sh = [0.665, 0.245, 0.09],
              b = S.q("b", 0.8, 0.6),
              N = { v: [720, 490, "v"], a: [260, 330, ""], b: [230, 490, ""], c: [260, 660, ""] };
            ["a", "b", "c"].forEach((k, i) =>
              S.link(S.sC(...N[k].slice(0, 2), 52, 6), S.sC(720, 490, 78, 6), {
                w: S.lerp(9, 4 + sh[i] * 42, b),
                col: S.mix(P.ink, P.orange, b * sh[i] * 1.3),
                q: S.q(1, 0.5, 0.6),
                id: k,
              }),
            );
            S.net(N, "", { r: 52, rr: { v: 78 }, col: { a: P.sky, b: P.sky, c: P.sky, v: P.yellow } });
            [0, 1, 2].forEach((i) => {
              const p = [
                [470, 383],
                [470, 490],
                [470, 600],
              ][i];
              S.pill("score " + (2 - i), p[0], p[1], {
                size: 32,
                fill: P.ink,
                q: S.q("a", 0.4, 3.6 + i * 0.5) * (1 - S.q("b", 0.3)),
              });
            });
            S.bars(
              [
                ["1st", 0.665, P.orange, "67%"],
                ["2nd", 0.245, P.yellow, "24%"],
                ["3rd", 0.09, P.sky, "9%"],
              ],
              1160,
              640,
              400,
              380,
              { max: 0.8, q: (i) => S.q("b", 0.6, 1.6 + i * 0.8) },
            );
          },
        },
        {
          name: "Attention in symbols",
          bg: "blue",
          t: "Attention, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "In symbols. [a]On top is the score of one neighbor, made positive with an exponential. [b]Below is the sum over all the neighbors. [c]So alpha is a share between zero and one. [g]And the layer is the same weighted sum as before, now with alpha in it. [h]The scores are learned together with everything else. Nobody tells the network who is important.",
          ],
          draw(S) {
            const { P } = S;
            S.show(1, ["g", 0.1], () =>
              S.read("a", {
                x: 740,
                y: 430,
                z: 135,
                ly: 655,
                cols: { 1: P.mo, 3: P.mb, 4: P.mp },
                st: [
                  ["a", [3], "one neighbor", P.blue],
                  ["b", [4], "all the neighbors", P.mp],
                  ["c", [1], "a share from 0 to 1", P.orange],
                ],
              }),
            );
            if (S.on("g"))
              S.read("g", {
                cue: "g",
                d: 0.4,
                x: 740,
                y: 430,
                z: 150,
                ly: 655,
                cols: { 1: P.mo, 3: P.my, 4: P.mp, 5: P.mo, 6: P.ml, 7: P.mb },
                st: [
                  [["g", 1.2], [5], "the share of attention", P.orange],
                  ["h", null, "everything is learned", P.ink],
                ],
              });
          },
        },
        {
          name: "Where the score comes from",
          bg: "yellow",
          t: [
            [1, "Where does the *score* come from?"],
            ["d", "Why attention is *handy*"],
          ],
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["c", "attention mechanism", "the small network that gives each neighbor a score"]],
          say: [
            "And where does the score {*e*|e} come from? [a]Take the two nodes, both multiplied by {*W*|W}. [b]Put them side by side. [c]Then one small layer turns that long list into a single number. This part is called the attention mechanism, and it is trained too.",
            "[d]Attention is handy for more reasons. All the scores can be computed at the same time. [f]The small layer is the same for every edge, so it does not grow with the graph. [g]It looks only at direct neighbors. [h]And it works on graphs it has never seen.",
          ],
          draw(S) {
            const { P } = S;
            S.show(1, "d", () =>
              S.read("e", {
                x: 780,
                y: 445,
                z: 120,
                b: 1470,
                cols: { 1: P.mp, 3: P.ml, 4: P.my, 5: P.mo, 6: P.mb },
                ly: 700,
                st: [
                  ["a", [5, 6], "the two nodes", P.orange],
                  ["b", [4], "side by side", P.my],
                  ["c", [3], "one small layer", P.ml],
                ],
              }),
            );
            S.list(
              [
                ["d", "all scores at the same time", P.orange, 2],
                ["f", "one small layer for every edge", P.blue],
                ["g", "looks only at neighbors", P.ml],
                ["h", "works on new graphs", P.ink],
              ],
              720,
              320,
              { dy: 122, size: 50 },
            );
          },
        },
        {
          name: "Many heads",
          bg: "pink",
          t: "Several heads *see more*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "multi-head attention", "several copies of attention, each with its own weights"]],
          say: [
            "Learning attention can be shaky. The trick is to do it several times in parallel. [a]Each copy has its own weights, and looks for something else. [w1]The copies are called heads. [b]Then we put their results side by side, or average them.",
          ],
          draw(S) {
            const { P } = S;
            [P.orange, P.blue, P.ml].forEach((c, i) => {
              const x = 250,
                y = 325 + i * 165,
                w = [
                  [16, 5, 3],
                  [3, 16, 6],
                  [6, 4, 16],
                ][i],
                q = S.q("a", 0.5, 0.3 + i * 0.6);
              S.at(
                0,
                0,
                () => {
                  [
                    [x - 80, y - 50],
                    [x - 95, y + 5],
                    [x - 75, y + 60],
                  ].forEach((p, j) => {
                    S.link(S.sC(...p, 22, 5), S.sC(x + 90, y, 36, 5), { w: w[j], col: c, id: "h" + i + j });
                    S.circ(...p, 22, P.sky, P.ink, 5);
                  });
                  S.circ(x + 90, y, 36, P.yellow, P.ink, 5);
                },
                { a: q },
              );
              S.lab("head " + (i + 1), x + 230, y, { size: 38, q });
              S.vec([0.8, 0.4], 700, y, { dir: "h", w: 74, h: 74, col: c, q: S.q("a", 0.4, 0.8 + i * 0.6) });
              S.arrow(
                { x: 700, y, w: 154, h: 80, rad: 10 },
                { x: 960, y: 490, w: 110, h: 110, rad: 20 },
                S.q("b", 0.5, 0.2 + i * 0.1),
              );
            });
            [P.orange, P.blue, P.ml].forEach((c, i) =>
              S.vec([0.8, 0.4], 1055 + i * 130, 490, {
                dir: "h",
                w: 62,
                h: 80,
                col: c,
                q: S.q("b", 0.5, 1 + i * 0.15),
              }),
            );
            S.lab("side by side", 1185, 590, { size: 36, q: S.q("b", 0.5, 1.4) });
          },
        },
        {
          name: "Three helpers from deep learning",
          bg: "yellow",
          t: "Helpers from *deep learning*",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "batch normalization", "rescale the numbers of a batch to average 0 and spread 1"],
            ["b", "dropout", "switch off random numbers during training"],
            ["w1", "PReLU", "a ReLU that keeps a small, learned part of the negative numbers"],
          ],
          say: [
            "In practice, a layer also gets a few helpers. [a]Batch normalization shifts and rescales the numbers, so that they have average zero, and a standard spread. Two, four, six becomes minus one point two two, zero, and one point two two. Then the layer learns its own best shift and spread. Training becomes calmer.",
            "[b]Dropout switches off random numbers during training. The network cannot rely on one single number. [c]And the bend, such as ReLU, lets it learn more than straight lines. [w1]A popular version, PReLU, keeps a small part of the negative numbers, and learns how much.",
          ],
          draw(S) {
            const { P } = S,
              ti = Math.floor(S.t * 0.7),
              fr = S.cl((S.t * 0.7 - ti) * 5);
            S.side(
              [
                [
                  "a",
                  "batch norm",
                  "calmer numbers",
                  P.white,
                  () => {
                    const u = S.io(S.e("a", 5) / 1.4);
                    [2, 4, 6].forEach((v, i) => {
                      const n = [-1.22, 0, 1.22][i],
                        y = S.lerp(70 - v * 24, -n * 62, u);
                      S.circ(-90 + i * 90, y, 30, [P.pink, P.yellow, P.sky][i], P.ink, 5);
                      S.txt(u < 0.5 ? String(v) : ["−1.2", "0", "1.2"][i], -90 + i * 90, y - 50, {
                        size: 32,
                        f: S.F.h,
                      });
                    });
                  },
                ],
                [
                  "b",
                  "dropout",
                  "switch some off",
                  P.white,
                  () => {
                    for (let i = 0; i < 9; i++) {
                      const off = (k) => ((k * 7 + i * 5) % 9 < 3 ? 1 : 0),
                        o = S.on("b", 1) ? S.lerp(off(ti - 1), off(ti), fr) * S.q("b", 0.4, 1) : 0;
                      S.circ(
                        -80 + (i % 3) * 80,
                        -80 + Math.floor(i / 3) * 80,
                        30,
                        S.mix(P.orange, "#EFEAF6", o),
                        P.ink,
                        5,
                      );
                    }
                  },
                ],
                [
                  "c",
                  "the bend",
                  "more than lines",
                  P.white,
                  () => {
                    S.poly(
                      [
                        [-140, 40],
                        [0, 40],
                        [120, -95],
                      ],
                      { col: P.orange, w: 14, q: S.q("c", 0.8, 0.6) },
                    );
                    S.poly(
                      [
                        [-150, 55],
                        [150, 55],
                      ],
                      { w: 6 },
                    );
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
            "One layer: messages from the neighbors and yourself, squeezed into one",
            "GCN averages. GraphSAGE keeps the node and its neighbors side by side",
            "GAT learns who deserves attention",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]In one layer, the messages from your neighbors, and from yourself, are squeezed into one. [b]GCN takes an average. GraphSAGE keeps the node and its neighbors side by side. [c]And GAT learns who deserves attention.",
          ],
        },
      ],
    };
  })(),
);
