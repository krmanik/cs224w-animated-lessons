(window.BUILD=window.BUILD||{})["10.1"]={"say":["So far, every edge meant the same thing. The real world is richer. A drug treats a disease. A drug causes a side effect. A protein is linked to a disease. A graph with several kinds of nodes and edges is called heterogeneous.","Such a graph has four parts. Nodes, and edges, as always. But now every node also has a type, such as drug or disease. And every edge has a relation type, such as treats or causes. The edges also have a direction: the pill treats the disease, not the other way around.","Do you always need this? Not if the types only say what a node is. Then you can write the type into its features. You need it when nodes talk differently along each kind of edge.","How do we run a graph neural network on this? A plain GCN has one table of weights for all neighbors. But a drug that treats you, and a drug that harms you, should not send the same message.","So use a different table for each relation. Blue edges use the blue table, and pink edges use the pink one. This is the relational GCN, called RGCN.","Here is the formula. It is the one from lesson six, with one more sum. Go through every relation *r*. For each one, go through the neighbors with that relation, take their average, by dividing by how many there are, and use the table of that relation. Finally, add what the node knew itself, with its own table.","There is one danger. Say a table is one hundred by one hundred. That is ten thousand numbers. With one hundred relations, it is one million, for a single layer! Rare relations will not have enough data to learn from.","Fix one: keep only small blocks on the diagonal, and zeros everywhere else. With ten blocks, each table needs only one thousand numbers.","Fix two: share. Learn ten basic tables, and mix them. Then each relation only learns ten numbers, how much of each basic table it takes.","Now let us guess a missing edge. First, we need a score. Take the embedding of *u*, and the embedding of *v*. Between them sits a table for the relation, *W* sub *r*. So the same two nodes get a different score for treats than for causes.","For the training, we want a high score for the real edge. And we want a low score for a wrong edge, from *u* to some other node, *w*. That is a negative edge. Check first that it is not in the graph, or we would punish a true fact.","What can we do with it? We can label nodes, as before. And we can guess missing edges, of a given kind.","Take the true edge, and a few wrong ones. To make a wrong one, keep the start and the relation, and pick another end. Give all of them a score. The true edge should win. If it comes second, its rank is two. We often report how frequently the true edge is among the best ten. That is called hits at ten. Another score is one divided by the rank. Here, that is one half.","Three things to remember. Real graphs have many kinds of nodes and edges. RGCN uses one table of weights for each relation. If that makes too many tables, use small blocks, or share a few basic ones."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.2978],["b",0,0.6889]],"g1":0},{"g0":1,"cues":[["a",1,0.1082],["b",1,0.1493],["c",1,0.2164],["d",1,0.444]],"g1":2},{"g0":3,"cues":[["a",4,0],["b",4,0.7297]],"g1":4},{"g0":5,"cues":[["a",5,0.2298],["b",5,0.3236],["c",5,0.5146],["d",5,0.6926],["e",5,0.8091]],"g1":5},{"g0":6,"cues":[["a",7,0],["w1",7,0.0662],["b",8,0],["w2",8,0.1176]],"g1":8},{"g0":9,"cues":[["a",9,0.2478],["b",9,0.4609],["c",10,0],["d",10,0.2555]],"g1":10},{"g0":11,"cues":[["a",12,0],["b",12,0.3207],["c",12,0.462],["w1",12,0.7473],["w2",12,0.8234]],"g1":12},{"g0":13,"cues":[["a",13,0.1307],["b",13,0.3719],["c",13,0.6231]],"g1":13}],"glyphs":["M118 -162Q120 -162 124 -164T135 -167T147 -168Q160 -168 171 -155T187 -126Q197 -99 221 27T267 267T289 382V385H242Q195 385 192 387Q188 390 188 397L195 425Q197 430 203 430T250 431Q298 431 298 432Q298 434 307 482T319 540Q356 705 465 705Q502 703 526 683T550 630Q550 594 529 578T487 561Q443 561 443 603Q443 622 454 636T478 657L487 662Q471 668 457 668Q445 668 434 658T419 630Q412 601 403 552T387 469T380 433Q380 431 435 431Q480 431 487 430T498 424Q499 420 496 407T491 391Q489 386 482 386T428 385H372L349 263Q301 15 282 -47Q255 -132 212 -173Q175 -205 139 -205Q107 -205 81 -186T55 -132Q55 -95 76 -78T118 -61Q162 -61 162 -103Q162 -122 151 -136T127 -157L118 -162Z","M21 287Q22 290 23 295T28 317T38 348T53 381T73 411T99 433T132 442Q161 442 183 430T214 408T225 388Q227 382 228 382T236 389Q284 441 347 441H350Q398 441 422 400Q430 381 430 363Q430 333 417 315T391 292T366 288Q346 288 334 299T322 328Q322 376 378 392Q356 405 342 405Q286 405 239 331Q229 315 224 298T190 165Q156 25 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 114 189T154 366Q154 405 128 405Q107 405 92 377T68 316T57 280Q55 278 41 278H27Q21 284 21 287Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M21 287Q21 295 30 318T55 370T99 420T158 442Q204 442 227 417T250 358Q250 340 216 246T182 105Q182 62 196 45T238 27T291 44T328 78L339 95Q341 99 377 247Q407 367 413 387T427 416Q444 431 463 431Q480 431 488 421T496 402L420 84Q419 79 419 68Q419 43 426 35T447 26Q469 29 482 57T512 145Q514 153 532 153Q551 153 551 144Q550 139 549 130T540 98T523 55T498 17T462 -8Q454 -10 438 -10Q372 -10 347 46Q345 45 336 36T318 21T296 6T267 -6T233 -11Q189 -11 155 7Q103 38 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z","M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M137 683Q138 683 209 688T282 694Q294 694 294 685Q294 674 258 534Q220 386 220 383Q220 381 227 388Q288 442 357 442Q411 442 444 415T478 336Q478 285 440 178T402 50Q403 36 407 31T422 26Q450 26 474 56T513 138Q516 149 519 151T535 153Q555 153 555 145Q555 144 551 130Q535 71 500 33Q466 -10 419 -10H414Q367 -10 346 17T325 74Q325 90 361 192T398 345Q398 404 354 404H349Q266 404 205 306L198 293L164 158Q132 28 127 16Q114 -11 83 -11Q69 -11 59 -2T48 16Q48 30 121 320L195 616Q195 629 188 632T149 637H128Q122 643 122 645T124 664Q129 683 137 683Z","M55 642T55 648T59 659T66 666T71 668H708Q723 660 723 648T708 628H409V15Q402 2 391 0Q387 0 384 1T379 3T375 6T373 9T371 13T369 16V628H71Q70 628 67 630T59 637Z","M436 683Q450 683 486 682T553 680Q604 680 638 681T677 682Q695 682 695 674Q695 670 692 659Q687 641 683 639T661 637Q636 636 621 632T600 624T597 615Q597 603 613 377T629 138L631 141Q633 144 637 151T649 170T666 200T690 241T720 295T759 362Q863 546 877 572T892 604Q892 619 873 628T831 637Q817 637 817 647Q817 650 819 660Q823 676 825 679T839 682Q842 682 856 682T895 682T949 681Q1015 681 1034 683Q1048 683 1048 672Q1048 666 1045 655T1038 640T1028 637Q1006 637 988 631T958 617T939 600T927 584L923 578L754 282Q586 -14 585 -15Q579 -22 561 -22Q546 -22 542 -17Q539 -14 523 229T506 480L494 462Q472 425 366 239Q222 -13 220 -15T215 -19Q210 -22 197 -22Q178 -22 176 -15Q176 -12 154 304T131 622Q129 631 121 633T82 637H58Q51 644 51 648Q52 671 64 683H76Q118 680 176 680Q301 680 313 683H323Q329 677 329 674T327 656Q322 641 318 637H297Q236 634 232 620Q262 160 266 136L501 550L499 587Q496 629 489 632Q483 636 447 637Q428 637 422 639T416 648Q416 650 418 660Q419 664 420 669T421 676T424 680T428 682T436 683Z","M62 -22T47 -22T32 -11Q32 -1 56 24T83 55Q113 96 138 172T180 320T234 473T323 609Q364 649 419 677T531 705Q559 705 578 696T604 671T615 645T618 623V611Q618 582 615 571T598 548Q581 531 558 520T518 509Q503 509 503 520Q503 523 505 536T507 560Q507 590 494 610T452 630Q423 630 410 617Q367 578 333 492T271 301T233 170Q211 123 204 112L198 103L224 102Q281 102 369 79T509 52H523Q535 64 544 87T579 128Q616 152 641 152Q656 152 656 142Q656 101 588 40T433 -22Q381 -22 289 1T156 28L141 29L131 20Q111 0 87 -11Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M42 46H56Q95 46 103 60V68Q103 77 103 91T103 124T104 167T104 217T104 272T104 329Q104 366 104 407T104 482T104 542T103 586T103 603Q100 622 89 628T44 637H26V660Q26 683 28 683L38 684Q48 685 67 686T104 688Q121 689 141 690T171 693T182 694H185V379Q185 62 186 60Q190 52 198 49Q219 46 247 46H263V0H255L232 1Q209 2 183 2T145 3T107 3T57 1L34 0H26V46H42Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M329 409Q373 453 429 453Q459 453 472 434T485 396Q485 382 476 371T449 360Q416 360 412 390Q410 404 415 411Q415 412 416 414V415Q388 412 363 393Q355 388 355 386Q355 385 359 381T368 369T379 351T388 325T392 292Q392 230 343 187T222 143Q172 143 123 171Q112 153 112 133Q112 98 138 81Q147 75 155 75T227 73Q311 72 335 67Q396 58 431 26Q470 -13 470 -72Q470 -139 392 -175Q332 -206 250 -206Q167 -206 107 -175Q29 -140 29 -75Q29 -39 50 -15T92 18L103 24Q67 55 67 108Q67 155 96 193Q52 237 52 292Q52 355 102 398T223 442Q274 442 318 416L329 409ZM299 343Q294 371 273 387T221 404Q192 404 171 388T145 343Q142 326 142 292Q142 248 149 227T179 192Q196 182 222 182Q244 182 260 189T283 207T294 227T299 242Q302 258 302 292T299 343ZM403 -75Q403 -50 389 -34T348 -11T299 -2T245 0H218Q151 0 138 -6Q118 -15 107 -34T95 -74Q95 -84 101 -97T122 -127T170 -155T250 -167Q319 -167 361 -139T403 -75Z","M184 -11Q116 -11 74 34T31 147Q31 247 104 333T274 430Q275 431 414 431H552Q553 430 555 429T559 427T562 425T565 422T567 420T569 416T570 412T571 407T572 401Q572 357 507 357Q500 357 490 357T476 358H416L421 348Q439 310 439 263Q439 153 359 71T184 -11ZM361 278Q361 358 276 358Q152 358 115 184Q114 180 114 178Q106 141 106 117Q106 67 131 47T188 26Q242 26 287 73Q316 103 334 153T356 233T361 278Z","M152 251Q152 646 388 850H416Q422 844 422 841Q422 837 403 816T357 753T302 649T255 482T236 250Q236 124 255 19T301 -147T356 -251T403 -315T422 -340Q422 -343 416 -349H388Q359 -325 332 -296T271 -213T212 -97T170 56T152 251Z","M305 251Q305 -145 69 -349H56Q43 -349 39 -347T35 -338Q37 -333 60 -307T108 -239T160 -136T204 27T221 250T204 473T160 636T108 740T60 807T35 839Q35 850 50 850H56H69Q197 743 256 566Q305 425 305 251Z","M180 96T180 250T205 541T266 770T353 944T444 1069T527 1150H555Q561 1144 561 1141Q561 1137 545 1120T504 1072T447 995T386 878T330 721T288 513T272 251Q272 133 280 56Q293 -87 326 -209T399 -405T475 -531T536 -609T561 -640Q561 -643 555 -649H527Q483 -612 443 -568T353 -443T266 -270T205 -41Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M580 385Q580 406 599 424T641 443Q659 443 674 425T690 368Q690 339 671 253Q656 197 644 161T609 80T554 12T482 -11Q438 -11 404 5T355 48Q354 47 352 44Q311 -11 252 -11Q226 -11 202 -5T155 14T118 53T104 116Q104 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Q21 293 29 315T52 366T96 418T161 441Q204 441 227 416T250 358Q250 340 217 250T184 111Q184 65 205 46T258 26Q301 26 334 87L339 96V119Q339 122 339 128T340 136T341 143T342 152T345 165T348 182T354 206T362 238T373 281Q402 395 406 404Q419 431 449 431Q468 431 475 421T483 402Q483 389 454 274T422 142Q420 131 420 107V100Q420 85 423 71T442 42T487 26Q558 26 600 148Q609 171 620 213T632 273Q632 306 619 325T593 357T580 385Z","M35 1138Q35 1150 51 1150H56H69Q113 1113 153 1069T243 944T330 771T391 541T416 250T391 -40T330 -270T243 -443T152 -568T69 -649H56Q43 -649 39 -647T35 -637Q65 -607 110 -548Q283 -316 316 56Q324 133 324 251Q324 368 316 445Q278 877 48 1123Q36 1137 35 1138Z","M117 59Q117 26 142 26Q179 26 205 131Q211 151 215 152Q217 153 225 153H229Q238 153 241 153T246 151T248 144Q247 138 245 128T234 90T214 43T183 6T137 -11Q101 -11 70 11T38 85Q38 97 39 102L104 360Q167 615 167 623Q167 626 166 628T162 632T157 634T149 635T141 636T132 637T122 637Q112 637 109 637T101 638T95 641T94 647Q94 649 96 661Q101 680 107 682T179 688Q194 689 213 690T243 693T254 694Q266 694 266 686Q266 675 193 386T118 83Q118 81 118 75T117 65V59Z","M56 237T56 250T70 270H369V420L370 570Q380 583 389 583Q402 583 409 568V270H707Q722 262 722 250T707 230H409V-68Q401 -82 391 -82H389H387Q375 -82 369 -68V230H70Q56 237 56 250Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z","M84 250Q84 372 166 450T360 539Q361 539 377 539T419 540T469 540H568Q583 532 583 520Q583 511 570 501L466 500Q355 499 329 494Q280 482 242 458T183 409T147 354T129 306T124 272V270H568Q583 262 583 250T568 230H124V228Q124 207 134 177T167 112T231 48T328 7Q355 1 466 0H570Q583 -10 583 -20Q583 -32 568 -40H471Q464 -40 446 -40T417 -41Q262 -41 172 45Q84 127 84 250Z","M234 637Q231 637 226 637Q201 637 196 638T191 649Q191 676 202 682Q204 683 299 683Q376 683 387 683T401 677Q612 181 616 168L670 381Q723 592 723 606Q723 633 659 637Q635 637 635 648Q635 650 637 660Q641 676 643 679T653 683Q656 683 684 682T767 680Q817 680 843 681T873 682Q888 682 888 672Q888 650 880 642Q878 637 858 637Q787 633 769 597L620 7Q618 0 599 0Q585 0 582 2Q579 5 453 305L326 604L261 344Q196 88 196 79Q201 46 268 46H278Q284 41 284 38T282 19Q278 6 272 0H259Q228 2 151 2Q123 2 100 2T63 2T46 1Q31 1 31 10Q31 14 34 26T39 40Q41 46 62 46Q130 49 150 85Q154 91 221 362L289 634Q287 635 234 637Z","M34 159Q34 268 120 355T306 442Q362 442 394 418T427 355Q427 326 408 306T360 285Q341 285 330 295T319 325T330 359T352 380T366 386H367Q367 388 361 392T340 400T306 404Q276 404 249 390Q228 381 206 359Q162 315 142 235T121 119Q121 73 147 50Q169 26 205 26H209Q321 26 394 111Q403 121 406 121Q410 121 419 112T429 98T420 83T391 55T346 25T282 0T202 -11Q127 -11 81 37T34 159Z","M96 585Q152 666 249 666Q297 666 345 640T423 548Q460 465 460 320Q460 165 417 83Q397 41 362 16T301 -15T250 -22Q224 -22 198 -16T137 16T82 83Q39 165 39 320Q39 494 96 585ZM321 597Q291 629 250 629Q208 629 178 597Q153 571 145 525T137 333Q137 175 145 125T181 46Q209 16 250 16Q290 16 318 46Q347 76 354 130T362 333Q362 478 354 524T321 597Z"],"math":{"f":{"w":8.952,"h":0.885,"d":0.255,"p":[[0,1,1,0,0,1,0,0,550],[1,0.707,0.707,523,-150,1,0,0,430],[2,1,1,892,0,1,0,0,333],[3,1,1,1281,0,1,0,0,551],[4,1,1,1853,0,1,0,0,210],[5,1,1,2298,0,1,0,0,467],[6,1,1,2783,0,1,0,0,294],[7,1,1,3727,0,0,0,0,722],[8,1,1,5061,0,2,0,0,555],[9,0.707,0.707,5670,413,2,0,0,723],[3,0.707,0.707,5670,-247,2,0,0,551],[10,1,1,6437,0,3,0,0,1048],[1,0.707,0.707,7414,-150,3,0,0,430],[8,1,1,7950,0,4,0,0,555],[5,0.707,0.707,8559,-150,4,0,0,467]],"b":{"0":[3783,133,4449,367],"1":[55,-250,3077,750],"2":[5109,-255,6181,885],"3":[6488,-158,7718,683],"4":[7998,-158,8889,694],"all":[55,-255,8889,885]}},"l":{"w":20.546,"h":1.149,"d":0.649,"p":[[11,1,1,0,0,1,0,0,656],[7,1,1,1246,0,0,0,0,722],[12,1,1,2580,0,2,0,0,694],[13,1,1,3524,0,2,0,0,263],[14,1,1,3802,0,2,0,0,471],[15,1,1,4302,0,2,0,0,485],[16,1,1,4969,0,2,0,0,572],[17,1,1,5540,0,2,0,0,422],[0,1,1,5998,0,2,0,0,550],[1,0.707,0.707,6521,-150,2,0,0,430],[2,1,1,6890,0,2,0,0,333],[3,1,1,7279,0,2,0,0,551],[4,1,1,7851,0,2,0,0,210],[5,1,1,8296,0,2,0,0,467],[6,1,1,8781,0,2,0,0,294],[18,1,1,9170,0,2,0,0,305],[12,1,1,10128,0,3,0,0,694],[13,1,1,11295,0,3,0,0,263],[14,1,1,11573,0,3,0,0,471],[15,1,1,12073,0,3,0,0,485],[19,1,1,12740,0,3,0,0,561],[20,1,1,13337,0,3,0,0,427],[12,1,1,14059,0,3,0,0,694],[16,1,1,15059,0,3,0,0,572],[17,1,1,15630,0,3,0,0,422],[0,1,1,16088,0,3,0,0,550],[1,0.707,0.707,16611,-150,3,0,0,430],[2,1,1,16980,0,3,0,0,333],[3,1,1,17369,0,3,0,0,551],[4,1,1,17941,0,3,0,0,210],[21,1,1,18386,0,3,0,0,690],[6,1,1,19102,0,3,0,0,294],[18,1,1,19491,0,3,0,0,305],[22,1,1,19949,0,3,0,0,416]],"b":{"0":[1302,133,1968,367],"1":[32,-22,656,705],"2":[2664,-349,9475,850],"3":[10212,-649,20365,1150],"all":[32,-649,20365,1150]}},"r":{"w":18.45,"h":1.149,"d":1.38,"p":[[8,1,1,0,0,1,0,0,555],[2,0.707,0.707,609,530,1,0,0,333],[23,0.707,0.707,884,530,1,0,0,266],[24,0.707,0.707,1095,530,1,0,0,722],[20,0.707,0.707,1645,530,1,0,0,427],[6,0.707,0.707,1998,530,1,0,0,294],[5,0.707,0.707,609,-140,1,0,0,467],[7,1,1,2601,0,2,0,0,722],[16,1,1,3657,0,3,0,0,572],[19,1,1,4228,0,0,0,0,561],[25,1,1,4992,0,4,0,0,1388],[1,0.707,0.707,5554,-1050,4,0,0,430],[25,1,1,6794,0,5,0,0,1388],[3,0.707,0.707,6602,-1100,5,0,0,551],[26,0.707,0.707,7007,-1100,5,0,0,583],[27,0.707,0.707,7478,-1100,5,0,0,888],[1,0.4998,0.4998,8168,-896,5,0,0,430],[5,0.4998,0.4998,8069,-1275,5,0,0,467],[20,0.707,0.707,9125,394,6,0,0,427],[28,0.707,0.707,8816,-345,6,0,0,429],[5,0.4998,0.4998,9145,-451,6,0,0,467],[4,0.4998,0.4998,9388,-451,6,0,0,210],[1,0.4998,0.4998,9527,-451,6,0,0,430],[-1,1,1,8716,220,6,1171.9,60,1171.9],[10,1,1,10175,0,7,0,0,1048],[1,0.707,0.707,11152,-150,7,0,0,430],[8,1,1,11687,0,0,0,0,555],[2,0.707,0.707,12296,530,0,0,0,333],[23,0.707,0.707,12571,530,0,0,0,266],[6,0.707,0.707,12782,530,0,0,0,294],[3,0.707,0.707,12296,-139,0,0,0,551],[24,1,1,13608,0,2,0,0,722],[10,1,1,14886,0,8,0,0,1048],[29,0.707,0.707,15863,-150,8,0,0,460],[8,1,1,16433,0,8,0,0,555],[2,0.707,0.707,17042,530,8,0,0,333],[23,0.707,0.707,17317,530,8,0,0,266],[6,0.707,0.707,17528,530,8,0,0,294],[5,0.707,0.707,17042,-140,8,0,0,467],[22,1,1,17853,0,0,0,0,416]],"b":{"0":[4408,-649,18269,1150],"1":[48,-147,2206,1061],"2":[2657,-82,14330,583],"3":[3688,-11,4229,431],"4":[5047,-1058,6380,950],"5":[6617,-1280,8383,950],"6":[8716,-548,9888,865],"7":[10226,-158,11456,683],"8":[14937,-166,17736,1061],"all":[48,-1280,18269,1150]}},"$0":{"w":0.451,"h":0.442,"d":0.011,"p":[[1,1,1,0,0,0,0,0,430]],"b":{"0":[21,-11,430,442],"all":[21,-11,430,442]}},"$1":{"w":1.344,"h":0.726,"d":0.255,"p":[[27,1,1,0,0,0,0,0,888],[1,0.707,0.707,975,413,0,0,0,430],[5,0.707,0.707,836,-247,0,0,0,467]],"b":{"0":[31,-255,1279,725],"all":[31,-255,1279,725]}},"$2":{"w":1.374,"h":0.442,"d":0.287,"p":[[28,1,1,0,0,0,0,0,429],[5,0.707,0.707,466,-150,0,0,0,467],[4,0.707,0.707,809,-150,0,0,0,210],[1,0.707,0.707,1005,-150,0,0,0,430]],"b":{"0":[34,-287,1309,442],"all":[34,-287,1309,442]}},"$3":{"w":1.346,"h":0.683,"d":0.158,"p":[[10,1,1,0,0,0,0,0,1048],[1,0.707,0.707,977,-150,0,0,0,430]],"b":{"0":[51,-158,1281,683],"all":[51,-158,1281,683]}},"$4":{"w":1.381,"h":0.683,"d":0.166,"p":[[10,1,1,0,0,0,0,0,1048],[29,0.707,0.707,977,-150,0,0,0,460]],"b":{"0":[51,-166,1302,683],"all":[51,-166,1302,683]}},"$5":{"w":1.42,"h":1.061,"d":0.147,"p":[[8,1,1,0,0,0,0,0,555],[2,0.707,0.707,609,530,0,0,0,333],[23,0.707,0.707,884,530,0,0,0,266],[6,0.707,0.707,1095,530,0,0,0,294],[5,0.707,0.707,609,-140,0,0,0,467]],"b":{"0":[48,-147,1303,1061],"all":[48,-147,1303,1061]}},"$6":{"w":3.172,"h":0.75,"d":0.25,"p":[[0,1,1,0,0,0,0,0,550],[1,0.707,0.707,523,-150,0,0,0,430],[2,1,1,892,0,0,0,0,333],[3,1,1,1281,0,0,0,0,551],[4,1,1,1853,0,0,0,0,210],[5,1,1,2298,0,0,0,0,467],[6,1,1,2783,0,0,0,0,294]],"b":{"0":[55,-250,3077,750],"all":[55,-250,3077,750]}},"$7":{"w":0.716,"h":0.443,"d":0.011,"p":[[21,1,1,0,0,0,0,0,690]],"b":{"0":[21,-11,690,443],"all":[21,-11,690,443]}}},"symbols":[{"m":"$0","say":"r","mean":"a relation: one kind of edge, such as treats or causes","col":"#7A45E6"},{"m":"$1","say":"N of v, for relation r","mean":"the neighbors of v that are linked by relation r","col":"#2456F5"},{"m":"$2","say":"c of v and r","mean":"how many such neighbors there are","col":"#D42A68"},{"m":"$3","say":"W sub r","mean":"the trained table of relation r","col":"#7A45E6"},{"m":"$4","say":"W zero","mean":"the trained table for what the node keeps of itself","col":"#E0480E"},{"m":"$5","say":"h of v, at layer l","mean":"the numbers that node v holds after layer l","col":"#E0480E"},{"m":"$6","say":"f r of u and v","mean":"the score of an edge of kind r from u to v","col":"#E0480E"},{"m":"$7","say":"w","mean":"a wrong end: a node that is not joined to u by this relation","col":"#2456F5"}],"words":[{"word":"heterogeneous graph","mean":"a graph with several types of nodes and edges"},{"word":"node type","mean":"what kind of thing a node is, such as drug or disease"},{"word":"relation type","mean":"what kind of link an edge is, such as treats or causes"},{"word":"RGCN","mean":"relational GCN: one table of weights for each relation"},{"word":"block diagonal matrix","mean":"a table with small blocks on the diagonal, and zeros elsewhere"},{"word":"basis learning","mean":"all relations share a few basic tables, and mix them"},{"word":"edge score","mean":"how likely the model finds an edge of a given kind"},{"word":"negative edge","mean":"a wrong edge, made up for training"},{"word":"rank","mean":"the place of the true edge in the list of scores"},{"word":"Hits@k","mean":"how often the true edge is among the best k"},{"word":"reciprocal rank","mean":"one divided by the rank. 1 is best"}]};
LESSON(
  (() => {
    return {
      id: "10.1",
      tex: {
        f: "\\t1{f_r(u,v)}\\;=\\;\\t2{h_u^{\\top}}\\,\\t3{W_r}\\,\\t4{h_v}",
        l: "\\t1{\\mathcal{L}}\\;=\\;\\t2{-\\log\\sigma\\big(f_r(u,v)\\big)}\\;\\t3{-\\,\\log\\Big(1-\\sigma\\big(f_r(u,w)\\big)\\Big)}",

        r: "\\t1{h_v^{(l+1)}}\\t2{=}\\t3{\\sigma}\\Big(\\mathop{\\t4{\\sum}}\\limits_{\\t4{r}}\\mathop{\\t5{\\sum}}\\limits_{\\t5{u\\in N_v^r}}\\t6{\\tfrac{1}{c_{v,r}}}\\,\\t7{W_r}\\,h_u^{(l)}\\;\\t2{+}\\;\\t8{W_0\\,h_v^{(l)}}\\Big)",
      },
      symbols: [
        { tex: "r", col: "#7A45E6", say: "r", mean: "a relation: one kind of edge, such as treats or causes" },
        {
          tex: "N_v^r",
          col: "#2456F5",
          say: "N of v, for relation r",
          mean: "the neighbors of v that are linked by relation r",
        },
        { tex: "c_{v,r}", col: "#D42A68", say: "c of v and r", mean: "how many such neighbors there are" },
        { tex: "W_r", col: "#7A45E6", say: "W sub r", mean: "the trained table of relation r" },
        { tex: "W_0", col: "#E0480E", say: "W zero", mean: "the trained table for what the node keeps of itself" },
        {
          tex: "h_v^{(l)}",
          col: "#E0480E",
          say: "h of v, at layer l",
          mean: "the numbers that node v holds after layer l",
        },
        { tex: "f_r(u,v)", col: "#E0480E", say: "f r of u and v", mean: "the score of an edge of kind r from u to v" },
        { tex: "w", col: "#2456F5", say: "w", mean: "a wrong end: a node that is not joined to u by this relation" },
      ],
      scenes: [
        {
          name: "Many kinds of edges",
          bg: "pink",
          open: { n: "10.1", t: "Many kinds|*of edges*", sub: "Relational graph neural networks", size: 128 },
          dot: [985, 720, 0.8],
          chips: [["b", "heterogeneous graph", "a graph with several types of nodes and edges"]],
          say: [
            "So far, every edge meant the same thing. The real world is richer. [a]A drug treats a disease. A drug causes a side effect. A protein is linked to a disease. [b]A graph with several kinds of nodes and edges is called heterogeneous.",
          ],
          draw(S) {
            const { P } = S;
            S.net(
              { d: [1110, 300, "pill"], s: [1420, 250, "bug"], p: [1390, 600, "protein"], e: [1165, 525, "drop"] },
              "d>s d>e p>s",
              {
                r: 70,
                col: { d: P.yellow, s: P.orange, p: P.lilac, e: P.sky },
                eq: (e, i) => S.q("a", 0.5, 0.4 + i * 2),
                hl: { "d>s": 1, "d>e": 1, "p>s": 1 },
                hc: { "d>s": P.blue, "d>e": P.mp, "p>s": P.ink },
                el: {
                  "d>s": ["treats", S.q("a", 0.4, 0.9), P.blue, 28],
                  "d>e": ["causes", S.q("a", 0.4, 2.9), P.mp, 28],
                  "p>s": ["linked to", S.q("a", 0.4, 4.9), P.ink, 28],
                },
              },
            );
          },
        },
        {
          name: "The four parts",
          bg: "yellow",
          t: "A richer *graph*",
          dot: [800, 790, 0.5],
          chips: [
            ["c", "node type", "what kind of thing a node is, such as drug or disease"],
            ["d", "relation type", "what kind of link an edge is, such as treats or causes"],
          ],
          say: [
            "Such a graph has four parts. [a]Nodes, and [b]edges, as always. [c]But now every node also has a type, such as drug or disease. [d]And every edge has a relation type, such as treats or causes. The edges also have a direction: the pill treats the disease, not the other way around.",
            "Do you always need this? Not if the types only say what a node is. Then you can write the type into its features. You need it when nodes talk differently along each kind of edge.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "nodes",
                  "",
                  P.white,
                  () => {
                    S.circ(-50, -30, 46, P.sky, P.ink, 6);
                    S.circ(60, 40, 46, P.sky, P.ink, 6);
                  },
                ],
                [
                  "b",
                  "edges",
                  "",
                  P.white,
                  () => {
                    const a = S.sC(-80, 40, 38, 6),
                      b = S.sC(80, -40, 38, 6);
                    S.link(a, b, { arrow: 1, w: 9 });
                    S.circ(-80, 40, 38, P.sky, P.ink, 6);
                    S.circ(80, -40, 38, P.sky, P.ink, 6);
                  },
                ],
                [
                  "c",
                  "node types",
                  "",
                  P.white,
                  () => {
                    S.circ(-68, 0, 56, P.yellow, P.ink, 6);
                    S.ico("pill", -68, 0, 30);
                    S.circ(68, 0, 56, P.orange, P.ink, 6);
                    S.ico("bug", 68, 0, 30);
                  },
                ],
                [
                  "d",
                  "relation types",
                  "",
                  P.white,
                  () => {
                    S.pill("treats", 0, -42, { size: 42, fill: P.blue });
                    S.pill("causes", 0, 48, { size: 42, fill: P.mp });
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 235, h: 440, ts: 40 },
            );
          },
        },
        {
          name: "One table per relation",
          bg: "paper",
          t: [
            [1, "One table *is not enough*"],
            ["a", "One table *per relation*"],
          ],
          dot: [1410, 700, 0.75],
          chips: [["b", "RGCN", "relational GCN: one table of weights for each relation"]],
          say: [
            "How do we run a graph neural network on this? A plain GCN has one table of weights for all neighbors. But a drug that treats you, and a drug that harms you, should not send the same message.",
            "[a]So use a different table for each relation. Blue edges use the blue table, and pink edges use the pink one. [b]This is the relational GCN, called RGCN.",
          ],
          draw(S) {
            const { P } = S,
              a = S.q("a", 0.7, 0.4),
              N = { v: [620, 490, ""], a: [300, 300, ""], b: [270, 540, ""], c: [460, 730, ""], d: [960, 330, ""] };
            const C = { "a>v": P.blue, "b>v": P.blue, "c>v": P.mp, "d>v": P.mp };
            S.net(N, "a>v b>v c>v d>v", {
              r: 54,
              rr: { v: 80 },
              col: { v: P.yellow, a: P.sky, b: P.sky, c: P.sky, d: P.sky },
              hl: Object.fromEntries(Object.keys(C).map((k) => [k, 1])),
              hc: C,
              pk: [0, 1, 2].flatMap((r) => Object.keys(C).map((e) => [e, "a", 3 + r * 1.6, undefined, C[e]])),
              el: Object.fromEntries(
                Object.entries(C).map(([e, c], i) => [
                  e,
                  [c === P.blue ? "W1" : "W2", S.q("a", 0.4, 1 + (i > 1 ? 1.6 : 0) + i * 0.1), c, 32],
                ]),
              ),
            });
            S.pill("W", 620, 300, { size: 46, fill: P.ink, q: S.q(1, 0.5, 3) * (1 - a) });
            S.pill("RGCN", 1230, 330, { size: 60, q: S.q("b", 0.5, 0.8) });
          },
        },
        {
          name: "The rule",
          bg: "blue",
          t: "The rule, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "Here is the formula. It is the one from lesson six, with one more sum. [a]Go through every relation {*r*|r}. [b]For each one, go through the neighbors with that relation, [c]take their average, by dividing by how many there are, [d]and use the table of that relation. [e]Finally, add what the node knew itself, with its own table.",
          ],
          draw(S) {
            const { P } = S;
            S.read("r", {
              x: 800,
              y: 440,
              z: 104,
              a: 122,
              b: 1480,
              ly: 640,
              cols: { 1: P.mo, 3: P.my, 4: P.ml, 5: P.mb, 6: P.mp, 7: P.ml, 8: P.mo },
              st: [
                ["a", [4], "every relation", P.ml],
                ["b", [5], "its neighbors", P.blue],
                ["c", [6], "their average", P.mp],
                ["d", [7], "the table of this relation", P.ml],
                ["e", [8], "and myself", P.orange],
              ],
            });
          },
        },
        {
          name: "Too many tables",
          bg: "lilac",
          t: "Too many *numbers*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "block diagonal matrix", "a table with small blocks on the diagonal, and zeros elsewhere"],
            ["w2", "basis learning", "all relations share a few basic tables, and mix them"],
          ],
          say: [
            "There is one danger. Say a table is one hundred by one hundred. That is ten thousand numbers. With one hundred relations, it is one million, for a single layer! Rare relations will not have enough data to learn from.",
            "[a]Fix one: [w1]keep only small blocks on the diagonal, and zeros everywhere else. With ten blocks, each table needs only one thousand numbers.",
            "[b]Fix two: share. [w2]Learn ten basic tables, and mix them. Then each relation only learns ten numbers, how much of each basic table it takes.",
          ],
          draw(S) {
            const { P } = S,
              g = (x, y, n, s, f, q) => {
                if (q <= 0) return;
                S.fade(S.cl(q * 3), () => {
                  for (let i = 0; i < n; i++)
                    for (let j = 0; j < n; j++) {
                      S.rr(x - (n * s) / 2 + j * s + 1.5, y - (n * s) / 2 + i * s + 1.5, s - 3, s - 3, 4);
                      S.fill(f(i, j));
                    }
                  S.rr(x - (n * s) / 2 - 6, y - (n * s) / 2 - 6, n * s + 12, n * s + 12, 12);
                  S.fill(null, P.ink, 6);
                });
              };
            const b = S.q("a", 0.8, 0.6);
            g(
              310,
              430,
              12,
              24,
              (i, j) => (Math.floor(i / 3) === Math.floor(j / 3) ? P.lilac : S.mix(P.lilac, "#F6F2FF", b)),
              S.q(1, 0.5, 0.4),
            );
            S.flip(
              [
                [1, "10,000 each"],
                [["a", 4.5], "1,000 each"],
              ],
              (t) => S.pill(t, 310, 650, { size: 42, fill: P.ink, q: S.q(1, 0.5, 3) }),
            );
            S.pill("100 relations: 1,000,000", 345, 735, {
              size: 32,
              fill: P.mp,
              q: S.q(1, 0.5, 7.5) * (1 - S.q("a", 0.4)),
            });
            [P.yellow, P.pink, P.sky].forEach((c, k) => {
              g(
                740 + k * 180,
                370,
                5,
                24,
                (i, j) => S.mix(c, P.white, ((i * 3 + j * 5 + k) % 4) * 0.22),
                S.q("b", 0.4, 0.5 + k * 0.3),
              );
            });
            S.lab("…", 1240, 370, { size: 60, q: S.q("b", 0.4, 1.4) });
            [0.6, 0.1, 0.3].forEach((v, k) =>
              S.pill("× " + v, 740 + k * 180, 480, {
                size: 36,
                fill: [P.yellow, P.pink, P.sky][k],
                q: S.q("b", 0.4, 2.6 + k * 0.3),
              }),
            );
            S.lab("mix them, 10 numbers per relation", 920, 590, { size: 40, q: S.q("b", 0.5, 3.6) });
          },
        },
        {
          name: "A score for an edge",
          bg: "yellow",
          t: "A *score* for an edge",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["a", "edge score", "how likely the model finds an edge of a given kind"],
            ["d", "negative edge", "a wrong edge, made up for training"],
          ],
          say: [
            "Now let us guess a missing edge. First, we need a score. [a]Take the embedding of {*u*|u}, and the embedding of {*v*|v}. [b]Between them sits a table for the relation, {*W* sub *r*|W sub r}. So the same two nodes get a different score for treats than for causes.",
            "[c]For the training, we want a high score for the real edge. [d]And we want a low score for a wrong edge, from {*u*|u} to some other node, {*w*|w}. That is a negative edge. Check first that it is not in the graph, or we would punish a true fact.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("f", {
              x: 760,
              y: S.lerp(445, 335, u),
              z: S.lerp(165, 110, u),
              cols: { 1: P.mo, 2: P.mb, 3: P.ml, 4: P.mb },
              ly: S.lerp(690, 455, u),
              st: [
                ["a", [2, 4], "the two nodes", P.blue],
                ["b", [3], "the table of the relation", P.ml],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              S.eq("l", 785, 585, 65, {
                cols: { 1: P.mp, 2: P.mo, 3: P.mb },
                q: (k) => (k === 3 ? S.q("d", 0.5, 0.2) : S.q("c", 0.5, 0.4 + k * 0.1)),
              });
              S.pill("real edge: high", 470, 722, { size: 40, fill: P.orange, q: S.q("c", 0.5, 1.4) });
              S.pill("wrong edge: low", 1050, 722, { size: 40, fill: P.blue, q: S.q("d", 0.5, 1) });
            }
          },
        },
        {
          name: "Guess a missing edge",
          bg: "pink",
          t: "Guess a *missing edge*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["c", "rank", "the place of the true edge in the list of scores"],
            ["w1", "Hits@k", "how often the true edge is among the best k"],
            ["w2", "reciprocal rank", "one divided by the rank. 1 is best"],
          ],
          say: [
            "What can we do with it? We can label nodes, as before. And we can guess missing edges, of a given kind.",
            "[a]Take the true edge, and a few wrong ones. To make a wrong one, keep the start and the relation, and pick another end. [b]Give all of them a score. The true edge should win. [c]If it comes second, its rank is two. We often report how frequently the true edge is among the best ten. [w1]That is called hits at ten. [w2]Another score is one divided by the rank. Here, that is one half.",
          ],
          draw(S) {
            const { P } = S,
              Y = [290, 410, 530, 650];
            const A = S.sC(260, 470, 70, 6);
            Y.forEach((y, i) =>
              S.link(A, S.sC(720, y, 42, 6), {
                arrow: 1,
                w: 9,
                col: i === 1 ? P.blue : P.mg,
                dash: i === 1 ? null : [3, 18],
                q: S.q("a", 0.5, i === 1 ? 0.4 : 2 + i * 0.5),
                id: "e" + i,
              }),
            );
            S.circ(260, 470, 70 * S.back(S.q(1, 0.5, 0.4)), P.yellow, P.ink, 6);
            S.ico("pill", 260, 470, 38, { q: S.q(1, 0.5, 0.5) });
            Y.forEach((y, i) => {
              S.circ(720, y, 42 * S.back(S.q(1, 0.4, 0.6 + i * 0.1)), P.orange, P.ink, 6);
              S.ico("bug", 720, y, 22, { q: S.q(1, 0.4, 0.7 + i * 0.1) });
            });
            S.pill("true", 480, Y[1] + 14, { size: 32, fill: P.blue, q: S.q("a", 0.4, 0.9) });
            [0.31, 0.86, 0.92, 0.12].forEach((v, i) => {
              S.bar;
              const q = S.q("b", 0.7, 0.5 + i * 0.15);
              if (q > 0) {
                S.rr(820, y0(i), Math.max(30, 330 * v * S.out(q)), 52, 16);
                S.fill(i === 1 ? P.blue : "#DCD4EA", P.ink, 5);
                S.lab(v.toFixed(2), 820 + 330 * v + 60, y0(i) + 27, { size: 34, q });
              }
            });
            function y0(i) {
              return Y[i] - 26;
            }
            S.pill("rank 2", 1310, 410, { size: 44, fill: P.ink, q: S.q("c", 0.5, 1.4) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Real graphs have many kinds of nodes and edges",
            "RGCN uses one table of weights per relation",
            "Too many tables? Use small blocks, or share a few basic ones",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Real graphs have many kinds of nodes and edges. [b]RGCN uses one table of weights for each relation. [c]If that makes too many tables, use small blocks, or share a few basic ones.",
          ],
        },
      ],
    };
  })(),
);
