(window.BUILD=window.BUILD||{})["17.4"]={"say":["A good cook cuts all the vegetables in the morning. When the guests come, everything goes fast. Can a graph neural network do that too? Yes, if we take out one small part.","Here is one layer of a GCN, for all nodes at once. We know it from lesson six, in matrix form.","H k holds the embeddings that we have now. A hat averages: each node takes the average of itself and its neighbors. W are the learned weights. And ReLU sets negative numbers to zero.","This last part is the special one. What if we just leave it out?","Without ReLU, the layers simply stack up. All the averaging comes together on one side: average, and average again, once for each layer. All the weights come together on the other side, and many weight matrices multiplied are just one weight matrix.","Now look at this part. There is nothing to learn in it! So we can compute it once, before the training starts, and save it. We call the result X bar.","Let us do it by hand. Three nodes in a row have the values six, zero, and zero.","Round one: everyone takes the average of itself and its neighbors. The first node: six and zero, average three. The middle: six, zero, and zero, average two. The last: zero.","Round two: three and two give two point five. Three, two, and zero give one point six seven. Two and zero give one. The value spreads out, and no learning was needed.","After that, the training is very easy. X bar v is a normal list of numbers for the node v, and its neighbors are already inside. Multiply it by the weights, and you have the embedding.","No neighbors to load, no trees. Every node stands on its own. So we can take small random batches again, like in normal deep learning. That is extremely fast.","Is it too good to be true? Something is lost. Without ReLU, the network can express less. Some patterns, it just cannot learn. But surprisingly, it works very well on many tasks, almost as well as the full GCN.","Why? Because of homophily: friends are often alike. The averaging makes connected nodes similar, so they get the same label. And in many graphs, that is exactly right.","Three things to remember. Leave out ReLU, and all the averaging can be done ahead. Then each node stands on its own, and the training is very fast. It can learn less, but it works well where neighbors are alike."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.5614]],"g1":0},{"g0":1,"cues":[["w1",1,0.2979],["a",2,0],["b",2,0.2363],["c",2,0.6374],["d",2,0.7857]],"g1":3},{"g0":4,"cues":[["w1",4,0],["a",4,0.1687],["b",4,0.5502],["c",5,0],["w2",5,0.3758]],"g1":5},{"g0":6,"cues":[["a",7,0],["b",8,0]],"g1":8},{"g0":9,"cues":[["a",9,0.212],["b",9,0.7011],["c",10,0]],"g1":10},{"g0":11,"cues":[["a",11,0.219],["w1",11,0.2857],["b",11,0.6048],["c",12,0],["w2",12,0.0299]],"g1":12},{"g0":13,"cues":[["a",13,0.1232],["b",13,0.3934],["c",13,0.7014]],"g1":13}],"glyphs":["M228 637Q194 637 192 641Q191 643 191 649Q191 673 202 682Q204 683 219 683Q260 681 355 681Q389 681 418 681T463 682T483 682Q499 682 499 672Q499 670 497 658Q492 641 487 638H485Q483 638 480 638T473 638T464 637T455 637Q416 636 405 634T387 623Q384 619 355 500Q348 474 340 442T328 395L324 380Q324 378 469 378H614L615 381Q615 384 646 504Q674 619 674 627T617 637Q594 637 587 639T580 648Q580 650 582 660Q586 677 588 679T604 682Q609 682 646 681T740 680Q802 680 835 681T871 682Q888 682 888 672Q888 645 876 638H874Q872 638 869 638T862 638T853 637T844 637Q805 636 794 634T776 623Q773 618 704 340T634 58Q634 51 638 51Q646 48 692 46H723Q729 38 729 37T726 19Q722 6 716 0H701Q664 2 567 2Q533 2 504 2T458 2T437 1Q420 1 420 10Q420 15 423 24Q428 43 433 45Q437 46 448 46H454Q481 46 514 49Q520 50 522 50T528 55T534 64T540 82T547 110T558 153Q565 181 569 198Q602 330 602 331T457 332H312L279 197Q245 63 245 58Q245 51 253 49T303 46H334Q340 38 340 37T337 19Q333 6 327 0H312Q275 2 178 2Q144 2 115 2T69 2T48 1Q31 1 31 10Q31 12 34 24Q39 43 44 45Q48 46 59 46H65Q92 46 125 49Q139 52 144 61Q147 65 216 339T285 628Q285 635 228 637Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M121 647Q121 657 125 670T137 683Q138 683 209 688T282 694Q294 694 294 686Q294 679 244 477Q194 279 194 272Q213 282 223 291Q247 309 292 354T362 415Q402 442 438 442Q468 442 485 423T503 369Q503 344 496 327T477 302T456 291T438 288Q418 288 406 299T394 328Q394 353 410 369T442 390L458 393Q446 405 434 405H430Q398 402 367 380T294 316T228 255Q230 254 243 252T267 246T293 238T320 224T342 206T359 180T365 147Q365 130 360 106T354 66Q354 26 381 26Q429 26 459 145Q461 153 479 153H483Q499 153 499 144Q499 139 496 130Q455 -11 378 -11Q333 -11 305 15T277 90Q277 108 280 121T283 145Q283 167 269 183T234 206T200 217T182 220H180Q168 178 159 139T145 81T136 44T129 20T122 7T111 -2Q98 -11 83 -11Q66 -11 57 -1T48 16Q48 26 85 176T158 471L195 616Q196 629 188 632T149 637H144Q134 637 131 637T124 640T121 647Z","M56 237T56 250T70 270H369V420L370 570Q380 583 389 583Q402 583 409 568V270H707Q722 262 722 250T707 230H409V-68Q401 -82 391 -82H389H387Q375 -82 369 -68V230H70Q56 237 56 250Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M130 622Q123 629 119 631T103 634T60 637H27V683H202H236H300Q376 683 417 677T500 648Q595 600 609 517Q610 512 610 501Q610 468 594 439T556 392T511 361T472 343L456 338Q459 335 467 332Q497 316 516 298T545 254T559 211T568 155T578 94Q588 46 602 31T640 16H645Q660 16 674 32T692 87Q692 98 696 101T712 105T728 103T732 90Q732 59 716 27T672 -16Q656 -22 630 -22Q481 -16 458 90Q456 101 456 163T449 246Q430 304 373 320L363 322L297 323H231V192L232 61Q238 51 249 49T301 46H334V0H323Q302 3 181 3Q59 3 38 0H27V46H60Q102 47 111 49T130 61V622ZM491 499V509Q491 527 490 539T481 570T462 601T424 623T362 636Q360 636 340 636T304 637H283Q238 637 234 628Q231 624 231 492V360H289Q390 360 434 378T489 456Q491 467 491 499Z","M28 218Q28 273 48 318T98 391T163 433T229 448Q282 448 320 430T378 380T406 316T415 245Q415 238 408 231H126V216Q126 68 226 36Q246 30 270 30Q312 30 342 62Q359 79 369 104L379 128Q382 131 395 131H398Q415 131 415 121Q415 117 412 108Q393 53 349 21T250 -11Q155 -11 92 58T28 218ZM333 275Q322 403 238 411H236Q228 411 220 410T195 402T166 381T143 340T127 274V267H333V275Z","M128 622Q121 629 117 631T101 634T58 637H25V683H36Q48 680 182 680Q324 680 348 683H360V637H333Q273 637 258 635T233 622L232 342V129Q232 57 237 52Q243 47 313 47Q384 47 410 53Q470 70 498 110T536 221Q536 226 537 238T540 261T542 272T562 273H582V268Q580 265 568 137T554 5V0H25V46H58Q100 47 109 49T128 61V622Z","M128 622Q121 629 117 631T101 634T58 637H25V683H36Q57 680 180 680Q315 680 324 683H335V637H302Q262 636 251 634T233 622L232 418V291Q232 189 240 145T280 67Q325 24 389 24Q454 24 506 64T571 183Q575 206 575 410V598Q569 608 565 613T541 627T489 637H472V683H481Q496 680 598 680T715 683H724V637H707Q634 633 622 598L621 399Q620 194 617 180Q617 179 615 171Q595 83 531 31T389 -22Q304 -22 226 33T130 192Q129 201 128 412V622Z","M152 251Q152 646 388 850H416Q422 844 422 841Q422 837 403 816T357 753T302 649T255 482T236 250Q236 124 255 19T301 -147T356 -251T403 -315T422 -340Q422 -343 416 -349H388Q359 -325 332 -296T271 -213T212 -97T170 56T152 251Z","M208 74Q208 50 254 46Q272 46 272 35Q272 34 270 22Q267 8 264 4T251 0Q249 0 239 0T205 1T141 2Q70 2 50 0H42Q35 7 35 11Q37 38 48 46H62Q132 49 164 96Q170 102 345 401T523 704Q530 716 547 716H555H572Q578 707 578 706L606 383Q634 60 636 57Q641 46 701 46Q726 46 726 36Q726 34 723 22Q720 7 718 4T704 0Q701 0 690 0T651 1T578 2Q484 2 455 0H443Q437 6 437 9T439 27Q443 40 445 43L449 46H469Q523 49 533 63L521 213H283L249 155Q208 86 208 74ZM516 260Q516 271 504 416T490 562L463 519Q447 492 400 412L310 260L413 259Q516 259 516 260Z","M112 560L249 694L257 686Q387 562 387 560L361 531Q359 532 303 581L250 627L195 580Q182 569 169 557T148 538L140 532Q138 530 125 546L112 560Z","M436 683Q450 683 486 682T553 680Q604 680 638 681T677 682Q695 682 695 674Q695 670 692 659Q687 641 683 639T661 637Q636 636 621 632T600 624T597 615Q597 603 613 377T629 138L631 141Q633 144 637 151T649 170T666 200T690 241T720 295T759 362Q863 546 877 572T892 604Q892 619 873 628T831 637Q817 637 817 647Q817 650 819 660Q823 676 825 679T839 682Q842 682 856 682T895 682T949 681Q1015 681 1034 683Q1048 683 1048 672Q1048 666 1045 655T1038 640T1028 637Q1006 637 988 631T958 617T939 600T927 584L923 578L754 282Q586 -14 585 -15Q579 -22 561 -22Q546 -22 542 -17Q539 -14 523 229T506 480L494 462Q472 425 366 239Q222 -13 220 -15T215 -19Q210 -22 197 -22Q178 -22 176 -15Q176 -12 154 304T131 622Q129 631 121 633T82 637H58Q51 644 51 648Q52 671 64 683H76Q118 680 176 680Q301 680 313 683H323Q329 677 329 674T327 656Q322 641 318 637H297Q236 634 232 620Q262 160 266 136L501 550L499 587Q496 629 489 632Q483 636 447 637Q428 637 422 639T416 648Q416 650 418 660Q419 664 420 669T421 676T424 680T428 682T436 683Z","M305 251Q305 -145 69 -349H56Q43 -349 39 -347T35 -338Q37 -333 60 -307T108 -239T160 -136T204 27T221 250T204 473T160 636T108 740T60 807T35 839Q35 850 50 850H56H69Q197 743 256 566Q305 425 305 251Z","M58 8Q58 23 64 35Q64 36 329 334T596 635L586 637Q575 637 512 637H500H476Q442 637 420 635T365 624T311 598T266 548T228 469Q227 466 226 463T224 458T223 453T222 450L221 448Q218 443 202 443Q185 443 182 453L214 561Q228 606 241 651Q249 679 253 681Q256 683 487 683H718Q723 678 723 675Q723 673 717 649Q189 54 188 52L185 49H274Q369 50 377 51Q452 60 500 100T579 247Q587 272 590 277T603 282H607Q628 282 628 271Q547 5 541 2Q538 0 300 0H124Q58 0 58 8Z","M78 250Q78 274 95 292T138 310Q162 310 180 294T199 251Q199 226 182 208T139 190T96 207T78 250ZM525 250Q525 274 542 292T585 310Q609 310 627 294T646 251Q646 226 629 208T586 190T543 207T525 250ZM972 250Q972 274 989 292T1032 310Q1056 310 1074 294T1093 251Q1093 226 1076 208T1033 190T990 207T972 250Z","M42 0H40Q26 0 26 11Q26 15 29 27Q33 41 36 43T55 46Q141 49 190 98Q200 108 306 224T411 342Q302 620 297 625Q288 636 234 637H206Q200 643 200 645T202 664Q206 677 212 683H226Q260 681 347 681Q380 681 408 681T453 682T473 682Q490 682 490 671Q490 670 488 658Q484 643 481 640T465 637Q434 634 411 620L488 426L541 485Q646 598 646 610Q646 628 622 635Q617 635 609 637Q594 637 594 648Q594 650 596 664Q600 677 606 683H618Q619 683 643 683T697 681T738 680Q828 680 837 683H845Q852 676 852 672Q850 647 840 637H824Q790 636 763 628T722 611T698 593L687 584Q687 585 592 480L505 384Q505 383 536 304T601 142T638 56Q648 47 699 46Q734 46 734 37Q734 35 732 23Q728 7 725 4T711 1Q708 1 678 1T589 2Q528 2 496 2T461 1Q444 1 444 10Q444 11 446 25Q448 35 450 39T455 44T464 46T480 47T506 54Q523 62 523 64Q522 64 476 181L429 299Q241 95 236 84Q232 76 232 72Q232 53 261 47Q262 47 267 47T273 46Q276 46 277 46T280 45T283 42T284 35Q284 26 282 19Q279 6 276 4T261 1Q258 1 243 1T201 2T142 2Q64 2 42 0Z","M347 338Q337 338 294 349T231 360Q211 360 197 356T174 346T162 335T155 324L153 320Q150 317 138 317Q117 317 117 325Q117 330 120 339Q133 378 163 406T229 440Q241 442 246 442Q271 442 291 425T329 392T367 375Q389 375 411 408T434 441Q435 442 449 442H462Q468 436 468 434Q468 430 463 420T449 399T432 377T418 358L411 349Q368 298 275 214T160 106L148 94L163 93Q185 93 227 82T290 71Q328 71 360 90T402 140Q406 149 409 151T424 153Q443 153 443 143Q443 138 442 134Q425 72 376 31T278 -11Q252 -11 232 6T193 40T155 57Q111 57 76 -3Q70 -11 59 -11H54H41Q35 -5 35 -2Q35 13 93 84Q132 129 225 214T340 322Q352 338 347 338Z","M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z","M52 289Q59 331 106 386T222 442Q257 442 286 424T329 379Q371 442 430 442Q467 442 494 420T522 361Q522 332 508 314T481 292T458 288Q439 288 427 299T415 328Q415 374 465 391Q454 404 425 404Q412 404 406 402Q368 386 350 336Q290 115 290 78Q290 50 306 38T341 26Q378 26 414 59T463 140Q466 150 469 151T485 153H489Q504 153 504 145Q504 144 502 134Q486 77 440 33T333 -11Q263 -11 227 52Q186 -10 133 -10H127Q78 -10 57 16T35 71Q35 103 54 123T99 143Q142 143 142 101Q142 81 130 66T107 46T94 41L91 40Q91 39 97 36T113 29T132 26Q168 26 194 71Q203 87 217 139T245 247T261 313Q266 340 266 352Q266 380 251 392T217 404Q177 404 142 372T93 290Q91 281 88 280T72 278H58Q52 284 52 289Z","M69 544V590H430V544H69Z"],"math":{"g":{"w":13.45,"h":1.084,"d":0.349,"p":[[0,1,1,0,0,1,0,0,888],[1,0.707,0.707,974,413,1,0,0,333],[2,0.707,0.707,1249,413,1,0,0,503],[3,0.707,0.707,1617,413,1,0,0,722],[4,0.707,0.707,2167,413,1,0,0,427],[5,0.707,0.707,2521,413,1,0,0,294],[6,1,1,3291,0,2,0,0,722],[7,1,1,4514,0,3,0,0,732],[8,1,1,5250,0,3,0,0,415],[9,1,1,5694,0,3,0,0,582],[10,1,1,6319,0,3,0,0,724],[11,1,1,7069,0,3,0,0,422],[12,1,1,7694,0,4,0,0,726],[13,1,1,7958,290,4,0,0,387],[0,1,1,8611,0,5,0,0,888],[1,0.707,0.707,9585,413,5,0,0,333],[2,0.707,0.707,9860,413,5,0,0,503],[5,0.707,0.707,10228,413,5,0,0,294],[14,1,1,10720,0,6,0,0,1048],[1,0.707,0.707,11856,413,6,0,0,333],[2,0.707,0.707,12131,413,6,0,0,503],[5,0.707,0.707,12500,413,6,0,0,294],[15,1,1,12992,0,3,0,0,305]],"b":{"1":[31,0,2729,943],"2":[3347,133,4013,367],"3":[4541,-349,13297,850],"4":[7729,0,8420,984],"5":[8642,0,10436,943],"6":[10771,-22,12707,943],"all":[31,-349,13297,984]}},"s":{"w":8.991,"h":1.084,"d":0.082,"p":[[16,1,1,0,0,1,0,0,723],[6,1,1,1279,0,2,0,0,722],[12,1,1,2613,0,4,0,0,726],[13,1,1,2877,290,4,0,0,387],[12,1,1,3530,0,4,0,0,726],[13,1,1,3794,290,4,0,0,387],[17,1,1,4446,0,4,0,0,1093],[12,1,1,5785,0,4,0,0,726],[13,1,1,6049,290,4,0,0,387],[18,1,1,6813,0,5,0,0,852],[14,1,1,7943,0,6,0,0,1048]],"b":{"1":[58,0,723,683],"2":[1335,133,2001,367],"4":[2648,0,6511,984],"5":[6839,0,7665,683],"6":[7994,-22,8991,683],"all":[58,-22,8991,984]}},"f":{"w":5.104,"h":0.693,"d":0.158,"p":[[19,1,1,0,0,1,0,0,468],[20,0.707,0.707,498,-150,1,0,0,467],[6,1,1,1447,0,2,0,0,722],[14,1,1,2781,0,6,0,0,1048],[21,1,1,4107,0,5,0,0,522],[22,1,1,4170,3,5,0,0,430],[20,0.707,0.707,4712,-150,5,0,0,467]],"b":{"1":[35,-158,828,442],"2":[1503,133,2169,367],"5":[4142,-158,5042,593],"6":[2832,-22,3829,683],"all":[35,-158,5042,683]}},"$0":{"w":0.75,"h":1.084,"d":0,"p":[[12,1,1,0,0,0,0,0,726],[13,1,1,264,290,0,0,0,387]],"b":{"0":[35,0,726,984],"all":[35,0,726,984]}},"$1":{"w":1.942,"h":0.943,"d":0,"p":[[0,1,1,0,0,0,0,0,888],[1,0.707,0.707,974,413,0,0,0,333],[2,0.707,0.707,1249,413,0,0,0,503],[5,0.707,0.707,1617,413,0,0,0,294]],"b":{"0":[31,0,1825,943],"all":[31,0,1825,943]}},"$2":{"w":1.048,"h":0.683,"d":0.022,"p":[[14,1,1,0,0,0,0,0,1048]],"b":{"0":[51,-22,1048,683],"all":[51,-22,1048,683]}},"$3":{"w":0.998,"h":0.693,"d":0.158,"p":[[21,1,1,0,0,0,0,0,522],[22,1,1,64,3,0,0,0,430],[20,0.707,0.707,605,-150,0,0,0,467]],"b":{"0":[35,-158,935,593],"all":[35,-158,935,593]}}},"symbols":[{"m":"$0","say":"A hat","mean":"one round of averaging: each node takes the average of itself and its neighbors","col":"#2456F5"},{"m":"$1","say":"H k","mean":"the embeddings of all nodes after k layers. H zero is X, the features","col":"#E0480E"},{"m":"$2","say":"W","mean":"the weights, the only thing that is learned","col":"#7A45E6"},{"m":"$3","say":"x bar v","mean":"the features of node v, after all the averaging is done","col":"#E0480E"}],"words":[{"word":"matrix form","mean":"one layer written with tables, for all nodes at once"},{"word":"normalized adjacency Â","mean":"the table that averages each node with its neighbors"},{"word":"simplified GCN (SGC)","mean":"a GCN without the bends between the layers"},{"word":"pre-processing","mean":"work that is done once, before the training starts"},{"word":"expressive power","mean":"how many different things a network can learn"},{"word":"homophily","mean":"connected nodes are often alike"}]};
LESSON(
  (() => {
    return {
      id: "17.4",
      tex: {
        g: "\\t1{H^{(k+1)}}\\,\\t2{=}\\,\\t3{\\text{ReLU}\\big(}\\,\\t4{\\hat A}\\,\\t5{H^{(k)}}\\,\\t6{W^{(k)}}\\,\\t3{\\big)}",
        s: "\\t1{Z}\\;\\t2{=}\\;\\t4{\\hat A\\,\\hat A\\cdots\\hat A}\\;\\t5{X}\\;\\t6{W}",
        f: "\\t1{z_v}\\;\\t2{=}\\;\\t6{W}\\;\\t5{\\bar x_v}",
      },
      symbols: [
        {
          tex: "\\hat A",
          col: "#2456F5",
          say: "A hat",
          mean: "one round of averaging: each node takes the average of itself and its neighbors",
        },
        {
          tex: "H^{(k)}",
          col: "#E0480E",
          say: "H k",
          mean: "the embeddings of all nodes after k layers. H zero is X, the features",
        },
        { tex: "W", col: "#7A45E6", say: "W", mean: "the weights, the only thing that is learned" },
        {
          tex: "\\bar x_v",
          col: "#E0480E",
          say: "x bar v",
          mean: "the features of node v, after all the averaging is done",
        },
      ],
      scenes: [
        {
          name: "Cook ahead",
          bg: "yellow",
          open: { n: "17.4", t: "Do the work|*ahead of time*", sub: "Simplified GCN", size: 120 },
          dot: [890, 745, 0.68],
          say: [
            "A good cook cuts all the vegetables in the morning. When the guests come, everything goes fast. [a]Can a graph neural network do that too? Yes, if we take out one small part.",
          ],
          draw(S) {
            const { P } = S,
              m = ["Morning", "Evening"];
            [0, 1].forEach((i) => {
              const x = 1130 + i * 280,
                q = S.back(S.q(i ? "a" : 1, 0.5, i ? 0.4 : 0.6));
              S.at(
                x,
                440,
                () => {
                  S.rr(-125, -170, 250, 340, 26);
                  S.fill(i ? P.orange : P.cream, P.ink, 6);
                  S.txt(m[i], 0, 115, { size: 42, f: S.F.h, col: i ? P.white : P.ink });
                  i ? S.mach("W", 0, -30, 150, 120, { size: 56, gear: 0 }) : S.ico("clock", 0, -30, 68);
                },
                { k: q },
              );
            });
            S.arrow(
              { x: 1130, y: 440, w: 250, h: 340, rad: 26 },
              { x: 1410, y: 440, w: 250, h: 340, rad: 26 },
              S.q("a", 0.4, 0.9),
            );
          },
        },
        {
          name: "One GCN layer",
          bg: "blue",
          t: "One layer, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "matrix form", "one layer written with tables, for all nodes at once"],
            ["b", "normalized adjacency Â", "the table that averages each node with its neighbors"],
          ],
          say: [
            "Here is one layer of a GCN, [w1]for all nodes at once. We know it from lesson six, in matrix form.",
            "[a]H k holds the embeddings that we have now. [b]A hat averages: each node takes the average of itself and its neighbors. [c]W are the learned weights. [d]And ReLU sets negative numbers to zero.",
            "This last part is the special one. What if we just leave it out?",
          ],
          draw(S) {
            const { P } = S;
            S.read("g", {
              x: 780,
              y: 380,
              z: 135,
              b: 1450,
              ly: 590,
              cols: { 1: P.mo, 3: P.mp, 4: P.mb, 5: P.mo, 6: P.ml },
              st: [
                ["a", [5], "what we have now", P.orange],
                ["b", [4], "average over neighbors", P.blue],
                ["c", [6], "learned weights", P.ml],
                ["d", [3], "no negative numbers", P.mp],
              ],
            });
          },
        },
        {
          name: "Leave out ReLU",
          bg: "lilac",
          t: "*Without* ReLU",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "simplified GCN (SGC)", "a GCN without the bends between the layers"],
            ["w2", "pre-processing", "work that is done once, before the training starts"],
          ],
          say: [
            "[w1]Without ReLU, the layers simply stack up. [a]All the averaging comes together on one side: average, and average again, once for each layer. [b]All the weights come together on the other side, and many weight matrices multiplied are just one weight matrix.",
            "[c]Now look at this part. There is nothing to learn in it! [w2]So we can compute it once, before the training starts, and save it. We call the result X bar.",
          ],
          draw(S) {
            const { P } = S;
            S.read("s", {
              x: 780,
              y: 380,
              z: 165,
              b: 1450,
              ly: 590,
              cols: { 1: P.mg, 4: P.mb, 5: P.mo, 6: P.ml },
              st: [
                ["a", [4], "average, again and again", P.blue],
                ["b", [6], "all weights in one", P.ml],
                ["c", [4, 5], "do this once, ahead", P.orange],
              ],
            });
          },
        },
        {
          name: "Averaging, step by step",
          bg: "paper",
          t: [
            [1, "Work ahead: *averaging*"],
            ["a", "After *round 1*"],
            ["b", "After *round 2*"],
          ],
          dot: [1410, 700, 0.75],
          say: [
            "Let us do it by hand. Three nodes in a row have the values six, zero, and zero.",
            "[a]Round one: everyone takes the average of itself and its neighbors. The first node: six and zero, average three. The middle: six, zero, and zero, average two. The last: zero.",
            "[b]Round two: three and two give two point five. Three, two, and zero give one point six seven. Two and zero give one. The value spreads out, and no learning was needed.",
          ],
          draw(S) {
            const { P } = S,
              V = [
                ["6", "3", "2.5"],
                ["0", "2", "1.67"],
                ["0", "0", "1"],
              ],
              num = [
                [6, 3, 2.5],
                [0, 2, 1.67],
                [0, 0, 1],
              ],
              T = [
                [3.2, 5],
                [5.8, 8.6],
                [9.4, 10.4],
              ],
              T2 = [2.6, 6.4, 9.4],
              X = [300, 680, 1060],
              y = 430;
            const v = (i) => {
              const a = S.on("b", T2[i]) ? 2 : S.on("a", T[i][0] * 1.05) ? 1 : 0;
              return a;
            };
            [
              [0, 1],
              [1, 2],
            ].forEach(([a, b]) => S.link(S.sC(X[a], y, 92, 7), S.sC(X[b], y, 92, 7), { w: 10, q: S.q(1, 0.5, 0.8) }));
            X.forEach((x, i) => {
              const q =
                S.lerp(S.lerp(num[i][0], num[i][1], S.q("a", 0.5, T[i][0] * 1.05)), num[i][2], S.q("b", 0.5, T2[i])) /
                6;
              S.circ(x, y, 92 * S.back(S.q(1, 0.5, 0.4 + i * 0.1)), S.mix("#FFF6E0", P.orange, q), P.ink, 7);
              S.flip(
                [
                  [1, V[i][0]],
                  [["a", T[i][0] * 1.05], V[i][1]],
                  [["b", T2[i]], V[i][2]],
                ],
                (t) => S.txt(t, x, y + 3, { size: 66 * S.q(1, 0.4, 0.6 + i * 0.1) + 0.1, f: S.F.h }),
              );
            });
            [
              ["a", 0, "(6 + 0) / 2"],
              ["a", 1, "(6 + 0 + 0) / 3"],
              ["a", 2, "(0 + 0) / 2"],
              ["b", 0, "(3 + 2) / 2"],
              ["b", 1, "(3 + 2 + 0) / 3"],
              ["b", 2, "(2 + 0) / 2"],
            ].forEach(([c, i, t]) => {
              const s = c === "a" ? T[i][0] * 1.05 : T2[i];
              S.lab(t, X[i], c === "a" ? 590 : 660, {
                size: 40,
                col: c === "a" ? P.mb : P.mp,
                q: S.q(c, 0.4, s - 0.6),
              });
            });
          },
        },
        {
          name: "Then it is easy",
          bg: "pink",
          t: "Then the training is *easy*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "After that, the training is very easy. [a]X bar v is a normal list of numbers for the node v, and its neighbors are already inside. [b]Multiply it by the weights, and you have the embedding.",
            "[c]No neighbors to load, no trees. Every node stands on its own. So we can take small random batches again, like in normal deep learning. That is extremely fast.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("f", {
              x: 780,
              y: S.lerp(390, 340, u),
              z: S.lerp(190, 150, u),
              b: 1450,
              ly: S.lerp(590, 490, u),
              cols: { 1: P.mg, 5: P.mo, 6: P.ml },
              st: [
                ["a", [5], "neighbors already inside", P.orange],
                ["b", [6], "learned weights", P.ml],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              for (let i = 0; i < 9; i++)
                S.circ(
                  260 + i * 82,
                  610,
                  28 * S.back(S.q("c", 0.4, 1 + i * 0.12)),
                  [1, 4, 5].includes(i) ? S.mix(P.sky, P.orange, S.q("c", 0.4, 6)) : P.sky,
                  P.ink,
                  5,
                );
              S.pill("any random batch works", 590, 715, { size: 42, fill: P.ink, q: S.q("c", 0.5, 6) });
            }
          },
        },
        {
          name: "What do we lose?",
          bg: "yellow",
          t: "What do we *lose?*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "expressive power", "how many different things a network can learn"],
            ["w2", "homophily", "connected nodes are often alike"],
          ],
          say: [
            "Is it too good to be true? Something is lost. [a]Without ReLU, [w1]the network can express less. Some patterns, it just cannot learn. [b]But surprisingly, it works very well on many tasks, almost as well as the full GCN.",
            "[c]Why? [w2]Because of homophily: friends are often alike. The averaging makes connected nodes similar, so they get the same label. And in many graphs, that is exactly right.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "learns less",
                  "no ReLU",
                  P.white,
                  () => {
                    S.poly(
                      [
                        [-130, 70],
                        [130, 70],
                      ],
                      { w: 6 },
                    );
                    S.poly(
                      [
                        [-130, 55],
                        [130, -70],
                      ],
                      { w: 12, col: P.orange },
                    );
                  },
                ],
                ["b", "works well", "on many tasks", P.white, () => S.ico("thumb", 0, 0, 82)],
                [
                  "c",
                  "friends are alike",
                  "so averaging helps",
                  P.white,
                  () => {
                    S.link(S.sFace(-85, 10, 66), S.sFace(85, 10, 66), { w: 9 });
                    S.face("dia", -85, 10, 66, { mood: "joy" });
                    S.face("ben", 85, 10, 66, { mood: "joy" });
                    S.ico("heart", 0, -75, 28);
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
            "Leave out ReLU, and all the averaging can be done ahead",
            "Then each node stands on its own, and training is very fast",
            "It learns less, but works well where neighbors are alike",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Leave out ReLU, and all the averaging can be done ahead. [b]Then each node stands on its own, and the training is very fast. [c]It can learn less, but it works well where neighbors are alike.",
          ],
        },
      ],
    };
  })(),
);
