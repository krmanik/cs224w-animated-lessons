(window.BUILD=window.BUILD||{})["4.4"]={"say":["We have seen embeddings, and we have seen matrices. Here is the surprise. They are two views of the same thing.","Learning embeddings means splitting one big matrix into two thin ones.","Take the simplest idea of similar: two nodes are similar if there is an edge between them. Then we want the dot product to be about one for every edge, and about zero for every pair without one.","But ones and zeros for every pair: that is just the adjacency matrix *A*. So the dot products should copy that table.","Let us try, with only two numbers per node. Here are the best ones. A gets zero point seven seven, and zero point two one. C gets zero point nine, and minus zero point one four.","Multiply and add: A and C give zero point six six. They have an edge, so the wish was one. A and D give zero point two three. No edge, so the wish was zero.","Not perfect. But edges get clearly higher scores than the missing edge. With more numbers per node, the copy gets better. But a perfect copy is usually out of reach, because the lists are much shorter than the table.","In one line. *Z* transpose *Z* is the table of all the dot products. Subtract it from *A*, and you get the errors. The bars measure the total size of the errors. And we look for the table *Z* that makes them as small as possible.","This is called matrix factorization. So embeddings trained on edges, with a dot product, are really splitting the matrix *A*.","And what about random walks? DeepWalk and node2vec do the same thing. They also split a matrix. It is just a richer one.","It mixes the chances of getting from node to node in one step, in two steps, in three steps, and so on.","So PageRank, random walks, and embeddings are close relatives. They all come from the matrix of the graph.","Curious? This is the exact table that DeepWalk splits. You do not need to learn it by heart, but you can read it. *D* to the minus one, times *A* holds the chances for one step of a walk. The power *r* means *r* steps.","This part takes the average over one step, two steps, and so on, up to *T*. That is the window: how many steps still count as together.","The volume is the sum of all the degrees. Together with *D* to the minus one at the end, it corrects for busy nodes. And *b* is the number of random strangers we used in training.","These embeddings are useful, but they have three limits. First, a new node. If somebody joins tomorrow, they have no column in the table, and you must train again. Methods like this are called transductive: they only work for the nodes they have seen.","Second, roles. These two nodes both sit in the corner of a triangle. But they are far apart, so their numbers look nothing alike.","Third, facts. An age, a text, or a photo: these methods cannot use what you know about a node.","Three things to remember. Learning embeddings means splitting a big matrix into two thin ones. Random walk methods do it too, with a richer matrix. New nodes, roles, and facts are still a problem. Graph neural networks will fix that, two lectures from now."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.4685],["b",1,0]],"g1":1},{"g0":2,"cues":[["a",2,0.4691],["b",3,0]],"g1":3},{"g0":4,"cues":[["a",4,0.3842],["b",5,0],["c",5,0.5833],["d",6,0]],"g1":6},{"g0":7,"cues":[["a",7,0.0588],["b",7,0.2941],["c",7,0.4932],["d",7,0.7059],["w1",8,0]],"g1":8},{"g0":9,"cues":[["a",9,0.2417],["b",10,0],["c",11,0]],"g1":11},{"g0":12,"cues":[["a",12,0.5429],["b",13,0],["c",14,0],["d",14,0.6571]],"g1":14},{"g0":15,"cues":[["a",15,0.2271],["w1",15,0.6534],["b",16,0],["c",17,0]],"g1":17},{"g0":18,"cues":[["a",18,0.1016],["b",18,0.3711],["c",18,0.5781]],"g1":18}],"glyphs":["M42 46H56Q95 46 103 60V68Q103 77 103 91T103 124T104 167T104 217T104 272T104 329Q104 366 104 407T104 482T104 542T103 586T103 603Q100 622 89 628T44 637H26V660Q26 683 28 683L38 684Q48 685 67 686T104 688Q121 689 141 690T171 693T182 694H185V379Q185 62 186 60Q190 52 198 49Q219 46 247 46H263V0H255L232 1Q209 2 183 2T145 3T107 3T57 1L34 0H26V46H42Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M329 409Q373 453 429 453Q459 453 472 434T485 396Q485 382 476 371T449 360Q416 360 412 390Q410 404 415 411Q415 412 416 414V415Q388 412 363 393Q355 388 355 386Q355 385 359 381T368 369T379 351T388 325T392 292Q392 230 343 187T222 143Q172 143 123 171Q112 153 112 133Q112 98 138 81Q147 75 155 75T227 73Q311 72 335 67Q396 58 431 26Q470 -13 470 -72Q470 -139 392 -175Q332 -206 250 -206Q167 -206 107 -175Q29 -140 29 -75Q29 -39 50 -15T92 18L103 24Q67 55 67 108Q67 155 96 193Q52 237 52 292Q52 355 102 398T223 442Q274 442 318 416L329 409ZM299 343Q294 371 273 387T221 404Q192 404 171 388T145 343Q142 326 142 292Q142 248 149 227T179 192Q196 182 222 182Q244 182 260 189T283 207T294 227T299 242Q302 258 302 292T299 343ZM403 -75Q403 -50 389 -34T348 -11T299 -2T245 0H218Q151 0 138 -6Q118 -15 107 -34T95 -74Q95 -84 101 -97T122 -127T170 -155T250 -167Q319 -167 361 -139T403 -75Z","M180 96T180 250T205 541T266 770T353 944T444 1069T527 1150H555Q561 1144 561 1141Q561 1137 545 1120T504 1072T447 995T386 878T330 721T288 513T272 251Q272 133 280 56Q293 -87 326 -209T399 -405T475 -531T536 -609T561 -640Q561 -643 555 -649H527Q483 -612 443 -568T353 -443T266 -270T205 -41Z","M338 431Q344 429 422 429Q479 429 503 431H508V385H497Q439 381 423 345Q421 341 356 172T288 -2Q283 -11 263 -11Q244 -11 239 -2Q99 359 98 364Q93 378 82 381T43 385H19V431H25L33 430Q41 430 53 430T79 430T104 429T122 428Q217 428 232 431H240V385H226Q187 384 184 370Q184 366 235 234L286 102L377 341V349Q377 363 367 372T349 383T335 385H331V431H338Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M50 252Q50 367 117 473T286 641T490 704Q580 704 633 653Q642 643 648 636T656 626L657 623Q660 623 684 649Q691 655 699 663T715 679T725 690L740 705H746Q760 705 760 698Q760 694 728 561Q692 422 692 421Q690 416 687 415T669 413H653Q647 419 647 422Q647 423 648 429T650 449T651 481Q651 552 619 605T510 659Q492 659 471 656T418 643T357 615T294 567T236 496T189 394T158 260Q156 242 156 221Q156 173 170 136T206 79T256 45T308 28T353 24Q407 24 452 47T514 106Q517 114 529 161T541 214Q541 222 528 224T468 227H431Q425 233 425 235T427 254Q431 267 437 273H454Q494 271 594 271Q634 271 659 271T695 272T707 272Q721 272 721 263Q721 261 719 249Q714 230 709 228Q706 227 694 227Q674 227 653 224Q646 221 643 215T629 164Q620 131 614 108Q589 6 586 3Q584 1 581 1Q571 1 553 21T530 52Q530 53 528 52T522 47Q448 -22 322 -22Q201 -22 126 55T50 252Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M40 437Q21 437 21 445Q21 450 37 501T71 602L88 651Q93 669 101 677H569H659Q691 677 697 676T704 667Q704 661 687 553T668 444Q668 437 649 437Q640 437 637 437T631 442L629 445Q629 451 635 490T641 551Q641 586 628 604T573 629Q568 630 515 631Q469 631 457 630T439 622Q438 621 368 343T298 60Q298 48 386 46Q418 46 427 45T436 36Q436 31 433 22Q429 4 424 1L422 0Q419 0 415 0Q410 0 363 1T228 2Q99 2 64 0H49Q43 6 43 9T45 27Q49 40 55 46H83H94Q174 46 189 55Q190 56 191 56Q196 59 201 76T241 233Q258 301 269 344Q339 619 339 625Q339 630 310 630H279Q212 630 191 624Q146 614 121 583T67 467Q60 445 57 441T43 437H40Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z","M21 287Q22 290 23 295T28 317T38 348T53 381T73 411T99 433T132 442Q161 442 183 430T214 408T225 388Q227 382 228 382T236 389Q284 441 347 441H350Q398 441 422 400Q430 381 430 363Q430 333 417 315T391 292T366 288Q346 288 334 299T322 328Q322 376 378 392Q356 405 342 405Q286 405 239 331Q229 315 224 298T190 165Q156 25 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 114 189T154 366Q154 405 128 405Q107 405 92 377T68 316T57 280Q55 278 41 278H27Q21 284 21 287Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M287 628Q287 635 230 637Q207 637 200 638T193 647Q193 655 197 667T204 682Q206 683 403 683Q570 682 590 682T630 676Q702 659 752 597T803 431Q803 275 696 151T444 3L430 1L236 0H125H72Q48 0 41 2T33 11Q33 13 36 25Q40 41 44 43T67 46Q94 46 127 49Q141 52 146 61Q149 65 218 339T287 628ZM703 469Q703 507 692 537T666 584T629 613T590 629T555 636Q553 636 541 636T512 636T479 637H436Q392 637 386 627Q384 623 313 339T242 52Q242 48 253 48T330 47Q335 47 349 47T373 46Q499 46 581 128Q617 164 640 212T683 339T703 469Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M208 74Q208 50 254 46Q272 46 272 35Q272 34 270 22Q267 8 264 4T251 0Q249 0 239 0T205 1T141 2Q70 2 50 0H42Q35 7 35 11Q37 38 48 46H62Q132 49 164 96Q170 102 345 401T523 704Q530 716 547 716H555H572Q578 707 578 706L606 383Q634 60 636 57Q641 46 701 46Q726 46 726 36Q726 34 723 22Q720 7 718 4T704 0Q701 0 690 0T651 1T578 2Q484 2 455 0H443Q437 6 437 9T439 27Q443 40 445 43L449 46H469Q523 49 533 63L521 213H283L249 155Q208 86 208 74ZM516 260Q516 271 504 416T490 562L463 519Q447 492 400 412L310 260L413 259Q516 259 516 260Z","M35 1138Q35 1150 51 1150H56H69Q113 1113 153 1069T243 944T330 771T391 541T416 250T391 -40T330 -270T243 -443T152 -568T69 -649H56Q43 -649 39 -647T35 -637Q65 -607 110 -548Q283 -316 316 56Q324 133 324 251Q324 368 316 445Q278 877 48 1123Q36 1137 35 1138Z","M73 647Q73 657 77 670T89 683Q90 683 161 688T234 694Q246 694 246 685T212 542Q204 508 195 472T180 418L176 399Q176 396 182 402Q231 442 283 442Q345 442 383 396T422 280Q422 169 343 79T173 -11Q123 -11 82 27T40 150V159Q40 180 48 217T97 414Q147 611 147 623T109 637Q104 637 101 637H96Q86 637 83 637T76 640T73 647ZM336 325V331Q336 405 275 405Q258 405 240 397T207 376T181 352T163 330L157 322L136 236Q114 150 114 114Q114 66 138 42Q154 26 178 26Q211 26 245 58Q270 81 285 114T318 219Q336 291 336 325Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q351 442 364 440T387 434T406 426T421 417T432 406T441 395T448 384T452 374T455 366L457 361L460 365Q463 369 466 373T475 384T488 397T503 410T523 422T546 432T572 439T603 442Q729 442 740 329Q741 322 741 190V104Q741 66 743 59T754 49Q775 46 803 46H819V0H811L788 1Q764 2 737 2T699 3Q596 3 587 0H579V46H595Q656 46 656 62Q657 64 657 200Q656 335 655 343Q649 371 635 385T611 402T585 404Q540 404 506 370Q479 343 472 315T464 232V168V108Q464 78 465 68T468 55T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M69 609Q69 637 87 653T131 669Q154 667 171 652T188 609Q188 579 171 564T129 549Q104 549 87 564T69 609ZM247 0Q232 3 143 3Q132 3 106 3T56 1L34 0H26V46H42Q70 46 91 49Q100 53 102 60T104 102V205V293Q104 345 102 359T88 378Q74 385 41 385H30V408Q30 431 32 431L42 432Q52 433 70 434T106 436Q123 437 142 438T171 441T182 442H185V62Q190 52 197 50T232 46H255V0H247Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M58 8Q58 23 64 35Q64 36 329 334T596 635L586 637Q575 637 512 637H500H476Q442 637 420 635T365 624T311 598T266 548T228 469Q227 466 226 463T224 458T223 453T222 450L221 448Q218 443 202 443Q185 443 182 453L214 561Q228 606 241 651Q249 679 253 681Q256 683 487 683H718Q723 678 723 675Q723 673 717 649Q189 54 188 52L185 49H274Q369 50 377 51Q452 60 500 100T579 247Q587 272 590 277T603 282H607Q628 282 628 271Q547 5 541 2Q538 0 300 0H124Q58 0 58 8Z","M133 736Q138 750 153 750Q164 750 170 739Q172 735 172 250T170 -239Q164 -250 152 -250Q144 -250 138 -244L137 -243Q133 -241 133 -179T132 250Q132 731 133 736ZM329 739Q334 750 346 750Q353 750 361 744L362 743Q366 741 366 679T367 250T367 -178T362 -243L361 -244Q355 -250 347 -250Q335 -250 329 -239Q327 -235 327 250T329 739Z","M55 642T55 648T59 659T66 666T71 668H708Q723 660 723 648T708 628H409V15Q402 2 391 0Q387 0 384 1T379 3T375 6T373 9T371 13T369 16V628H71Q70 628 67 630T59 637Z","M78 250Q78 274 95 292T138 310Q162 310 180 294T199 251Q199 226 182 208T139 190T96 207T78 250Z"],"math":{"dw":{"w":19.17,"h":1.729,"d":1.246,"p":[[0,1,1,0,0,1,0,0,263],[1,1,1,278,0,1,0,0,471],[2,1,1,778,0,1,0,0,485],[3,1,1,1445,0,0,0,0,561],[4,1,1,2042,0,2,0,0,508],[1,1,1,2570,0,2,0,0,471],[0,1,1,3070,0,2,0,0,263],[5,1,1,3348,0,2,0,0,333],[6,1,1,3737,0,2,0,0,760],[7,1,1,4523,0,2,0,0,294],[3,1,1,5079,0,3,0,0,561],[8,1,1,5998,676,3,0,0,427],[9,1,1,5896,-686,3,0,0,704],[-1,1,1,5796,220,3,904,60,904],[10,1,1,6986,0,3,0,0,1388],[11,0.707,0.707,7097,-1088,3,0,0,430],[12,0.707,0.707,7416,-1088,3,0,0,722],[8,0.707,0.707,7966,-1088,3,0,0,427],[9,0.707,0.707,7460,1150,3,0,0,704],[5,1,1,8597,0,4,0,0,333],[13,1,1,8986,0,4,0,0,803],[14,0.707,0.707,9847,413,4,0,0,694],[8,0.707,0.707,10397,413,4,0,0,427],[15,1,1,10801,0,4,0,0,726],[7,1,1,11551,0,4,0,0,294],[11,0.707,0.707,11973,413,4,0,0,430],[16,1,1,12342,0,3,0,0,416],[13,1,1,13106,0,5,0,0,803],[14,0.707,0.707,13967,413,5,0,0,694],[8,0.707,0.707,14517,413,5,0,0,427],[16,1,1,14921,0,0,0,0,416],[14,1,1,16018,0,0,0,0,694],[0,1,1,17296,0,6,0,0,263],[1,1,1,17574,0,6,0,0,471],[2,1,1,18074,0,6,0,0,485],[17,1,1,18741,0,6,0,0,422]],"b":{"0":[1625,-649,16712,1150],"1":[26,-206,1263,694],"2":[2061,-250,4817,750],"3":[5259,-1096,12758,1629],"4":[8691,-250,12277,884],"5":[13139,0,14819,884],"6":[17322,-206,19163,694],"all":[26,-1096,19163,1629]}},"m":{"w":8.717,"h":0.885,"d":0.75,"p":[[18,1,1,0,0,1,0,0,819],[19,1,1,833,0,1,0,0,255],[20,1,1,1111,0,1,0,0,542],[21,0.707,0.707,578,-650,1,0,0,723],[22,1,1.8,2390,0,2,0,0,367],[15,1,1,3224,0,3,0,0,726],[14,1,1,4474,0,4,0,0,694],[21,1,1,5752,0,5,0,0,723],[23,0.707,0.707,6560,413,5,0,0,723],[21,1,1,7160,0,5,0,0,723],[22,1,1.8,8161,0,2,0,0,367]],"b":{"1":[25,-650,1653,669],"2":[2522,-450,8528,1350],"3":[3259,0,3950,716],"4":[4558,230,5168,270],"5":[5810,0,7883,885],"all":[25,-650,8528,1350]}},"$0":{"w":0.75,"h":0.716,"d":0,"p":[[15,1,1,0,0,0,0,0,726]],"b":{"0":[35,0,726,716],"all":[35,0,726,716]}},"$1":{"w":0.723,"h":0.683,"d":0,"p":[[21,1,1,0,0,0,0,0,723]],"b":{"0":[58,0,723,683],"all":[58,0,723,683]}},"$2":{"w":2.131,"h":0.885,"d":0,"p":[[21,1,1,0,0,0,0,0,723],[23,0.707,0.707,808,413,0,0,0,723],[21,1,1,1408,0,0,0,0,723]],"b":{"0":[58,0,2131,885],"all":[58,0,2131,885]}},"$3":{"w":1.667,"h":0.669,"d":0.75,"p":[[18,1,1,0,0,0,0,0,819],[19,1,1,833,0,0,0,0,255],[20,1,1,1111,0,0,0,0,542],[21,0.707,0.707,578,-650,0,0,0,723]],"b":{"0":[25,-650,1653,669],"all":[25,-650,1653,669]}},"$4":{"w":1.722,"h":0.75,"d":0.25,"p":[[22,1,1,0,0,0,0,0,367],[24,1,1,722,0,0,0,0,199],[22,1,1,1222,0,0,0,0,367]],"b":{"0":[132,-250,1589,750],"all":[132,-250,1589,750]}},"$5":{"w":1.815,"h":0.884,"d":0,"p":[[13,1,1,0,0,0,0,0,803],[14,0.707,0.707,861,413,0,0,0,694],[8,0.707,0.707,1411,413,0,0,0,427]],"b":{"0":[33,0,1713,884],"all":[33,0,1713,884]}},"$6":{"w":0.704,"h":0.677,"d":0,"p":[[9,1,1,0,0,0,0,0,704]],"b":{"0":[21,0,704,677],"all":[21,0,704,677]}},"$7":{"w":2.87,"h":0.75,"d":0.25,"p":[[4,1,1,0,0,0,0,0,508],[1,1,1,528,0,0,0,0,471],[0,1,1,1028,0,0,0,0,263],[5,1,1,1306,0,0,0,0,333],[6,1,1,1695,0,0,0,0,760],[7,1,1,2481,0,0,0,0,294]],"b":{"0":[19,-250,2775,750],"all":[19,-250,2775,750]}},"$8":{"w":0.429,"h":0.694,"d":0.011,"p":[[17,1,1,0,0,0,0,0,422]],"b":{"0":[40,-11,422,694],"all":[40,-11,422,694]}}},"symbols":[{"m":"$0","say":"A","mean":"the adjacency matrix: 1 for an edge, 0 for none","col":"#7A45E6"},{"m":"$1","say":"capital Z","mean":"the table of embeddings: one column for each node","col":"#E0480E"},{"m":"$2","say":"Z transpose Z","mean":"the dot product of every node with every node, all in one table","col":"#E0480E"},{"m":"$3","say":"minimize over Z","mean":"pick the Z that makes what follows as small as possible","col":"#2456F5"},{"m":"$4","say":"norm","mean":"the total size of all the errors","col":"#2A2140"},{"m":"$5","say":"D to the minus one","mean":"divide by the degree of each node","col":"#D42A68"},{"m":"$6","say":"T","mean":"the window: how many steps of a walk count as together","col":"#E0480E"},{"m":"$7","say":"vol of G","mean":"the volume: the sum of all degrees","col":"#D42A68"},{"m":"$8","say":"b","mean":"how many random strangers are used in training","col":"#2456F5"}],"words":[{"word":"inner product decoder","mean":"the dot product of two lists is the score of the pair"},{"word":"Frobenius norm","mean":"the size of a table: square every number, add up, take the root"},{"word":"matrix factorization","mean":"splitting one big matrix into two thin ones"},{"word":"transductive","mean":"works only for the nodes it has seen in training"},{"word":"structural similarity","mean":"two nodes that play the same role, even if they are far apart"},{"word":"node features","mean":"what we know about a node, like an age or a text"}]};
LESSON(
  (() => {
    const Z = [
        [0.77, 0.77, 0.9, 0.42],
        [0.21, 0.21, -0.14, -0.45],
      ],
      A = [
        [0, 1, 1, 0],
        [1, 0, 1, 0],
        [1, 1, 0, 1],
        [0, 0, 1, 0],
      ],
      K = ["A", "B", "C", "D"];
    return {
      id: "4.4",
      tex: {
        dw: "\\t1{\\log}\\Big(\\t2{\\mathrm{vol}(G)}\\,\\t3{\\Big(\\frac{1}{T}\\sum_{r=1}^{T}}\\,\\t4{(D^{-1}A)^r}\\t3{\\Big)}\\,\\t5{D^{-1}}\\Big)\\;-\\;\\t6{\\log b}",
        m: "\\t1{\\min_{Z}}\\;\\;\\t2{\\big\\|}\\;\\t3{A}\\;\\t4{-}\\;\\t5{Z^{\\top}Z}\\;\\t2{\\big\\|}",
      },
      symbols: [
        { tex: "A", col: "#7A45E6", say: "A", mean: "the adjacency matrix: 1 for an edge, 0 for none" },
        { tex: "Z", col: "#E0480E", say: "capital Z", mean: "the table of embeddings: one column for each node" },
        {
          tex: "Z^{\\top}Z",
          col: "#E0480E",
          say: "Z transpose Z",
          mean: "the dot product of every node with every node, all in one table",
        },
        {
          tex: "\\min_Z",
          col: "#2456F5",
          say: "minimize over Z",
          mean: "pick the Z that makes what follows as small as possible",
        },
        { tex: "\\|\\cdot\\|", col: "#2A2140", say: "norm", mean: "the total size of all the errors" },
        { tex: "D^{-1}", col: "#D42A68", say: "D to the minus one", mean: "divide by the degree of each node" },
        { tex: "T", col: "#E0480E", say: "T", mean: "the window: how many steps of a walk count as together" },
        { tex: "\\mathrm{vol}(G)", col: "#D42A68", say: "vol of G", mean: "the volume: the sum of all degrees" },
        { tex: "b", col: "#2456F5", say: "b", mean: "how many random strangers are used in training" },
      ],
      scenes: [
        {
          name: "One idea behind it all",
          bg: "orange",
          open: { n: "4.4", t: "A hidden|*connection*", sub: "Embeddings are a matrix, split in two", size: 120 },
          dot: [1000, 715, 0.85],
          say: [
            "We have seen embeddings, and we have seen matrices. [a]Here is the surprise. They are two views of the same thing.",
            "[b]Learning embeddings means splitting one big matrix into two thin ones.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.8, 0.3);
            const m = (x, y, w, h, c, q) =>
              S.at(
                x,
                y,
                () => {
                  S.rr(-w / 2, -h / 2, w, h, 18);
                  S.fill(c, P.ink, 6);
                  S.c.save();
                  S.rr(-w / 2, -h / 2, w, h, 18);
                  S.c.clip();
                  for (let i = -w / 2 + 45; i < w / 2 - 5; i += 45)
                    S.poly(
                      [
                        [i, -h / 2],
                        [i, h / 2],
                      ],
                      { w: 3, alpha: 0.35 },
                    );
                  for (let i = -h / 2 + 45; i < h / 2 - 5; i += 45)
                    S.poly(
                      [
                        [-w / 2, i],
                        [w / 2, i],
                      ],
                      { w: 3, alpha: 0.35 },
                    );
                  S.c.restore();
                },
                { k: S.back(q) },
              );
            m(1270, S.lerp(400, 320, b), S.lerp(315, 270, b), S.lerp(315, 270, b), P.lilac, S.q("a", 0.6, 0.2));
            S.lab("≈", 1270, 515, { size: 80, col: P.white, q: b });
            m(1150, 680, 90, 225, P.yellow, b);
            S.lab("×", 1235, 680, { size: 64, col: P.white, q: b });
            m(1390, 680, 225, 90, P.yellow, b);
          },
        },
        {
          name: "The simplest wish",
          bg: "paper",
          t: [[1, "The *simplest* wish"]],
          card: [840, 215, 670, 590, "b"],
          dot: [720, 740, 0.62],
          chips: [["a", "inner product decoder", "the dot product of two lists is the score of the pair"]],
          say: [
            "Take the simplest idea of similar: two nodes are similar if there is an edge between them. [a]Then we want the dot product to be about one for every edge, and about zero for every pair without one.",
            "[b]But ones and zeros for every pair: that is just the adjacency matrix {*A*|A}. So the dot products should copy that table.",
          ],
          draw(S) {
            const { P } = S,
              a = S.q("a", 0.6);
            S.net({ A: [260, 350], B: [270, 640], C: [500, 490], D: [720, 490] }, "A-B A-C B-C C-D", {
              r: 60,
              col: P.yellow,
              hl: a,
              el: {
                "A-B": ["1", S.q("a", 0.5, 0.6), P.orange, 38],
                "A-C": ["1", S.q("a", 0.5, 0.8), P.orange, 38],
                "B-C": ["1", S.q("a", 0.5, 1), P.orange, 38],
                "C-D": ["1", S.q("a", 0.5, 1.2), P.orange, 38],
              },
            });
            const p = S.link(S.sC(260, 350, 60), S.sC(720, 490, 60), {
                dash: [3, 20],
                w: 8,
                col: P.mb,
                q: S.q("a", 0.6, 3),
                bend: -0.12,
              }),
              m = S.along(p, 0.5);
            S.pill("0", m[0], m[1], { size: 38, fill: P.blue, q: S.q("a", 0.5, 3.4) });
            S.mat(A, 1200, 510, 112, 102, {
              at: "b",
              rl: K,
              cl: K,
              lc: [P.yellow],
              ls: 33,
              size: 46,
              name: "",
              hot: (i, j) => A[i][j] * 0.55 * S.q("b", 0.5, 1.5),
            });
          },
        },
        {
          name: "Two numbers per node",
          bg: "yellow",
          t: "Try it with *two numbers*",
          card: [90, 205, 1420, 610],
          dot: [1430, 745, 0.42],
          say: [
            "Let us try, with only two numbers per node. Here are the best ones. [a]A gets zero point seven seven, and zero point two one. C gets zero point nine, and minus zero point one four.",
            "[b]Multiply and add: A and C give zero point six six. They have an edge, so the wish was one. [c]A and D give zero point two three. No edge, so the wish was zero.",
            "[d]Not perfect. But edges get clearly higher scores than the missing edge. With more numbers per node, the copy gets better. But a perfect copy is usually out of reach, because the lists are much shorter than the table.",
          ],
          draw(S) {
            const { P } = S;
            S.mat(
              Z.map((r) => r.map((v) => v.toFixed(2).replace("-", "−"))),
              410,
              470,
              140,
              124,
              {
                cl: K,
                lc: [P.yellow],
                ls: 36,
                size: 42,
                hcol: (i, j) => (Z[i][j] < 0 ? P.sky : "#FFC7AD"),
                hot: (i, j) => Math.min(1, Math.abs(Z[i][j])) + 0,
                q: (i, j) => S.q(1, 0.45, 1.6 + (i + j) * 0.12),
              },
            );
            S.pill("two numbers each", 410, 700, { size: 38, fill: P.ink, q: S.q(1, 0.5, 2.6) });
            const T = [
                ["A–B", "0.64", 1],
                ["A–C", "0.66", 1],
                ["C–D", "0.44", 1],
                ["A–D", "0.23", 0],
              ],
              cu = [
                ["d", 0.2],
                ["b", 1.6],
                ["d", 0.6],
                ["c", 1.4],
              ];
            T.forEach(([k, v, e], i) => {
              const y = 310 + i * 108,
                x = 850,
                q = S.q(cu[i][0], 0.5, cu[i][1]),
                w = 380 * +v;
              if (!q) return;
              S.lab(k, x, y, { size: 46, q });
              S.rr(x + 90, y - 34, Math.max(16, w * q), 68, 14);
              S.fill(e ? P.orange : P.sky, P.ink, 5);
              S.lab(v, x + 90 + w * q + 62, y, { size: 44, q });
              S.pill(e ? "edge" : "no edge", x + 530, y, {
                size: 30,
                fill: e ? P.orange : P.blue,
                q: S.q(cu[i][0], 0.5, cu[i][1] + 0.8),
              });
            });
          },
        },
        {
          name: "The goal in symbols",
          bg: "blue",
          t: "The goal, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          chips: [
            ["c", "Frobenius norm", "the size of a table: square every number, add up, take the root"],
            ["w1", "matrix factorization", "splitting one big matrix into two thin ones"],
          ],
          say: [
            "In one line. [a]{*Z* transpose *Z*|Z transpose Z} is the table of all the dot products. [b]Subtract it from {*A*|A}, and you get the errors. [c]The bars measure the total size of the errors. [d]And we look for the table {*Z*|Z} that makes them as small as possible.",
            "[w1]This is called matrix factorization. So embeddings trained on edges, with a dot product, are really splitting the matrix {*A*|A}.",
          ],
          draw(S) {
            const { P } = S;
            S.read("m", {
              x: 740,
              y: 450,
              z: 165,
              cols: { 1: P.mb, 3: P.ml, 5: P.mo },
              ly: 665,
              st: [
                ["a", [5], "all the dot products", P.orange],
                ["b", [3, 4, 5], "the errors", P.ml],
                ["c", [2], "their total size", P.ink],
                ["d", [1], "make it small", P.blue],
                [2, null, "matrix factorization", P.ink],
              ],
            });
          },
        },
        {
          name: "Walks are matrices too",
          bg: "pink",
          t: "Random walks are *matrices too*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          say: [
            "And what about random walks? [a]DeepWalk and node2vec do the same thing. They also split a matrix. It is just a richer one.",
            "[b]It mixes the chances of getting from node to node in one step, in two steps, in three steps, and so on.",
            "[c]So PageRank, random walks, and embeddings are close relatives. They all come from the matrix of the graph.",
          ],
          draw(S) {
            const { P } = S;
            const mk = (x, t, c, q) => {
              S.at(
                x,
                430,
                () => {
                  S.rr(-95, -95, 190, 190, 20);
                  S.fill(c, P.ink, 6);
                  for (let i = 0; i < 4; i++)
                    for (let j = 0; j < 4; j++) {
                      const v = Math.abs(S.nz(i * 4 + j, x));
                      S.rr(-82 + j * 42, -82 + i * 42, 36, 36, 8);
                      S.fill(S.mix("#FFFFFF", P.ink, v * 0.6));
                    }
                },
                { k: S.back(q) },
              );
              S.lab(t, x, 575, { size: 38, q });
            };
            ["1 step", "2 steps", "3 steps"].forEach((t, i) => {
              mk(260 + i * 290, t, [P.orange, P.yellow, P.lilac][i], S.q("b", 0.5, 0.4 + i * 0.9));
              if (i < 2) S.lab("+", 405 + i * 290, 430, { size: 70, q: S.q("b", 0.5, 0.8 + i * 0.9) });
            });
            S.lab("+ …", 1010, 430, { size: 70, q: S.q("b", 0.5, 3) });
            S.show(1, "b", () => {
              const q = S.q(1, 0.5, 1);
              S.block("DeepWalk", 480, 470, 360, 130, { q, col: P.yellow });
              S.block("node2vec", 920, 470, 360, 130, { q: S.q(1, 0.5, 1.4), col: P.lilac });
            });
            S.pill("all from one matrix", 650, 710, { size: 46, fill: P.ink, q: S.q("c", 0.5, 0.4) });
          },
        },
        {
          name: "The table behind DeepWalk",
          bg: "yellow",
          t: "The table behind *DeepWalk*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "Curious? This is the exact table that DeepWalk splits. You do not need to learn it by heart, but you can read it. [a]{*D* to the minus one, times *A*|D to the minus one, times A} holds the chances for one step of a walk. The power {*r*|r} means {*r*|r} steps.",
            "[b]This part takes the average over one step, two steps, and so on, up to {*T*|T}. That is the window: how many steps still count as together.",
            "[c]The volume is the sum of all the degrees. Together with {*D* to the minus one|D to the minus one} at the end, it corrects for busy nodes. [d]And {*b*|b} is the number of random strangers we used in training.",
          ],
          draw(S) {
            const { P } = S;
            S.read("dw", {
              x: 795,
              y: 445,
              z: 112,
              b: 1480,
              cols: { 2: P.mp, 3: P.mo, 4: P.ml, 5: P.mp, 6: P.mb },
              ly: 700,
              st: [
                ["a", [4], "the chances after r steps", P.ml],
                ["b", [3], "average over the window", P.orange],
                ["c", [2, 5], "correct for busy nodes", P.pink],
                ["d", [6], "b random strangers", P.blue],
              ],
            });
          },
        },
        {
          name: "Three limits",
          bg: "lilac",
          t: "Three things they *cannot do*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "transductive", "works only for the nodes it has seen in training"],
            ["b", "structural similarity", "two nodes that play the same role, even if they are far apart"],
            ["c", "node features", "what we know about a node, like an age or a text"],
          ],
          say: [
            "These embeddings are useful, but they have three limits. [a]First, a new node. If somebody joins tomorrow, they have no column in the table, and you must train again. [w1]Methods like this are called transductive: they only work for the nodes they have seen.",
            "[b]Second, roles. These two nodes both sit in the corner of a triangle. But they are far apart, so their numbers look nothing alike.",
            "[c]Third, facts. An age, a text, or a photo: these methods cannot use what you know about a node.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "new nodes",
                  "no column in the table",
                  P.white,
                  () => {
                    const a = S.sC(-90, -50, 38, 5),
                      b = S.sC(-110, 70, 38, 5),
                      c = S.sC(0, 10, 38, 5),
                      d = S.sC(120, 10, 44, 5);
                    S.link(a, b, { w: 6 });
                    S.link(a, c, { w: 6 });
                    S.link(b, c, { w: 6 });
                    S.link(c, d, { w: 7, dash: [3, 16], col: P.orange });
                    for (const v of [a, b, c]) S.circ(v.x, v.y, 38, P.sky, P.ink, 5);
                    S.circ(120, 10, 44, P.orange, P.ink, 5);
                    S.txt("?", 120, 10, { size: 46, f: S.F.h, col: P.white });
                  },
                ],
                [
                  "b",
                  "same role",
                  "far apart, so not similar",
                  P.white,
                  () => {
                    const p = [
                        [-150, -10],
                        [-90, -75],
                        [-90, 55],
                        [-30, -10],
                        [30, -10],
                        [90, -75],
                        [90, 55],
                        [150, -10],
                      ],
                      s = p.map((v) => S.sC(...v, 26, 5));
                    [
                      [0, 1],
                      [0, 2],
                      [1, 2],
                      [1, 3],
                      [2, 3],
                      [3, 4],
                      [4, 5],
                      [4, 6],
                      [5, 6],
                      [5, 7],
                      [6, 7],
                    ].forEach(([a, b]) => S.link(s[a], s[b], { w: 5 }));
                    p.forEach((v, i) => S.circ(...v, 26, i === 0 || i === 7 ? P.orange : P.sky, P.ink, 5));
                  },
                ],
                [
                  "c",
                  "facts",
                  "age, text, photo",
                  P.white,
                  () => {
                    S.face("ana", -95, 0, 72);
                    S.ico("doc", 60, -45, 44);
                    S.ico("music", 145, 40, 44);
                    S.at(0, 0, () => S.ico("cross", 100, 0, 96, { q: S.q("c", 0.5, 1.6) }));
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
            "Embeddings split a big matrix into two thin ones",
            "Random walk methods split a richer matrix",
            "New nodes, roles, and facts are a problem. Graph neural networks will fix that",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Learning embeddings means splitting a big matrix into two thin ones. [b]Random walk methods do it too, with a richer matrix. [c]New nodes, roles, and facts are still a problem. Graph neural networks will fix that, two lectures from now.",
          ],
        },
      ],
    };
  })(),
);
