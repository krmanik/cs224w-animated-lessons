(window.BUILD=window.BUILD||{})["1.3"]={"say":["The same facts can be drawn as many different graphs. And your choice decides which questions you can answer.","So here are the basic building blocks, one by one.","A graph is made of two lists. A list of nodes, written *N*. And a list of edges, written *E*.","So we write the graph as *G* = (*N*, *E*). This one has four nodes, and four edges.","The hard part is choosing what an edge means. Take five people.","Join the ones who work together, and you see teams.","Join the ones who are friends, and you see who trusts whom.","Join the ones whose names have three letters, and you get a graph too. But it tells you nothing useful.","So choose edges that fit your question.","Some links go both ways. If Ana is a friend of Ben, then Ben is a friend of Ana. We draw a plain line. This is an undirected graph.","Other links have a direction. Ana can follow a singer, who does not follow Ana back. We draw an arrow. This is a directed graph.","How connected is a node? Count the edges that touch it. That number is its degree, written *k*. Node C touches three edges, so its degree is three. A and B have two. D has one.","What is the average? Add them up: two, two, three, and one make eight. Eight divided by four nodes is two.","Notice that eight is exactly two times the number of edges. Every edge has two ends, so it is counted twice.","As a formula, it is short. The bar on top of *k* means average. It is two times the edges, because every edge has two ends, divided by the number of nodes.","In a directed graph, we keep two counts. The in degree counts arrows that come in. The out degree counts arrows that go out.","Some graphs have two kinds of nodes, and edges only go from one kind to the other. Authors and papers. Actors and films. This is called a bipartite graph.","We can fold it down to one kind. Join two authors if they wrote a paper together. Now you have a network of who works with whom.","And many real graphs mix even more. Here the nodes are people, papers, and a conference. The links have types too. A person writes a paper. A paper cites another paper, and appears at a conference.","This is called a heterogeneous graph. To describe it, we need four lists: the nodes, the edges, the types of nodes, and the types of links, also called relations.","How does a computer store a graph? Often as a table, called the adjacency matrix.","One row and one column for each node. Put a one where two nodes are joined, and a zero where they are not.","In an undirected graph, the table mirrors itself across the diagonal. A to B is the same edge as B to A.","And here is a neat trick. Add up a row, and you get the degree of that node. Row C gives one plus one plus zero plus one. That is three.","Real networks are huge, but each node has few links. You know hundreds of people, not eight billion. So the table is almost all zeros. We say it is sparse.","Then it is wasteful to store the table. Instead, for each node, keep a short list of its neighbors. This is called an adjacency list.","Three extras you will meet. Edges can have weights, like how often two people talk. A node can have an edge to itself, called a self loop. And two nodes can have several edges at once. That is a multigraph.","Last question. Is the graph in one piece? If you can walk from any node to any other, it is connected. If not, it falls into separate pieces, called components.","With arrows, there is a catch. You may walk from here to there, but not back again. If you can always get back, the graph is strongly connected.","Three things to remember. A graph is a list of nodes and a list of edges, and you choose what an edge means. The degree counts the edges at a node. The average is two times the edges, divided by the nodes. A computer stores a graph as a table of ones and zeros, or as short lists of neighbors."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.4954]],"g1":1},{"g0":2,"cues":[["n",2,0.3371],["e",2,0.6517],["g",3,0],["c",3,0.5294]],"g1":3},{"g0":4,"cues":[["a",5,0],["b",6,0],["c",7,0],["d",8,0]],"g1":8},{"g0":9,"cues":[["a",9,0.1908],["w1",9,0.7863],["b",10,0],["w2",10,0.8047]],"g1":10},{"g0":11,"cues":[["d",11,0.3218],["d2",11,0.5402],["d3",11,0.8391],["s",12,0.1981],["v",12,0.6698],["w",13,0.5556]],"g1":13},{"g0":14,"cues":[["a",14,0.1765],["b",14,0.4052],["c",14,0.7974],["i",15,0.3306],["o",15,0.6694]],"g1":15},{"g0":16,"cues":[["a",16,0.539],["w1",16,0.7857],["f",17,0],["g",17,0.2578]],"g1":17},{"g0":18,"cues":[["a",18,0.1827],["b",18,0.4518],["c",19,0],["n",19,0.4568],["k",19,0.5926],["r",19,0.716]],"g1":19},{"g0":20,"cues":[["a",21,0],["b",21,0.3585],["c",21,0.717],["s",22,0],["r",23,0]],"g1":23},{"g0":24,"cues":[["a",24,0.6516],["w1",24,0.871],["l",25,0],["w2",25,0.7519]],"g1":25},{"g0":26,"cues":[["a",26,0.1359],["b",26,0.4078],["c",26,0.6748],["w1",26,0.8981]],"g1":26},{"g0":27,"cues":[["a",27,0.2625],["b",27,0.6438],["c",28,0],["d",28,0.4444],["w1",28,0.5833]],"g1":28},{"g0":29,"cues":[["a",29,0.0887],["b",29,0.372],["c",29,0.7031]],"g1":29}],"glyphs":["M50 252Q50 367 117 473T286 641T490 704Q580 704 633 653Q642 643 648 636T656 626L657 623Q660 623 684 649Q691 655 699 663T715 679T725 690L740 705H746Q760 705 760 698Q760 694 728 561Q692 422 692 421Q690 416 687 415T669 413H653Q647 419 647 422Q647 423 648 429T650 449T651 481Q651 552 619 605T510 659Q492 659 471 656T418 643T357 615T294 567T236 496T189 394T158 260Q156 242 156 221Q156 173 170 136T206 79T256 45T308 28T353 24Q407 24 452 47T514 106Q517 114 529 161T541 214Q541 222 528 224T468 227H431Q425 233 425 235T427 254Q431 267 437 273H454Q494 271 594 271Q634 271 659 271T695 272T707 272Q721 272 721 263Q721 261 719 249Q714 230 709 228Q706 227 694 227Q674 227 653 224Q646 221 643 215T629 164Q620 131 614 108Q589 6 586 3Q584 1 581 1Q571 1 553 21T530 52Q530 53 528 52T522 47Q448 -22 322 -22Q201 -22 126 55T50 252Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M234 637Q231 637 226 637Q201 637 196 638T191 649Q191 676 202 682Q204 683 299 683Q376 683 387 683T401 677Q612 181 616 168L670 381Q723 592 723 606Q723 633 659 637Q635 637 635 648Q635 650 637 660Q641 676 643 679T653 683Q656 683 684 682T767 680Q817 680 843 681T873 682Q888 682 888 672Q888 650 880 642Q878 637 858 637Q787 633 769 597L620 7Q618 0 599 0Q585 0 582 2Q579 5 453 305L326 604L261 344Q196 88 196 79Q201 46 268 46H278Q284 41 284 38T282 19Q278 6 272 0H259Q228 2 151 2Q123 2 100 2T63 2T46 1Q31 1 31 10Q31 14 34 26T39 40Q41 46 62 46Q130 49 150 85Q154 91 221 362L289 634Q287 635 234 637Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z","M492 213Q472 213 472 226Q472 230 477 250T482 285Q482 316 461 323T364 330H312Q311 328 277 192T243 52Q243 48 254 48T334 46Q428 46 458 48T518 61Q567 77 599 117T670 248Q680 270 683 272Q690 274 698 274Q718 274 718 261Q613 7 608 2Q605 0 322 0H133Q31 0 31 11Q31 13 34 25Q38 41 42 43T65 46Q92 46 125 49Q139 52 144 61Q146 66 215 342T285 622Q285 629 281 629Q273 632 228 634H197Q191 640 191 642T193 659Q197 676 203 680H757Q764 676 764 669Q764 664 751 557T737 447Q735 440 717 440H705Q698 445 698 453L701 476Q704 500 704 528Q704 558 697 578T678 609T643 625T596 632T532 634H485Q397 633 392 631Q388 629 386 622Q385 619 355 499T324 377Q347 376 372 376H398Q464 376 489 391T534 472Q538 488 540 490T557 493Q562 493 565 493T570 492T572 491T574 487T577 483L544 351Q511 218 508 216Q505 213 492 213Z","M40 437Q21 437 21 445Q21 450 37 501T71 602L88 651Q93 669 101 677H569H659Q691 677 697 676T704 667Q704 661 687 553T668 444Q668 437 649 437Q640 437 637 437T631 442L629 445Q629 451 635 490T641 551Q641 586 628 604T573 629Q568 630 515 631Q469 631 457 630T439 622Q438 621 368 343T298 60Q298 48 386 46Q418 46 427 45T436 36Q436 31 433 22Q429 4 424 1L422 0Q419 0 415 0Q410 0 363 1T228 2Q99 2 64 0H49Q43 6 43 9T45 27Q49 40 55 46H83H94Q174 46 189 55Q190 56 191 56Q196 59 201 76T241 233Q258 301 269 344Q339 619 339 625Q339 630 310 630H279Q212 630 191 624Q146 614 121 583T67 467Q60 445 57 441T43 437H40Z","M230 637Q203 637 198 638T193 649Q193 676 204 682Q206 683 378 683Q550 682 564 680Q620 672 658 652T712 606T733 563T739 529Q739 484 710 445T643 385T576 351T538 338L545 333Q612 295 612 223Q612 212 607 162T602 80V71Q602 53 603 43T614 25T640 16Q668 16 686 38T712 85Q717 99 720 102T735 105Q755 105 755 93Q755 75 731 36Q693 -21 641 -21H632Q571 -21 531 4T487 82Q487 109 502 166T517 239Q517 290 474 313Q459 320 449 321T378 323H309L277 193Q244 61 244 59Q244 55 245 54T252 50T269 48T302 46H333Q339 38 339 37T336 19Q332 6 326 0H311Q275 2 180 2Q146 2 117 2T71 2T50 1Q33 1 33 10Q33 12 36 24Q41 43 46 45Q50 46 61 46H67Q94 46 127 49Q141 52 146 61Q149 65 218 339T287 628Q287 635 230 637ZM630 554Q630 586 609 608T523 636Q521 636 500 636T462 637H440Q393 637 386 627Q385 624 352 494T319 361Q319 360 388 360Q466 361 492 367Q556 377 592 426Q608 449 619 486T630 554Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M121 647Q121 657 125 670T137 683Q138 683 209 688T282 694Q294 694 294 686Q294 679 244 477Q194 279 194 272Q213 282 223 291Q247 309 292 354T362 415Q402 442 438 442Q468 442 485 423T503 369Q503 344 496 327T477 302T456 291T438 288Q418 288 406 299T394 328Q394 353 410 369T442 390L458 393Q446 405 434 405H430Q398 402 367 380T294 316T228 255Q230 254 243 252T267 246T293 238T320 224T342 206T359 180T365 147Q365 130 360 106T354 66Q354 26 381 26Q429 26 459 145Q461 153 479 153H483Q499 153 499 144Q499 139 496 130Q455 -11 378 -11Q333 -11 305 15T277 90Q277 108 280 121T283 145Q283 167 269 183T234 206T200 217T182 220H180Q168 178 159 139T145 81T136 44T129 20T122 7T111 -2Q98 -11 83 -11Q66 -11 57 -1T48 16Q48 26 85 176T158 471L195 616Q196 629 188 632T149 637H144Q134 637 131 637T124 640T121 647Z","M69 544V590H430V544H69Z","M109 429Q82 429 66 447T50 491Q50 562 103 614T235 666Q326 666 387 610T449 465Q449 422 429 383T381 315T301 241Q265 210 201 149L142 93L218 92Q375 92 385 97Q392 99 409 186V189H449V186Q448 183 436 95T421 3V0H50V19V31Q50 38 56 46T86 81Q115 113 136 137Q145 147 170 174T204 211T233 244T261 278T284 308T305 340T320 369T333 401T340 431T343 464Q343 527 309 573T212 619Q179 619 154 602T119 569T109 550Q109 549 114 549Q132 549 151 535T170 489Q170 464 154 447T109 429Z","M208 74Q208 50 254 46Q272 46 272 35Q272 34 270 22Q267 8 264 4T251 0Q249 0 239 0T205 1T141 2Q70 2 50 0H42Q35 7 35 11Q37 38 48 46H62Q132 49 164 96Q170 102 345 401T523 704Q530 716 547 716H555H572Q578 707 578 706L606 383Q634 60 636 57Q641 46 701 46Q726 46 726 36Q726 34 723 22Q720 7 718 4T704 0Q701 0 690 0T651 1T578 2Q484 2 455 0H443Q437 6 437 9T439 27Q443 40 445 43L449 46H469Q523 49 533 63L521 213H283L249 155Q208 86 208 74ZM516 260Q516 271 504 416T490 562L463 519Q447 492 400 412L310 260L413 259Q516 259 516 260Z","M184 600Q184 624 203 642T247 661Q265 661 277 649T290 619Q290 596 270 577T226 557Q211 557 198 567T184 600ZM21 287Q21 295 30 318T54 369T98 420T158 442Q197 442 223 419T250 357Q250 340 236 301T196 196T154 83Q149 61 149 51Q149 26 166 26Q175 26 185 29T208 43T235 78T260 137Q263 149 265 151T282 153Q302 153 302 143Q302 135 293 112T268 61T223 11T161 -11Q129 -11 102 10T74 74Q74 91 79 106T122 220Q160 321 166 341T173 380Q173 404 156 404H154Q124 404 99 371T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Z","M297 596Q297 627 318 644T361 661Q378 661 389 651T403 623Q403 595 384 576T340 557Q322 557 310 567T297 596ZM288 376Q288 405 262 405Q240 405 220 393T185 362T161 325T144 293L137 279Q135 278 121 278H107Q101 284 101 286T105 299Q126 348 164 391T252 441Q253 441 260 441T272 442Q296 441 316 432Q341 418 354 401T367 348V332L318 133Q267 -67 264 -75Q246 -125 194 -164T75 -204Q25 -204 7 -183T-12 -137Q-12 -110 7 -91T53 -71Q70 -71 82 -81T95 -112Q95 -148 63 -167Q69 -168 77 -168Q111 -168 139 -140T182 -74L193 -32Q204 11 219 72T251 197T278 308T289 365Q289 372 288 376Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z"],"math":{"h":{"w":8.737,"h":0.75,"d":0.25,"p":[[0,1,1,0,0,1,0,0,760],[1,1,1,1342,0,0,0,0,722],[2,1,1,2676,0,0,0,0,333],[3,1,1,3065,0,2,0,0,888],[4,1,1,3953,0,0,0,0,210],[5,1,1,4675,0,3,0,0,764],[4,1,1,5439,0,0,0,0,210],[6,1,1,6162,0,4,0,0,704],[4,1,1,6866,0,0,0,0,210],[7,1,1,7589,0,5,0,0,755],[8,1,1,8348,0,0,0,0,294]],"b":{"0":[1398,-250,8642,750],"1":[50,-22,760,705],"2":[3096,0,3953,683],"3":[4706,0,5439,680],"4":[6183,0,6866,677],"5":[7622,-21,8344,683],"all":[50,-250,8642,750]}},"g":{"w":5.606,"h":0.75,"d":0.25,"p":[[0,1,1,0,0,1,0,0,760],[1,1,1,1231,0,0,0,0,722],[2,1,1,2454,0,0,0,0,333],[3,1,1,2843,0,2,0,0,888],[4,1,1,3731,0,0,0,0,210],[5,1,1,4453,0,3,0,0,764],[8,1,1,5217,0,0,0,0,294]],"b":{"0":[1287,-250,5511,750],"1":[50,-22,760,705],"2":[2874,0,3731,683],"3":[4484,0,5217,680],"all":[50,-250,5511,750]}},"k":{"w":4.282,"h":1.356,"d":0.686,"p":[[9,1,1,0,0,1,0,0,503],[10,1,1,11,255,1,0,0,430],[1,1,1,1077,0,2,0,0,722],[11,1,1,2631,676,3,0,0,449],[5,1,1,3298,676,4,0,0,764],[3,1,1,2902,-686,5,0,0,888],[-1,1,1,2531,220,6,1631,60,1631]],"b":{"1":[48,-11,503,845],"2":[1133,133,1799,367],"3":[2681,676,3080,1342],"4":[3329,676,4062,1356],"5":[2933,-686,3790,-3],"6":[2531,220,4162,280],"all":[48,-686,4162,1356]}},"a":{"w":3.758,"h":0.716,"d":0.294,"p":[[12,1,1,0,0,1,0,0,726],[13,0.707,0.707,783,-150,1,0,0,302],[14,0.707,0.707,1027,-150,1,0,0,403],[1,1,1,1924,0,2,0,0,722],[15,1,1,3258,0,3,0,0,427]],"b":{"1":[35,-294,1312,716],"2":[1980,133,2646,367],"3":[3341,0,3685,666],"all":[35,-294,3685,716]}},"$0":{"w":0.786,"h":0.705,"d":0.022,"p":[[0,1,1,0,0,0,0,0,760]],"b":{"0":[50,-22,760,705],"all":[50,-22,760,705]}},"$1":{"w":0.888,"h":0.683,"d":0,"p":[[3,1,1,0,0,0,0,0,888]],"b":{"0":[31,0,888,683],"all":[31,0,888,683]}},"$2":{"w":0.764,"h":0.68,"d":0,"p":[[5,1,1,0,0,0,0,0,764]],"b":{"0":[31,0,764,680],"all":[31,0,764,680]}},"$3":{"w":0.521,"h":0.694,"d":0.011,"p":[[9,1,1,0,0,0,0,0,503]],"b":{"0":[48,-11,503,694],"all":[48,-11,503,694]}},"$4":{"w":0.521,"h":0.945,"d":0.011,"p":[[9,1,1,0,0,0,0,0,503],[10,1,1,11,255,0,0,0,430]],"b":{"0":[48,-11,503,845],"all":[48,-11,503,845]}},"$5":{"w":1.368,"h":0.716,"d":0.294,"p":[[12,1,1,0,0,0,0,0,726],[13,0.707,0.707,783,-150,0,0,0,302],[14,0.707,0.707,1027,-150,0,0,0,403]],"b":{"0":[35,-294,1312,716],"all":[35,-294,1312,716]}},"$6":{"w":0.704,"h":0.677,"d":0,"p":[[6,1,1,0,0,0,0,0,704]],"b":{"0":[21,0,704,677],"all":[21,0,704,677]}},"$7":{"w":0.759,"h":0.683,"d":0.021,"p":[[7,1,1,0,0,0,0,0,755]],"b":{"0":[33,-21,755,683],"all":[33,-21,755,683]}}},"symbols":[{"m":"$0","say":"G","mean":"the graph","col":"#2A2140"},{"m":"$1","say":"N","mean":"the nodes. In a count, how many nodes","col":"#E0480E"},{"m":"$2","say":"E","mean":"the edges. In a count, how many edges","col":"#2456F5"},{"m":"$3","say":"k","mean":"the degree of a node: how many edges touch it","col":"#D42A68"},{"m":"$4","say":"k bar","mean":"the average degree","col":"#D42A68"},{"m":"$5","say":"A i j","mean":"the adjacency matrix: 1 if there is an edge from node i to node j, and 0 if not","col":"#7A45E6"},{"m":"$6","say":"T","mean":"the types of nodes, when a graph mixes several kinds","col":"#0F8A5F"},{"m":"$7","say":"R","mean":"the types of links, also called relations","col":"#7A45E6"}],"words":[{"word":"undirected graph","mean":"every edge goes both ways"},{"word":"directed graph","mean":"every edge is an arrow, with a start and an end"},{"word":"degree","mean":"how many edges touch a node"},{"word":"average degree","mean":"two times the edges, divided by the nodes"},{"word":"in-degree","mean":"how many arrows come in"},{"word":"out-degree","mean":"how many arrows go out"},{"word":"bipartite graph","mean":"two sets of nodes, and edges only between the sets"},{"word":"folded graph","mean":"one set only: two nodes are joined if they shared a neighbor. Also called a projection"},{"word":"heterogeneous graph","mean":"a graph with several types of nodes and several types of links"},{"word":"adjacency matrix","mean":"a table with a one where two nodes are joined, and a zero where not"},{"word":"sparse","mean":"almost all entries are zero"},{"word":"adjacency list","mean":"for each node, a short list of its neighbors"},{"word":"weighted edge","mean":"an edge with a number on it"},{"word":"self loop","mean":"an edge from a node to itself"},{"word":"multigraph","mean":"two nodes can have several edges at once"},{"word":"connected","mean":"there is a way from every node to every other node"},{"word":"component","mean":"one of the separate pieces of a graph"},{"word":"strongly connected","mean":"with arrows: there is a way from every node to every other, and back"}]};
LESSON(
  (() => {
    const G4 = { A: [430, 340], B: [290, 560], C: [640, 520], D: [640, 700] },
      E4 = "A-B A-C B-C C-D";
    return {
      id: "1.3",
      tex: {
        h: "\\t1{G}\\;=\\;(\\t2{N},\\;\\t3{E},\\;\\t4{T},\\;\\t5{R})",

        g: "\\t1{G}\\,=\\,(\\t2{N},\\;\\t3{E})",
        k: "\\t1{\\bar{k}}\\;\\t2{=}\\;\\t6{\\frac{\\t3{2}\\,\\t4{E}}{\\t5{N}}}",
        a: "\\t1{A_{ij}}\\;\\t2{=}\\;\\t3{1}",
      },
      symbols: [
        { tex: "G", col: "#2A2140", say: "G", mean: "the graph" },
        { tex: "N", col: "#E0480E", say: "N", mean: "the nodes. In a count, how many nodes" },
        { tex: "E", col: "#2456F5", say: "E", mean: "the edges. In a count, how many edges" },
        { tex: "k", col: "#D42A68", say: "k", mean: "the degree of a node: how many edges touch it" },
        { tex: "\\bar{k}", col: "#D42A68", say: "k bar", mean: "the average degree" },
        {
          tex: "A_{ij}",
          col: "#7A45E6",
          say: "A i j",
          mean: "the adjacency matrix: 1 if there is an edge from node i to node j, and 0 if not",
        },
        { tex: "T", col: "#0F8A5F", say: "T", mean: "the types of nodes, when a graph mixes several kinds" },
        { tex: "R", col: "#7A45E6", say: "R", mean: "the types of links, also called relations" },
      ],
      scenes: [
        {
          name: "How to draw a graph",
          bg: "blue",
          open: { n: "1.3", t: "Choosing a|*graph*", sub: "The same facts can be drawn in many ways", size: 126 },
          dot: [1020, 705, 0.9],
          say: [
            "The same facts can be drawn as many different graphs. [a]And your choice decides which questions you can answer.",
            "So here are the basic building blocks, one by one.",
          ],
          draw(S) {
            const { P } = S,
              N = {
                a: [1130, 300, ""],
                b: [1370, 240, ""],
                c: [1290, 460, ""],
                d: [1450, 590, ""],
                e: [1180, 600, ""],
              };
            const m = S.q("a", 0.8);
            S.net(N, "a-b a-c b-c c-d c-e", {
              r: 50,
              col: { a: P.yellow, b: P.pink, c: P.orange, d: P.lilac, e: P.sky },
              dim: { "a-b": m, "c-d": m },
            });
            S.net({ a: [1130, 300, "", ""], e: [1180, 600, ""], d: [1450, 590, ""] }, "a-e e-d", {
              r: 50,
              q: 0,
              eq: (e, i) => S.q("a", 0.7, 0.4 + i * 0.2),
              hl: 1,
              hc: P.yellow,
            });
          },
        },
        {
          name: "Nodes and edges",
          bg: "paper",
          t: [
            [1, "Two *lists*"],
            ["g", "The graph, *written down*"],
          ],
          card: [860, 225, 640, 560, "n"],
          dot: [770, 300, 0.72],
          say: [
            "A graph is made of two lists. [n]A list of nodes, written {*N*|N}. [e]And a list of edges, written {*E*|E}.",
            "[g]So we write the graph as {*G* = (*N*, *E*)|G, made of N and E}. [c]This one has four nodes, and four edges.",
          ],
          draw(S) {
            const { P } = S;
            S.net(G4, E4, {
              r: 60,
              col: P.yellow,
              ring: Object.fromEntries("ABCD".split("").map((k) => [k, [P.orange, S.win("n", "e")]])),
              hl: S.win("e", "g"),
              hc: P.blue,
            });
            S.show("n", "g", () => {
              S.lab("N", 990, 400, { size: 96, col: P.mo, q: S.q("n") });
              S.lab("A  B  C  D", 1240, 402, { size: 58, q: S.q("n", 0.5, 0.5) });
              S.lab("E", 990, 600, { size: 96, col: P.mb, q: S.q("e") });
              S.lab("A–B   A–C", 1240, 560, { size: 48, q: S.q("e", 0.5, 0.5) });
              S.lab("B–C   C–D", 1240, 630, { size: 48, q: S.q("e", 0.5, 0.8) });
            });
            if (S.on("g")) {
              S.eq("g", 1180, 430, S.fitz("g", 540), {
                cols: { 2: P.mo, 3: P.mb },
                q: (k) => S.q("g", 0.6, 0.3 + k * 0.3),
              });
              S.pill("4 nodes", 1050, 650, { size: 44, fill: P.orange, q: S.q("c", 0.5, 0.3) });
              S.pill("4 edges", 1310, 650, { size: 44, fill: P.blue, q: S.q("c", 0.5, 1.2) });
            }
          },
        },
        {
          name: "What counts as an edge?",
          bg: "yellow",
          t: "What counts as an *edge?*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          say: [
            "The hard part is choosing what an edge means. Take five people.",
            "[a]Join the ones who work together, and you see teams.",
            "[b]Join the ones who are friends, and you see who trusts whom.",
            "[c]Join the ones whose names have three letters, and you get a graph too. But it tells you nothing useful.",
            "[d]So choose edges that fit your question.",
          ],
          draw(S) {
            const { P } = S,
              F = {
                ana: [260, 360, "ana", "face"],
                ben: [270, 650, "ben", "face"],
                cal: [560, 500, "cal", "face"],
                dia: [850, 360, "dia", "face"],
                eli: [840, 660, "eli", "face"],
              };
            const w = (a, b) => S.win(a, b, 0.4, 0.4);
            const set = (E, q, col) => q > 0 && S.net(F, E, { r: 86, q: 0, eq: q, ec: col, w: 11 });
            set("ana-ben ana-cal dia-eli", w(["a", 0.4], ["b", 0]), P.blue);
            set("ana-cal cal-dia ben-cal cal-eli", w(["b", 0.4], ["c", 0]), P.orange);
            set(
              "ana-ben ana-cal ana-dia ana-eli ben-cal ben-dia ben-eli cal-dia cal-eli dia-eli",
              w(["c", 0.4], ["d", 0.6]),
              P.mg,
            );
            set("ana-cal cal-dia ben-cal cal-eli", w(["d", 0.8], null), P.orange);
            S.net(F, "", { r: 86 });
            [
              ["a", "b", "work together", P.blue],
              ["b", "c", "are friends", P.orange],
              ["c", "d", "three-letter names", P.ink],
            ].forEach(([p, q, t, f]) =>
              S.show(p, q, () => S.pill(t, 1230, 400, { size: 46, fill: f, q: S.q(p, 0.5, 0.2) }), 0.3, 0.3),
            );
            S.pill("fit your question", 1230, 400, { size: 46, fill: P.ml, q: S.q("d", 0.5, 0.3) });
          },
        },
        {
          name: "One way or both",
          bg: "pink",
          t: "One way, or *both* ways?",
          chips: [
            ["w1", "undirected graph", "every edge goes both ways"],
            ["w2", "directed graph", "every edge is an arrow, with a start and an end"],
          ],
          say: [
            "Some links go both ways. [a]If Ana is a friend of Ben, then Ben is a friend of Ana. We draw a plain line. [w1]This is an undirected graph.",
            "[b]Other links have a direction. Ana can follow a singer, who does not follow Ana back. We draw an arrow. [w2]This is a directed graph.",
          ],
          dot: [800, 775, 0.55],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "undirected",
                  "friends, people who work together",
                  P.white,
                  () => {
                    S.link(S.sFace(-150, 20, 88), S.sFace(150, 20, 88), { w: 12, q: S.q("a", 0.6, 0.5) });
                    S.face("ana", -150, 20, 88);
                    S.face("ben", 150, 20, 88);
                  },
                ],
                [
                  "b",
                  "directed",
                  "follows, phone calls, web links",
                  P.white,
                  () => {
                    S.link(S.sFace(-150, 20, 88), S.sFace(150, 20, 88), {
                      w: 12,
                      arrow: 1,
                      q: S.q("b", 0.6, 0.6),
                      col: P.orange,
                    });
                    S.face("ana", -150, 20, 88);
                    S.face("zoe", 150, 20, 88);
                    S.ico("music", 205, -85, 34, { q: S.q("b", 0.5, 1) });
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 225, h: 480, ts: 52 },
            );
          },
        },
        {
          name: "Counting links",
          bg: "paper",
          t: [[1, "The *degree* of a node"]],
          card: [860, 225, 640, 560, ["s", -0.2]],
          dot: [1410, 715, 0.55],
          chips: [["d", "degree", "how many edges touch a node"]],
          say: [
            "How connected is a node? Count the edges that touch it. [d]That number is its degree, written {*k*|k}. [d2]Node C touches three edges, so its degree is three. [d3]A and B have two. D has one.",
            "What is the average? [s]Add them up: two, two, three, and one make eight. [v]Eight divided by four nodes is two.",
            "Notice that eight is exactly two times the number of edges. [w]Every edge has two ends, so it is counted twice.",
          ],
          draw(S) {
            const { P } = S,
              D = { A: "2", B: "2", C: "3", D: "1" },
              q = (k) => (k === "C" ? S.q("d2", 0.5, 0.4) : S.q("d3", 0.5, k === "D" ? 2 : 0.3));
            S.net(G4, E4, {
              r: 60,
              col: P.yellow,
              hl: {
                "A-C": S.win("d2", "d3") + S.win("w", null),
                "B-C": S.win("d2", "d3") + S.win("w", null),
                "C-D": S.win("d2", "d3") + S.win("w", null),
                "A-B": S.win("w", null),
              },
              ring: { C: [P.orange, S.win("d2", "d3")] },
              tag: Object.fromEntries(
                Object.keys(D).map((k) => [
                  k,
                  [
                    "k = " + D[k],
                    q(k),
                    P.mp,
                    k === "B" ? -20 : k === "D" ? -150 : k === "C" ? 120 : -150,
                    k === "B" ? 100 : k === "C" ? -70 : 0,
                    38,
                  ],
                ]),
              ),
            });
            S.lab("2 + 2 + 3 + 1 = 8", 1130, 440, { size: 62, q: S.q("s", 0.5, 0.6) });
            S.lab("8 ÷ 4 = 2", 1130, 560, { size: 62, col: P.mp, q: S.q("v", 0.5, 0.5) });
            S.pill("average degree", 1130, 665, { size: 42, fill: P.mp, q: S.q("v", 0.5, 1.4) });
            S.pill("8 = 2 × 4 edges", 1130, 320, { size: 42, fill: P.blue, q: S.q(3, 0.5, 1) });
          },
        },
        {
          name: "The average degree",
          bg: "blue",
          t: "The average *degree*",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          chips: [
            ["a", "average degree", "two times the edges, divided by the nodes"],
            ["i", "in-degree", "how many arrows come in"],
            ["o", "out-degree", "how many arrows go out"],
          ],
          say: [
            "As a formula, it is short. [a]The bar on top of {*k*|k} means average. [b]It is two times the edges, because every edge has two ends, [c]divided by the number of nodes.",
            "In a directed graph, we keep two counts. [i]The in degree counts arrows that come in. [o]The out degree counts arrows that go out.",
          ],
          draw(S) {
            const { P } = S;
            S.show(1, 2, () =>
              S.read("k", {
                x: 700,
                y: 450,
                z: 230,
                cols: { 1: P.mp, 4: P.mb, 5: P.mo },
                st: [
                  ["a", [1], "average degree", P.mp],
                  ["b", [3, 4], "two ends per edge", P.blue],
                  ["c", [5, 6], "number of nodes", P.orange],
                ],
              }),
            );
            if (S.on(2)) {
              const L = {
                a: [260, 340, ""],
                b: [260, 660, ""],
                v: [640, 500, "v"],
                c: [1010, 330, ""],
                d: [1010, 500, ""],
                e: [1010, 670, ""],
              };
              S.net(L, "a>v b>v v>c v>d v>e", {
                at: 2,
                r: 58,
                col: (k) => (k === "v" ? P.yellow : P.sky),
                hl: { "a>v": S.q("i"), "b>v": S.q("i"), "v>c": S.q("o"), "v>d": S.q("o"), "v>e": S.q("o") },
                hc: { "a>v": P.blue, "b>v": P.blue },
              });
              S.pill("in: 2", 430, 745, { size: 46, fill: P.blue, q: S.q("i", 0.5, 0.5) });
              S.pill("out: 3", 830, 745, { size: 46, fill: P.orange, q: S.q("o", 0.5, 0.5) });
            }
          },
        },
        {
          name: "Two kinds of nodes",
          bg: "lilac",
          t: [
            [1, "Two *kinds* of nodes"],
            ["f", "*Fold* it down"],
          ],
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [
            ["w1", "bipartite graph", "two sets of nodes, and edges only between the sets"],
            [
              "f",
              "folded graph",
              "one set only: two nodes are joined if they shared a neighbor. Also called a projection",
            ],
          ],
          say: [
            "Some graphs have two kinds of nodes, and edges only go from one kind to the other. [a]Authors and papers. Actors and films. [w1]This is called a bipartite graph.",
            "[f]We can fold it down to one kind. [g]Join two authors if they wrote a paper together. Now you have a network of who works with whom.",
          ],
          draw(S) {
            const { P } = S,
              U = {
                ana: [330, 310, "ana", "face"],
                ben: [330, 510, "ben", "face"],
                dia: [330, 710, "dia", "face"],
                p1: [740, 310, "doc"],
                p2: [740, 510, "doc"],
                p3: [740, 710, "doc"],
              };
            S.net(U, "ana-p1 ben-p1 ben-p2 dia-p2 dia-p3", {
              r: 72,
              rr: { p1: 58, p2: 58, p3: 58 },
              col: P.cream,
              hl: {
                "ana-p1": S.win("g", ["g", 2.5]),
                "ben-p1": S.win("g", ["g", 2.5]),
                "ben-p2": S.win(["g", 2.5], ["g", 5]),
                "dia-p2": S.win(["g", 2.5], ["g", 5]),
              },
            });
            if (S.on("f"))
              S.net(
                { ana: [1120, 310, "ana", "face"], ben: [1120, 500, "ben", "face"], dia: [1120, 690, "dia", "face"] },
                "ana-ben ben-dia",
                { at: "f", r: 72, eq: (e, i) => S.q("g", 0.6, 0.8 + i * 2.5), hl: 1, hc: P.orange },
              );
            S.show("a", "f", () => {
              S.pill("bipartite", 1160, 420, { size: 50, fill: P.ml, q: S.q("a", 0.5, 2) });
              S.lab("two sets, no edges inside a set", 1150, 520, { size: 34, q: S.q("a", 0.5, 2.6) });
            });
          },
        },
        {
          name: "Many kinds at once",
          bg: "yellow",
          t: [
            [1, "Many *kinds* at once"],
            ["c", "Four lists *describe* it"],
          ],
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [["c", "heterogeneous graph", "a graph with several types of nodes and several types of links"]],
          say: [
            "And many real graphs mix even more. [a]Here the nodes are people, papers, and a conference. [b]The links have types too. A person writes a paper. A paper cites another paper, and appears at a conference.",
            "[c]This is called a heterogeneous graph. To describe it, we need four lists: [n]the nodes, the edges, [k]the types of nodes, [r]and the types of links, also called relations.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.8),
              V = {
                ana: [230, 330, "ana", "face"],
                ben: [230, 650, "ben", "face"],
                p1: [620, 330, "doc"],
                p2: [620, 650, "doc"],
                c: [1010, 490, "city"],
              },
              b = (d) => S.q("b", 0.5, d);
            S.at(
              S.lerp(140, 20, u),
              S.lerp(0, 130, u),
              () =>
                S.net(V, "ana>p1 ben>p2 p1>p2 p1>c p2>c", {
                  at: 1,
                  d: 0.9,
                  r: 66,
                  sw: 0.25,
                  col: (k) => (k === "c" ? P.sky : P.cream),
                  eq: (e, i) => b(0.3 + i * 0.5),
                  el: {
                    "ana>p1": ["writes", b(0.6), P.orange, 32],
                    "p1>p2": ["cites", b(2.6), P.blue, 32],
                    "p1>c": ["appears at", b(4.2), P.ml, 32],
                  },
                }),
              { k: S.lerp(1, 0.7, u) },
            );
            if (S.on("c"))
              S.read("h", {
                cue: "c",
                d: 0.5,
                x: 1150,
                y: 440,
                z: 105,
                a: 880,
                b: 1480,
                cols: { 2: P.mo, 3: P.mb, 4: "#0F8A5F", 5: P.ml },
                ly: 590,
                st: [
                  ["n", [2, 3], "nodes and edges", P.orange],
                  ["k", [4], "types of nodes", "#0F8A5F"],
                  ["r", [5], "types of links", P.ml],
                ],
              });
          },
        },
        {
          name: "A graph as a table",
          bg: "paper",
          t: [
            [1, "A graph as a *table*"],
            ["s", "The table is a *mirror*"],
            ["r", "Add a row, get the *degree*"],
          ],
          card: [800, 215, 710, 590, "a"],
          dot: [640, 320, 0.66],
          chips: [["a", "adjacency matrix", "a table with a one where two nodes are joined, and a zero where not"]],
          say: [
            "How does a computer store a graph? Often as a table, called the adjacency matrix.",
            "[a]One row and one column for each node. [b]Put a one where two nodes are joined, [c]and a zero where they are not.",
            "[s]In an undirected graph, the table mirrors itself across the diagonal. A to B is the same edge as B to A.",
            "[r]And here is a neat trick. Add up a row, and you get the degree of that node. Row C gives one plus one plus zero plus one. That is three.",
          ],
          draw(S) {
            const { P } = S,
              M = [
                [0, 1, 1, 0],
                [1, 0, 1, 0],
                [1, 1, 0, 1],
                [0, 0, 1, 0],
              ],
              K = ["A", "B", "C", "D"],
              s = S.win("s", "r"),
              r = S.win("r", null);
            S.net(G4, E4, {
              r: 60,
              x: -40,
              col: P.yellow,
              ring: { C: [P.orange, r] },
              hl: { "A-B": s, "A-C": r, "B-C": r, "C-D": r },
            });
            S.mat(M, 1130, 505, 112, 100, {
              at: "a",
              rl: K,
              cl: K,
              lc: [P.yellow],
              ls: 33,
              q: (i, j) => S.q("a", 0.4, 0.2 + (i + j) * 0.06),
              a: (i, j) => 1 - (r && i !== 2 ? r * 0.6 : 0),
              hot: (i, j) =>
                Math.max(
                  s * ((i === 0 && j === 1) || (i === 1 && j === 0) ? 1 : 0),
                  r * (i === 2 ? 1 : 0),
                  (M[i][j] ? S.win("b", "c") : S.win("c", ["c", 1.6])) * 0.5,
                ),
              size: 46,
              col: (i, j, v) => (v ? P.ink : P.mg),
            });
            if (s > 0)
              S.fade(s, () =>
                S.poly(
                  [
                    [905, 295],
                    [1355, 705],
                  ],
                  { col: P.orange, w: 9, dash: [4, 22], q: S.q("s", 0.8, 0.3) },
                ),
              );
            S.pill("1 + 1 + 0 + 1 = 3", 1130, 745, { size: 42, fill: P.orange, q: S.q("r", 0.5, 3.5) });
          },
        },
        {
          name: "Mostly empty",
          bg: "yellow",
          t: [
            [1, "Real graphs are mostly *empty*"],
            ["l", "Store only the *neighbors*"],
          ],
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [
            ["w1", "sparse", "almost all entries are zero"],
            ["w2", "adjacency list", "for each node, a short list of its neighbors"],
          ],
          say: [
            "Real networks are huge, but each node has few links. You know hundreds of people, not eight billion. [a]So the table is almost all zeros. [w1]We say it is sparse.",
            "[l]Then it is wasteful to store the table. Instead, for each node, keep a short list of its neighbors. [w2]This is called an adjacency list.",
          ],
          draw(S) {
            const { P } = S;
            S.show(1, "l", () => {
              const n = 16,
                z = 33;
              for (let i = 0; i < n; i++)
                for (let j = 0; j < n; j++) {
                  const on = (i * 7 + j * 13) % 29 === 0 || (j * 7 + i * 13) % 29 === 0,
                    x = 560 + (j - 7.5) * z,
                    y = 510 + (i - 7.5) * z,
                    q = S.q(1, 0.3, 0.5 + (i + j) * 0.06);
                  if (q > 0) {
                    S.rr(x - 14 * q, y - 14 * q, 28 * q, 28 * q, 6);
                    S.fill(on && i !== j ? P.orange : "#EFEAF6");
                  }
                }
              S.pill("almost all zeros", 1130, 450, { size: 48, fill: P.ink, q: S.q("a", 0.5, 1) });
              S.pill("sparse", 1130, 560, { size: 48, fill: P.orange, q: S.q("a", 0.5, 2) });
            });
            if (S.on("l")) {
              [
                ["A", ["B", "C"]],
                ["B", ["A", "C"]],
                ["C", ["A", "B", "D"]],
                ["D", ["C"]],
              ].forEach(([k, l], i) => {
                const y = 290 + i * 140;
                S.circ(330, y, 50 * S.back(S.q("l", 0.4, 0.3 + i * 0.25)), P.yellow, P.ink, 6);
                S.txt(k, 330, y, { size: 44, f: S.F.h, a: S.q("l", 0.4, 0.4 + i * 0.25) });
                const q0 = S.q("l", 0.4, 0.6 + i * 0.25);
                S.poly(
                  [
                    [395, y],
                    [470, y],
                  ],
                  { q: q0 },
                );
                S.head(
                  [
                    [395, y],
                    [480, y],
                  ],
                  q0,
                  P.ink,
                  6,
                );
                l.forEach((v, j) =>
                  S.cell(v, 550 + j * 120, y, 100, 92, { q: S.q("l", 0.4, 0.8 + i * 0.25 + j * 0.12), size: 44 }),
                );
              });
              S.pill("adjacency list", 1130, 470, { size: 48, fill: P.blue, q: S.q("l", 0.5, 2.6) });
            }
          },
        },
        {
          name: "Extras",
          bg: "pink",
          t: "A few *extras*",
          dot: [1430, 745, 0.5],
          chips: [
            ["a", "weighted edge", "an edge with a number on it"],
            ["b", "self loop", "an edge from a node to itself"],
            ["w1", "multigraph", "two nodes can have several edges at once"],
          ],
          say: [
            "Three extras you will meet. [a]Edges can have weights, like how often two people talk. [b]A node can have an edge to itself, called a self loop. [c]And two nodes can have several edges at once. [w1]That is a multigraph.",
          ],
          draw(S) {
            const { P } = S,
              two = (f) => {
                const a = S.sC(-105, 0, 46, 6),
                  b = S.sC(105, 0, 46, 6);
                f(a, b);
                S.circ(-105, 0, 46, P.yellow, P.ink, 6);
                S.circ(105, 0, 46, P.yellow, P.ink, 6);
              };
            S.side(
              [
                [
                  "a",
                  "weights",
                  "how strong is the link?",
                  P.white,
                  () => {
                    two((a, b) => S.link(a, b, { w: 16, col: P.orange }));
                    S.pill("0.8", 0, -70, { size: 40, fill: P.ink });
                  },
                ],
                [
                  "b",
                  "self loop",
                  "a node linked to itself",
                  P.white,
                  () => {
                    S.circ(0, -62, 60, null, P.orange, 10);
                    S.circ(0, 20, 54, P.yellow, P.ink, 6);
                  },
                ],
                [
                  "c",
                  "multigraph",
                  "several links at once",
                  P.white,
                  () =>
                    two((a, b) =>
                      [-0.45, 0, 0.45].forEach((v) =>
                        S.link(a, b, { w: 8, bend: v, col: v < 0 ? P.orange : v > 0 ? P.ml : P.blue }),
                      ),
                    ),
                ],
              ],
              { x0: 90, x1: 1510, y: 230, h: 460 },
            );
          },
        },
        {
          name: "All in one piece?",
          bg: "blue",
          t: "Is it all *one piece?*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [
            ["a", "connected", "there is a way from every node to every other node"],
            ["b", "component", "one of the separate pieces of a graph"],
            ["w1", "strongly connected", "with arrows: there is a way from every node to every other, and back"],
          ],
          say: [
            "Last question. Is the graph in one piece? [a]If you can walk from any node to any other, it is connected. [b]If not, it falls into separate pieces, called components.",
            "[c]With arrows, there is a catch. You may walk from here to there, [d]but not back again. [w1]If you can always get back, the graph is strongly connected.",
          ],
          draw(S) {
            const { P } = S,
              c1 = S.win("b", 2);
            S.show(1, 2, () => {
              S.net(
                {
                  a: [300, 360, ""],
                  b: [260, 620, ""],
                  c: [500, 490, ""],
                  d: [790, 490, ""],
                  e: [1010, 350, ""],
                  f: [1030, 640, ""],
                },
                "a-b a-c b-c c-d d-e d-f e-f",
                {
                  r: 56,
                  col: (k) => S.mix(P.sky, "abc".includes(k) ? P.orange : P.lilac, S.q("b")),
                  dim: { "c-d": S.q("b", 0.5) * 1.25 },
                  pk: [
                    ["a-c", "a", 0.3],
                    ["c-d", "a", 1.4],
                    ["d-e", "a", 2.5],
                  ],
                },
              );
              S.pill("2 components", 650, 745, { size: 44, fill: P.ink, q: S.q("b", 0.5, 0.8) });
              S.pill("connected", 650, 745, { size: 44, fill: P.ink, q: S.q("a", 0.5, 0.5) * (1 - S.q("b", 0.3)) });
            });
            if (S.on(2)) {
              S.net(
                { a: [330, 340, "A"], b: [330, 660, "B"], c: [600, 500, "C"], d: [960, 500, "D"] },
                "a>b b>c c>a c>d",
                {
                  at: 2,
                  r: 60,
                  col: P.yellow,
                  hl: { "c>d": S.q("c") },
                  ring: { d: [P.orange, S.q("d")] },
                  pk: [["c>d", "c", 0.6]],
                },
              );
              S.pill("no way back", 980, 650, { size: 44, fill: P.orange, q: S.q("d", 0.5, 0.4) });
              S.pill("A, B, C: always a way back", 500, 765, { size: 36, fill: P.blue, q: S.q("d", 0.5, 2.4) });
            }
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A graph is a list of nodes and a list of edges. You choose what an edge means",
            "Degree counts edges. The average is 2E divided by N",
            "Store it as a table of ones and zeros, or as short lists of neighbors",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A graph is a list of nodes and a list of edges, and you choose what an edge means. [b]The degree counts the edges at a node. The average is two times the edges, divided by the nodes. [c]A computer stores a graph as a table of ones and zeros, or as short lists of neighbors.",
          ],
        },
      ],
    };
  })(),
);
