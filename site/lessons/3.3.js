(window.BUILD=window.BUILD||{})["3.3"]={"say":["We can turn a node into numbers. But sometimes the question is about the whole graph. Is this molecule poisonous? Then we need one list of numbers for all of it. Here are three ways to get it.","The first way is very simple. Make an embedding for every node, as before. Then add them all up, or take the average.","It sounds too easy, but it works surprisingly well for molecules. Lesson eight point two shows a smarter version, that adds up group by group.","In symbols: *z* sub *G* is the sum of *z* sub *v*, over every node *v* in the graph.","The second way: add one extra node, and connect it to every node of the graph. We call it a virtual node.","Now train node embeddings as usual. The extra node is in touch with everyone, so its embedding describes the whole graph. You can also connect it to only a part, to describe that part.","The third way uses random walks again, with a twist. Say a walk visits A, B, C, B, C.","Now forget the names. Only write down when you first saw each place. A is the first new place, so one. B is two. C is three. Then B again, which is two, and C again, which is three. One, two, three, two, three. This is an anonymous walk.","Another walk, C, D, B, D, B, gives exactly the same pattern. So the pattern describes the shape of the graph, and not who lives there.","Now take many walks, and count each pattern. With three stops, there are only five patterns. The share of each pattern becomes one number. Those five numbers describe the graph.","Longer walks see more, but the patterns explode. With seven stops, there are eight hundred seventy seven. To estimate all those shares well, you need about one hundred twenty two thousand five hundred walks.","Where does that number come from? There is a formula. *m* is how many walks we need. Eta is the number of patterns: eight hundred seventy seven.","Epsilon is the error we accept. Say, one tenth. Delta is the chance that the error is larger than that. Say, one in a hundred.","Put in the numbers, and out come about one hundred twenty two thousand five hundred walks. A smaller error costs a lot. Half the error needs four times the walks.","Counting is not the only way. We can also learn. Give the whole graph one list of numbers, *z* sub *G*. And give each pattern a list of its own.","Then play a guessing game. Start several walks at the same node, and hide one of them. From the other walks, and from the list of the graph, guess the hidden pattern.","Train all the lists until the guesses are good. In the end, *z* sub *G* tells you what is special about this graph.","Once you have the lists, how do you use them? For nodes, find groups of points, or train a simple model to label each point. That is node classification.","For a link, combine two lists into one. You can put them side by side, which is called concatenating. You can multiply them number by number, which is called the Hadamard product. Or add them, or measure how far apart they are.","For a graph, feed its one list to a classifier: poisonous, or not. That is graph classification.","Three ways to embed a whole graph. Add up the lists of all its nodes. It is simple, and works well. Or add one virtual node that touches everyone. Or count anonymous walks, which are patterns without names."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.4479],["b",0,0.5938]],"g1":0},{"g0":1,"cues":[["a",1,0.2564],["b",1,0.641],["c",3,0]],"g1":3},{"g0":4,"cues":[["a",4,0.3429],["w1",4,0.7524],["b",5,0],["c",5,0.663]],"g1":5},{"g0":6,"cues":[["a",6,0.6235],["b",7,0],["c",7,0.2911],["d",7,0.7679],["w1",7,0.8903],["e",8,0]],"g1":8},{"g0":9,"cues":[["a",9,0.2542],["b",9,0.5254],["c",10,0],["d",10,0.5121]],"g1":10},{"g0":11,"cues":[["a",11,0.3803],["b",11,0.5845],["c",12,0],["d",12,0.381],["e",13,0]],"g1":13},{"g0":14,"cues":[["a",14,0.35],["c",14,0.7143],["b",15,0],["d",16,0]],"g1":16},{"g0":17,"cues":[["a",17,0.3007],["w1",17,0.817],["b",18,0],["w2",18,0.1762],["w3",18,0.4493],["c",19,0],["w4",19,0.6979]],"g1":19},{"g0":20,"cues":[["a",20,0.1699],["b",20,0.4854],["c",20,0.7136]],"g1":20}],"glyphs":["M21 287Q22 293 24 303T36 341T56 388T88 425T132 442T175 435T205 417T221 395T229 376L231 369Q231 367 232 367L243 378Q303 442 384 442Q401 442 415 440T441 433T460 423T475 411T485 398T493 385T497 373T500 364T502 357L510 367Q573 442 659 442Q713 442 746 415T780 336Q780 285 742 178T704 50Q705 36 709 31T724 26Q752 26 776 56T815 138Q818 149 821 151T837 153Q857 153 857 145Q857 144 853 130Q845 101 831 73T785 17T716 -10Q669 -10 648 17T627 73Q627 92 663 193T700 345Q700 404 656 404H651Q565 404 506 303L499 291L466 157Q433 26 428 16Q415 -11 385 -11Q372 -11 364 -4T353 8T350 18Q350 29 384 161L420 307Q423 322 423 345Q423 404 379 404H374Q288 404 229 303L222 291L189 157Q156 26 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 112 181Q151 335 151 342Q154 357 154 369Q154 405 129 405Q107 405 92 377T69 316T57 280Q55 278 41 278H27Q21 284 21 287Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M109 429Q82 429 66 447T50 491Q50 562 103 614T235 666Q326 666 387 610T449 465Q449 422 429 383T381 315T301 241Q265 210 201 149L142 93L218 92Q375 92 385 97Q392 99 409 186V189H449V186Q448 183 436 95T421 3V0H50V19V31Q50 38 56 46T86 81Q115 113 136 137Q145 147 170 174T204 211T233 244T261 278T284 308T305 340T320 369T333 401T340 431T343 464Q343 527 309 573T212 619Q179 619 154 602T119 569T109 550Q109 549 114 549Q132 549 151 535T170 489Q170 464 154 447T109 429Z","M190 -22Q124 -22 76 11T27 107Q27 174 97 232L107 239L99 248Q76 273 76 304Q76 364 144 408T290 452H302Q360 452 405 421Q428 405 428 392Q428 381 417 369T391 356Q382 356 371 365T338 383T283 392Q217 392 167 368T116 308Q116 289 133 272Q142 263 145 262T157 264Q188 278 238 278H243Q308 278 308 247Q308 206 223 206Q177 206 142 219L132 212Q68 169 68 112Q68 39 201 39Q253 39 286 49T328 72T345 94T362 105Q376 103 376 88Q376 79 365 62T334 26T275 -8T190 -22Z","M180 96T180 250T205 541T266 770T353 944T444 1069T527 1150H555Q561 1144 561 1141Q561 1137 545 1120T504 1072T447 995T386 878T330 721T288 513T272 251Q272 133 280 56Q293 -87 326 -209T399 -405T475 -531T536 -609T561 -640Q561 -643 555 -649H527Q483 -612 443 -568T353 -443T266 -270T205 -41Z","M42 46H56Q95 46 103 60V68Q103 77 103 91T103 124T104 167T104 217T104 272T104 329Q104 366 104 407T104 482T104 542T103 586T103 603Q100 622 89 628T44 637H26V660Q26 683 28 683L38 684Q48 685 67 686T104 688Q121 689 141 690T171 693T182 694H185V379Q185 62 186 60Q190 52 198 49Q219 46 247 46H263V0H255L232 1Q209 2 183 2T145 3T107 3T57 1L34 0H26V46H42Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M329 409Q373 453 429 453Q459 453 472 434T485 396Q485 382 476 371T449 360Q416 360 412 390Q410 404 415 411Q415 412 416 414V415Q388 412 363 393Q355 388 355 386Q355 385 359 381T368 369T379 351T388 325T392 292Q392 230 343 187T222 143Q172 143 123 171Q112 153 112 133Q112 98 138 81Q147 75 155 75T227 73Q311 72 335 67Q396 58 431 26Q470 -13 470 -72Q470 -139 392 -175Q332 -206 250 -206Q167 -206 107 -175Q29 -140 29 -75Q29 -39 50 -15T92 18L103 24Q67 55 67 108Q67 155 96 193Q52 237 52 292Q52 355 102 398T223 442Q274 442 318 416L329 409ZM299 343Q294 371 273 387T221 404Q192 404 171 388T145 343Q142 326 142 292Q142 248 149 227T179 192Q196 182 222 182Q244 182 260 189T283 207T294 227T299 242Q302 258 302 292T299 343ZM403 -75Q403 -50 389 -34T348 -11T299 -2T245 0H218Q151 0 138 -6Q118 -15 107 -34T95 -74Q95 -84 101 -97T122 -127T170 -155T250 -167Q319 -167 361 -139T403 -75Z","M152 251Q152 646 388 850H416Q422 844 422 841Q422 837 403 816T357 753T302 649T255 482T236 250Q236 124 255 19T301 -147T356 -251T403 -315T422 -340Q422 -343 416 -349H388Q359 -325 332 -296T271 -213T212 -97T170 56T152 251Z","M21 287Q22 290 23 295T28 317T38 348T53 381T73 411T99 433T132 442Q156 442 175 435T205 417T221 395T229 376L231 369Q231 367 232 367L243 378Q304 442 382 442Q436 442 469 415T503 336V326Q503 302 439 53Q381 -182 377 -189Q364 -216 332 -216Q319 -216 310 -208T299 -186Q299 -177 358 57L420 307Q423 322 423 345Q423 404 379 404H374Q288 404 229 303L222 291L189 157Q156 26 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 114 189T154 366Q154 405 128 405Q107 405 92 377T68 316T57 280Q55 278 41 278H27Q21 284 21 287Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M305 251Q305 -145 69 -349H56Q43 -349 39 -347T35 -338Q37 -333 60 -307T108 -239T160 -136T204 27T221 250T204 473T160 636T108 740T60 807T35 839Q35 850 50 850H56H69Q197 743 256 566Q305 425 305 251Z","M195 609Q195 656 227 686T302 717Q319 716 351 709T407 697T433 690Q451 682 451 662Q451 644 438 628T403 612Q382 612 348 641T288 671T249 657T235 628Q235 584 334 463Q401 379 401 292Q401 169 340 80T205 -10H198Q127 -10 83 36T36 153Q36 286 151 382Q191 413 252 434Q252 435 245 449T230 481T214 521T201 566T195 609ZM112 130Q112 83 136 55T204 27Q233 27 256 51T291 111T309 178T316 232Q316 267 309 298T295 344T269 400L259 396Q215 381 183 342T137 256T118 179T112 130Z","M35 1138Q35 1150 51 1150H56H69Q113 1113 153 1069T243 944T330 771T391 541T416 250T391 -40T330 -270T243 -443T152 -568T69 -649H56Q43 -649 39 -647T35 -637Q65 -607 110 -548Q283 -316 316 56Q324 133 324 251Q324 368 316 445Q278 877 48 1123Q36 1137 35 1138Z","M347 338Q337 338 294 349T231 360Q211 360 197 356T174 346T162 335T155 324L153 320Q150 317 138 317Q117 317 117 325Q117 330 120 339Q133 378 163 406T229 440Q241 442 246 442Q271 442 291 425T329 392T367 375Q389 375 411 408T434 441Q435 442 449 442H462Q468 436 468 434Q468 430 463 420T449 399T432 377T418 358L411 349Q368 298 275 214T160 106L148 94L163 93Q185 93 227 82T290 71Q328 71 360 90T402 140Q406 149 409 151T424 153Q443 153 443 143Q443 138 442 134Q425 72 376 31T278 -11Q252 -11 232 6T193 40T155 57Q111 57 76 -3Q70 -11 59 -11H54H41Q35 -5 35 -2Q35 13 93 84Q132 129 225 214T340 322Q352 338 347 338Z","M50 252Q50 367 117 473T286 641T490 704Q580 704 633 653Q642 643 648 636T656 626L657 623Q660 623 684 649Q691 655 699 663T715 679T725 690L740 705H746Q760 705 760 698Q760 694 728 561Q692 422 692 421Q690 416 687 415T669 413H653Q647 419 647 422Q647 423 648 429T650 449T651 481Q651 552 619 605T510 659Q492 659 471 656T418 643T357 615T294 567T236 496T189 394T158 260Q156 242 156 221Q156 173 170 136T206 79T256 45T308 28T353 24Q407 24 452 47T514 106Q517 114 529 161T541 214Q541 222 528 224T468 227H431Q425 233 425 235T427 254Q431 267 437 273H454Q494 271 594 271Q634 271 659 271T695 272T707 272Q721 272 721 263Q721 261 719 249Q714 230 709 228Q706 227 694 227Q674 227 653 224Q646 221 643 215T629 164Q620 131 614 108Q589 6 586 3Q584 1 581 1Q571 1 553 21T530 52Q530 53 528 52T522 47Q448 -22 322 -22Q201 -22 126 55T50 252Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z","M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z","M84 250Q84 372 166 450T360 539Q361 539 377 539T419 540T469 540H568Q583 532 583 520Q583 511 570 501L466 500Q355 499 329 494Q280 482 242 458T183 409T147 354T129 306T124 272V270H568Q583 262 583 250T568 230H124V228Q124 207 134 177T167 112T231 48T328 7Q355 1 466 0H570Q583 -10 583 -20Q583 -32 568 -40H471Q464 -40 446 -40T417 -41Q262 -41 172 45Q84 127 84 250Z"],"math":{"m":{"w":14.322,"h":1.342,"d":0.742,"p":[[0,1,1,0,0,1,0,0,857],[1,1,1,1434,0,0,0,0,722],[2,1,1,3189,676,0,0,0,449],[3,1,1,2988,-720,3,0,0,428],[2,0.707,0.707,3487,-431,0,0,0,449],[-1,1,1,2888,220,0,1102.6,60,1102.6],[4,1,1,4277,0,0,0,0,561],[5,1,1,5041,0,0,0,0,263],[6,1,1,5319,0,0,0,0,471],[7,1,1,5819,0,0,0,0,485],[8,1,1,6485,0,0,0,0,422],[2,1,1,6943,0,0,0,0,449],[9,0.707,0.707,7476,413,2,0,0,503],[10,1,1,8100,0,0,0,0,694],[2,1,1,9100,0,0,0,0,449],[11,1,1,9600,0,0,0,0,305],[10,1,1,10559,0,0,0,0,694],[5,1,1,11837,0,0,0,0,263],[6,1,1,12115,0,0,0,0,471],[7,1,1,12615,0,0,0,0,485],[12,1,1,13281,0,4,0,0,451],[13,1,1,13725,0,0,0,0,416]],"b":{"0":[1490,-649,14141,1342],"1":[21,-11,857,442],"2":[7491,260,7832,725],"3":[3015,-742,3416,-268],"4":[13317,-10,13732,717],"all":[21,-742,14141,1342]}},"s":{"w":5.773,"h":0.95,"d":1.244,"p":[[14,1,1,0,0,1,0,0,468],[15,0.707,0.707,498,-150,1,0,0,760],[1,1,1,1660,0,2,0,0,722],[16,1,1,2993,0,3,0,0,1388],[17,0.707,0.707,3030,-1115,4,0,0,467],[18,0.707,0.707,3373,-1115,4,0,0,583],[15,0.707,0.707,3845,-1115,4,0,0,760],[14,1,1,4882,0,5,0,0,468],[17,0.707,0.707,5380,-150,5,0,0,467]],"b":{"1":[35,-166,1035,442],"2":[1716,133,2382,367],"3":[3048,-450,4381,950],"4":[3045,-1144,4382,-617],"5":[4917,-158,5710,442],"all":[35,-1144,5710,950]}},"$0":{"w":1.104,"h":0.442,"d":0.166,"p":[[14,1,1,0,0,0,0,0,468],[15,0.707,0.707,498,-150,0,0,0,760]],"b":{"0":[35,-166,1035,442],"all":[35,-166,1035,442]}},"$1":{"w":0.891,"h":0.442,"d":0.158,"p":[[14,1,1,0,0,0,0,0,468],[17,0.707,0.707,498,-150,0,0,0,467]],"b":{"0":[35,-158,828,442],"all":[35,-158,828,442]}},"$2":{"w":2.494,"h":0.705,"d":0.04,"p":[[17,1,1,0,0,0,0,0,467],[18,1,1,763,0,0,0,0,583],[15,1,1,1708,0,0,0,0,760]],"b":{"0":[21,-41,2468,705],"all":[21,-41,2468,705]}},"$3":{"w":1.444,"h":0.95,"d":0.45,"p":[[16,1,1,0,0,0,0,0,1388]],"b":{"0":[55,-450,1388,950],"all":[55,-450,1388,950]}},"$4":{"w":0.497,"h":0.442,"d":0.216,"p":[[9,1,1,0,0,0,0,0,503]],"b":{"0":[21,-216,503,442],"all":[21,-216,503,442]}},"$5":{"w":0.466,"h":0.452,"d":0.022,"p":[[3,1,1,0,0,0,0,0,428]],"b":{"0":[27,-22,428,452],"all":[27,-22,428,452]}},"$6":{"w":0.444,"h":0.717,"d":0.01,"p":[[12,1,1,0,0,0,0,0,451]],"b":{"0":[36,-10,451,717],"all":[36,-10,451,717]}}},"symbols":[{"m":"$0","say":"z sub G","mean":"the embedding of the whole graph: one list of numbers","col":"#7A45E6"},{"m":"$1","say":"z sub v","mean":"the embedding of one node v","col":"#E0480E"},{"m":"$2","say":"v in G","mean":"every node v of the graph G","col":"#2456F5"},{"m":"$3","say":"sum","mean":"add them all up","col":"#D42A68"},{"m":"$4","say":"eta","mean":"how many different patterns there are","col":"#2456F5"},{"m":"$5","say":"epsilon","mean":"the error we accept","col":"#E0480E"},{"m":"$6","say":"delta","mean":"the chance that the error is larger than that","col":"#7A45E6"}],"words":[{"word":"graph embedding","mean":"one list of numbers for a whole graph"},{"word":"sum pooling","mean":"adding up the lists of all nodes to get one list"},{"word":"virtual node","mean":"an extra node that is joined to every node of the graph"},{"word":"anonymous walk","mean":"a walk that only notes when each place was first seen"},{"word":"walk embedding","mean":"a learned list of numbers for one walk pattern"},{"word":"node classification","mean":"giving each node a label"},{"word":"concatenate","mean":"put two lists one after the other, to make one longer list"},{"word":"Hadamard product","mean":"multiply two lists number by number, without adding up"},{"word":"graph classification","mean":"giving a whole graph a label"}]};
LESSON(
  (() => {
    const G = { a: [230, 340, ""], b: [440, 300, ""], c: [330, 520, ""], d: [560, 500, ""], e: [430, 700, ""] },
      GE = "a-b a-c b-c b-d c-d c-e d-e",
      NV = { a: [0.6, 0.2, -0.3], b: [0.4, 0.8, 0.1], c: [0.7, 0.5, -0.2], d: [0.2, 0.6, 0.5], e: [0.1, 0.4, 0.4] };
    return {
      id: "3.3",
      tex: {
        m: "\\t1{m}\\;=\\;\\frac{2}{\\t3{\\varepsilon}^2}\\,\\Big(\\log\\big(2^{\\t2{\\eta}}-2\\big)\\;-\\;\\log\\t4{\\delta}\\Big)",
        s: "\\t1{z_G}\\;\\t2{=}\\;\\mathop{\\t3{\\sum}}\\limits_{\\t4{v\\in G}}\\;\\t5{z_v}",
      },
      symbols: [
        { tex: "z_G", col: "#7A45E6", say: "z sub G", mean: "the embedding of the whole graph: one list of numbers" },
        { tex: "z_v", col: "#E0480E", say: "z sub v", mean: "the embedding of one node v" },
        { tex: "v\\in G", col: "#2456F5", say: "v in G", mean: "every node v of the graph G" },
        { tex: "\\sum", col: "#D42A68", say: "sum", mean: "add them all up" },
        { tex: "\\eta", col: "#2456F5", say: "eta", mean: "how many different patterns there are" },
        { tex: "\\varepsilon", col: "#E0480E", say: "epsilon", mean: "the error we accept" },
        { tex: "\\delta", col: "#7A45E6", say: "delta", mean: "the chance that the error is larger than that" },
      ],
      scenes: [
        {
          name: "One list for a whole graph",
          bg: "orange",
          open: { n: "3.3", t: "Embed a|*whole graph*", sub: "From many nodes to one list of numbers", size: 112 },
          dot: [980, 725, 0.8],
          chips: [["b", "graph embedding", "one list of numbers for a whole graph"]],
          say: [
            "We can turn a node into numbers. But sometimes the question is about the whole graph. [a]Is this molecule poisonous? [b]Then we need one list of numbers for all of it. Here are three ways to get it.",
          ],
          draw(S) {
            const { P } = S,
              a = S.sC(1160, 330, 140, 6),
              b = S.sBox(1420, 330, 110, 360, 6);
            S.arrow(a, b, S.q("b", 0.5, 0.4));
            S.circ(1160, 330, 140 * S.back(S.q(1, 0.5, 0.7)), P.cream, P.ink, 6);
            S.ico("mol", 1160, 330, 90, { q: S.q(1, 0.5, 0.8) });
            S.vec([0.7, 0.3, 0.9, 0.5, 0.2, 0.6], 1420, 330, { w: 100, h: 60, q: S.q("b", 0.5, 0.8), col: P.lilac });
            S.pill("poisonous?", 1170, 520, { size: 42, fill: P.ink, q: S.q("a", 0.5, 0.3) });
          },
        },
        {
          name: "Way 1: add them up",
          bg: "paper",
          t: [[1, "Way 1: *add up* the nodes"]],
          card: [760, 215, 750, 590, "a"],
          dot: [660, 300, 0.55],
          chips: [["b", "sum pooling", "adding up the lists of all nodes to get one list"]],
          say: [
            "The first way is very simple. [a]Make an embedding for every node, as before. [b]Then add them all up, or take the average.",
            "It sounds too easy, but it works surprisingly well for molecules. Lesson eight point two shows a smarter version, that adds up group by group.",
            "[c]In symbols: {*z* sub *G*|z sub G} is the sum of {*z* sub *v*|z sub v}, over every node {*v*|v} in the graph.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("b", 1.2, 0.4),
              Y = S.lerp(510, 390, S.q("c", 0.6)),
              ks = "abcde".split(""),
              sum = [2, 2.5, 0.5].map((v) => v / 2.6);
            S.net(G, GE, { r: 58, col: P.yellow });
            ks.forEach((k, i) => {
              const e = S.q("a", 0.5, 0.4 + i * 0.18),
                x0 = 850 + i * 115,
                x = S.lerp(x0, 1080, u);
              S.fade(1 - S.cl((u - 0.75) * 5), () => S.vec(NV[k], x, Y, { w: 70, h: 74, q: e }));
            });
            S.vec(sum, 1080, Y, { w: 92, h: 92, q: S.q("b", 0.5, 1.4), col: P.lilac });
            S.pill("the whole graph", 1310, Y, { size: 36, fill: P.ml, q: S.q("b", 0.5, 2) });
            if (S.on("c"))
              S.eq("s", 1130, 665, S.fitz("s", 560, 190), {
                cols: { 1: P.ml, 3: P.mp, 4: P.mb, 5: P.mo },
                q: (k) => S.q("c", 0.5, 0.3 + k * 0.35),
              });
          },
        },
        {
          name: "Way 2: a virtual node",
          bg: "yellow",
          t: "Way 2: one *extra* node",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [["w1", "virtual node", "an extra node that is joined to every node of the graph"]],
          say: [
            "The second way: add one extra node, [a]and connect it to every node of the graph. [w1]We call it a virtual node.",
            "[b]Now train node embeddings as usual. The extra node is in touch with everyone, so its embedding describes the whole graph. [c]You can also connect it to only a part, to describe that part.",
          ],
          draw(S) {
            const { P } = S,
              N = {};
            for (const k in G) N[k] = [G[k][0] + 20, G[k][1], ""];
            N.x = [900, 500, ""];
            const q = S.q("a", 0.5);
            S.net(N, GE + " x~a x~b x~c x~d x~e", {
              r: 54,
              bend: { "x~a": -0.18, "x~b": -0.12, "x~c": 0.08, "x~e": 0.1 },
              rr: { x: 72 },
              q: (k, i) => (k === "x" ? S.q(1, 0.5, 2) : S.q(1, 0.5, 0.4 + i * 0.06)),
              eq: (e, i) => (e[0] === "x" ? S.q("a", 0.5, 0.2 + (i - 7) * 0.15) : S.q(1, 0.4, 0.7 + i * 0.04)),
              col: (k) => (k === "x" ? P.orange : P.yellow),
              hl: { "x~a": 1, "x~b": 1, "x~c": 1, "x~d": 1, "x~e": 1 },
              pk: ["a", "b", "c", "d", "e"].map((k, i) => [k + "-x", "b", 0.5 + i * 0.2]),
            });
            S.vec([0.7, 0.3, 0.9, 0.5], 1190, 500, { w: 90, h: 70, q: S.q("b", 0.5, 2.4), col: P.lilac });
            S.link(S.sC(900, 500, 72, 6), S.sBox(1190, 500, 90, 280, 6), { arrow: 1, q: S.q("b", 0.5, 2.1), w: 8 });
          },
        },
        {
          name: "Way 3: forget the names",
          bg: "lilac",
          t: "Way 3: walks *without names*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "anonymous walk", "a walk that only notes when each place was first seen"]],
          say: [
            "The third way uses random walks again, with a twist. [a]Say a walk visits A, B, C, B, C.",
            "[b]Now forget the names. Only write down when you first saw each place. [c]A is the first new place, so one. B is two. C is three. Then B again, which is two, and C again, which is three. [d]One, two, three, two, three. [w1]This is an anonymous walk.",
            "[e]Another walk, C, D, B, D, B, gives exactly the same pattern. So the pattern describes the shape of the graph, and not who lives there.",
          ],
          draw(S) {
            const { P } = S,
              C = { A: P.yellow, B: P.sky, C: P.pink, D: P.lilac },
              row = (W, D, y, cue, d2) => {
                const s = W.map((k, i) => S.sC(250 + i * 210, y, 58, 6));
                for (let i = 0; i < 4; i++)
                  S.link(s[i], s[i + 1], { arrow: 1, q: S.q(cue, 0.4, 0.5 + i * 0.45), w: 8 });
                W.forEach((k, i) => {
                  const f = S.q(d2[0], 0.45, d2[1] + i * d2[2]);
                  S.at(
                    250 + i * 210,
                    y,
                    () => {
                      S.circ(0, 0, 58, S.mix(C[k], P.orange, f), P.ink, 6);
                      S.flip(
                        [
                          [1, k],
                          [[d2[0], d2[1] + i * d2[2]], D[i]],
                        ],
                        (t) => S.txt(t, 0, 0, { size: 54, f: S.F.h, col: t === k ? P.ink : P.white }),
                      );
                    },
                    { k: S.back(S.q(cue, 0.4, 0.3 + i * 0.45)) },
                  );
                });
              };
            const Y = S.lerp(460, 360, S.q("e", 0.6));
            row(["A", "B", "C", "B", "C"], ["1", "2", "3", "2", "3"], Y, "a", ["c", 0.3, 1.6]);
            S.pill("1 2 3 2 3", 670, Y + 115, { size: 44, fill: P.ink, q: S.q("d", 0.5, 0.2) });
            if (S.on("e")) row(["C", "D", "B", "D", "B"], ["1", "2", "3", "2", "3"], 600, "e", ["e", 3.4, 0.25]);
            S.pill("same pattern", 670, 720, { size: 44, fill: P.ml, q: S.q("e", 0.5, 5) });
          },
        },
        {
          name: "Count the patterns",
          bg: "blue",
          t: "A graph as a *mix of patterns*",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          say: [
            "Now take many walks, and count each pattern. [a]With three stops, there are only five patterns. [b]The share of each pattern becomes one number. Those five numbers describe the graph.",
            "[c]Longer walks see more, but the patterns explode. With seven stops, there are eight hundred seventy seven. [d]To estimate all those shares well, you need about one hundred twenty two thousand five hundred walks.",
          ],
          draw(S) {
            const { P } = S;
            const w = S.win(1, ["c", 0.3]);
            if (w > 0)
              S.fade(w, () => {
                const T = [
                  ["1 1 1", 0.06, P.orange],
                  ["1 1 2", 0.12, P.yellow],
                  ["1 2 1", 0.27, P.pink],
                  ["1 2 2", 0.15, P.lilac],
                  ["1 2 3", 0.4, P.sky],
                ];
                S.bars(T, 690, 690, 1000, 330, { max: 0.4, q: (i) => S.q("b", 0.8, 0.2 + i * 0.15) });
                S.pill("5 patterns", 690, 275, { size: 44, fill: P.ink, q: S.q("a", 0.5, 1) });
              });
            if (S.on("c")) {
              S.lab("3 stops", 330, 400, { size: 46, col: P.mg, q: S.q("c", 0.4, 0.2) });
              S.lab("5", 330, 520, { size: 120, q: S.q("c", 0.4, 0.3) });
              S.link(
                { x: 330, y: 520, w: 220, h: 120, rad: 20 },
                { x: 850, y: 520, w: 420, h: 160, rad: 20 },
                { arrow: 1, q: S.q("c", 0.6, 2), w: 9 },
              );
              S.lab("7 stops", 850, 400, { size: 46, col: P.mg, q: S.q("c", 0.4, 2.2) });
              if (S.on("c", 2.2))
                S.lab(S.count(5, 877, "c", 1.6, 2.4), 850, 520, { size: 150, col: P.mo, q: S.q("c", 0.4, 2.3) });
              S.pill("about 122,500 walks needed", 700, 710, { size: 46, fill: P.ink, q: S.q("d", 0.5, 1) });
            }
          },
        },
        {
          name: "How many walks?",
          bg: "yellow",
          t: "How *many* walks?",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "Where does that number come from? There is a formula. [a]{*m*|m} is how many walks we need. [b]Eta is the number of patterns: eight hundred seventy seven.",
            "[c]Epsilon is the error we accept. Say, one tenth. [d]Delta is the chance that the error is larger than that. Say, one in a hundred.",
            "[e]Put in the numbers, and out come about one hundred twenty two thousand five hundred walks. A smaller error costs a lot. Half the error needs four times the walks.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("e", 0.7);
            S.read("m", {
              x: 780,
              y: S.lerp(445, 340, u),
              z: S.lerp(140, 105, u),
              b: 1480,
              cols: { 1: P.ink, 2: P.mb, 3: P.mo, 4: P.ml },
              ly: S.lerp(700, 500, u),
              st: [
                ["a", [1], "how many walks", P.ink],
                ["b", [2], "patterns: 877", P.blue],
                ["c", [3], "error: 0.1", P.orange],
                ["d", [4], "chance of more: 0.01", P.ml],
                ["e", null],
              ],
            });
            S.lab("200 × (607.9 + 4.6) ≈ 122,500", 760, 590, { size: 60, q: S.q("e", 0.5, 1) });
            S.pill("half the error = 4 times the walks", 760, 720, { size: 42, fill: P.orange, q: S.q("e", 0.5, 7) });
          },
        },
        {
          name: "Or learn the patterns",
          bg: "lilac",
          t: "Or *learn* the patterns",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["c", "walk embedding", "a learned list of numbers for one walk pattern"]],
          say: [
            "Counting is not the only way. We can also learn. [a]Give the whole graph one list of numbers, {*z* sub *G*|z sub G}. [c]And give each pattern a list of its own.",
            "[b]Then play a guessing game. Start several walks at the same node, and hide one of them. From the other walks, and from the list of the graph, guess the hidden pattern.",
            "[d]Train all the lists until the guesses are good. In the end, {*z* sub *G*|z sub G} tells you what is special about this graph.",
          ],
          draw(S) {
            const { P } = S,
              W = ["1 2 3 2", "1 2 1 2", "1 2 3 1"],
              m = S.sBox(800, 500, 230, 170, 6),
              o = S.sBox(1180, 500, 250, 100, 6);
            W.forEach((w, i) => {
              const q = S.q("c", 0.5, 0.2 + i * 0.25),
                b = S.block(w, 300, 440 + i * 130, 230, 92, { q, size: 40, col: "#FFE9A8" });
              S.vec([0.8, 0.3, 0.6], 480, 440 + i * 130, { w: 34, h: 30, q, col: P.blue });
              S.arrow(S.sBox(480, b.y, 40, 90, 6), m, S.q("b", 0.5, 2 + i * 0.2));
            });
            S.arrow(S.sBox(800, 295, 220, 60, 6), m, S.q("b", 0.5, 2.8));
            S.vec([0.9, 0.4, 0.7, 0.2], 800, 295, { dir: "h", w: 55, h: 60, q: S.q("a", 0.5, 0.2) });
            S.pill("z of the graph", 1085, 295, { size: 34, fill: P.orange, q: S.q("a", 0.5, 0.5) });
            S.arrow(m, o, S.q("b", 0.5, 4.2));
            S.mach("guess", 800, 500, 230, 170, { q: S.q(1, 0.5, 0.8) });
            S.flip(
              [
                ["b", "?"],
                [["d", 0.6], "1 2 3 3"],
              ],
              (v) =>
                S.block(v, 1180, 500, 250, 100, {
                  q: S.q("b", 0.5, 4.4),
                  size: 44,
                  col: S.mix(P.white, P.yellow, S.q("d", 0.5, 1)),
                }),
            );
            S.lab("the hidden walk", 1180, 595, { size: 34, q: S.q("b", 0.5, 4.8) });
          },
        },
        {
          name: "What to do with it",
          bg: "pink",
          t: "Now *use* the numbers",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "node classification", "giving each node a label"],
            ["w2", "concatenate", "put two lists one after the other, to make one longer list"],
            ["w3", "Hadamard product", "multiply two lists number by number, without adding up"],
            ["w4", "graph classification", "giving a whole graph a label"],
          ],
          say: [
            "Once you have the lists, how do you use them? [a]For nodes, find groups of points, or train a simple model to label each point. [w1]That is node classification.",
            "[b]For a link, combine two lists into one. [w2]You can put them side by side, which is called concatenating. [w3]You can multiply them number by number, which is called the Hadamard product. Or add them, or measure how far apart they are.",
            "[c]For a graph, feed its one list to a classifier: poisonous, or not. [w4]That is graph classification.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "nodes",
                  "find groups, give labels",
                  P.white,
                  () => {
                    [
                      [-120, -60],
                      [-70, -90],
                      [-90, -20],
                      [-140, -5],
                    ].forEach((p) => S.circ(...p, 24, P.orange, P.ink, 5));
                    [
                      [80, 40],
                      [130, 70],
                      [60, 95],
                      [140, 10],
                    ].forEach((p) => S.circ(...p, 24, P.blue, P.ink, 5));
                    S.poly(
                      [
                        [-140, 100],
                        [130, -90],
                      ],
                      { w: 7, dash: [4, 18], col: P.mg },
                    );
                  },
                ],
                [
                  "b",
                  "links",
                  "combine two lists",
                  P.white,
                  () => {
                    S.vec([0.9, 0.2, 0.6], -130, 0, { w: 62, h: 62 });
                    S.lab("+", -70, 0, { size: 60 });
                    S.vec([0.8, 0.1, 0.7], -10, 0, { w: 62, h: 62, col: P.blue });
                    S.arrow({ x: -10, y: 0, w: 70, h: 186, rad: 10 }, { x: 130, y: 0, w: 90, h: 90, rad: 20 }, 1, {
                      w: 7,
                    });
                    S.pill("?", 130, 0, { size: 50 });
                  },
                ],
                [
                  "c",
                  "graphs",
                  "poisonous, or not?",
                  P.white,
                  () => {
                    S.vec([0.7, 0.3, 0.9], -110, 0, { w: 70, h: 66, col: P.lilac });
                    S.arrow({ x: -110, y: 0, w: 76, h: 200, rad: 10 }, { x: 90, y: 0, w: 130, h: 130, rad: 60 }, 1, {
                      w: 7,
                    });
                    S.ico("flask", 95, 0, 66);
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
            "Add up the node lists: simple, and it works well",
            "Or add one virtual node that touches every node",
            "Or count anonymous walks: patterns without names",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three ways to embed a whole graph. [a]Add up the lists of all its nodes. It is simple, and works well. [b]Or add one virtual node that touches everyone. [c]Or count anonymous walks, which are patterns without names.",
          ],
        },
      ],
    };
  })(),
);
