(window.BUILD=window.BUILD||{})["13.3"]={"say":["Trying every possible grouping would take forever. The Louvain method takes small steps instead, and always the best small step. It finds groups in networks with millions of nodes. It also shows groups inside of groups.","Louvain repeats two phases. Phase one: every node looks at the groups of its neighbors, and moves to the one that raises the modularity the most. Phase two: each group shrinks into one single node. Then start again with the smaller graph.","To choose the best move, we need the score of a single group. It is the modularity from the last lesson, written for one group. Take the ends that stay inside the group, as a share of all ends. Subtract the share that chance would give: all the ends of the group, over all ends, squared.","Our triangle has three edges inside, so six ends inside, and seven ends in total, out of fourteen. Six fourteenths, minus one half squared, is zero point one eight. Two triangles give zero point three six, as before.","Watch it on our graph. At first, every node is its own group.","Node one tries its neighbors. Moving to node two gains zero point one. Moving to node three gains a little less, because node three has a higher degree. So it joins node two.","Then node three tries. It could join its left neighbors, or node four. The left side is better. The same happens on the right. When no move helps any more, phase one is over.","Where does zero point one come from? This is the gain, when a node that stands alone joins a group. Count its edges into the group, and divide by all the edges, *m*. That is good. Then subtract what chance would give: all the ends of the group, times the ends of the node.","Node one joins node two. One edge out of seven is zero point one four. Chance gives two times two times two, over fourteen squared, which is zero point zero four. The gain is zero point one zero.","If the node already has a group, it must leave it first. So the full gain is: leave the old group, then join the new one. The node moves only if the sum is above zero.","Phase two. Each group melts into one node. The three edges inside become a loop on the new node, and the edge between the groups stays an edge, with weight one.","Now phase one starts again, on the smaller graph. Should the two big nodes merge? Then Q would drop from zero point three six to zero. So no. Nothing helps any more, and Louvain stops.","In a big network, this goes on for a few rounds. Small groups first, then groups of groups. You get a family tree of communities.","In a phone network with two million people in Belgium, Louvain found the two big language groups, French and Dutch, without ever hearing a word. And it is fast, because each step only looks at the neighbors. The nodes can be visited in any order. That changes the result only a little.","Three things to remember. In phase one, each node moves to the group that raises Q the most. In phase two, each group shrinks into one node, and then we repeat. It is greedy and fast, and it shows groups inside groups."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.2329],["w1",0,0.4612]],"g1":0},{"g0":1,"cues":[["a",1,0.1176],["b",1,0.6134]],"g1":1},{"g0":2,"cues":[["a",2,0.446],["b",2,0.676],["c",3,0]],"g1":3},{"g0":4,"cues":[["a",4,0.377],["b",5,0],["c",6,0],["d",6,0.5517]],"g1":6},{"g0":7,"cues":[["g",7,0.1815],["a",7,0.3704],["b",7,0.6593],["c",8,0],["d",9,0]],"g1":9},{"g0":10,"cues":[["a",10,0.0688],["b",11,0],["c",11,0.7717]],"g1":11},{"g0":12,"cues":[["a",12,0.3798],["w1",12,0.7132],["b",13,0]],"g1":13},{"g0":14,"cues":[["a",14,0.1193],["b",14,0.4266],["c",14,0.7385]],"g1":14}],"glyphs":["M51 0Q46 4 46 7Q46 9 215 357T388 709Q391 716 416 716Q439 716 444 709Q447 705 616 357T786 7Q786 4 781 0H51ZM507 344L384 596L137 92L383 91H630Q630 93 507 344Z","M399 -80Q399 -47 400 -30T402 -11V-7L387 -11Q341 -22 303 -22Q208 -22 138 35T51 201Q50 209 50 244Q50 346 98 438T227 601Q351 704 476 704Q514 704 524 703Q621 689 680 617T740 435Q740 255 592 107Q529 47 461 16L444 8V3Q444 2 449 -24T470 -66T516 -82Q551 -82 583 -60T625 -3Q631 11 638 11Q647 11 649 2Q649 -6 639 -34T611 -100T557 -165T481 -194Q399 -194 399 -87V-80ZM636 468Q636 523 621 564T580 625T530 655T477 665Q429 665 379 640Q277 591 215 464T153 216Q153 110 207 59Q231 38 236 38V46Q236 86 269 120T347 155Q372 155 390 144T417 114T429 82T435 55L448 64Q512 108 557 185T619 334T636 468ZM314 18Q362 18 404 39L403 49Q399 104 366 115Q354 117 347 117Q344 117 341 117T337 118Q317 118 296 98T274 52Q274 18 314 18Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M121 647Q121 657 125 670T137 683Q138 683 209 688T282 694Q294 694 294 686Q294 679 244 477Q194 279 194 272Q213 282 223 291Q247 309 292 354T362 415Q402 442 438 442Q468 442 485 423T503 369Q503 344 496 327T477 302T456 291T438 288Q418 288 406 299T394 328Q394 353 410 369T442 390L458 393Q446 405 434 405H430Q398 402 367 380T294 316T228 255Q230 254 243 252T267 246T293 238T320 224T342 206T359 180T365 147Q365 130 360 106T354 66Q354 26 381 26Q429 26 459 145Q461 153 479 153H483Q499 153 499 144Q499 139 496 130Q455 -11 378 -11Q333 -11 305 15T277 90Q277 108 280 121T283 145Q283 167 269 183T234 206T200 217T182 220H180Q168 178 159 139T145 81T136 44T129 20T122 7T111 -2Q98 -11 83 -11Q66 -11 57 -1T48 16Q48 26 85 176T158 471L195 616Q196 629 188 632T149 637H144Q134 637 131 637T124 640T121 647Z","M184 600Q184 624 203 642T247 661Q265 661 277 649T290 619Q290 596 270 577T226 557Q211 557 198 567T184 600ZM21 287Q21 295 30 318T54 369T98 420T158 442Q197 442 223 419T250 357Q250 340 236 301T196 196T154 83Q149 61 149 51Q149 26 166 26Q175 26 185 29T208 43T235 78T260 137Q263 149 265 151T282 153Q302 153 302 143Q302 135 293 112T268 61T223 11T161 -11Q129 -11 102 10T74 74Q74 91 79 106T122 220Q160 321 166 341T173 380Q173 404 156 404H154Q124 404 99 371T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z","M69 609Q69 637 87 653T131 669Q154 667 171 652T188 609Q188 579 171 564T129 549Q104 549 87 564T69 609ZM247 0Q232 3 143 3Q132 3 106 3T56 1L34 0H26V46H42Q70 46 91 49Q100 53 102 60T104 102V205V293Q104 345 102 359T88 378Q74 385 41 385H30V408Q30 431 32 431L42 432Q52 433 70 434T106 436Q123 437 142 438T171 441T182 442H185V62Q190 52 197 50T232 46H255V0H247Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M21 287Q22 293 24 303T36 341T56 388T88 425T132 442T175 435T205 417T221 395T229 376L231 369Q231 367 232 367L243 378Q303 442 384 442Q401 442 415 440T441 433T460 423T475 411T485 398T493 385T497 373T500 364T502 357L510 367Q573 442 659 442Q713 442 746 415T780 336Q780 285 742 178T704 50Q705 36 709 31T724 26Q752 26 776 56T815 138Q818 149 821 151T837 153Q857 153 857 145Q857 144 853 130Q845 101 831 73T785 17T716 -10Q669 -10 648 17T627 73Q627 92 663 193T700 345Q700 404 656 404H651Q565 404 506 303L499 291L466 157Q433 26 428 16Q415 -11 385 -11Q372 -11 364 -4T353 8T350 18Q350 29 384 161L420 307Q423 322 423 345Q423 404 379 404H374Q288 404 229 303L222 291L189 157Q156 26 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 112 181Q151 335 151 342Q154 357 154 369Q154 405 129 405Q107 405 92 377T69 316T57 280Q55 278 41 278H27Q21 284 21 287Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M109 429Q82 429 66 447T50 491Q50 562 103 614T235 666Q326 666 387 610T449 465Q449 422 429 383T381 315T301 241Q265 210 201 149L142 93L218 92Q375 92 385 97Q392 99 409 186V189H449V186Q448 183 436 95T421 3V0H50V19V31Q50 38 56 46T86 81Q115 113 136 137Q145 147 170 174T204 211T233 244T261 278T284 308T305 340T320 369T333 401T340 431T343 464Q343 527 309 573T212 619Q179 619 154 602T119 569T109 550Q109 549 114 549Q132 549 151 535T170 489Q170 464 154 447T109 429Z","M666 247Q664 244 652 126T638 4V0H351Q131 0 95 0T57 5V6Q54 12 57 17L73 36Q89 54 121 90T182 159L305 299L56 644L55 658Q55 677 60 681Q63 683 351 683H638V679Q640 674 652 564T666 447V443H626V447Q618 505 604 543T559 605Q529 626 478 631T333 637H294H189L293 494Q314 465 345 422Q400 346 400 340Q400 338 399 337L154 57Q407 57 428 58Q476 60 508 68T551 83T575 103Q595 125 608 162T624 225L626 251H666V247Z","M27 422Q80 426 109 478T141 600V615H181V431H316V385H181V241Q182 116 182 100T189 68Q203 29 238 29Q282 29 292 100Q293 108 293 146V181H333V146V134Q333 57 291 17Q264 -10 221 -10Q187 -10 162 2T124 33T105 68T98 100Q97 107 97 248V385H18V422H27Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M50 252Q50 367 117 473T286 641T490 704Q580 704 633 653Q642 643 648 636T656 626L657 623Q660 623 684 649Q691 655 699 663T715 679T725 690L740 705H746Q760 705 760 698Q760 694 728 561Q692 422 692 421Q690 416 687 415T669 413H653Q647 419 647 422Q647 423 648 429T650 449T651 481Q651 552 619 605T510 659Q484 659 454 652T382 628T299 572T226 479Q194 422 175 346T156 222Q156 108 232 58Q280 24 350 24Q441 24 512 92T606 240Q610 253 612 255T628 257Q648 257 648 248Q648 243 647 239Q618 132 523 55T319 -22Q206 -22 128 53T50 252Z","M180 96T180 250T205 541T266 770T353 944T444 1069T527 1150H555Q561 1144 561 1141Q561 1137 545 1120T504 1072T447 995T386 878T330 721T288 513T272 251Q272 133 280 56Q293 -87 326 -209T399 -405T475 -531T536 -609T561 -640Q561 -643 555 -649H527Q483 -612 443 -568T353 -443T266 -270T205 -41Z","M35 1138Q35 1150 51 1150H56H69Q113 1113 153 1069T243 944T330 771T391 541T416 250T391 -40T330 -270T243 -443T152 -568T69 -649H56Q43 -649 39 -647T35 -637Q65 -607 110 -548Q283 -316 316 56Q324 133 324 251Q324 368 316 445Q278 877 48 1123Q36 1137 35 1138Z"],"math":{"g":{"w":11.197,"h":1.441,"d":0.97,"p":[[0,1,1,0,0,1,0,0,786],[1,1,1,833,0,1,0,0,740],[2,1,1,2180,0,0,0,0,722],[3,1,1,3734,747,2,0,0,503],[4,0.707,0.707,4288,597,2,0,0,302],[5,0.707,0.707,4532,597,2,0,0,210],[6,0.707,0.707,4728,597,2,0,0,255],[7,0.707,0.707,4925,597,2,0,0,542],[8,1,1,4112,-686,3,0,0,857],[-1,1,1,3634,220,6,1834.3,60,1834.3],[9,1,1,6088,0,0,0,0,694],[10,1,1,7586,676,7,0,0,449],[11,1,1,8253,676,4,0,0,666],[12,0.707,0.707,9008,526,4,0,0,333],[13,0.707,0.707,9283,526,4,0,0,471],[12,0.707,0.707,9637,526,4,0,0,333],[3,1,1,10129,676,5,0,0,503],[4,0.707,0.707,10683,526,5,0,0,302],[14,1,1,7985,-720,7,0,0,333],[10,1,1,8374,-720,7,0,0,449],[8,1,1,8874,-720,7,0,0,857],[15,1,1,9752,-720,7,0,0,294],[10,0.707,0.707,10174,-431,7,0,0,449],[-1,1,1,7486,220,7,3590.6,60,3590.6]],"b":{"0":[2236,133,6782,367],"1":[46,-194,1573,716],"2":[3782,460,5308,1441],"3":[4133,-697,4969,-244],"4":[8307,519,9872,1359],"5":[10177,518,10897,1370],"6":[3634,220,5468,280],"7":[7486,-970,11077,1342],"all":[46,-970,11077,1441]}},"c":{"w":11.611,"h":1.359,"d":0.697,"p":[[1,1,1,0,0,1,0,0,740],[14,1,1,791,0,1,0,0,333],[16,1,1,1180,0,1,0,0,760],[15,1,1,1940,0,1,0,0,294],[2,1,1,2885,0,2,0,0,722],[11,1,1,4439,676,3,0,0,666],[6,0.707,0.707,5194,526,3,0,0,255],[7,0.707,0.707,5390,526,3,0,0,542],[10,1,1,4447,-686,3,0,0,449],[8,1,1,4947,-686,3,0,0,857],[-1,1,1,4339,220,3,1594.7,60,1594.7],[9,1,1,6554,0,2,0,0,694],[17,1,1,7832,0,4,0,0,561],[11,1,1,8649,676,4,0,0,666],[12,0.707,0.707,9404,526,4,0,0,333],[13,0.707,0.707,9679,526,4,0,0,471],[12,0.707,0.707,10032,526,4,0,0,333],[10,1,1,8814,-686,4,0,0,449],[8,1,1,9314,-686,4,0,0,857],[-1,1,1,8549,220,4,1908.7,60,1908.7],[18,1,1,10577,0,4,0,0,416],[10,0.707,0.707,11207,877,4,0,0,449]],"b":{"1":[50,-250,2234,750],"2":[2941,133,7248,367],"3":[4339,-697,5933,1359],"4":[8012,-697,11525,1359],"all":[50,-697,11525,1359]}},"$0":{"w":1.395,"h":0.683,"d":0.15,"p":[[11,1,1,0,0,0,0,0,666],[6,0.707,0.707,755,-150,0,0,0,255],[7,0.707,0.707,952,-150,0,0,0,542]],"b":{"0":[54,-150,1335,683],"all":[54,-150,1335,683]}},"$1":{"w":1.709,"h":0.683,"d":0.157,"p":[[11,1,1,0,0,0,0,0,666],[12,0.707,0.707,755,-150,0,0,0,333],[13,0.707,0.707,1030,-150,0,0,0,471],[12,0.707,0.707,1384,-150,0,0,0,333]],"b":{"0":[54,-157,1619,683],"all":[54,-157,1619,683]}},"$2":{"w":1.378,"h":0.666,"d":0.011,"p":[[10,1,1,0,0,0,0,0,449],[8,1,1,500,0,0,0,0,857]],"b":{"0":[50,-11,1357,666],"all":[50,-11,1357,666]}},"$3":{"w":1.624,"h":0.716,"d":0.194,"p":[[0,1,1,0,0,0,0,0,786],[1,1,1,833,0,0,0,0,740]],"b":{"0":[46,-194,1573,716],"all":[46,-194,1573,716]}},"$4":{"w":1.634,"h":0.694,"d":0.287,"p":[[3,1,1,0,0,0,0,0,503],[4,0.707,0.707,554,-150,0,0,0,302],[5,0.707,0.707,798,-150,0,0,0,210],[6,0.707,0.707,994,-150,0,0,0,255],[7,0.707,0.707,1191,-150,0,0,0,542]],"b":{"0":[48,-287,1574,694],"all":[48,-287,1574,694]}}},"symbols":[{"m":"$0","say":"sigma in","mean":"the ends that stay inside the group. An edge inside has two ends","col":"#2456F5"},{"m":"$1","say":"sigma total","mean":"all the ends of the nodes in the group","col":"#D42A68"},{"m":"$2","say":"two m","mean":"all the ends in the whole graph","col":"#7A45E6"},{"m":"$3","say":"delta Q","mean":"how much the modularity changes when one node moves","col":"#E0480E"},{"m":"$4","say":"k i in","mean":"how many edges node i has into the group","col":"#2456F5"}],"words":[{"word":"Louvain method","mean":"a fast way to find communities in small, greedy steps"},{"word":"greedy","mean":"always take the best next step"},{"word":"super-node","mean":"a whole group, shrunk into one node"},{"word":"Σ in","mean":"the edge ends that stay inside the group"},{"word":"Σ tot","mean":"all the edge ends of the group"},{"word":"modularity gain ΔQ","mean":"how much Q changes when one node moves"},{"word":"hierarchy (dendrogram)","mean":"groups inside groups, drawn as a tree"}]};
LESSON(
  (() => {
    const G = { 1: [260, 330], 2: [260, 630], 3: [460, 480], 4: [730, 480], 5: [930, 330], 6: [930, 630] },
      E = "1-2 1-3 2-3 3-4 4-5 4-6 5-6",
      NN = () => Object.fromEntries(Object.entries(G).map(([k, p]) => [k, [...p, ""]]));
    return {
      id: "13.3",
      tex: {
        g: "\\t1{\\Delta Q}\\;=\\;\\t6{\\frac{\\t2{k_{i,\\mathrm{in}}}}{\\t3{m}}}\\;-\\;\\t7{\\frac{2\\,\\t4{\\Sigma_{\\mathrm{tot}}}\\,\\t5{k_i}}{(2m)^2}}",

        c: "\\t1{Q(C)}\\;\\t2{=}\\;\\t3{\\frac{\\Sigma_{\\mathrm{in}}}{2m}}\\;\\t2{-}\\;\\t4{\\Big(\\frac{\\Sigma_{\\mathrm{tot}}}{2m}\\Big)^2}",
      },
      symbols: [
        {
          tex: "\\Sigma_{\\mathrm{in}}",
          col: "#2456F5",
          say: "sigma in",
          mean: "the ends that stay inside the group. An edge inside has two ends",
        },
        {
          tex: "\\Sigma_{\\mathrm{tot}}",
          col: "#D42A68",
          say: "sigma total",
          mean: "all the ends of the nodes in the group",
        },
        { tex: "2m", col: "#7A45E6", say: "two m", mean: "all the ends in the whole graph" },
        {
          tex: "\\Delta Q",
          col: "#E0480E",
          say: "delta Q",
          mean: "how much the modularity changes when one node moves",
        },
        { tex: "k_{i,\\mathrm{in}}", col: "#2456F5", say: "k i in", mean: "how many edges node i has into the group" },
      ],
      scenes: [
        {
          name: "Fast and greedy",
          bg: "blue",
          open: { n: "13.3", t: "The Louvain|*method*", sub: "Finding groups in huge networks, quickly", size: 128 },
          dot: [985, 720, 0.8],
          chips: [
            ["a", "Louvain method", "a fast way to find communities in small, greedy steps"],
            ["w1", "greedy", "always take the best next step"],
          ],
          say: [
            "Trying every possible grouping would take forever. [a]The Louvain method takes small steps instead, and [w1]always the best small step. It finds groups in networks with millions of nodes. It also shows groups inside of groups.",
          ],
          draw(S) {
            const { P } = S,
              m = S.q("a", 1, 0.8);
            const C = [
              [1140, 300, P.orange],
              [1410, 330, P.yellow],
              [1270, 600, P.pink],
            ];
            C.forEach(([x, y, c], g) => {
              for (let i = 0; i < 7; i++) {
                const a = i * 2.4 + g,
                  r = Math.sqrt(i + 0.3) * 36,
                  sx = 1280 + Math.cos(i * 3.7 + g * 2.1) * 200,
                  sy = 440 + Math.sin(i * 2.9 + g * 1.3) * 190;
                S.circ(
                  S.lerp(sx, x + Math.cos(a) * r, m),
                  S.lerp(sy, y + Math.sin(a) * r, m),
                  24 * S.back(S.q(1, 0.4, 0.4 + i * 0.05 + g * 0.1)),
                  S.mix(P.cream, c, m),
                  P.ink,
                  5,
                );
              }
            });
          },
        },
        {
          name: "Two phases",
          bg: "yellow",
          t: "Two phases, *again and again*",
          dot: [800, 790, 0.5],
          chips: [["b", "super-node", "a whole group, shrunk into one node"]],
          say: [
            "Louvain repeats two phases. [a]Phase one: every node looks at the groups of its neighbors, and moves to the one that raises the modularity the most. [b]Phase two: each group shrinks into one single node. Then start again with the smaller graph.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "phase 1: move",
                  "each node picks the best group",
                  P.white,
                  () => {
                    const s =
                      S.io(S.cl(((S.e("a", 0.5) % 4) - 1) / 1)) * (1 - S.io(S.cl(((S.e("a", 0.5) % 4) - 3.2) / 0.7)));
                    S.circ(-110, -20, 95, null, P.orange, 6);
                    S.circ(110, -20, 95, null, P.blue, 6);
                    [
                      [-150, -50],
                      [-105, 30],
                    ].forEach((p) => S.circ(...p, 26, P.orange, P.ink, 5));
                    [
                      [90, -60],
                      [150, -5],
                      [95, 35],
                    ].forEach((p) => S.circ(...p, 26, P.blue, P.ink, 5));
                    S.circ(S.lerp(0, -75, s), S.lerp(-85, -65, s), 26, S.mix(P.cream, P.orange, s), P.ink, 5);
                  },
                ],
                [
                  "b",
                  "phase 2: shrink",
                  "each group becomes one node",
                  P.white,
                  () => {
                    const s = S.io(S.e("b", 1.6) / 1.2);
                    [
                      [-120, P.orange],
                      [120, P.blue],
                    ].forEach(([x, c]) => {
                      [
                        [-30, -45],
                        [35, -20],
                        [-10, 40],
                      ].forEach(([a, b]) => S.circ(x + a * (1 - s), b * (1 - s), S.lerp(26, 62, s), c, P.ink, 5));
                    });
                    S.link(S.sC(-120, 0, 62, 5), S.sC(120, 0, 62, 5), { w: 8, q: s });
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 50 },
            );
          },
        },
        {
          name: "The score of one group",
          bg: "blue",
          t: "The score of *one group*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["a", "Σ in", "the edge ends that stay inside the group"],
            ["b", "Σ tot", "all the edge ends of the group"],
          ],
          say: [
            "To choose the best move, we need the score of a single group. It is the modularity from the last lesson, written for one group. [a]Take the ends that stay inside the group, as a share of all ends. [b]Subtract the share that chance would give: all the ends of the group, over all ends, squared.",
            "[c]Our triangle has three edges inside, so six ends inside, and seven ends in total, out of fourteen. Six fourteenths, minus one half squared, is zero point one eight. Two triangles give zero point three six, as before.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("c", {
              x: 740,
              y: S.lerp(430, 345, u),
              z: S.lerp(140, 100, u),
              ly: S.lerp(670, 470, u),
              cols: { 1: P.mo, 3: P.mb, 4: P.mp },
              st: [
                ["a", [3], "the share inside", P.blue],
                ["b", [4], "the share by chance", P.mp],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              S.net({ a: [210, 540, ""], b: [210, 720, ""], c: [350, 630, ""], d: [480, 630, ""] }, "a-b a-c b-c c~d", {
                at: "c",
                r: 34,
                col: { a: P.orange, b: P.orange, c: P.orange, d: "#EFEAF6" },
              });
              S.lab("6/14 − (7/14)²  =", 790, 630, { size: 52, q: S.q("c", 0.5, 6) });
              S.pill("0.18", 1100, 630, { size: 54, q: S.q("c", 0.5, 11) });
            }
          },
        },
        {
          name: "Phase one",
          bg: "paper",
          t: [
            [1, "At first, everyone *alone*"],
            ["b", "Move, if it *helps*"],
          ],
          dot: [1410, 700, 0.75],
          say: [
            "Watch it on our graph. [a]At first, every node is its own group.",
            "[b]Node one tries its neighbors. Moving to node two gains zero point one. Moving to node three gains a little less, because node three has a higher degree. So it joins node two.",
            "[c]Then node three tries. It could join its left neighbors, or node four. The left side is better. [d]The same happens on the right. When no move helps any more, phase one is over.",
          ],
          draw(S) {
            const { P } = S,
              C0 = { 1: P.yellow, 2: P.orange, 3: P.lilac, 4: P.sky, 5: P.pink, 6: P.blue },
              w = (c, d) => S.q(c, 0.6, d);
            S.net(NN(), E, {
              r: 60,
              at: 1,
              col: (k) =>
                k === "1"
                  ? S.mix(C0[1], P.orange, w("b", 7.6))
                  : k === "3"
                    ? S.mix(C0[3], P.orange, w("c", 4.6))
                    : k === "4"
                      ? S.mix(C0[4], P.blue, w("d", 1.6))
                      : k === "5"
                        ? S.mix(C0[5], P.blue, w("d", 0.8))
                        : C0[k],
              ring: {
                1: [P.ink, S.win("b", "c")],
                3: [P.ink, S.win("c", "d")],
                5: [P.ink, S.win("d", ["d", 1.2])],
                4: [P.ink, S.win(["d", 1.4], ["d", 3])],
              },
              txt: Object.fromEntries("123456".split("").map((k) => [k, k])),
            });
            S.pill("+0.10", 150, 480, { size: 36, fill: P.blue, q: S.q("b", 0.4, 3) * (1 - S.q("c", 0.3)) });
            S.pill("+0.08", 430, 355, { size: 36, fill: P.mg, q: S.q("b", 0.4, 5.4) * (1 - S.q("c", 0.3)) });
            S.flip(
              [
                ["a", "6 groups"],
                [["b", 7.6], "5 groups"],
                [["c", 4.6], "4 groups"],
                [["d", 0.8], "3 groups"],
                [["d", 1.6], "2 groups"],
              ],
              (t) => S.pill(t, 1290, 340, { size: 50, fill: P.ink, q: S.q("a", 0.5, 0.8) }),
            );
          },
        },
        {
          name: "The gain of one move",
          bg: "yellow",
          t: "The *gain* of one move",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["g", "modularity gain ΔQ", "how much Q changes when one node moves"]],
          say: [
            "Where does zero point one come from? This is the [g]gain, when a node that stands alone joins a group. [a]Count its edges into the group, and divide by all the edges, {*m*|m}. That is good. [b]Then subtract what chance would give: all the ends of the group, times the ends of the node.",
            "[c]Node one joins node two. One edge out of seven is zero point one four. Chance gives two times two times two, over fourteen squared, which is zero point zero four. The gain is zero point one zero.",
            "[d]If the node already has a group, it must leave it first. So the full gain is: leave the old group, then join the new one. The node moves only if the sum is above zero.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("g", {
              x: 740,
              y: S.lerp(440, 335, u),
              z: S.lerp(135, 92, u),
              cols: { 1: P.mo, 2: P.mb, 3: P.ink, 4: P.ml, 5: P.ml, 6: P.ink, 7: P.ink },
              ly: S.lerp(690, 470, u),
              st: [
                ["a", [6, 2, 3], "edges into the group", P.blue],
                ["b", [7, 4, 5], "what chance would give", P.ml],
                ["c", null],
              ],
            });
            S.show("c", ["d", -0.1], () => {
              S.lab("1/7 − (2 × 2 × 2)/14²", 720, 545, { size: 58, q: S.q("c", 0.5, 2) });
              S.lab("0.14 − 0.04 = 0.10", 720, 670, { size: 66, col: P.mo, q: S.q("c", 0.5, 9) });
            });
            if (S.on("d")) {
              const a = S.block("leave the old group", 380, 610, 420, 120, {
                  q: S.q("d", 0.5, 1),
                  size: 40,
                  col: "#FFE0EA",
                }),
                b = S.block("join the new group", 960, 610, 420, 120, {
                  q: S.q("d", 0.5, 4.5),
                  size: 40,
                  col: "#DCEBFF",
                });
              S.lab("+", 670, 610, { size: 70, q: S.q("d", 0.5, 4.5) });
            }
          },
        },
        {
          name: "Phase two",
          bg: "lilac",
          t: "Shrink, *and go again*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Phase two. [a]Each group melts into one node. The three edges inside become a loop on the new node, and the edge between the groups stays an edge, with weight one.",
            "[b]Now phase one starts again, on the smaller graph. Should the two big nodes merge? Then Q would drop from zero point three six to zero. So no. [c]Nothing helps any more, and Louvain stops.",
          ],
          draw(S) {
            const { P } = S,
              m = S.q("a", 1, 0.8),
              A = [430, 490],
              B = [860, 490];
            const p = (k) => {
              const t = +k < 4 ? A : B;
              return [S.lerp(G[k][0] + 40, t[0], m), S.lerp(G[k][1] + 10, t[1], m)];
            };
            if (m < 1)
              S.fade(1 - m, () =>
                E.split(" ")
                  .filter((e) => e !== "3-4")
                  .forEach((e, i) => {
                    const [a, b] = e.split("-");
                    S.link(S.sC(...p(a), 46, 6), S.sC(...p(b), 46, 6), { w: 9, id: "i" + i });
                  }),
              );
            const R = S.lerp(46, 88, m);
            S.link(S.sC(...p("3"), R, 6), S.sC(...p("4"), R, 6), { w: S.lerp(9, 12, m), id: "mid" });
            if (m > 0.5)
              [A, B].forEach(([x, y], i) => {
                const q = S.q("a", 0.6, 1.6),
                  pt = [];
                for (let j = 0; j <= 24; j++) {
                  const a = S.PI * 0.82 + (j / 24) * S.PI * 1.36;
                  pt.push([x + Math.cos(a) * 54, y - 108 + Math.sin(a) * 52]);
                }
                S.poly(pt, { w: 12, col: [P.orange, P.blue][i], q });
              });
            for (const k in G) S.circ(...p(k), R * S.back(S.q(1, 0.4, 0.3)), +k < 4 ? P.orange : P.blue, P.ink, 6);
            S.pill("3 edges inside", 430, 290, { size: 0.1, q: 0 });
            if (m > 0.9) {
              S.txt("3", A[0], A[1] + 2, { size: 70 * S.q("a", 0.4, 2.4) + 0.1, f: S.F.h, col: P.white });
              S.txt("3", B[0], B[1] + 2, { size: 70 * S.q("a", 0.4, 2.4) + 0.1, f: S.F.h, col: P.white });
              S.pill("1", 645, 440, { size: 38, fill: P.ink, q: S.q("a", 0.4, 5) });
            }
            S.pill("merge? Q falls to 0. No!", 645, 690, { size: 44, fill: P.mp, q: S.q("b", 0.5, 5) });
          },
        },
        {
          name: "Groups inside groups",
          bg: "pink",
          t: "Groups *inside groups*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "hierarchy (dendrogram)", "groups inside groups, drawn as a tree"]],
          say: [
            "In a big network, this goes on for a few rounds. [a]Small groups first, then groups of groups. [w1]You get a family tree of communities.",
            "[b]In a phone network with two million people in Belgium, Louvain found the two big language groups, French and Dutch, without ever hearing a word. And it is fast, because each step only looks at the neighbors. The nodes can be visited in any order. That changes the result only a little.",
          ],
          draw(S) {
            const { P } = S,
              l0 = [...Array(12).keys()].map((i) => [190 + i * 88, 700]),
              l1 = [0, 1, 2, 3].map((i) => [278 + i * 264, 540]),
              l2 = [0, 1].map((i) => [410 + i * 528, 370]),
              q = (i) => S.q("a", 0.5, 0.4 + i * 1.4);
            l0.forEach((p, i) =>
              S.link(S.sC(...p, 24, 5), S.sC(...l1[Math.floor(i / 3)], 36, 5), { w: 6, q: q(0), id: "x" + i }),
            );
            l1.forEach((p, i) =>
              S.link(S.sC(...p, 36, 5), S.sC(...l2[Math.floor(i / 2)], 54, 5), { w: 7, q: q(1), id: "y" + i }),
            );
            l0.forEach((p, i) =>
              S.circ(
                ...p,
                24 * S.back(S.q(1, 0.4, 0.3 + i * 0.05)),
                [P.yellow, P.orange, P.sky, P.blue][Math.floor(i / 3)],
                P.ink,
                5,
              ),
            );
            l1.forEach((p, i) => S.circ(...p, 36 * S.back(q(0)), [P.yellow, P.orange, P.sky, P.blue][i], P.ink, 5));
            l2.forEach((p, i) => S.circ(...p, 54 * S.back(q(1)), [P.orange, P.blue][i], P.ink, 6));
            S.pill("French", 410, 285, { size: 38, fill: P.ink, q: S.q("b", 0.5, 4.6) });
            S.pill("Dutch", 938, 285, { size: 38, fill: P.ink, q: S.q("b", 0.5, 5.2) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Phase one: each node moves to the group that raises Q the most",
            "Phase two: each group shrinks into one node. Then repeat",
            "It is greedy and fast, and it shows groups inside groups",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]In phase one, each node moves to the group that raises Q the most. [b]In phase two, each group shrinks into one node, and then we repeat. [c]It is greedy and fast, and it shows groups inside groups.",
          ],
        },
      ],
    };
  })(),
);
