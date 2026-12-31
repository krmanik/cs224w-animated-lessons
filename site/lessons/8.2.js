(window.BUILD=window.BUILD||{})["8.2"]={"say":["Our network gives every node an embedding. But nobody asked for embeddings. We want answers. So we need four more things: a head that makes a prediction, a true answer, a loss, and a score.","A prediction head is the last small step. It turns embeddings into an answer. For a node: multiply its embedding by one more table of weights. For an edge: take the embeddings of both ends, and combine them. For a whole graph: combine the embeddings of all its nodes, by their average, their maximum, or their sum. That is called global pooling.","For an edge, the simplest head is the dot product. Take the embedding of *u*, and the embedding of *v*, multiply place by place, and add. If they point the same way, the number is high.","One and two, with two and one: one times two, plus two times one. That is four. A high number says: this edge probably exists.","If you need more than a yes or a no, put the two embeddings side by side, and let one more layer decide.","For a whole graph, we could just add everything up. But look at this. Graph one has the numbers minus one, minus two, zero, one, and two. Graph two has ten times bigger numbers. Both sums are zero! We cannot tell the two graphs apart.","The fix: add in steps. First the group of two, then the group of three, and bend after each sum with ReLU. A negative sum becomes zero. Graph one gives three. Graph two gives thirty. Now we see the difference. This is called hierarchical pooling.","But who belongs to which group? The method DiffPool learns that too. One network makes the embeddings. A second one decides which nodes belong together.","Each group melts into one new node, and we get a smaller graph. Do it again, until a single node is left. That one speaks for the whole graph.","Now we need true answers to learn from. Sometimes people give them to us: this account is a cheat, this molecule is a good medicine. This is supervised learning.","And sometimes we have no labels. Then the graph itself can be the teacher. Hide an edge, and ask the network to find it. For a node, ask for its PageRank. For two graphs, ask if they have the same shape. This is self supervised learning.","The loss says how wrong we are. If the answer is a class, such as honest or cheat, we use the cross entropy from lesson six point two. If the answer is a number, such as a price, we use the squared error.","Take the true number, minus the guess, and square it. Add this up over all the numbers.","Here are five of them. The first is one point four, and we said zero point nine. That is zero point five off, and squared it is zero point two five. All five together give one point five eight.","A loss is for the network. For people, we want a score that is easy to read. When the answer is a number, there are two common ones.","The mean absolute error: how far off are we, on average? Our five errors are zero point five, zero point five, one, zero point two, and zero point two. The average is zero point four eight.","And the root mean squared error. Take the squared errors, average them, and take the root. One point five eight, divided by five, is zero point three two. The root is zero point five six. It is bigger, because it punishes the large mistake more.","In the end we want a score that people understand. Accuracy is the share of right answers. But it can fool you.","Take one hundred accounts, and ten of them are cheats. A lazy model says everybody is honest. It is right ninety times out of a hundred, and it never catches a single cheat!","So look closer. A better model raises twelve alarms. Eight are real cheats, and four are honest people. Two cheats got away.","That gives two better numbers. Precision asks: of all my alarms, how many were real? Eight out of twelve, sixty seven percent. Recall asks: of all the cheats, how many did I catch? Eight out of ten, eighty percent.","You can put the two together in one number, called F one. Here it is zero point seven three.","Move the bar for raising an alarm, and both numbers change. A higher bar means fewer false alarms, but more cheats get away.","So which bar is right? Let us look at all of them. For one bar, count two things. How many of the cheats do we catch? Eighty percent. And how many of the honest people do we accuse? Four out of ninety, about four percent. That gives one point.","Every other bar gives another point. Together, they draw a line, called the ROC curve. The dashed line is what a coin flip would do.","The area under the curve is one number for all bars. It is called the AUC. There is a nice way to read it. Take a random cheat, and a random honest person. How often does the cheat get the higher score? One is perfect, and one half is a coin flip.","Three things to remember. A head turns embeddings into answers, for nodes, edges, or whole graphs. The true answers come from people, or from the graph itself. Choose a loss that fits the answer, and never trust accuracy alone."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.4921]],"g1":0},{"g0":1,"cues":[["w1",1,0],["a",1,0.2261],["b",1,0.4145],["c",1,0.6029],["w2",1,0.913]],"g1":1},{"g0":2,"cues":[["w1",2,0.0718],["a",2,0.2818],["b",2,0.4199],["c",3,0],["d",4,0],["w2",4,0.3558]],"g1":4},{"g0":5,"cues":[["a",5,0.2991],["b",5,0.7607],["c",6,0],["d",6,0.5528],["w1",6,0.8537]],"g1":6},{"g0":7,"cues":[["w1",7,0.2105],["a",7,0.4539],["b",7,0.6776],["c",8,0],["d",8,0.4507]],"g1":8},{"g0":9,"cues":[["a",9,0.2484],["w1",9,0.8261],["b",10,0],["w2",10,0.8608]],"g1":10},{"g0":11,"cues":[["w1",11,0.4069],["w2",11,0.8775],["a",12,0],["b",12,0.6207],["c",13,0]],"g1":13},{"g0":14,"cues":[["a",15,0],["b",16,0]],"g1":16},{"g0":17,"cues":[["w1",17,0.4595],["a",18,0],["b",19,0],["w2",19,0.4274],["w3",19,0.6129],["w4",19,0.8387]],"g1":19},{"g0":20,"cues":[["a",20,0.1449],["b",20,0.5935],["c",21,0],["w1",21,0.3152],["d",22,0]],"g1":22},{"g0":23,"cues":[["a",23,0.2099],["b",24,0],["c",25,0]],"g1":25},{"g0":26,"cues":[["a",26,0.1145],["b",26,0.4361],["c",26,0.7048]],"g1":26}],"glyphs":["M130 622Q123 629 119 631T103 634T60 637H27V683H202H236H300Q376 683 417 677T500 648Q595 600 609 517Q610 512 610 501Q610 468 594 439T556 392T511 361T472 343L456 338Q459 335 467 332Q497 316 516 298T545 254T559 211T568 155T578 94Q588 46 602 31T640 16H645Q660 16 674 32T692 87Q692 98 696 101T712 105T728 103T732 90Q732 59 716 27T672 -16Q656 -22 630 -22Q481 -16 458 90Q456 101 456 163T449 246Q430 304 373 320L363 322L297 323H231V192L232 61Q238 51 249 49T301 46H334V0H323Q302 3 181 3Q59 3 38 0H27V46H60Q102 47 111 49T130 61V622ZM491 499V509Q491 527 490 539T481 570T462 601T424 623T362 636Q360 636 340 636T304 637H283Q238 637 234 628Q231 624 231 492V360H289Q390 360 434 378T489 456Q491 467 491 499Z","M132 622Q125 629 121 631T105 634T62 637H29V683H135Q221 683 232 682T249 675Q250 674 354 398L458 124L562 398Q666 674 668 675Q671 681 683 682T781 683H887V637H854Q814 636 803 634T785 622V61Q791 51 802 49T854 46H887V0H876Q855 3 736 3Q605 3 596 0H585V46H618Q660 47 669 49T688 61V347Q688 424 688 461T688 546T688 613L687 632Q454 14 450 7Q446 1 430 1T410 7Q409 9 292 316L176 624V606Q175 588 175 543T175 463T175 356L176 86Q187 50 261 46H278V0H269Q254 3 154 3Q52 3 37 0H29V46H46Q78 48 98 56T122 69T132 86V622Z","M55 507Q55 590 112 647T243 704H257Q342 704 405 641L426 672Q431 679 436 687T446 700L449 704Q450 704 453 704T459 705H463Q466 705 472 699V462L466 456H448Q437 456 435 459T430 479Q413 605 329 646Q292 662 254 662Q201 662 168 626T135 542Q135 508 152 480T200 435Q210 431 286 412T370 389Q427 367 463 314T500 191Q500 110 448 45T301 -21Q245 -21 201 -4T140 27L122 41Q118 36 107 21T87 -7T78 -21Q76 -22 68 -22H64Q61 -22 55 -16V101Q55 220 56 222Q58 227 76 227H89Q95 221 95 214Q95 182 105 151T139 90T205 42T305 24Q352 24 386 62T420 155Q420 198 398 233T340 281Q284 295 266 300Q261 301 239 306T206 314T174 325T141 343T112 367T85 402Q55 451 55 507Z","M128 619Q121 626 117 628T101 631T58 634H25V680H597V676Q599 670 611 560T625 444V440H585V444Q584 447 582 465Q578 500 570 526T553 571T528 601T498 619T457 629T411 633T353 634Q266 634 251 633T233 622Q233 622 233 621Q232 619 232 497V376H286Q359 378 377 385Q413 401 416 469Q416 471 416 473V493H456V213H416V233Q415 268 408 288T383 317T349 328T297 330Q290 330 286 330H232V196V114Q232 57 237 52Q243 47 289 47H340H391Q428 47 452 50T505 62T552 92T584 146Q594 172 599 200T607 247T612 270V273H652V270Q651 267 632 137T610 3V0H25V46H58Q100 47 109 49T128 61V619Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M234 637Q231 637 226 637Q201 637 196 638T191 649Q191 676 202 682Q204 683 299 683Q376 683 387 683T401 677Q612 181 616 168L670 381Q723 592 723 606Q723 633 659 637Q635 637 635 648Q635 650 637 660Q641 676 643 679T653 683Q656 683 684 682T767 680Q817 680 843 681T873 682Q888 682 888 672Q888 650 880 642Q878 637 858 637Q787 633 769 597L620 7Q618 0 599 0Q585 0 582 2Q579 5 453 305L326 604L261 344Q196 88 196 79Q201 46 268 46H278Q284 41 284 38T282 19Q278 6 272 0H259Q228 2 151 2Q123 2 100 2T63 2T46 1Q31 1 31 10Q31 14 34 26T39 40Q41 46 62 46Q130 49 150 85Q154 91 221 362L289 634Q287 635 234 637Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M21 287Q21 301 36 335T84 406T158 442Q199 442 224 419T250 355Q248 336 247 334Q247 331 231 288T198 191T182 105Q182 62 196 45T238 27Q261 27 281 38T312 61T339 94Q339 95 344 114T358 173T377 247Q415 397 419 404Q432 431 462 431Q475 431 483 424T494 412T496 403Q496 390 447 193T391 -23Q363 -106 294 -155T156 -205Q111 -205 77 -183T43 -117Q43 -95 50 -80T69 -58T89 -48T106 -45Q150 -45 150 -87Q150 -107 138 -122T115 -142T102 -147L99 -148Q101 -153 118 -160T152 -167H160Q177 -167 186 -165Q219 -156 247 -127T290 -65T313 -9T321 21L315 17Q309 13 296 6T270 -6Q250 -11 231 -11Q185 -11 150 11T104 82Q103 89 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M112 560L249 694L257 686Q387 562 387 560L361 531Q359 532 303 581L250 627L195 580Q182 569 169 557T148 538L140 532Q138 530 125 546L112 560Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M109 429Q82 429 66 447T50 491Q50 562 103 614T235 666Q326 666 387 610T449 465Q449 422 429 383T381 315T301 241Q265 210 201 149L142 93L218 92Q375 92 385 97Q392 99 409 186V189H449V186Q448 183 436 95T421 3V0H50V19V31Q50 38 56 46T86 81Q115 113 136 137Q145 147 170 174T204 211T233 244T261 278T284 308T305 340T320 369T333 401T340 431T343 464Q343 527 309 573T212 619Q179 619 154 602T119 569T109 550Q109 549 114 549Q132 549 151 535T170 489Q170 464 154 447T109 429Z","M424 -948Q422 -947 313 -434T202 80L170 31Q165 24 157 10Q137 -21 137 -21Q131 -16 124 -8L111 5L264 248L473 -720Q473 -717 727 359T983 1440Q989 1450 1001 1450Q1007 1450 1013 1445T1020 1433Q1020 1425 742 244T460 -941Q458 -950 439 -950H436Q424 -950 424 -948Z","M255 0Q240 3 140 3Q48 3 39 0H32V46H47Q119 49 139 88Q140 91 192 245T295 553T348 708Q351 716 366 716H376Q396 715 400 709Q402 707 508 390L617 67Q624 54 636 51T687 46H717V0H708Q699 3 581 3Q458 3 437 0H427V46H440Q510 46 510 64Q510 66 486 138L462 209H229L209 150Q189 91 189 85Q189 72 209 59T259 46H264V0H255ZM447 255L345 557L244 256Q244 255 345 255H447Z","M139 -249H137Q125 -249 119 -235V251L120 737Q130 750 139 750Q152 750 159 735V-235Q151 -249 141 -249H139Z","M21 287Q21 295 30 318T55 370T99 420T158 442Q204 442 227 417T250 358Q250 340 216 246T182 105Q182 62 196 45T238 27T291 44T328 78L339 95Q341 99 377 247Q407 367 413 387T427 416Q444 431 463 431Q480 431 488 421T496 402L420 84Q419 79 419 68Q419 43 426 35T447 26Q469 29 482 57T512 145Q514 153 532 153Q551 153 551 144Q550 139 549 130T540 98T523 55T498 17T462 -8Q454 -10 438 -10Q372 -10 347 46Q345 45 336 36T318 21T296 6T267 -6T233 -11Q189 -11 155 7Q103 38 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z","M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z","M137 683Q138 683 209 688T282 694Q294 694 294 685Q294 674 258 534Q220 386 220 383Q220 381 227 388Q288 442 357 442Q411 442 444 415T478 336Q478 285 440 178T402 50Q403 36 407 31T422 26Q450 26 474 56T513 138Q516 149 519 151T535 153Q555 153 555 145Q555 144 551 130Q535 71 500 33Q466 -10 419 -10H414Q367 -10 346 17T325 74Q325 90 361 192T398 345Q398 404 354 404H349Q266 404 205 306L198 293L164 158Q132 28 127 16Q114 -11 83 -11Q69 -11 59 -2T48 16Q48 30 121 320L195 616Q195 629 188 632T149 637H128Q122 643 122 645T124 664Q129 683 137 683Z","M55 642T55 648T59 659T66 666T71 668H708Q723 660 723 648T708 628H409V15Q402 2 391 0Q387 0 384 1T379 3T375 6T373 9T371 13T369 16V628H71Q70 628 67 630T59 637Z","M42 46H56Q95 46 103 60V68Q103 77 103 91T103 124T104 167T104 217T104 272T104 329Q104 366 104 407T104 482T104 542T103 586T103 603Q100 622 89 628T44 637H26V660Q26 683 28 683L38 684Q48 685 67 686T104 688Q121 689 141 690T171 693T182 694H185V379Q185 62 186 60Q190 52 198 49Q219 46 247 46H263V0H255L232 1Q209 2 183 2T145 3T107 3T57 1L34 0H26V46H42Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M295 316Q295 356 268 385T190 414Q154 414 128 401Q98 382 98 349Q97 344 98 336T114 312T157 287Q175 282 201 278T245 269T277 256Q294 248 310 236T342 195T359 133Q359 71 321 31T198 -10H190Q138 -10 94 26L86 19L77 10Q71 4 65 -1L54 -11H46H42Q39 -11 33 -5V74V132Q33 153 35 157T45 162H54Q66 162 70 158T75 146T82 119T101 77Q136 26 198 26Q295 26 295 104Q295 133 277 151Q257 175 194 187T111 210Q75 227 54 256T33 318Q33 357 50 384T93 424T143 442T187 447H198Q238 447 268 432L283 424L292 431Q302 440 314 448H322H326Q329 448 335 442V310L329 304H301Q295 310 295 316Z","M184 600Q184 624 203 642T247 661Q265 661 277 649T290 619Q290 596 270 577T226 557Q211 557 198 567T184 600ZM21 287Q21 295 30 318T54 369T98 420T158 442Q197 442 223 419T250 357Q250 340 236 301T196 196T154 83Q149 61 149 51Q149 26 166 26Q175 26 185 29T208 43T235 78T260 137Q263 149 265 151T282 153Q302 153 302 143Q302 135 293 112T268 61T223 11T161 -11Q129 -11 102 10T74 74Q74 91 79 106T122 220Q160 321 166 341T173 380Q173 404 156 404H154Q124 404 99 371T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Z","M152 251Q152 646 388 850H416Q422 844 422 841Q422 837 403 816T357 753T302 649T255 482T236 250Q236 124 255 19T301 -147T356 -251T403 -315T422 -340Q422 -343 416 -349H388Q359 -325 332 -296T271 -213T212 -97T170 56T152 251Z","M305 251Q305 -145 69 -349H56Q43 -349 39 -347T35 -338Q37 -333 60 -307T108 -239T160 -136T204 27T221 250T204 473T160 636T108 740T60 807T35 839Q35 850 50 850H56H69Q197 743 256 566Q305 425 305 251Z","M287 628Q287 635 230 637Q206 637 199 638T192 648Q192 649 194 659Q200 679 203 681T397 683Q587 682 600 680Q664 669 707 631T751 530Q751 453 685 389Q616 321 507 303Q500 302 402 301H307L277 182Q247 66 247 59Q247 55 248 54T255 50T272 48T305 46H336Q342 37 342 35Q342 19 335 5Q330 0 319 0Q316 0 282 1T182 2Q120 2 87 2T51 1Q33 1 33 11Q33 13 36 25Q40 41 44 43T67 46Q94 46 127 49Q141 52 146 61Q149 65 218 339T287 628ZM645 554Q645 567 643 575T634 597T609 619T560 635Q553 636 480 637Q463 637 445 637T416 636T404 636Q391 635 386 627Q384 621 367 550T332 412T314 344Q314 342 395 342H407H430Q542 342 590 392Q617 419 631 471T645 554Z","M40 437Q21 437 21 445Q21 450 37 501T71 602L88 651Q93 669 101 677H569H659Q691 677 697 676T704 667Q704 661 687 553T668 444Q668 437 649 437Q640 437 637 437T631 442L629 445Q629 451 635 490T641 551Q641 586 628 604T573 629Q568 630 515 631Q469 631 457 630T439 622Q438 621 368 343T298 60Q298 48 386 46Q418 46 427 45T436 36Q436 31 433 22Q429 4 424 1L422 0Q419 0 415 0Q410 0 363 1T228 2Q99 2 64 0H49Q43 6 43 9T45 27Q49 40 55 46H83H94Q174 46 189 55Q190 56 191 56Q196 59 201 76T241 233Q258 301 269 344Q339 619 339 625Q339 630 310 630H279Q212 630 191 624Q146 614 121 583T67 467Q60 445 57 441T43 437H40Z","M56 237T56 250T70 270H369V420L370 570Q380 583 389 583Q402 583 409 568V270H707Q722 262 722 250T707 230H409V-68Q401 -82 391 -82H389H387Q375 -82 369 -68V230H70Q56 237 56 250Z","M48 1Q31 1 31 11Q31 13 34 25Q38 41 42 43T65 46Q92 46 125 49Q139 52 144 61Q146 66 215 342T285 622Q285 629 281 629Q273 632 228 634H197Q191 640 191 642T193 659Q197 676 203 680H742Q749 676 749 669Q749 664 736 557T722 447Q720 440 702 440H690Q683 445 683 453Q683 454 686 477T689 530Q689 560 682 579T663 610T626 626T575 633T503 634H480Q398 633 393 631Q388 629 386 623Q385 622 352 492L320 363H375Q378 363 398 363T426 364T448 367T472 374T489 386Q502 398 511 419T524 457T529 475Q532 480 548 480H560Q567 475 567 470Q567 467 536 339T502 207Q500 200 482 200H470Q463 206 463 212Q463 215 468 234T473 274Q473 303 453 310T364 317H309L277 190Q245 66 245 60Q245 46 334 46H359Q365 40 365 39T363 19Q359 6 353 0H336Q295 2 185 2Q120 2 86 2T48 1Z","M230 637Q203 637 198 638T193 649Q193 676 204 682Q206 683 378 683Q550 682 564 680Q620 672 658 652T712 606T733 563T739 529Q739 484 710 445T643 385T576 351T538 338L545 333Q612 295 612 223Q612 212 607 162T602 80V71Q602 53 603 43T614 25T640 16Q668 16 686 38T712 85Q717 99 720 102T735 105Q755 105 755 93Q755 75 731 36Q693 -21 641 -21H632Q571 -21 531 4T487 82Q487 109 502 166T517 239Q517 290 474 313Q459 320 449 321T378 323H309L277 193Q244 61 244 59Q244 55 245 54T252 50T269 48T302 46H333Q339 38 339 37T336 19Q332 6 326 0H311Q275 2 180 2Q146 2 117 2T71 2T50 1Q33 1 33 10Q33 12 36 24Q41 43 46 45Q50 46 61 46H67Q94 46 127 49Q141 52 146 61Q149 65 218 339T287 628Q287 635 230 637ZM630 554Q630 586 609 608T523 636Q521 636 500 636T462 637H440Q393 637 386 627Q385 624 352 494T319 361Q319 360 388 360Q466 361 492 367Q556 377 592 426Q608 449 619 486T630 554Z"],"math":{"rm":{"w":12.489,"h":1.703,"d":0.757,"p":[[0,1,1,0,0,1,0,0,732],[1,1,1,736,0,1,0,0,887],[2,1,1,1653,0,1,0,0,500],[3,1,1,2209,0,1,0,0,652],[4,1,1,3446,0,0,0,0,722],[5,1,1,6214,676,3,0,0,427],[6,1,1,6020,-686,3,0,0,888],[-1,1,1,5920,220,3,1088,60,1088],[7,1,1,7461,0,4,0,0,1388],[8,1,1,9072,0,4,0,0,333],[9,1,1,9461,0,4,0,0,496],[10,1,1,10174,0,4,0,0,694],[9,1,1,11174,0,4,0,0,496],[11,1,1,11224,16,4,0,0,387],[12,1,1,11664,0,4,0,0,294],[13,0.707,0.707,12086,289,4,0,0,449],[14,1,1,4780,193,0,0,0,1020],[-1,1,1,5800,1583,0,6689.7,60,6689.7]],"b":{"0":[3502,-757,12489,1643],"1":[27,-22,2861,705],"3":[5920,-686,7008,1342],"4":[7516,-450,12403,950],"all":[27,-757,12489,1643]}},"ma":{"w":10.435,"h":1.342,"d":0.686,"p":[[1,1,1,0,0,1,0,0,887],[15,1,1,917,0,1,0,0,717],[3,1,1,1667,0,1,0,0,652],[4,1,1,2904,0,0,0,0,722],[5,1,1,4652,676,3,0,0,427],[6,1,1,4458,-686,3,0,0,888],[-1,1,1,4358,220,3,1088,60,1088],[7,1,1,5899,0,4,0,0,1388],[16,1,1,7677,0,4,0,0,159],[9,1,1,7955,0,4,0,0,496],[10,1,1,8667,0,4,0,0,694],[9,1,1,9667,0,4,0,0,496],[11,1,1,9718,16,4,0,0,387],[16,1,1,10157,0,4,0,0,159]],"b":{"0":[2960,133,3626,367],"1":[29,0,2319,716],"3":[4358,-686,5446,1342],"4":[5954,-450,10316,950],"all":[29,-686,10316,1342]}},"h":{"w":5.588,"h":0.885,"d":0.255,"p":[[9,1,1,0,0,1,0,0,496],[11,1,1,51,16,1,0,0,387],[17,0.707,0.707,523,-150,1,0,0,551],[18,0.707,0.707,927,-150,1,0,0,467],[4,1,1,1876,0,2,0,0,722],[19,1,1,3210,0,3,0,0,555],[20,0.707,0.707,3819,413,3,0,0,723],[17,0.707,0.707,3819,-247,3,0,0,551],[19,1,1,4586,0,4,0,0,555],[18,0.707,0.707,5195,-150,4,0,0,467]],"b":{"1":[21,-205,1258,710],"2":[1932,133,2598,367],"3":[3258,-255,4330,885],"4":[4634,-158,5525,694],"all":[21,-255,5525,885]}},"l":{"w":9.553,"h":1.048,"d":1.192,"p":[[21,1,1,0,0,1,0,0,263],[22,1,1,278,0,1,0,0,471],[23,1,1,778,0,1,0,0,359],[23,1,1,1172,0,1,0,0,359],[4,1,1,2122,0,2,0,0,722],[7,1,1,3456,0,3,0,0,1388],[24,0.707,0.707,4056,-1084,3,0,0,302],[25,1,1,5344,0,4,0,0,422],[9,1,1,5802,0,4,0,0,496],[24,0.707,0.707,6325,-150,4,0,0,302],[10,1,1,6841,0,4,0,0,694],[9,1,1,7842,0,4,0,0,496],[11,1,1,7892,16,4,0,0,387],[24,0.707,0.707,8365,-150,4,0,0,302],[26,1,1,8659,0,4,0,0,305],[13,0.707,0.707,9150,577,4,0,0,449]],"b":{"1":[26,-11,1531,694],"2":[2178,133,2844,367],"3":[3511,-1092,4844,950],"4":[5496,-349,9467,1047],"all":[26,-1092,9467,1047]}},"p":{"w":16.661,"h":1.359,"d":0.768,"p":[[27,1,1,0,0,1,0,0,751],[4,1,1,1029,0,2,0,0,722],[28,1,1,3944,676,3,0,0,704],[27,1,1,4648,676,3,0,0,751],[28,1,1,2305,-686,3,0,0,704],[27,1,1,3009,-686,3,0,0,751],[29,1,1,4260,-686,2,0,0,722],[30,1,1,5538,-686,4,0,0,749],[27,1,1,6287,-686,4,0,0,751],[-1,1,1,2205,220,0,4933.4,60,4933.4],[31,1,1,9258,0,5,0,0,755],[4,1,1,10295,0,2,0,0,722],[28,1,1,13278,676,3,0,0,704],[27,1,1,13982,676,3,0,0,751],[28,1,1,11571,-686,3,0,0,704],[27,1,1,12275,-686,3,0,0,751],[29,1,1,13526,-686,2,0,0,722],[30,1,1,14804,-686,6,0,0,749],[6,1,1,15553,-686,6,0,0,888],[-1,1,1,11471,220,0,5070.4,60,5070.4]],"b":{"0":[2205,220,16541,280],"1":[33,0,751,683],"2":[1085,-768,14248,367],"3":[2326,-686,14733,1359],"4":[5569,-686,7038,-3],"5":[9291,-21,10013,683],"6":[14835,-686,16441,-3],"all":[33,-768,16541,1359]}},"$0":{"w":1.002,"h":0.694,"d":0.158,"p":[[19,1,1,0,0,0,0,0,555],[18,0.707,0.707,609,-150,0,0,0,467]],"b":{"0":[48,-158,939,694],"all":[48,-158,939,694]}},"$1":{"w":0.49,"h":0.81,"d":0.205,"p":[[9,1,1,0,0,0,0,0,496],[11,1,1,51,16,0,0,0,387]],"b":{"0":[21,-205,496,710],"all":[21,-205,496,710]}},"$2":{"w":0.49,"h":0.442,"d":0.205,"p":[[9,1,1,0,0,0,0,0,496]],"b":{"0":[21,-205,496,442],"all":[21,-205,496,442]}},"$3":{"w":1.455,"h":0.683,"d":0,"p":[[28,1,1,0,0,0,0,0,704],[27,1,1,704,0,0,0,0,751]],"b":{"0":[21,0,1455,683],"all":[21,0,1455,683]}},"$4":{"w":1.5,"h":0.683,"d":0,"p":[[30,1,1,0,0,0,0,0,749],[27,1,1,749,0,0,0,0,751]],"b":{"0":[31,0,1500,683],"all":[31,0,1500,683]}},"$5":{"w":1.637,"h":0.683,"d":0,"p":[[30,1,1,0,0,0,0,0,749],[6,1,1,749,0,0,0,0,888]],"b":{"0":[31,0,1637,683],"all":[31,0,1637,683]}},"$6":{"w":0.888,"h":0.683,"d":0,"p":[[6,1,1,0,0,0,0,0,888]],"b":{"0":[31,0,888,683],"all":[31,0,888,683]}}},"symbols":[{"m":"$0","say":"h sub v","mean":"the final embedding of node v","col":"#2456F5"},{"m":"$1","say":"y hat","mean":"what the model predicts. The hat means: a guess","col":"#E0480E"},{"m":"$2","say":"y","mean":"the true answer","col":"#D42A68"},{"m":"$3","say":"true positives","mean":"cheats that we caught","col":"#2456F5"},{"m":"$4","say":"false positives","mean":"honest people that we accused by mistake","col":"#D42A68"},{"m":"$5","say":"false negatives","mean":"cheats that we missed","col":"#AD6500"},{"m":"$6","say":"N","mean":"how many answers we check","col":"#2456F5"}],"words":[{"word":"prediction head","mean":"the last small step that turns embeddings into an answer"},{"word":"global pooling","mean":"one list for the whole graph: the mean, maximum or sum of all nodes"},{"word":"dot product head","mean":"score an edge by the dot product of its two ends"},{"word":"concatenation head","mean":"put both ends side by side, and let a layer decide"},{"word":"hierarchical pooling","mean":"pool in steps, group by group"},{"word":"DiffPool","mean":"a network that learns which nodes to melt together"},{"word":"supervised learning","mean":"the right answers come from people"},{"word":"self-supervised learning","mean":"the right answers come from the graph itself"},{"word":"cross entropy","mean":"the loss for labels: minus the logarithm of the chance of the right one"},{"word":"squared error (MSE)","mean":"the loss for numbers: the difference, squared"},{"word":"MAE","mean":"mean absolute error: the average size of the errors"},{"word":"RMSE","mean":"root mean squared error: the root of the average squared error"},{"word":"accuracy","mean":"the share of right answers"},{"word":"true positive","mean":"a real cheat that was found. Also TP"},{"word":"false positive","mean":"an honest person who was accused. Also FP"},{"word":"false negative","mean":"a cheat who was missed. Also FN"},{"word":"precision","mean":"of all alarms, how many were real"},{"word":"recall","mean":"of all real cases, how many were found"},{"word":"F1 score","mean":"precision and recall together in one number"},{"word":"ROC curve","mean":"for every bar: how many cheats you catch, and how many honest people you accuse"},{"word":"AUC","mean":"the area under the ROC curve: 1 is perfect, 0.5 is a coin flip"}]};
LESSON(
  (() => {
    return {
      id: "8.2",
      tex: {
        rm: "\\t1{\\mathrm{RMSE}}\\;=\\;\\sqrt{\\t3{\\frac{1}{N}}\\,\\t4{\\sum\\,(y-\\hat{y})^2}}",
        ma: "\\t1{\\mathrm{MAE}}\\;=\\;\\t3{\\frac{1}{N}}\\,\\t4{\\sum\\,|y-\\hat{y}|}",

        h: "\\t1{\\hat{y}_{uv}}\\;\\t2{=}\\;\\t3{h_u^{\\top}}\\,\\t4{h_v}",
        l: "\\t1{\\mathrm{loss}}\\;\\t2{=}\\;\\t3{\\sum_i}\\;\\t4{\\big(y_i-\\hat{y}_i\\big)^2}",
        p: "\\t1{P}\\t2{=}\\frac{\\t3{TP}}{\\t3{TP}\\;\\t2{+}\\;\\t4{FP}}\\qquad\\t5{R}\\t2{=}\\frac{\\t3{TP}}{\\t3{TP}\\;\\t2{+}\\;\\t6{FN}}",
      },
      symbols: [
        { tex: "h_v", col: "#2456F5", say: "h sub v", mean: "the final embedding of node v" },
        { tex: "\\hat{y}", col: "#E0480E", say: "y hat", mean: "what the model predicts. The hat means: a guess" },
        { tex: "y", col: "#D42A68", say: "y", mean: "the true answer" },
        { tex: "TP", col: "#2456F5", say: "true positives", mean: "cheats that we caught" },
        { tex: "FP", col: "#D42A68", say: "false positives", mean: "honest people that we accused by mistake" },
        { tex: "FN", col: "#AD6500", say: "false negatives", mean: "cheats that we missed" },
        { tex: "N", col: "#2456F5", say: "N", mean: "how many answers we check" },
      ],
      scenes: [
        {
          name: "From embedding to answer",
          bg: "orange",
          open: { n: "8.2", t: "Training|*a GNN*", sub: "From embeddings to answers, and back", size: 130 },
          dot: [985, 720, 0.8],
          say: [
            "Our network gives every node an embedding. But nobody asked for embeddings. We want answers. [a]So we need four more things: a head that makes a prediction, a true answer, a loss, and a score.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["head", P.yellow],
              ["true answer", P.pink],
              ["loss", P.lilac],
              ["score", P.sky],
            ].forEach(([t, c], i) => {
              const y = 240 + i * 135,
                q = S.q("a", 0.5, 1 + i * 0.75);
              if (i) S.link(S.sBox(1290, y - 135, 340, 92, 6), S.sBox(1290, y, 340, 92, 6), { w: 9, col: P.cream, q });
              S.block(t, 1290, y, 340, 92, { col: c, q, size: 46 });
            });
          },
        },
        {
          name: "Three kinds of heads",
          bg: "yellow",
          t: "Three kinds of *heads*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "prediction head", "the last small step that turns embeddings into an answer"],
            ["w2", "global pooling", "one list for the whole graph: the mean, maximum or sum of all nodes"],
          ],
          say: [
            "[w1]A prediction head is the last small step. It turns embeddings into an answer. [a]For a node: multiply its embedding by one more table of weights. [b]For an edge: take the embeddings of both ends, and combine them. [c]For a whole graph: combine the embeddings of all its nodes, by their average, their maximum, or their sum. [w2]That is called global pooling.",
          ],
          draw(S) {
            const { P } = S,
              w = (x, y, c) => S.vec([0.8, 0.4, 0.6], x, y, { w: 44, h: 44, col: c });
            S.side(
              [
                [
                  "a",
                  "node head",
                  "one embedding in",
                  P.white,
                  () => {
                    w(-90, 0, P.orange);
                    S.arrow(S.sBox(-90, 0, 44, 132, 5), S.sC(80, 0, 54, 6), 1);
                    S.circ(80, 0, 54, P.yellow, P.ink, 6);
                    S.txt("?", 80, 2, { size: 60, f: S.F.h });
                  },
                ],
                [
                  "b",
                  "edge head",
                  "two embeddings in",
                  P.white,
                  () => {
                    w(-140, 0, P.orange);
                    w(140, 0, P.blue);
                    S.link(S.sBox(-140, 0, 44, 132, 5), S.sBox(140, 0, 44, 132, 5), { dash: [3, 18], w: 9 });
                    S.circ(0, 0, 46, P.yellow, P.ink, 6);
                    S.txt("?", 0, 2, { size: 52, f: S.F.h });
                  },
                ],
                [
                  "c",
                  "graph head",
                  "all of them in",
                  P.white,
                  () => {
                    [P.orange, P.blue, P.ml, P.mp].forEach((c, i) => w(-170 + i * 56, 0, c));
                    S.arrow({ x: -86, y: 0, w: 222, h: 140, rad: 10 }, S.sC(135, 0, 46, 6), 1);
                    S.circ(135, 0, 46, P.yellow, P.ink, 6);
                    S.txt("?", 135, 2, { size: 52, f: S.F.h });
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "The edge head",
          bg: "blue",
          t: "Two nodes, *one number*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "dot product head", "score an edge by the dot product of its two ends"],
            ["w2", "concatenation head", "put both ends side by side, and let a layer decide"],
          ],
          say: [
            "For an edge, [w1]the simplest head is the dot product. [a]Take the embedding of {*u*|u}, [b]and the embedding of {*v*|v}, multiply place by place, and add. If they point the same way, the number is high.",
            "[c]One and two, with two and one: one times two, plus two times one. That is four. A high number says: this edge probably exists.",
            "[d]If you need more than a yes or a no, [w2]put the two embeddings side by side, and let one more layer decide.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("h", {
              x: 750,
              y: S.lerp(440, 330, u),
              z: S.lerp(200, 150, u),
              ly: S.lerp(660, 480, u),
              cols: { 1: P.mo, 3: P.mb, 4: P.ml },
              st: [
                ["a", [3], "one end", P.blue],
                ["b", [4], "the other end", P.ml],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              S.vec([0.4, 0.9], 330, 600, { w: 80, h: 80, num: ["1", "2"], col: P.blue, q: S.q("c", 0.4, 0.4) });
              S.lab("·", 415, 600, { size: 80, q: S.q("c", 0.4, 0.8) });
              S.vec([0.9, 0.4], 500, 600, { w: 80, h: 80, num: ["2", "1"], col: P.lilac, q: S.q("c", 0.4, 1) });
              S.lab("=  1 × 2 + 2 × 1  =", 770, 600, { size: 50, q: S.q("c", 0.4, 3) });
              S.pill("4", 1010, 600, { size: 60, q: S.q("c", 0.5, 6) });
              S.pill("or side by side, plus a layer", 620, 745, { size: 38, fill: P.ink, q: S.q("d", 0.5, 1.5) });
            }
          },
        },
        {
          name: "The trap of adding up",
          bg: "pink",
          t: "A *trap* with whole graphs",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "hierarchical pooling", "pool in steps, group by group"]],
          say: [
            "For a whole graph, we could just add everything up. But look at this. [a]Graph one has the numbers minus one, minus two, zero, one, and two. Graph two has ten times bigger numbers. [b]Both sums are zero! We cannot tell the two graphs apart.",
            "[c]The fix: add in steps. First the group of two, then the group of three, and bend after each sum with ReLU. A negative sum becomes zero. [d]Graph one gives three. Graph two gives thirty. Now we see the difference. [w1]This is called hierarchical pooling.",
          ],
          draw(S) {
            const { P } = S,
              g = (v, y, r, c) => {
                v.forEach((n, i) => {
                  const x = 190 + i * 112 + (i > 1 ? S.q("c", 0.6, 0.6) * 46 : 0);
                  S.circ(x, y, 46 * S.back(S.q("a", 0.4, (c ? 3.4 : 0.2) + i * 0.2)), i < 2 ? P.pink : P.sky, P.ink, 6);
                  S.txt(String(n).replace("-", "−"), x, y + 2, {
                    size: (Math.abs(n) > 9 ? 34 : 40) * S.q("a", 0.4, (c ? 3.4 : 0.2) + i * 0.2) + 0.1,
                    f: S.F.h,
                  });
                });
                S.show("b", "c", () => S.pill("sum 0", 1010, y, { size: 52, fill: P.mp, q: S.q("b", 0.5, 0.3) }));
                if (S.on("c")) {
                  S.pill("0", 245, y + 105, { size: 42, fill: P.ink, q: S.q("c", 0.5, 5) });
                  S.pill(String(r), 572, y + 105, { size: 42, fill: P.ink, q: S.q("c", 0.5, 5.8) });
                  S.pill("0 + " + r + " = " + r, 1010, y + 50, { size: 54, q: S.q("d", 0.5, c ? 1.8 : 0.3) });
                }
              };
            g([-1, -2, 0, 1, 2], 320, 3);
            g([-10, -20, 0, 10, 20], 560, 30, 1);
          },
        },
        {
          name: "DiffPool: learn the groups",
          bg: "lilac",
          t: "*Learn* the groups",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "DiffPool", "a network that learns which nodes to melt together"]],
          say: [
            "But who belongs to which group? [w1]The method DiffPool learns that too. [a]One network makes the embeddings. [b]A second one decides which nodes belong together.",
            "[c]Each group melts into one new node, and we get a smaller graph. [d]Do it again, until a single node is left. That one speaks for the whole graph.",
          ],
          draw(S) {
            const { P } = S,
              c = S.q("c", 0.9, 0.6),
              d = S.q("d", 0.9, 0.6),
              b = S.q("b", 0.6, 0.5),
              G = [
                [
                  [210, 300],
                  [330, 290],
                  [250, 400],
                ],
                [
                  [560, 330],
                  [680, 300],
                  [670, 420],
                ],
                [
                  [380, 620],
                  [500, 600],
                  [440, 720],
                ],
              ],
              M = [
                [265, 340],
                [640, 355],
                [440, 650],
              ],
              Z = [450, 470],
              C = [P.orange, P.blue, P.yellow];
            const cen = M.map((m) => [S.lerp(m[0], Z[0], d), S.lerp(m[1], Z[1], d)]);
            const pos = (i, j) => [
                S.lerp(S.lerp(G[i][j][0], M[i][0], c), Z[0], d),
                S.lerp(S.lerp(G[i][j][1], M[i][1], c), Z[1], d),
              ],
              R = S.lerp(S.lerp(34, 46, c), 76, d);
            const L = [
              [0, 1, 1, 0],
              [1, 2, 2, 1],
              [0, 2, 2, 0],
            ];
            L.forEach(([i, a, j, b2], k) =>
              S.fade(1 - d, () =>
                S.link(S.sC(...pos(i, a), R, 5), S.sC(...pos(j, b2), R, 5), { w: 7, q: S.q(1, 0.5, 0.6), id: "L" + k }),
              ),
            );
            G.forEach((g, i) => {
              if (c < 1)
                S.fade(1 - c, () =>
                  [
                    [0, 1],
                    [1, 2],
                    [0, 2],
                  ].forEach(([p, q], k) =>
                    S.link(S.sC(...pos(i, p), R, 5), S.sC(...pos(i, q), R, 5), {
                      w: 7,
                      q: S.q(1, 0.5, 0.5),
                      id: "g" + i + k,
                    }),
                  ),
                );
            });
            G.forEach((g, i) =>
              g.forEach((_, j) =>
                S.circ(
                  ...pos(i, j),
                  R * S.back(S.q(1, 0.4, 0.3 + (i * 3 + j) * 0.05)),
                  S.mix(S.mix("#EFEAF6", C[i], b), P.mp, d),
                  P.ink,
                  6,
                ),
              ),
            );
            S.list(
              [
                ["a", "1. embed the nodes", P.blue, 0.3],
                ["b", "2. pick the groups", P.orange, 0.3],
                ["c", "3. melt each group", P.ink, 0.3],
                ["d", "4. repeat", P.mp, 0.3],
              ],
              1160,
              300,
              { dy: 100, size: 40 },
            );
          },
        },
        {
          name: "Where do answers come from?",
          bg: "yellow",
          t: "Where do the *true answers* come from?",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "supervised learning", "the right answers come from people"],
            ["w2", "self-supervised learning", "the right answers come from the graph itself"],
          ],
          say: [
            "Now we need true answers to learn from. [a]Sometimes people give them to us: this account is a cheat, this molecule is a good medicine. [w1]This is supervised learning.",
            "[b]And sometimes we have no labels. Then the graph itself can be the teacher. Hide an edge, and ask the network to find it. For a node, ask for its PageRank. For two graphs, ask if they have the same shape. [w2]This is self supervised learning.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "supervised",
                  "the answers come from people",
                  P.white,
                  () => {
                    S.face("ana", -120, 0, 84);
                    S.pill("honest", 120, -50, { size: 44, fill: P.sky, q: S.q("a", 0.5, 1) });
                    S.pill("cheat", 120, 50, { size: 44, fill: P.pink, q: S.q("a", 0.5, 1.6) });
                  },
                ],
                [
                  "b",
                  "self supervised",
                  "the graph is the teacher",
                  P.white,
                  () => {
                    const N = [
                      [-150, -70],
                      [0, -95],
                      [150, -40],
                      [-80, 70],
                      [80, 75],
                    ];
                    const h = S.win(["b", 2], ["b", 5]) * 0.85;
                    [
                      [0, 1],
                      [1, 2],
                      [0, 3],
                      [3, 4],
                    ].forEach(([a, b]) => S.link(S.sC(...N[a], 36, 5), S.sC(...N[b], 36, 5), { w: 7 }));
                    S.fade(1 - h, () => S.link(S.sC(...N[4], 36, 5), S.sC(...N[2], 36, 5), { w: 9, col: P.orange }));
                    N.forEach((p) => S.circ(...p, 36, P.lilac, P.ink, 5));
                    S.pill("?", 122, 18, { size: 40, q: h > 0.4 ? S.cl(h) : 0.001 });
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 50 },
            );
          },
        },
        {
          name: "The loss",
          bg: "blue",
          t: "How *wrong* are we?",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "cross entropy", "the loss for labels: minus the logarithm of the chance of the right one"],
            ["w2", "squared error (MSE)", "the loss for numbers: the difference, squared"],
          ],
          say: [
            "The loss says how wrong we are. If the answer is a class, such as honest or cheat, [w1]we use the cross entropy from lesson six point two. If the answer is a number, such as a price, [w2]we use the squared error.",
            "[a]Take the true number, minus the guess, and square it. [b]Add this up over all the numbers.",
            "[c]Here are five of them. The first is one point four, and we said zero point nine. That is zero point five off, and squared it is zero point two five. All five together give one point five eight.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7),
              Y = [1.4, 2.3, 1, 0.5, 0.6],
              H = [0.9, 2.8, 2, 0.3, 0.8],
              D = [0.25, 0.25, 1, 0.04, 0.04];
            S.read("l", {
              x: 750,
              y: S.lerp(440, 335, u),
              z: S.lerp(155, 92, u),
              ly: S.lerp(660, 470, u),
              cols: { 1: P.mo, 3: P.mp, 4: P.mb },
              st: [
                ["a", [4], "true minus guess, squared", P.blue],
                ["b", [3], "add them all", P.mp],
                ["c", null],
              ],
            });
            if (S.on("c"))
              [
                ["true", Y, P.sky],
                ["guess", H, P.lilac],
                ["squared", D, P.yellow],
              ].forEach(([n, v, c], r) => {
                S.lab(n, 250, 510 + r * 92, { size: 36, q: S.q("c", 0.4, 0.4 + r * 1.2) });
                v.forEach((z, i) =>
                  S.cell(String(z), 420 + i * 122, 510 + r * 92, 112, 80, {
                    size: 38,
                    hot: 0.9,
                    hcol: c,
                    q: S.q("c", 0.4, 0.6 + r * 2.6 + (r === 2 ? 1.6 : 0) + i * 0.1),
                  }),
                );
              });
            S.pill("1.58", 1140, 694, { size: 54, q: S.q("c", 0.5, 11) });
          },
        },
        {
          name: "Scores for numbers",
          bg: "yellow",
          t: "How far off, *on average?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "MAE", "mean absolute error: the average size of the errors"],
            ["b", "RMSE", "root mean squared error: the root of the average squared error"],
          ],
          say: [
            "A loss is for the network. For people, we want a score that is easy to read. When the answer is a number, there are two common ones.",
            "[a]The mean absolute error: how far off are we, on average? Our five errors are zero point five, zero point five, one, zero point two, and zero point two. The average is zero point four eight.",
            "[b]And the root mean squared error. Take the squared errors, average them, and take the root. One point five eight, divided by five, is zero point three two. The root is zero point five six. It is bigger, because it punishes the large mistake more.",
          ],
          draw(S) {
            const { P } = S,
              C = { 1: P.mo, 3: P.mb, 4: P.ml };
            [0.5, 0.5, 1, 0.2, 0.2].forEach((v, i) =>
              S.cell(String(v), 350 + i * 130, 500, 116, 84, {
                size: 40,
                hot: v * S.q("a", 0.4, 4 + i * 0.9),
                q: S.q(1, 0.4, 3 + i * 0.2),
              }),
            );
            S.lab("errors", 215, 500, { size: 36, q: S.q(1, 0.5, 2.8) });
            if (S.on("a")) {
              S.eq("ma", 545, 345, 68, { cols: C, q: (k) => S.q("a", 0.5, 0.2 + k * 0.1) });
              S.pill("0.48", 1120, 345, { size: 60, fill: P.orange, q: S.q("a", 0.5, 12) });
            }
            if (S.on("b")) {
              S.eq("rm", 600, 680, 68, { cols: C, q: (k) => S.q("b", 0.5, 0.2 + k * 0.1) });
              S.pill("0.56", 1180, 680, { size: 60, fill: P.blue, q: S.q("b", 0.5, 12.5) });
            }
          },
        },
        {
          name: "The score",
          bg: "pink",
          t: "Accuracy can *fool you*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "accuracy", "the share of right answers"],
            ["w2", "true positive", "a real cheat that was found. Also TP"],
            ["w3", "false positive", "an honest person who was accused. Also FP"],
            ["w4", "false negative", "a cheat who was missed. Also FN"],
          ],
          say: [
            "In the end we want a score that people understand. [w1]Accuracy is the share of right answers. But it can fool you.",
            "[a]Take one hundred accounts, and ten of them are cheats. A lazy model says everybody is honest. It is right ninety times out of a hundred, and it never catches a single cheat!",
            "[b]So look closer. A better model raises twelve alarms. [w2]Eight are real cheats, [w3]and four are honest people. [w4]Two cheats got away.",
          ],
          draw(S) {
            const { P } = S,
              cheat = (i) => i < 10,
              flag = (i) => i < 8 || (i >= 10 && i < 14);
            for (let i = 0; i < 100; i++) {
              const x = 170 + (i % 20) * 47,
                y = 310 + Math.floor(i / 20) * 70,
                b = S.q("b", 0.4, 2 + (i % 14) * 0.06),
                f = flag(i) ? b : 0;
              S.circ(
                x,
                y,
                19 * S.back(S.q(1, 0.4, 0.3 + i * 0.008)),
                S.mix(P.sky, P.mp, S.q("a", 0.4, 2 + (i % 10) * 0.06) * (cheat(i) ? 1 : 0)),
                P.ink,
                4,
              );
              if (f > 0) S.circ(x, y, 29 * S.back(f), null, P.orange, 6);
            }
            S.show("a", "b", () =>
              S.pill("lazy: 90% right, 0 caught", 620, 735, { size: 44, fill: P.ink, q: S.q("a", 0.5, 5) }),
            );
            if (S.on("b")) {
              S.list(
                [
                  ["b", "8 caught", P.blue, 4.4],
                  ["b", "4 wrong alarms", P.mp, 6.4],
                  ["b", "2 missed", P.ink, 7.4],
                ],
                1290,
                320,
                { dy: 100, size: 38 },
              );
            }
          },
        },
        {
          name: "Precision and recall",
          bg: "blue",
          t: "*Precision* and *recall*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["a", "precision", "of all alarms, how many were real"],
            ["b", "recall", "of all real cases, how many were found"],
            ["w1", "F1 score", "precision and recall together in one number"],
          ],
          say: [
            "That gives two better numbers. [a]Precision asks: of all my alarms, how many were real? Eight out of twelve, sixty seven percent. [b]Recall asks: of all the cheats, how many did I catch? Eight out of ten, eighty percent.",
            "[c]You can put the two together [w1]in one number, called F one. Here it is zero point seven three.",
            "[d]Move the bar for raising an alarm, and both numbers change. A higher bar means fewer false alarms, but more cheats get away.",
          ],
          draw(S) {
            const { P } = S;
            S.read("p", {
              x: 790,
              y: 400,
              z: 118,
              a: 125,
              b: 1470,
              ly: 640,
              cols: { 1: P.mo, 5: P.ml, 3: P.mb, 4: P.mp, 6: P.my },
              st: [
                ["a", [1, 4], "8 ÷ 12 = 67%", P.orange],
                ["b", [5, 6], "8 ÷ 10 = 80%", P.ml],
                ["c", null, "F1 = 0.73", P.ink],
                ["d", null, "a higher bar: fewer alarms", P.blue],
              ],
            });
          },
        },
        {
          name: "Every bar at once",
          bg: "lilac",
          t: "Look at *every bar* at once",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["b", "ROC curve", "for every bar: how many cheats you catch, and how many honest people you accuse"],
            ["c", "AUC", "the area under the ROC curve: 1 is perfect, 0.5 is a coin flip"],
          ],
          say: [
            "So which bar is right? Let us look at all of them. [a]For one bar, count two things. How many of the cheats do we catch? Eighty percent. And how many of the honest people do we accuse? Four out of ninety, about four percent. That gives one point.",
            "[b]Every other bar gives another point. Together, they draw a line, called the {ROC|R O C} curve. The dashed line is what a coin flip would do.",
            "[c]The area under the curve is one number for all bars. It is called the {AUC|A U C}. There is a nice way to read it. Take a random cheat, and a random honest person. How often does the cheat get the higher score? One is perfect, and one half is a coin flip.",
          ],
          draw(S) {
            const { P } = S,
              pl = S.plane(250, 255, 560, 455, { xl: "honest people accused", yl: "cheats caught" }),
              f = (u) => Math.pow(u, 0.0715);
            if (S.on("c")) {
              S.c.save();
              S.c.globalAlpha *= S.q("c", 0.6, 0.5) * 0.55;
              S.c.beginPath();
              S.c.moveTo(...pl(0, 0));
              for (let i = 0; i <= 60; i++) S.c.lineTo(...pl((i / 60) ** 3, f((i / 60) ** 3) * 1));
              S.c.lineTo(...pl(1, 0));
              S.c.closePath();
              S.fill("#D9CCFF");
              S.c.restore();
            }
            S.poly([pl(0, 0), pl(1, 1)], { col: P.mg, w: 6, dash: [4, 18], q: S.q("b", 0.8, 5) });
            S.poly(
              Array.from({ length: 61 }, (_, i) => pl((i / 60) ** 3, f((i / 60) ** 3))),
              { col: P.ml, w: 11, q: S.q("b", 1.6, 1) },
            );
            S.circ(...pl(0.044, 0.8), 20 * S.back(S.q("a", 0.5, 9)), P.orange, P.ink, 6);
            S.show("a", ["b", -0.1], () => {
              S.pill("caught: 80%", 1110, 340, { size: 44, fill: P.orange, q: S.q("a", 0.5, 3) });
              S.pill("accused: 4%", 1110, 450, { size: 44, fill: P.blue, q: S.q("a", 0.5, 7) });
            });
            S.show("b", ["c", -0.1], () =>
              S.pill("one point for each bar", 1130, 340, { size: 40, fill: P.ink, q: S.q("b", 0.5, 0.8) }),
            );
            S.pill("AUC = the area", 1120, 340, { size: 44, fill: P.ml, q: S.q("c", 0.5, 1) });
            S.lab("1 = perfect", 1120, 450, { size: 42, q: S.q("c", 0.5, 14) });
            S.lab("0.5 = a coin flip", 1120, 525, { size: 42, q: S.q("c", 0.5, 15.5) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A head turns embeddings into answers for nodes, edges, or whole graphs",
            "Answers come from people, or from the graph itself",
            "Choose a loss that fits, and never trust accuracy alone",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A head turns embeddings into answers, for nodes, edges, or whole graphs. [b]The true answers come from people, or from the graph itself. [c]Choose a loss that fits the answer, and never trust accuracy alone.",
          ],
        },
      ],
    };
  })(),
);
