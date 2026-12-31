(window.BUILD=window.BUILD||{})["15.2"]={"say":["A text model writes a story word by word. GraphRNN does the same with a graph. It adds one node after the other, and for each new node it decides: who are you connected to?","Give the nodes an order, and the graph becomes a list of steps. The outer list adds the nodes: one, two, three, and so on. For each new node, there is an inner list. It has one yes or no for each node that is already there.","Node two: linked to one, yes. Node three: linked to one, yes. To two, no. Node four: to one, no. To two, yes. To three, yes. Read all the lists together, and you have the adjacency matrix, row by row.","To make a list, we need a network with a memory: a recurrent network, or RNN. At each step, it takes the new input, and its old memory, mixes and bends them, and gets the new memory. The same tables of numbers are used at every step.","From the memory, it makes its output. And that output becomes the next input.","How does a list begin and end? With two special signs. A start sign is the first input. And an end sign says: this list is complete. Better memories have names like GRU and LSTM, but the idea is the same.","GraphRNN uses two of them. The node network runs along the outer list. For each new node, it passes its memory to the edge network. That one runs along the inner list, and says yes or no for each earlier node.","When it is finished, its memory goes back to the node network, for the next node. And if a new node gets no links at all, we stop. The graph is complete.","If the model always answered yes or no in the same way, it would make the same graph again and again. So it gives a chance instead: zero point nine for this edge, zero point four for the next, zero point seven for the third.","Then we roll the dice. With zero point nine, we usually get an edge, but not always. Roll again, and you get another graph from the same family.","How does it learn? We know the real graphs, so we know every correct answer. This is the cross entropy loss, for yes and no questions. If there is an edge, only the first part counts. The chance should be close to one. If there is no edge, only the second part counts. The chance should be close to zero.","A true edge, with a chance of zero point nine: the loss is zero point one one. No edge, but a chance of zero point four: zero point five one.","One more trick. During training, the next input is the true answer, and not the model's own guess. So one early mistake does not spoil the rest. It is called teacher forcing. And then the blame flows back through all the steps. That is back propagation through time.","Three things to remember. A graph becomes a list of nodes, and each node has a list of yes and no. One network runs over the nodes, and a second one over the edges. Use chances, not fixed answers, and train with the true answers."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.2442]],"g1":0},{"g0":1,"cues":[["w1",1,0],["a",1,0.287],["b",1,0.5516],["w2",1,0.6368],["c",2,0]],"g1":2},{"g0":3,"cues":[["w1",3,0.2103],["a",3,0.3348],["b",3,0.4979],["c",3,0.5837],["w2",3,0.6781],["d",4,0],["e",5,0],["w3",5,0.152]],"g1":5},{"g0":6,"cues":[["a",6,0.1292],["b",6,0.5311],["c",7,0]],"g1":7},{"g0":8,"cues":[["a",8,0.4554],["b",9,0],["c",9,0.5903]],"g1":9},{"g0":10,"cues":[["w1",10,0.2533],["a",10,0.4441],["b",10,0.7204],["c",11,0],["d",12,0],["w2",12,0.5451],["w3",12,0.8571]],"g1":12},{"g0":13,"cues":[["a",13,0.1135],["b",13,0.4323],["c",13,0.7205]],"g1":13}],"glyphs":["M137 683Q138 683 209 688T282 694Q294 694 294 685Q294 674 258 534Q220 386 220 383Q220 381 227 388Q288 442 357 442Q411 442 444 415T478 336Q478 285 440 178T402 50Q403 36 407 31T422 26Q450 26 474 56T513 138Q516 149 519 151T535 153Q555 153 555 145Q555 144 551 130Q535 71 500 33Q466 -10 419 -10H414Q367 -10 346 17T325 74Q325 90 361 192T398 345Q398 404 354 404H349Q266 404 205 306L198 293L164 158Q132 28 127 16Q114 -11 83 -11Q69 -11 59 -2T48 16Q48 30 121 320L195 616Q195 629 188 632T149 637H128Q122 643 122 645T124 664Q129 683 137 683Z","M184 600Q184 624 203 642T247 661Q265 661 277 649T290 619Q290 596 270 577T226 557Q211 557 198 567T184 600ZM21 287Q21 295 30 318T54 369T98 420T158 442Q197 442 223 419T250 357Q250 340 236 301T196 196T154 83Q149 61 149 51Q149 26 166 26Q175 26 185 29T208 43T235 78T260 137Q263 149 265 151T282 153Q302 153 302 143Q302 135 293 112T268 61T223 11T161 -11Q129 -11 102 10T74 74Q74 91 79 106T122 220Q160 321 166 341T173 380Q173 404 156 404H154Q124 404 99 371T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M184 -11Q116 -11 74 34T31 147Q31 247 104 333T274 430Q275 431 414 431H552Q553 430 555 429T559 427T562 425T565 422T567 420T569 416T570 412T571 407T572 401Q572 357 507 357Q500 357 490 357T476 358H416L421 348Q439 310 439 263Q439 153 359 71T184 -11ZM361 278Q361 358 276 358Q152 358 115 184Q114 180 114 178Q106 141 106 117Q106 67 131 47T188 26Q242 26 287 73Q316 103 334 153T356 233T361 278Z","M152 251Q152 646 388 850H416Q422 844 422 841Q422 837 403 816T357 753T302 649T255 482T236 250Q236 124 255 19T301 -147T356 -251T403 -315T422 -340Q422 -343 416 -349H388Q359 -325 332 -296T271 -213T212 -97T170 56T152 251Z","M436 683Q450 683 486 682T553 680Q604 680 638 681T677 682Q695 682 695 674Q695 670 692 659Q687 641 683 639T661 637Q636 636 621 632T600 624T597 615Q597 603 613 377T629 138L631 141Q633 144 637 151T649 170T666 200T690 241T720 295T759 362Q863 546 877 572T892 604Q892 619 873 628T831 637Q817 637 817 647Q817 650 819 660Q823 676 825 679T839 682Q842 682 856 682T895 682T949 681Q1015 681 1034 683Q1048 683 1048 672Q1048 666 1045 655T1038 640T1028 637Q1006 637 988 631T958 617T939 600T927 584L923 578L754 282Q586 -14 585 -15Q579 -22 561 -22Q546 -22 542 -17Q539 -14 523 229T506 480L494 462Q472 425 366 239Q222 -13 220 -15T215 -19Q210 -22 197 -22Q178 -22 176 -15Q176 -12 154 304T131 622Q129 631 121 633T82 637H58Q51 644 51 648Q52 671 64 683H76Q118 680 176 680Q301 680 313 683H323Q329 677 329 674T327 656Q322 641 318 637H297Q236 634 232 620Q262 160 266 136L501 550L499 587Q496 629 489 632Q483 636 447 637Q428 637 422 639T416 648Q416 650 418 660Q419 664 420 669T421 676T424 680T428 682T436 683Z","M52 289Q59 331 106 386T222 442Q257 442 286 424T329 379Q371 442 430 442Q467 442 494 420T522 361Q522 332 508 314T481 292T458 288Q439 288 427 299T415 328Q415 374 465 391Q454 404 425 404Q412 404 406 402Q368 386 350 336Q290 115 290 78Q290 50 306 38T341 26Q378 26 414 59T463 140Q466 150 469 151T485 153H489Q504 153 504 145Q504 144 502 134Q486 77 440 33T333 -11Q263 -11 227 52Q186 -10 133 -10H127Q78 -10 57 16T35 71Q35 103 54 123T99 143Q142 143 142 101Q142 81 130 66T107 46T94 41L91 40Q91 39 97 36T113 29T132 26Q168 26 194 71Q203 87 217 139T245 247T261 313Q266 340 266 352Q266 380 251 392T217 404Q177 404 142 372T93 290Q91 281 88 280T72 278H58Q52 284 52 289Z","M56 237T56 250T70 270H369V420L370 570Q380 583 389 583Q402 583 409 568V270H707Q722 262 722 250T707 230H409V-68Q401 -82 391 -82H389H387Q375 -82 369 -68V230H70Q56 237 56 250Z","M107 637Q73 637 71 641Q70 643 70 649Q70 673 81 682Q83 683 98 683Q139 681 234 681Q268 681 297 681T342 682T362 682Q378 682 378 672Q378 670 376 658Q371 641 366 638H364Q362 638 359 638T352 638T343 637T334 637Q295 636 284 634T266 623Q265 621 238 518T184 302T154 169Q152 155 152 140Q152 86 183 55T269 24Q336 24 403 69T501 205L552 406Q599 598 599 606Q599 633 535 637Q511 637 511 648Q511 650 513 660Q517 676 519 679T529 683Q532 683 561 682T645 680Q696 680 723 681T752 682Q767 682 767 672Q767 650 759 642Q756 637 737 637Q666 633 648 597Q646 592 598 404Q557 235 548 205Q515 105 433 42T263 -22Q171 -22 116 34T60 167V183Q60 201 115 421Q164 622 164 628Q164 635 107 637Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M305 251Q305 -145 69 -349H56Q43 -349 39 -347T35 -338Q37 -333 60 -307T108 -239T160 -136T204 27T221 250T204 473T160 636T108 740T60 807T35 839Q35 850 50 850H56H69Q197 743 256 566Q305 425 305 251Z","M228 637Q194 637 192 641Q191 643 191 649Q191 673 202 682Q204 683 217 683Q271 680 344 680Q485 680 506 683H518Q524 677 524 674T522 656Q517 641 513 637H475Q406 636 394 628Q387 624 380 600T313 336Q297 271 279 198T252 88L243 52Q243 48 252 48T311 46H328Q360 46 379 47T428 54T478 72T522 106T564 161Q580 191 594 228T611 270Q616 273 628 273H641Q647 264 647 262T627 203T583 83T557 9Q555 4 553 3T537 0T494 -1Q483 -1 418 -1T294 0H116Q32 0 32 10Q32 17 34 24Q39 43 44 45Q48 46 59 46H65Q92 46 125 49Q139 52 144 61Q147 65 216 339T285 628Q285 635 228 637Z","M202 -349V850H394V810H242V-309H394V-349H202Z","M21 287Q21 301 36 335T84 406T158 442Q199 442 224 419T250 355Q248 336 247 334Q247 331 231 288T198 191T182 105Q182 62 196 45T238 27Q261 27 281 38T312 61T339 94Q339 95 344 114T358 173T377 247Q415 397 419 404Q432 431 462 431Q475 431 483 424T494 412T496 403Q496 390 447 193T391 -23Q363 -106 294 -155T156 -205Q111 -205 77 -183T43 -117Q43 -95 50 -80T69 -58T89 -48T106 -45Q150 -45 150 -87Q150 -107 138 -122T115 -142T102 -147L99 -148Q101 -153 118 -160T152 -167H160Q177 -167 186 -165Q219 -156 247 -127T290 -65T313 -9T321 21L315 17Q309 13 296 6T270 -6Q250 -11 231 -11Q185 -11 150 11T104 82Q103 89 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z","M229 286Q216 420 216 436Q216 454 240 464Q241 464 245 464T251 465Q263 464 273 456T283 436Q283 419 277 356T270 286L328 328Q384 369 389 372T399 375Q412 375 423 365T435 338Q435 325 425 315Q420 312 357 282T289 250L355 219L425 184Q434 175 434 161Q434 146 425 136T401 125Q393 125 383 131T328 171L270 213Q283 79 283 63Q283 53 276 44T250 35Q231 35 224 44T216 63Q216 80 222 143T229 213L171 171Q115 130 110 127Q106 124 100 124Q87 124 76 134T64 161Q64 166 64 169T67 175T72 181T81 188T94 195T113 204T138 215T170 230T210 250L74 315Q65 324 65 338Q65 353 74 363T98 374Q106 374 116 368T171 328L229 286Z","M42 46H56Q95 46 103 60V68Q103 77 103 91T103 124T104 167T104 217T104 272T104 329Q104 366 104 407T104 482T104 542T103 586T103 603Q100 622 89 628T44 637H26V660Q26 683 28 683L38 684Q48 685 67 686T104 688Q121 689 141 690T171 693T182 694H185V379Q185 62 186 60Q190 52 198 49Q219 46 247 46H263V0H255L232 1Q209 2 183 2T145 3T107 3T57 1L34 0H26V46H42Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M329 409Q373 453 429 453Q459 453 472 434T485 396Q485 382 476 371T449 360Q416 360 412 390Q410 404 415 411Q415 412 416 414V415Q388 412 363 393Q355 388 355 386Q355 385 359 381T368 369T379 351T388 325T392 292Q392 230 343 187T222 143Q172 143 123 171Q112 153 112 133Q112 98 138 81Q147 75 155 75T227 73Q311 72 335 67Q396 58 431 26Q470 -13 470 -72Q470 -139 392 -175Q332 -206 250 -206Q167 -206 107 -175Q29 -140 29 -75Q29 -39 50 -15T92 18L103 24Q67 55 67 108Q67 155 96 193Q52 237 52 292Q52 355 102 398T223 442Q274 442 318 416L329 409ZM299 343Q294 371 273 387T221 404Q192 404 171 388T145 343Q142 326 142 292Q142 248 149 227T179 192Q196 182 222 182Q244 182 260 189T283 207T294 227T299 242Q302 258 302 292T299 343ZM403 -75Q403 -50 389 -34T348 -11T299 -2T245 0H218Q151 0 138 -6Q118 -15 107 -34T95 -74Q95 -84 101 -97T122 -127T170 -155T250 -167Q319 -167 361 -139T403 -75Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M112 560L249 694L257 686Q387 562 387 560L361 531Q359 532 303 581L250 627L195 580Q182 569 169 557T148 538L140 532Q138 530 125 546L112 560Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M22 810V850H214V-349H22V-309H174V810H22Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z"],"math":{"h":{"w":10.912,"h":0.85,"d":0.349,"p":[[0,1,1,0,0,1,0,0,555],[1,0.707,0.707,609,-150,1,0,0,302],[2,1,1,1459,0,2,0,0,722],[3,1,1,2793,0,3,0,0,572],[4,1,1,3364,0,0,0,0,422],[5,1,1,3822,0,4,0,0,1048],[6,1,1,5037,0,4,0,0,522],[1,0.707,0.707,5642,-150,4,0,0,302],[7,1,1,6436,0,2,0,0,722],[8,1,1,7714,0,5,0,0,767],[0,1,1,8648,0,5,0,0,555],[1,0.707,0.707,9257,-150,5,0,0,302],[9,0.707,0.707,9501,-150,5,0,0,694],[10,0.707,0.707,10051,-150,5,0,0,427],[11,1,1,10455,0,0,0,0,305]],"b":{"0":[3516,-349,10760,850],"1":[48,-158,823,694],"2":[1515,-82,7158,583],"3":[2824,-11,3365,431],"4":[3873,-158,5855,683],"5":[7774,-158,10353,694],"all":[48,-349,10760,850]}},"l":{"w":17.963,"h":0.85,"d":0.349,"p":[[12,1,1,0,0,1,0,0,647],[2,1,1,1237,0,2,0,0,722],[9,1,1,2571,0,3,0,0,694],[13,1,1,3516,0,0,0,0,394],[14,1,1,4100,0,4,0,0,496],[15,0.707,0.707,4623,413,4,0,0,435],[16,1,1,5193,0,4,0,0,263],[17,1,1,5471,0,4,0,0,471],[18,1,1,5971,0,4,0,0,485],[19,1,1,6471,0,4,0,0,333],[14,1,1,6860,0,4,0,0,496],[20,1,1,6910,16,4,0,0,387],[21,1,1,7350,0,4,0,0,294],[7,1,1,8239,0,2,0,0,722],[19,1,1,9517,0,5,0,0,333],[10,1,1,9906,0,5,0,0,427],[9,1,1,10628,0,5,0,0,694],[14,1,1,11629,0,5,0,0,496],[15,0.707,0.707,12152,413,5,0,0,435],[21,1,1,12555,0,5,0,0,294],[16,1,1,13111,0,5,0,0,263],[17,1,1,13389,0,5,0,0,471],[18,1,1,13889,0,5,0,0,485],[19,1,1,14389,0,5,0,0,333],[10,1,1,14778,0,5,0,0,427],[9,1,1,15500,0,5,0,0,694],[14,1,1,16500,0,5,0,0,496],[20,1,1,16551,16,5,0,0,387],[21,1,1,16990,0,5,0,0,294],[22,1,1,17546,0,0,0,0,214]],"b":{"0":[3718,-349,17760,850],"1":[32,-1,647,683],"2":[1293,-82,8961,583],"3":[2655,230,3265,270],"4":[4121,-250,7644,750],"5":[9611,-250,17284,750],"all":[32,-349,17760,850]}},"$0":{"w":0.899,"h":0.442,"d":0.158,"p":[[6,1,1,0,0,0,0,0,522],[1,0.707,0.707,605,-150,0,0,0,302]],"b":{"0":[35,-158,819,442],"all":[35,-158,819,442]}},"$1":{"w":0.903,"h":0.694,"d":0.158,"p":[[0,1,1,0,0,0,0,0,555],[1,0.707,0.707,609,-150,0,0,0,302]],"b":{"0":[48,-158,823,694],"all":[48,-158,823,694]}},"$2":{"w":2.427,"h":0.683,"d":0.194,"p":[[5,1,1,0,0,0,0,0,1048],[23,1,1,1048,0,0,0,0,210],[8,1,1,1660,0,0,0,0,767]],"b":{"0":[51,-194,2427,683],"all":[51,-194,2427,683]}},"$3":{"w":0.927,"h":0.742,"d":0.205,"p":[[14,1,1,0,0,0,0,0,496],[15,0.707,0.707,523,413,0,0,0,435]],"b":{"0":[21,-205,831,742],"all":[21,-205,831,742]}},"$4":{"w":0.49,"h":0.81,"d":0.205,"p":[[14,1,1,0,0,0,0,0,496],[20,1,1,51,16,0,0,0,387]],"b":{"0":[21,-205,496,710],"all":[21,-205,496,710]}}},"symbols":[{"m":"$0","say":"x sub i","mean":"the input at step i","col":"#2456F5"},{"m":"$1","say":"h sub i","mean":"the memory after step i","col":"#E0480E"},{"m":"$2","say":"W and U","mean":"trained tables of numbers","col":"#7A45E6"},{"m":"$3","say":"y star","mean":"the true answer: one for an edge, zero for no edge","col":"#2456F5"},{"m":"$4","say":"y hat","mean":"the chance that the model gives to an edge","col":"#D42A68"}],"words":[{"word":"GraphRNN","mean":"a network that writes a graph node by node, edge by edge"},{"word":"node ordering","mean":"the order in which the nodes are added"},{"word":"node-level sequence","mean":"the list of nodes, one after the other"},{"word":"edge-level sequence","mean":"for a new node: yes or no for each earlier node"},{"word":"recurrent network (RNN)","mean":"a network with a memory, for lists"},{"word":"hidden state","mean":"the memory that the network carries from step to step"},{"word":"start and end tokens","mean":"special signs for the beginning and the end of a list. Also SOS and EOS"},{"word":"binary cross entropy","mean":"the loss for yes-or-no questions"},{"word":"teacher forcing","mean":"during training, the next input is the true answer"},{"word":"backpropagation through time","mean":"the blame flows back through all the steps of the list"}]};
LESSON(
  (() => {
    const G = { 1: [250, 320, "1"], 2: [480, 320, "2"], 3: [250, 560, "3"], 4: [480, 560, "4"], 5: [640, 440, "5"] };
    return {
      id: "15.2",
      tex: {
        h: "\\t1{h_i}\\;\\t2{=}\\;\\t3{\\sigma}\\big(\\t4{W\\,x_i}\\;\\t2{+}\\;\\t5{U\\,h_{i-1}}\\big)",
        l: "\\t1{L}\\;\\t2{=}\\;\\t3{-}\\,\\big[\\,\\t4{y^{*}\\log(\\hat{y})}\\;\\t2{+}\\;\\t5{(1-y^{*})\\log(1-\\hat{y})}\\,\\big]",
      },
      symbols: [
        { tex: "x_i", col: "#2456F5", say: "x sub i", mean: "the input at step i" },
        { tex: "h_i", col: "#E0480E", say: "h sub i", mean: "the memory after step i" },
        { tex: "W,\\,U", col: "#7A45E6", say: "W and U", mean: "trained tables of numbers" },
        { tex: "y^{*}", col: "#2456F5", say: "y star", mean: "the true answer: one for an edge, zero for no edge" },
        { tex: "\\hat{y}", col: "#D42A68", say: "y hat", mean: "the chance that the model gives to an edge" },
      ],
      scenes: [
        {
          name: "A graph as a story",
          bg: "blue",
          open: { n: "15.2", t: "A graph,|*word by word*", sub: "The model is called GraphRNN", size: 124 },
          dot: [985, 720, 0.8],
          chips: [["a", "GraphRNN", "a network that writes a graph node by node, edge by edge"]],
          say: [
            "A text model writes a story word by word. [a]GraphRNN does the same with a graph. It adds one node after the other, and for each new node it decides: who are you connected to?",
          ],
          draw(S) {
            const { P } = S,
              N = {
                1: [1130, 270, "1"],
                2: [1390, 270, "2"],
                3: [1130, 540, "3"],
                4: [1390, 540, "4"],
                5: [1270, 400, "5"],
              },
              d = [0, 1.2, 2.4, 3.8, 5.2];
            S.net(N, "1-2 1-3 2-4 3-4 3-5 4-5", {
              r: 54,
              col: (k) => [P.yellow, P.pink, P.sky, P.lilac, P.orange][k - 1],
              q: (k) => S.q("a", 0.4, 0.6 + d[k - 1]),
              eq: (e) => S.q("a", 0.4, 1.1 + d[+e[2] - 1]),
              ec: P.cream,
            });
          },
        },
        {
          name: "Two levels",
          bg: "yellow",
          t: "A list *of lists*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "node ordering", "the order in which the nodes are added"],
            ["a", "node-level sequence", "the list of nodes, one after the other"],
            ["w2", "edge-level sequence", "for a new node: yes or no for each earlier node"],
          ],
          say: [
            "[w1]Give the nodes an order, and the graph becomes a list of steps. [a]The outer list adds the nodes: one, two, three, and so on. [b]For each new node, [w2]there is an inner list. It has one yes or no for each node that is already there.",
            "[c]Node two: linked to one, yes. Node three: linked to one, yes. To two, no. Node four: to one, no. To two, yes. To three, yes. Read all the lists together, and you have the adjacency matrix, row by row.",
          ],
          draw(S) {
            const { P } = S,
              rows = [[], [1], [1, 0], [0, 1, 1]],
              at = [[], [1], [2.8, 4.2], [5.6, 6.8, 8]],
              dd = [0.6, 1.4, 2.2, 3];
            const N = { 1: [210, 350, "1"], 2: [430, 350, "2"], 3: [210, 600, "3"], 4: [430, 600, "4"] },
              E = { "1-2": [1, 0], "1-3": [2, 0], "2-4": [3, 1], "3-4": [3, 2] };
            S.net(N, Object.keys(E).join(" "), {
              r: 54,
              col: (k) => [P.yellow, P.pink, P.sky, P.lilac][k - 1],
              q: (k) => S.q("a", 0.4, dd[k - 1]),
              eq: (e) => S.q("c", 0.4, at[E[e][0]][E[e][1]] + 0.3),
            });
            rows.forEach((r, i) => {
              const y = 330 + i * 110;
              S.circ(680, y, 38 * S.back(S.q("a", 0.4, dd[i])), [P.yellow, P.pink, P.sky, P.lilac][i], P.ink, 5);
              S.txt(String(i + 1), 680, y + 2, { size: 40 * S.q("a", 0.4, dd[i]) + 0.1, f: S.F.h });
              r.forEach((v, j) => {
                S.cell(S.on("c", at[i][j]) ? String(v) : "?", 820 + j * 120, y, 100, 84, {
                  size: 44,
                  hot: S.q("c", 0.4, at[i][j]) * v,
                  hcol: P.orange,
                  col: S.on("c", at[i][j]) && v ? P.white : P.mg,
                  q: S.q("b", 0.4, 0.6 + i * 0.3 + j * 0.15),
                });
              });
            });
            [1, 2, 3].forEach((t, j) =>
              S.lab("to " + t, 820 + j * 120, 262, { size: 32, col: P.mg, q: S.q("b", 0.4, 0.6 + j * 0.1) }),
            );
          },
        },
        {
          name: "A network with memory",
          bg: "blue",
          t: "A network *with a memory*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "recurrent network (RNN)", "a network with a memory, for lists"],
            ["w2", "hidden state", "the memory that the network carries from step to step"],
            ["w3", "start and end tokens", "special signs for the beginning and the end of a list. Also SOS and EOS"],
          ],
          say: [
            "To make a list, we need a network with a memory: [w1]a recurrent network, or RNN. [a]At each step, it takes the new input, [b]and its old memory, [c]mixes and bends them, [w2]and gets the new memory. The same tables of numbers are used at every step.",
            "[d]From the memory, it makes its output. And that output becomes the next input.",
            "[e]How does a list begin and end? [w3]With two special signs. A start sign is the first input. And an end sign says: this list is complete. Better memories have names like GRU and LSTM, but the idea is the same.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("h", {
              x: 750,
              y: S.lerp(440, 320, u),
              z: S.lerp(155, 110, u),
              ly: S.lerp(660, 440, u),
              cols: { 1: P.mo, 3: P.my, 4: P.mb, 5: P.ml },
              st: [
                ["a", [4], "the new input", P.blue],
                ["b", [5], "the old memory", P.ml],
                ["c", [1, 3], "the new memory", P.orange],
                ["d", null],
              ],
            });
            if (S.on("d")) {
              const B = [0, 1, 2, 3].map((i) =>
                S.block("RNN", 270 + i * 280, 610, 160, 110, {
                  col: P.lilac,
                  q: S.q("d", 0.4, 0.4 + i * 0.35),
                  size: 44,
                }),
              );
              [0, 1, 2].forEach((i) => S.arrow(B[i], B[i + 1], S.q("d", 0.4, 0.6 + i * 0.35), { col: P.orange }));
              B.forEach((b, i) => {
                S.link(
                  { x: b.x, y: 610, w: 160, h: 110, rad: 20 },
                  { x: b.x, y: 488, w: 70, h: 30, rad: 15 },
                  { arrow: 1, w: 7, q: S.q("d", 0.4, 0.8 + i * 0.35) },
                );
                S.circ(b.x, 478, 24 * S.back(S.q("d", 0.4, 1 + i * 0.35)), P.yellow, P.ink, 5);
              });
              S.lab("the memory is passed on", 690, 725, { size: 36, col: P.mg, q: S.q("d", 0.4, 2) });
            }
          },
        },
        {
          name: "Two networks",
          bg: "pink",
          t: "Two networks *work together*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "GraphRNN uses two of them. [a]The node network runs along the outer list. For each new node, it passes its memory [b]to the edge network. That one runs along the inner list, and says yes or no for each earlier node.",
            "[c]When it is finished, its memory goes back to the node network, for the next node. And if a new node gets no links at all, we stop. The graph is complete.",
          ],
          draw(S) {
            const { P } = S,
              Bn = [0, 1, 2].map((i) =>
                S.block("node " + (i + 2), 260 + i * 430, 320, 210, 110, {
                  col: P.orange,
                  q: S.q("a", 0.4, 0.4 + i * 0.5),
                  size: 42,
                }),
              );
            [0, 1].forEach((i) => S.arrow(Bn[i], Bn[i + 1], S.q("a", 0.4, 0.7 + i * 0.5)));
            [1, 2, 3].forEach((n, c) => {
              const x0 = 260 + c * 430,
                w = 110,
                Y = 580;
              const B = [...Array(n).keys()].map((j) =>
                S.block(["yes", "yes|no", "no|yes|yes"][c].split("|")[j], x0 + (j - (n - 1) / 2) * (w + 16), Y, w, 86, {
                  col: ["yes", "yes|no", "no|yes|yes"][c].split("|")[j] === "yes" ? P.yellow : "#EFEAF6",
                  q: S.q("b", 0.4, 0.8 + c * 1 + j * 0.25),
                  size: 36,
                }),
              );
              S.arrow(Bn[c], { x: x0, y: Y, w: 200, h: 96, rad: 14 }, S.q("b", 0.4, 0.4 + c * 1));
            });
            S.pill("the edge network", 480, 720, { size: 40, fill: P.ink, q: S.q("b", 0.4, 2) });
            S.pill("no links: stop", 950, 720, { size: 40, fill: P.mp, q: S.q("c", 0.5, 4.6) });
          },
        },
        {
          name: "Not always the same",
          bg: "lilac",
          t: "Not always *the same graph*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "If the model always answered yes or no in the same way, it would make the same graph again and again. [a]So it gives a chance instead: zero point nine for this edge, zero point four for the next, zero point seven for the third.",
            "[b]Then we roll the dice. With zero point nine, we usually get an edge, but not always. [c]Roll again, and you get another graph from the same family.",
          ],
          draw(S) {
            const { P } = S,
              p = [0.9, 0.4, 0.7],
              R = [
                [1, 0, 1],
                [1, 1, 1],
                [1, 0, 0],
              ],
              n = S.on("c") ? 1 + Math.floor(Math.min(1.9, Math.max(0, S.e("c", 0.6) / 2.6))) : 0;
            p.forEach((v, i) => {
              const x = 330 + i * 300;
              S.poly(
                [
                  [x - 80, 560],
                  [x + 80, 560],
                ],
                { w: 6, q: S.q("a", 0.4, 1 + i * 1.4) },
              );
              S.bar(x, 560, 110, 280, v * S.q("a", 0.6, 1.2 + i * 1.4), {
                fill: [P.orange, P.yellow, P.pink][i],
                val: String(v),
              });
              const r = R[n][i];
              S.cell(S.on("b", 1) ? (r ? "edge" : "no") : "", x, 660, 150, 90, {
                size: 40,
                hot: S.on("b", 1) ? r : 0,
                hcol: P.orange,
                col: S.on("b", 1) && r ? P.white : P.ink,
                q: S.q("b", 0.4, 0.3 + i * 0.2),
              });
            });
            S.at(
              1230,
              400,
              () =>
                S.ico("dice", 0, 0, 80, { rot: S.on("b") ? Math.sin(Math.min(1, S.e("b") % 2.6) * S.PI) * 0.5 : 0 }),
              { k: S.back(S.q("b", 0.5, 0.2)) },
            );
          },
        },
        {
          name: "Learning from the answer",
          bg: "blue",
          t: "Learning *with a teacher*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "binary cross entropy", "the loss for yes-or-no questions"],
            ["w2", "teacher forcing", "during training, the next input is the true answer"],
            ["w3", "backpropagation through time", "the blame flows back through all the steps of the list"],
          ],
          say: [
            "How does it learn? We know the real graphs, so we know every correct answer. [w1]This is the cross entropy loss, for yes and no questions. [a]If there is an edge, only the first part counts. The chance should be close to one. [b]If there is no edge, only the second part counts. The chance should be close to zero.",
            "[c]A true edge, with a chance of zero point nine: the loss is zero point one one. No edge, but a chance of zero point four: zero point five one.",
            "[d]One more trick. During training, the next input is the true answer, and not the model's own guess. So one early mistake does not spoil the rest. [w2]It is called teacher forcing. And then the blame flows back through all the steps. [w3]That is back propagation through time.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("l", {
              x: 780,
              y: S.lerp(430, 340, u),
              z: S.lerp(108, 92, u),
              a: 125,
              b: 1450,
              ly: S.lerp(640, 460, u),
              cols: { 1: P.mo, 3: P.ink, 4: P.mb, 5: P.mp },
              st: [
                ["a", [4], "if there is an edge", P.blue],
                ["b", [5], "if there is no edge", P.mp],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              S.lab("edge, chance 0.9", 400, 540, { size: 44, q: S.q("c", 0.4, 0.4) });
              S.pill("loss 0.11", 760, 540, { size: 44, fill: P.blue, q: S.q("c", 0.5, 3.4) });
              S.lab("no edge, chance 0.4", 400, 635, { size: 44, q: S.q("c", 0.4, 5.4) });
              S.pill("loss 0.51", 760, 635, { size: 44, fill: P.mp, q: S.q("c", 0.5, 8.4) });
              S.pill("next input: the true answer", 600, 745, { size: 42, fill: P.ink, q: S.q("d", 0.5, 2) });
            }
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A graph becomes a list of nodes, and each node has a list of yes and no",
            "One network runs over the nodes, a second one over the edges",
            "Use chances, not fixed answers. Train with the true answers",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A graph becomes a list of nodes, and each node has a list of yes and no. [b]One network runs over the nodes, and a second one over the edges. [c]Use chances, not fixed answers, and train with the true answers.",
          ],
        },
      ],
    };
  })(),
);
