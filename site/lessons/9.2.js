(window.BUILD=window.BUILD||{})["9.2"]={"say":["The average forgets how many there were. The maximum forgets even more. So which way of combining never forgets? The plain sum. Today we build the strongest graph neural network from it.","Here are the two bags that fooled us before. One yellow and one blue: the sum is one, one. Two yellow and two blue: the sum is two, two. Now they are different!","It works because every color has its own place. The sum simply counts how many there are of each. From the counts, you can rebuild the whole bag.","So here is the ranking. The sum sees the most, then the average, and then the maximum.","Real messages are not neat colors. But there is a theorem. Any function of a bag that loses nothing can be written like this. First change each message with a function, small phi. Think of it as giving each kind of message its own place. Then add them up. Then change the result once more, with big Phi.","We do not know the best small phi and big Phi. So we let two small neural networks learn them. A network with enough units can come as close as we like. That is called the universal approximation theorem. In practice, one hundred to five hundred units are usually enough.","Put it into a layer, and you get the graph isomorphism network, called GIN. Add up the numbers of all the neighbors. Add your own numbers, a little stronger, by one plus epsilon. That way, the network can tell yourself from your neighbors. Then a small network, an M L P, mixes it all.","That is the whole recipe. It is as simple as GCN, with a sum in place of the average.","With numbers. The three neighbors hold one zero, zero one, and one one. The sum is two, two. Our node holds two and zero. Take epsilon as one half. Then one point five times two is three, and one point five times zero is zero. Together: five, and two. This goes into the small network.","Does this look familiar? In lesson two point three, we colored graphs. A node takes its own color, and the bag of colors around it, and turns them into a new color.","GIN does the same, but it learns the coloring. The colors become lists of numbers, so similar neighborhoods can get similar embeddings. And GIN is exactly as strong as that coloring. If the coloring can tell two graphs apart, GIN can too. If not, then no network that passes messages like this can do it.","For most real graphs, yes. The coloring test tells nearly all of them apart.","But some simple shapes fool it. A ring of six, and two rings of three: every node has two neighbors, and all the trees look the same. So the network cannot count circles. In lecture sixteen, we make the network even stronger.","Three things to remember. The sum keeps every count, so nothing is lost. GIN sums the neighbors, adds yourself, and then uses a small network. And no network that only passes messages in this way is stronger."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.3871],["b",0,0.6075]],"g1":0},{"g0":1,"cues":[["a",1,0.2813],["w1",1,0.4375],["b",1,0.5687],["c",2,0],["d",3,0]],"g1":3},{"g0":4,"cues":[["a",4,0.4158],["b",4,0.7855],["c",4,0.8449],["d",5,0],["w1",5,0.1734],["w2",5,0.5646]],"g1":5},{"g0":6,"cues":[["w1",6,0.2246],["a",6,0.2667],["b",6,0.4105],["w2",6,0.5544],["c",6,0.8421]],"g1":7},{"g0":8,"cues":[["a",8,0.0491],["b",8,0.3263],["c",8,0.7965]],"g1":8},{"g0":9,"cues":[["w1",9,0.1524],["a",10,0],["b",10,0.4474]],"g1":10},{"g0":11,"cues":[["w1",11,0.3553],["a",12,0],["b",12,0.76]],"g1":12},{"g0":13,"cues":[["a",13,0.125],["b",13,0.351],["c",13,0.6875]],"g1":13}],"glyphs":["M118 -162Q120 -162 124 -164T135 -167T147 -168Q160 -168 171 -155T187 -126Q197 -99 221 27T267 267T289 382V385H242Q195 385 192 387Q188 390 188 397L195 425Q197 430 203 430T250 431Q298 431 298 432Q298 434 307 482T319 540Q356 705 465 705Q502 703 526 683T550 630Q550 594 529 578T487 561Q443 561 443 603Q443 622 454 636T478 657L487 662Q471 668 457 668Q445 668 434 658T419 630Q412 601 403 552T387 469T380 433Q380 431 435 431Q480 431 487 430T498 424Q499 420 496 407T491 391Q489 386 482 386T428 385H372L349 263Q301 15 282 -47Q255 -132 212 -173Q175 -205 139 -205Q107 -205 81 -186T55 -132Q55 -95 76 -78T118 -61Q162 -61 162 -103Q162 -122 151 -136T127 -157L118 -162Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M308 24Q367 24 416 76T466 197Q466 260 414 284Q308 311 278 321T236 341Q176 383 176 462Q176 523 208 573T273 648Q302 673 343 688T407 704H418H425Q521 704 564 640Q565 640 577 653T603 682T623 704Q624 704 627 704T632 705Q645 705 645 698T617 577T585 459T569 456Q549 456 549 465Q549 471 550 475Q550 478 551 494T553 520Q553 554 544 579T526 616T501 641Q465 662 419 662Q362 662 313 616T263 510Q263 480 278 458T319 427Q323 425 389 408T456 390Q490 379 522 342T554 242Q554 216 546 186Q541 164 528 137T492 78T426 18T332 -20Q320 -22 298 -22Q199 -22 144 33L134 44L106 13Q83 -14 78 -18T65 -22Q52 -22 52 -14Q52 -11 110 221Q112 227 130 227H143Q149 221 149 216Q149 214 148 207T144 186T142 153Q144 114 160 87T203 47T255 29T308 24Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M312 622Q310 623 307 625T303 629T297 631T286 634T270 635T246 636T211 637H184V683H196Q220 680 361 680T526 683H538V637H511Q468 637 447 635T422 631T411 622V533L425 531Q525 519 595 466T665 342Q665 301 642 267T583 209T506 172T425 152L411 150V61Q417 55 421 53T447 48T511 46H538V0H526Q502 3 361 3T196 0H184V46H211Q231 46 245 46T270 47T286 48T297 51T303 54T307 57T312 61V150H310Q309 151 289 153T232 166T160 195Q149 201 136 210T103 238T69 284T56 342Q56 414 128 467T294 530Q309 532 310 533H312V622ZM170 342Q170 207 307 188H312V495H309Q301 495 282 491T231 469T186 423Q170 389 170 342ZM415 188Q487 199 519 236T551 342Q551 384 539 414T507 459T470 481T434 491T415 495H410V188H415Z","M180 96T180 250T205 541T266 770T353 944T444 1069T527 1150H555Q561 1144 561 1141Q561 1137 545 1120T504 1072T447 995T386 878T330 721T288 513T272 251Q272 133 280 56Q293 -87 326 -209T399 -405T475 -531T536 -609T561 -640Q561 -643 555 -649H527Q483 -612 443 -568T353 -443T266 -270T205 -41Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z","M52 289Q59 331 106 386T222 442Q257 442 286 424T329 379Q371 442 430 442Q467 442 494 420T522 361Q522 332 508 314T481 292T458 288Q439 288 427 299T415 328Q415 374 465 391Q454 404 425 404Q412 404 406 402Q368 386 350 336Q290 115 290 78Q290 50 306 38T341 26Q378 26 414 59T463 140Q466 150 469 151T485 153H489Q504 153 504 145Q504 144 502 134Q486 77 440 33T333 -11Q263 -11 227 52Q186 -10 133 -10H127Q78 -10 57 16T35 71Q35 103 54 123T99 143Q142 143 142 101Q142 81 130 66T107 46T94 41L91 40Q91 39 97 36T113 29T132 26Q168 26 194 71Q203 87 217 139T245 247T261 313Q266 340 266 352Q266 380 251 392T217 404Q177 404 142 372T93 290Q91 281 88 280T72 278H58Q52 284 52 289Z","M84 250Q84 372 166 450T360 539Q361 539 377 539T419 540T469 540H568Q583 532 583 520Q583 511 570 501L466 500Q355 499 329 494Q280 482 242 458T183 409T147 354T129 306T124 272V270H568Q583 262 583 250T568 230H124V228Q124 207 134 177T167 112T231 48T328 7Q355 1 466 0H570Q583 -10 583 -20Q583 -32 568 -40H471Q464 -40 446 -40T417 -41Q262 -41 172 45Q84 127 84 250Z","M409 688Q413 694 421 694H429H442Q448 688 448 686Q448 679 418 563Q411 535 404 504T392 458L388 442Q388 441 397 441T429 435T477 418Q521 397 550 357T579 260T548 151T471 65T374 11T279 -10H275L251 -105Q245 -128 238 -160Q230 -192 227 -198T215 -205H209Q189 -205 189 -198Q189 -193 211 -103L234 -11Q234 -10 226 -10Q221 -10 206 -8T161 6T107 36T62 89T43 171Q43 231 76 284T157 370T254 422T342 441Q347 441 348 445L378 567Q409 686 409 688ZM122 150Q122 116 134 91T167 53T203 35T237 27H244L337 404Q333 404 326 403T297 395T255 379T211 350T170 304Q152 276 137 237Q122 191 122 150ZM500 282Q500 320 484 347T444 385T405 400T381 404H378L332 217L284 29Q284 27 285 27Q293 27 317 33T357 47Q400 66 431 100T475 170T494 234T500 282Z","M35 1138Q35 1150 51 1150H56H69Q113 1113 153 1069T243 944T330 771T391 541T416 250T391 -40T330 -270T243 -443T152 -568T69 -649H56Q43 -649 39 -647T35 -637Q65 -607 110 -548Q283 -316 316 56Q324 133 324 251Q324 368 316 445Q278 877 48 1123Q36 1137 35 1138Z","M137 683Q138 683 209 688T282 694Q294 694 294 685Q294 674 258 534Q220 386 220 383Q220 381 227 388Q288 442 357 442Q411 442 444 415T478 336Q478 285 440 178T402 50Q403 36 407 31T422 26Q450 26 474 56T513 138Q516 149 519 151T535 153Q555 153 555 145Q555 144 551 130Q535 71 500 33Q466 -10 419 -10H414Q367 -10 346 17T325 74Q325 90 361 192T398 345Q398 404 354 404H349Q266 404 205 306L198 293L164 158Q132 28 127 16Q114 -11 83 -11Q69 -11 59 -2T48 16Q48 30 121 320L195 616Q195 629 188 632T149 637H128Q122 643 122 645T124 664Q129 683 137 683Z","M117 59Q117 26 142 26Q179 26 205 131Q211 151 215 152Q217 153 225 153H229Q238 153 241 153T246 151T248 144Q247 138 245 128T234 90T214 43T183 6T137 -11Q101 -11 70 11T38 85Q38 97 39 102L104 360Q167 615 167 623Q167 626 166 628T162 632T157 634T149 635T141 636T132 637T122 637Q112 637 109 637T101 638T95 641T94 647Q94 649 96 661Q101 680 107 682T179 688Q194 689 213 690T243 693T254 694Q266 694 266 686Q266 675 193 386T118 83Q118 81 118 75T117 65V59Z","M56 237T56 250T70 270H369V420L370 570Q380 583 389 583Q402 583 409 568V270H707Q722 262 722 250T707 230H409V-68Q401 -82 391 -82H389H387Q375 -82 369 -68V230H70Q56 237 56 250Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z","M132 622Q125 629 121 631T105 634T62 637H29V683H135Q221 683 232 682T249 675Q250 674 354 398L458 124L562 398Q666 674 668 675Q671 681 683 682T781 683H887V637H854Q814 636 803 634T785 622V61Q791 51 802 49T854 46H887V0H876Q855 3 736 3Q605 3 596 0H585V46H618Q660 47 669 49T688 61V347Q688 424 688 461T688 546T688 613L687 632Q454 14 450 7Q446 1 430 1T410 7Q409 9 292 316L176 624V606Q175 588 175 543T175 463T175 356L176 86Q187 50 261 46H278V0H269Q254 3 154 3Q52 3 37 0H29V46H46Q78 48 98 56T122 69T132 86V622Z","M128 622Q121 629 117 631T101 634T58 637H25V683H36Q48 680 182 680Q324 680 348 683H360V637H333Q273 637 258 635T233 622L232 342V129Q232 57 237 52Q243 47 313 47Q384 47 410 53Q470 70 498 110T536 221Q536 226 537 238T540 261T542 272T562 273H582V268Q580 265 568 137T554 5V0H25V46H58Q100 47 109 49T128 61V622Z","M130 622Q123 629 119 631T103 634T60 637H27V683H214Q237 683 276 683T331 684Q419 684 471 671T567 616Q624 563 624 489Q624 421 573 372T451 307Q429 302 328 301H234V181Q234 62 237 58Q245 47 304 46H337V0H326Q305 3 182 3Q47 3 38 0H27V46H60Q102 47 111 49T130 61V622ZM507 488Q507 514 506 528T500 564T483 597T450 620T397 635Q385 637 307 637H286Q237 637 234 628Q231 624 231 483V342H302H339Q390 342 423 349T481 382Q507 411 507 488Z","M227 -11Q149 -11 95 41T40 174Q40 262 87 322Q121 367 173 396T287 430Q289 431 329 431H367Q382 426 382 411Q382 385 341 385H325H312Q191 385 154 277L150 265H327Q340 256 340 246Q340 228 320 219H138V217Q128 187 128 143Q128 77 160 52T231 26Q258 26 284 36T326 57T343 68Q350 68 354 58T358 39Q358 36 357 35Q354 31 337 21T289 0T227 -11Z","M21 287Q21 295 30 318T55 370T99 420T158 442Q204 442 227 417T250 358Q250 340 216 246T182 105Q182 62 196 45T238 27T291 44T328 78L339 95Q341 99 377 247Q407 367 413 387T427 416Q444 431 463 431Q480 431 488 421T496 402L420 84Q419 79 419 68Q419 43 426 35T447 26Q469 29 482 57T512 145Q514 153 532 153Q551 153 551 144Q550 139 549 130T540 98T523 55T498 17T462 -8Q454 -10 438 -10Q372 -10 347 46Q345 45 336 36T318 21T296 6T267 -6T233 -11Q189 -11 155 7Q103 38 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z","M234 637Q231 637 226 637Q201 637 196 638T191 649Q191 676 202 682Q204 683 299 683Q376 683 387 683T401 677Q612 181 616 168L670 381Q723 592 723 606Q723 633 659 637Q635 637 635 648Q635 650 637 660Q641 676 643 679T653 683Q656 683 684 682T767 680Q817 680 843 681T873 682Q888 682 888 672Q888 650 880 642Q878 637 858 637Q787 633 769 597L620 7Q618 0 599 0Q585 0 582 2Q579 5 453 305L326 604L261 344Q196 88 196 79Q201 46 268 46H278Q284 41 284 38T282 19Q278 6 272 0H259Q228 2 151 2Q123 2 100 2T63 2T46 1Q31 1 31 10Q31 14 34 26T39 40Q41 46 62 46Q130 49 150 85Q154 91 221 362L289 634Q287 635 234 637Z"],"math":{"f":{"w":9.78,"h":1.149,"d":1.244,"p":[[0,1,1,0,0,1,0,0,550],[1,1,1,550,0,1,0,0,333],[2,1,1,939,0,1,0,0,645],[3,1,1,1584,0,1,0,0,294],[4,1,1,2529,0,2,0,0,722],[5,1,1,3863,0,3,0,0,665],[6,1,1,4585,0,0,0,0,561],[7,1,1,5348,0,4,0,0,1388],[8,0.707,0.707,5404,-1115,4,0,0,522],[9,0.707,0.707,5809,-1115,4,0,0,583],[2,0.707,0.707,6280,-1115,4,0,0,645],[10,1,1,7237,0,5,0,0,579],[1,1,1,7833,0,5,0,0,333],[8,1,1,8222,0,5,0,0,522],[3,1,1,8794,0,5,0,0,294],[11,1,1,9183,0,0,0,0,416]],"b":{"0":[4765,-649,9599,1150],"1":[55,-250,1878,750],"2":[2585,133,3251,367],"3":[3919,0,4528,683],"4":[5403,-1144,6736,950],"5":[7280,-250,9088,750],"all":[55,-1144,9599,1150]}},"g":{"w":17.051,"h":1.149,"d":1.424,"p":[[12,1,1,0,0,1,0,0,555],[1,0.707,0.707,609,530,1,0,0,333],[13,0.707,0.707,884,530,1,0,0,266],[14,0.707,0.707,1095,530,1,0,0,722],[15,0.707,0.707,1645,530,1,0,0,427],[3,0.707,0.707,1998,530,1,0,0,294],[16,0.707,0.707,609,-140,1,0,0,467],[4,1,1,2601,0,2,0,0,722],[17,1,1,3657,0,3,0,0,887],[18,1,1,4574,0,3,0,0,582],[19,1,1,5199,0,3,0,0,624],[6,1,1,5880,0,0,0,0,561],[1,1,1,6477,0,4,0,0,333],[15,1,1,6866,0,4,0,0,427],[14,1,1,7588,0,4,0,0,722],[20,1,1,8589,0,4,0,0,382],[3,1,1,8995,0,4,0,0,294],[12,1,1,9551,0,5,0,0,555],[1,0.707,0.707,10160,530,5,0,0,333],[13,0.707,0.707,10435,530,5,0,0,266],[3,0.707,0.707,10645,530,5,0,0,294],[16,0.707,0.707,10160,-140,5,0,0,467],[14,1,1,11471,0,2,0,0,722],[7,1,1,12947,0,6,0,0,1388],[21,0.707,0.707,12471,-1147,6,0,0,551],[9,0.707,0.707,12875,-1147,6,0,0,583],[22,0.707,0.707,13347,-1147,6,0,0,888],[1,0.707,0.707,13975,-1147,6,0,0,333],[16,0.707,0.707,14250,-1147,6,0,0,467],[3,0.707,0.707,14593,-1147,6,0,0,294],[12,1,1,15035,0,7,0,0,555],[1,0.707,0.707,15644,530,7,0,0,333],[13,0.707,0.707,15919,530,7,0,0,266],[3,0.707,0.707,16129,530,7,0,0,294],[21,0.707,0.707,15644,-139,7,0,0,551],[11,1,1,16454,0,0,0,0,416]],"b":{"0":[6060,-649,16870,1150],"1":[48,-147,2206,1061],"2":[2657,-82,12193,583],"3":[3686,0,5823,684],"4":[6571,-250,9289,750],"5":[9599,-147,10853,1061],"6":[12486,-1324,14800,950],"7":[15083,-147,16337,1061],"all":[48,-1324,16870,1150]}},"$0":{"w":0.645,"h":0.705,"d":0.022,"p":[[2,1,1,0,0,0,0,0,645]],"b":{"0":[52,-22,645,705],"all":[52,-22,645,705]}},"$1":{"w":0.596,"h":0.694,"d":0.205,"p":[[10,1,1,0,0,0,0,0,579]],"b":{"0":[43,-205,579,694],"all":[43,-205,579,694]}},"$2":{"w":0.722,"h":0.683,"d":0,"p":[[5,1,1,0,0,0,0,0,665]],"b":{"0":[56,0,665,683],"all":[56,0,665,683]}},"$3":{"w":2.223,"h":0.683,"d":0,"p":[[17,1,1,0,0,0,0,0,887],[18,1,1,917,0,0,0,0,582],[19,1,1,1542,0,0,0,0,624]],"b":{"0":[29,0,2166,684],"all":[29,0,2166,684]}},"$4":{"w":0.406,"h":0.431,"d":0.011,"p":[[20,1,1,0,0,0,0,0,382]],"b":{"0":[40,-11,382,431],"all":[40,-11,382,431]}},"$5":{"w":1.42,"h":1.061,"d":0.147,"p":[[12,1,1,0,0,0,0,0,555],[1,0.707,0.707,609,530,0,0,0,333],[13,0.707,0.707,884,530,0,0,0,266],[3,0.707,0.707,1095,530,0,0,0,294],[16,0.707,0.707,609,-140,0,0,0,467]],"b":{"0":[48,-147,1303,1061],"all":[48,-147,1303,1061]}}},"symbols":[{"m":"$0","say":"S","mean":"a bag of messages, where repeats count","col":"#D42A68"},{"m":"$1","say":"small phi","mean":"a small network used on each message, before adding","col":"#2456F5"},{"m":"$2","say":"big phi","mean":"another small network, used after adding","col":"#7A45E6"},{"m":"$3","say":"M L P","mean":"a small ordinary network with a few layers","col":"#7A45E6"},{"m":"$4","say":"epsilon","mean":"a small number, often learned, that marks the node itself","col":"#AD6500"},{"m":"$5","say":"h of v, at layer l","mean":"the numbers that node v holds after layer l","col":"#E0480E"}],"words":[{"word":"sum pooling","mean":"add up the messages: keeps every count"},{"word":"multi-layer perceptron (MLP)","mean":"a few layers with bends in between"},{"word":"universal approximation theorem","mean":"a network with enough units can copy any smooth function closely"},{"word":"GIN","mean":"graph isomorphism network: sum the neighbors, add yourself, then an MLP"},{"word":"ε (epsilon)","mean":"a small learned number that marks the node's own message"},{"word":"WL color refinement","mean":"the coloring test of Weisfeiler and Lehman"},{"word":"WL test","mean":"color both graphs and compare: different colors mean different graphs"}]};
LESSON(
  (() => {
    return {
      id: "9.2",
      tex: {
        f: "\\t1{f(S)}\\;\\t2{=}\\;\\t3{\\Phi}\\Big(\\mathop{\\t4{\\sum}}\\limits_{\\t4{x\\in S}}\\;\\t5{\\phi(x)}\\Big)",
        g: "\\t1{h_v^{(l+1)}}\\t2{=}\\t3{\\mathrm{MLP}}\\Big(\\t4{(1+\\epsilon)}\\,\\t5{h_v^{(l)}}\\;\\t2{+}\\mathop{\\t6{\\sum}}\\limits_{\\t6{u\\in N(v)}}\\t7{h_u^{(l)}}\\Big)",
      },
      symbols: [
        { tex: "S", col: "#D42A68", say: "S", mean: "a bag of messages, where repeats count" },
        { tex: "\\phi", col: "#2456F5", say: "small phi", mean: "a small network used on each message, before adding" },
        { tex: "\\Phi", col: "#7A45E6", say: "big phi", mean: "another small network, used after adding" },
        { tex: "\\mathrm{MLP}", col: "#7A45E6", say: "M L P", mean: "a small ordinary network with a few layers" },
        {
          tex: "\\epsilon",
          col: "#AD6500",
          say: "epsilon",
          mean: "a small number, often learned, that marks the node itself",
        },
        {
          tex: "h_v^{(l)}",
          col: "#E0480E",
          say: "h of v, at layer l",
          mean: "the numbers that node v holds after layer l",
        },
      ],
      scenes: [
        {
          name: "Build the strongest one",
          bg: "blue",
          open: { n: "9.2", t: "The strongest|*GNN*", sub: "How to never lose information", size: 130 },
          dot: [985, 720, 0.8],
          say: [
            "The average forgets how many there were. The maximum forgets even more. [a]So which way of combining never forgets? [b]The plain sum. Today we build the strongest graph neural network from it.",
          ],
          draw(S) {
            const { P } = S;
            ["maximum", "average", "sum"].forEach((t, i) => {
              const h = [170, 290, 420][i],
                q = i < 2 ? S.q(1, 0.6, 0.6 + i * 0.3) : S.q("b", 0.6, 0.2);
              if (q <= 0) return;
              const x = 1110 + i * 160;
              S.rr(x - 65, 700 - h * S.out(q), 130, h * S.out(q), 18);
              S.fill([P.pink, P.lilac, P.yellow][i], P.ink, 6);
              S.lab(t, x, 742, { size: 34, col: P.cream, q });
            });
          },
        },
        {
          name: "The sum remembers",
          bg: "yellow",
          t: "The *sum* remembers",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "sum pooling", "add up the messages: keeps every count"]],
          say: [
            "Here are the two bags that fooled us before. [a]One yellow and one blue: [w1]the sum is one, one. [b]Two yellow and two blue: the sum is two, two. Now they are different!",
            "[c]It works because every color has its own place. The sum simply counts how many there are of each. From the counts, you can rebuild the whole bag.",
            "[d]So here is the ranking. The sum sees the most, then the average, and then the maximum.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["YB", "a", 330, ["1", "1"]],
              ["YYBB", "b", 600, ["2", "2"]],
            ].forEach(([l, c, y, n], i) => {
              const B = S.sBox(330, y, 240, 190, 6);
              S.at(
                330,
                y,
                () => {
                  S.rr(-120, -95, 240, 190, 34);
                  S.fill("#F6F2FF", P.ink, 6);
                },
                { k: S.back(S.q(1, 0.5, 0.4 + i * 0.3)) },
              );
              l.split("").forEach((k, j) => {
                const m = l.length;
                S.circ(
                  330 + (j % 2 ? 42 : -42),
                  y + (m > 2 ? (j < 2 ? -42 : 42) : 0),
                  36 * S.back(S.q(1, 0.4, 0.8 + i * 0.3 + j * 0.1)),
                  k === "Y" ? P.yellow : P.blue,
                  P.ink,
                  6,
                );
              });
              S.mach("sum", 690, y, 230, 130, { q: S.q(1, 0.5, 1.2 + i * 0.2) });
              const M = S.sBox(690, y, 230, 130, 6);
              S.arrow(B, M, S.q(c, 0.5, 0.3));
              S.arrow(M, S.sBox(1000, y, 200, 90, 6), S.q(c, 0.5, 1.8));
              S.cell(n[0], 950, y, 96, 96, { size: 50, hot: 1, hcol: P.yellow, q: S.q(c, 0.4, 2.2) });
              S.cell(n[1], 1050, y, 96, 96, { size: 50, hot: 1, hcol: P.blue, col: P.white, q: S.q(c, 0.4, 2.4) });
            });
            S.pill("sum > average > maximum", 760, 752, { size: 44, fill: P.ink, q: S.q("d", 0.5, 1) });
            S.pill("different!", 1300, 465, { size: 50, fill: P.blue, q: S.q("b", 0.5, 4) });
          },
        },
        {
          name: "The general recipe",
          bg: "blue",
          t: "It works for *anything*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "multi-layer perceptron (MLP)", "a few layers with bends in between"],
            [
              "w2",
              "universal approximation theorem",
              "a network with enough units can copy any smooth function closely",
            ],
          ],
          say: [
            "Real messages are not neat colors. But there is a theorem. Any function of a bag that loses nothing can be written like this. [a]First change each message with a function, small phi. Think of it as giving each kind of message its own place. [b]Then add them up. [c]Then change the result once more, with big Phi.",
            "[d]We do not know the best small phi and big Phi. [w1]So we let two small neural networks learn them. A network with enough units can come as close as we like. [w2]That is called the universal approximation theorem. In practice, one hundred to five hundred units are usually enough.",
          ],
          draw(S) {
            const { P } = S;
            S.read("f", {
              x: 750,
              y: 440,
              z: 170,
              ly: 660,
              cols: { 1: P.mo, 3: P.ml, 4: P.mp, 5: P.mb },
              st: [
                ["a", [5], "give each kind its place", P.blue],
                ["b", [4], "add them up", P.mp],
                ["c", [3], "change it once more", P.ml],
                ["d", [3, 5], "learned by small networks", P.ink],
              ],
            });
          },
        },
        {
          name: "GIN",
          bg: "lilac",
          t: "The network is called *GIN*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "GIN", "graph isomorphism network: sum the neighbors, add yourself, then an MLP"],
            ["w2", "ε (epsilon)", "a small learned number that marks the node's own message"],
          ],
          say: [
            "Put it into a layer, and you get the graph isomorphism network, [w1]called GIN. [a]Add up the numbers of all the neighbors. [b]Add your own numbers, a little stronger, [w2]by one plus epsilon. That way, the network can tell yourself from your neighbors. [c]Then a small network, an M L P, mixes it all.",
            "That is the whole recipe. It is as simple as GCN, with a sum in place of the average.",
          ],
          draw(S) {
            const { P } = S;
            S.read("g", {
              x: 790,
              y: 440,
              z: 112,
              a: 125,
              b: 1475,
              ly: 645,
              cols: { 1: P.mo, 3: P.ml, 4: P.my, 5: P.mo, 6: P.mb, 7: P.mb },
              st: [
                ["a", [6, 7], "add the neighbors", P.blue],
                ["b", [4, 5], "myself, a little stronger", P.orange],
                ["c", [3], "a small network", P.ml],
              ],
            });
          },
        },
        {
          name: "One step by hand",
          bg: "pink",
          t: "One step, *by hand*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "With numbers. [a]The three neighbors hold one zero, zero one, and one one. The sum is two, two. [b]Our node holds two and zero. Take epsilon as one half. Then one point five times two is three, and one point five times zero is zero. [c]Together: five, and two. This goes into the small network.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["1", "0"],
              ["0", "1"],
              ["1", "1"],
            ].forEach((v, i) => {
              const y = 330 + i * 140;
              S.circ(190, y, 42 * S.back(S.q(1, 0.4, 0.4 + i * 0.12)), P.sky, P.ink, 6);
              S.vec([0.2, 0.2], 320, y, {
                dir: "h",
                w: 74,
                h: 74,
                num: v,
                size: 38,
                col: P.sky,
                q: S.q("a", 0.4, 0.8 + i * 0.8),
              });
            });
            S.link({ x: 320, y: 470, w: 160, h: 360, rad: 20 }, S.sBox(600, 470, 164, 82, 6), {
              arrow: 1,
              w: 8,
              q: S.q("a", 0.5, 3.6),
            });
            S.vec([0.4, 0.4], 600, 470, {
              dir: "h",
              w: 80,
              h: 80,
              num: ["2", "2"],
              size: 42,
              col: P.blue,
              q: S.q("a", 0.5, 4.2),
            });
            S.lab("sum", 600, 555, { size: 34, col: P.mg, q: S.q("a", 0.4, 4.4) });
            S.lab("+", 735, 470, { size: 70, q: S.q("b", 0.4, 0.4) });
            S.vec([0.4, 0.4], 870, 470, {
              dir: "h",
              w: 80,
              h: 80,
              num: ["3", "0"],
              size: 42,
              col: P.orange,
              q: S.q("b", 0.5, 5),
            });
            S.flip(
              [
                ["b", "(2, 0)"],
                [["b", 4], "1.5 × (2, 0)"],
              ],
              (t) => S.lab(t, 870, 555, { size: 34, col: P.mg, q: S.q("b", 0.4, 0.8) }),
            );
            S.lab("=", 1005, 470, { size: 70, q: S.q("c", 0.4) });
            S.vec([0.6, 0.4], 1140, 470, {
              dir: "h",
              w: 80,
              h: 80,
              num: ["5", "2"],
              size: 42,
              col: P.yellow,
              q: S.q("c", 0.5, 0.3),
            });
            S.arrow(S.sBox(1140, 470, 164, 82, 6), { x: 1360, y: 470, w: 150, h: 110, rad: 26 }, S.q("c", 0.5, 1.8));
            S.mach("MLP", 1360, 470, 150, 110, { gear: 0, q: S.q("c", 0.5, 2), size: 44 });
          },
        },
        {
          name: "An old friend",
          bg: "paper",
          t: [[1, "We have *seen this before*"]],
          card: [860, 225, 640, 570],
          dot: [760, 740, 0.62],
          chips: [["w1", "WL color refinement", "the coloring test of Weisfeiler and Lehman"]],
          say: [
            "Does this look familiar? [w1]In lesson two point three, we colored graphs. A node takes its own color, and the bag of colors around it, and turns them into a new color.",
            "[a]GIN does the same, but it learns the coloring. The colors become lists of numbers, so similar neighborhoods can get similar embeddings. [b]And GIN is exactly as strong as that coloring. If the coloring can tell two graphs apart, GIN can too. If not, then no network that passes messages like this can do it.",
          ],
          draw(S) {
            const { P } = S,
              W = [P.yellow, P.orange, P.lilac, P.sky, P.pink],
              n = Math.min(2, Math.floor(Math.max(0, S.e(1, 2)) / 2.6)),
              f = S.cl((Math.max(0, S.e(1, 2)) / 2.6 - n) * 4),
              C = [
                { a: 0, b: 0, c: 0, d: 0, e: 0 },
                { a: 1, b: 1, c: 2, d: 1, e: 3 },
                { a: 1, b: 1, c: 2, d: 4, e: 3 },
              ];
            const cc = (k) => S.mix(W[C[Math.max(0, n - 1)][k]], W[C[n][k]], n ? f : 1);
            S.net(
              { a: [250, 340, ""], b: [250, 620, ""], c: [450, 480, ""], d: [640, 360, ""], e: [740, 560, ""] },
              "a-b a-c b-c c-d d-e",
              { r: 62, col: cc },
            );
            [
              ["colors", "learned numbers"],
              ["a fixed table", "a small network"],
              ["the same power", "the same power"],
            ].forEach((r, i) => {
              const y = 350 + i * 130;
              S.pill(r[0], 1020, y, { size: 30, fill: P.sky, q: S.q("a", 0.4, 0.4 + i * 1.2 + (i > 1 ? 4 : 0)) });
              S.pill(r[1], 1325, y, { size: 32, q: S.q("a", 0.4, 0.8 + i * 1.2 + (i > 1 ? 4 : 0)) });
            });
            S.lab("coloring", 1010, 270, { size: 36, q: S.q("a", 0.4) });
            S.lab("GIN", 1325, 270, { size: 36, q: S.q("a", 0.4, 0.2) });
          },
        },
        {
          name: "Is it enough?",
          bg: "blue",
          t: "Is that *enough?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "WL test", "color both graphs and compare: different colors mean different graphs"]],
          say: [
            "For most real graphs, yes. [w1]The coloring test tells nearly all of them apart.",
            "[a]But some simple shapes fool it. A ring of six, and two rings of three: every node has two neighbors, and all the trees look the same. So the network cannot count circles. [b]In lecture sixteen, we make the network even stronger.",
          ],
          draw(S) {
            const { P } = S,
              ring = (x, y, r, n, id, q) => {
                const N = {},
                  E = [];
                for (let i = 0; i < n; i++) {
                  const a = -S.PI / 2 + (i * S.PI * 2) / n;
                  N["p" + i] = [x + Math.cos(a) * r, y + Math.sin(a) * r, ""];
                  E.push("p" + i + "-p" + ((i + 1) % n));
                }
                S.net(N, E.join(" "), {
                  r: 40,
                  id,
                  col: P.yellow,
                  q: (k, i) => S.q("a", 0.4, q + i * 0.06),
                  eq: (e, i) => S.q("a", 0.4, q + 0.5 + i * 0.05),
                });
              };
            ring(370, 480, 185, 6, "h", 0.2);
            ring(790, 480, 125, 3, "t1", 1.8);
            ring(1110, 480, 125, 3, "t2", 2.2);
            S.pill("GIN gives the same answer", 740, 740, { size: 42, fill: P.mp, q: S.q("a", 0.5, 5) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "The sum keeps every count, so nothing is lost",
            "GIN: sum the neighbors, add yourself, then a small network",
            "No network that only passes messages this way is stronger",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]The sum keeps every count, so nothing is lost. [b]GIN sums the neighbors, adds yourself, and then uses a small network. [c]And no network that only passes messages in this way is stronger.",
          ],
        },
      ],
    };
  })(),
);
