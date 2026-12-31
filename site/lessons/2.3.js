(window.BUILD=window.BUILD||{})["2.3"]={"say":["Now we want to describe a whole graph at once. For example, a molecule. If we can say how alike two molecules are, then a new one that looks like a known poison is suspicious.","So the question is: how alike are two graphs?","The classic tool is called a kernel. It takes two graphs, and gives back one number. A big number means very alike.","Inside, each graph is turned into a list of numbers, written *φ*. Then we multiply the two lists, item by item, and add up. That is all that the small T sign asks for.","So everything depends on one question. What do we put in the list?","Think of a page of text. You can describe it by counting its words. Let us do the same with a graph.","Here is a simple try: count the nodes by degree. The left graph has one node of degree one, two nodes of degree two, and one of degree three. That gives the list one, two, one.","The right graph has none, two, and two. The lists differ, so we can tell the graphs apart. The two famous kernels do the same, but they count something richer.","Kernel one counts graphlets: every way to pick three nodes. Three nodes can have three edges, two, one, or none. So here, the pieces may even fall apart.","Take this graph with five nodes. There are ten ways to pick three of them. One of them is a triangle. Three have two edges. Six have one edge. None is empty.","So the list is one, three, six, zero. For big graphs, divide by the total, so size does not decide everything.","The trouble is cost. With a million nodes, there are far too many groups to look at. And for big patterns, nobody knows a fast way.","Kernel two is much faster. It is named after Weisfeiler and Lehman, and it works by spreading colors. Start by giving every node the same color.","Now each node looks at its own color, and at the colors of its neighbors. Every different combination gets its own new color.","One neighbor: blue. Two neighbors: yellow. Three neighbors: orange. After one round, the color tells you the degree. After two rounds, it tells you about neighbors of neighbors. After ten rounds, it sums up everything within ten steps.","Here is that rule in symbols. The new color of node *v*, in round *k* plus one, comes from its own old color, and from the old colors of all its neighbors. Hash is only a name for the rule that picks a new color. The same input always gets the same color, and different inputs get different colors.","Now compare two graphs. In the first round, all four nodes on each side have the same color. Four times four is sixteen.","In the next round, the left graph has one blue, two yellow, and one orange. The right graph has four yellow. Only yellow is on both sides. Two times four is eight.","Sixteen plus eight is twenty four. That is the score for these two graphs.","Why is this so much faster? In each round, colors only travel along the edges. So the work grows with the number of edges, and no faster. Twice the edges, twice the work.","Keep this idea in mind. Each node collects from its neighbors, and updates itself. In a few lessons, a graph neural network will do the very same thing, with numbers instead of colors.","Three things to remember. A kernel gives one score, that says how alike two graphs are. The graphlet kernel counts small patterns. It works, but it is slow. The color spreading kernel is fast, and it is the seed of the graph neural networks to come."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.2686],["b",0,0.6571]],"g1":1},{"g0":2,"cues":[["w1",2,0],["a",3,0],["w2",3,0.0479],["b",3,0.3952]],"g1":4},{"g0":5,"cues":[["w1",5,0.25],["a",6,0],["b",6,0.8068],["c",7,0],["d",7,0.2516]],"g1":7},{"g0":8,"cues":[["w1",8,0],["a",8,0.3922],["b",9,0],["c",9,0.4777],["d",10,0],["e",11,0]],"g1":11},{"g0":12,"cues":[["w1",12,0.1875],["w2",12,0.5],["a",12,0.7083],["b",13,0],["c",14,0],["d",14,0.0851],["e",14,0.183]],"g1":14},{"g0":15,"cues":[["a",15,0.102],["b",15,0.2585],["c",15,0.3605],["d",15,0.517]],"g1":15},{"g0":16,"cues":[["a",16,0.2],["b",17,0],["c",17,0.6687],["d",18,0]],"g1":18},{"g0":19,"cues":[["a",19,0.1647],["b",20,0]],"g1":20},{"g0":21,"cues":[["a",21,0.1044],["b",21,0.3534],["c",21,0.6305]],"g1":21}],"glyphs":["M285 628Q285 635 228 637Q205 637 198 638T191 647Q191 649 193 661Q199 681 203 682Q205 683 214 683H219Q260 681 355 681Q389 681 418 681T463 682T483 682Q500 682 500 674Q500 669 497 660Q496 658 496 654T495 648T493 644T490 641T486 639T479 638T470 637T456 637Q416 636 405 634T387 623L306 305Q307 305 490 449T678 597Q692 611 692 620Q692 635 667 637Q651 637 651 648Q651 650 654 662T659 677Q662 682 676 682Q680 682 711 681T791 680Q814 680 839 681T869 682Q889 682 889 672Q889 650 881 642Q878 637 862 637Q787 632 726 586Q710 576 656 534T556 455L509 418L518 396Q527 374 546 329T581 244Q656 67 661 61Q663 59 666 57Q680 47 717 46H738Q744 38 744 37T741 19Q737 6 731 0H720Q680 3 625 3Q503 3 488 0H478Q472 6 472 9T474 27Q478 40 480 43T491 46H494Q544 46 544 71Q544 75 517 141T485 216L427 354L359 301L291 248L268 155Q245 63 245 58Q245 51 253 49T303 46H334Q340 37 340 35Q340 19 333 5Q328 0 317 0Q314 0 280 1T180 2Q118 2 85 2T49 1Q31 1 31 11Q31 13 34 25Q38 41 42 43T65 46Q92 46 125 49Q139 52 144 61Q147 65 216 339T285 628Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M50 252Q50 367 117 473T286 641T490 704Q580 704 633 653Q642 643 648 636T656 626L657 623Q660 623 684 649Q691 655 699 663T715 679T725 690L740 705H746Q760 705 760 698Q760 694 728 561Q692 422 692 421Q690 416 687 415T669 413H653Q647 419 647 422Q647 423 648 429T650 449T651 481Q651 552 619 605T510 659Q492 659 471 656T418 643T357 615T294 567T236 496T189 394T158 260Q156 242 156 221Q156 173 170 136T206 79T256 45T308 28T353 24Q407 24 452 47T514 106Q517 114 529 161T541 214Q541 222 528 224T468 227H431Q425 233 425 235T427 254Q431 267 437 273H454Q494 271 594 271Q634 271 659 271T695 272T707 272Q721 272 721 263Q721 261 719 249Q714 230 709 228Q706 227 694 227Q674 227 653 224Q646 221 643 215T629 164Q620 131 614 108Q589 6 586 3Q584 1 581 1Q571 1 553 21T530 52Q530 53 528 52T522 47Q448 -22 322 -22Q201 -22 126 55T50 252Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z","M79 43Q73 43 52 49T30 61Q30 68 85 293T146 528Q161 560 198 560Q218 560 240 545T262 501Q262 496 260 486Q259 479 173 263T84 45T79 43Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M409 688Q413 694 421 694H429H442Q448 688 448 686Q448 679 418 563Q411 535 404 504T392 458L388 442Q388 441 397 441T429 435T477 418Q521 397 550 357T579 260T548 151T471 65T374 11T279 -10H275L251 -105Q245 -128 238 -160Q230 -192 227 -198T215 -205H209Q189 -205 189 -198Q189 -193 211 -103L234 -11Q234 -10 226 -10Q221 -10 206 -8T161 6T107 36T62 89T43 171Q43 231 76 284T157 370T254 422T342 441Q347 441 348 445L378 567Q409 686 409 688ZM122 150Q122 116 134 91T167 53T203 35T237 27H244L337 404Q333 404 326 403T297 395T255 379T211 350T170 304Q152 276 137 237Q122 191 122 150ZM500 282Q500 320 484 347T444 385T405 400T381 404H378L332 217L284 29Q284 27 285 27Q293 27 317 33T357 47Q400 66 431 100T475 170T494 234T500 282Z","M55 642T55 648T59 659T66 666T71 668H708Q723 660 723 648T708 628H409V15Q402 2 391 0Q387 0 384 1T379 3T375 6T373 9T371 13T369 16V628H71Q70 628 67 630T59 637Z","M34 159Q34 268 120 355T306 442Q362 442 394 418T427 355Q427 326 408 306T360 285Q341 285 330 295T319 325T330 359T352 380T366 386H367Q367 388 361 392T340 400T306 404Q276 404 249 390Q228 381 206 359Q162 315 142 235T121 119Q121 73 147 50Q169 26 205 26H209Q321 26 394 111Q403 121 406 121Q410 121 419 112T429 98T420 83T391 55T346 25T282 0T202 -11Q127 -11 81 37T34 159Z","M121 647Q121 657 125 670T137 683Q138 683 209 688T282 694Q294 694 294 686Q294 679 244 477Q194 279 194 272Q213 282 223 291Q247 309 292 354T362 415Q402 442 438 442Q468 442 485 423T503 369Q503 344 496 327T477 302T456 291T438 288Q418 288 406 299T394 328Q394 353 410 369T442 390L458 393Q446 405 434 405H430Q398 402 367 380T294 316T228 255Q230 254 243 252T267 246T293 238T320 224T342 206T359 180T365 147Q365 130 360 106T354 66Q354 26 381 26Q429 26 459 145Q461 153 479 153H483Q499 153 499 144Q499 139 496 130Q455 -11 378 -11Q333 -11 305 15T277 90Q277 108 280 121T283 145Q283 167 269 183T234 206T200 217T182 220H180Q168 178 159 139T145 81T136 44T129 20T122 7T111 -2Q98 -11 83 -11Q66 -11 57 -1T48 16Q48 26 85 176T158 471L195 616Q196 629 188 632T149 637H144Q134 637 131 637T124 640T121 647Z","M56 237T56 250T70 270H369V420L370 570Q380 583 389 583Q402 583 409 568V270H707Q722 262 722 250T707 230H409V-68Q401 -82 391 -82H389H387Q375 -82 369 -68V230H70Q56 237 56 250Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z","M128 622Q121 629 117 631T101 634T58 637H25V683H36Q57 680 180 680Q315 680 324 683H335V637H302Q262 636 251 634T233 622L232 500V378H517V622Q510 629 506 631T490 634T447 637H414V683H425Q446 680 569 680Q704 680 713 683H724V637H691Q651 636 640 634T622 622V61Q628 51 639 49T691 46H724V0H713Q692 3 569 3Q434 3 425 0H414V46H447Q489 47 498 49T517 61V332H232V197L233 61Q239 51 250 49T302 46H335V0H324Q303 3 180 3Q45 3 36 0H25V46H58Q100 47 109 49T128 61V622Z","M255 0Q240 3 140 3Q48 3 39 0H32V46H47Q119 49 139 88Q140 91 192 245T295 553T348 708Q351 716 366 716H376Q396 715 400 709Q402 707 508 390L617 67Q624 54 636 51T687 46H717V0H708Q699 3 581 3Q458 3 437 0H427V46H440Q510 46 510 64Q510 66 486 138L462 209H229L209 150Q189 91 189 85Q189 72 209 59T259 46H264V0H255ZM447 255L345 557L244 256Q244 255 345 255H447Z","M55 507Q55 590 112 647T243 704H257Q342 704 405 641L426 672Q431 679 436 687T446 700L449 704Q450 704 453 704T459 705H463Q466 705 472 699V462L466 456H448Q437 456 435 459T430 479Q413 605 329 646Q292 662 254 662Q201 662 168 626T135 542Q135 508 152 480T200 435Q210 431 286 412T370 389Q427 367 463 314T500 191Q500 110 448 45T301 -21Q245 -21 201 -4T140 27L122 41Q118 36 107 21T87 -7T78 -21Q76 -22 68 -22H64Q61 -22 55 -16V101Q55 220 56 222Q58 227 76 227H89Q95 221 95 214Q95 182 105 151T139 90T205 42T305 24Q352 24 386 62T420 155Q420 198 398 233T340 281Q284 295 266 300Q261 301 239 306T206 314T174 325T141 343T112 367T85 402Q55 451 55 507Z","M152 251Q152 646 388 850H416Q422 844 422 841Q422 837 403 816T357 753T302 649T255 482T236 250Q236 124 255 19T301 -147T356 -251T403 -315T422 -340Q422 -343 416 -349H388Q359 -325 332 -296T271 -213T212 -97T170 56T152 251Z","M434 -231Q434 -244 428 -250H410Q281 -250 230 -184Q225 -177 222 -172T217 -161T213 -148T211 -133T210 -111T209 -84T209 -47T209 0Q209 21 209 53Q208 142 204 153Q203 154 203 155Q189 191 153 211T82 231Q71 231 68 234T65 250T68 266T82 269Q116 269 152 289T203 345Q208 356 208 377T209 529V579Q209 634 215 656T244 698Q270 724 324 740Q361 748 377 749Q379 749 390 749T408 750H428Q434 744 434 732Q434 719 431 716Q429 713 415 713Q362 710 332 689T296 647Q291 634 291 499V417Q291 370 288 353T271 314Q240 271 184 255L170 250L184 245Q202 239 220 230T262 196T290 137Q291 131 291 1Q291 -134 296 -147Q306 -174 339 -192T415 -213Q429 -213 431 -216Q434 -219 434 -231Z","M21 287Q21 295 30 318T55 370T99 420T158 442Q204 442 227 417T250 358Q250 340 216 246T182 105Q182 62 196 45T238 27T291 44T328 78L339 95Q341 99 377 247Q407 367 413 387T427 416Q444 431 463 431Q480 431 488 421T496 402L420 84Q419 79 419 68Q419 43 426 35T447 26Q469 29 482 57T512 145Q514 153 532 153Q551 153 551 144Q550 139 549 130T540 98T523 55T498 17T462 -8Q454 -10 438 -10Q372 -10 347 46Q345 45 336 36T318 21T296 6T267 -6T233 -11Q189 -11 155 7Q103 38 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z","M65 731Q65 745 68 747T88 750Q171 750 216 725T279 670Q288 649 289 635T291 501Q292 362 293 357Q306 312 345 291T417 269Q428 269 431 266T434 250T431 234T417 231Q380 231 345 210T298 157Q293 143 292 121T291 -28V-79Q291 -134 285 -156T256 -198Q202 -250 89 -250Q71 -250 68 -247T65 -230Q65 -224 65 -223T66 -218T69 -214T77 -213Q91 -213 108 -210T146 -200T183 -177T207 -139Q208 -134 209 3L210 139Q223 196 280 230Q315 247 330 250Q305 257 280 270Q225 304 212 352L210 362L209 498Q208 635 207 640Q195 680 154 696T77 713Q68 713 67 716T65 731Z","M84 250Q84 372 166 450T360 539Q361 539 377 539T419 540T469 540H568Q583 532 583 520Q583 511 570 501L466 500Q355 499 329 494Q280 482 242 458T183 409T147 354T129 306T124 272V270H568Q583 262 583 250T568 230H124V228Q124 207 134 177T167 112T231 48T328 7Q355 1 466 0H570Q583 -10 583 -20Q583 -32 568 -40H471Q464 -40 446 -40T417 -41Q262 -41 172 45Q84 127 84 250Z","M234 637Q231 637 226 637Q201 637 196 638T191 649Q191 676 202 682Q204 683 299 683Q376 683 387 683T401 677Q612 181 616 168L670 381Q723 592 723 606Q723 633 659 637Q635 637 635 648Q635 650 637 660Q641 676 643 679T653 683Q656 683 684 682T767 680Q817 680 843 681T873 682Q888 682 888 672Q888 650 880 642Q878 637 858 637Q787 633 769 597L620 7Q618 0 599 0Q585 0 582 2Q579 5 453 305L326 604L261 344Q196 88 196 79Q201 46 268 46H278Q284 41 284 38T282 19Q278 6 272 0H259Q228 2 151 2Q123 2 100 2T63 2T46 1Q31 1 31 10Q31 14 34 26T39 40Q41 46 62 46Q130 49 150 85Q154 91 221 362L289 634Q287 635 234 637Z","M305 251Q305 -145 69 -349H56Q43 -349 39 -347T35 -338Q37 -333 60 -307T108 -239T160 -136T204 27T221 250T204 473T160 636T108 740T60 807T35 839Q35 850 50 850H56H69Q197 743 256 566Q305 425 305 251Z"],"math":{"k":{"w":11.359,"h":0.949,"d":0.25,"p":[[0,1,1,0,0,1,0,0,889],[1,1,1,889,0,1,0,0,333],[2,1,1,1278,0,1,0,0,760],[3,1,1,2064,0,1,0,0,210],[2,1,1,2509,0,1,0,0,760],[4,0.707,0.707,3328,413,1,0,0,262],[5,1,1,3572,0,1,0,0,294],[6,1,1,4517,0,2,0,0,722],[7,1,1,5851,0,3,0,0,579],[1,1,1,6447,0,3,0,0,333],[2,1,1,6836,0,3,0,0,760],[5,1,1,7622,0,3,0,0,294],[8,0.707,0.707,8044,477,4,0,0,723],[7,1,1,8922,0,5,0,0,579],[1,1,1,9518,0,5,0,0,333],[2,1,1,9907,0,5,0,0,760],[4,0.707,0.707,10726,413,5,0,0,262],[5,1,1,10970,0,5,0,0,294]],"b":{"1":[31,-250,3866,809],"2":[4573,133,5239,367],"3":[5894,-250,7916,750],"4":[8083,477,8555,949],"5":[8965,-250,11264,809],"all":[31,-250,11264,949]}},"w":{"w":19.065,"h":0.943,"d":0.353,"p":[[9,1,1,0,0,1,0,0,429],[1,0.707,0.707,466,413,1,0,0,333],[10,0.707,0.707,741,413,1,0,0,503],[11,0.707,0.707,1109,413,1,0,0,722],[12,0.707,0.707,1659,413,1,0,0,427],[5,0.707,0.707,2013,413,1,0,0,294],[1,1,1,2338,0,1,0,0,333],[13,1,1,2727,0,1,0,0,467],[5,1,1,3212,0,1,0,0,294],[6,1,1,4157,0,2,0,0,722],[14,1,1,5491,0,3,0,0,724],[15,1,1,6241,0,3,0,0,717],[16,1,1,6991,0,3,0,0,500],[14,1,1,7547,0,3,0,0,724],[17,1,1,8297,0,0,0,0,422],[9,1,1,8755,0,4,0,0,429],[1,0.707,0.707,9221,413,4,0,0,333],[10,0.707,0.707,9496,413,4,0,0,503],[5,0.707,0.707,9864,413,4,0,0,294],[1,1,1,10189,0,4,0,0,333],[13,1,1,10578,0,4,0,0,467],[5,1,1,11063,0,4,0,0,294],[3,1,1,11619,0,0,0,0,210],[18,1,1,12342,0,5,0,0,434],[9,1,1,12842,0,5,0,0,429],[1,0.707,0.707,13308,413,5,0,0,333],[10,0.707,0.707,13583,413,5,0,0,503],[5,0.707,0.707,13951,413,5,0,0,294],[1,1,1,14277,0,5,0,0,333],[19,1,1,14666,0,5,0,0,551],[5,1,1,15238,0,5,0,0,294],[20,1,1,15627,0,5,0,0,434],[19,0.707,0.707,16160,-177,5,0,0,551],[21,0.707,0.707,16564,-177,5,0,0,583],[22,0.707,0.707,17035,-177,5,0,0,888],[1,0.707,0.707,17663,-177,5,0,0,333],[13,0.707,0.707,17938,-177,5,0,0,467],[5,0.707,0.707,18281,-177,5,0,0,294],[23,1,1,18607,0,0,0,0,305]],"b":{"0":[8449,-349,18912,850],"1":[34,-250,3506,943],"2":[4213,133,4879,367],"3":[5516,-22,8271,716],"4":[8789,-250,11357,943],"5":[12407,-353,18489,943],"all":[34,-353,18912,943]}},"$0":{"w":3.961,"h":0.809,"d":0.25,"p":[[0,1,1,0,0,0,0,0,889],[1,1,1,889,0,0,0,0,333],[2,1,1,1278,0,0,0,0,760],[3,1,1,2064,0,0,0,0,210],[2,1,1,2509,0,0,0,0,760],[4,0.707,0.707,3328,413,0,0,0,262],[5,1,1,3572,0,0,0,0,294]],"b":{"0":[31,-250,3866,809],"all":[31,-250,3866,809]}},"$1":{"w":2.16,"h":0.75,"d":0.25,"p":[[7,1,1,0,0,0,0,0,579],[1,1,1,596,0,0,0,0,333],[2,1,1,985,0,0,0,0,760],[5,1,1,1771,0,0,0,0,294]],"b":{"0":[43,-250,2065,750],"all":[43,-250,2065,750]}},"$2":{"w":0.778,"h":0.668,"d":0,"p":[[8,1,1,0,0,0,0,0,723]],"b":{"0":[55,0,723,668],"all":[55,0,723,668]}},"$3":{"w":2.697,"h":0.943,"d":0.25,"p":[[9,1,1,0,0,0,0,0,429],[1,0.707,0.707,466,413,0,0,0,333],[10,0.707,0.707,741,413,0,0,0,503],[5,0.707,0.707,1109,413,0,0,0,294],[1,1,1,1435,0,0,0,0,333],[13,1,1,1824,0,0,0,0,467],[5,1,1,2309,0,0,0,0,294]],"b":{"0":[34,-250,2603,943],"all":[34,-250,2603,943]}},"$4":{"w":2.806,"h":0.716,"d":0.022,"p":[[14,1,1,0,0,0,0,0,724],[15,1,1,750,0,0,0,0,717],[16,1,1,1500,0,0,0,0,500],[14,1,1,2056,0,0,0,0,724]],"b":{"0":[25,-22,2780,716],"all":[25,-22,2780,716]}}},"symbols":[{"m":"$0","say":"K of G and G prime","mean":"the kernel: how similar two graphs are","col":"#7A45E6"},{"m":"$1","say":"phi of G","mean":"the list of numbers that describes graph G","col":"#E0480E"},{"m":"$2","say":"transpose","mean":"here: multiply the two lists item by item, and add up","col":"#2A2140"},{"m":"$3","say":"c k of v","mean":"the color of node v after k rounds","col":"#E0480E"},{"m":"$4","say":"hash","mean":"a rule that gives every different input its own new color","col":"#7A45E6"}],"words":[{"word":"kernel","mean":"a score that says how alike two graphs are"},{"word":"feature vector φ","mean":"the list of numbers that stands for a graph"},{"word":"bag of words","mean":"describing a text by counting its words, without their order"},{"word":"graphlet kernel","mean":"compares two graphs by counting their small patterns"},{"word":"Weisfeiler–Lehman kernel","mean":"compares two graphs by counting colors that spread. WL for short"},{"word":"color refinement","mean":"each round, a node gets a new color from its own and its neighbors' colors"},{"word":"hash function","mean":"a rule that turns each input into its own short code"}]};
LESSON(
  (() => {
    const T = { A: [-110, -80, ""], B: [110, -80, ""], C: [0, 40, ""], D: [0, 170, ""] },
      TE = "A-B A-C B-C C-D",
      Q = { A: [-100, -80, ""], B: [100, -80, ""], C: [100, 110, ""], D: [-100, 110, ""] },
      QE = "A-B B-C C-D D-A";
    return {
      id: "2.3",
      tex: {
        k: "\\t1{K(G,G')}\\;\\t2{=}\\;\\t3{\\phi(G)}^{\\t4{\\top}}\\;\\t5{\\phi(G')}",
        w: "\\t1{c^{(k+1)}(v)}\\;\\t2{=}\\;\\t3{\\text{HASH}}\\big(\\t4{c^{(k)}(v)}\\,,\\;\\t5{\\{c^{(k)}(u)\\}_{u\\in N(v)}}\\big)",
      },
      symbols: [
        { tex: "K(G,G')", col: "#7A45E6", say: "K of G and G prime", mean: "the kernel: how similar two graphs are" },
        { tex: "\\phi(G)", col: "#E0480E", say: "phi of G", mean: "the list of numbers that describes graph G" },
        {
          tex: "\\top",
          col: "#2A2140",
          say: "transpose",
          mean: "here: multiply the two lists item by item, and add up",
        },
        { tex: "c^{(k)}(v)", col: "#E0480E", say: "c k of v", mean: "the color of node v after k rounds" },
        {
          tex: "\\text{HASH}",
          col: "#7A45E6",
          say: "hash",
          mean: "a rule that gives every different input its own new color",
        },
      ],
      scenes: [
        {
          name: "Compare two graphs",
          bg: "orange",
          open: { n: "2.3", t: "Compare|*graphs*", sub: "How alike are two graphs?", size: 132 },
          dot: [960, 725, 0.8],
          say: [
            "Now we want to describe a whole graph at once. [a]For example, a molecule. If we can say how alike two molecules are, [b]then a new one that looks like a known poison is suspicious.",
            "So the question is: how alike are two graphs?",
          ],
          draw(S) {
            const { P } = S;
            S.circ(1140, 330, 150 * S.back(S.q("a", 0.6)), P.cream, P.ink, 6);
            S.circ(1410, 560, 150 * S.back(S.q("a", 0.6, 0.4)), P.yellow, P.ink, 6);
            S.ico("mol", 1140, 330, 92, { q: S.q("a", 0.6, 0.2) });
            S.ico("mol", 1410, 560, 92, { q: S.q("a", 0.6, 0.6), rot: 1 });
            S.pill("alike?", 1290, 435, { size: 46, fill: P.ink, q: S.q("b", 0.5, 0.3) });
          },
        },
        {
          name: "A score for two graphs",
          bg: "blue",
          t: "A *kernel*: one score for two graphs",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          chips: [
            ["w1", "kernel", "a score that says how alike two graphs are"],
            ["w2", "feature vector φ", "the list of numbers that stands for a graph"],
          ],
          say: [
            "[w1]The classic tool is called a kernel. It takes two graphs, and gives back one number. A big number means very alike.",
            "[a]Inside, [w2]each graph is turned into a list of numbers, written {*φ*|phi}. [b]Then we multiply the two lists, item by item, and add up. That is all that the small T sign asks for.",
            "So everything depends on one question. What do we put in the list?",
          ],
          draw(S) {
            const { P } = S;
            S.read("k", {
              x: 720,
              y: 430,
              z: 145,
              cols: { 1: P.ml, 3: P.mo, 5: P.mb },
              ly: 640,
              st: [
                ["a", [3, 5], "each graph becomes a list", P.orange],
                ["b", [4], "multiply and add up", P.ink],
                [3, null],
              ],
            });
            S.pill("what goes in the list?", 720, 640, { size: 50, fill: P.ml, q: S.q(3, 0.5, 2) });
          },
        },
        {
          name: "A bag of things",
          bg: "paper",
          t: [[1, "Just *count* things"]],
          dot: [800, 790, 0.5],
          chips: [["w1", "bag of words", "describing a text by counting its words, without their order"]],
          say: [
            "Think of a page of text. [w1]You can describe it by counting its words. Let us do the same with a graph.",
            "[a]Here is a simple try: count the nodes by degree. The left graph has one node of degree one, two nodes of degree two, and one of degree three. [b]That gives the list one, two, one.",
            "[c]The right graph has none, two, and two. [d]The lists differ, so we can tell the graphs apart. The two famous kernels do the same, but they count something richer.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "1, 2, 1",
                  "",
                  P.white,
                  () => {
                    S.net(T, TE, {
                      r: 42,
                      y: -40,
                      x: -160,
                      k: 0.88,
                      col: { D: P.sky, A: P.yellow, B: P.yellow, C: P.orange },
                    });
                    S.bars(
                      [
                        ["1", 1, P.sky],
                        ["2", 2, P.yellow],
                        ["3", 1, P.orange],
                      ],
                      150,
                      70,
                      290,
                      110,
                      { max: 2, q: (i) => S.q("b", 0.6, -0.4 + i * 0.2) },
                    );
                  },
                ],
                [
                  "c",
                  "0, 2, 2",
                  "",
                  P.white,
                  () => {
                    S.net({ A: Q.A, B: Q.B, C: Q.C, D: Q.D }, QE + " A-C", {
                      r: 42,
                      y: -20,
                      x: -165,
                      k: 0.88,
                      col: { A: P.orange, C: P.orange, B: P.yellow, D: P.yellow },
                    });
                    S.bars(
                      [
                        ["1", 0, P.sky],
                        ["2", 2, P.yellow],
                        ["3", 2, P.orange],
                      ],
                      150,
                      70,
                      290,
                      110,
                      { max: 2, q: (i) => S.q("c", 0.6, 0.8 + i * 0.2) },
                    );
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 225, h: 490, ts: 60 },
            );
          },
        },
        {
          name: "Kernel 1: graphlets",
          bg: "yellow",
          t: "Kernel 1: count *small patterns*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "graphlet kernel", "compares two graphs by counting their small patterns"]],
          say: [
            "[w1]Kernel one counts graphlets: every way to pick three nodes. [a]Three nodes can have three edges, two, one, or none. So here, the pieces may even fall apart.",
            "[b]Take this graph with five nodes. There are ten ways to pick three of them. [c]One of them is a triangle. Three have two edges. Six have one edge. None is empty.",
            "[d]So the list is one, three, six, zero. For big graphs, divide by the total, so size does not decide everything.",
            "[e]The trouble is cost. With a million nodes, there are far too many groups to look at. And for big patterns, nobody knows a fast way.",
          ],
          draw(S) {
            const { P } = S,
              X = [660, 850, 1040, 1230],
              p = [
                [0, -42],
                [-48, 38],
                [48, 38],
              ],
              E = [
                [
                  [0, 1],
                  [0, 2],
                  [1, 2],
                ],
                [
                  [0, 1],
                  [0, 2],
                ],
                [[1, 2]],
                [],
              ];
            S.net(
              { A: [220, 340, ""], B: [220, 560, ""], C: [380, 450, ""], D: [380, 640, ""], E: [220, 740, ""] },
              "A-B A-C B-C C-D D-E",
              {
                r: 42,
                col: P.sky,
                hl: { "A-B": S.win("c", ["c", 1.6]), "A-C": S.win("c", ["c", 1.6]), "B-C": S.win("c", ["c", 1.6]) },
              },
            );
            X.forEach((x, i) => {
              const q = S.q("a", 0.5, 0.2 + i * 0.45);
              if (!q) return;
              const s = p.map((v) => S.sC(x + v[0], 360 + v[1], 24, 5));
              E[i].forEach(([a, b]) => S.link(s[a], s[b], { q, w: 7 }));
              p.forEach((v) => S.circ(x + v[0], 360 + v[1], 24 * S.back(q), P.yellow, P.ink, 5));
              S.cell(["1", "3", "6", "0"][i], x, 520, 110, 96, {
                q: S.q("c", 0.4, 0.6 + i * 1.6),
                size: 52,
                hot: S.win(["c", 0.6 + i * 1.6], ["c", 2.2 + i * 1.6]),
              });
            });
            S.pill("1 + 3 + 6 + 0 = 10 groups", 945, 640, { size: 42, fill: P.blue, q: S.q("d", 0.5, 1.2) });
            S.pill("slow for big graphs", 945, 735, { size: 42, fill: P.ink, q: S.q("e", 0.5, 0.4) });
          },
        },
        {
          name: "Kernel 2: spread the colors",
          bg: "paper",
          t: [
            [1, "Kernel 2: *spread* the colors"],
            ["b", "New color = me + my *neighbors*"],
          ],
          card: [850, 215, 660, 590, ["c", -0.4]],
          dot: [770, 745, 0.6],
          chips: [
            ["w1", "Weisfeiler–Lehman kernel", "compares two graphs by counting colors that spread. WL for short"],
            ["w2", "color refinement", "each round, a node gets a new color from its own and its neighbors' colors"],
          ],
          say: [
            "Kernel two is much faster. [w1]It is named after Weisfeiler and Lehman, and [w2]it works by spreading colors. [a]Start by giving every node the same color.",
            "[b]Now each node looks at its own color, and at the colors of its neighbors. Every different combination gets its own new color.",
            "[c]One neighbor: blue. [d]Two neighbors: yellow. [e]Three neighbors: orange. After one round, the color tells you the degree. After two rounds, it tells you about neighbors of neighbors. After ten rounds, it sums up everything within ten steps.",
          ],
          draw(S) {
            const { P } = S,
              W = "#EFEAF6",
              c = (k, cue) => S.mix(W, k, S.q(cue, 0.6, 0.4));
            const N = { A: [210, 340, ""], B: [560, 340, ""], C: [385, 510, ""], D: [385, 720, ""] };
            S.net(N, TE, {
              r: 66,
              col: { A: c(P.yellow, "d"), B: c(P.yellow, "d"), C: c(P.orange, "e"), D: c(P.blue, "c") },
              pk: ["A-B", "B-A", "A-C", "C-A", "B-C", "C-B", "C-D", "D-C"].map((e) => [e, "b", 1.2, undefined, W]),
            });
            [
              ["c", 1, P.blue],
              ["d", 2, P.yellow],
              ["e", 3, P.orange],
            ].forEach(([q, n, f], i) => {
              const y = 330 + i * 165,
                e = S.q(q, 0.5, 0.1);
              if (!e) return;
              S.circ(930, y, 38 * S.back(e), W, P.ink, 5);
              S.txt("+", 1000, y, { size: 50, f: S.F.h, a: e });
              for (let j = 0; j < n; j++) S.circ(1065 + j * 62, y, 28 * S.back(e), W, P.ink, 5);
              S.link(S.sC(1065 + (n - 1) * 62, y, 32), S.sC(1420, y, 44, 6), { arrow: 1, q: S.q(q, 0.5, 0.4), w: 7 });
              S.circ(1420, y, 44 * S.back(S.q(q, 0.5, 0.7)), f, P.ink, 6);
            });
          },
        },
        {
          name: "The rule in symbols",
          bg: "lilac",
          t: "The coloring rule, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["d", "hash function", "a rule that turns each input into its own short code"]],
          say: [
            "Here is that rule in symbols. [a]The new color of node {*v*|v}, in round {*k* plus one|k plus one}, [b]comes from its own old color, [c]and from the old colors of all its neighbors. [d]Hash is only a name for the rule that picks a new color. The same input always gets the same color, and different inputs get different colors.",
          ],
          draw(S) {
            const { P } = S;
            S.read("w", {
              x: 800,
              y: 460,
              z: 98,
              cols: { 1: P.mo, 3: P.ml, 4: P.mo, 5: P.mb },
              a: 125,
              b: 1480,
              ly: 640,
              st: [
                ["a", [1], "the new color of v", P.orange],
                ["b", [4], "its old color", P.orange],
                ["c", [5], "the colors of its neighbors", P.blue],
                ["d", [3], "pick a new color", P.ml],
              ],
            });
          },
        },
        {
          name: "Count and compare",
          bg: "blue",
          t: "Count the colors, *compare*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Now compare two graphs. [a]In the first round, all four nodes on each side have the same color. Four times four is sixteen.",
            "[b]In the next round, the left graph has one blue, two yellow, and one orange. The right graph has four yellow. [c]Only yellow is on both sides. Two times four is eight.",
            "[d]Sixteen plus eight is twenty four. That is the score for these two graphs.",
          ],
          draw(S) {
            const { P } = S,
              W = "#EFEAF6",
              c = (k) => S.mix(W, k, S.q("b", 0.6, 0.3));
            S.net(T, TE, {
              x: 300,
              y: 395,
              r: 48,
              col: { A: c(P.yellow), B: c(P.yellow), C: c(P.orange), D: c(P.blue) },
            });
            S.net(Q, QE, { x: 680, y: 425, r: 48, col: c(P.yellow) });
            S.lab("4 × 4 = 16", 1160, 320, { size: 70, q: S.q("a", 0.5, 3.5) });
            S.lab("2 × 4 = 8", 1160, 430, { size: 70, col: P.my, q: S.q("c", 0.5, 2) });
            S.rule(960, 500, 1360, 500, { q: S.q("d", 0.5), w: 7 });
            S.pill("24", 1160, 590, { size: 72, fill: P.orange, q: S.q("d", 0.5, 1.4) });
            S.pill("1 blue, 2 yellow, 1 orange", 335, 715, { size: 32, fill: P.ink, q: S.q("b", 0.5, 1) });
            S.pill("4 yellow", 690, 715, { size: 32, fill: P.ink, q: S.q("b", 0.5, 4) });
          },
        },
        {
          name: "Why it is fast",
          bg: "pink",
          t: "Why it is *fast*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          say: [
            "Why is this so much faster? [a]In each round, colors only travel along the edges. So the work grows with the number of edges, and no faster. Twice the edges, twice the work.",
            "[b]Keep this idea in mind. Each node collects from its neighbors, and updates itself. In a few lessons, a graph neural network will do the very same thing, with numbers instead of colors.",
          ],
          draw(S) {
            const { P } = S,
              W = [P.yellow, P.orange, P.sky, P.lilac, P.pink];
            const N = {
                a: [230, 350, ""],
                b: [250, 660, ""],
                c: [470, 500, ""],
                d: [700, 340, ""],
                e: [720, 660, ""],
                f: [930, 490, ""],
              },
              E = "a-b a-c b-c c-d c-e d-f e-f";
            const pk = [];
            for (let r = 0; r < 4; r++)
              E.split(" ").forEach((e) => {
                const [a, b] = e.split("-");
                pk.push([e, "a", 0.6 + r * 2.4], [b + "-" + a, "a", 0.6 + r * 2.4]);
              });
            S.net(N, E, {
              r: 54,
              pk,
              col: (k) => {
                const u = Math.max(0, S.e("a", 1.9) / 2.4),
                  n = Math.floor(u),
                  i = "abcdef".indexOf(k),
                  c = (j) => W[(i + j * (i + 1)) % 5];
                return S.mix(c(Math.max(0, n - 1)), c(n), S.cl((u - n) * 7));
              },
            });
            S.pill("work = number of edges", 1225, 330, { size: 36, fill: P.ink, q: S.q("a", 0.5, 2) });
            S.pill("coming soon: numbers", 1225, 430, { size: 36, fill: P.orange, q: S.q("b", 0.5, 5) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A kernel gives one score: how alike two graphs are",
            "Graphlets count small patterns. Good, but slow",
            "Spreading colors is fast, and it is the seed of graph neural networks",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A kernel gives one score, that says how alike two graphs are. [b]The graphlet kernel counts small patterns. It works, but it is slow. [c]The color spreading kernel is fast, and it is the seed of the graph neural networks to come.",
          ],
        },
      ],
    };
  })(),
);
