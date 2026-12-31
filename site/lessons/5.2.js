(window.BUILD=window.BUILD||{})["5.2"]={"say":["Some nodes have a label, and some do not. Today we meet two simple methods that ask the neighbors. The first one only averages. The second one also uses the facts about each node.","Method one is called relational classification. The number in a node is the chance that its label is one. Known nodes keep their label: zero, or one. Unknown nodes start in the middle, at zero point five.","Now visit the unknown nodes one by one, in any order. Take node three. Its neighbors have zero, zero, and zero point five. The average is zero point one seven.","Next, node four. Its neighbors have zero point one seven, zero point five, and one. The average is zero point five six. Then node five: zero point eight five.","Repeat, round after round. The numbers settle at zero point two four, zero point seven one, and zero point nine. Below one half means label zero. Above one half means label one.","In symbols: the chance that node *v* has label one is the sum of the same chances, over all its neighbors, divided by how many neighbors there are. If the edges have weights, strong ties count more.","Two weak points. It may never settle. And it ignores everything we know about the nodes themselves.","And if the edges have weights? The formula changes only a little. Multiply the chance of each neighbor by the weight of the edge, *A* sub *vu*. Then divide by the sum of the weights, instead of the number of neighbors.","Say one neighbor has a chance of one, and a strong tie, with weight three. Another one has zero, with weight one. A plain average gives one half. The weighted one gives three divided by four: zero point seven five. The strong tie wins.","Method two is called iterative classification. It trains two classifiers. A classifier is a model that picks a label.","The first one, phi one, sees only the facts about the node. For a web page, that is its words.","The second one, phi two, sees the facts, and also a summary of the labels around the node, called *z*.","The summary can be very simple. For example, count the labels: two neighbors with label zero, one with label one. Or take the most common label. Or say how many different labels there are.","First, both classifiers are trained on pages with known labels. Then they run on the new pages, like this. First, phi one guesses every page from its words. One page is wrong. Its words sound like sport, but it is about news.","Now each page counts the labels around it. Phi two looks again, at the words and the neighbors together. All the neighbors say news. So the page changes its mind.","Its neighbors now see a new label, so we go around again. Stop when nothing changes, or after a fixed number of rounds.","Three things to remember. Relational classification: every unknown node takes the average of its neighbors, again and again. Iterative classification: one classifier for the facts, and a second one that also sees the neighbors. Neither one is guaranteed to settle, so we set a limit on the number of rounds."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.5531],["b",0,0.7151]],"g1":0},{"g0":1,"cues":[["w1",1,0],["a",1,0.5196],["b",1,0.7353],["c",2,0],["d",3,0],["e",3,0.7595],["f",4,0],["g",4,0.6384]],"g1":4},{"g0":5,"cues":[["a",5,0.0612],["b",5,0.25],["c",5,0.5357],["d",5,0.7449],["e",6,0],["w1",6,0.1717]],"g1":6},{"g0":7,"cues":[["a",7,0.307],["b",7,0.6558],["c",8,0],["d",8,0.4851]],"g1":8},{"g0":9,"cues":[["w1",9,0],["w2",9,0.6325],["a",10,0],["b",11,0],["c",12,0]],"g1":12},{"g0":13,"cues":[["a",13,0.4756],["b",14,0],["c",14,0.2654],["d",15,0]],"g1":15},{"g0":16,"cues":[["a",16,0.0847],["b",16,0.4072],["c",16,0.7427]],"g1":16}],"glyphs":["M287 628Q287 635 230 637Q206 637 199 638T192 648Q192 649 194 659Q200 679 203 681T397 683Q587 682 600 680Q664 669 707 631T751 530Q751 453 685 389Q616 321 507 303Q500 302 402 301H307L277 182Q247 66 247 59Q247 55 248 54T255 50T272 48T305 46H336Q342 37 342 35Q342 19 335 5Q330 0 319 0Q316 0 282 1T182 2Q120 2 87 2T51 1Q33 1 33 11Q33 13 36 25Q40 41 44 43T67 46Q94 46 127 49Q141 52 146 61Q149 65 218 339T287 628ZM645 554Q645 567 643 575T634 597T609 619T560 635Q553 636 480 637Q463 637 445 637T416 636T404 636Q391 635 386 627Q384 621 367 550T332 412T314 344Q314 342 395 342H407H430Q542 342 590 392Q617 419 631 471T645 554Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M66 637Q54 637 49 637T39 638T32 641T30 647T33 664T42 682Q44 683 56 683Q104 680 165 680Q288 680 306 683H316Q322 677 322 674T320 656Q316 643 310 637H298Q242 637 242 624Q242 619 292 477T343 333L346 336Q350 340 358 349T379 373T411 410T454 461Q546 568 561 587T577 618Q577 634 545 637Q528 637 528 647Q528 649 530 661Q533 676 535 679T549 683Q551 683 578 682T657 680Q684 680 713 681T746 682Q763 682 763 673Q763 669 760 657T755 643Q753 637 734 637Q662 632 617 587Q608 578 477 424L348 273L322 169Q295 62 295 57Q295 46 363 46Q379 46 384 45T390 35Q390 33 388 23Q384 6 382 4T366 1Q361 1 324 1T232 2Q170 2 138 2T102 1Q84 1 84 9Q84 14 87 24Q88 27 89 30T90 35T91 39T93 42T96 44T101 45T107 45T116 46T129 46Q168 47 180 50T198 63Q201 68 227 171L252 274L129 623Q128 624 127 625T125 627T122 629T118 631T113 633T105 634T96 635T83 636T66 637Z","M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M61 748Q64 750 489 750H913L954 640Q965 609 976 579T993 533T999 516H979L959 517Q936 579 886 621T777 682Q724 700 655 705T436 710H319Q183 710 183 709Q186 706 348 484T511 259Q517 250 513 244L490 216Q466 188 420 134T330 27L149 -187Q149 -188 362 -188Q388 -188 436 -188T506 -189Q679 -189 778 -162T936 -43Q946 -27 959 6H999L913 -249L489 -250Q65 -250 62 -248Q56 -246 56 -239Q56 -234 118 -161Q186 -81 245 -11L428 206Q428 207 242 462L57 717L56 728Q56 744 61 748Z","M21 287Q21 295 30 318T55 370T99 420T158 442Q204 442 227 417T250 358Q250 340 216 246T182 105Q182 62 196 45T238 27T291 44T328 78L339 95Q341 99 377 247Q407 367 413 387T427 416Q444 431 463 431Q480 431 488 421T496 402L420 84Q419 79 419 68Q419 43 426 35T447 26Q469 29 482 57T512 145Q514 153 532 153Q551 153 551 144Q550 139 549 130T540 98T523 55T498 17T462 -8Q454 -10 438 -10Q372 -10 347 46Q345 45 336 36T318 21T296 6T267 -6T233 -11Q189 -11 155 7Q103 38 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z","M84 250Q84 372 166 450T360 539Q361 539 377 539T419 540T469 540H568Q583 532 583 520Q583 511 570 501L466 500Q355 499 329 494Q280 482 242 458T183 409T147 354T129 306T124 272V270H568Q583 262 583 250T568 230H124V228Q124 207 134 177T167 112T231 48T328 7Q355 1 466 0H570Q583 -10 583 -20Q583 -32 568 -40H471Q464 -40 446 -40T417 -41Q262 -41 172 45Q84 127 84 250Z","M234 637Q231 637 226 637Q201 637 196 638T191 649Q191 676 202 682Q204 683 299 683Q376 683 387 683T401 677Q612 181 616 168L670 381Q723 592 723 606Q723 633 659 637Q635 637 635 648Q635 650 637 660Q641 676 643 679T653 683Q656 683 684 682T767 680Q817 680 843 681T873 682Q888 682 888 672Q888 650 880 642Q878 637 858 637Q787 633 769 597L620 7Q618 0 599 0Q585 0 582 2Q579 5 453 305L326 604L261 344Q196 88 196 79Q201 46 268 46H278Q284 41 284 38T282 19Q278 6 272 0H259Q228 2 151 2Q123 2 100 2T63 2T46 1Q31 1 31 10Q31 14 34 26T39 40Q41 46 62 46Q130 49 150 85Q154 91 221 362L289 634Q287 635 234 637Z","M208 74Q208 50 254 46Q272 46 272 35Q272 34 270 22Q267 8 264 4T251 0Q249 0 239 0T205 1T141 2Q70 2 50 0H42Q35 7 35 11Q37 38 48 46H62Q132 49 164 96Q170 102 345 401T523 704Q530 716 547 716H555H572Q578 707 578 706L606 383Q634 60 636 57Q641 46 701 46Q726 46 726 36Q726 34 723 22Q720 7 718 4T704 0Q701 0 690 0T651 1T578 2Q484 2 455 0H443Q437 6 437 9T439 27Q443 40 445 43L449 46H469Q523 49 533 63L521 213H283L249 155Q208 86 208 74ZM516 260Q516 271 504 416T490 562L463 519Q447 492 400 412L310 260L413 259Q516 259 516 260Z","M121 647Q121 657 125 670T137 683Q138 683 209 688T282 694Q294 694 294 686Q294 679 244 477Q194 279 194 272Q213 282 223 291Q247 309 292 354T362 415Q402 442 438 442Q468 442 485 423T503 369Q503 344 496 327T477 302T456 291T438 288Q418 288 406 299T394 328Q394 353 410 369T442 390L458 393Q446 405 434 405H430Q398 402 367 380T294 316T228 255Q230 254 243 252T267 246T293 238T320 224T342 206T359 180T365 147Q365 130 360 106T354 66Q354 26 381 26Q429 26 459 145Q461 153 479 153H483Q499 153 499 144Q499 139 496 130Q455 -11 378 -11Q333 -11 305 15T277 90Q277 108 280 121T283 145Q283 167 269 183T234 206T200 217T182 220H180Q168 178 159 139T145 81T136 44T129 20T122 7T111 -2Q98 -11 83 -11Q66 -11 57 -1T48 16Q48 26 85 176T158 471L195 616Q196 629 188 632T149 637H144Q134 637 131 637T124 640T121 647Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z","M409 688Q413 694 421 694H429H442Q448 688 448 686Q448 679 418 563Q411 535 404 504T392 458L388 442Q388 441 397 441T429 435T477 418Q521 397 550 357T579 260T548 151T471 65T374 11T279 -10H275L251 -105Q245 -128 238 -160Q230 -192 227 -198T215 -205H209Q189 -205 189 -198Q189 -193 211 -103L234 -11Q234 -10 226 -10Q221 -10 206 -8T161 6T107 36T62 89T43 171Q43 231 76 284T157 370T254 422T342 441Q347 441 348 445L378 567Q409 686 409 688ZM122 150Q122 116 134 91T167 53T203 35T237 27H244L337 404Q333 404 326 403T297 395T255 379T211 350T170 304Q152 276 137 237Q122 191 122 150ZM500 282Q500 320 484 347T444 385T405 400T381 404H378L332 217L284 29Q284 27 285 27Q293 27 317 33T357 47Q400 66 431 100T475 170T494 234T500 282Z","M52 289Q59 331 106 386T222 442Q257 442 286 424T329 379Q371 442 430 442Q467 442 494 420T522 361Q522 332 508 314T481 292T458 288Q439 288 427 299T415 328Q415 374 465 391Q454 404 425 404Q412 404 406 402Q368 386 350 336Q290 115 290 78Q290 50 306 38T341 26Q378 26 414 59T463 140Q466 150 469 151T485 153H489Q504 153 504 145Q504 144 502 134Q486 77 440 33T333 -11Q263 -11 227 52Q186 -10 133 -10H127Q78 -10 57 16T35 71Q35 103 54 123T99 143Q142 143 142 101Q142 81 130 66T107 46T94 41L91 40Q91 39 97 36T113 29T132 26Q168 26 194 71Q203 87 217 139T245 247T261 313Q266 340 266 352Q266 380 251 392T217 404Q177 404 142 372T93 290Q91 281 88 280T72 278H58Q52 284 52 289Z","M109 429Q82 429 66 447T50 491Q50 562 103 614T235 666Q326 666 387 610T449 465Q449 422 429 383T381 315T301 241Q265 210 201 149L142 93L218 92Q375 92 385 97Q392 99 409 186V189H449V186Q448 183 436 95T421 3V0H50V19V31Q50 38 56 46T86 81Q115 113 136 137Q145 147 170 174T204 211T233 244T261 278T284 308T305 340T320 369T333 401T340 431T343 464Q343 527 309 573T212 619Q179 619 154 602T119 569T109 550Q109 549 114 549Q132 549 151 535T170 489Q170 464 154 447T109 429Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z","M347 338Q337 338 294 349T231 360Q211 360 197 356T174 346T162 335T155 324L153 320Q150 317 138 317Q117 317 117 325Q117 330 120 339Q133 378 163 406T229 440Q241 442 246 442Q271 442 291 425T329 392T367 375Q389 375 411 408T434 441Q435 442 449 442H462Q468 436 468 434Q468 430 463 420T449 399T432 377T418 358L411 349Q368 298 275 214T160 106L148 94L163 93Q185 93 227 82T290 71Q328 71 360 90T402 140Q406 149 409 151T424 153Q443 153 443 143Q443 138 442 134Q425 72 376 31T278 -11Q252 -11 232 6T193 40T155 57Q111 57 76 -3Q70 -11 59 -11H54H41Q35 -5 35 -2Q35 13 93 84Q132 129 225 214T340 322Q352 338 347 338Z"],"math":{"w":{"w":13.845,"h":2.321,"d":1.821,"p":[[0,1,1,0,0,1,0,0,751],[1,1,1,751,0,1,0,0,333],[2,1,1,1140,0,1,0,0,763],[3,0.707,0.707,1754,-150,1,0,0,467],[4,1,1,2147,0,1,0,0,722],[5,1,1,2925,0,1,0,0,427],[6,1,1,3425,0,1,0,0,294],[4,1,1,4370,0,2,0,0,722],[7,1,1,6268,1572,3,0,0,999],[8,0.707,0.707,5924,672,3,0,0,551],[9,0.707,0.707,6328,672,3,0,0,583],[10,0.707,0.707,6799,672,3,0,0,888],[3,0.4998,0.4998,7391,565,3,0,0,467],[11,1,1,8002,1572,4,0,0,726],[3,0.707,0.707,8785,1422,4,0,0,467],[8,0.707,0.707,9128,1422,4,0,0,551],[0,1,1,9750,1572,5,0,0,751],[1,1,1,10501,1572,5,0,0,333],[2,1,1,10890,1572,5,0,0,763],[8,0.707,0.707,11504,1422,5,0,0,551],[4,1,1,11958,1572,5,0,0,722],[5,1,1,12736,1572,5,0,0,427],[6,1,1,13236,1572,5,0,0,294],[7,1,1,8373,-710,6,0,0,999],[8,0.707,0.707,8028,-1610,6,0,0,551],[9,0.707,0.707,8433,-1610,6,0,0,583],[10,0.707,0.707,8904,-1610,6,0,0,888],[3,0.4998,0.4998,9495,-1716,6,0,0,467],[11,1,1,9940,-710,6,0,0,726],[3,0.707,0.707,10723,-860,6,0,0,467],[8,0.707,0.707,11066,-860,6,0,0,551],[-1,1,1,5824,220,0,7901.6,60,7901.6]],"b":{"0":[5824,220,13725,280],"1":[33,-250,3719,750],"2":[4426,133,5092,367],"3":[5938,560,7624,2322],"4":[8037,1414,9518,2288],"5":[9783,1322,13530,2322],"6":[8043,-1722,11455,40],"all":[33,-1722,13725,2322]}},"r":{"w":13.378,"h":1.342,"d":1.312,"p":[[0,1,1,0,0,1,0,0,751],[1,1,1,751,0,1,0,0,333],[2,1,1,1140,0,1,0,0,763],[3,0.707,0.707,1754,-150,1,0,0,467],[4,1,1,2147,0,1,0,0,722],[5,1,1,2925,0,1,0,0,427],[6,1,1,3425,0,1,0,0,294],[4,1,1,4370,0,2,0,0,722],[5,1,1,6147,676,3,0,0,427],[12,1,1,5924,-686,3,0,0,503],[3,0.707,0.707,6478,-836,3,0,0,467],[-1,1,1,5824,220,3,1146.9,60,1146.9],[13,1,1,7575,0,4,0,0,1388],[8,0.707,0.707,7424,-1100,4,0,0,551],[9,0.707,0.707,7829,-1100,4,0,0,583],[10,0.707,0.707,8300,-1100,4,0,0,888],[3,0.4998,0.4998,8891,-1206,4,0,0,467],[0,1,1,9503,0,5,0,0,751],[1,1,1,10254,0,5,0,0,333],[2,1,1,10643,0,5,0,0,763],[8,0.707,0.707,11257,-150,5,0,0,551],[4,1,1,11711,0,5,0,0,722],[5,1,1,12489,0,5,0,0,427],[6,1,1,12989,0,5,0,0,294]],"b":{"1":[33,-250,3719,750],"2":[4426,133,5092,367],"3":[5824,-844,6970,1342],"4":[7439,-1212,9125,950],"5":[9536,-250,13283,750],"all":[33,-1212,13283,1342]}},"a":{"w":2.808,"h":0.75,"d":0.25,"p":[[14,1,1,0,0,1,0,0,579],[5,0.707,0.707,629,-150,1,0,0,427],[1,1,1,1033,0,0,0,0,333],[15,1,1,1422,0,3,0,0,522],[3,0.707,0.707,2027,-150,3,0,0,467],[6,1,1,2420,0,0,0,0,294]],"b":{"0":[1127,-250,2714,750],"1":[43,-205,931,694],"3":[1457,-158,2357,442],"all":[43,-250,2714,750]}},"b":{"w":4.311,"h":0.75,"d":0.25,"p":[[14,1,1,0,0,1,0,0,579],[16,0.707,0.707,629,-150,1,0,0,449],[1,1,1,1033,0,0,0,0,333],[15,1,1,1422,0,3,0,0,522],[3,0.707,0.707,2027,-150,3,0,0,467],[17,1,1,2420,0,0,0,0,210],[18,1,1,3031,0,4,0,0,468],[3,0.707,0.707,3529,-150,4,0,0,467],[6,1,1,3922,0,0,0,0,294]],"b":{"0":[1127,-250,4216,750],"1":[43,-205,946,694],"3":[1457,-158,2357,442],"4":[3066,-158,3859,442],"all":[43,-250,4216,750]}},"$0":{"w":4.37,"h":0.75,"d":0.25,"p":[[0,1,1,0,0,0,0,0,751],[1,1,1,751,0,0,0,0,333],[2,1,1,1140,0,0,0,0,763],[3,0.707,0.707,1754,-150,0,0,0,467],[4,1,1,2425,0,0,0,0,722],[5,1,1,3481,0,0,0,0,427],[6,1,1,3981,0,0,0,0,294]],"b":{"0":[33,-250,4275,750],"all":[33,-250,4275,750]}},"$1":{"w":0.947,"h":0.694,"d":0.158,"p":[[12,1,1,0,0,0,0,0,503],[3,0.707,0.707,554,-150,0,0,0,467]],"b":{"0":[48,-158,884,694],"all":[48,-158,884,694]}},"$2":{"w":0.998,"h":0.442,"d":0.158,"p":[[15,1,1,0,0,0,0,0,522],[3,0.707,0.707,605,-150,0,0,0,467]],"b":{"0":[35,-158,935,442],"all":[35,-158,935,442]}},"$3":{"w":0.891,"h":0.442,"d":0.158,"p":[[18,1,1,0,0,0,0,0,468],[3,0.707,0.707,498,-150,0,0,0,467]],"b":{"0":[35,-158,828,442],"all":[35,-158,828,442]}},"$4":{"w":2.51,"h":0.694,"d":0.205,"p":[[14,1,1,0,0,0,0,0,579],[5,0.707,0.707,629,-150,0,0,0,427],[17,1,1,1033,0,0,0,0,210],[14,1,1,1477,0,0,0,0,579],[16,0.707,0.707,2106,-150,0,0,0,449]],"b":{"0":[43,-205,2424,694],"all":[43,-205,2424,694]}},"$5":{"w":1.58,"h":0.716,"d":0.158,"p":[[11,1,1,0,0,0,0,0,726],[3,0.707,0.707,783,-150,0,0,0,467],[8,0.707,0.707,1126,-150,0,0,0,551]],"b":{"0":[35,-158,1515,716],"all":[35,-158,1515,716]}}},"symbols":[{"m":"$0","say":"P of Y v equals one","mean":"the chance that node v has label 1","col":"#E0480E"},{"m":"$1","say":"k sub v","mean":"how many neighbors v has","col":"#2456F5"},{"m":"$2","say":"x sub v","mean":"the features of node v: the facts we know about it","col":"#2456F5"},{"m":"$3","say":"z sub v","mean":"in this lesson: a summary of the labels around v","col":"#D42A68"},{"m":"$4","say":"phi one and phi two","mean":"two trained classifiers","col":"#7A45E6"},{"m":"$5","say":"A sub v u","mean":"the weight of the edge between v and u: how strong the tie is","col":"#7A45E6"}],"words":[{"word":"relational classification","mean":"each unknown node takes the average of its neighbors"},{"word":"convergence","mean":"the numbers stop changing. It is not guaranteed here"},{"word":"weighted average","mean":"an average where strong ties count more"},{"word":"iterative classification","mean":"guess from the facts, then guess again with the labels around the node"},{"word":"classifier φ","mean":"a model that picks a label"},{"word":"summary vector z","mean":"a short list that sums up the labels around a node"}]};
LESSON(
  (() => {
    const G = {
        1: [210, 330, "0"],
        2: [210, 660, "0"],
        3: [430, 495, ""],
        4: [670, 495, ""],
        5: [900, 620, ""],
        6: [880, 330, "1"],
        7: [1120, 480, "1"],
      },
      E = "1-3 2-3 3-4 4-5 4-6 5-6 5-7",
      O = "#FF6B35",
      B = "#3F6BFF",
      mixc = (S, v) => S.mix("#A5DAFF", "#FF6B35", v);
    return {
      id: "5.2",
      tex: {
        w: "\\t1{P(Y_v{=}1)}\\;\\t2{=}\\;\\frac{\\t3{\\mathop{\\sum}\\limits_{u\\in N_v}}\\,\\t4{A_{vu}}\\,\\t5{P(Y_u{=}1)}}{\\t6{\\mathop{\\sum}\\limits_{u\\in N_v}A_{vu}}}",

        r: "\\t1{P(Y_v{=}1)}\\;\\t2{=}\\;\\t3{\\frac{1}{k_v}}\\,\\mathop{\\t4{\\sum}}\\limits_{\\t4{u\\in N_v}}\\,\\t5{P(Y_u{=}1)}",
        a: "\\t1{\\phi_1}(\\t3{x_v})",
        b: "\\t1{\\phi_2}(\\t3{x_v},\\,\\t4{z_v})",
      },
      symbols: [
        { tex: "P(Y_v=1)", col: "#E0480E", say: "P of Y v equals one", mean: "the chance that node v has label 1" },
        { tex: "k_v", col: "#2456F5", say: "k sub v", mean: "how many neighbors v has" },
        { tex: "x_v", col: "#2456F5", say: "x sub v", mean: "the features of node v: the facts we know about it" },
        { tex: "z_v", col: "#D42A68", say: "z sub v", mean: "in this lesson: a summary of the labels around v" },
        { tex: "\\phi_1,\\phi_2", col: "#7A45E6", say: "phi one and phi two", mean: "two trained classifiers" },
        {
          tex: "A_{vu}",
          col: "#7A45E6",
          say: "A sub v u",
          mean: "the weight of the edge between v and u: how strong the tie is",
        },
      ],
      scenes: [
        {
          name: "Two simple methods",
          bg: "orange",
          open: { n: "5.2", t: "Ask the|*neighbors*", sub: "Two simple ways to guess a label", size: 126 },
          dot: [985, 720, 0.8],
          say: [
            "Some nodes have a label, and some do not. Today we meet two simple methods that ask the neighbors. [a]The first one only averages. [b]The second one also uses the facts about each node.",
          ],
          draw(S) {
            const { P } = S;
            const g = (y, q, f) => {
              const v = S.sC(1290, y, 66, 6);
              [
                [1120, y - 70],
                [1110, y + 60],
                [1465, y - 60],
                [1455, y + 70],
              ].forEach((p, i) => {
                S.link(S.sC(...p, 36, 5), v, { q, w: 7 });
                S.circ(...p, 36 * S.back(q), [P.yellow, P.yellow, P.blue, P.yellow][i], P.ink, 5);
              });
              S.circ(1290, y, 66 * S.back(q), P.cream, P.ink, 6);
              f && S.ico("doc", 1290, y, 34, { q });
            };
            g(300, S.q("a", 0.5, 0.2));
            g(570, S.q("b", 0.5, 0.2), 1);
          },
        },
        {
          name: "Method 1: average",
          bg: "paper",
          t: [
            [1, "Method 1: the *average*"],
            [4, "Round after *round*"],
          ],
          dot: [1420, 700, 0.75],
          chips: [["w1", "relational classification", "each unknown node takes the average of its neighbors"]],
          say: [
            "[w1]Method one is called relational classification. The number in a node is the chance that its label is one. [a]Known nodes keep their label: zero, or one. [b]Unknown nodes start in the middle, at zero point five.",
            "[c]Now visit the unknown nodes one by one, in any order. Take node three. Its neighbors have zero, zero, and zero point five. The average is zero point one seven.",
            "[d]Next, node four. Its neighbors have zero point one seven, zero point five, and one. The average is zero point five six. [e]Then node five: zero point eight five.",
            "[f]Repeat, round after round. The numbers settle at zero point two four, zero point seven one, and zero point nine. [g]Below one half means label zero. Above one half means label one.",
          ],
          draw(S) {
            const { P } = S,
              w = (a, b) => S.win(a, b),
              v3 = S.key(
                [
                  [1, 0.5],
                  [["c", 3.5], 0.17],
                  [["f", 1], 0.19],
                  [["f", 2.5], 0.24],
                ],
                0.6,
              ),
              v4 = S.key(
                [
                  [1, 0.5],
                  [["d", 3.6], 0.56],
                  [["f", 1.3], 0.68],
                  [["f", 2.8], 0.71],
                ],
                0.6,
              ),
              v5 = S.key(
                [
                  [1, 0.5],
                  [["e", 0.8], 0.85],
                  [["f", 1.6], 0.89],
                  [["f", 3.1], 0.9],
                ],
                0.6,
              ),
              f = (v) => (v === 0.5 ? "0.5" : v.toFixed(2)),
              c = w("c", "d"),
              d = w("d", "e"),
              e = w("e", "f");
            S.net(G, E, {
              r: 62,
              x: 20,
              y: 0,
              size: 42,
              col: {
                1: P.sky,
                2: P.sky,
                6: O,
                7: O,
                3: S.mix("#EFEAF6", mixc(S, v3), S.q("b", 0.5)),
                4: S.mix("#EFEAF6", mixc(S, v4), S.q("b", 0.5)),
                5: S.mix("#EFEAF6", mixc(S, v5), S.q("b", 0.5)),
              },
              txt: { 3: S.on("b") ? f(v3) : "", 4: S.on("b") ? f(v4) : "", 5: S.on("b") ? f(v5) : "" },
              ring: { 3: [P.ink, c], 4: [P.ink, d], 5: [P.ink, e] },
              hl: { "1-3": c, "2-3": c, "3-4": Math.max(c, d), "4-5": Math.max(d, e), "4-6": d, "5-6": e, "5-7": e },
              hc: P.blue,
              tag: { 3: ["3", 1, P.ink, 0, -92, 30], 4: ["4", 1, P.ink, 0, -92, 30], 5: ["5", 1, P.ink, 0, 92, 30] },
            });
            S.show("c", "d", () =>
              S.pill("(0 + 0 + 0.5) ÷ 3 = 0.17", 640, 770, { size: 44, fill: P.blue, q: S.q("c", 0.5, 1.4) }),
            );
            S.show("d", "e", () =>
              S.pill("(0.17 + 0.5 + 1) ÷ 3 = 0.56", 640, 770, { size: 44, fill: P.blue, q: S.q("d", 0.5, 1.4) }),
            );
            S.show("g", null, () => {
              S.pill("label 0", 430, 770, { size: 44, fill: P.sky, q: S.q("g", 0.5, 0.2) });
              S.pill("label 1", 760, 770, { size: 44, q: S.q("g", 0.5, 1.6) });
            });
          },
        },
        {
          name: "The average in symbols",
          bg: "blue",
          t: "The average, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "convergence", "the numbers stop changing. It is not guaranteed here"]],
          say: [
            "In symbols: [a]the chance that node {*v*|v} has label one [b]is the sum of the same chances, over all its neighbors, [c]divided by how many neighbors there are. [d]If the edges have weights, strong ties count more.",
            "[e]Two weak points. [w1]It may never settle. And it ignores everything we know about the nodes themselves.",
          ],
          draw(S) {
            const { P } = S;
            S.read("r", {
              x: 770,
              y: 440,
              z: 118,
              b: 1420,
              ly: 640,
              cols: { 1: P.mo, 3: P.mb, 4: P.mp, 5: P.mo },
              st: [
                ["a", [1], "the chance for v", P.orange],
                ["b", [4, 5], "add up the neighbors", P.mp],
                ["c", [3], "divide by how many", P.blue],
                ["d", null, "strong ties count more", P.ink],
                ["e", null, "may not settle, ignores the facts", P.ink],
              ],
            });
          },
        },
        {
          name: "When ties have weights",
          bg: "lilac",
          t: "When ties have *weights*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["a", "weighted average", "an average where strong ties count more"]],
          say: [
            "And if the edges have weights? The formula changes only a little. [a]Multiply the chance of each neighbor by the weight of the edge, {*A* sub *vu*|A sub v u}. [b]Then divide by the sum of the weights, instead of the number of neighbors.",
            "[c]Say one neighbor has a chance of one, and a strong tie, with weight three. Another one has zero, with weight one. [d]A plain average gives one half. The weighted one gives three divided by four: zero point seven five. The strong tie wins.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("w", {
              x: 780,
              y: S.lerp(430, 358, u),
              z: S.lerp(108, 60, u),
              b: 1470,
              cols: { 1: P.mo, 3: P.ink, 4: P.ml, 5: P.mo, 6: P.ml },
              ly: S.lerp(745, 520, u),
              st: [
                ["a", [4, 5], "chance times weight", P.ml],
                ["b", [6], "sum of the weights", P.ml],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              const s = S.q("d", 0.6, 1.5);
              S.net({ a: [260, 640, "1"], v: [560, 640, "v"], b: [860, 640, "0"] }, "a-v b-v", {
                at: "c",
                r: 58,
                col: (k) => (k === "a" ? P.orange : k === "v" ? P.yellow : P.sky),
                hl: { "a-v": S.q("c", 0.6, 3) },
                el: { "a-v": ["3", S.q("c", 0.5, 3.4), P.ml, 38], "b-v": ["1", S.q("c", 0.5, 6), P.ml, 38] },
              });
              S.lab("plain: 1 ÷ 2 = 0.5", 1150, 545, { size: 42, col: P.soft, q: S.q("d", 0.5, 0.2) });
              S.lab("weighted: 3 ÷ 4 = 0.75", 1150, 615, { size: 42, col: P.mo, q: s });
            }
          },
        },
        {
          name: "Method 2: use the facts",
          bg: "yellow",
          t: "Method 2: use the *facts* too",
          dot: [800, 790, 0.5],
          chips: [
            [
              "w1",
              "iterative classification",
              "guess from the facts, then guess again with the labels around the node",
            ],
            ["w2", "classifier φ", "a model that picks a label"],
            ["c", "summary vector z", "a short list that sums up the labels around a node"],
          ],
          say: [
            "[w1]Method two is called iterative classification. It trains two classifiers. [w2]A classifier is a model that picks a label.",
            "[a]The first one, phi one, sees only the facts about the node. For a web page, that is its words.",
            "[b]The second one, phi two, sees the facts, and also a summary of the labels around the node, called {*z*|z}.",
            "[c]The summary can be very simple. For example, count the labels: two neighbors with label zero, one with label one. Or take the most common label. Or say how many different labels there are.",
          ],
          draw(S) {
            const { P } = S;
            const bx = (x, y, t, c) => S.block(t, x, y, 110, 80, { col: c, size: 34 }),
              m = (t, extra) => {
                const M = S.sBox(25, 0, 150, 120, 6);
                const a = bx(-138, extra ? -58 : 0, "facts", P.yellow);
                S.arrow(a, M, 1, { w: 7 });
                if (extra) {
                  const b = bx(-138, 58, "z", P.pink);
                  S.arrow(b, M, 1, { w: 7 });
                }
                S.arrow(M, S.sC(168, 0, 32, 5), 1, { w: 7 });
                S.mach(t, 25, 0, 150, 120, { gear: 0, size: 60 });
                S.circ(168, 0, 32, P.orange, P.ink, 5);
              };
            S.side(
              [
                ["a", "first guess", "facts only", P.white, () => m("φ1")],
                ["b", "better guess", "facts and neighbors", P.white, () => m("φ2", 1)],
                [
                  "c",
                  "z: a summary",
                  "count the labels around",
                  P.white,
                  () => {
                    const v = S.sC(-90, 0, 44, 5);
                    [
                      [-160, -85, P.sky],
                      [-165, 60, P.sky],
                      [-10, -80, P.orange],
                    ].forEach(([x, y, c]) => {
                      S.link(S.sC(x, y, 30, 5), v, { w: 6 });
                      S.circ(x, y, 30, c, P.ink, 5);
                    });
                    S.circ(-90, 0, 44, P.cream, P.ink, 5);
                    S.cell("2", 70, 0, 84, 96, { size: 50, hot: 1, hcol: P.sky });
                    S.cell("1", 152, 0, 84, 96, { size: 50, hot: 1, hcol: P.orange, col: P.white });
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "How it runs",
          bg: "pink",
          t: "How it *runs*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "First, both classifiers are trained on pages with known labels. Then they run on the new pages, like this. [a]First, phi one guesses every page from its words. One page is wrong. Its words sound like sport, but it is about news.",
            "[b]Now each page counts the labels around it. [c]Phi two looks again, at the words and the neighbors together. All the neighbors say news. So the page changes its mind.",
            "[d]Its neighbors now see a new label, so we go around again. Stop when nothing changes, or after a fixed number of rounds.",
          ],
          draw(S) {
            const { P } = S,
              fx = S.q("c", 0.6, 3.6),
              N = {
                a: [260, 340, "", "page"],
                b: [230, 620, "", "page"],
                c: [510, 480, "", "page"],
                d: [770, 330, "", "page"],
                e: [770, 650, "", "page"],
              };
            const tx = (k) =>
              k === "c"
                ? [
                    [1, " "],
                    [["a", 0.6], "sport"],
                    [["c", 3.6], "news"],
                  ]
                : [
                    [1, " "],
                    [["a", 0.6], "news"],
                  ];
            S.net(N, "a-c b-c c-d c-e a-b d-e", {
              r: 70,
              col: { a: P.blue, b: P.blue, d: P.blue, e: P.blue, c: S.mix(P.orange, P.blue, fx) },
              q: S.q(1, 0.5, 0.4),
              pk: [
                ...["a-c", "b-c", "d-c", "e-c"].map((e, i) => [e, "b", 0.3 + i * 0.15, undefined, P.blue]),
                ...["c-a", "c-b", "c-d", "c-e"].map((e, i) => [e, "d", 0.3 + i * 0.1, undefined, P.blue]),
              ],
              over: () => {
                for (const k in N) S.flip(tx(k), (t) => S.txt(t, N[k][0], N[k][1] + 12, { size: 36, f: S.F.h }));
              },
              ring: { c: [P.orange, S.win(["a", 2], ["c", 3.4])] },
            });
            S.pill("φ1: words only", 1200, 320, { size: 40, fill: P.ink, q: S.q("a", 0.5, 0.2) });
            S.pill("news 4, sport 0", 1200, 425, { size: 40, fill: P.blue, q: S.q("b", 0.5, 1) });
            S.pill("φ2: words + neighbors", 1200, 530, { size: 36, fill: P.ml, q: S.q("c", 0.5, 0.2) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Relational: every unknown node takes the average of its neighbors, again and again",
            "Iterative: one classifier for the facts, a second one that also sees the neighbors",
            "Neither is sure to settle, so set a limit on the rounds",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Relational classification: every unknown node takes the average of its neighbors, again and again. [b]Iterative classification: one classifier for the facts, and a second one that also sees the neighbors. [c]Neither one is guaranteed to settle, so we set a limit on the number of rounds.",
          ],
        },
      ],
    };
  })(),
);
