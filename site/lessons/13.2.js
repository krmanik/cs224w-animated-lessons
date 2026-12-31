(window.BUILD=window.BUILD||{})["13.2"]={"say":["Anybody can draw circles around some nodes and call them groups. But which grouping is a good one? We need a score. It is called modularity, and it asks one simple question: are there more edges inside the groups than you would expect by chance?","Chance means: mix all the connections, but every node keeps its degree. Imagine that each node holds as many loose ends as it has edges. Here there are seven edges, so there are fourteen ends. Now join the ends at random. Two nodes may even be joined twice. That is a multigraph.","A node with many ends gets many connections, also by chance. So we expect an edge between two popular nodes more often than between two quiet ones.","Here is the number we expect between two nodes. Node *i* has *k i* ends. Each one lands on node *j* with a chance of *k j*, out of all the ends, two times *m*.","In our graph, the two middle nodes have degree three. Three times three, divided by fourteen, is zero point six four. Two corner nodes: two times two over fourteen, zero point two nine.","Is that fair? Yes. Add up the expected numbers over all the pairs, and you get exactly as many edges as in the real graph. Here, that is seven.","Now the score. Go through all pairs of nodes in the same group. Is there really an edge? One or zero. Subtract what we expected by chance. Finally, divide by the number of all ends, so that big and small graphs can be compared.","So Q is the share of edges inside the groups, minus the share that chance would give.","Try three groupings on our graph. The two triangles: Q is zero point three six. Good groups. Everybody in one single group: exactly zero. That is no better than chance. And a silly mix, one here and one there: minus zero point two two. Worse than chance.","Q lies between minus one and one. Values from about zero point three to zero point seven mean that the graph really has groups.","Now we can turn the question around. Finding good groups means: find the grouping with the highest Q. The score even tells us how many groups there are. We do not have to say it in advance.","But trying every grouping would take forever. In the next lesson, a fast method finds very good ones.","Three things to remember. Good groups have more edges inside than chance would give. Chance means: mix the edges, but keep every degree. The modularity, Q, measures it, and higher is better."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.2653],["w1",0,0.4735]],"g1":0},{"g0":1,"cues":[["w1",1,0],["a",1,0.2581],["b",1,0.6918],["w2",1,0.9247]],"g1":2},{"g0":3,"cues":[["w1",3,0],["a",3,0.3221],["b",3,0.4631],["c",3,0.7785],["d",4,0],["e",5,0]],"g1":5},{"g0":6,"cues":[["a",6,0.0661],["b",6,0.2819],["c",6,0.4493],["d",6,0.6123],["e",7,0]],"g1":7},{"g0":8,"cues":[["a",8,0.1339],["b",8,0.3661],["c",8,0.6654],["d",9,0]],"g1":9},{"g0":10,"cues":[["a",10,0.1958],["b",10,0.5397],["c",11,0]],"g1":11},{"g0":12,"cues":[["a",12,0.1368],["b",12,0.4474],["c",12,0.7211]],"g1":12}],"glyphs":["M28 218Q28 273 48 318T98 391T163 433T229 448Q282 448 320 430T378 380T406 316T415 245Q415 238 408 231H126V216Q126 68 226 36Q246 30 270 30Q312 30 342 62Q359 79 369 104L379 128Q382 131 395 131H398Q415 131 415 121Q415 117 412 108Q393 53 349 21T250 -11Q155 -11 92 58T28 218ZM333 275Q322 403 238 411H236Q228 411 220 410T195 402T166 381T143 340T127 274V267H333V275Z","M201 0Q189 3 102 3Q26 3 17 0H11V46H25Q48 47 67 52T96 61T121 78T139 96T160 122T180 150L226 210L168 288Q159 301 149 315T133 336T122 351T113 363T107 370T100 376T94 379T88 381T80 383Q74 383 44 385H16V431H23Q59 429 126 429Q219 429 229 431H237V385Q201 381 201 369Q201 367 211 353T239 315T268 274L272 270L297 304Q329 345 329 358Q329 364 327 369T322 376T317 380T310 384L307 385H302V431H309Q324 428 408 428Q487 428 493 431H499V385H492Q443 385 411 368Q394 360 377 341T312 257L296 236L358 151Q424 61 429 57T446 50Q464 46 499 46H516V0H510H502Q494 1 482 1T457 2T432 2T414 3Q403 3 377 3T327 1L304 0H295V46H298Q309 46 320 51T331 63Q331 65 291 120L250 175Q249 174 219 133T185 88Q181 83 181 74Q181 63 188 55T206 46Q208 46 208 23V0H201Z","M36 -148H50Q89 -148 97 -134V-126Q97 -119 97 -107T97 -77T98 -38T98 6T98 55T98 106Q98 140 98 177T98 243T98 296T97 335T97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 61 434T98 436Q115 437 135 438T165 441T176 442H179V416L180 390L188 397Q247 441 326 441Q407 441 464 377T522 216Q522 115 457 52T310 -11Q242 -11 190 33L182 40V-45V-101Q182 -128 184 -134T195 -145Q216 -148 244 -148H260V-194H252L228 -193Q205 -192 178 -192T140 -191Q37 -191 28 -194H20V-148H36ZM424 218Q424 292 390 347T305 402Q234 402 182 337V98Q222 26 294 26Q345 26 384 80T424 218Z","M370 305T349 305T313 320T297 358Q297 381 312 396Q317 401 317 402T307 404Q281 408 258 408Q209 408 178 376Q131 329 131 219Q131 137 162 90Q203 29 272 29Q313 29 338 55T374 117Q376 125 379 127T395 129H409Q415 123 415 120Q415 116 411 104T395 71T366 33T318 2T249 -11Q163 -11 99 53T34 214Q34 318 99 383T250 448T370 421T404 357Q404 334 387 320Z","M27 422Q80 426 109 478T141 600V615H181V431H316V385H181V241Q182 116 182 100T189 68Q203 29 238 29Q282 29 292 100Q293 108 293 146V181H333V146V134Q333 57 291 17Q264 -10 221 -10Q187 -10 162 2T124 33T105 68T98 100Q97 107 97 248V385H18V422H27Z","M376 495Q376 511 376 535T377 568Q377 613 367 624T316 637H298V660Q298 683 300 683L310 684Q320 685 339 686T376 688Q393 689 413 690T443 693T454 694H457V390Q457 84 458 81Q461 61 472 55T517 46H535V0Q533 0 459 -5T380 -11H373V44L365 37Q307 -11 235 -11Q158 -11 96 50T34 215Q34 315 97 378T244 442Q319 442 376 393V495ZM373 342Q328 405 260 405Q211 405 173 369Q146 341 139 305T131 211Q131 155 138 120T173 59Q203 26 251 26Q322 26 373 103V342Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M121 647Q121 657 125 670T137 683Q138 683 209 688T282 694Q294 694 294 686Q294 679 244 477Q194 279 194 272Q213 282 223 291Q247 309 292 354T362 415Q402 442 438 442Q468 442 485 423T503 369Q503 344 496 327T477 302T456 291T438 288Q418 288 406 299T394 328Q394 353 410 369T442 390L458 393Q446 405 434 405H430Q398 402 367 380T294 316T228 255Q230 254 243 252T267 246T293 238T320 224T342 206T359 180T365 147Q365 130 360 106T354 66Q354 26 381 26Q429 26 459 145Q461 153 479 153H483Q499 153 499 144Q499 139 496 130Q455 -11 378 -11Q333 -11 305 15T277 90Q277 108 280 121T283 145Q283 167 269 183T234 206T200 217T182 220H180Q168 178 159 139T145 81T136 44T129 20T122 7T111 -2Q98 -11 83 -11Q66 -11 57 -1T48 16Q48 26 85 176T158 471L195 616Q196 629 188 632T149 637H144Q134 637 131 637T124 640T121 647Z","M184 600Q184 624 203 642T247 661Q265 661 277 649T290 619Q290 596 270 577T226 557Q211 557 198 567T184 600ZM21 287Q21 295 30 318T54 369T98 420T158 442Q197 442 223 419T250 357Q250 340 236 301T196 196T154 83Q149 61 149 51Q149 26 166 26Q175 26 185 29T208 43T235 78T260 137Q263 149 265 151T282 153Q302 153 302 143Q302 135 293 112T268 61T223 11T161 -11Q129 -11 102 10T74 74Q74 91 79 106T122 220Q160 321 166 341T173 380Q173 404 156 404H154Q124 404 99 371T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Z","M78 250Q78 274 95 292T138 310Q162 310 180 294T199 251Q199 226 182 208T139 190T96 207T78 250Z","M297 596Q297 627 318 644T361 661Q378 661 389 651T403 623Q403 595 384 576T340 557Q322 557 310 567T297 596ZM288 376Q288 405 262 405Q240 405 220 393T185 362T161 325T144 293L137 279Q135 278 121 278H107Q101 284 101 286T105 299Q126 348 164 391T252 441Q253 441 260 441T272 442Q296 441 316 432Q341 418 354 401T367 348V332L318 133Q267 -67 264 -75Q246 -125 194 -164T75 -204Q25 -204 7 -183T-12 -137Q-12 -110 7 -91T53 -71Q70 -71 82 -81T95 -112Q95 -148 63 -167Q69 -168 77 -168Q111 -168 139 -140T182 -74L193 -32Q204 11 219 72T251 197T278 308T289 365Q289 372 288 376Z","M109 429Q82 429 66 447T50 491Q50 562 103 614T235 666Q326 666 387 610T449 465Q449 422 429 383T381 315T301 241Q265 210 201 149L142 93L218 92Q375 92 385 97Q392 99 409 186V189H449V186Q448 183 436 95T421 3V0H50V19V31Q50 38 56 46T86 81Q115 113 136 137Q145 147 170 174T204 211T233 244T261 278T284 308T305 340T320 369T333 401T340 431T343 464Q343 527 309 573T212 619Q179 619 154 602T119 569T109 550Q109 549 114 549Q132 549 151 535T170 489Q170 464 154 447T109 429Z","M21 287Q22 293 24 303T36 341T56 388T88 425T132 442T175 435T205 417T221 395T229 376L231 369Q231 367 232 367L243 378Q303 442 384 442Q401 442 415 440T441 433T460 423T475 411T485 398T493 385T497 373T500 364T502 357L510 367Q573 442 659 442Q713 442 746 415T780 336Q780 285 742 178T704 50Q705 36 709 31T724 26Q752 26 776 56T815 138Q818 149 821 151T837 153Q857 153 857 145Q857 144 853 130Q845 101 831 73T785 17T716 -10Q669 -10 648 17T627 73Q627 92 663 193T700 345Q700 404 656 404H651Q565 404 506 303L499 291L466 157Q433 26 428 16Q415 -11 385 -11Q372 -11 364 -4T353 8T350 18Q350 29 384 161L420 307Q423 322 423 345Q423 404 379 404H374Q288 404 229 303L222 291L189 157Q156 26 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 112 181Q151 335 151 342Q154 357 154 369Q154 405 129 405Q107 405 92 377T69 316T57 280Q55 278 41 278H27Q21 284 21 287Z","M399 -80Q399 -47 400 -30T402 -11V-7L387 -11Q341 -22 303 -22Q208 -22 138 35T51 201Q50 209 50 244Q50 346 98 438T227 601Q351 704 476 704Q514 704 524 703Q621 689 680 617T740 435Q740 255 592 107Q529 47 461 16L444 8V3Q444 2 449 -24T470 -66T516 -82Q551 -82 583 -60T625 -3Q631 11 638 11Q647 11 649 2Q649 -6 639 -34T611 -100T557 -165T481 -194Q399 -194 399 -87V-80ZM636 468Q636 523 621 564T580 625T530 655T477 665Q429 665 379 640Q277 591 215 464T153 216Q153 110 207 59Q231 38 236 38V46Q236 86 269 120T347 155Q372 155 390 144T417 114T429 82T435 55L448 64Q512 108 557 185T619 334T636 468ZM314 18Q362 18 404 39L403 49Q399 104 366 115Q354 117 347 117Q344 117 341 117T337 118Q317 118 296 98T274 52Q274 18 314 18Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z","M69 609Q69 637 87 653T131 669Q154 667 171 652T188 609Q188 579 171 564T129 549Q104 549 87 564T69 609ZM247 0Q232 3 143 3Q132 3 106 3T56 1L34 0H26V46H42Q70 46 91 49Q100 53 102 60T104 102V205V293Q104 345 102 359T88 378Q74 385 41 385H30V408Q30 431 32 431L42 432Q52 433 70 434T106 436Q123 437 142 438T171 441T182 442H185V62Q190 52 197 50T232 46H255V0H247Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 124T102 167T103 217T103 272T103 329Q103 366 103 407T103 482T102 542T102 586T102 603Q99 622 88 628T43 637H25V660Q25 683 27 683L37 684Q47 685 66 686T103 688Q120 689 140 690T170 693T181 694H184V367Q244 442 328 442Q451 442 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M295 316Q295 356 268 385T190 414Q154 414 128 401Q98 382 98 349Q97 344 98 336T114 312T157 287Q175 282 201 278T245 269T277 256Q294 248 310 236T342 195T359 133Q359 71 321 31T198 -10H190Q138 -10 94 26L86 19L77 10Q71 4 65 -1L54 -11H46H42Q39 -11 33 -5V74V132Q33 153 35 157T45 162H54Q66 162 70 158T75 146T82 119T101 77Q136 26 198 26Q295 26 295 104Q295 133 277 151Q257 175 194 187T111 210Q75 227 54 256T33 318Q33 357 50 384T93 424T143 442T187 447H198Q238 447 268 432L283 424L292 431Q302 440 314 448H322H326Q329 448 335 442V310L329 304H301Q295 310 295 316Z","M137 305T115 305T78 320T63 359Q63 394 97 421T218 448Q291 448 336 416T396 340Q401 326 401 309T402 194V124Q402 76 407 58T428 40Q443 40 448 56T453 109V145H493V106Q492 66 490 59Q481 29 455 12T400 -6T353 12T329 54V58L327 55Q325 52 322 49T314 40T302 29T287 17T269 6T247 -2T221 -8T190 -11Q130 -11 82 20T34 107Q34 128 41 147T68 188T116 225T194 253T304 268H318V290Q318 324 312 340Q290 411 215 411Q197 411 181 410T156 406T148 403Q170 388 170 359Q170 334 154 320ZM126 106Q126 75 150 51T209 26Q247 26 276 49T315 109Q317 116 318 175Q318 233 317 233Q309 233 296 232T251 223T193 203T147 166T126 106Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q351 442 364 440T387 434T406 426T421 417T432 406T441 395T448 384T452 374T455 366L457 361L460 365Q463 369 466 373T475 384T488 397T503 410T523 422T546 432T572 439T603 442Q729 442 740 329Q741 322 741 190V104Q741 66 743 59T754 49Q775 46 803 46H819V0H811L788 1Q764 2 737 2T699 3Q596 3 587 0H579V46H595Q656 46 656 62Q657 64 657 200Q656 335 655 343Q649 371 635 385T611 402T585 404Q540 404 506 370Q479 343 472 315T464 232V168V108Q464 78 465 68T468 55T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M329 409Q373 453 429 453Q459 453 472 434T485 396Q485 382 476 371T449 360Q416 360 412 390Q410 404 415 411Q415 412 416 414V415Q388 412 363 393Q355 388 355 386Q355 385 359 381T368 369T379 351T388 325T392 292Q392 230 343 187T222 143Q172 143 123 171Q112 153 112 133Q112 98 138 81Q147 75 155 75T227 73Q311 72 335 67Q396 58 431 26Q470 -13 470 -72Q470 -139 392 -175Q332 -206 250 -206Q167 -206 107 -175Q29 -140 29 -75Q29 -39 50 -15T92 18L103 24Q67 55 67 108Q67 155 96 193Q52 237 52 292Q52 355 102 398T223 442Q274 442 318 416L329 409ZM299 343Q294 371 273 387T221 404Q192 404 171 388T145 343Q142 326 142 292Q142 248 149 227T179 192Q196 182 222 182Q244 182 260 189T283 207T294 227T299 242Q302 258 302 292T299 343ZM403 -75Q403 -50 389 -34T348 -11T299 -2T245 0H218Q151 0 138 -6Q118 -15 107 -34T95 -74Q95 -84 101 -97T122 -127T170 -155T250 -167Q319 -167 361 -139T403 -75Z","M36 46H50Q89 46 97 60V68Q97 77 97 91T98 122T98 161T98 203Q98 234 98 269T98 328L97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 60 434T96 436Q112 437 131 438T160 441T171 442H174V373Q213 441 271 441H277Q322 441 343 419T364 373Q364 352 351 337T313 322Q288 322 276 338T263 372Q263 381 265 388T270 400T273 405Q271 407 250 401Q234 393 226 386Q179 341 179 207V154Q179 141 179 127T179 101T180 81T180 66V61Q181 59 183 57T188 54T193 51T200 49T207 48T216 47T225 47T235 46T245 46H276V0H267Q249 3 140 3Q37 3 28 0H20V46H36Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M383 58Q327 -10 256 -10H249Q124 -10 105 89Q104 96 103 226Q102 335 102 348T96 369Q86 385 36 385H25V408Q25 431 27 431L38 432Q48 433 67 434T105 436Q122 437 142 438T172 441T184 442H187V261Q188 77 190 64Q193 49 204 40Q224 26 264 26Q290 26 311 35T343 58T363 90T375 120T379 144Q379 145 379 161T380 201T380 248V315Q380 361 370 372T320 385H302V431Q304 431 378 436T457 442H464V264Q464 84 465 81Q468 61 479 55T524 46H542V0Q540 0 467 -5T390 -11H383V58Z","M180 96T180 250T205 541T266 770T353 944T444 1069T527 1150H555Q561 1144 561 1141Q561 1137 545 1120T504 1072T447 995T386 878T330 721T288 513T272 251Q272 133 280 56Q293 -87 326 -209T399 -405T475 -531T536 -609T561 -640Q561 -643 555 -649H527Q483 -612 443 -568T353 -443T266 -270T205 -41Z","M208 74Q208 50 254 46Q272 46 272 35Q272 34 270 22Q267 8 264 4T251 0Q249 0 239 0T205 1T141 2Q70 2 50 0H42Q35 7 35 11Q37 38 48 46H62Q132 49 164 96Q170 102 345 401T523 704Q530 716 547 716H555H572Q578 707 578 706L606 383Q634 60 636 57Q641 46 701 46Q726 46 726 36Q726 34 723 22Q720 7 718 4T704 0Q701 0 690 0T651 1T578 2Q484 2 455 0H443Q437 6 437 9T439 27Q443 40 445 43L449 46H469Q523 49 533 63L521 213H283L249 155Q208 86 208 74ZM516 260Q516 271 504 416T490 562L463 519Q447 492 400 412L310 260L413 259Q516 259 516 260Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M35 1138Q35 1150 51 1150H56H69Q113 1113 153 1069T243 944T330 771T391 541T416 250T391 -40T330 -270T243 -443T152 -568T69 -649H56Q43 -649 39 -647T35 -637Q65 -607 110 -548Q283 -316 316 56Q324 133 324 251Q324 368 316 445Q278 877 48 1123Q36 1137 35 1138Z"],"math":{"x":{"w":8.6,"h":1.448,"d":0.697,"p":[[0,1,1,0,0,1,0,0,415],[1,1,1,444,0,1,0,0,516],[2,1,1,972,0,1,0,0,522],[0,1,1,1528,0,1,0,0,415],[3,1,1,1972,0,1,0,0,415],[4,1,1,2416,0,1,0,0,333],[0,1,1,2805,0,1,0,0,415],[5,1,1,3249,0,1,0,0,535],[6,1,1,4361,0,2,0,0,722],[7,1,1,5915,754,3,0,0,503],[8,0.707,0.707,6469,604,3,0,0,302],[9,1,1,6985,754,0,0,0,199],[7,1,1,7485,754,4,0,0,503],[10,0.707,0.707,8039,604,4,0,0,403],[11,1,1,6459,-686,5,0,0,449],[12,1,1,6959,-686,5,0,0,857],[-1,1,1,5815,220,0,2665.7,60,2665.7]],"b":{"0":[5815,220,8480,1064],"1":[28,-194,3784,694],"2":[4417,133,5083,367],"3":[5963,596,6682,1448],"4":[7533,460,8324,1448],"5":[6509,-697,7816,-20],"all":[28,-697,8480,1448]}},"q":{"w":17.672,"h":1.448,"d":1.353,"p":[[13,1,1,0,0,1,0,0,740],[6,1,1,1347,0,2,0,0,722],[14,1,1,3340,676,3,0,0,427],[11,1,1,2901,-686,3,0,0,449],[12,1,1,3401,-686,3,0,0,857],[-1,1,1,2801,220,3,1578,60,1578],[15,1,1,7102,0,4,0,0,1388],[8,0.707,0.707,4665,-1108,4,0,0,302],[16,0.707,0.707,4909,-1108,4,0,0,210],[10,0.707,0.707,5106,-1108,4,0,0,403],[17,0.707,0.707,5574,-1108,4,0,0,255],[18,0.707,0.707,5770,-1108,4,0,0,542],[4,0.707,0.707,6340,-1108,4,0,0,333],[19,0.707,0.707,6615,-1108,4,0,0,542],[0,0.707,0.707,7008,-1108,4,0,0,415],[20,0.707,0.707,7499,-1108,4,0,0,359],[21,0.707,0.707,7777,-1108,4,0,0,493],[22,0.707,0.707,8131,-1108,4,0,0,819],[0,0.707,0.707,8720,-1108,4,0,0,415],[23,0.707,0.707,9211,-1108,4,0,0,485],[24,0.707,0.707,9564,-1108,4,0,0,364],[25,0.707,0.707,9841,-1108,4,0,0,471],[26,0.707,0.707,10195,-1108,4,0,0,542],[2,0.707,0.707,10588,-1108,4,0,0,522],[27,1,1,11149,0,0,0,0,561],[28,1,1,11746,0,5,0,0,726],[8,0.707,0.707,12529,-150,5,0,0,302],[10,0.707,0.707,12772,-150,5,0,0,403],[29,1,1,13614,0,2,0,0,694],[7,1,1,15112,754,6,0,0,503],[8,0.707,0.707,15666,604,6,0,0,302],[7,1,1,15960,754,6,0,0,503],[10,0.707,0.707,16514,604,6,0,0,403],[11,1,1,15295,-686,6,0,0,449],[12,1,1,15795,-686,6,0,0,857],[-1,1,1,15012,220,6,1943.3,60,1943.3],[30,1,1,17076,0,0,0,0,416]],"b":{"0":[11329,-649,17492,1150],"1":[50,-194,740,704],"2":[1403,133,14308,367],"3":[2801,-697,4379,1342],"4":[4680,-1253,10957,950],"5":[11781,-294,13057,716],"6":[15012,-697,16956,1448],"all":[50,-1253,17492,1448]}},"$0":{"w":0.848,"h":0.694,"d":0.158,"p":[[7,1,1,0,0,0,0,0,503],[8,0.707,0.707,554,-150,0,0,0,302]],"b":{"0":[48,-158,768,694],"all":[48,-158,768,694]}},"$1":{"w":0.878,"h":0.442,"d":0.011,"p":[[12,1,1,0,0,0,0,0,857]],"b":{"0":[21,-11,857,442],"all":[21,-11,857,442]}},"$2":{"w":1.368,"h":0.716,"d":0.294,"p":[[28,1,1,0,0,0,0,0,726],[8,0.707,0.707,783,-150,0,0,0,302],[10,0.707,0.707,1027,-150,0,0,0,403]],"b":{"0":[35,-294,1312,716],"all":[35,-294,1312,716]}},"$3":{"w":0.791,"h":0.704,"d":0.194,"p":[[13,1,1,0,0,0,0,0,740]],"b":{"0":[50,-194,740,704],"all":[50,-194,740,704]}}},"symbols":[{"m":"$0","say":"k sub i","mean":"the degree of node i: how many edges it has","col":"#2456F5"},{"m":"$1","say":"m","mean":"how many edges the whole graph has","col":"#7A45E6"},{"m":"$2","say":"A of i and j","mean":"one if there is an edge between i and j, zero if not","col":"#2456F5"},{"m":"$3","say":"Q","mean":"the modularity: how good the groups are","col":"#E0480E"}],"words":[{"word":"modularity","mean":"more edges inside the groups than chance would give"},{"word":"null model","mean":"a picture of what pure chance would do"},{"word":"configuration model","mean":"join loose ends at random, so every node keeps its degree"},{"word":"multigraph","mean":"a graph where two nodes can have several edges"},{"word":"expected number of edges","mean":"how many edges chance would put between two nodes, on average"},{"word":"modularity Q","mean":"edges inside the groups, minus what chance would give"}]};
LESSON(
  (() => {
    const G = { 1: [250, 330], 2: [250, 630], 3: [450, 480], 4: [720, 480], 5: [920, 330], 6: [920, 630] },
      E = "1-2 1-3 2-3 3-4 4-5 4-6 5-6",
      NN = () => Object.fromEntries(Object.entries(G).map(([k, p]) => [k, [...p, ""]]));
    return {
      id: "13.2",
      tex: {
        x: "\\t1{\\text{expected}}\\;\\t2{=}\\;\\frac{\\t3{k_i}\\cdot\\t4{k_j}}{\\t5{2m}}",
        q: "\\t1{Q}\\;\\t2{=}\\;\\t3{\\frac{1}{2m}}\\mathop{\\t4{\\sum}}\\limits_{\\t4{i,j\\ \\text{in the same group}}}\\Big(\\t5{A_{ij}}\\;\\t2{-}\\;\\t6{\\frac{k_ik_j}{2m}}\\Big)",
      },
      symbols: [
        { tex: "k_i", col: "#2456F5", say: "k sub i", mean: "the degree of node i: how many edges it has" },
        { tex: "m", col: "#7A45E6", say: "m", mean: "how many edges the whole graph has" },
        {
          tex: "A_{ij}",
          col: "#2456F5",
          say: "A of i and j",
          mean: "one if there is an edge between i and j, zero if not",
        },
        { tex: "Q", col: "#E0480E", say: "Q", mean: "the modularity: how good the groups are" },
      ],
      scenes: [
        {
          name: "What is a good group?",
          bg: "orange",
          open: { n: "13.2", t: "What makes a|*good group?*", sub: "A score called modularity", size: 112 },
          dot: [985, 720, 0.8],
          chips: [["w1", "modularity", "more edges inside the groups than chance would give"]],
          say: [
            "Anybody can draw circles around some nodes and call them groups. [a]But which grouping is a good one? We need a score. [w1]It is called modularity, and it asks one simple question: are there more edges inside the groups than you would expect by chance?",
          ],
          draw(S) {
            const { P } = S,
              s = S.io(S.cl((S.e("a", 1) % 6) / 1)) * (S.on("a", 1) ? 1 : 0),
              N = {
                a: [1100, 290, ""],
                b: [1120, 470, ""],
                c: [1250, 370, ""],
                d: [1370, 500, ""],
                e: [1470, 370, ""],
                f: [1450, 630, ""],
              };
            S.c.setLineDash([20, 16]);
            const q = S.q(1, 0.6, 1.4);
            if (q > 0) {
              const y = S.q("a", 0.9, 2);
              S.at(
                S.lerp(1230, 1155, y),
                S.lerp(520, 375, y),
                () => {
                  S.rr(-155, -150, 310, 300, 90);
                  S.fill(null, P.cream, 8);
                },
                { rot: S.lerp(0.5, 0, y), k: S.back(q) },
              );
            }
            S.c.setLineDash([]);
            S.net(N, "a-b a-c b-c c-d d-e d-f e-f", {
              r: 46,
              col: (k) =>
                "abc".includes(k)
                  ? S.mix(P.cream, P.yellow, S.q("a", 0.6, 2.4))
                  : S.mix(P.cream, P.blue, S.q("a", 0.6, 2.4)),
            });
          },
        },
        {
          name: "What would chance do?",
          bg: "yellow",
          t: "What would *chance* do?",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "null model", "a picture of what pure chance would do"],
            ["a", "configuration model", "join loose ends at random, so every node keeps its degree"],
            ["w2", "multigraph", "a graph where two nodes can have several edges"],
          ],
          say: [
            "[w1]Chance means: mix all the connections, but every node keeps its degree. [a]Imagine that each node holds as many loose ends as it has edges. Here there are seven edges, so there are fourteen ends. [b]Now join the ends at random. Two nodes may even be joined twice. [w2]That is a multigraph.",
            "A node with many ends gets many connections, also by chance. So we expect an edge between two popular nodes more often than between two quiet ones.",
          ],
          draw(S) {
            const { P } = S,
              a = S.q("a", 0.6, 0.6),
              b = S.q("b", 1, 0.6),
              K = { 1: 2, 2: 2, 3: 3, 4: 3, 5: 2, 6: 2 };
            const go = () =>
              S.net(NN(), E, {
                r: 50,
                col: P.sky,
                eq: () => S.q(1, 0.5, 0.6) * (1 - S.q("a", 0.4)),
                txt: Object.fromEntries(
                  Object.keys(G).map((k) => [
                    k,
                    [
                      [1, ""],
                      [["a", 1], String(K[k])],
                    ],
                  ]),
                ),
              });
            if (a <= 0) go();
            if (a > 0) {
              const ends = [];
              for (const k in G)
                for (let i = 0; i < K[k]; i++) {
                  const t = (i / K[k]) * S.PI * 2 + { 1: 1.2, 2: -1.2, 3: 0, 4: 0.5, 5: 2.2, 6: -2.2 }[k];
                  ends.push([G[k][0] + Math.cos(t) * 50, G[k][1] + Math.sin(t) * 50, Math.cos(t), Math.sin(t)]);
                }
              const M = [
                [0, 11],
                [1, 5],
                [2, 9],
                [3, 13],
                [4, 7],
                [6, 10],
                [8, 12],
              ];
              ends.forEach((e, i) =>
                S.fade(1 - b, () =>
                  S.poly(
                    [
                      [e[0], e[1]],
                      [e[0] + e[2] * 44, e[1] + e[3] * 44],
                    ],
                    { w: 9, col: P.orange, q: a },
                  ),
                ),
              );
              M.forEach(([i, j], k) =>
                S.poly(
                  [
                    [ends[i][0], ends[i][1]],
                    [ends[j][0], ends[j][1]],
                  ],
                  { w: 7, col: P.orange, q: S.q("b", 0.5, 0.4 + k * 0.2) },
                ),
              );
              go();
            }
            S.pill("7 edges, 14 ends", 1220, 330, { size: 42, fill: P.ink, q: S.q("a", 0.5, 4) });
          },
        },
        {
          name: "The expected number",
          bg: "blue",
          t: "How many edges *do we expect?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "expected number of edges", "how many edges chance would put between two nodes, on average"]],
          say: [
            "[w1]Here is the number we expect between two nodes. [a]Node {*i*|i} has {*k i*|k i} ends. [b]Each one lands on node {*j*|j} with a chance of {*k j*|k j}, [c]out of all the ends, two times {*m*|m}.",
            "[d]In our graph, the two middle nodes have degree three. Three times three, divided by fourteen, is zero point six four. Two corner nodes: two times two over fourteen, zero point two nine.",
            "[e]Is that fair? Yes. Add up the expected numbers over all the pairs, and you get exactly as many edges as in the real graph. Here, that is seven.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("x", {
              x: 740,
              y: S.lerp(430, 360, u),
              z: S.lerp(140, 105, u),
              ly: S.lerp(670, 500, u),
              cols: { 1: P.mo, 3: P.mb, 4: P.mp, 5: P.ml },
              st: [
                ["a", [3], "the ends of node i", P.blue],
                ["b", [4], "the ends of node j", P.mp],
                ["c", [5], "all the ends", P.ml],
                ["d", null],
              ],
            });
            S.lab("3 × 3 ÷ 14  =", 560, 600, { size: 52, q: S.q("d", 0.4, 2) });
            S.pill("0.64", 850, 600, { size: 52, q: S.q("d", 0.5, 5) });
            S.lab("2 × 2 ÷ 14  =", 560, 710, { size: 52, q: S.q("d", 0.4, 7) });
            S.pill("0.29", 850, 710, { size: 52, fill: P.yellow, q: S.q("d", 0.5, 10) });
            S.pill("all pairs together: 7", 1150, 590, { size: 38, fill: P.ink, q: S.q("e", 0.5, 4) });
          },
        },
        {
          name: "The modularity",
          bg: "blue",
          t: "The *modularity*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["e", "modularity Q", "edges inside the groups, minus what chance would give"]],
          say: [
            "Now the score. [a]Go through all pairs of nodes in the same group. [b]Is there really an edge? One or zero. [c]Subtract what we expected by chance. [d]Finally, divide by the number of all ends, so that big and small graphs can be compared.",
            "[e]So Q is the share of edges inside the groups, minus the share that chance would give.",
          ],
          draw(S) {
            const { P } = S;
            S.read("q", {
              x: 780,
              y: 420,
              z: 120,
              a: 125,
              b: 1450,
              ly: 670,
              cols: { 1: P.mo, 3: P.ml, 4: P.ml, 5: P.mb, 6: P.mp },
              st: [
                ["a", [4], "pairs in the same group", P.ml],
                ["b", [5], "is there an edge?", P.blue],
                ["c", [6], "what chance would give", P.mp],
                ["d", [3], "to compare big and small", P.ml],
                ["e", [1], "real minus chance", P.orange],
              ],
            });
          },
        },
        {
          name: "Try it",
          bg: "pink",
          t: "Try it on *our graph*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Try three groupings on our graph. [a]The two triangles: Q is zero point three six. Good groups. [b]Everybody in one single group: exactly zero. That is no better than chance. [c]And a silly mix, one here and one there: minus zero point two two. Worse than chance.",
            "[d]Q lies between minus one and one. Values from about zero point three to zero point seven mean that the graph really has groups.",
          ],
          draw(S) {
            const { P } = S,
              sets = [
                { 1: 0, 2: 0, 3: 0, 4: 1, 5: 1, 6: 1 },
                { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 },
                { 1: 0, 2: 1, 3: 0, 4: 1, 5: 0, 6: 1 },
              ],
              C = [P.orange, P.blue],
              st = S.on("c") ? 2 : S.on("b") ? 1 : 0,
              f = S.q("abc"[st], 0.5, 0.3);
            S.net(NN(), E, { r: 58, col: (k) => S.mix(st ? C[sets[st - 1][k]] : "#EFEAF6", C[sets[st][k]], f) });
            S.flip(
              [
                ["a", "Q = 0.36"],
                [["b", 1.6], "Q = 0"],
                [["c", 2.6], "Q = −0.22"],
              ],
              (t) => S.pill(t, 1230, 340, { size: 58, fill: P.ink, q: S.q("a", 0.5, 1.6) }),
            );
            S.pill("0.3 to 0.7: real groups", 600, 755, { size: 40, q: S.q("d", 0.5, 3) });
          },
        },
        {
          name: "Now turn it around",
          bg: "lilac",
          t: "So *look for* the best Q",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Now we can turn the question around. [a]Finding good groups means: find the grouping with the highest Q. [b]The score even tells us how many groups there are. We do not have to say it in advance.",
            "[c]But trying every grouping would take forever. In the next lesson, a fast method finds very good ones.",
          ],
          draw(S) {
            const { P } = S,
              pl = S.plane(190, 280, 900, 430, { q: S.q(1, 0.5, 0.4) }),
              v = [0, 0.22, 0.36, 0.28, 0.17, 0.05, -0.02],
              m = S.q("a", 0.8, 1.4);
            S.poly(
              v.map((z, i) => pl(0.06 + i * 0.145, 0.12 + z * 2)),
              { col: P.orange, w: 12, q: S.q("a", 1, 0.4) },
            );
            v.forEach((z, i) =>
              S.circ(
                ...pl(0.06 + i * 0.145, 0.12 + z * 2),
                16 * S.back(S.q("a", 0.3, 0.4 + i * 0.12)),
                i === 2 ? P.blue : P.yellow,
                P.ink,
                5,
              ),
            );
            const p = pl(0.35, 0.12 + 0.72);
            S.pill("best", p[0], p[1] - 60, { size: 42, fill: P.blue, q: S.q("a", 0.5, 2.2) });
            S.lab("grouping", 640, 765, { size: 38, col: P.mg, q: S.q(1, 0.5, 0.8) });
            S.lab("Q", 140, 300, { size: 48, q: S.q(1, 0.5, 0.8) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Good groups have more edges inside than chance would give",
            "Chance means: mix the edges, but keep every degree",
            "The modularity Q measures it. Higher is better",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Good groups have more edges inside than chance would give. [b]Chance means: mix the edges, but keep every degree. [c]The modularity, Q, measures it, and higher is better.",
          ],
        },
      ],
    };
  })(),
);
