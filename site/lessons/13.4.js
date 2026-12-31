(window.BUILD=window.BUILD||{})["13.4"]={"say":["Think about your own friends. Some are from school, some from work, some from your sports team. You are in all of these groups at once. So real communities overlap. But Louvain puts each node in just one group. We need something else.","The idea is a little backward. First, imagine a machine that builds a graph from groups. On top are the communities, and below are the people. A line means: this person is a member.","Each community has a chance. If two people share it, they become friends with that chance. If two people share two communities, they get two chances. With thirty percent and forty percent, the chance that at least one works is fifty eight percent. So people who share more groups are linked more often. This machine is called the affiliation graph model. It can also make separate groups, or groups inside groups.","Membership is not only yes or no. You may be at the heart of one group, and at the edge of another. So we give each person a list of numbers, called *F*. One number per community. Zero means: not a member. A bigger number means: a stronger one.","Look at these three people. The first one is strong in community two. The second one is mostly in community four. The third one is very strong in community two.","How likely is a link between two people? First take the dot product: multiply their numbers, group by group, and add. It is large when they share strong groups. Then e to the minus that number shrinks toward zero. One minus it is a chance, between zero and one.","Ana and Ben share only a little: the product is zero point one six, so the chance is fifteen percent. Ana and Cal: two point one six, and eighty eight percent. Ben and Cal share nothing, so zero. In practice, such pairs still get a tiny chance, because strangers do meet sometimes.","Now comes the turn. In real life, we see the graph, but not the groups. So we ask: which memberships would most likely produce exactly this graph? This is called maximum likelihood.","Start with random numbers, and improve them, step by step. If two people are linked, they should share more. If they are not linked, they should share less. In the end, the strong numbers show the groups. This method is called BigCLAM.","In symbols, there are two parts. For all pairs with an edge, the chance of a link should be high. For all pairs without an edge, the product should be small, so we subtract it. We make the whole thing as large as possible, by walking uphill.","One trick makes it fast. Most pairs have no edge, and that would be a huge sum. But it is the sum over everybody, minus the few neighbors, minus yourself. The sum over everybody we compute once, and keep up to date.","Three things to remember. Real groups overlap, so give everyone a strength for each group. The more two people share, the more likely they are linked. Then find the strengths that best explain the graph that you see."],"who":[0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.4103],["b",0,0.5812]],"g1":0},{"g0":1,"cues":[["a",1,0.4917],["b",2,0],["c",2,0.2203],["w1",2,0.7337]],"g1":2},{"g0":3,"cues":[["a",3,0.1405],["w1",3,0.4132],["b",3,0.7355],["c",4,0]],"g1":4},{"g0":5,"cues":[["a",5,0.1571],["b",5,0.6169],["c",5,0.8199],["d",6,0]],"g1":6},{"g0":7,"cues":[["a",7,0.3978],["w1",7,0.8122],["b",8,0],["c",8,0.6681],["w2",8,0.8723]],"g1":8},{"g0":9,"cues":[["w1",9,0],["a",9,0.1369],["b",9,0.4066],["w2",9,0.9253],["c",10,0]],"g1":10},{"g0":11,"cues":[["a",11,0.1204],["b",11,0.4213],["c",11,0.6991]],"g1":11}],"glyphs":["M287 628Q287 635 230 637Q206 637 199 638T192 648Q192 649 194 659Q200 679 203 681T397 683Q587 682 600 680Q664 669 707 631T751 530Q751 453 685 389Q616 321 507 303Q500 302 402 301H307L277 182Q247 66 247 59Q247 55 248 54T255 50T272 48T305 46H336Q342 37 342 35Q342 19 335 5Q330 0 319 0Q316 0 282 1T182 2Q120 2 87 2T51 1Q33 1 33 11Q33 13 36 25Q40 41 44 43T67 46Q94 46 127 49Q141 52 146 61Q149 65 218 339T287 628ZM645 554Q645 567 643 575T634 597T609 619T560 635Q553 636 480 637Q463 637 445 637T416 636T404 636Q391 635 386 627Q384 621 367 550T332 412T314 344Q314 342 395 342H407H430Q542 342 590 392Q617 419 631 471T645 554Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M21 287Q21 295 30 318T55 370T99 420T158 442Q204 442 227 417T250 358Q250 340 216 246T182 105Q182 62 196 45T238 27T291 44T328 78L339 95Q341 99 377 247Q407 367 413 387T427 416Q444 431 463 431Q480 431 488 421T496 402L420 84Q419 79 419 68Q419 43 426 35T447 26Q469 29 482 57T512 145Q514 153 532 153Q551 153 551 144Q550 139 549 130T540 98T523 55T498 17T462 -8Q454 -10 438 -10Q372 -10 347 46Q345 45 336 36T318 21T296 6T267 -6T233 -11Q189 -11 155 7Q103 38 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z","M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M39 168Q39 225 58 272T107 350T174 402T244 433T307 442H310Q355 442 388 420T421 355Q421 265 310 237Q261 224 176 223Q139 223 138 221Q138 219 132 186T125 128Q125 81 146 54T209 26T302 45T394 111Q403 121 406 121Q410 121 419 112T429 98T420 82T390 55T344 24T281 -1T205 -11Q126 -11 83 42T39 168ZM373 353Q367 405 305 405Q272 405 244 391T199 357T170 316T154 280T149 261Q149 260 169 260Q282 260 327 284T373 353Z","M48 1Q31 1 31 11Q31 13 34 25Q38 41 42 43T65 46Q92 46 125 49Q139 52 144 61Q146 66 215 342T285 622Q285 629 281 629Q273 632 228 634H197Q191 640 191 642T193 659Q197 676 203 680H742Q749 676 749 669Q749 664 736 557T722 447Q720 440 702 440H690Q683 445 683 453Q683 454 686 477T689 530Q689 560 682 579T663 610T626 626T575 633T503 634H480Q398 633 393 631Q388 629 386 623Q385 622 352 492L320 363H375Q378 363 398 363T426 364T448 367T472 374T489 386Q502 398 511 419T524 457T529 475Q532 480 548 480H560Q567 475 567 470Q567 467 536 339T502 207Q500 200 482 200H470Q463 206 463 212Q463 215 468 234T473 274Q473 303 453 310T364 317H309L277 190Q245 66 245 60Q245 46 334 46H359Q365 40 365 39T363 19Q359 6 353 0H336Q295 2 185 2Q120 2 86 2T48 1Z","M78 250Q78 274 95 292T138 310Q162 310 180 294T199 251Q199 226 182 208T139 190T96 207T78 250Z","M345 104T349 104T361 95T369 80T352 59Q268 -20 206 -20Q170 -20 146 3T113 53T99 104L94 129Q94 130 79 116T48 86T28 70Q22 70 15 79T7 94Q7 98 12 103T58 147L91 179V185Q91 186 91 191T92 200Q92 282 128 400T223 612T336 705Q397 705 397 636V627Q397 453 194 233Q185 223 180 218T174 211T171 208T165 201L163 186Q159 142 159 123Q159 17 208 17Q228 17 253 30T293 56T335 94Q345 104 349 104ZM360 634Q360 655 354 661T336 668Q328 668 322 666T302 645T272 592Q252 547 229 467T192 330L179 273Q179 272 186 280T204 300T221 322Q327 453 355 590Q360 612 360 634Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z","M28 218Q28 273 48 318T98 391T163 433T229 448Q282 448 320 430T378 380T406 316T415 245Q415 238 408 231H126V216Q126 68 226 36Q246 30 270 30Q312 30 342 62Q359 79 369 104L379 128Q382 131 395 131H398Q415 131 415 121Q415 117 412 108Q393 53 349 21T250 -11Q155 -11 92 58T28 218ZM333 275Q322 403 238 411H236Q228 411 220 410T195 402T166 381T143 340T127 274V267H333V275Z","M376 495Q376 511 376 535T377 568Q377 613 367 624T316 637H298V660Q298 683 300 683L310 684Q320 685 339 686T376 688Q393 689 413 690T443 693T454 694H457V390Q457 84 458 81Q461 61 472 55T517 46H535V0Q533 0 459 -5T380 -11H373V44L365 37Q307 -11 235 -11Q158 -11 96 50T34 215Q34 315 97 378T244 442Q319 442 376 393V495ZM373 342Q328 405 260 405Q211 405 173 369Q146 341 139 305T131 211Q131 155 138 120T173 59Q203 26 251 26Q322 26 373 103V342Z","M329 409Q373 453 429 453Q459 453 472 434T485 396Q485 382 476 371T449 360Q416 360 412 390Q410 404 415 411Q415 412 416 414V415Q388 412 363 393Q355 388 355 386Q355 385 359 381T368 369T379 351T388 325T392 292Q392 230 343 187T222 143Q172 143 123 171Q112 153 112 133Q112 98 138 81Q147 75 155 75T227 73Q311 72 335 67Q396 58 431 26Q470 -13 470 -72Q470 -139 392 -175Q332 -206 250 -206Q167 -206 107 -175Q29 -140 29 -75Q29 -39 50 -15T92 18L103 24Q67 55 67 108Q67 155 96 193Q52 237 52 292Q52 355 102 398T223 442Q274 442 318 416L329 409ZM299 343Q294 371 273 387T221 404Q192 404 171 388T145 343Q142 326 142 292Q142 248 149 227T179 192Q196 182 222 182Q244 182 260 189T283 207T294 227T299 242Q302 258 302 292T299 343ZM403 -75Q403 -50 389 -34T348 -11T299 -2T245 0H218Q151 0 138 -6Q118 -15 107 -34T95 -74Q95 -84 101 -97T122 -127T170 -155T250 -167Q319 -167 361 -139T403 -75Z","M295 316Q295 356 268 385T190 414Q154 414 128 401Q98 382 98 349Q97 344 98 336T114 312T157 287Q175 282 201 278T245 269T277 256Q294 248 310 236T342 195T359 133Q359 71 321 31T198 -10H190Q138 -10 94 26L86 19L77 10Q71 4 65 -1L54 -11H46H42Q39 -11 33 -5V74V132Q33 153 35 157T45 162H54Q66 162 70 158T75 146T82 119T101 77Q136 26 198 26Q295 26 295 104Q295 133 277 151Q257 175 194 187T111 210Q75 227 54 256T33 318Q33 357 50 384T93 424T143 442T187 447H198Q238 447 268 432L283 424L292 431Q302 440 314 448H322H326Q329 448 335 442V310L329 304H301Q295 310 295 316Z","M42 46H56Q95 46 103 60V68Q103 77 103 91T103 124T104 167T104 217T104 272T104 329Q104 366 104 407T104 482T104 542T103 586T103 603Q100 622 89 628T44 637H26V660Q26 683 28 683L38 684Q48 685 67 686T104 688Q121 689 141 690T171 693T182 694H185V379Q185 62 186 60Q190 52 198 49Q219 46 247 46H263V0H255L232 1Q209 2 183 2T145 3T107 3T57 1L34 0H26V46H42Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M152 251Q152 646 388 850H416Q422 844 422 841Q422 837 403 816T357 753T302 649T255 482T236 250Q236 124 255 19T301 -147T356 -251T403 -315T422 -340Q422 -343 416 -349H388Q359 -325 332 -296T271 -213T212 -97T170 56T152 251Z","M305 251Q305 -145 69 -349H56Q43 -349 39 -347T35 -338Q37 -333 60 -307T108 -239T160 -136T204 27T221 250T204 473T160 636T108 740T60 807T35 839Q35 850 50 850H56H69Q197 743 256 566Q305 425 305 251Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M52 289Q59 331 106 386T222 442Q257 442 286 424T329 379Q371 442 430 442Q467 442 494 420T522 361Q522 332 508 314T481 292T458 288Q439 288 427 299T415 328Q415 374 465 391Q454 404 425 404Q412 404 406 402Q368 386 350 336Q290 115 290 78Q290 50 306 38T341 26Q378 26 414 59T463 140Q466 150 469 151T485 153H489Q504 153 504 145Q504 144 502 134Q486 77 440 33T333 -11Q263 -11 227 52Q186 -10 133 -10H127Q78 -10 57 16T35 71Q35 103 54 123T99 143Q142 143 142 101Q142 81 130 66T107 46T94 41L91 40Q91 39 97 36T113 29T132 26Q168 26 194 71Q203 87 217 139T245 247T261 313Q266 340 266 352Q266 380 251 392T217 404Q177 404 142 372T93 290Q91 281 88 280T72 278H58Q52 284 52 289Z"],"math":{"p":{"w":9.216,"h":0.894,"d":0.25,"p":[[0,1,1,0,0,1,0,0,751],[1,1,1,751,0,1,0,0,333],[2,1,1,1140,0,1,0,0,551],[3,1,1,1712,0,1,0,0,210],[4,1,1,2157,0,1,0,0,467],[5,1,1,2642,0,1,0,0,294],[6,1,1,3586,0,2,0,0,722],[7,1,1,4920,0,3,0,0,427],[8,1,1,5420,0,3,0,0,694],[9,1,1,6365,0,4,0,0,429],[8,0.707,0.707,6864,413,5,0,0,694],[10,0.707,0.707,7414,413,5,0,0,749],[2,0.4998,0.4998,7892,307,5,0,0,551],[11,0.707,0.707,8214,413,5,0,0,199],[10,0.707,0.707,8410,413,5,0,0,749],[4,0.4998,0.4998,8888,307,5,0,0,467]],"b":{"1":[33,-250,2936,750],"2":[3642,133,4308,367],"3":[5003,0,6114,666],"4":[6404,-11,6794,442],"5":[6924,301,9121,894],"all":[33,-250,9121,894]}},"l":{"w":18.919,"h":0.95,"d":1.353,"p":[[12,1,1,0,0,1,0,0,397],[1,1,1,417,0,1,0,0,333],[10,1,1,806,0,1,0,0,749],[5,1,1,1555,0,1,0,0,294],[6,1,1,2222,0,2,0,0,722],[13,1,1,3382,0,3,0,0,1388],[14,0.707,0.707,3278,-1108,3,0,0,415],[15,0.707,0.707,3592,-1108,3,0,0,535],[16,0.707,0.707,3985,-1108,3,0,0,485],[14,0.707,0.707,4338,-1108,3,0,0,415],[17,0.707,0.707,4652,-1108,3,0,0,359],[18,1,1,5097,0,4,0,0,263],[19,1,1,5375,0,4,0,0,471],[16,1,1,5875,0,4,0,0,485],[20,1,1,6542,0,4,0,0,422],[7,1,1,7000,0,4,0,0,427],[8,1,1,7722,0,4,0,0,694],[9,1,1,8723,0,4,0,0,429],[8,0.707,0.707,9222,413,4,0,0,694],[10,0.707,0.707,9772,413,4,0,0,749],[2,0.4998,0.4998,10249,307,4,0,0,551],[11,0.707,0.707,10571,413,4,0,0,199],[10,0.707,0.707,10767,413,4,0,0,749],[4,0.4998,0.4998,11245,307,4,0,0,467],[21,1,1,11573,0,4,0,0,305],[8,1,1,12532,0,2,0,0,694],[13,1,1,13959,0,5,0,0,1388],[22,0.707,0.707,13532,-1108,5,0,0,542],[19,0.707,0.707,13925,-1108,5,0,0,471],[14,0.707,0.707,14455,-1108,5,0,0,415],[15,0.707,0.707,14769,-1108,5,0,0,535],[16,0.707,0.707,15162,-1108,5,0,0,485],[14,0.707,0.707,15516,-1108,5,0,0,415],[10,1,1,15997,0,6,0,0,749],[2,0.707,0.707,16673,-150,6,0,0,551],[11,1,1,17349,0,6,0,0,199],[10,1,1,17850,0,6,0,0,749],[4,0.707,0.707,18526,-150,6,0,0,467]],"b":{"1":[7,-250,1849,750],"2":[2278,133,13226,367],"3":[3297,-1253,4906,950],"4":[5123,-349,11878,894],"5":[13550,-1253,15809,950],"6":[16028,-158,18856,680],"all":[7,-1253,18856,950]}},"$0":{"w":1.131,"h":0.68,"d":0.158,"p":[[10,1,1,0,0,0,0,0,749],[2,0.707,0.707,676,-150,0,0,0,551]],"b":{"0":[31,-158,1066,680],"all":[31,-158,1066,680]}},"$1":{"w":2.922,"h":0.68,"d":0.158,"p":[[10,1,1,0,0,0,0,0,749],[2,0.707,0.707,676,-150,0,0,0,551],[11,1,1,1353,0,0,0,0,199],[10,1,1,1853,0,0,0,0,749],[4,0.707,0.707,2529,-150,0,0,0,467]],"b":{"0":[31,-158,2859,680],"all":[31,-158,2859,680]}},"$2":{"w":1.504,"h":0.825,"d":0.011,"p":[[9,1,1,0,0,0,0,0,429],[8,0.707,0.707,499,413,0,0,0,694],[23,0.707,0.707,1049,413,0,0,0,522]],"b":{"0":[39,-11,1418,725],"all":[39,-11,1418,725]}},"$3":{"w":1.944,"h":0.75,"d":0.25,"p":[[12,1,1,0,0,0,0,0,397],[1,1,1,417,0,0,0,0,333],[10,1,1,806,0,0,0,0,749],[5,1,1,1555,0,0,0,0,294]],"b":{"0":[7,-250,1849,750],"all":[7,-250,1849,750]}}},"symbols":[{"m":"$0","say":"F sub u","mean":"a list of numbers: how strongly u belongs to each community","col":"#2456F5"},{"m":"$1","say":"F u dot F v","mean":"multiply place by place, and add: how much the two share","col":"#E0480E"},{"m":"$2","say":"e to the minus x","mean":"one when x is zero. It shrinks to zero when x grows","col":"#7A45E6"},{"m":"$3","say":"the log likelihood","mean":"how well the memberships F explain the graph","col":"#D42A68"}],"words":[{"word":"overlapping communities","mean":"groups that share some of their members"},{"word":"affiliation graph model (AGM)","mean":"a machine that builds a graph from groups and their members"},{"word":"membership strength F","mean":"how strongly each person belongs to each group"},{"word":"link probability","mean":"the chance that two people are linked"},{"word":"maximum likelihood","mean":"pick the numbers that make what we see most likely"},{"word":"BigCLAM","mean":"finds overlapping groups by learning the strengths F"},{"word":"log-likelihood","mean":"the logarithm of the chance of seeing this graph"},{"word":"gradient ascent","mean":"walking uphill in small steps, to make a number larger"}]};
LESSON(
  (() => {
    return {
      id: "13.4",
      tex: {
        p: "\\t1{P(u,v)}\\;\\t2{=}\\;\\t3{1-}\\,\\t4{e^{\\t5{-F_u\\cdot F_v}}}",
        l: "\\t1{\\ell(F)}\\t2{=}\\t3{\\sum_{\\text{edges}}}\\t4{\\log\\big(1-e^{-F_u\\cdot F_v}\\big)}\\;\\t2{-}\\t5{\\sum_{\\text{no edge}}}\\t6{F_u\\cdot F_v}",
      },
      symbols: [
        {
          tex: "F_u",
          col: "#2456F5",
          say: "F sub u",
          mean: "a list of numbers: how strongly u belongs to each community",
        },
        {
          tex: "F_u\\cdot F_v",
          col: "#E0480E",
          say: "F u dot F v",
          mean: "multiply place by place, and add: how much the two share",
        },
        {
          tex: "e^{-x}",
          col: "#7A45E6",
          say: "e to the minus x",
          mean: "one when x is zero. It shrinks to zero when x grows",
        },
        {
          tex: "\\ell(F)",
          col: "#D42A68",
          say: "the log likelihood",
          mean: "how well the memberships F explain the graph",
        },
      ],
      scenes: [
        {
          name: "You belong to many groups",
          bg: "pink",
          open: { n: "13.4", t: "Groups that|*overlap*", sub: "A method called BigCLAM", size: 130 },
          dot: [985, 720, 0.8],
          chips: [["b", "overlapping communities", "groups that share some of their members"]],
          say: [
            "Think about your own friends. Some are from school, some from work, some from your sports team. [a]You are in all of these groups at once. [b]So real communities overlap. But Louvain puts each node in just one group. We need something else.",
          ],
          draw(S) {
            const { P } = S;
            [
              [1190, 310, P.yellow, "school"],
              [1400, 320, P.blue, "work"],
              [1300, 540, P.orange, "team"],
            ].forEach(([x, y, c, t], i) => {
              const q = S.q("a", 0.6, 0.2 + i * 0.5);
              if (q <= 0) return;
              S.at(
                x,
                y,
                () => {
                  S.fade(0.45, () => S.circ(0, 0, 160, c));
                  S.circ(0, 0, 160, null, P.ink, 6);
                },
                { k: S.back(q) },
              );
              S.txt(t, x + [-70, 70, 0][i], y + [-90, -90, 105][i], { size: 38 * q, f: S.F.h });
            });
            S.face("ana", 1297, 400, 64 * S.back(S.q(1, 0.5, 0.5)));
          },
        },
        {
          name: "A machine that makes graphs",
          bg: "yellow",
          t: "A machine that *makes graphs*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "affiliation graph model (AGM)", "a machine that builds a graph from groups and their members"],
          ],
          say: [
            "The idea is a little backward. First, imagine a machine that builds a graph from groups. [a]On top are the communities, and below are the people. A line means: this person is a member.",
            "[b]Each community has a chance. If two people share it, they become friends with that chance. [c]If two people share two communities, they get two chances. With thirty percent and forty percent, the chance that at least one works is fifty eight percent. So people who share more groups are linked more often. [w1]This machine is called the affiliation graph model. It can also make separate groups, or groups inside groups.",
          ],
          draw(S) {
            const { P } = S,
              C = [
                [420, 300],
                [800, 300],
              ],
              p = [
                [190, 600],
                [380, 600],
                [610, 600],
                [840, 600],
                [1030, 600],
              ],
              M = [
                [0, 0],
                [0, 1],
                [0, 2],
                [1, 2],
                [1, 1],
                [1, 3],
                [1, 4],
              ];
            M.forEach(([c, i], k) =>
              S.link(S.sBox(...C[c], 210, 96, 6), S.sFace(...p[i], 58), {
                w: 7,
                q: S.q("a", 0.5, 0.6 + k * 0.12),
                id: "m" + k,
                col: P.ink,
              }),
            );
            C.forEach((c, i) =>
              S.block("group " + "AB"[i], ...c, 210, 96, {
                col: [P.orange, P.blue][i],
                q: S.q("a", 0.5, 0.1 + i * 0.2),
                size: 42,
              }),
            );
            p.forEach((q, i) =>
              S.face(["ana", "ben", "cal", "dia", "eli"][i], ...q, 58 * S.back(S.q("a", 0.5, 0.3 + i * 0.12))),
            );
            S.pill("30%", 230, 300, { size: 38, fill: P.ink, q: S.q("b", 0.4, 0.4) });
            S.pill("40%", 990, 300, { size: 38, fill: P.ink, q: S.q("b", 0.4, 0.7) });
            S.link(S.sFace(...p[1], 58), S.sFace(...p[2], 58), { w: 13, col: P.mp, q: S.q("c", 0.5, 1) });
            S.pill("1 − 0.7 × 0.6 = 0.58", 560, 755, { size: 42, fill: P.mp, q: S.q("c", 0.5, 4) });
          },
        },
        {
          name: "How strongly?",
          bg: "lilac",
          t: "You can belong *a little*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "membership strength F", "how strongly each person belongs to each group"]],
          say: [
            "Membership is not only yes or no. [a]You may be at the heart of one group, and at the edge of another. [w1]So we give each person a list of numbers, called {*F*|F}. One number per community. [b]Zero means: not a member. A bigger number means: a stronger one.",
            "[c]Look at these three people. The first one is strong in community two. The second one is mostly in community four. The third one is very strong in community two.",
          ],
          draw(S) {
            const { P } = S,
              R = [
                [0, 1.2, 0, 0.2],
                [0.5, 0, 0, 0.8],
                [0, 1.8, 1, 0],
              ],
              hl = S.q("c", 0.5, 1);
            ["1", "2", "3", "4"].forEach((t, j) =>
              S.pill("group " + t, 480 + j * 210, 265, { size: 32, fill: P.ink, q: S.q("a", 0.4, 2 + j * 0.1) }),
            );
            R.forEach((r, i) => {
              const y = 370 + i * 145;
              S.face(["ana", "ben", "cal"][i], 240, y, 58 * S.back(S.q("a", 0.5, 0.3 + i * 0.15)));
              r.forEach((v, j) => {
                const q = S.q("a", 0.5, 2.4 + i * 0.2 + j * 0.08);
                S.circ(
                  480 + j * 210,
                  y,
                  (24 + v * 20) * S.back(q),
                  v ? S.mix(P.yellow, P.orange, S.cl(v / 1.8)) : "#EFEAF6",
                  P.ink,
                  5,
                );
                S.txt(String(v), 480 + j * 210, y + 2, {
                  size: (v ? 34 : 26) * q + 0.1,
                  f: S.F.h,
                  col: v > 1.1 ? P.white : P.ink,
                });
              });
            });
          },
        },
        {
          name: "From groups to a link",
          bg: "blue",
          t: "The chance of *a link*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["c", "link probability", "the chance that two people are linked"]],
          say: [
            "How likely is a link between two people? [a]First take the dot product: multiply their numbers, group by group, and add. It is large when they share strong groups. [b]Then e to the minus that number shrinks toward zero. [c]One minus it is a chance, between zero and one.",
            "[d]Ana and Ben share only a little: the product is zero point one six, so the chance is fifteen percent. Ana and Cal: two point one six, and eighty eight percent. Ben and Cal share nothing, so zero. In practice, such pairs still get a tiny chance, because strangers do meet sometimes.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("p", {
              x: 740,
              y: S.lerp(440, 325, u),
              z: S.lerp(165, 115, u),
              ly: S.lerp(660, 450, u),
              cols: { 1: P.mo, 3: P.ink, 4: P.ml, 5: P.mb },
              st: [
                ["a", [5], "how much do they share?", P.blue],
                ["b", [4], "it shrinks toward zero", P.ml],
                ["c", [1, 3], "a chance from 0 to 1", P.orange],
                ["d", null],
              ],
            });
            if (S.on("d"))
              [
                ["ana", "ben", "0.16", "15%", 0.3],
                ["ana", "cal", "2.16", "88%", 6.5],
                ["ben", "cal", "0", "0%", 10],
              ].forEach(([a, b, x, p, d], i) => {
                const y = 465 + i * 118;
                S.face(a, 260, y, 46 * S.back(S.q("d", 0.4, d)));
                S.face(b, 400, y, 46 * S.back(S.q("d", 0.4, d + 0.1)));
                S.lab("product " + x, 680, y, { size: 42, q: S.q("d", 0.4, d + 1.4) });
                S.pill(p, 960, y, { size: 50, fill: [P.yellow, P.orange, P.mg][i], q: S.q("d", 0.5, d + 3) });
              });
          },
        },
        {
          name: "Now run it backward",
          bg: "pink",
          t: "Now run it *backward*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "maximum likelihood", "pick the numbers that make what we see most likely"],
            ["w2", "BigCLAM", "finds overlapping groups by learning the strengths F"],
          ],
          say: [
            "Now comes the turn. In real life, we see the graph, but not the groups. [a]So we ask: which memberships would most likely produce exactly this graph? [w1]This is called maximum likelihood.",
            "[b]Start with random numbers, and improve them, step by step. If two people are linked, they should share more. If they are not linked, they should share less. [c]In the end, the strong numbers show the groups. [w2]This method is called BigCLAM.",
          ],
          draw(S) {
            const { P } = S,
              B = S.sBox(300, 470, 300, 270, 6),
              M = S.sBox(1110, 470, 330, 270, 6),
              t = S.io(S.e("b", 1) / 5);
            S.at(
              300,
              470,
              () => {
                S.rr(-150, -135, 300, 270, 28);
                S.fill("#EEF6FF", P.ink, 6);
                const N = [
                  [-90, -70],
                  [-95, 40],
                  [0, -10],
                  [90, -60],
                  [95, 55],
                ];
                [
                  [0, 1],
                  [0, 2],
                  [1, 2],
                  [2, 3],
                  [2, 4],
                  [3, 4],
                ].forEach(([a, b]) => S.link(S.sC(...N[a], 24, 5), S.sC(...N[b], 24, 5), { w: 6 }));
                N.forEach((n) => S.circ(...n, 24, P.sky, P.ink, 5));
              },
              { k: S.back(S.q(1, 0.5, 0.5)) },
            );
            S.lab("the graph we see", 300, 650, { size: 36, col: P.mg, q: S.q(1, 0.4, 1) });
            S.link({ ...B, rad: 28 }, { ...M, rad: 28 }, { arrow: 1, w: 12, col: P.orange, q: S.q("a", 0.6, 1) });
            S.pill("most likely?", 700, 400, { size: 40, fill: P.ink, q: S.q("a", 0.5, 1.6) });
            S.at(
              1110,
              470,
              () => {
                S.rr(-165, -135, 330, 270, 28);
                S.fill("#FFF3E0", P.ink, 6);
                const end = [
                    [1, 0],
                    [1, 0],
                    [1, 1],
                    [0, 1],
                    [0, 1],
                  ],
                  st = [
                    [0.4, 0.5],
                    [0.6, 0.3],
                    [0.3, 0.6],
                    [0.5, 0.4],
                    [0.6, 0.5],
                  ];
                end.forEach((r, i) =>
                  r.forEach((v, j) => {
                    const z = S.lerp(st[i][j], v, t);
                    S.circ(
                      -112 + i * 56,
                      -55 + j * 100,
                      8 + z * 17,
                      z > 0.05 ? [P.orange, P.blue][j] : "#E7E0F0",
                      P.ink,
                      4,
                    );
                  }),
                );
              },
              { k: S.back(S.q("a", 0.5, 1.4)) },
            );
            S.lab("the hidden groups", 1110, 650, { size: 36, col: P.mg, q: S.q("a", 0.4, 1.8) });
          },
        },
        {
          name: "The goal in symbols",
          bg: "blue",
          t: "The goal, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "log-likelihood", "the logarithm of the chance of seeing this graph"],
            ["w2", "gradient ascent", "walking uphill in small steps, to make a number larger"],
          ],
          say: [
            "[w1]In symbols, there are two parts. [a]For all pairs with an edge, the chance of a link should be high. [b]For all pairs without an edge, the product should be small, so we subtract it. We make the whole thing as large as possible, [w2]by walking uphill.",
            "[c]One trick makes it fast. Most pairs have no edge, and that would be a huge sum. But it is the sum over everybody, minus the few neighbors, minus yourself. The sum over everybody we compute once, and keep up to date.",
          ],
          draw(S) {
            const { P } = S;
            S.read("l", {
              x: 790,
              y: 430,
              z: 100,
              a: 125,
              b: 1470,
              ly: 645,
              cols: { 1: P.mp, 3: P.mb, 4: P.mb, 5: P.mo, 6: P.mo },
              st: [
                ["a", [3, 4], "linked: a high chance", P.blue],
                ["b", [5, 6], "not linked: share little", P.orange],
                ["c", null, "everybody − neighbors − myself", P.ink],
              ],
            });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Real groups overlap, so give everyone a strength for each group",
            "The more two people share, the more likely a link",
            "Then find the strengths that best explain the graph",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Real groups overlap, so give everyone a strength for each group. [b]The more two people share, the more likely they are linked. [c]Then find the strengths that best explain the graph that you see.",
          ],
        },
      ],
    };
  })(),
);
