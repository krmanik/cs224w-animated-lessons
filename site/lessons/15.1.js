(window.BUILD=window.BUILD||{})["15.1"]={"say":["In the last lecture, people invented a recipe, and hoped that it fits. Now we do it the other way around. Show the computer many real graphs, and let it learn the recipe by itself.","There are two jobs. The first one is imitation: make new graphs that look like the given ones. The second one has a goal: make a graph that is good at something. For example, a molecule that is likely to work as a medicine.","We start with the first job. The second comes in lesson fifteen point four.","Think of all the possible graphs as places on a landscape. Real graphs are common in some places, and rare in others. We do not know this landscape. We only see some samples from it.","The model needs two skills. One: learn a landscape with hills where the samples are. Two: pick a new point from its own landscape. That is a new graph. The usual trick is to feed random numbers into a network.","Some models use two separate networks for the two skills. The one we build does both with the same network.","How do we learn it? With maximum likelihood, the idea from lesson thirteen point four. Take a real graph, and ask the model: how likely is it that you would make this one? We take the logarithm, add this up for all the real graphs, and pick the numbers inside the model that make the total as large as possible.","A whole graph at once is too much to decide. So we build it in small steps: add a node, add an edge, and so on. The chance of the whole thing is a product of many small chances. Each one is the next step, given everything that was done before.","For example, three steps with zero point nine, zero point five, and zero point eight. Together: zero point three six. A model that works like this is called auto regressive. Text models write the same way, word after word.","Three things to remember. Do not invent the recipe. Learn it from real graphs. To learn, make the real graphs as likely as possible. To create, take small steps, where each one depends on all the steps before."],"who":[0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.3944],["w1",0,0.8111]],"g1":0},{"g0":1,"cues":[["a",1,0.0897],["b",1,0.426]],"g1":2},{"g0":3,"cues":[["a",3,0.3242],["b",4,0.134],["c",4,0.4067]],"g1":5},{"g0":6,"cues":[["w1",6,0.0643],["a",6,0.2797],["b",6,0.5531],["c",6,0.627],["d",6,0.746]],"g1":6},{"g0":7,"cues":[["a",7,0.4609],["b",7,0.7325],["c",7,0.8436],["d",8,0],["w1",8,0.5315]],"g1":8},{"g0":9,"cues":[["a",9,0.1244],["b",9,0.378],["c",9,0.6364]],"g1":9}],"glyphs":["M35 200Q35 302 74 415T180 610T319 704Q320 704 327 704T339 705Q393 701 423 656Q462 596 462 495Q462 380 417 261T302 66T168 -10H161Q125 -10 99 10T60 63T41 130T35 200ZM383 566Q383 668 330 668Q294 668 260 623T204 521T170 421T157 371Q206 370 254 370L351 371Q352 372 359 404T375 484T383 566ZM113 132Q113 26 166 26Q181 26 198 36T239 74T287 161T335 307L340 324H145Q145 321 136 286T120 208T113 132Z","M229 286Q216 420 216 436Q216 454 240 464Q241 464 245 464T251 465Q263 464 273 456T283 436Q283 419 277 356T270 286L328 328Q384 369 389 372T399 375Q412 375 423 365T435 338Q435 325 425 315Q420 312 357 282T289 250L355 219L425 184Q434 175 434 161Q434 146 425 136T401 125Q393 125 383 131T328 171L270 213Q283 79 283 63Q283 53 276 44T250 35Q231 35 224 44T216 63Q216 80 222 143T229 213L171 171Q115 130 110 127Q106 124 100 124Q87 124 76 134T64 161Q64 166 64 169T67 175T72 181T81 188T94 195T113 204T138 215T170 230T210 250L74 315Q65 324 65 338Q65 353 74 363T98 374Q106 374 116 368T171 328L229 286Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M137 305T115 305T78 320T63 359Q63 394 97 421T218 448Q291 448 336 416T396 340Q401 326 401 309T402 194V124Q402 76 407 58T428 40Q443 40 448 56T453 109V145H493V106Q492 66 490 59Q481 29 455 12T400 -6T353 12T329 54V58L327 55Q325 52 322 49T314 40T302 29T287 17T269 6T247 -2T221 -8T190 -11Q130 -11 82 20T34 107Q34 128 41 147T68 188T116 225T194 253T304 268H318V290Q318 324 312 340Q290 411 215 411Q197 411 181 410T156 406T148 403Q170 388 170 359Q170 334 154 320ZM126 106Q126 75 150 51T209 26Q247 26 276 49T315 109Q317 116 318 175Q318 233 317 233Q309 233 296 232T251 223T193 203T147 166T126 106Z","M36 46H50Q89 46 97 60V68Q97 77 97 91T98 122T98 161T98 203Q98 234 98 269T98 328L97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 60 434T96 436Q112 437 131 438T160 441T171 442H174V373Q213 441 271 441H277Q322 441 343 419T364 373Q364 352 351 337T313 322Q288 322 276 338T263 372Q263 381 265 388T270 400T273 405Q271 407 250 401Q234 393 226 386Q179 341 179 207V154Q179 141 179 127T179 101T180 81T180 66V61Q181 59 183 57T188 54T193 51T200 49T207 48T216 47T225 47T235 46T245 46H276V0H267Q249 3 140 3Q37 3 28 0H20V46H36Z","M329 409Q373 453 429 453Q459 453 472 434T485 396Q485 382 476 371T449 360Q416 360 412 390Q410 404 415 411Q415 412 416 414V415Q388 412 363 393Q355 388 355 386Q355 385 359 381T368 369T379 351T388 325T392 292Q392 230 343 187T222 143Q172 143 123 171Q112 153 112 133Q112 98 138 81Q147 75 155 75T227 73Q311 72 335 67Q396 58 431 26Q470 -13 470 -72Q470 -139 392 -175Q332 -206 250 -206Q167 -206 107 -175Q29 -140 29 -75Q29 -39 50 -15T92 18L103 24Q67 55 67 108Q67 155 96 193Q52 237 52 292Q52 355 102 398T223 442Q274 442 318 416L329 409ZM299 343Q294 371 273 387T221 404Q192 404 171 388T145 343Q142 326 142 292Q142 248 149 227T179 192Q196 182 222 182Q244 182 260 189T283 207T294 227T299 242Q302 258 302 292T299 343ZM403 -75Q403 -50 389 -34T348 -11T299 -2T245 0H218Q151 0 138 -6Q118 -15 107 -34T95 -74Q95 -84 101 -97T122 -127T170 -155T250 -167Q319 -167 361 -139T403 -75Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q351 442 364 440T387 434T406 426T421 417T432 406T441 395T448 384T452 374T455 366L457 361L460 365Q463 369 466 373T475 384T488 397T503 410T523 422T546 432T572 439T603 442Q729 442 740 329Q741 322 741 190V104Q741 66 743 59T754 49Q775 46 803 46H819V0H811L788 1Q764 2 737 2T699 3Q596 3 587 0H579V46H595Q656 46 656 62Q657 64 657 200Q656 335 655 343Q649 371 635 385T611 402T585 404Q540 404 506 370Q479 343 472 315T464 232V168V108Q464 78 465 68T468 55T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M201 0Q189 3 102 3Q26 3 17 0H11V46H25Q48 47 67 52T96 61T121 78T139 96T160 122T180 150L226 210L168 288Q159 301 149 315T133 336T122 351T113 363T107 370T100 376T94 379T88 381T80 383Q74 383 44 385H16V431H23Q59 429 126 429Q219 429 229 431H237V385Q201 381 201 369Q201 367 211 353T239 315T268 274L272 270L297 304Q329 345 329 358Q329 364 327 369T322 376T317 380T310 384L307 385H302V431H309Q324 428 408 428Q487 428 493 431H499V385H492Q443 385 411 368Q394 360 377 341T312 257L296 236L358 151Q424 61 429 57T446 50Q464 46 499 46H516V0H510H502Q494 1 482 1T457 2T432 2T414 3Q403 3 377 3T327 1L304 0H295V46H298Q309 46 320 51T331 63Q331 65 291 120L250 175Q249 174 219 133T185 88Q181 83 181 74Q181 63 188 55T206 46Q208 46 208 23V0H201Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z","M184 600Q184 624 203 642T247 661Q265 661 277 649T290 619Q290 596 270 577T226 557Q211 557 198 567T184 600ZM21 287Q21 295 30 318T54 369T98 420T158 442Q197 442 223 419T250 357Q250 340 236 301T196 196T154 83Q149 61 149 51Q149 26 166 26Q175 26 185 29T208 43T235 78T260 137Q263 149 265 151T282 153Q302 153 302 143Q302 135 293 112T268 61T223 11T161 -11Q129 -11 102 10T74 74Q74 91 79 106T122 220Q160 321 166 341T173 380Q173 404 156 404H154Q124 404 99 371T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Z","M42 46H56Q95 46 103 60V68Q103 77 103 91T103 124T104 167T104 217T104 272T104 329Q104 366 104 407T104 482T104 542T103 586T103 603Q100 622 89 628T44 637H26V660Q26 683 28 683L38 684Q48 685 67 686T104 688Q121 689 141 690T171 693T182 694H185V379Q185 62 186 60Q190 52 198 49Q219 46 247 46H263V0H255L232 1Q209 2 183 2T145 3T107 3T57 1L34 0H26V46H42Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M23 287Q24 290 25 295T30 317T40 348T55 381T75 411T101 433T134 442Q209 442 230 378L240 387Q302 442 358 442Q423 442 460 395T497 281Q497 173 421 82T249 -10Q227 -10 210 -4Q199 1 187 11T168 28L161 36Q160 35 139 -51T118 -138Q118 -144 126 -145T163 -148H188Q194 -155 194 -157T191 -175Q188 -187 185 -190T172 -194Q170 -194 161 -194T127 -193T65 -192Q-5 -192 -24 -194H-32Q-39 -187 -39 -183Q-37 -156 -26 -148H-6Q28 -147 33 -136Q36 -130 94 103T155 350Q156 355 156 364Q156 405 131 405Q109 405 94 377T71 316T59 280Q57 278 43 278H29Q23 284 23 287ZM178 102Q200 26 252 26Q282 26 310 49T356 107Q374 141 392 215T411 325V331Q411 405 350 405Q339 405 328 402T306 393T286 380T269 365T254 350T243 336T235 326L232 322Q232 321 229 308T218 264T204 212Q178 106 178 102Z","M376 495Q376 511 376 535T377 568Q377 613 367 624T316 637H298V660Q298 683 300 683L310 684Q320 685 339 686T376 688Q393 689 413 690T443 693T454 694H457V390Q457 84 458 81Q461 61 472 55T517 46H535V0Q533 0 459 -5T380 -11H373V44L365 37Q307 -11 235 -11Q158 -11 96 50T34 215Q34 315 97 378T244 442Q319 442 376 393V495ZM373 342Q328 405 260 405Q211 405 173 369Q146 341 139 305T131 211Q131 155 138 120T173 59Q203 26 251 26Q322 26 373 103V342Z","M28 218Q28 273 48 318T98 391T163 433T229 448Q282 448 320 430T378 380T406 316T415 245Q415 238 408 231H126V216Q126 68 226 36Q246 30 270 30Q312 30 342 62Q359 79 369 104L379 128Q382 131 395 131H398Q415 131 415 121Q415 117 412 108Q393 53 349 21T250 -11Q155 -11 92 58T28 218ZM333 275Q322 403 238 411H236Q228 411 220 410T195 402T166 381T143 340T127 274V267H333V275Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M50 252Q50 367 117 473T286 641T490 704Q580 704 633 653Q642 643 648 636T656 626L657 623Q660 623 684 649Q691 655 699 663T715 679T725 690L740 705H746Q760 705 760 698Q760 694 728 561Q692 422 692 421Q690 416 687 415T669 413H653Q647 419 647 422Q647 423 648 429T650 449T651 481Q651 552 619 605T510 659Q492 659 471 656T418 643T357 615T294 567T236 496T189 394T158 260Q156 242 156 221Q156 173 170 136T206 79T256 45T308 28T353 24Q407 24 452 47T514 106Q517 114 529 161T541 214Q541 222 528 224T468 227H431Q425 233 425 235T427 254Q431 267 437 273H454Q494 271 594 271Q634 271 659 271T695 272T707 272Q721 272 721 263Q721 261 719 249Q714 230 709 228Q706 227 694 227Q674 227 653 224Q646 221 643 215T629 164Q620 131 614 108Q589 6 586 3Q584 1 581 1Q571 1 553 21T530 52Q530 53 528 52T522 47Q448 -22 322 -22Q201 -22 126 55T50 252Z","M78 370Q78 394 95 412T138 430Q162 430 180 414T199 371Q199 346 182 328T139 310T96 327T78 370ZM78 60Q78 85 94 103T137 121Q202 121 202 8Q202 -44 183 -94T144 -169T118 -194Q115 -194 106 -186T95 -174Q94 -171 107 -155T137 -107T160 -38Q161 -32 162 -22T165 -4T165 4Q165 5 161 4T142 0Q110 0 94 18T78 60Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M52 289Q59 331 106 386T222 442Q257 442 286 424T329 379Q371 442 430 442Q467 442 494 420T522 361Q522 332 508 314T481 292T458 288Q439 288 427 299T415 328Q415 374 465 391Q454 404 425 404Q412 404 406 402Q368 386 350 336Q290 115 290 78Q290 50 306 38T341 26Q378 26 414 59T463 140Q466 150 469 151T485 153H489Q504 153 504 145Q504 144 502 134Q486 77 440 33T333 -11Q263 -11 227 52Q186 -10 133 -10H127Q78 -10 57 16T35 71Q35 103 54 123T99 143Q142 143 142 101Q142 81 130 66T107 46T94 41L91 40Q91 39 97 36T113 29T132 26Q168 26 194 71Q203 87 217 139T245 247T261 313Q266 340 266 352Q266 380 251 392T217 404Q177 404 142 372T93 290Q91 281 88 280T72 278H58Q52 284 52 289Z","M220 812Q220 813 218 819T214 829T208 840T199 853T185 866T166 878T140 887T107 893T66 896H56V950H1221V896H1211Q1080 896 1058 812V-311Q1076 -396 1211 -396H1221V-450H725V-396H735Q864 -396 888 -314Q889 -312 889 -311V896H388V292L389 -311Q405 -396 542 -396H552V-450H56V-396H66Q195 -396 219 -314Q220 -312 220 -311V812Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M21 287Q22 293 24 303T36 341T56 388T89 425T135 442Q171 442 195 424T225 390T231 369Q231 367 232 367L243 378Q304 442 382 442Q436 442 469 415T503 336T465 179T427 52Q427 26 444 26Q450 26 453 27Q482 32 505 65T540 145Q542 153 560 153Q580 153 580 145Q580 144 576 130Q568 101 554 73T508 17T439 -10Q392 -10 371 17T350 73Q350 92 386 193T423 345Q423 404 379 404H374Q288 404 229 303L222 291L189 157Q156 26 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 112 180T152 343Q153 348 153 366Q153 405 129 405Q91 405 66 305Q60 285 60 284Q58 278 41 278H27Q21 284 21 287Z","M139 -249H137Q125 -249 119 -235V251L120 737Q130 750 139 750Q152 750 159 735V-235Q151 -249 141 -249H139Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z","M78 60Q78 84 95 102T138 120Q162 120 180 104T199 61Q199 36 182 18T139 0T96 17T78 60ZM525 60Q525 84 542 102T585 120Q609 120 627 104T646 61Q646 36 629 18T586 0T543 17T525 60ZM972 60Q972 84 989 102T1032 120Q1056 120 1074 104T1093 61Q1093 36 1076 18T1033 0T990 17T972 60Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M33 157Q33 258 109 349T280 441Q331 441 370 392Q386 422 416 422Q429 422 439 414T449 394Q449 381 412 234T374 68Q374 43 381 35T402 26Q411 27 422 35Q443 55 463 131Q469 151 473 152Q475 153 483 153H487Q506 153 506 144Q506 138 501 117T481 63T449 13Q436 0 417 -8Q409 -10 393 -10Q359 -10 336 5T306 36L300 51Q299 52 296 50Q294 48 292 46Q233 -10 172 -10Q117 -10 75 30T33 157ZM351 328Q351 334 346 350T323 385T277 405Q242 405 210 374T160 293Q131 214 119 129Q119 126 119 118T118 106Q118 61 136 44T179 26Q217 26 254 59T298 110Q300 114 325 217T351 328Z","M73 647Q73 657 77 670T89 683Q90 683 161 688T234 694Q246 694 246 685T212 542Q204 508 195 472T180 418L176 399Q176 396 182 402Q231 442 283 442Q345 442 383 396T422 280Q422 169 343 79T173 -11Q123 -11 82 27T40 150V159Q40 180 48 217T97 414Q147 611 147 623T109 637Q104 637 101 637H96Q86 637 83 637T76 640T73 647ZM336 325V331Q336 405 275 405Q258 405 240 397T207 376T181 352T163 330L157 322L136 236Q114 150 114 114Q114 66 138 42Q154 26 178 26Q211 26 245 58Q270 81 285 114T318 219Q336 291 336 325Z"],"math":{"m":{"w":15.397,"h":0.95,"d":1.192,"p":[[0,1,1,0,0,1,0,0,462],[1,0.707,0.707,502,413,1,0,0,435],[2,1,1,1461,0,2,0,0,722],[3,1,1,2795,0,3,0,0,493],[4,1,1,3295,0,3,0,0,364],[5,1,1,3687,0,3,0,0,485],[6,1,1,4354,0,3,0,0,819],[3,1,1,5187,0,3,0,0,493],[7,1,1,5687,0,3,0,0,516],[0,0.707,0.707,5119,-676,3,0,0,462],[8,1,1,6659,0,4,0,0,1388],[9,0.707,0.707,7259,-1084,4,0,0,302],[10,1,1,8548,0,5,0,0,263],[11,1,1,8826,0,5,0,0,471],[5,1,1,9326,0,5,0,0,485],[12,1,1,10160,0,6,0,0,497],[6,0.707,0.707,10696,-150,6,0,0,819],[11,0.707,0.707,11285,-150,6,0,0,471],[13,0.707,0.707,11638,-150,6,0,0,535],[14,0.707,0.707,12031,-150,6,0,0,415],[10,0.707,0.707,12345,-150,6,0,0,263],[15,1,1,12592,0,6,0,0,333],[16,1,1,12981,0,6,0,0,760],[9,0.707,0.707,13800,-150,6,0,0,302],[17,1,1,14094,0,6,0,0,202],[0,1,1,14539,0,6,0,0,462],[18,1,1,15008,0,6,0,0,294]],"b":{"1":[35,-10,810,742],"2":[1517,133,2183,367],"3":[2829,-684,6203,453],"4":[6714,-1092,8047,950],"5":[8574,-206,9811,694],"6":[10121,-250,15302,750],"all":[35,-1092,15302,950]}},"c":{"w":13.518,"h":1.563,"d":1.246,"p":[[12,1,1,0,0,1,0,0,497],[15,1,1,503,0,1,0,0,333],[19,1,1,892,0,1,0,0,522],[18,1,1,1464,0,1,0,0,294],[2,1,1,2409,0,2,0,0,722],[20,1,1,3743,0,3,0,0,1221],[9,0.707,0.707,3808,-1088,3,0,0,302],[2,0.707,0.707,4052,-1088,3,0,0,722],[21,0.707,0.707,4602,-1088,3,0,0,427],[22,0.707,0.707,4170,1150,3,0,0,580],[12,1,1,5465,0,4,0,0,497],[15,1,1,5968,0,4,0,0,333],[19,1,1,6357,0,4,0,0,522],[9,0.707,0.707,6962,-150,4,0,0,302],[23,1,1,7534,0,5,0,0,159],[19,1,1,8090,0,6,0,0,522],[21,0.707,0.707,8695,-150,6,0,0,427],[24,1,1,9099,0,6,0,0,210],[25,1,1,9543,0,6,0,0,1093],[24,1,1,10882,0,6,0,0,210],[19,1,1,11327,0,6,0,0,522],[9,0.707,0.707,11932,-150,6,0,0,302],[26,0.707,0.707,12176,-150,6,0,0,694],[21,0.707,0.707,12726,-150,6,0,0,427],[18,1,1,13129,0,4,0,0,294]],"b":{"1":[-39,-250,1758,750],"2":[2465,133,3131,367],"3":[3799,-1096,4964,1462],"4":[5426,-250,13423,750],"5":[7653,-249,7693,750],"6":[8125,-194,13028,442],"all":[-39,-1096,13423,1462]}},"$0":{"w":4.91,"h":0.75,"d":0.25,"p":[[12,1,1,0,0,0,0,0,497],[6,0.707,0.707,536,-150,0,0,0,819],[11,0.707,0.707,1125,-150,0,0,0,471],[13,0.707,0.707,1478,-150,0,0,0,535],[14,0.707,0.707,1872,-150,0,0,0,415],[10,0.707,0.707,2185,-150,0,0,0,263],[15,1,1,2432,0,0,0,0,333],[16,1,1,2821,0,0,0,0,760],[17,1,1,3607,0,0,0,0,202],[0,1,1,4052,0,0,0,0,462],[18,1,1,4521,0,0,0,0,294]],"b":{"0":[-39,-250,4815,750],"all":[-39,-250,4815,750]}},"$1":{"w":0.469,"h":0.705,"d":0.01,"p":[[0,1,1,0,0,0,0,0,462]],"b":{"0":[35,-10,462,705],"all":[35,-10,462,705]}},"$2":{"w":3.42,"h":0.453,"d":0.206,"p":[[3,1,1,0,0,0,0,0,493],[4,1,1,500,0,0,0,0,364],[5,1,1,892,0,0,0,0,485],[6,1,1,1559,0,0,0,0,819],[3,1,1,2392,0,0,0,0,493],[7,1,1,2892,0,0,0,0,516]],"b":{"0":[34,-206,3408,453],"all":[34,-206,3408,453]}},"$3":{"w":1.278,"h":0.95,"d":0.45,"p":[[20,1,1,0,0,0,0,0,1221]],"b":{"0":[56,-450,1221,950],"all":[56,-450,1221,950]}},"$4":{"w":2.851,"h":0.75,"d":0.25,"p":[[12,1,1,0,0,0,0,0,497],[15,1,1,503,0,0,0,0,333],[27,1,1,892,0,0,0,0,506],[23,1,1,1588,0,0,0,0,159],[28,1,1,2033,0,0,0,0,422],[18,1,1,2462,0,0,0,0,294]],"b":{"0":[-39,-250,2756,750],"all":[-39,-250,2756,750]}}},"symbols":[{"m":"$0","say":"p model of G","mean":"how likely the model makes the graph G","col":"#2456F5"},{"m":"$1","say":"theta","mean":"all the numbers inside the model that can be trained","col":"#7A45E6"},{"m":"$2","say":"arg max","mean":"the value that makes something as large as possible","col":"#D42A68"},{"m":"$3","say":"product","mean":"multiply all of them","col":"#7A45E6"},{"m":"$4","say":"p of a, given b","mean":"the chance of a, when you already know b","col":"#E0480E"}],"words":[{"word":"deep graph generator","mean":"a neural network that learns to make graphs"},{"word":"realistic generation","mean":"make new graphs that look like the given ones"},{"word":"goal-directed generation","mean":"make a graph that is good at something"},{"word":"data distribution","mean":"how common each graph is in the real world"},{"word":"density estimation","mean":"learning how likely each graph is"},{"word":"sampling","mean":"drawing a new example from the model"},{"word":"maximum likelihood","mean":"pick the numbers that make the real graphs most likely"},{"word":"chain rule","mean":"the chance of a whole story is the product of the chances of its steps"},{"word":"autoregressive model","mean":"a model where each step depends on all the steps before"}]};
LESSON(
  (() => {
    return {
      id: "15.1",
      tex: {
        m: "\\t1{\\theta^{*}}\\;\\t2{=}\\;\\t3{\\arg\\max_{\\theta}}\\;\\mathop{\\t4{\\sum}}\\limits_{\\t4{i}}\\;\\t5{\\log}\\,\\t6{p_{\\mathrm{model}}(G_i;\\theta)}",
        c: "\\t1{p(x)}\\;\\t2{=}\\;\\mathop{\\t3{\\prod}}\\limits_{\\t3{i=1}}^{\\t3{n}}\\;\\t4{p(x_i}\\;\\t5{|}\\;\\t6{x_1,\\dots,x_{i-1}}\\t4{)}",
      },
      symbols: [
        {
          tex: "p_{\\mathrm{model}}(G;\\theta)",
          col: "#2456F5",
          say: "p model of G",
          mean: "how likely the model makes the graph G",
        },
        { tex: "\\theta", col: "#7A45E6", say: "theta", mean: "all the numbers inside the model that can be trained" },
        {
          tex: "\\arg\\max",
          col: "#D42A68",
          say: "arg max",
          mean: "the value that makes something as large as possible",
        },
        { tex: "\\prod", col: "#7A45E6", say: "product", mean: "multiply all of them" },
        {
          tex: "p(a\\,|\\,b)",
          col: "#E0480E",
          say: "p of a, given b",
          mean: "the chance of a, when you already know b",
        },
      ],
      scenes: [
        {
          name: "Learn the recipe",
          bg: "pink",
          open: { n: "15.1", t: "Learn|*the recipe*", sub: "Deep generative models for graphs", size: 134 },
          dot: [985, 720, 0.8],
          chips: [["w1", "deep graph generator", "a neural network that learns to make graphs"]],
          say: [
            "In the last lecture, people invented a recipe, and hoped that it fits. [a]Now we do it the other way around. Show the computer many real graphs, and [w1]let it learn the recipe by itself.",
          ],
          draw(S) {
            const { P } = S,
              m = S.sBox(1280, 470, 300, 150, 6),
              g = (x, y, s, c, q, k) =>
                S.at(
                  x,
                  y,
                  () => {
                    const N =
                        k === 0
                          ? [
                              [-1, 0.6],
                              [1, 0.6],
                              [0, -1],
                            ]
                          : k === 1
                            ? [
                                [-1, -0.8],
                                [1, -0.8],
                                [1, 0.8],
                                [-1, 0.8],
                              ]
                            : [
                                [-1.2, 0],
                                [0, -0.9],
                                [1.2, 0],
                                [0, 0.9],
                              ],
                      E =
                        k === 0
                          ? [
                              [0, 1],
                              [1, 2],
                              [0, 2],
                            ]
                          : k === 1
                            ? [
                                [0, 1],
                                [1, 2],
                                [2, 3],
                                [3, 0],
                                [0, 2],
                              ]
                            : [
                                [0, 1],
                                [1, 2],
                                [2, 3],
                                [3, 0],
                                [1, 3],
                              ];
                    E.forEach(([a, b]) =>
                      S.link(S.sC(N[a][0] * s, N[a][1] * s, s * 0.38, 5), S.sC(N[b][0] * s, N[b][1] * s, s * 0.38, 5), {
                        w: 6,
                      }),
                    );
                    N.forEach((n) => S.circ(n[0] * s, n[1] * s, s * 0.38, c, P.ink, 5));
                  },
                  { k: S.back(q) },
                );
            [0, 1, 2].forEach((i) =>
              g(1120 + i * 160, 270, 40, [P.yellow, P.sky, P.lilac][i], S.q("a", 0.5, 0.3 + i * 0.3), i),
            );
            S.arrow({ x: 1280, y: 270, w: 360, h: 120, rad: 20 }, m, S.q("a", 0.5, 2.4));
            S.mach("model", 1280, 470, 300, 150, { q: S.q("a", 0.5, 2.6) });
            S.arrow(m, { x: 1280, y: 700, w: 200, h: 120, rad: 20 }, S.q("a", 0.5, 4));
            g(1280, 695, 46, P.orange, S.q("a", 0.5, 4.4), 1);
          },
        },
        {
          name: "Two different jobs",
          bg: "yellow",
          t: "Two different *jobs*",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "realistic generation", "make new graphs that look like the given ones"],
            ["b", "goal-directed generation", "make a graph that is good at something"],
          ],
          say: [
            "There are two jobs. [a]The first one is imitation: make new graphs that look like the given ones. [b]The second one has a goal: make a graph that is good at something. For example, a molecule that is likely to work as a medicine.",
            "We start with the first job. The second comes in lesson fifteen point four.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "imitate",
                  "more of the same kind",
                  P.white,
                  () => {
                    [
                      [-120, P.yellow],
                      [0, P.yellow],
                      [120, P.orange],
                    ].forEach(([x, c], i) => {
                      const N = [
                        [x - 34, 26],
                        [x + 34, 26],
                        [x, -38],
                      ];
                      [
                        [0, 1],
                        [1, 2],
                        [0, 2],
                      ].forEach(([a, b]) => S.link(S.sC(...N[a], 17, 5), S.sC(...N[b], 17, 5), { w: 6 }));
                      N.forEach((n) => S.circ(...n, 17, c, P.ink, 5));
                    });
                  },
                ],
                [
                  "b",
                  "reach a goal",
                  "as good as possible",
                  P.white,
                  () => {
                    S.ico("mol", -75, 0, 70);
                    S.ico("trophy", 85, 0, 62);
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 50 },
            );
          },
        },
        {
          name: "What the model has to do",
          bg: "paper",
          t: [[1, "*Learn* it, then *draw* from it"]],
          dot: [1410, 700, 0.75],
          chips: [
            ["a", "data distribution", "how common each graph is in the real world"],
            ["b", "density estimation", "learning how likely each graph is"],
            ["c", "sampling", "drawing a new example from the model"],
          ],
          say: [
            "Think of all the possible graphs as places on a landscape. [a]Real graphs are common in some places, and rare in others. We do not know this landscape. We only see some samples from it.",
            "The model needs two skills. [b]One: learn a landscape with hills where the samples are. [c]Two: pick a new point from its own landscape. That is a new graph. The usual trick is to feed random numbers into a network.",
            "Some models use two separate networks for the two skills. The one we build does both with the same network.",
          ],
          draw(S) {
            const { P } = S,
              f = (x) => Math.exp(-(((x - 0.28) / 0.09) ** 2)) * 0.95 + Math.exp(-(((x - 0.68) / 0.13) ** 2)) * 0.62,
              pl = (u, v) => [190 + u * 1050, 660 - v * 330],
              b = S.q("b", 1.4, 0.8),
              pts = [0.2, 0.25, 0.29, 0.31, 0.36, 0.55, 0.62, 0.68, 0.72, 0.8];
            S.poly([pl(0, 0), pl(1.02, 0)], { w: 7, q: S.q(1, 0.5, 0.4) });
            if (b > 0)
              S.poly(
                [...Array(90).keys()].map((i) => {
                  const u = i / 89;
                  return pl(u, f(u) * b);
                }),
                { col: P.blue, w: 13 * Math.min(1, b * 12) + 0.1 },
              );
            pts.forEach((u, i) =>
              S.circ(...pl(u, 0.055), 18 * S.back(S.q("a", 0.4, 3 + i * 0.12)), P.yellow, P.ink, 5),
            );
            const c = S.q("c", 0.5, 1.8);
            S.circ(...pl(0.33, f(0.33) * 0.5), 24 * S.back(c), P.orange, P.ink, 6);
            S.pill("new!", ...[pl(0.33, 0)[0] + 90, pl(0, f(0.33) * 0.5)[1]], { size: 38, q: S.q("c", 0.4, 2.2) });
            S.lab("real samples", 700, 735, { size: 38, col: P.mg, q: S.q("a", 0.4, 4) });
            S.pill("the learned landscape", 1000, 330, { size: 38, fill: P.blue, q: S.q("b", 0.5, 1.6) });
          },
        },
        {
          name: "Learning",
          bg: "blue",
          t: "Skill one: *learn*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "maximum likelihood", "pick the numbers that make the real graphs most likely"]],
          say: [
            "How do we learn it? [w1]With maximum likelihood, the idea from lesson thirteen point four. [a]Take a real graph, and ask the model: how likely is it that you would make this one? [b]We take the logarithm, [c]add this up for all the real graphs, [d]and pick the numbers inside the model that make the total as large as possible.",
          ],
          draw(S) {
            const { P } = S;
            S.read("m", {
              x: 760,
              y: 440,
              z: 115,
              b: 1420,
              ly: 645,
              cols: { 1: P.mo, 3: P.mp, 4: P.ml, 5: P.ink, 6: P.mb },
              st: [
                ["a", [6], "would you make this graph?", P.blue],
                ["b", [5], "the logarithm", P.ink],
                ["c", [4], "for all the real graphs", P.ml],
                ["d", [1, 3], "the best numbers", P.mp],
              ],
            });
          },
        },
        {
          name: "One step at a time",
          bg: "lilac",
          t: "Skill two: *build it step by step*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["a", "chain rule", "the chance of a whole story is the product of the chances of its steps"],
            ["w1", "autoregressive model", "a model where each step depends on all the steps before"],
          ],
          say: [
            "A whole graph at once is too much to decide. So we build it in small steps: add a node, add an edge, and so on. [a]The chance of the whole thing is a product of many small chances. [b]Each one is the next step, [c]given everything that was done before.",
            "[d]For example, three steps with zero point nine, zero point five, and zero point eight. Together: zero point three six. [w1]A model that works like this is called auto regressive. Text models write the same way, word after word.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("c", {
              x: 750,
              y: S.lerp(440, 340, u),
              z: S.lerp(140, 100, u),
              ly: S.lerp(670, 480, u),
              cols: { 1: P.mo, 3: P.ml, 4: P.mb, 5: P.ink, 6: P.mp },
              st: [
                ["a", [3], "many small chances", P.ml],
                ["b", [4], "the next step", P.blue],
                ["c", [5, 6], "everything before it", P.mp],
                ["d", null],
              ],
            });
            if (S.on("d")) {
              ["0.9", "0.5", "0.8"].forEach((v, i) => {
                S.cell(v, 330 + i * 190, 620, 130, 110, {
                  size: 48,
                  hot: 1,
                  hcol: [P.yellow, P.pink, P.sky][i],
                  q: S.q("d", 0.4, 1.4 + i * 1),
                });
                if (i) S.lab("×", 235 + i * 190, 620, { size: 54, q: S.q("d", 0.4, 1.6 + i * 1) });
              });
              S.lab("=", 850, 620, { size: 60, q: S.q("d", 0.4, 5) });
              S.pill("0.36", 990, 620, { size: 60, q: S.q("d", 0.5, 5.4) });
            }
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Do not invent the recipe. Learn it from real graphs",
            "Learn: make the real graphs as likely as possible",
            "Create: small steps, where each one depends on all the steps before",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Do not invent the recipe. Learn it from real graphs. [b]To learn, make the real graphs as likely as possible. [c]To create, take small steps, where each one depends on all the steps before.",
          ],
        },
      ],
    };
  })(),
);
