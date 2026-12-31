(window.BUILD=window.BUILD||{})["5.3"]={"say":["Imagine nodes that can talk, but only to their direct neighbors. They pass short messages, listen, and pass on what they learned. After a while, they all agree.","This is belief propagation.","Here is a warm up. People stand in a line, in the dark. Each one can only whisper to the next one. How many are they?","The first says: one. The second adds one, and says: two. Three. Four. And the last one knows: we are five. Nobody ever saw the whole line.","It works on a tree too. The leaves start. Each node waits for everyone below it, adds them up, adds one for itself, and passes it on. The top node learns the total: seven.","For labels, a message is not a count. It is an opinion. Node i tells node j: I think you are this likely to be honest, and this likely to be a cheat.","To write that message, node i needs three things. One: what it believes about itself, called phi. Two: how labels go together, called psi. Honest people mostly deal with honest people. Three: what its other neighbors have told it.","Now the formula. It looks long, but you know every piece. On the left is the message: how strongly *i* believes that *j* has label *c*. We go through every label that *i* itself could have. Psi: do these two labels go together? Phi: how likely is that label for *i*? And the big Pi means: multiply what all the other neighbors have said. We leave out *j*, because *j* knows its own opinion.","How does it start? All the messages begin at one, which means: no opinion yet. Then every node sends, again and again, until the messages settle.","Let us try it. Node *i* believes: I am honest with seventy percent, a cheat with thirty. Equal labels go together with zero point eight. Different ones with zero point two. And *i* has no other neighbors.","How strongly does *i* say that *j* is honest? Zero point eight times zero point seven, plus zero point two times zero point three. That is zero point six two.","And a cheat? Zero point two times zero point seven, plus zero point eight times zero point three. That is zero point three eight.","When the messages have settled, each node decides. Its belief is its own starting belief, multiplied by all the messages that came in.","Say *j* starts undecided, half and half. Two neighbors say honest: zero point six two, and zero point seven four. Multiply, and make the two results add up to one. Now *j* is honest with eighty two percent. Two weak hints made one strong belief.","There is one catch. In a line or a tree, every message is fresh news. But with a loop, your own opinion can travel around, and come back to you. You hear it, and think: somebody agrees with me! On each trip around the loop, the same hint counts again. Two to one. Then four to one. Then eight to one. And you become too sure.","We can still run it. That is called loopy belief propagation. It may never settle. But real loops are often long, or have a weak link, so in practice it often works well.","So, should you use it? It is easy to program, and all the nodes can work at the same time. It is also flexible. Psi can say that equal labels go together, or that opposite labels do.","But somebody has to choose psi. Usually, it is learned from data. And that can be tricky when the messages do not settle.","Three things to remember. Each node tells its neighbors what it believes about them. A final belief is your own starting point, multiplied by every message you get. Loops can create an echo, but in practice it often works anyway."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.4063],["b",0,0.8125],["w1",1,0]],"g1":1},{"g0":2,"cues":[["a",3,0],["b",3,0.413],["t",4,0],["u",4,0.2456]],"g1":4},{"g0":5,"cues":[["w1",5,0],["a",5,0.5168],["b",6,0.2174],["c",6,0.4261],["d",6,0.8043]],"g1":6},{"g0":7,"cues":[["a",7,0.1543],["b",7,0.3457],["c",7,0.484],["d",7,0.5851],["e",7,0.6835]],"g1":8},{"g0":9,"cues":[["a",9,0.075],["b",9,0.435],["c",10,0],["d",11,0]],"g1":11},{"g0":12,"cues":[["a",12,0.3806],["b",12,0.6716],["c",13,0],["d",13,0.6722]],"g1":13},{"g0":14,"cues":[["a",14,0.2677],["g",14,0.5969],["b",15,0],["w1",15,0.1235]],"g1":15},{"g0":16,"cues":[["a",16,0.1264],["b",16,0.5],["c",17,0]],"g1":17},{"g0":18,"cues":[["a",18,0.1135],["b",18,0.3712],["c",18,0.7205]],"g1":18}],"glyphs":["M21 287Q22 293 24 303T36 341T56 388T88 425T132 442T175 435T205 417T221 395T229 376L231 369Q231 367 232 367L243 378Q303 442 384 442Q401 442 415 440T441 433T460 423T475 411T485 398T493 385T497 373T500 364T502 357L510 367Q573 442 659 442Q713 442 746 415T780 336Q780 285 742 178T704 50Q705 36 709 31T724 26Q752 26 776 56T815 138Q818 149 821 151T837 153Q857 153 857 145Q857 144 853 130Q845 101 831 73T785 17T716 -10Q669 -10 648 17T627 73Q627 92 663 193T700 345Q700 404 656 404H651Q565 404 506 303L499 291L466 157Q433 26 428 16Q415 -11 385 -11Q372 -11 364 -4T353 8T350 18Q350 29 384 161L420 307Q423 322 423 345Q423 404 379 404H374Q288 404 229 303L222 291L189 157Q156 26 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 112 181Q151 335 151 342Q154 357 154 369Q154 405 129 405Q107 405 92 377T69 316T57 280Q55 278 41 278H27Q21 284 21 287Z","M184 600Q184 624 203 642T247 661Q265 661 277 649T290 619Q290 596 270 577T226 557Q211 557 198 567T184 600ZM21 287Q21 295 30 318T54 369T98 420T158 442Q197 442 223 419T250 357Q250 340 236 301T196 196T154 83Q149 61 149 51Q149 26 166 26Q175 26 185 29T208 43T235 78T260 137Q263 149 265 151T282 153Q302 153 302 143Q302 135 293 112T268 61T223 11T161 -11Q129 -11 102 10T74 74Q74 91 79 106T122 220Q160 321 166 341T173 380Q173 404 156 404H154Q124 404 99 371T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Z","M56 237T56 250T70 270H835Q719 357 692 493Q692 494 692 496T691 499Q691 511 708 511H711Q720 511 723 510T729 506T732 497T735 481T743 456Q765 389 816 336T935 261Q944 258 944 250Q944 244 939 241T915 231T877 212Q836 186 806 152T761 85T740 35T732 4Q730 -6 727 -8T711 -11Q691 -11 691 0Q691 7 696 25Q728 151 835 230H70Q56 237 56 250Z","M297 596Q297 627 318 644T361 661Q378 661 389 651T403 623Q403 595 384 576T340 557Q322 557 310 567T297 596ZM288 376Q288 405 262 405Q240 405 220 393T185 362T161 325T144 293L137 279Q135 278 121 278H107Q101 284 101 286T105 299Q126 348 164 391T252 441Q253 441 260 441T272 442Q296 441 316 432Q341 418 354 401T367 348V332L318 133Q267 -67 264 -75Q246 -125 194 -164T75 -204Q25 -204 7 -183T-12 -137Q-12 -110 7 -91T53 -71Q70 -71 82 -81T95 -112Q95 -148 63 -167Q69 -168 77 -168Q111 -168 139 -140T182 -74L193 -32Q204 11 219 72T251 197T278 308T289 365Q289 372 288 376Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M34 159Q34 268 120 355T306 442Q362 442 394 418T427 355Q427 326 408 306T360 285Q341 285 330 295T319 325T330 359T352 380T366 386H367Q367 388 361 392T340 400T306 404Q276 404 249 390Q228 381 206 359Q162 315 142 235T121 119Q121 73 147 50Q169 26 205 26H209Q321 26 394 111Q403 121 406 121Q410 121 419 112T429 98T420 83T391 55T346 25T282 0T202 -11Q127 -11 81 37T34 159Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M60 948Q63 950 665 950H1267L1325 815Q1384 677 1388 669H1348L1341 683Q1320 724 1285 761Q1235 809 1174 838T1033 881T882 898T699 902H574H543H251L259 891Q722 258 724 252Q725 250 724 246Q721 243 460 -56L196 -356Q196 -357 407 -357Q459 -357 548 -357T676 -358Q812 -358 896 -353T1063 -332T1204 -283T1307 -196Q1328 -170 1348 -124H1388Q1388 -125 1381 -145T1356 -210T1325 -294L1267 -449L666 -450Q64 -450 61 -448Q55 -446 55 -439Q55 -437 57 -433L590 177Q590 178 557 222T452 366T322 544L56 909L55 924Q55 945 60 948Z","M79 43Q73 43 52 49T30 61Q30 68 85 293T146 528Q161 560 198 560Q218 560 240 545T262 501Q262 496 260 486Q259 479 173 263T84 45T79 43Z","M161 441Q202 441 226 417T250 358Q250 338 218 252T187 127Q190 85 214 61Q235 43 257 37Q275 29 288 29H289L371 360Q455 691 456 692Q459 694 472 694Q492 694 492 687Q492 678 411 356Q329 28 329 27T335 26Q421 26 498 114T576 278Q576 302 568 319T550 343T532 361T524 384Q524 405 541 424T583 443Q602 443 618 425T634 366Q634 337 623 288T605 220Q573 125 492 57T329 -11H319L296 -104Q272 -198 272 -199Q270 -205 252 -205H239Q233 -199 233 -197Q233 -192 256 -102T279 -9Q272 -8 265 -8Q106 14 106 139Q106 174 139 264T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Q21 299 34 333T82 404T161 441Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z","M409 688Q413 694 421 694H429H442Q448 688 448 686Q448 679 418 563Q411 535 404 504T392 458L388 442Q388 441 397 441T429 435T477 418Q521 397 550 357T579 260T548 151T471 65T374 11T279 -10H275L251 -105Q245 -128 238 -160Q230 -192 227 -198T215 -205H209Q189 -205 189 -198Q189 -193 211 -103L234 -11Q234 -10 226 -10Q221 -10 206 -8T161 6T107 36T62 89T43 171Q43 231 76 284T157 370T254 422T342 441Q347 441 348 445L378 567Q409 686 409 688ZM122 150Q122 116 134 91T167 53T203 35T237 27H244L337 404Q333 404 326 403T297 395T255 379T211 350T170 304Q152 276 137 237Q122 191 122 150ZM500 282Q500 320 484 347T444 385T405 400T381 404H378L332 217L284 29Q284 27 285 27Q293 27 317 33T357 47Q400 66 431 100T475 170T494 234T500 282Z","M220 812Q220 813 218 819T214 829T208 840T199 853T185 866T166 878T140 887T107 893T66 896H56V950H1221V896H1211Q1080 896 1058 812V-311Q1076 -396 1211 -396H1221V-450H725V-396H735Q864 -396 888 -314Q889 -312 889 -311V896H388V292L389 -311Q405 -396 542 -396H552V-450H56V-396H66Q195 -396 219 -314Q220 -312 220 -311V812Z","M121 647Q121 657 125 670T137 683Q138 683 209 688T282 694Q294 694 294 686Q294 679 244 477Q194 279 194 272Q213 282 223 291Q247 309 292 354T362 415Q402 442 438 442Q468 442 485 423T503 369Q503 344 496 327T477 302T456 291T438 288Q418 288 406 299T394 328Q394 353 410 369T442 390L458 393Q446 405 434 405H430Q398 402 367 380T294 316T228 255Q230 254 243 252T267 246T293 238T320 224T342 206T359 180T365 147Q365 130 360 106T354 66Q354 26 381 26Q429 26 459 145Q461 153 479 153H483Q499 153 499 144Q499 139 496 130Q455 -11 378 -11Q333 -11 305 15T277 90Q277 108 280 121T283 145Q283 167 269 183T234 206T200 217T182 220H180Q168 178 159 139T145 81T136 44T129 20T122 7T111 -2Q98 -11 83 -11Q66 -11 57 -1T48 16Q48 26 85 176T158 471L195 616Q196 629 188 632T149 637H144Q134 637 131 637T124 640T121 647Z","M166 -215T159 -215T147 -212T141 -204T139 -197Q139 -190 144 -183L306 133H70Q56 140 56 153Q56 168 72 173H327L406 327H72Q56 332 56 347Q56 360 70 367H426Q597 702 602 707Q605 716 618 716Q625 716 630 712T636 703T638 696Q638 692 471 367H707Q722 359 722 347Q722 336 708 328L451 327L371 173H708Q722 163 722 153Q722 140 707 133H351Q175 -210 170 -212Q166 -215 159 -215Z","M73 647Q73 657 77 670T89 683Q90 683 161 688T234 694Q246 694 246 685T212 542Q204 508 195 472T180 418L176 399Q176 396 182 402Q231 442 283 442Q345 442 383 396T422 280Q422 169 343 79T173 -11Q123 -11 82 27T40 150V159Q40 180 48 217T97 414Q147 611 147 623T109 637Q104 637 101 637H96Q86 637 83 637T76 640T73 647ZM336 325V331Q336 405 275 405Q258 405 240 397T207 376T181 352T163 330L157 322L136 236Q114 150 114 114Q114 66 138 42Q154 26 178 26Q211 26 245 58Q270 81 285 114T318 219Q336 291 336 325Z","M84 250Q84 372 166 450T360 539Q361 539 377 539T419 540T469 540H568Q583 532 583 520Q583 511 570 501L466 500Q355 499 329 494Q280 482 242 458T183 409T147 354T129 306T124 272V270H568Q583 262 583 250T568 230H124V228Q124 207 134 177T167 112T231 48T328 7Q355 1 466 0H570Q583 -10 583 -20Q583 -32 568 -40H471Q464 -40 446 -40T417 -41Q262 -41 172 45Q84 127 84 250Z","M234 637Q231 637 226 637Q201 637 196 638T191 649Q191 676 202 682Q204 683 299 683Q376 683 387 683T401 677Q612 181 616 168L670 381Q723 592 723 606Q723 633 659 637Q635 637 635 648Q635 650 637 660Q641 676 643 679T653 683Q656 683 684 682T767 680Q817 680 843 681T873 682Q888 682 888 672Q888 650 880 642Q878 637 858 637Q787 633 769 597L620 7Q618 0 599 0Q585 0 582 2Q579 5 453 305L326 604L261 344Q196 88 196 79Q201 46 268 46H278Q284 41 284 38T282 19Q278 6 272 0H259Q228 2 151 2Q123 2 100 2T63 2T46 1Q31 1 31 10Q31 14 34 26T39 40Q41 46 62 46Q130 49 150 85Q154 91 221 362L289 634Q287 635 234 637Z"],"math":{"m":{"w":17.334,"h":0.95,"d":1.375,"p":[[0,1,1,0,0,1,0,0,857],[1,0.707,0.707,911,-150,1,0,0,302],[2,0.707,0.707,1155,-150,1,0,0,944],[3,0.707,0.707,1862,-150,1,0,0,403],[4,1,1,2203,0,1,0,0,333],[5,1,1,2592,0,1,0,0,429],[6,1,1,3025,0,1,0,0,294],[7,1,1,3692,0,2,0,0,722],[8,1,1,4748,0,3,0,0,1388],[5,0.707,0.707,5219,-1101,3,0,0,429],[9,0.4998,0.4998,5548,-897,3,0,0,262],[10,1,1,6359,0,4,0,0,634],[4,1,1,7010,0,4,0,0,333],[5,1,1,7399,0,4,0,0,429],[9,0.707,0.707,7865,413,4,0,0,262],[11,1,1,8109,0,4,0,0,210],[5,1,1,8554,0,4,0,0,429],[6,1,1,8987,0,4,0,0,294],[12,1,1,9543,0,5,0,0,579],[1,0.707,0.707,10172,-150,5,0,0,302],[4,1,1,10466,0,5,0,0,333],[5,1,1,10855,0,5,0,0,429],[9,0.707,0.707,11321,413,5,0,0,262],[6,1,1,11565,0,5,0,0,294],[13,1,1,12121,0,6,0,0,1221],[14,0.707,0.707,12155,-1123,6,0,0,503],[15,0.707,0.707,12523,-1123,6,0,0,722],[3,0.707,0.707,13073,-1123,6,0,0,403],[0,1,1,13566,0,7,0,0,857],[14,0.707,0.707,14477,-150,7,0,0,503],[2,0.707,0.707,14845,-150,7,0,0,944],[1,0.707,0.707,15552,-150,7,0,0,302],[4,1,1,15846,0,7,0,0,333],[5,1,1,16235,0,7,0,0,429],[9,0.707,0.707,16701,413,7,0,0,262],[6,1,1,16945,0,7,0,0,294]],"b":{"1":[21,-294,3319,750],"2":[3748,133,4414,367],"3":[4803,-1109,6136,950],"4":[6380,-250,9281,809],"5":[9586,-250,11859,809],"6":[12177,-1275,13358,950],"7":[13587,-250,17239,809],"all":[21,-1275,17239,950]}},"b":{"w":11.856,"h":0.95,"d":1.344,"p":[[16,1,1,0,0,1,0,0,422],[1,0.707,0.707,462,-150,1,0,0,302],[4,1,1,756,0,1,0,0,333],[5,1,1,1145,0,1,0,0,429],[6,1,1,1578,0,1,0,0,294],[7,1,1,2523,0,2,0,0,722],[12,1,1,3857,0,3,0,0,579],[1,0.707,0.707,4486,-150,3,0,0,302],[4,1,1,4780,0,3,0,0,333],[5,1,1,5169,0,3,0,0,429],[6,1,1,5602,0,3,0,0,294],[13,1,1,6577,0,4,0,0,1221],[3,0.707,0.707,6435,-1100,4,0,0,403],[17,0.707,0.707,6726,-1100,4,0,0,583],[18,0.707,0.707,7198,-1100,4,0,0,888],[1,0.4998,0.4998,7789,-1206,4,0,0,302],[0,1,1,8442,0,5,0,0,857],[3,0.707,0.707,9353,-150,5,0,0,403],[2,0.707,0.707,9644,-150,5,0,0,944],[1,0.707,0.707,10351,-150,5,0,0,302],[4,1,1,10645,0,5,0,0,333],[5,1,1,11034,0,5,0,0,429],[6,1,1,11467,0,5,0,0,294]],"b":{"1":[40,-250,1872,750],"2":[2579,133,3245,367],"3":[3900,-250,5896,750],"4":[6427,-1244,7940,950],"5":[8463,-294,11761,750],"all":[40,-1244,11761,950]}},"$0":{"w":3.414,"h":0.75,"d":0.294,"p":[[0,1,1,0,0,0,0,0,857],[1,0.707,0.707,911,-150,0,0,0,302],[2,0.707,0.707,1155,-150,0,0,0,944],[3,0.707,0.707,1862,-150,0,0,0,403],[4,1,1,2203,0,0,0,0,333],[5,1,1,2592,0,0,0,0,429],[6,1,1,3025,0,0,0,0,294]],"b":{"0":[21,-294,3319,750],"all":[21,-294,3319,750]}},"$1":{"w":2.134,"h":0.75,"d":0.25,"p":[[12,1,1,0,0,0,0,0,579],[1,0.707,0.707,629,-150,0,0,0,302],[4,1,1,923,0,0,0,0,333],[5,1,1,1312,0,0,0,0,429],[6,1,1,1745,0,0,0,0,294]],"b":{"0":[43,-250,2039,750],"all":[43,-250,2039,750]}},"$2":{"w":3.017,"h":0.809,"d":0.25,"p":[[10,1,1,0,0,0,0,0,634],[4,1,1,651,0,0,0,0,333],[5,1,1,1040,0,0,0,0,429],[9,0.707,0.707,1506,413,0,0,0,262],[11,1,1,1751,0,0,0,0,210],[5,1,1,2195,0,0,0,0,429],[6,1,1,2628,0,0,0,0,294]],"b":{"0":[21,-250,2922,809],"all":[21,-250,2922,809]}},"$3":{"w":1.278,"h":0.95,"d":0.45,"p":[[13,1,1,0,0,0,0,0,1221]],"b":{"0":[56,-450,1221,950],"all":[56,-450,1221,950]}},"$4":{"w":1.967,"h":0.75,"d":0.25,"p":[[16,1,1,0,0,0,0,0,422],[1,0.707,0.707,462,-150,0,0,0,302],[4,1,1,756,0,0,0,0,333],[5,1,1,1145,0,0,0,0,429],[6,1,1,1578,0,0,0,0,294]],"b":{"0":[40,-250,1872,750],"all":[40,-250,1872,750]}}},"symbols":[{"m":"$0","say":"the message from i to j","mean":"how strongly i believes that j has label c","col":"#E0480E"},{"m":"$1","say":"phi","mean":"what i believed about itself before asking anybody","col":"#D42A68"},{"m":"$2","say":"psi","mean":"how well two labels go together on one edge","col":"#2456F5"},{"m":"$3","say":"product","mean":"multiply them all together","col":"#7A45E6"},{"m":"$4","say":"b","mean":"the final belief: how strongly i has label c","col":"#E0480E"}],"words":[{"word":"belief propagation","mean":"nodes pass messages about what they believe, until they agree"},{"word":"message","mean":"what node i thinks about the label of node j"},{"word":"prior belief φ","mean":"what a node believes about itself at the start"},{"word":"label potential ψ","mean":"a table that says how well two labels go together"},{"word":"belief","mean":"what a node finally thinks about its own label"},{"word":"loopy belief propagation","mean":"belief propagation on a graph with loops"}]};
LESSON(
  (() => {
    const F = ["ana", "ben", "cal", "dia", "eli"];
    return {
      id: "5.3",
      tex: {
        m: "\\t1{m_{i\\rightarrow j}(c)}\\t2{=}\\mathop{\\t3{\\sum}}\\limits_{\\t3{c'}}\\t4{\\psi(c',c)}\\,\\t5{\\phi_i(c')}\\mathop{\\t6{\\prod}}\\limits_{\\t6{k\\neq j}}\\t7{m_{k\\rightarrow i}(c')}",
        b: "\\t1{b_i(c)}\\;\\t2{=}\\;\\t3{\\phi_i(c)}\\;\\mathop{\\t4{\\prod}}\\limits_{\\t4{j\\in N_i}}\\;\\t5{m_{j\\rightarrow i}(c)}",
      },
      symbols: [
        {
          tex: "m_{i\\rightarrow j}(c)",
          col: "#E0480E",
          say: "the message from i to j",
          mean: "how strongly i believes that j has label c",
        },
        { tex: "\\phi_i(c)", col: "#D42A68", say: "phi", mean: "what i believed about itself before asking anybody" },
        { tex: "\\psi(c',c)", col: "#2456F5", say: "psi", mean: "how well two labels go together on one edge" },
        { tex: "\\prod", col: "#7A45E6", say: "product", mean: "multiply them all together" },
        { tex: "b_i(c)", col: "#E0480E", say: "b", mean: "the final belief: how strongly i has label c" },
      ],
      scenes: [
        {
          name: "Nodes that talk",
          bg: "blue",
          open: { n: "5.3", t: "Belief|*propagation*", sub: "Nodes pass messages until they agree", size: 118 },
          dot: [890, 745, 0.68],
          chips: [["w1", "belief propagation", "nodes pass messages about what they believe, until they agree"]],
          say: [
            "Imagine nodes that can talk, but only to their direct neighbors. [a]They pass short messages, listen, and pass on what they learned. [b]After a while, they all agree.",
            "[w1]This is belief propagation.",
          ],
          draw(S) {
            const { P } = S,
              N = {
                a: [1090, 280, "ana", "face"],
                b: [1390, 250, "ben", "face"],
                c: [1240, 470, "cal", "face"],
                d: [1440, 600, "dia", "face"],
                e: [1090, 620, "eli", "face"],
              },
              E = "a-b a-c b-c c-d c-e d-e",
              pk = [];
            E.split(" ").forEach((e, i) => {
              const [x, y] = e.split("-");
              for (let r = 0; r < 4; r++)
                pk.push([e, "a", 0.2 + r * 2 + i * 0.1], [y + "-" + x, "a", 1.2 + r * 2 + i * 0.1]);
            });
            S.net(N, E, {
              r: 76,
              pk,
              w: 8,
              mood: S.on("b") ? { a: "joy", b: "joy", c: "joy", d: "joy", e: "joy" } : {},
            });
          },
        },
        {
          name: "A warm-up",
          bg: "paper",
          t: [
            [1, "How long is the *line?*"],
            [3, "The same on a *tree*"],
          ],
          dot: [1410, 705, 0.8],
          say: [
            "Here is a warm up. People stand in a line, in the dark. Each one can only whisper to the next one. How many are they?",
            "[a]The first says: one. The second adds one, and says: two. [b]Three. Four. And the last one knows: we are five. Nobody ever saw the whole line.",
            "[t]It works on a tree too. The leaves start. [u]Each node waits for everyone below it, adds them up, adds one for itself, and passes it on. The top node learns the total: seven.",
          ],
          draw(S) {
            const { P } = S;
            S.show(1, "t", () => {
              const X = (i) => 270 + i * 250;
              const N = {};
              F.forEach((f, i) => (N["p" + i] = [X(i), 470, f, "face"]));
              const cu = [
                ["a", 0.4],
                ["a", 2.6],
                ["b", -0.2],
                ["b", 0.7],
              ];
              S.net(N, "p0>p1 p1>p2 p2>p3 p3>p4", {
                r: 84,
                eq: (e, i) => S.q(cu[i][0], 0.4, cu[i][1] - 0.1),
                pk: cu.map((c, i) => ["p" + i + ">p" + (i + 1), c[0], c[1], String(i + 1), undefined, 1.2]),
                ps: 44,
              });
              [1, 2, 3, 4, 5].forEach((v, i) =>
                S.pill(String(v), X(i), 620, {
                  size: 50,
                  fill: i === 4 ? P.orange : P.ink,
                  q: S.q(
                    ...[
                      ["a", 0.5, 0],
                      ["a", 0.5, 1.6],
                      ["b", 0.5, -0.3],
                      ["b", 0.5, 0.8],
                      ["b", 0.5, 2],
                    ][i],
                  ),
                }),
              );
            });
            if (S.on("t")) {
              const N = {
                  r: [700, 280, ""],
                  a: [450, 480, ""],
                  b: [950, 480, ""],
                  c: [330, 700, ""],
                  d: [570, 700, ""],
                  e: [830, 700, ""],
                  f: [1070, 700, ""],
                },
                v = { c: "1", d: "1", e: "1", f: "1", a: "3", b: "3", r: "7" },
                at = (k) => ("cdef".includes(k) ? ["t", 1] : k === "r" ? ["u", 5.6] : ["u", 1.6]);
              S.net(N, "c>a d>a e>b f>b a>r b>r", {
                at: "t",
                r: 60,
                col: (k) => S.mix(P.sky, P.yellow, S.q(at(k)[0], 0.4, at(k)[1])),
                ring: { r: [P.orange, S.q("u", 0.5, 5.6)] },
                txt: Object.fromEntries(
                  Object.keys(N).map((k) => [
                    k,
                    [
                      ["t", ""],
                      [at(k), v[k]],
                    ],
                  ]),
                ),
                pk: [
                  ["c>a", "u", 0.2, "1"],
                  ["d>a", "u", 0.2, "1"],
                  ["e>b", "u", 0.2, "1"],
                  ["f>b", "u", 0.2, "1"],
                  ["a>r", "u", 4, "3"],
                  ["b>r", "u", 4, "3"],
                ],
                ps: 40,
              });
            }
          },
        },
        {
          name: "What is in a message?",
          bg: "yellow",
          t: "What is *in* a message?",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [
            ["w1", "message", "what node i thinks about the label of node j"],
            ["b", "prior belief φ", "what a node believes about itself at the start"],
            ["c", "label potential ψ", "a table that says how well two labels go together"],
          ],
          say: [
            "[w1]For labels, a message is not a count. It is an opinion. Node i tells node j: [a]I think you are this likely to be honest, and this likely to be a cheat.",
            "To write that message, node i needs three things. [b]One: what it believes about itself, called phi. [c]Two: how labels go together, called psi. Honest people mostly deal with honest people. [d]Three: what its other neighbors have told it.",
          ],
          draw(S) {
            const { P } = S,
              N = { k1: [240, 340, ""], k2: [240, 670, ""], i: [520, 505, "i"], j: [900, 505, "j"] };
            S.net(N, "k1>i k2>i i>j", {
              r: 60,
              rr: { k1: 46, k2: 46 },
              col: { i: P.orange, j: P.yellow },
              hl: { "i>j": S.win(1, 2), "k1>i": S.win("d", null), "k2>i": S.win("d", null) },
              hc: { "k1>i": P.ml, "k2>i": P.ml },
              pk: [
                ["i>j", "a", 0.3],
                ["k1>i", "d", 0.4],
                ["k2>i", "d", 0.7],
              ],
            });
            S.bars(
              [
                ["honest", 0.62, P.sky],
                ["cheat", 0.38, P.pink],
              ],
              710,
              430,
              220,
              150,
              { max: 1, q: (i) => S.q("a", 0.6, 1 + i * 0.8) * (1 - S.q(2, 0.4)), base: 0, size: 24 },
            );
            S.list(
              [
                ["b", "φ: my own belief", P.mp, 0.2],
                ["c", "ψ: what goes together", P.blue, 0.2],
                ["d", "what others told me", P.ml, 0.3],
              ],
              1215,
              320,
              { dy: 105, size: 36 },
            );
          },
        },
        {
          name: "The message formula",
          bg: "blue",
          t: "The message, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "Now the formula. It looks long, but you know every piece. [a]On the left is the message: how strongly {*i*|i} believes that {*j*|j} has label {*c*|c}. [b]We go through every label that {*i*|i} itself could have. [c]Psi: do these two labels go together? [d]Phi: how likely is that label for {*i*|i}? [e]And the big Pi means: multiply what all the other neighbors have said. We leave out {*j*|j}, because {*j*|j} knows its own opinion.",
            "How does it start? All the messages begin at one, which means: no opinion yet. Then every node sends, again and again, until the messages settle.",
          ],
          draw(S) {
            const { P } = S;
            S.read("m", {
              x: 800,
              y: 445,
              z: 105,
              a: 125,
              b: 1480,
              ly: 640,
              cols: { 1: P.mo, 3: P.ink, 4: P.mb, 5: P.mp, 6: P.ml, 7: P.ml },
              st: [
                ["a", [1], "the message", P.orange],
                ["b", [3], "every label i could have", P.ink],
                ["c", [4], "do they go together?", P.blue],
                ["d", [5], "my own belief", P.mp],
                ["e", [6, 7], "what the others said", P.ml],
              ],
            });
          },
        },
        {
          name: "Try it with numbers",
          bg: "lilac",
          t: "Try it *with numbers*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Let us try it. [a]Node {*i*|i} believes: I am honest with seventy percent, a cheat with thirty. [b]Equal labels go together with zero point eight. Different ones with zero point two. And {*i*|i} has no other neighbors.",
            "[c]How strongly does {*i*|i} say that {*j*|j} is honest? Zero point eight times zero point seven, plus zero point two times zero point three. That is zero point six two.",
            "[d]And a cheat? Zero point two times zero point seven, plus zero point eight times zero point three. That is zero point three eight.",
          ],
          draw(S) {
            const { P } = S;
            S.net({ i: [250, 350, "i"], j: [250, 660, "j"] }, "i>j", {
              r: 62,
              col: { i: P.orange, j: P.yellow },
              pk: [
                ["i>j", "c", 5.6],
                ["i>j", "d", 5.6],
              ],
            });
            S.pill("honest 0.7", 500, 315, { size: 36, fill: P.sky, q: S.q("a", 0.5, 0.6) });
            S.pill("cheat 0.3", 500, 390, { size: 36, fill: P.pink, q: S.q("a", 0.5, 1.8) });
            S.mat(
              [
                ["0.8", "0.2"],
                ["0.2", "0.8"],
              ],
              1130,
              390,
              150,
              96,
              {
                at: "b",
                cl: ["honest", "cheat"],
                rl: ["honest", "cheat"],
                lc: [P.sky, P.pink],
                ls: 28,
                size: 44,
                hot: (i, j) => (j === 0 ? S.win(["c", 2.4], "d") : S.win(["d", 1], null)),
              },
            );
            S.lab("0.8 × 0.7 + 0.2 × 0.3 =", 760, 590, { size: 50, q: S.q("c", 0.5, 3) });
            S.pill("0.62", 1170, 590, { size: 54, fill: P.sky, q: S.q("c", 0.5, 7) });
            S.lab("0.2 × 0.7 + 0.8 × 0.3 =", 760, 710, { size: 50, q: S.q("d", 0.5, 1.4) });
            S.pill("0.38", 1170, 710, { size: 54, fill: P.pink, q: S.q("d", 0.5, 5) });
          },
        },
        {
          name: "The final belief",
          bg: "pink",
          t: "The *final* belief",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["a", "belief", "what a node finally thinks about its own label"]],
          say: [
            "When the messages have settled, each node decides. [a]Its belief is its own starting belief, [b]multiplied by all the messages that came in.",
            "[c]Say {*j*|j} starts undecided, half and half. Two neighbors say honest: zero point six two, and zero point seven four. Multiply, and make the two results add up to one. [d]Now {*j*|j} is honest with eighty two percent. Two weak hints made one strong belief.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("b", {
              x: 740,
              y: S.lerp(440, 340, u),
              z: S.lerp(150, 105, u),
              ly: S.lerp(665, 480, u),
              cols: { 1: P.mo, 3: P.mp, 4: P.ml, 5: P.ml },
              st: [
                ["a", [3], "where I started", P.mp],
                ["b", [4, 5], "all incoming messages", P.ml],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              S.lab("honest:  0.5 × 0.62 × 0.74 = 0.229", 580, 560, { size: 44, q: S.q("c", 0.5, 3) });
              S.lab("cheat:  0.5 × 0.38 × 0.26 = 0.049", 580, 650, { size: 44, q: S.q("c", 0.5, 4.5) });
              S.pill("82%", 1130, 560, { size: 54, fill: P.sky, q: S.q("d", 0.5, 0.4) });
              S.pill("18%", 1130, 650, { size: 44, fill: P.pink, q: S.q("d", 0.5, 1) });
            }
          },
        },
        {
          name: "The echo problem",
          bg: "yellow",
          t: "Loops make an *echo*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [["w1", "loopy belief propagation", "belief propagation on a graph with loops"]],
          say: [
            "There is one catch. In a line or a tree, every message is fresh news. But with a loop, [a]your own opinion can travel around, and come back to you. You hear it, and think: somebody agrees with me! [g]On each trip around the loop, the same hint counts again. Two to one. Then four to one. Then eight to one. And you become too sure.",
            "[b]We can still run it. [w1]That is called loopy belief propagation. It may never settle. But real loops are often long, or have a weak link, so in practice it often works well.",
          ],
          draw(S) {
            const { P } = S,
              N = { a: [430, 330, ""], b: [740, 330, ""], c: [740, 660, ""], d: [430, 660, ""] },
              E = ["a>b", "b>c", "c>d", "d>a"],
              pk = [];
            for (let r = 0; r < 12; r++) pk.push([E[r % 4], "a", 0.3 + r * 1.2]);
            S.net(N, E.join(" "), {
              r: S.lerp(62, 62, 1),
              rr: {
                a:
                  62 +
                  Math.min(
                    4,
                    (() => {
                      const u = Math.max(0, S.e("a", 0.3) / 4.8),
                        n = Math.floor(u);
                      return n ? n - 1 + S.io(S.cl((u - n) * 10)) : 0;
                    })(),
                  ) *
                    7,
              },
              col: (k) => (k === "a" ? P.orange : P.sky),
              pk,
            });
            S.pill("echo!", 585, 495, { size: 50, fill: P.ink, q: S.q("a", 0.5, 5) });
            S.flip(
              [
                ["g", "2 to 1"],
                [["g", 5], "4 to 1"],
                [["g", 6.6], "8 to 1"],
              ],
              (t) => S.pill(t, 1180, 600, { size: 50, fill: P.blue, q: S.q("g", 0.5, 3.4) }),
            );
            S.list(
              [
                ["b", "may never settle", P.ink, 2.2],
                ["b", "often works anyway", P.orange, 6],
              ],
              1180,
              340,
              { dy: 105, size: 40 },
            );
          },
        },
        {
          name: "Good and bad",
          bg: "lilac",
          t: "What is *good*, what is *hard*",
          dot: [800, 790, 0.5],
          say: [
            "So, should you use it? [a]It is easy to program, and all the nodes can work at the same time. [b]It is also flexible. Psi can say that equal labels go together, or that opposite labels do.",
            "[c]But somebody has to choose psi. Usually, it is learned from data. And that can be tricky when the messages do not settle.",
          ],
          draw(S) {
            const { P } = S,
              tab = (a, b, y) =>
                [a, b, b, a].forEach((v, i) =>
                  S.cell(v, -45 + (i % 2) * 90, y - 40 + (i >> 1) * 80, 82, 72, {
                    size: 32,
                    lw: 5,
                    r: 14,
                    hot: v === "0.8" ? 1 : 0,
                  }),
                );
            S.side(
              [
                [
                  "a",
                  "Easy and parallel",
                  "all nodes send at once",
                  P.white,
                  () => {
                    const N = {
                      a: [-120, -70, ""],
                      b: [120, -70, ""],
                      c: [120, 90, ""],
                      d: [-120, 90, ""],
                      e: [0, 10, ""],
                    };
                    S.net(N, "a-e b-e c-e d-e", {
                      at: "a",
                      d: 0.1,
                      r: 34,
                      col: P.sky,
                      pk: ["a-e", "b-e", "c-e", "d-e"].flatMap((e) => [0.8, 2.6, 4.4].map((t) => [e, "a", t])),
                      ps: 16,
                    });
                  },
                ],
                [
                  "b",
                  "Flexible",
                  "any rule for pairs of labels",
                  P.white,
                  () => {
                    S.show("b", ["b", 5], () => tab("0.8", "0.2", 10));
                    S.show(["b", 5], null, () => tab("0.2", "0.8", 10));
                  },
                ],
                [
                  "c",
                  "Psi must be learned",
                  "from examples with labels",
                  P.white,
                  () => {
                    S.mach("ψ = ?", 0, 10, 250, 140, { size: 50 });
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
            "Each node tells its neighbors what it believes about them",
            "A belief is your own start, multiplied by every message you get",
            "Loops can echo, but it often works anyway",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Each node tells its neighbors what it believes about them. [b]A final belief is your own starting point, multiplied by every message you get. [c]Loops can create an echo, but in practice it often works anyway.",
          ],
        },
      ],
    };
  })(),
);
