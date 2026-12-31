(window.BUILD=window.BUILD||{})["2.1"]={"say":["Before neural networks for graphs, people used a simple recipe. Describe each node with a few numbers, called features. Then hand those numbers to an ordinary model, like a random forest, to make the prediction.","So the numbers matter most. Which numbers describe a node well?","The simplest number is the degree. Just count the neighbors. C and D have three. B has two. A and E have one.","But degree treats every neighbor the same. B has two links and A has only one. But who are those links to? Degree does not say.","So let us ask how important a node is. A score for that is called a centrality, and there are several. Our first one says: you are important if your neighbors are important. This is eigenvector centrality.","That sounds circular, but we can compute it. Give every node a score of one. Then replace each score by the sum of the neighbors' scores, and shrink all of them, so the biggest is one again. Repeat until nothing changes.","Here is where it settles. C and D win, with a score of one. B gets zero point eight seven. A and E get zero point four three.","Here is that rule as a formula. Small *c* is the list of all the scores. Multiplying by the matrix *A* adds up the neighbors, for every node at once.","And lambda is just one number, that does the shrinking. Check it for node C. Its neighbors have zero point four three, zero point eight seven, and one. The sum is two point three. Lambda is also two point three, so C gets one.","A list that only gets rescaled by the matrix is called an eigenvector, and lambda is its eigenvalue. A graph has several. We take the largest one, because only that one gives every node a positive score.","The next centrality. A node is important if many shortest paths go through it. This is betweenness centrality.","From A to B, the shortest way goes through C. From A to D, through C again. And from A to E, through C, and then D. So C sits on three shortest paths. D sits on three as well. The others sit on none.","Think of a bridge in a city. Everybody has to cross it.","And one more. How near are you to all the others? This is closeness centrality. Count the steps from D. Two to A, one to B, one to C, and one to E. That makes five.","Now from A. One to C, two to B, two to D, and three to E. That makes eight.","Closeness is one divided by that sum. So D gets one fifth, and A gets one eighth. D is closer to everyone.","So far, we measured importance. Now let us look at the shape around a node. Are your friends also friends with each other?","Take node v. It has four friends. Together with the links among them, they are its ego network. Four friends can form six pairs. Here, three of those pairs are linked.","Three out of six is one half. This is the clustering coefficient. One means all your friends know each other. Zero means none do.","And every linked pair makes a triangle with you. So we are really counting triangles.","Why stop at triangles? Take every small connected pattern, and every place you can stand in it. These are called graphlets. With up to three nodes, there are four places, called orbits: the end of an edge, the middle of a path, a corner of a triangle, and the end of a path.","Now count, for node v, how often it stands in each place. It ends two edges. It is the middle of one path. It is in no triangle. And it ends two paths.","So v becomes the list two, one, zero, two. This is its graphlet degree vector. With patterns of up to five nodes, you get seventy three numbers. That is a detailed fingerprint of the area around the node.","Three things to remember. Degree counts neighbors, and centrality asks how important a node is. Clustering and graphlets describe the shape around a node. Importance helps you find the stars, like a famous user. Shape helps you find the role, like what a protein does in a cell."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.3033],["b",0,0.5687],["c",1,0]],"g1":1},{"g0":2,"cues":[["w1",2,0],["a",2,0.5596],["b",2,0.7431],["c",2,0.844],["d",3,0.3386]],"g1":3},{"g0":4,"cues":[["w1",4,0.1902],["w2",4,0.8488],["a",5,0.2045],["b",5,0.35],["c",5,0.6273],["d",6,0]],"g1":6},{"g0":7,"cues":[["a",7,0.2207],["b",7,0.4897],["c",8,0],["d",8,0.2478],["e",9,0],["w1",9,0.3498]],"g1":9},{"g0":10,"cues":[["w1",10,0.1909],["w2",10,0.7182],["a",11,0],["b",11,0.2312],["c",11,0.3819],["d",11,0.5829],["e",12,0.5273]],"g1":12},{"g0":13,"cues":[["w1",13,0.3049],["a",13,0.4878],["b",14,0],["c",15,0],["d",15,0.5566]],"g1":15},{"g0":16,"cues":[["a",17,0],["w1",17,0.2036],["b",17,0.5749],["c",17,0.7725],["d",18,0],["w2",18,0.2326],["e",19,0]],"g1":19},{"g0":20,"cues":[["a",20,0.0839],["b",20,0.4526],["w1",20,0.5401],["c",21,0],["d",21,0.3841],["e",22,0],["w2",22,0.2108]],"g1":22},{"g0":23,"cues":[["a",23,0.0935],["b",23,0.3453],["c",23,0.5576]],"g1":23}],"glyphs":["M166 673Q166 685 183 694H202Q292 691 316 644Q322 629 373 486T474 207T524 67Q531 47 537 34T546 15T551 6T555 2T556 -2T550 -11H482Q457 3 450 18T399 152L354 277L340 262Q327 246 293 207T236 141Q211 112 174 69Q123 9 111 -1T83 -12Q47 -12 47 20Q47 37 61 52T199 187Q229 216 266 252T321 306L338 322Q338 323 288 462T234 612Q214 657 183 657Q166 657 166 673Z","M34 159Q34 268 120 355T306 442Q362 442 394 418T427 355Q427 326 408 306T360 285Q341 285 330 295T319 325T330 359T352 380T366 386H367Q367 388 361 392T340 400T306 404Q276 404 249 390Q228 381 206 359Q162 315 142 235T121 119Q121 73 147 50Q169 26 205 26H209Q321 26 394 111Q403 121 406 121Q410 121 419 112T429 98T420 83T391 55T346 25T282 0T202 -11Q127 -11 81 37T34 159Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M208 74Q208 50 254 46Q272 46 272 35Q272 34 270 22Q267 8 264 4T251 0Q249 0 239 0T205 1T141 2Q70 2 50 0H42Q35 7 35 11Q37 38 48 46H62Q132 49 164 96Q170 102 345 401T523 704Q530 716 547 716H555H572Q578 707 578 706L606 383Q634 60 636 57Q641 46 701 46Q726 46 726 36Q726 34 723 22Q720 7 718 4T704 0Q701 0 690 0T651 1T578 2Q484 2 455 0H443Q437 6 437 9T439 27Q443 40 445 43L449 46H469Q523 49 533 63L521 213H283L249 155Q208 86 208 74ZM516 260Q516 271 504 416T490 562L463 519Q447 492 400 412L310 260L413 259Q516 259 516 260Z","M39 168Q39 225 58 272T107 350T174 402T244 433T307 442H310Q355 442 388 420T421 355Q421 265 310 237Q261 224 176 223Q139 223 138 221Q138 219 132 186T125 128Q125 81 146 54T209 26T302 45T394 111Q403 121 406 121Q410 121 419 112T429 98T420 82T390 55T344 24T281 -1T205 -11Q126 -11 83 42T39 168ZM373 353Q367 405 305 405Q272 405 244 391T199 357T170 316T154 280T149 261Q149 260 169 260Q282 260 327 284T373 353Z","M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z","M42 46H56Q95 46 103 60V68Q103 77 103 91T103 124T104 167T104 217T104 272T104 329Q104 366 104 407T104 482T104 542T103 586T103 603Q100 622 89 628T44 637H26V660Q26 683 28 683L38 684Q48 685 67 686T104 688Q121 689 141 690T171 693T182 694H185V379Q185 62 186 60Q190 52 198 49Q219 46 247 46H263V0H255L232 1Q209 2 183 2T145 3T107 3T57 1L34 0H26V46H42Z","M69 609Q69 637 87 653T131 669Q154 667 171 652T188 609Q188 579 171 564T129 549Q104 549 87 564T69 609ZM247 0Q232 3 143 3Q132 3 106 3T56 1L34 0H26V46H42Q70 46 91 49Q100 53 102 60T104 102V205V293Q104 345 102 359T88 378Q74 385 41 385H30V408Q30 431 32 431L42 432Q52 433 70 434T106 436Q123 437 142 438T171 441T182 442H185V62Q190 52 197 50T232 46H255V0H247Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M36 46H50Q89 46 97 60V68Q97 77 97 91T97 124T98 167T98 217T98 272T98 329Q98 366 98 407T98 482T98 542T97 586T97 603Q94 622 83 628T38 637H20V660Q20 683 22 683L32 684Q42 685 61 686T98 688Q115 689 135 690T165 693T176 694H179V463L180 233L240 287Q300 341 304 347Q310 356 310 364Q310 383 289 385H284V431H293Q308 428 412 428Q475 428 484 431H489V385H476Q407 380 360 341Q286 278 286 274Q286 273 349 181T420 79Q434 60 451 53T500 46H511V0H505Q496 3 418 3Q322 3 307 0H299V46H306Q330 48 330 65Q330 72 326 79Q323 84 276 153T228 222L176 176V120V84Q176 65 178 59T189 49Q210 46 238 46H254V0H246Q231 3 137 3T28 0H20V46H36Z","M295 316Q295 356 268 385T190 414Q154 414 128 401Q98 382 98 349Q97 344 98 336T114 312T157 287Q175 282 201 278T245 269T277 256Q294 248 310 236T342 195T359 133Q359 71 321 31T198 -10H190Q138 -10 94 26L86 19L77 10Q71 4 65 -1L54 -11H46H42Q39 -11 33 -5V74V132Q33 153 35 157T45 162H54Q66 162 70 158T75 146T82 119T101 77Q136 26 198 26Q295 26 295 104Q295 133 277 151Q257 175 194 187T111 210Q75 227 54 256T33 318Q33 357 50 384T93 424T143 442T187 447H198Q238 447 268 432L283 424L292 431Q302 440 314 448H322H326Q329 448 335 442V310L329 304H301Q295 310 295 316Z","M307 -11Q234 -11 168 55L158 37Q156 34 153 28T147 17T143 10L138 1L118 0H98V298Q98 599 97 603Q94 622 83 628T38 637H20V660Q20 683 22 683L32 684Q42 685 61 686T98 688Q115 689 135 690T165 693T176 694H179V543Q179 391 180 391L183 394Q186 397 192 401T207 411T228 421T254 431T286 439T323 442Q401 442 461 379T522 216Q522 115 458 52T307 -11ZM182 98Q182 97 187 90T196 79T206 67T218 55T233 44T250 35T271 29T295 26Q330 26 363 46T412 113Q424 148 424 212Q424 287 412 323Q385 405 300 405Q270 405 239 390T188 347L182 339V98Z","M28 218Q28 273 48 318T98 391T163 433T229 448Q282 448 320 430T378 380T406 316T415 245Q415 238 408 231H126V216Q126 68 226 36Q246 30 270 30Q312 30 342 62Q359 79 369 104L379 128Q382 131 395 131H398Q415 131 415 121Q415 117 412 108Q393 53 349 21T250 -11Q155 -11 92 58T28 218ZM333 275Q322 403 238 411H236Q228 411 220 410T195 402T166 381T143 340T127 274V267H333V275Z","M27 422Q80 426 109 478T141 600V615H181V431H316V385H181V241Q182 116 182 100T189 68Q203 29 238 29Q282 29 292 100Q293 108 293 146V181H333V146V134Q333 57 291 17Q264 -10 221 -10Q187 -10 162 2T124 33T105 68T98 100Q97 107 97 248V385H18V422H27Z","M90 368Q84 378 76 380T40 385H18V431H24L43 430Q62 430 84 429T116 428Q206 428 221 431H229V385H215Q177 383 177 368Q177 367 221 239L265 113L339 328L333 345Q323 374 316 379Q308 384 278 385H258V431H264Q270 428 348 428Q439 428 454 431H461V385H452Q404 385 404 369Q404 366 418 324T449 234T481 143L496 100L537 219Q579 341 579 347Q579 363 564 373T530 385H522V431H529Q541 428 624 428Q692 428 698 431H703V385H697Q696 385 691 385T682 384Q635 377 619 334L559 161Q546 124 528 71Q508 12 503 1T487 -11H479Q460 -11 456 -4Q455 -3 407 133L361 267Q359 263 266 -4Q261 -11 243 -11H238Q225 -11 220 -3L90 368Z","M273 0Q255 3 146 3Q43 3 34 0H26V46H42Q70 46 91 49Q99 52 103 60Q104 62 104 224V385H33V431H104V497L105 564L107 574Q126 639 171 668T266 704Q267 704 275 704T289 705Q330 702 351 679T372 627Q372 604 358 590T321 576T284 590T270 627Q270 647 288 667H284Q280 668 273 668Q245 668 223 647T189 592Q183 572 182 497V431H293V385H185V225Q185 63 186 61T189 57T194 54T199 51T206 49T213 48T222 47T231 47T241 46T251 46H282V0H273Z","M36 46H50Q89 46 97 60V68Q97 77 97 91T98 122T98 161T98 203Q98 234 98 269T98 328L97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 60 434T96 436Q112 437 131 438T160 441T171 442H174V373Q213 441 271 441H277Q322 441 343 419T364 373Q364 352 351 337T313 322Q288 322 276 338T263 372Q263 381 265 388T270 400T273 405Q271 407 250 401Q234 393 226 386Q179 341 179 207V154Q179 141 179 127T179 101T180 81T180 66V61Q181 59 183 57T188 54T193 51T200 49T207 48T216 47T225 47T235 46T245 46H276V0H267Q249 3 140 3Q37 3 28 0H20V46H36Z","M376 495Q376 511 376 535T377 568Q377 613 367 624T316 637H298V660Q298 683 300 683L310 684Q320 685 339 686T376 688Q393 689 413 690T443 693T454 694H457V390Q457 84 458 81Q461 61 472 55T517 46H535V0Q533 0 459 -5T380 -11H373V44L365 37Q307 -11 235 -11Q158 -11 96 50T34 215Q34 315 97 378T244 442Q319 442 376 393V495ZM373 342Q328 405 260 405Q211 405 173 369Q146 341 139 305T131 211Q131 155 138 120T173 59Q203 26 251 26Q322 26 373 103V342Z","M36 -148H50Q89 -148 97 -134V-126Q97 -119 97 -107T97 -77T98 -38T98 6T98 55T98 106Q98 140 98 177T98 243T98 296T97 335T97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 61 434T98 436Q115 437 135 438T165 441T176 442H179V416L180 390L188 397Q247 441 326 441Q407 441 464 377T522 216Q522 115 457 52T310 -11Q242 -11 190 33L182 40V-45V-101Q182 -128 184 -134T195 -145Q216 -148 244 -148H260V-194H252L228 -193Q205 -192 178 -192T140 -191Q37 -191 28 -194H20V-148H36ZM424 218Q424 292 390 347T305 402Q234 402 182 337V98Q222 26 294 26Q345 26 384 80T424 218Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M383 58Q327 -10 256 -10H249Q124 -10 105 89Q104 96 103 226Q102 335 102 348T96 369Q86 385 36 385H25V408Q25 431 27 431L38 432Q48 433 67 434T105 436Q122 437 142 438T172 441T184 442H187V261Q188 77 190 64Q193 49 204 40Q224 26 264 26Q290 26 311 35T343 58T363 90T375 120T379 144Q379 145 379 161T380 201T380 248V315Q380 361 370 372T320 385H302V431Q304 431 378 436T457 442H464V264Q464 84 465 81Q468 61 479 55T524 46H542V0Q540 0 467 -5T390 -11H383V58Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q351 442 364 440T387 434T406 426T421 417T432 406T441 395T448 384T452 374T455 366L457 361L460 365Q463 369 466 373T475 384T488 397T503 410T523 422T546 432T572 439T603 442Q729 442 740 329Q741 322 741 190V104Q741 66 743 59T754 49Q775 46 803 46H819V0H811L788 1Q764 2 737 2T699 3Q596 3 587 0H579V46H595Q656 46 656 62Q657 64 657 200Q656 335 655 343Q649 371 635 385T611 402T585 404Q540 404 506 370Q479 343 472 315T464 232V168V108Q464 78 465 68T468 55T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M137 305T115 305T78 320T63 359Q63 394 97 421T218 448Q291 448 336 416T396 340Q401 326 401 309T402 194V124Q402 76 407 58T428 40Q443 40 448 56T453 109V145H493V106Q492 66 490 59Q481 29 455 12T400 -6T353 12T329 54V58L327 55Q325 52 322 49T314 40T302 29T287 17T269 6T247 -2T221 -8T190 -11Q130 -11 82 20T34 107Q34 128 41 147T68 188T116 225T194 253T304 268H318V290Q318 324 312 340Q290 411 215 411Q197 411 181 410T156 406T148 403Q170 388 170 359Q170 334 154 320ZM126 106Q126 75 150 51T209 26Q247 26 276 49T315 109Q317 116 318 175Q318 233 317 233Q309 233 296 232T251 223T193 203T147 166T126 106Z","M370 305T349 305T313 320T297 358Q297 381 312 396Q317 401 317 402T307 404Q281 408 258 408Q209 408 178 376Q131 329 131 219Q131 137 162 90Q203 29 272 29Q313 29 338 55T374 117Q376 125 379 127T395 129H409Q415 123 415 120Q415 116 411 104T395 71T366 33T318 2T249 -11Q163 -11 99 53T34 214Q34 318 99 383T250 448T370 421T404 357Q404 334 387 320Z","M121 647Q121 657 125 670T137 683Q138 683 209 688T282 694Q294 694 294 686Q294 679 244 477Q194 279 194 272Q213 282 223 291Q247 309 292 354T362 415Q402 442 438 442Q468 442 485 423T503 369Q503 344 496 327T477 302T456 291T438 288Q418 288 406 299T394 328Q394 353 410 369T442 390L458 393Q446 405 434 405H430Q398 402 367 380T294 316T228 255Q230 254 243 252T267 246T293 238T320 224T342 206T359 180T365 147Q365 130 360 106T354 66Q354 26 381 26Q429 26 459 145Q461 153 479 153H483Q499 153 499 144Q499 139 496 130Q455 -11 378 -11Q333 -11 305 15T277 90Q277 108 280 121T283 145Q283 167 269 183T234 206T200 217T182 220H180Q168 178 159 139T145 81T136 44T129 20T122 7T111 -2Q98 -11 83 -11Q66 -11 57 -1T48 16Q48 26 85 176T158 471L195 616Q196 629 188 632T149 637H144Q134 637 131 637T124 640T121 647Z"],"math":{"e":{"w":4.423,"h":0.716,"d":0.082,"p":[[0,1,1,0,0,1,0,0,556],[1,1,1,750,0,2,0,0,429],[2,1,1,1739,0,3,0,0,722],[3,1,1,3073,0,4,0,0,726],[1,1,1,3990,0,5,0,0,429]],"b":{"1":[47,-12,556,694],"2":[784,-11,1179,442],"3":[1795,133,2461,367],"4":[3108,0,3799,716],"5":[4024,-11,4419,442],"all":[47,-12,4419,716]}},"cl":{"w":12.236,"h":1.381,"d":0.88,"p":[[4,1,1,0,0,1,0,0,429],[5,0.707,0.707,499,-150,1,0,0,467],[2,1,1,1448,0,2,0,0,722],[6,1,1,3002,676,3,0,0,263],[7,1,1,3280,676,3,0,0,255],[8,1,1,3558,676,3,0,0,542],[9,1,1,4114,676,3,0,0,511],[10,1,1,4642,676,3,0,0,359],[11,1,1,5286,676,3,0,0,522],[12,1,1,5842,676,3,0,0,415],[13,1,1,6286,676,3,0,0,333],[14,1,1,6675,676,3,0,0,703],[12,1,1,7397,676,3,0,0,415],[12,1,1,7841,676,3,0,0,415],[8,1,1,8285,676,3,0,0,542],[15,1,1,9091,676,3,0,0,372],[16,1,1,9397,676,3,0,0,364],[7,1,1,9789,676,3,0,0,255],[12,1,1,10067,676,3,0,0,415],[8,1,1,10511,676,3,0,0,542],[17,1,1,11067,676,3,0,0,535],[10,1,1,11623,676,3,0,0,359],[18,1,1,4667,-686,4,0,0,522],[19,1,1,5223,-686,4,0,0,471],[10,1,1,5723,-686,4,0,0,359],[10,1,1,6117,-686,4,0,0,359],[7,1,1,6511,-686,4,0,0,255],[11,1,1,6789,-686,4,0,0,522],[6,1,1,7345,-686,4,0,0,263],[12,1,1,7623,-686,4,0,0,415],[6,1,1,8317,-686,4,0,0,263],[7,1,1,8595,-686,4,0,0,255],[8,1,1,8873,-686,4,0,0,542],[9,1,1,9429,-686,4,0,0,511],[10,1,1,9957,-686,4,0,0,359],[-1,1,1,2902,220,0,9215,60,9215]],"b":{"0":[2902,220,12117,280],"1":[39,-158,829,442],"2":[1504,133,2170,367],"3":[3028,665,11982,1381],"4":[4687,-880,10316,8],"all":[39,-880,12117,1381]}},"cs":{"w":10.232,"h":1.342,"d":0.697,"p":[[1,1,1,0,0,1,0,0,429],[5,0.707,0.707,466,-150,1,0,0,467],[2,1,1,1415,0,2,0,0,722],[20,1,1,6241,676,3,0,0,427],[10,1,1,2969,-686,4,0,0,359],[21,1,1,3363,-686,4,0,0,542],[22,1,1,3919,-686,4,0,0,819],[19,1,1,5002,-686,4,0,0,471],[15,1,1,5502,-686,4,0,0,372],[17,1,1,6058,-686,4,0,0,535],[7,1,1,6614,-686,4,0,0,255],[10,1,1,6892,-686,4,0,0,359],[13,1,1,7286,-686,4,0,0,333],[23,1,1,7675,-686,4,0,0,493],[8,1,1,8175,-686,4,0,0,542],[24,1,1,8731,-686,4,0,0,415],[12,1,1,9175,-686,4,0,0,415],[10,1,1,9619,-686,4,0,0,359],[-1,1,1,2869,220,6,7244,60,7244]],"b":{"1":[34,-158,796,442],"2":[1471,133,2137,367],"3":[6324,676,6668,1342],"4":[3002,-697,9978,19],"6":[2869,220,10113,280],"all":[34,-697,10113,1342]}},"$0":{"w":0.947,"h":0.694,"d":0.158,"p":[[25,1,1,0,0,0,0,0,503],[5,0.707,0.707,554,-150,0,0,0,467]],"b":{"0":[48,-158,884,694],"all":[48,-158,884,694]}},"$1":{"w":0.859,"h":0.442,"d":0.158,"p":[[1,1,1,0,0,0,0,0,429],[5,0.707,0.707,466,-150,0,0,0,467]],"b":{"0":[34,-158,796,442],"all":[34,-158,796,442]}},"$2":{"w":0.75,"h":0.716,"d":0,"p":[[3,1,1,0,0,0,0,0,726]],"b":{"0":[35,0,726,716],"all":[35,0,726,716]}},"$3":{"w":0.583,"h":0.694,"d":0.012,"p":[[0,1,1,0,0,0,0,0,556]],"b":{"0":[47,-12,556,694],"all":[47,-12,556,694]}},"$4":{"w":0.892,"h":0.442,"d":0.158,"p":[[4,1,1,0,0,0,0,0,429],[5,0.707,0.707,499,-150,0,0,0,467]],"b":{"0":[39,-158,829,442],"all":[39,-158,829,442]}}},"symbols":[{"m":"$0","say":"k sub v","mean":"the degree of node v: how many neighbors it has","col":"#D42A68"},{"m":"$1","say":"c sub v","mean":"the centrality of node v: how important it is","col":"#E0480E"},{"m":"$2","say":"A","mean":"the adjacency matrix: 1 where two nodes are joined, 0 where not","col":"#7A45E6"},{"m":"$3","say":"lambda","mean":"one single number that rescales the scores, so they do not grow forever","col":"#2456F5"},{"m":"$4","say":"e sub v","mean":"the clustering coefficient of node v, between 0 and 1","col":"#2456F5"}],"words":[{"word":"node features","mean":"numbers that describe a node, for an ordinary model"},{"word":"node degree","mean":"how many neighbors a node has"},{"word":"centrality","mean":"a score for how important a node is in the graph"},{"word":"eigenvector centrality","mean":"you are important if your neighbors are important"},{"word":"eigenvector","mean":"a list that a matrix only stretches or shrinks"},{"word":"eigenvalue λ","mean":"how much the matrix stretches its eigenvector"},{"word":"shortest path","mean":"the way between two nodes with the fewest steps"},{"word":"betweenness centrality","mean":"how many shortest paths go through a node"},{"word":"closeness centrality","mean":"one divided by the total distance to all other nodes"},{"word":"ego network","mean":"a node, its neighbors, and the links between them"},{"word":"clustering coefficient","mean":"the share of a node's friend pairs that are linked"},{"word":"graphlet","mean":"a small connected pattern of nodes, seen from one of its nodes"},{"word":"orbit","mean":"a place where you can stand in a graphlet"},{"word":"graphlet degree vector","mean":"how often a node stands in each orbit. GDV for short"}]};
LESSON(
  (() => {
    const G = { A: [330, 340], C: [560, 340], B: [560, 620], D: [800, 480], E: [1040, 480] },
      GE = "A-C B-C B-D C-D D-E",
      YL = "#FFC933";
    return {
      id: "2.1",
      tex: {
        e: "\\t1{\\lambda}\\,\\t2{c}\\;\\t3{=}\\;\\t4{A}\\,\\t5{c}",
        cl: "\\t1{e_v}\\;\\t2{=}\\;\\frac{\\t3{\\text{links between friends}}}{\\t4{\\text{possible links}}}",
        cs: "\\t1{c_v}\\;\\t2{=}\\;\\t6{\\frac{\\t3{1}}{\\t4{\\text{sum of distances}}}}",
      },
      symbols: [
        { tex: "k_v", col: "#D42A68", say: "k sub v", mean: "the degree of node v: how many neighbors it has" },
        { tex: "c_v", col: "#E0480E", say: "c sub v", mean: "the centrality of node v: how important it is" },
        { tex: "A", col: "#7A45E6", say: "A", mean: "the adjacency matrix: 1 where two nodes are joined, 0 where not" },
        {
          tex: "\\lambda",
          col: "#2456F5",
          say: "lambda",
          mean: "one single number that rescales the scores, so they do not grow forever",
        },
        { tex: "e_v", col: "#2456F5", say: "e sub v", mean: "the clustering coefficient of node v, between 0 and 1" },
      ],
      scenes: [
        {
          name: "The old recipe",
          bg: "orange",
          open: { n: "2.1", t: "Describe|a *node*", sub: "Turning one node into useful numbers", size: 128 },
          dot: [1000, 715, 0.85],
          chips: [["a", "node features", "numbers that describe a node, for an ordinary model"]],
          say: [
            "Before neural networks for graphs, people used a simple recipe. [a]Describe each node with a few numbers, called features. [b]Then hand those numbers to an ordinary model, like a random forest, to make the prediction.",
            "[c]So the numbers matter most. Which numbers describe a node well?",
          ],
          draw(S) {
            const { P } = S,
              a = S.sC(1290, 250, 62, 6),
              b = S.sBox(1290, 470, 250, 110, 6),
              c = S.sBox(1290, 690, 250, 120, 6);
            S.arrow(a, b, S.q("a", 0.5, 0.4));
            S.arrow(b, c, S.q("b", 0.5, 0.4));
            S.circ(1290, 250, 62 * S.back(S.q(1, 0.5, 0.6)), P.yellow, P.ink, 6);
            S.vec([0.9, 0.4, 0.7, 0.2], 1290, 470, { dir: "h", w: 62, h: 100, q: S.q("a", 0.5, 0.6), col: P.blue });
            S.mach("model", 1290, 690, 250, 120, { q: S.q("b", 0.5, 0.6) });
          },
        },
        {
          name: "Count the friends",
          bg: "paper",
          t: [[1, "First idea: the *degree*"]],
          dot: [1390, 640, 1],
          chips: [["w1", "node degree", "how many neighbors a node has"]],
          say: [
            "[w1]The simplest number is the degree. Just count the neighbors. [a]C and D have three. [b]B has two. [c]A and E have one.",
            "But degree treats every neighbor the same. [d]B has two links and A has only one. But who are those links to? Degree does not say.",
          ],
          draw(S) {
            const { P } = S,
              t = (v, c, d) => ["k = " + v, S.q(c, 0.5, d), P.mp, 0, -104, 40];
            S.net(G, GE, {
              r: 62,
              id: "g",
              col: YL,
              tag: {
                C: t(3, "a", 0.2),
                D: t(3, "a", 0.6),
                B: ["k = 2", S.q("b", 0.5, 0.2), P.mp, -150, 0, 40],
                A: t(1, "c", 0.2),
                E: t(1, "c", 0.6),
              },
              hl: { "B-C": S.win("d", null), "B-D": S.win("d", null), "A-C": S.win("d", null) },
            });
            S.pill("who are they?", 820, 720, { size: 46, fill: P.ink, q: S.q("d", 0.5, 2) });
          },
        },
        {
          name: "Important friends",
          bg: "yellow",
          t: "Important friends make you *important*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [
            ["w1", "centrality", "a score for how important a node is in the graph"],
            ["w2", "eigenvector centrality", "you are important if your neighbors are important"],
          ],
          say: [
            "So let us ask how important a node is. [w1]A score for that is called a centrality, and there are several. Our first one says: you are important if your neighbors are important. [w2]This is eigenvector centrality.",
            "That sounds circular, but we can compute it. [a]Give every node a score of one. [b]Then replace each score by the sum of the neighbors' scores, [c]and shrink all of them, so the biggest is one again. Repeat until nothing changes.",
            "[d]Here is where it settles. C and D win, with a score of one. B gets zero point eight seven. A and E get zero point four three.",
          ],
          draw(S) {
            const { P } = S,
              on = S.on("d"),
              f = { A: "0.43", B: "0.87", C: "1", D: "1", E: "0.43" },
              sz = { A: 52, B: 68, C: 76, D: 76, E: 52 },
              g = S.q("d", 0.8),
              n = { A: "1", B: "2", C: "3", D: "3", E: "1" },
              h = { A: "0.33", B: "0.67", C: "1", D: "1", E: "0.33" };
            S.net(G, GE, {
              x: -20,
              rr: (k) => S.lerp(62, sz[k], g),
              col: (k) => S.mix(P.yellow, P.orange, g * { A: 0.1, B: 0.6, C: 1, D: 1, E: 0.1 }[k]),
              size: 36,
              txt: Object.fromEntries(
                "ABCDE".split("").map((k) => [
                  k,
                  [
                    [1, k],
                    ["a", "1"],
                    [["b", 2.2], n[k]],
                    [["c", 0.8], h[k]],
                    [["d", 0.3], f[k]],
                  ],
                ]),
              ),
              pk: ["A-C", "C-A", "B-C", "C-B", "B-D", "D-B", "C-D", "D-C", "D-E", "E-D"].map((e) => [e, "b", 0.5]),
            });
            S.pill("add up your neighbors", 1260, 320, { size: 36, fill: P.blue, q: S.q("b", 0.5, 0.4) });
            S.pill("shrink, then repeat", 1260, 420, { size: 36, fill: P.ink, q: S.q("c", 0.5, 0.3) });
            S.pill("settled", 1260, 520, { size: 40, fill: P.orange, q: S.q("d", 0.5, 0.6) });
          },
        },
        {
          name: "The same thing as math",
          bg: "blue",
          t: "The same rule, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          chips: [
            ["e", "eigenvector", "a list that a matrix only stretches or shrinks"],
            ["w1", "eigenvalue λ", "how much the matrix stretches its eigenvector"],
          ],
          say: [
            "Here is that rule as a formula. [a]Small {*c*|c} is the list of all the scores. [b]Multiplying by the matrix {*A*|A} adds up the neighbors, for every node at once.",
            "[c]And lambda is just one number, that does the shrinking. [d]Check it for node C. Its neighbors have zero point four three, zero point eight seven, and one. The sum is two point three. Lambda is also two point three, so C gets one.",
            "[e]A list that only gets rescaled by the matrix is called an eigenvector, [w1]and lambda is its eigenvalue. A graph has several. We take the largest one, because only that one gives every node a positive score.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7),
              y = S.lerp(440, 335, u),
              z = S.lerp(230, 150, u);
            S.read("e", {
              x: 720,
              y,
              z,
              cols: { 1: P.mb, 2: P.mo, 4: P.ml, 5: P.mo },
              ly: S.lerp(690, 500, u),
              st: [
                ["a", [2, 5], "all the scores", P.orange],
                ["b", [4], "add up the neighbors", P.ml],
                ["c", [1], "one number", P.blue],
                ["d", null],
              ],
            });
            if (S.on("d")) {
              S.lab("0.43 + 0.87 + 1 = 2.30", 720, 560, { size: 66, q: S.q("d", 0.5, 1.2) });
              S.lab("2.30 ÷ 2.30 = 1", 720, 660, { size: 66, col: P.mo, q: S.q("d", 0.5, 6.5) });
              S.pill("c = eigenvector", 480, 762, { size: 40, fill: P.orange, q: S.q("e", 0.5, 1.4) });
              S.pill("λ = largest eigenvalue", 930, 762, { size: 40, fill: P.blue, q: S.q("e", 0.5, 3.6) });
            }
          },
        },
        {
          name: "The bridge",
          bg: "pink",
          t: "Do paths go *through* you?",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [
            ["w1", "shortest path", "the way between two nodes with the fewest steps"],
            ["w2", "betweenness centrality", "how many shortest paths go through a node"],
          ],
          say: [
            "The next centrality. [w1]A node is important if many shortest paths go through it. [w2]This is betweenness centrality.",
            "[a]From A to B, the shortest way goes through C. [b]From A to D, through C again. [c]And from A to E, through C, and then D. [d]So C sits on three shortest paths. D sits on three as well. The others sit on none.",
            "Think of a bridge in a city. [e]Everybody has to cross it.",
          ],
          draw(S) {
            const { P } = S,
              a = S.win("a", "b"),
              b = S.win("b", "c"),
              c = S.win("c", "d"),
              d = S.win("d", null);
            S.net(G, GE, {
              x: -20,
              y: 25,
              r: 62,
              col: YL,
              hl: { "A-C": Math.max(a, b, c), "B-C": a, "C-D": Math.max(b, c), "D-E": c },
              ring: { C: [P.orange, Math.max(a, b, c, d)], D: [P.orange, Math.max(c, d)] },
              pk: [
                ["A-C", "a", 0.4],
                ["C-B", "a", 1.5],
                ["A-C", "b", 0.3],
                ["C-D", "b", 1.4],
                ["A-C", "c", 0.3],
                ["C-D", "c", 1.4],
                ["D-E", "c", 2.5],
              ],
              tag: {
                C: ["3 paths", S.q("d", 0.5, 0.3), P.orange, 0, -105, 38],
                D: ["3 paths", S.q("d", 0.5, 2.2), P.orange, 20, -105, 38],
              },
            });
            S.pill("like a bridge", 1260, 300, { size: 44, fill: P.ink, q: S.q("e", 0.5) });
          },
        },
        {
          name: "Close to everyone",
          bg: "lilac",
          t: "How *close* are you to everyone?",
          card: [90, 205, 1420, 610],
          dot: [1405, 705, 0.6],
          chips: [["w1", "closeness centrality", "one divided by the total distance to all other nodes"]],
          say: [
            "And one more. How near are you to all the others? [w1]This is closeness centrality. [a]Count the steps from D. Two to A, one to B, one to C, and one to E. That makes five.",
            "[b]Now from A. One to C, two to B, two to D, and three to E. That makes eight.",
            "[c]Closeness is one divided by that sum. So D gets one fifth, [d]and A gets one eighth. D is closer to everyone.",
          ],
          draw(S) {
            const { P } = S,
              D = { A: 2, B: 1, C: 1, E: 1, D: 0 },
              Q = { A: 0, C: 1, B: 2, D: 2, E: 3 },
              f = (k) => [
                [1, k],
                ["a", k === "D" ? "D" : String(D[k])],
                ["b", k === "A" ? "A" : String(Q[k])],
                ["c", k],
              ];
            S.net(G, GE, {
              x: -30,
              y: -20,
              r: 60,
              col: (k) =>
                S.mix(
                  S.mix(P.yellow, P.orange, k === "D" ? S.win("a", "b") + S.win("c", null) : 0),
                  P.blue,
                  k === "A" ? S.win("b", "c") + S.win("d", null) : 0,
                ),
              txt: Object.fromEntries("ABCDE".split("").map((k) => [k, f(k)])),
            });
            S.lab("D:  2 + 1 + 1 + 1 = 5", 1240, 300, { size: 40, col: P.mo, q: S.q("a", 0.5, 1.5) });
            S.lab("A:  1 + 2 + 2 + 3 = 8", 1240, 370, { size: 40, col: P.mb, q: S.q("b", 0.5, 1.5) });
            S.pill("D: 1/5", 1190, 590, { size: 46, fill: P.orange, q: S.q("c", 0.5, 2.2) });
            S.pill("A: 1/8", 1000, 700, { size: 46, fill: P.blue, q: S.q("d", 0.5, 0.2) });
          },
        },
        {
          name: "Are your friends friends?",
          bg: "paper",
          t: [[1, "Are your friends *friends?*"]],
          card: [860, 225, 640, 560, "c"],
          dot: [760, 300, 0.62],
          chips: [
            ["w1", "ego network", "a node, its neighbors, and the links between them"],
            ["w2", "clustering coefficient", "the share of a node's friend pairs that are linked"],
          ],
          say: [
            "So far, we measured importance. Now let us look at the shape around a node. Are your friends also friends with each other?",
            "[a]Take node v. It has four friends. [w1]Together with the links among them, they are its ego network. [b]Four friends can form six pairs. [c]Here, three of those pairs are linked.",
            "[d]Three out of six is one half. [w2]This is the clustering coefficient. One means all your friends know each other. Zero means none do.",
            "[e]And every linked pair makes a triangle with you. So we are really counting triangles.",
          ],
          draw(S) {
            const { P } = S,
              N = { v: [430, 505, "v"], a: [240, 320, ""], b: [620, 320, ""], c: [240, 690, ""], d: [620, 690, ""] },
              p = "a-b a-d a-c b-c b-d c-d".split(" "),
              q = S.win("b", "c");
            if (S.on("e"))
              S.fade(S.q("e", 0.6) * 0.8, () => {
                for (const [i, j] of ["ab", "ac", "cd"])
                  (S.c.beginPath(),
                    S.c.moveTo(430, 505),
                    S.c.lineTo(N[i][0], N[i][1]),
                    S.c.lineTo(N[j][0], N[j][1]),
                    S.c.closePath(),
                    S.fill("#FFD9A8"));
              });
            S.net(N, "v-a v-b v-c v-d a-b a-c c-d", {
              r: 58,
              col: (k) => (k === "v" ? P.orange : P.sky),
              eq: (e, i) => (i < 4 ? S.q(1, 0.5, 0.8 + i * 0.1) : S.q("c", 0.5, 0.2 + (i - 4) * 0.4)),
              hl: { "a-b": S.win("c", null), "a-c": S.win("c", null), "c-d": S.win("c", null) },
            });
            if (q > 0)
              p.forEach((e, i) => {
                const [a, b] = e.split("-");
                S.link(S.sC(N[a][0], N[a][1], 58), S.sC(N[b][0], N[b][1], 58), {
                  q: S.q("b", 0.4, 0.3 + i * 0.2),
                  dash: [3, 20],
                  w: 8,
                  col: P.mb,
                  alpha: q,
                  bend: e === "a-d" || e === "b-c" ? 0.22 : 0,
                });
              });
            S.lab("linked pairs: 3", 1180, 360, { size: 52, col: P.mo, q: S.q("c", 0.5, 1) });
            S.lab("possible pairs: 6", 1180, 450, { size: 52, col: P.mb, q: S.q("c", 0.5, 1.5) });
            S.lab("3 ÷ 6 = 0.5", 1180, 560, { size: 76, q: S.q("d", 0.5, 0.3) });
            S.pill("3 triangles", 1180, 690, { size: 44, fill: P.orange, q: S.q("e", 0.5, 0.6) });
          },
        },
        {
          name: "Count every small pattern",
          bg: "yellow",
          t: "Count every *small pattern*",
          card: [90, 205, 1420, 610],
          dot: [1405, 335, 0.55],
          chips: [
            ["a", "graphlet", "a small connected pattern of nodes, seen from one of its nodes"],
            ["w1", "orbit", "a place where you can stand in a graphlet"],
            ["w2", "graphlet degree vector", "how often a node stands in each orbit. GDV for short"],
          ],
          say: [
            "Why stop at triangles? [a]Take every small connected pattern, and every place you can stand in it. These are called graphlets. [b]With up to three nodes, [w1]there are four places, called orbits: the end of an edge, the middle of a path, a corner of a triangle, and the end of a path.",
            "[c]Now count, for node v, how often it stands in each place. [d]It ends two edges. It is the middle of one path. It is in no triangle. And it ends two paths.",
            "[e]So v becomes the list two, one, zero, two. [w2]This is its graphlet degree vector. With patterns of up to five nodes, you get seventy three numbers. That is a detailed fingerprint of the area around the node.",
          ],
          draw(S) {
            const { P } = S,
              r = 26,
              Y0 = S.lerp(420, 330, S.q("c", 0.6)),
              dot = (x, y, h, q) => S.circ(x, y, r * S.back(q), h ? P.orange : P.sky, P.ink, 5),
              X = [300, 560, 820, 1080],
              q = (i) => S.q("b", 0.5, 0.2 + i * 0.8),
              W = [
                [
                  [0, -45, 1],
                  [0, 45],
                ],
                [
                  [-55, 45],
                  [0, -35, 1],
                  [55, 45],
                ],
                [
                  [-55, 45],
                  [0, -40, 1],
                  [55, 45],
                ],
                [
                  [-55, -35, 1],
                  [0, 45],
                  [55, -35],
                ],
              ],
              E = [
                [[0, 1]],
                [
                  [0, 1],
                  [1, 2],
                ],
                [
                  [0, 1],
                  [1, 2],
                  [0, 2],
                ],
                [
                  [0, 1],
                  [1, 2],
                ],
              ],
              V = ["2", "1", "0", "2"];
            S.fade(1, () => {
              W.forEach((w, i) => {
                const e = S.on("b") ? q(i) : 0;
                if (!e) return;
                const p = w.map((v) => S.sC(X[i] + v[0], Y0 + v[1], r, 5));
                E[i].forEach(([a, b]) => S.link(p[a], p[b], { q: e, w: 7 }));
                w.forEach((v) => dot(X[i] + v[0], Y0 + v[1], v[2], e));
                S.cell(V[i], X[i], 460, 100, 88, {
                  q: S.q("d", 0.4, 0.4 + i * 1.9),
                  size: 48,
                  hot: S.win(["d", 0.4 + i * 1.9], ["d", 2.3 + i * 1.9]),
                });
              });
            });
            S.show(1, "b", () =>
              S.pill("graphlets = small patterns", 690, 430, { size: 52, fill: P.ink, q: S.q(1, 0.5, 0.8) }),
            );
            if (S.on("c")) {
              const s = (k) => S.win(["d", 0.4 + k * 1.9], ["d", 2.3 + k * 1.9]);
              S.net(
                { p: [330, 660, ""], x: [510, 660, ""], v: [690, 660, "v"], y: [870, 660, ""], w: [1050, 660, ""] },
                "v-x v-y x-p y-w",
                {
                  at: "c",
                  r: 50,
                  col: (k) => (k === "v" ? P.orange : P.sky),
                  hl: {
                    "v-x": Math.max(s(0), s(1), s(3)),
                    "v-y": Math.max(s(0), s(1), s(3)),
                    "x-p": s(3),
                    "y-w": s(3),
                  },
                  hc: P.blue,
                },
              );
            }
            S.pill("73 numbers", 1290, 660, { size: 40, fill: P.blue, q: S.q("e", 0.5, 4) });
          },
        },
        {
          name: "Remember",
          bg: "blue",
          recap: [
            "Degree counts neighbors. Centrality asks how important a node is",
            "Clustering and graphlets describe the shape around a node",
            "Importance finds the stars. Shape finds the role a node plays",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Degree counts neighbors, and centrality asks how important a node is. [b]Clustering and graphlets describe the shape around a node. [c]Importance helps you find the stars, like a famous user. Shape helps you find the role, like what a protein does in a cell.",
          ],
        },
      ],
    };
  })(),
);
