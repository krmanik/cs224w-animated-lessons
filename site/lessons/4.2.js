(window.BUILD=window.BUILD||{})["4.2"]={"say":["In the last lesson, we found the PageRank scores by guessing and improving. That method is called power iteration.","Today: when do we stop? What can go wrong on the real web? And how did Google fix it?","Here is our tiny web again. Every page starts with one third. Each round, the pages pass on their scores. After a while, the numbers barely move.","So we stop when the change is tiny. Even for a huge web, about fifty rounds are usually enough.","In symbols: take the new score of a page, minus its old score. These bars mean: ignore the minus sign. Only the size counts. Add that up over all the pages. When the total is smaller than a tiny number, called epsilon, stop.","Now the trouble. Suppose Shop has no links at all. It receives score, but never passes any on. This is a dead end.","Watch the numbers. The total was one. After one round, it is zero point six seven. After two rounds, zero point one seven. And then nothing. All of the score has leaked away.","Second trouble. Suppose Shop links only to itself. Score comes in, and goes round and round, but never comes out. This is called a spider trap.","After one round, Shop has zero point eight three. After two, it has everything. News and Blog have nothing. The scores add up to one, but they tell us nothing about the web.","The fix is simple. Our random surfer gets bored. Most of the time, the surfer follows a link. But now and then, the surfer jumps to any page at all, picked at random. This is called teleporting.","Now a trap cannot hold the surfer forever. And from a dead end, the surfer always jumps.","Here is the trap again, now with jumps. News gets zero point zero seven, Blog zero point zero nine, and Shop zero point eight four. Shop still wins, but every page keeps some score.","Here is the famous PageRank formula, as Google published it. It has two parts. The first part is what you know: the shares that arrive over the links. But now they count only beta of the time. Beta is usually between zero point eight and zero point nine.","The second part is the jumps. With chance one minus beta, the surfer jumps, and lands on this page with chance one out of *N*.","Let us check the score of Blog, with beta equal to zero point eight. Only News links to Blog. News has zero point zero seven, and two links. So the share is about zero point zero three three. Times zero point eight gives zero point zero two seven.","Now the jumps. Zero point two, times one third, is zero point zero six seven. Together, zero point zero nine. That matches.","With beta at zero point eight, the surfer jumps about once every five clicks.","The links and the jumps fit into one table. It is called the Google matrix, *G*. Take beta times the old table, *M*. Then add the jumps. Every entry gets the same small number: one minus beta, divided by *N*.","Look at the column of News in our trap. A half, times zero point eight, is zero point four. Plus the jump, zero point zero six seven. That gives zero point four six seven.","And a dead end? From there, the surfer always jumps. So its column becomes one third, one third, one third. Now every column adds up to one, and nothing is zero. So power iteration always settles, on one answer.","Three things to remember. Guess, improve, and repeat, until the change is tiny. Dead ends leak the score away, and spider traps swallow it. The fix is to jump to a random page, now and then. That is the PageRank that Google started with."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.6667],["b",1,0.2824]],"g1":1},{"g0":2,"cues":[["a",2,0.4276],["b",3,0]],"g1":3},{"g0":4,"cues":[["a",4,0.0536],["b",4,0.2813],["c",4,0.558],["d",4,0.7009]],"g1":4},{"g0":5,"cues":[["a",5,0.4474],["w1",5,0.8333],["b",6,0],["c",6,0.477],["d",6,0.7069]],"g1":6},{"g0":7,"cues":[["a",7,0.3566],["w1",7,0.7972],["b",8,0],["c",8,0.289]],"g1":8},{"g0":9,"cues":[["a",9,0.2526],["b",9,0.4845],["w1",9,0.8608],["c",11,0]],"g1":11},{"g0":12,"cues":[["a",12,0.311],["b",12,0.5945],["c",13,0],["d",13,0.2419],["e",13,0.6129]],"g1":13},{"g0":14,"cues":[["a",14,0.2794],["b",14,0.7773],["c",15,0],["d",15,0.6341]],"g1":16},{"g0":17,"cues":[["m",17,0.302],["a",17,0.3911],["b",17,0.5594],["c",18,0],["d",19,0],["e",19,0.5118]],"g1":19},{"g0":20,"cues":[["a",20,0.1097],["b",20,0.3376],["c",20,0.5907]],"g1":20}],"glyphs":["M50 252Q50 367 117 473T286 641T490 704Q580 704 633 653Q642 643 648 636T656 626L657 623Q660 623 684 649Q691 655 699 663T715 679T725 690L740 705H746Q760 705 760 698Q760 694 728 561Q692 422 692 421Q690 416 687 415T669 413H653Q647 419 647 422Q647 423 648 429T650 449T651 481Q651 552 619 605T510 659Q492 659 471 656T418 643T357 615T294 567T236 496T189 394T158 260Q156 242 156 221Q156 173 170 136T206 79T256 45T308 28T353 24Q407 24 452 47T514 106Q517 114 529 161T541 214Q541 222 528 224T468 227H431Q425 233 425 235T427 254Q431 267 437 273H454Q494 271 594 271Q634 271 659 271T695 272T707 272Q721 272 721 263Q721 261 719 249Q714 230 709 228Q706 227 694 227Q674 227 653 224Q646 221 643 215T629 164Q620 131 614 108Q589 6 586 3Q584 1 581 1Q571 1 553 21T530 52Q530 53 528 52T522 47Q448 -22 322 -22Q201 -22 126 55T50 252Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M29 -194Q23 -188 23 -186Q23 -183 102 134T186 465Q208 533 243 584T309 658Q365 705 429 705H431Q493 705 533 667T573 570Q573 465 469 396L482 383Q533 332 533 252Q533 139 448 65T257 -10Q227 -10 203 -2T165 17T143 40T131 59T126 65L62 -188Q60 -194 42 -194H29ZM353 431Q392 431 427 419L432 422Q436 426 439 429T449 439T461 453T472 471T484 495T493 524T501 560Q503 569 503 593Q503 611 502 616Q487 667 426 667Q384 667 347 643T286 582T247 514T224 455Q219 439 186 308T152 168Q151 163 151 147Q151 99 173 68Q204 26 260 26Q302 26 349 51T425 137Q441 171 449 214T457 279Q457 337 422 372Q380 358 347 358H337Q258 358 258 389Q258 396 261 403Q275 431 353 431Z","M289 629Q289 635 232 637Q208 637 201 638T194 648Q194 649 196 659Q197 662 198 666T199 671T201 676T203 679T207 681T212 683T220 683T232 684Q238 684 262 684T307 683Q386 683 398 683T414 678Q415 674 451 396L487 117L510 154Q534 190 574 254T662 394Q837 673 839 675Q840 676 842 678T846 681L852 683H948Q965 683 988 683T1017 684Q1051 684 1051 673Q1051 668 1048 656T1045 643Q1041 637 1008 637Q968 636 957 634T939 623Q936 618 867 340T797 59Q797 55 798 54T805 50T822 48T855 46H886Q892 37 892 35Q892 19 885 5Q880 0 869 0Q864 0 828 1T736 2Q675 2 644 2T609 1Q592 1 592 11Q592 13 594 25Q598 41 602 43T625 46Q652 46 685 49Q699 52 704 61Q706 65 742 207T813 490T848 631L654 322Q458 10 453 5Q451 4 449 3Q444 0 433 0Q418 0 415 7Q413 11 374 317L335 624L267 354Q200 88 200 79Q206 46 272 46H282Q288 41 289 37T286 19Q282 3 278 1Q274 0 267 0Q265 0 255 0T221 1T157 2Q127 2 95 1T58 0Q43 0 39 2T35 11Q35 13 38 25T43 40Q45 46 65 46Q135 46 154 86Q158 92 223 354T289 629Z","M56 237T56 250T70 270H369V420L370 570Q380 583 389 583Q402 583 409 568V270H707Q722 262 722 250T707 230H409V-68Q401 -82 391 -82H389H387Q375 -82 369 -68V230H70Q56 237 56 250Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M224 -649V1150H455V1099H275V-598H455V-649H224Z","M234 637Q231 637 226 637Q201 637 196 638T191 649Q191 676 202 682Q204 683 299 683Q376 683 387 683T401 677Q612 181 616 168L670 381Q723 592 723 606Q723 633 659 637Q635 637 635 648Q635 650 637 660Q641 676 643 679T653 683Q656 683 684 682T767 680Q817 680 843 681T873 682Q888 682 888 672Q888 650 880 642Q878 637 858 637Q787 633 769 597L620 7Q618 0 599 0Q585 0 582 2Q579 5 453 305L326 604L261 344Q196 88 196 79Q201 46 268 46H278Q284 41 284 38T282 19Q278 6 272 0H259Q228 2 151 2Q123 2 100 2T63 2T46 1Q31 1 31 10Q31 14 34 26T39 40Q41 46 62 46Q130 49 150 85Q154 91 221 362L289 634Q287 635 234 637Z","M16 1099V1150H247V-649H16V-598H196V1099H16Z","M370 305T349 305T313 320T297 358Q297 381 312 396Q317 401 317 402T307 404Q281 408 258 408Q209 408 178 376Q131 329 131 219Q131 137 162 90Q203 29 272 29Q313 29 338 55T374 117Q376 125 379 127T395 129H409Q415 123 415 120Q415 116 411 104T395 71T366 33T318 2T249 -11Q163 -11 99 53T34 214Q34 318 99 383T250 448T370 421T404 357Q404 334 387 320Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 124T102 167T103 217T103 272T103 329Q103 366 103 407T103 482T102 542T102 586T102 603Q99 622 88 628T43 637H25V660Q25 683 27 683L37 684Q47 685 66 686T103 688Q120 689 140 690T170 693T181 694H184V367Q244 442 328 442Q451 442 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M137 305T115 305T78 320T63 359Q63 394 97 421T218 448Q291 448 336 416T396 340Q401 326 401 309T402 194V124Q402 76 407 58T428 40Q443 40 448 56T453 109V145H493V106Q492 66 490 59Q481 29 455 12T400 -6T353 12T329 54V58L327 55Q325 52 322 49T314 40T302 29T287 17T269 6T247 -2T221 -8T190 -11Q130 -11 82 20T34 107Q34 128 41 147T68 188T116 225T194 253T304 268H318V290Q318 324 312 340Q290 411 215 411Q197 411 181 410T156 406T148 403Q170 388 170 359Q170 334 154 320ZM126 106Q126 75 150 51T209 26Q247 26 276 49T315 109Q317 116 318 175Q318 233 317 233Q309 233 296 232T251 223T193 203T147 166T126 106Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M329 409Q373 453 429 453Q459 453 472 434T485 396Q485 382 476 371T449 360Q416 360 412 390Q410 404 415 411Q415 412 416 414V415Q388 412 363 393Q355 388 355 386Q355 385 359 381T368 369T379 351T388 325T392 292Q392 230 343 187T222 143Q172 143 123 171Q112 153 112 133Q112 98 138 81Q147 75 155 75T227 73Q311 72 335 67Q396 58 431 26Q470 -13 470 -72Q470 -139 392 -175Q332 -206 250 -206Q167 -206 107 -175Q29 -140 29 -75Q29 -39 50 -15T92 18L103 24Q67 55 67 108Q67 155 96 193Q52 237 52 292Q52 355 102 398T223 442Q274 442 318 416L329 409ZM299 343Q294 371 273 387T221 404Q192 404 171 388T145 343Q142 326 142 292Q142 248 149 227T179 192Q196 182 222 182Q244 182 260 189T283 207T294 227T299 242Q302 258 302 292T299 343ZM403 -75Q403 -50 389 -34T348 -11T299 -2T245 0H218Q151 0 138 -6Q118 -15 107 -34T95 -74Q95 -84 101 -97T122 -127T170 -155T250 -167Q319 -167 361 -139T403 -75Z","M28 218Q28 273 48 318T98 391T163 433T229 448Q282 448 320 430T378 380T406 316T415 245Q415 238 408 231H126V216Q126 68 226 36Q246 30 270 30Q312 30 342 62Q359 79 369 104L379 128Q382 131 395 131H398Q415 131 415 121Q415 117 412 108Q393 53 349 21T250 -11Q155 -11 92 58T28 218ZM333 275Q322 403 238 411H236Q228 411 220 410T195 402T166 381T143 340T127 274V267H333V275Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z","M297 596Q297 627 318 644T361 661Q378 661 389 651T403 623Q403 595 384 576T340 557Q322 557 310 567T297 596ZM288 376Q288 405 262 405Q240 405 220 393T185 362T161 325T144 293L137 279Q135 278 121 278H107Q101 284 101 286T105 299Q126 348 164 391T252 441Q253 441 260 441T272 442Q296 441 316 432Q341 418 354 401T367 348V332L318 133Q267 -67 264 -75Q246 -125 194 -164T75 -204Q25 -204 7 -183T-12 -137Q-12 -110 7 -91T53 -71Q70 -71 82 -81T95 -112Q95 -148 63 -167Q69 -168 77 -168Q111 -168 139 -140T182 -74L193 -32Q204 11 219 72T251 197T278 308T289 365Q289 372 288 376Z","M139 -249H137Q125 -249 119 -235V251L120 737Q130 750 139 750Q152 750 159 735V-235Q151 -249 141 -249H139Z","M21 287Q22 290 23 295T28 317T38 348T53 381T73 411T99 433T132 442Q161 442 183 430T214 408T225 388Q227 382 228 382T236 389Q284 441 347 441H350Q398 441 422 400Q430 381 430 363Q430 333 417 315T391 292T366 288Q346 288 334 299T322 328Q322 376 378 392Q356 405 342 405Q286 405 239 331Q229 315 224 298T190 165Q156 25 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 114 189T154 366Q154 405 128 405Q107 405 92 377T68 316T57 280Q55 278 41 278H27Q21 284 21 287Z","M90 368Q84 378 76 380T40 385H18V431H24L43 430Q62 430 84 429T116 428Q206 428 221 431H229V385H215Q177 383 177 368Q177 367 221 239L265 113L339 328L333 345Q323 374 316 379Q308 384 278 385H258V431H264Q270 428 348 428Q439 428 454 431H461V385H452Q404 385 404 369Q404 366 418 324T449 234T481 143L496 100L537 219Q579 341 579 347Q579 363 564 373T530 385H522V431H529Q541 428 624 428Q692 428 698 431H703V385H697Q696 385 691 385T682 384Q635 377 619 334L559 161Q546 124 528 71Q508 12 503 1T487 -11H479Q460 -11 456 -4Q455 -3 407 133L361 267Q359 263 266 -4Q261 -11 243 -11H238Q225 -11 220 -3L90 368Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M42 46H56Q95 46 103 60V68Q103 77 103 91T103 124T104 167T104 217T104 272T104 329Q104 366 104 407T104 482T104 542T103 586T103 603Q100 622 89 628T44 637H26V660Q26 683 28 683L38 684Q48 685 67 686T104 688Q121 689 141 690T171 693T182 694H185V379Q185 62 186 60Q190 52 198 49Q219 46 247 46H263V0H255L232 1Q209 2 183 2T145 3T107 3T57 1L34 0H26V46H42Z","M376 495Q376 511 376 535T377 568Q377 613 367 624T316 637H298V660Q298 683 300 683L310 684Q320 685 339 686T376 688Q393 689 413 690T443 693T454 694H457V390Q457 84 458 81Q461 61 472 55T517 46H535V0Q533 0 459 -5T380 -11H373V44L365 37Q307 -11 235 -11Q158 -11 96 50T34 215Q34 315 97 378T244 442Q319 442 376 393V495ZM373 342Q328 405 260 405Q211 405 173 369Q146 341 139 305T131 211Q131 155 138 120T173 59Q203 26 251 26Q322 26 373 103V342Z","M694 -11T694 -19T688 -33T678 -40Q671 -40 524 29T234 166L90 235Q83 240 83 250Q83 261 91 266Q664 540 678 540Q681 540 687 534T694 519T687 505Q686 504 417 376L151 250L417 124Q686 -4 687 -5Q694 -11 694 -19Z","M190 -22Q124 -22 76 11T27 107Q27 174 97 232L107 239L99 248Q76 273 76 304Q76 364 144 408T290 452H302Q360 452 405 421Q428 405 428 392Q428 381 417 369T391 356Q382 356 371 365T338 383T283 392Q217 392 167 368T116 308Q116 289 133 272Q142 263 145 262T157 264Q188 278 238 278H243Q308 278 308 247Q308 206 223 206Q177 206 142 219L132 212Q68 169 68 112Q68 39 201 39Q253 39 286 49T328 72T345 94T362 105Q376 103 376 88Q376 79 365 62T334 26T275 -8T190 -22Z","M184 600Q184 624 203 642T247 661Q265 661 277 649T290 619Q290 596 270 577T226 557Q211 557 198 567T184 600ZM21 287Q21 295 30 318T54 369T98 420T158 442Q197 442 223 419T250 357Q250 340 236 301T196 196T154 83Q149 61 149 51Q149 26 166 26Q175 26 185 29T208 43T235 78T260 137Q263 149 265 151T282 153Q302 153 302 143Q302 135 293 112T268 61T223 11T161 -11Q129 -11 102 10T74 74Q74 91 79 106T122 220Q160 321 166 341T173 380Q173 404 156 404H154Q124 404 99 371T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Z","M56 237T56 250T70 270H835Q719 357 692 493Q692 494 692 496T691 499Q691 511 708 511H711Q720 511 723 510T729 506T732 497T735 481T743 456Q765 389 816 336T935 261Q944 258 944 250Q944 244 939 241T915 231T877 212Q836 186 806 152T761 85T740 35T732 4Q730 -6 727 -8T711 -11Q691 -11 691 0Q691 7 696 25Q728 151 835 230H70Q56 237 56 250Z","M366 683Q367 683 438 688T511 694Q523 694 523 686Q523 679 450 384T375 83T374 68Q374 26 402 26Q411 27 422 35Q443 55 463 131Q469 151 473 152Q475 153 483 153H487H491Q506 153 506 145Q506 140 503 129Q490 79 473 48T445 8T417 -8Q409 -10 393 -10Q359 -10 336 5T306 36L300 51Q299 52 296 50Q294 48 292 46Q233 -10 172 -10Q117 -10 75 30T33 157Q33 205 53 255T101 341Q148 398 195 420T280 442Q336 442 364 400Q369 394 369 396Q370 400 396 505T424 616Q424 629 417 632T378 637H357Q351 643 351 645T353 664Q358 683 366 683ZM352 326Q329 405 277 405Q242 405 210 374T160 293Q131 214 119 129Q119 126 119 118T118 106Q118 61 136 44T179 26Q233 26 290 98L298 109L352 326Z"],"math":{"G":{"w":11.743,"h":1.342,"d":0.686,"p":[[0,1,1,0,0,1,0,0,760],[1,1,1,1342,0,2,0,0,722],[2,1,1,2676,0,3,0,0,573],[3,1,1,3409,0,3,0,0,1051],[4,1,1,4960,0,4,0,0,722],[5,1,1,6238,0,5,0,0,333],[6,1,1,6627,0,5,0,0,427],[7,1,1,7349,0,5,0,0,694],[2,1,1,8349,0,5,0,0,573],[8,1,1,8915,0,5,0,0,294],[9,1,1,9471,0,6,0,0,455],[6,1,1,10357,676,6,0,0,427],[10,1,1,10163,-686,6,0,0,888],[-1,1,1,10063,220,6,1088,60,1088],[11,1,1,11271,0,6,0,0,247]],"b":{"1":[50,-22,760,705],"2":[1398,133,2064,367],"3":[2699,-194,4460,705],"4":[5016,-82,5682,583],"5":[6332,-250,9209,750],"6":[9695,-686,11518,1342],"all":[50,-686,11518,1342]}},"e":{"w":14.641,"h":0.95,"d":1.329,"p":[[12,1,1,0,0,1,0,0,415],[13,1,1,444,0,1,0,0,542],[14,1,1,1000,0,1,0,0,493],[15,1,1,1500,0,1,0,0,542],[16,1,1,2056,0,1,0,0,485],[17,1,1,2556,0,1,0,0,415],[1,1,1,3556,0,2,0,0,722],[18,1,1,4890,0,3,0,0,1388],[19,0.707,0.707,5466,-1084,3,0,0,403],[20,1,1.802,6778,0,4,0,0,159],[21,1,1,7278,0,5,0,0,430],[15,0.707,0.707,7929,413,5,0,0,542],[17,0.707,0.707,8322,413,5,0,0,415],[22,0.707,0.707,8636,413,5,0,0,703],[19,0.707,0.707,7762,-247,5,0,0,403],[7,1,1,9419,0,4,0,0,694],[21,1,1,10419,0,6,0,0,430],[23,0.707,0.707,11070,413,6,0,0,471],[24,0.707,0.707,11424,413,6,0,0,263],[25,0.707,0.707,11620,413,6,0,0,535],[19,0.707,0.707,10903,-247,6,0,0,403],[20,1,1.802,12064,0,4,0,0,159],[26,1,1,12952,0,7,0,0,694],[27,1,1,14175,0,7,0,0,428]],"b":{"1":[34,-206,2971,694],"2":[3612,133,4278,367],"3":[4945,-1229,6278,950],"4":[6897,-449,12223,1352],"5":[7299,-391,9133,730],"6":[10440,-391,11999,904],"7":[13035,-40,14603,540],"all":[34,-1229,14603,1352]}},"p":{"w":12.296,"h":1.342,"d":1.329,"p":[[21,1,1,0,0,1,0,0,430],[19,0.707,0.707,484,-150,1,0,0,403],[1,1,1,1270,0,2,0,0,722],[18,1,1,2326,0,3,0,0,1388],[28,0.707,0.707,2427,-1084,3,0,0,302],[29,0.707,0.707,2671,-1084,3,0,0,944],[19,0.707,0.707,3378,-1084,3,0,0,403],[2,1,1,3937,0,4,0,0,573],[21,1,1,4924,676,5,0,0,430],[28,0.707,0.707,5408,526,5,0,0,302],[30,1,1,4890,-686,5,0,0,523],[28,0.707,0.707,5443,-836,5,0,0,302],[-1,1,1,4790,220,5,1047,60,1047],[4,1,1,6457,0,6,0,0,722],[5,1,1,7735,0,7,0,0,333],[6,1,1,8124,0,7,0,0,427],[7,1,1,8846,0,7,0,0,694],[2,1,1,9846,0,7,0,0,573],[8,1,1,10412,0,7,0,0,294],[6,1,1,11382,676,8,0,0,427],[10,1,1,11188,-686,8,0,0,888],[-1,1,1,11088,220,8,1088,60,1088]],"b":{"1":[21,-294,769,442],"2":[1326,133,1992,367],"3":[2381,-1229,3714,950],"4":[3960,-194,4510,705],"5":[4790,-844,5837,1118],"6":[6513,-82,7179,583],"7":[7829,-250,10706,750],"8":[11088,-686,12176,1342],"all":[21,-1229,12176,1342]}},"$0":{"w":0.825,"h":0.442,"d":0.294,"p":[[21,1,1,0,0,0,0,0,430],[19,0.707,0.707,484,-150,0,0,0,403]],"b":{"0":[21,-294,769,442],"all":[21,-294,769,442]}},"$1":{"w":0.566,"h":0.705,"d":0.194,"p":[[2,1,1,0,0,0,0,0,573]],"b":{"0":[23,-194,573,705],"all":[23,-194,573,705]}},"$2":{"w":2.288,"h":0.705,"d":0.194,"p":[[6,1,1,0,0,0,0,0,427],[7,1,1,722,0,0,0,0,694],[2,1,1,1722,0,0,0,0,573]],"b":{"0":[83,-194,2295,705],"all":[83,-194,2295,705]}},"$3":{"w":0.888,"h":0.683,"d":0,"p":[[10,1,1,0,0,0,0,0,888]],"b":{"0":[31,0,888,683],"all":[31,0,888,683]}},"$4":{"w":0.466,"h":0.452,"d":0.022,"p":[[27,1,1,0,0,0,0,0,428]],"b":{"0":[27,-22,428,452],"all":[27,-22,428,452]}},"$5":{"w":0.786,"h":0.705,"d":0.022,"p":[[0,1,1,0,0,0,0,0,760]],"b":{"0":[50,-22,760,705],"all":[50,-22,760,705]}},"$6":{"w":1.051,"h":0.683,"d":0,"p":[[3,1,1,0,0,0,0,0,1051]],"b":{"0":[35,0,1051,684],"all":[35,0,1051,684]}}},"symbols":[{"m":"$0","say":"r sub j","mean":"the score of page j","col":"#E0480E"},{"m":"$1","say":"beta","mean":"the chance that the surfer follows a link. Usually 0.8 to 0.9","col":"#D42A68"},{"m":"$2","say":"one minus beta","mean":"the chance that the surfer jumps to a random page","col":"#2456F5"},{"m":"$3","say":"N","mean":"how many pages there are","col":"#2456F5"},{"m":"$4","say":"epsilon","mean":"a tiny number: small enough to stop","col":"#7A45E6"},{"m":"$5","say":"G","mean":"the Google matrix: the links and the jumps in one table","col":"#2A2140"},{"m":"$6","say":"M","mean":"the table of shares: each column says where a page sends its score","col":"#7A45E6"}],"words":[{"word":"power iteration","mean":"guess the scores, improve them, and repeat until they settle"},{"word":"L1 norm","mean":"add up the sizes, and ignore the minus signs"},{"word":"tolerance ε","mean":"the tiny number that tells us when to stop"},{"word":"dead end","mean":"a page with no links at all. Score leaks away there"},{"word":"spider trap","mean":"a group of pages with no links out of the group. It swallows all the score"},{"word":"teleport","mean":"jump to a random page instead of following a link"},{"word":"damping factor β","mean":"how often the surfer follows a link, usually 0.8 to 0.9"},{"word":"Google matrix G","mean":"the links and the jumps, put together in one table"}]};
LESSON(
  (() => {
    const G = { A: [250, 370, "News", "page"], B: [500, 640, "Blog", "page"], C: [750, 370, "Shop", "page"] },
      E = "A>B A>C B>C C>A",
      BAR = { A: "#3F6BFF", B: "#FFC933", C: "#FF8FB3" },
      K = ["A", "B", "C"];
    const mul = (M, r) => M.map((q) => q.reduce((a, v, i) => a + v * r[i], 0)),
      run = (M, n) => {
        const o = [[1 / 3, 1 / 3, 1 / 3]];
        for (let i = 0; i < n; i++) o.push(mul(M, o[i]));
        return o;
      };
    const M0 = [
        [0, 0, 1],
        [0.5, 0, 0],
        [0.5, 1, 0],
      ],
      MD = [
        [0, 0, 0],
        [0.5, 0, 0],
        [0.5, 1, 0],
      ],
      MT = [
        [0, 0, 0],
        [0.5, 0, 0],
        [0.5, 1, 1],
      ],
      J = [
        [1, 1, 1],
        [1, 1, 1],
        [1, 1, 1],
      ].map((r) => r.map(() => 0.2 / 3)),
      MG = MT.map((r, i) => r.map((v, j) => 0.8 * v + J[i][j]));
    const R0 = run(M0, 14),
      RD = run(MD, 4),
      RT = run(MT, 4),
      RG = run(MG, 30);
    // scores that move from round to round, as numbers in the pages and as bars
    const show = (S, R, step, o = {}) => {
      const i = Math.max(0, Math.min(R.length - 2, Math.floor(step))),
        f = S.io(Math.max(0, Math.min(1, step - i))),
        v = K.map((_, j) => S.lerp(R[i][j], R[i + 1][j], f));
      K.forEach((k, j) =>
        S.bar(1090 + j * 140, o.y || 640, 100, o.h || 400, v[j], {
          fill: BAR[k],
          label: G[k][2],
          val: v[j].toFixed(2),
        }),
      );
      S.poly(
        [
          [1010, (o.y || 640) + 2],
          [1450, (o.y || 640) + 2],
        ],
        { w: 6 },
      );
      return v;
    };
    return {
      id: "4.2",
      tex: {
        G: "\\t1{G}\\;\\t2{=}\\;\\t3{\\beta\\,M}\\;\\t4{+}\\;\\t5{(1-\\beta)}\\,\\t6{\\Big[\\frac{1}{N}\\Big]}",

        e: "\\t1{\\text{change}}\\;\\t2{=}\\;\\mathop{\\t3{\\sum}}\\limits_{\\t3{j}}\\;\\t4{\\big|}\\,\\t5{r_j^{\\,\\text{new}}}\\t4{-}\\t6{r_j^{\\,\\text{old}}}\\t4{\\big|}\\;\\t7{<\\,\\varepsilon}",
        p: "\\t1{r_j}\\,\\t2{=}\\mathop{\\t3{\\sum}}\\limits_{\\t3{i\\rightarrow j}}\\t4{\\beta}\\,\\t5{\\frac{r_i}{d_i}}\\;\\t6{+}\\;\\t7{(1-\\beta)}\\,\\t8{\\frac{1}{N}}",
      },
      symbols: [
        { tex: "r_j", col: "#E0480E", say: "r sub j", mean: "the score of page j" },
        {
          tex: "\\beta",
          col: "#D42A68",
          say: "beta",
          mean: "the chance that the surfer follows a link. Usually 0.8 to 0.9",
        },
        {
          tex: "1-\\beta",
          col: "#2456F5",
          say: "one minus beta",
          mean: "the chance that the surfer jumps to a random page",
        },
        { tex: "N", col: "#2456F5", say: "N", mean: "how many pages there are" },
        { tex: "\\varepsilon", col: "#7A45E6", say: "epsilon", mean: "a tiny number: small enough to stop" },
        { tex: "G", col: "#2A2140", say: "G", mean: "the Google matrix: the links and the jumps in one table" },
        {
          tex: "M",
          col: "#7A45E6",
          say: "M",
          mean: "the table of shares: each column says where a page sends its score",
        },
      ],
      scenes: [
        {
          name: "How to solve it",
          bg: "orange",
          open: { n: "4.2", t: "Solving|*PageRank*", sub: "What goes wrong, and one clever fix", size: 122 },
          dot: [1000, 715, 0.85],
          chips: [["a", "power iteration", "guess the scores, improve them, and repeat until they settle"]],
          say: [
            "In the last lesson, we found the PageRank scores by guessing and improving. [a]That method is called power iteration.",
            "Today: when do we stop? [b]What can go wrong on the real web? And how did Google fix it?",
          ],
          draw(S) {
            const { P } = S;
            ["guess", "improve", "repeat"].forEach((t, i) => {
              const a = -S.PI / 2 + (i * S.PI * 2) / 3,
                x = 1270 + Math.cos(a) * 200,
                y = 430 + Math.sin(a) * 180;
              const n = a + (S.PI * 2) / 3;
              const A = { x, y, w: 230, h: 92, rad: 46 },
                B = { x: 1270 + Math.cos(n) * 200, y: 430 + Math.sin(n) * 180, w: 230, h: 92, rad: 46 };
              S.link(A, B, { arrow: 1, w: 9, bend: -0.25, col: P.cream, q: S.q("a", 0.6, 0.3 + i * 0.4) });
            });
            ["guess", "improve", "repeat"].forEach((t, i) => {
              const a = -S.PI / 2 + (i * S.PI * 2) / 3;
              S.pill(t, 1270 + Math.cos(a) * 200, 430 + Math.sin(a) * 180, {
                size: 50,
                fill: [P.yellow, P.pink, P.lilac][i],
                q: S.q(1, 0.5, 0.8 + i * 0.25),
              });
            });
          },
        },
        {
          name: "When to stop",
          bg: "paper",
          t: [
            [1, "Repeat until *nothing moves*"],
            ["b", "When do we *stop?*"],
          ],
          card: [930, 215, 580, 590],
          dot: [790, 740, 0.62],
          say: [
            "Here is our tiny web again. Every page starts with one third. [a]Each round, the pages pass on their scores. After a while, the numbers barely move.",
            "[b]So we stop when the change is tiny. Even for a huge web, about fifty rounds are usually enough.",
          ],
          draw(S) {
            const st = Math.max(0, S.e("a", 0.6)) / 1.1;
            S.net(G, E, {
              r: 72,
              col: BAR,
              pk:
                st < 9
                  ? E.split(" ").flatMap((e) =>
                      [0, 1, 2, 3, 4, 5, 6].map((i) => [e, "a", 0.6 + i * 1.1, undefined, undefined, 1]),
                    )
                  : [],
            });
            S.fade(S.q(1, 0.5, 0.6), () => show(S, R0, Math.min(13, st), { y: 690, h: 640 }));
            S.pill("round " + Math.min(13, Math.floor(st)), 1230, 275, { size: 38, fill: S.P.ink, q: S.q("a", 0.5) });
          },
        },
        {
          name: "The stop rule",
          bg: "blue",
          t: "The stop rule, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["b", "L1 norm", "add up the sizes, and ignore the minus signs"],
            ["d", "tolerance ε", "the tiny number that tells us when to stop"],
          ],
          say: [
            "In symbols: [a]take the new score of a page, minus its old score. [b]These bars mean: ignore the minus sign. Only the size counts. [c]Add that up over all the pages. [d]When the total is smaller than a tiny number, called epsilon, stop.",
          ],
          draw(S) {
            const { P } = S;
            S.read("e", {
              x: 800,
              y: 445,
              z: 112,
              a: 125,
              b: 1480,
              ly: 640,
              cols: { 1: P.ink, 3: P.mp, 5: P.mo, 6: P.mb, 7: P.ml },
              st: [
                ["a", [5, 6], "new minus old", P.orange],
                ["b", [4], "only the size counts", P.ink],
                ["c", [3], "over all pages", P.mp],
                ["d", [7], "tiny: stop", P.ml],
              ],
            });
          },
        },
        {
          name: "Trouble 1: dead ends",
          bg: "yellow",
          t: "Trouble 1: a *dead end*",
          card: [90, 205, 1420, 610],
          dot: [870, 725, 0.6],
          chips: [["w1", "dead end", "a page with no links at all. Score leaks away there"]],
          say: [
            "Now the trouble. Suppose Shop has no links at all. [a]It receives score, but never passes any on. [w1]This is a dead end.",
            "[b]Watch the numbers. The total was one. After one round, it is zero point six seven. [c]After two rounds, zero point one seven. [d]And then nothing. All of the score has leaked away.",
          ],
          draw(S) {
            const { P } = S,
              st = S.q("b", 1.2, 0.5) + S.q("c", 1.2, 0.3) + S.q("d", 1.2, 0.3);
            S.net(G, "A>B A>C B>C", {
              r: 72,
              col: BAR,
              x: -10,
              y: 15,
              ring: { C: [P.orange, S.win("a", null)] },
              pk: [
                ["A>B", "b", 0.4],
                ["A>C", "b", 0.4],
                ["B>C", "b", 0.4],
                ["B>C", "c", 0.2],
              ],
            });
            S.pill("no way out", 760, 520, { size: 38, q: S.q("a", 0.5, 0.4) });
            const v = show(S, RD, st, { y: 700, h: 560 });
            S.pill("total " + (v[0] + v[1] + v[2]).toFixed(2), 1230, 290, { size: 44, fill: P.ink, q: S.q("b", 0.5) });
          },
        },
        {
          name: "Trouble 2: spider traps",
          bg: "pink",
          t: "Trouble 2: a *spider trap*",
          card: [90, 205, 1420, 610],
          dot: [890, 730, 0.6],
          chips: [["w1", "spider trap", "a group of pages with no links out of the group. It swallows all the score"]],
          say: [
            "Second trouble. Suppose Shop links only to itself. [a]Score comes in, and goes round and round, but never comes out. [w1]This is called a spider trap.",
            "[b]After one round, Shop has zero point eight three. [c]After two, it has everything. News and Blog have nothing. The scores add up to one, but they tell us nothing about the web.",
          ],
          draw(S) {
            const { P } = S,
              st = S.q("b", 1.2, 0.4) + S.q("c", 1.2, 0.3);
            S.poly(S.curve([800, 325], [815, 425], -1.35), { w: 9, col: P.orange, q: S.q(1, 0.8, 1) });
            S.head(S.curve([800, 325], [832, 422], -1.35), S.q(1, 0.8, 1), P.orange, 9);
            S.net(G, "A>B A>C B>C", {
              r: 72,
              col: BAR,
              x: -30,
              y: 15,
              ring: { C: [P.orange, S.win("a", null)] },
              pk: [
                ["A>B", "b", 0.3],
                ["A>C", "b", 0.3],
                ["B>C", "b", 0.3],
                ["B>C", "c", 0.2],
              ],
            });
            S.pill("round and round", 745, 520, { size: 38, q: S.q("a", 0.5, 0.6) });
            show(S, RT, st, { y: 710, h: 400 });
          },
        },
        {
          name: "The fix: jump!",
          bg: "lilac",
          t: "The fix: now and then, *jump*",
          card: [90, 205, 1420, 610],
          dot: [890, 730, 0.6],
          bub: {},
          chips: [["w1", "teleport", "jump to a random page instead of following a link"]],
          say: [
            "The fix is simple. Our random surfer gets bored. [a]Most of the time, the surfer follows a link. [b]But now and then, the surfer jumps to any page at all, picked at random. [w1]This is called teleporting.",
            "Now a trap cannot hold the surfer forever. And from a dead end, the surfer always jumps.",
            "[c]Here is the trap again, now with jumps. News gets zero point zero seven, Blog zero point zero nine, and Shop zero point eight four. Shop still wins, but every page keeps some score.",
          ],
          draw(S) {
            const { P } = S,
              j = S.q("b", 0.6, 0.3);
            S.poly(S.curve([800, 325], [815, 425], -1.35), { w: 9, q: S.q(1, 0.5, 0.6) });
            S.head(S.curve([800, 325], [832, 422], -1.35), S.q(1, 0.5, 0.6), P.ink, 9);
            const g = (a, b, bend) =>
              S.link(S.sPage(G[a][0] - 30, G[a][1] + 15, 172), S.sPage(G[b][0] - 30, G[b][1] + 15, 172), {
                q: j,
                dash: [3, 20],
                w: 9,
                col: P.orange,
                arrow: 1,
                bend,
              });
            g("C", "A", 0.24);
            g("C", "B", 0.35);
            S.net(G, "A>B A>C B>C", {
              r: 72,
              col: BAR,
              x: -30,
              y: 15,
              pk: [
                ["A>B", "a", 0.6],
                ["B>C", "a", 2],
              ],
            });
            S.show(1, "c", () => {
              S.pill("80%: follow a link", 1220, 400, { size: 42, fill: P.ink, q: S.q("a", 0.5, 0.4) });
              S.pill("20%: jump anywhere", 1220, 510, { size: 42, q: S.q("b", 0.5, 0.6) });
            });
            if (S.on("c"))
              S.fade(S.q("c", 0.6, 0.4), () => show(S, RG, Math.max(0, S.e("c", 1)) * 7, { y: 710, h: 400 }));
          },
        },
        {
          name: "The famous formula",
          bg: "blue",
          t: "The famous *formula*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["b", "damping factor β", "how often the surfer follows a link, usually 0.8 to 0.9"]],
          say: [
            "Here is the famous PageRank formula, as Google published it. It has two parts. [a]The first part is what you know: the shares that arrive over the links. [b]But now they count only beta of the time. Beta is usually between zero point eight and zero point nine.",
            "[c]The second part is the jumps. [d]With chance one minus beta, the surfer jumps, [e]and lands on this page with chance one out of {*N*|N}.",
          ],
          draw(S) {
            const { P } = S;
            S.read("p", {
              x: 795,
              y: 445,
              z: 142,
              a: 125,
              b: 1480,
              cols: { 1: P.mo, 3: P.ml, 4: P.mp, 5: P.mo, 7: P.mb, 8: P.mb },
              st: [
                ["a", [3, 5], "shares from the links", P.orange],
                ["b", [4], "0.8 to 0.9", P.mp],
                ["c", [7, 8], "the jumps", P.blue],
                ["d", [7], "chance of a jump", P.blue],
                ["e", [8], "one of N pages", P.blue],
              ],
            });
          },
        },
        {
          name: "Check one number",
          bg: "yellow",
          t: "Check it *by hand*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          say: [
            "Let us check the score of Blog, with beta equal to zero point eight. [a]Only News links to Blog. News has zero point zero seven, and two links. So the share is about zero point zero three three. [b]Times zero point eight gives zero point zero two seven.",
            "[c]Now the jumps. Zero point two, times one third, is zero point zero six seven. [d]Together, zero point zero nine. That matches.",
            "With beta at zero point eight, the surfer jumps about once every five clicks.",
          ],
          draw(S) {
            const { P } = S;
            const r = (cue, y, t, s, v, c, d) => {
              S.pill(t, 290, y, { size: 42, fill: c, q: S.q(cue === "a" ? 1 : cue, 0.5, cue === "a" ? 1 : d) });
              S.lab(s, 730, y, { size: 64, q: S.q(cue, 0.5, d + 0.6) });
              S.lab(v, 1180, y, { size: 72, col: P.mo, q: S.q(cue === "a" ? "b" : cue, 0.5, cue === "a" ? 1.4 : 2.4) });
            };
            const dy = S.lerp(130, 0, S.q("c", 0.6));
            r("a", 320 + dy, "links", "0.8 × 0.067 ÷ 2 =", "0.027", P.orange, 0.2);
            r("c", 470, "jumps", "0.2 × 1 ÷ 3 =", "0.067", P.blue, 0.2);
            S.rule(180, 565, 1330, 565, { q: S.q("d", 0.5), w: 7 });
            S.lab("Blog", 330, 670, { size: 64, q: S.q("d", 0.5, 0.2) });
            S.pill("0.09", 1180, 670, { size: 76, q: S.q("d", 0.5, 0.8) });
          },
        },
        {
          name: "One matrix for everything",
          bg: "pink",
          t: "One table *for everything*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["m", "Google matrix G", "the links and the jumps, put together in one table"]],
          say: [
            "The links and the jumps fit into one table. It is called the [m]Google matrix, {*G*|G}. [a]Take beta times the old table, {*M*|M}. [b]Then add the jumps. Every entry gets the same small number: one minus beta, divided by {*N*|N}.",
            "[c]Look at the column of News in our trap. A half, times zero point eight, is zero point four. Plus the jump, zero point zero six seven. That gives zero point four six seven.",
            "[d]And a dead end? From there, the surfer always jumps. So its column becomes one third, one third, one third. [e]Now every column adds up to one, and nothing is zero. So power iteration always settles, on one answer.",
          ],
          draw(S) {
            const { P } = S,
              c = S.q("c", 0.7),
              f = (v) => v.toFixed(3),
              T = MG.map((r) => r.map(f)),
              D = MG.map((r) => [f(r[0]), f(r[1]), "0.333"]),
              cu = S.q("d", 0.6, 2.8);
            S.read("G", {
              x: 780,
              y: S.lerp(445, 318, c),
              z: S.lerp(165, 86, c),
              b: 1480,
              cols: { 1: P.ink, 3: P.ml, 5: P.mb, 6: P.mb },
              ly: S.lerp(700, 420, c),
              st: [
                ["a", [3], "the links", P.ml],
                ["b", [5, 6], "the jumps", P.blue],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              const L = ["News", "Blog", "Shop"];
              S.mat(cu > 0.5 ? D : T, 470, 640, 150, 96, {
                at: "c",
                d: 0.3,
                size: 40,
                cl: L,
                rl: L,
                lc: [P.blue, P.yellow, P.pink],
                ls: 30,
                hot: (i, j) => (j === 0 ? S.win(["c", 0.8], "d") : j === 2 ? S.win("d", "e") : 0),
                hcol: (i, j) => (j === 2 ? "#FFB8CC" : P.yellow),
                a: (i, j) => (j === 2 ? Math.abs(cu * 2 - 1) : 1),
              });
              S.show(["c", 1.5], "d", () => {
                S.lab("0.8 × 0.5 = 0.4", 1010, 560, { size: 46, q: S.q("c", 0.5, 3.5) });
                S.lab("0.4 + 0.067 = 0.467", 1010, 650, { size: 46, col: P.mo, q: S.q("c", 0.5, 9) });
              });
              S.show(["d", 0.2], "e", () =>
                S.pill("from a dead end: always jump", 1010, 600, { size: 38, fill: P.pink, q: S.q("d", 0.5, 0.5) }),
              );
              S.pill("every column adds up to 1", 1010, 560, { size: 38, fill: P.ink, q: S.q("e", 0.5, 0.4) });
              S.pill("one clear answer", 1010, 650, { size: 38, fill: P.orange, q: S.q("e", 0.5, 4) });
            }
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Guess, improve, repeat, until the change is tiny",
            "Dead ends leak score away. Spider traps swallow it",
            "The fix: now and then, jump to a random page",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Guess, improve, and repeat, until the change is tiny. [b]Dead ends leak the score away, and spider traps swallow it. [c]The fix is to jump to a random page, now and then. That is the PageRank that Google started with.",
          ],
        },
      ],
    };
  })(),
);
