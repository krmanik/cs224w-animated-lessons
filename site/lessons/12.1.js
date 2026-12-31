(window.BUILD=window.BUILD||{})["12.1"]={"say":["Look closely at a big network, and you find small patterns, again and again. A triangle here. A square there. These patterns are like building blocks. Two networks with the same blocks often do the same kind of job.","How do you cut a piece out of a graph? There are two ways. Pick some nodes, and keep all the edges between them. This is a node induced subgraph. Chemists use it, because a group of atoms comes with all its bonds.","Or pick some edges, and keep the nodes at their ends. This is an edge induced subgraph. It fits knowledge graphs, where each edge is a fact.","When do two graphs have the same shape? When you can match their nodes one to one, so that all the edges match too. Watch: A goes to X, B goes to Y, and so on. After moving the nodes, it is the same picture. This is called graph isomorphism.","The harder question is: does this small graph hide somewhere inside that big one? This is subgraph isomorphism. In general, it is a very hard problem. The word for that is NP-hard. The work can explode as the graphs grow.","A motif is a small pattern with three properties. It is a pattern: a small piece, cut out by nodes. It is recurring: you find it many times. And it is significant: you find it more often than you would by pure chance.","The third one is the interesting one.","Here are three famous ones. In networks of brain cells, we often see this triangle: one cell talks to a second, and both talk to a third. It is a feed forward loop, and it helps to filter out noise.","In food webs, we often see two ways that end at the same place. A hunter eats two kinds of animals, and both of them eat the same plant. That is a parallel loop.","And in networks of genes, one gene often controls several others. That is a single input module.","First, count. That is trickier than it sounds. Here is a star with ten arms. How often does a small star with three arms fit inside? You can choose three of the ten arms in one hundred twenty ways!","So one single star would dominate the whole count. A fairer way is to fix one node, the anchor. For how many nodes can this node be the center? Only for one. So the count is one.","Now we need something to compare with: random graphs. The simplest kind: take the nodes, and flip a coin for every pair. But real graphs have a few hubs, and coins do not make hubs.","A better way is to keep the degree of each node. Take the real graph, pick two edges at random, and swap their ends. Do that many times. The connections are random now, but every node still has as many links as before.","Now compare. Count the pattern in the real graph. Subtract the average count in the random graphs. Divide by the standard deviation, which says how much that count usually varies. This is called the Z score.","For example: forty in the real graph, ten on average by chance, and a usual spread of five. That gives thirty divided by five, a Z score of six. That is very unusual, so it is a motif. A negative score means that the pattern is avoided. That is called an anti motif.","Do this for every small pattern, and you get a list of scores. Scale the list to length one, so that you can compare big and small networks. This is the significance profile.","It works like a fingerprint. In this sketch, networks from the same field look alike: two gene networks share a profile, and social networks share a different one. For example, triangles are common among friends.","Three things to remember. A motif is a small pattern that appears more often than by chance. Compare with random graphs that keep the degree of every node. The Z score says how unusual the pattern is."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.3581],["b",0,0.5116]],"g1":0},{"g0":1,"cues":[["a",1,0.277],["w1",1,0.5305],["b",2,0],["w2",2,0.3857]],"g1":2},{"g0":3,"cues":[["a",3,0.4813],["w1",3,0.8631],["b",4,0],["w2",4,0.3694],["w3",4,0.6802]],"g1":4},{"g0":5,"cues":[["w1",5,0],["a",5,0.2304],["b",5,0.4608],["c",5,0.6498]],"g1":6},{"g0":7,"cues":[["a",7,0.1414],["b",8,0],["c",9,0]],"g1":9},{"g0":10,"cues":[["w1",10,0],["a",10,0.2386],["b",11,0],["w2",11,0.2865]],"g1":11},{"g0":12,"cues":[["a",12,0.2983],["b",13,0],["w1",13,0.3211],["c",13,0.5367]],"g1":13},{"g0":14,"cues":[["a",14,0.0628],["b",14,0.2415],["c",14,0.4783],["w1",14,0.8696],["d",15,0],["w2",15,0.891]],"g1":15},{"g0":16,"cues":[["a",16,0.3621],["w1",16,0.8103],["b",17,0]],"g1":17},{"g0":18,"cues":[["a",18,0.13],["b",18,0.465],["c",18,0.78]],"g1":18}],"glyphs":["M58 8Q58 23 64 35Q64 36 329 334T596 635L586 637Q575 637 512 637H500H476Q442 637 420 635T365 624T311 598T266 548T228 469Q227 466 226 463T224 458T223 453T222 450L221 448Q218 443 202 443Q185 443 182 453L214 561Q228 606 241 651Q249 679 253 681Q256 683 487 683H718Q723 678 723 675Q723 673 717 649Q189 54 188 52L185 49H274Q369 50 377 51Q452 60 500 100T579 247Q587 272 590 277T603 282H607Q628 282 628 271Q547 5 541 2Q538 0 300 0H124Q58 0 58 8Z","M184 600Q184 624 203 642T247 661Q265 661 277 649T290 619Q290 596 270 577T226 557Q211 557 198 567T184 600ZM21 287Q21 295 30 318T54 369T98 420T158 442Q197 442 223 419T250 357Q250 340 236 301T196 196T154 83Q149 61 149 51Q149 26 166 26Q175 26 185 29T208 43T235 78T260 137Q263 149 265 151T282 153Q302 153 302 143Q302 135 293 112T268 61T223 11T161 -11Q129 -11 102 10T74 74Q74 91 79 106T122 220Q160 321 166 341T173 380Q173 404 156 404H154Q124 404 99 371T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M234 637Q231 637 226 637Q201 637 196 638T191 649Q191 676 202 682Q204 683 299 683Q376 683 387 683T401 677Q612 181 616 168L670 381Q723 592 723 606Q723 633 659 637Q635 637 635 648Q635 650 637 660Q641 676 643 679T653 683Q656 683 684 682T767 680Q817 680 843 681T873 682Q888 682 888 672Q888 650 880 642Q878 637 858 637Q787 633 769 597L620 7Q618 0 599 0Q585 0 582 2Q579 5 453 305L326 604L261 344Q196 88 196 79Q201 46 268 46H278Q284 41 284 38T282 19Q278 6 272 0H259Q228 2 151 2Q123 2 100 2T63 2T46 1Q31 1 31 10Q31 14 34 26T39 40Q41 46 62 46Q130 49 150 85Q154 91 221 362L289 634Q287 635 234 637Z","M36 46H50Q89 46 97 60V68Q97 77 97 91T98 122T98 161T98 203Q98 234 98 269T98 328L97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 60 434T96 436Q112 437 131 438T160 441T171 442H174V373Q213 441 271 441H277Q322 441 343 419T364 373Q364 352 351 337T313 322Q288 322 276 338T263 372Q263 381 265 388T270 400T273 405Q271 407 250 401Q234 393 226 386Q179 341 179 207V154Q179 141 179 127T179 101T180 81T180 66V61Q181 59 183 57T188 54T193 51T200 49T207 48T216 47T225 47T235 46T245 46H276V0H267Q249 3 140 3Q37 3 28 0H20V46H36Z","M28 218Q28 273 48 318T98 391T163 433T229 448Q282 448 320 430T378 380T406 316T415 245Q415 238 408 231H126V216Q126 68 226 36Q246 30 270 30Q312 30 342 62Q359 79 369 104L379 128Q382 131 395 131H398Q415 131 415 121Q415 117 412 108Q393 53 349 21T250 -11Q155 -11 92 58T28 218ZM333 275Q322 403 238 411H236Q228 411 220 410T195 402T166 381T143 340T127 274V267H333V275Z","M137 305T115 305T78 320T63 359Q63 394 97 421T218 448Q291 448 336 416T396 340Q401 326 401 309T402 194V124Q402 76 407 58T428 40Q443 40 448 56T453 109V145H493V106Q492 66 490 59Q481 29 455 12T400 -6T353 12T329 54V58L327 55Q325 52 322 49T314 40T302 29T287 17T269 6T247 -2T221 -8T190 -11Q130 -11 82 20T34 107Q34 128 41 147T68 188T116 225T194 253T304 268H318V290Q318 324 312 340Q290 411 215 411Q197 411 181 410T156 406T148 403Q170 388 170 359Q170 334 154 320ZM126 106Q126 75 150 51T209 26Q247 26 276 49T315 109Q317 116 318 175Q318 233 317 233Q309 233 296 232T251 223T193 203T147 166T126 106Z","M42 46H56Q95 46 103 60V68Q103 77 103 91T103 124T104 167T104 217T104 272T104 329Q104 366 104 407T104 482T104 542T103 586T103 603Q100 622 89 628T44 637H26V660Q26 683 28 683L38 684Q48 685 67 686T104 688Q121 689 141 690T171 693T182 694H185V379Q185 62 186 60Q190 52 198 49Q219 46 247 46H263V0H255L232 1Q209 2 183 2T145 3T107 3T57 1L34 0H26V46H42Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M0 248V285H499V248H0Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M376 495Q376 511 376 535T377 568Q377 613 367 624T316 637H298V660Q298 683 300 683L310 684Q320 685 339 686T376 688Q393 689 413 690T443 693T454 694H457V390Q457 84 458 81Q461 61 472 55T517 46H535V0Q533 0 459 -5T380 -11H373V44L365 37Q307 -11 235 -11Q158 -11 96 50T34 215Q34 315 97 378T244 442Q319 442 376 393V495ZM373 342Q328 405 260 405Q211 405 173 369Q146 341 139 305T131 211Q131 155 138 120T173 59Q203 26 251 26Q322 26 373 103V342Z","M295 316Q295 356 268 385T190 414Q154 414 128 401Q98 382 98 349Q97 344 98 336T114 312T157 287Q175 282 201 278T245 269T277 256Q294 248 310 236T342 195T359 133Q359 71 321 31T198 -10H190Q138 -10 94 26L86 19L77 10Q71 4 65 -1L54 -11H46H42Q39 -11 33 -5V74V132Q33 153 35 157T45 162H54Q66 162 70 158T75 146T82 119T101 77Q136 26 198 26Q295 26 295 104Q295 133 277 151Q257 175 194 187T111 210Q75 227 54 256T33 318Q33 357 50 384T93 424T143 442T187 447H198Q238 447 268 432L283 424L292 431Q302 440 314 448H322H326Q329 448 335 442V310L329 304H301Q295 310 295 316Z","M27 422Q80 426 109 478T141 600V615H181V431H316V385H181V241Q182 116 182 100T189 68Q203 29 238 29Q282 29 292 100Q293 108 293 146V181H333V146V134Q333 57 291 17Q264 -10 221 -10Q187 -10 162 2T124 33T105 68T98 100Q97 107 97 248V385H18V422H27Z","M152 251Q152 646 388 850H416Q422 844 422 841Q422 837 403 816T357 753T302 649T255 482T236 250Q236 124 255 19T301 -147T356 -251T403 -315T422 -340Q422 -343 416 -349H388Q359 -325 332 -296T271 -213T212 -97T170 56T152 251Z","M305 251Q305 -145 69 -349H56Q43 -349 39 -347T35 -338Q37 -333 60 -307T108 -239T160 -136T204 27T221 250T204 473T160 636T108 740T60 807T35 839Q35 850 50 850H56H69Q197 743 256 566Q305 425 305 251Z"],"math":{"z":{"w":9.839,"h":1.978,"d":1.162,"p":[[0,1,1,0,0,1,0,0,723],[1,0.707,0.707,716,-150,1,0,0,302],[2,1,1,1566,0,2,0,0,722],[3,1,1,3120,760,3,0,0,888],[4,0.707,0.707,4095,1123,3,0,0,364],[5,0.707,0.707,4372,1123,3,0,0,415],[6,0.707,0.707,4686,1123,3,0,0,493],[7,0.707,0.707,5039,1123,3,0,0,263],[1,0.707,0.707,3956,468,3,0,0,302],[8,1,1,5786,760,2,0,0,694],[3,1,1,7065,760,4,0,0,888],[9,2.664,1,7065,1375,4,0,0,499],[4,0.707,0.707,8152,1487,4,0,0,364],[6,0.707,0.707,8430,1487,4,0,0,493],[10,0.707,0.707,8783,1487,4,0,0,542],[11,0.707,0.707,9176,1487,4,0,0,535],[1,0.707,0.707,7986,513,4,0,0,302],[12,1,1,4021,-812,5,0,0,359],[13,1,1,4415,-812,5,0,0,333],[11,1,1,4804,-812,5,0,0,535],[14,1,1,5360,-813,5,0,0,422],[3,1,1,5818,-812,5,0,0,888],[4,0.707,0.707,6793,-451,5,0,0,364],[6,0.707,0.707,7070,-451,5,0,0,493],[10,0.707,0.707,7424,-451,5,0,0,542],[11,0.707,0.707,7817,-451,5,0,0,535],[1,0.707,0.707,6654,-1106,5,0,0,302],[15,1,1,8260,-813,5,0,0,305],[-1,1,1,3020,220,0,6700,60,6700]],"b":{"0":[3020,220,9720,280],"1":[58,-158,930,683],"2":[1622,133,6480,1030],"3":[3151,460,5225,1614],"4":[7065,505,9554,1978],"5":[4054,-1162,8565,40],"all":[58,-1162,9720,1978]}},"$0":{"w":2.167,"h":0.904,"d":0.255,"p":[[3,1,1,0,0,0,0,0,888],[4,0.707,0.707,975,413,0,0,0,364],[5,0.707,0.707,1252,413,0,0,0,415],[6,0.707,0.707,1566,413,0,0,0,493],[7,0.707,0.707,1920,413,0,0,0,263],[1,0.707,0.707,836,-247,0,0,0,302]],"b":{"0":[31,-255,2106,904],"all":[31,-255,2106,904]}},"$1":{"w":2.555,"h":1.218,"d":0.255,"p":[[3,1,1,0,0,0,0,0,888],[9,2.664,1,0,615,0,0,0,499],[4,0.707,0.707,1088,727,0,0,0,364],[6,0.707,0.707,1365,727,0,0,0,493],[10,0.707,0.707,1719,727,0,0,0,542],[11,0.707,0.707,2112,727,0,0,0,535],[1,0.707,0.707,921,-247,0,0,0,302]],"b":{"0":[0,-255,2490,1218],"all":[0,-255,2490,1218]}},"$2":{"w":1.339,"h":0.694,"d":0.011,"p":[[12,1,1,0,0,0,0,0,359],[13,1,1,394,0,0,0,0,333],[11,1,1,783,0,0,0,0,535]],"b":{"0":[33,-11,1318,694],"all":[33,-11,1318,694]}},"$3":{"w":1.01,"h":0.683,"d":0.158,"p":[[0,1,1,0,0,0,0,0,723],[1,0.707,0.707,716,-150,0,0,0,302]],"b":{"0":[58,-158,930,683],"all":[58,-158,930,683]}}},"symbols":[{"m":"$0","say":"N real","mean":"how often pattern i appears in the real graph","col":"#2456F5"},{"m":"$1","say":"average N random","mean":"how often it appears in random graphs, on average","col":"#D42A68"},{"m":"$2","say":"standard deviation","mean":"how much that number usually varies","col":"#7A45E6"},{"m":"$3","say":"Z","mean":"how unusual the real count is. Zero means: nothing special","col":"#E0480E"}],"words":[{"word":"node-induced subgraph","mean":"some nodes, and all the edges between them"},{"word":"edge-induced subgraph","mean":"some edges, and the nodes at their ends"},{"word":"graph isomorphism","mean":"two graphs have the same shape"},{"word":"subgraph isomorphism","mean":"a small graph hides somewhere inside a big one"},{"word":"NP-hard","mean":"so hard that nobody knows a fast way that always works"},{"word":"motif","mean":"a small pattern that appears more often than by chance"},{"word":"feed-forward loop","mean":"A leads to B and to C, and B leads to C"},{"word":"parallel loop","mean":"two ways from one node to another"},{"word":"single-input module","mean":"one node controls several others"},{"word":"frequency","mean":"how often a pattern appears"},{"word":"anchor","mean":"a fixed node of the pattern, so that we count nodes, not all ways"},{"word":"Erdős–Rényi graph","mean":"a random graph where a coin decides about every pair"},{"word":"configuration model","mean":"a random graph where every node keeps its degree"},{"word":"rewiring","mean":"swap the ends of two edges, many times"},{"word":"standard deviation","mean":"how much a number usually varies"},{"word":"Z-score","mean":"how many usual spreads a count lies above the average"},{"word":"anti-motif","mean":"a pattern that appears less often than by chance"},{"word":"significance profile","mean":"the Z-scores of all patterns, scaled to length one"}]};
LESSON(
  (() => {
    return {
      id: "12.1",
      tex: {
        z: "\\t1{Z_i}\\;\\t2{=}\\;\\frac{\\t3{N_i^{\\mathrm{real}}}\\;\\t2{-}\\;\\t4{\\overline{N}_i^{\\,\\mathrm{rand}}}}{\\t5{\\mathrm{std}\\big(N_i^{\\mathrm{rand}}\\big)}}",
      },
      symbols: [
        {
          tex: "N_i^{\\mathrm{real}}",
          col: "#2456F5",
          say: "N real",
          mean: "how often pattern i appears in the real graph",
        },
        {
          tex: "\\overline{N}_i^{\\,\\mathrm{rand}}",
          col: "#D42A68",
          say: "average N random",
          mean: "how often it appears in random graphs, on average",
        },
        {
          tex: "\\mathrm{std}",
          col: "#7A45E6",
          say: "standard deviation",
          mean: "how much that number usually varies",
        },
        { tex: "Z_i", col: "#E0480E", say: "Z", mean: "how unusual the real count is. Zero means: nothing special" },
      ],
      scenes: [
        {
          name: "Small patterns",
          bg: "pink",
          open: { n: "12.1", t: "The building|*blocks*", sub: "Small patterns that say a lot", size: 134 },
          dot: [985, 720, 0.8],
          say: [
            "Look closely at a big network, and you find small patterns, again and again. [a]A triangle here. A square there. [b]These patterns are like building blocks. Two networks with the same blocks often do the same kind of job.",
          ],
          draw(S) {
            const { P } = S,
              N = {
                a: [1090, 280, ""],
                b: [1240, 230, ""],
                c: [1200, 390, ""],
                d: [1370, 340, ""],
                e: [1470, 480, ""],
                f: [1330, 560, ""],
                g: [1160, 560, ""],
                h: [1450, 660, ""],
              };
            const a = S.q("a", 0.5, 0.4),
              b = S.q("a", 0.5, 1.8);
            S.net(N, "a-b a-c b-c c-d b-d d-e d-f e-f f-g c-g f-h e-h", {
              r: 44,
              col: (k) =>
                "abc".includes(k)
                  ? S.mix(P.cream, P.yellow, a)
                  : "defh".includes(k) && k !== "d"
                    ? S.mix(P.cream, P.lilac, b)
                    : P.cream,
              hl: { "a-b": a, "a-c": a, "b-c": a, "c-g": b, "f-g": b, "d-f": b, "c-d": b },
              hc: {
                "a-b": P.yellow,
                "a-c": P.yellow,
                "b-c": P.yellow,
                "c-g": P.blue,
                "f-g": P.blue,
                "d-f": P.blue,
                "c-d": P.blue,
              },
            });
          },
        },
        {
          name: "Two ways to cut",
          bg: "yellow",
          t: "Two ways to *cut out a piece*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "node-induced subgraph", "some nodes, and all the edges between them"],
            ["w2", "edge-induced subgraph", "some edges, and the nodes at their ends"],
          ],
          say: [
            "How do you cut a piece out of a graph? There are two ways. [a]Pick some nodes, and keep all the edges between them. [w1]This is a node induced subgraph. Chemists use it, because a group of atoms comes with all its bonds.",
            "[b]Or pick some edges, and keep the nodes at their ends. [w2]This is an edge induced subgraph. It fits knowledge graphs, where each edge is a fact.",
          ],
          draw(S) {
            const { P } = S,
              g = (sel, he, c) => {
                const N = [
                    [-150, -70],
                    [0, -100],
                    [150, -60],
                    [-100, 70],
                    [70, 70],
                  ],
                  E = [
                    [0, 1],
                    [1, 2],
                    [0, 3],
                    [1, 3],
                    [3, 4],
                    [1, 4],
                    [2, 4],
                  ];
                E.forEach(([a, b], i) =>
                  S.link(S.sC(...N[a], 30, 5), S.sC(...N[b], 30, 5), {
                    w: he.includes(i) ? 13 : 5,
                    col: he.includes(i) ? c : P.mg,
                  }),
                );
                N.forEach((p, i) => S.circ(...p, 30, sel.includes(i) ? c : "#EFEAF6", P.ink, 5));
              };
            S.side(
              [
                ["a", "by nodes", "keep every edge between them", P.white, () => g([1, 3, 4], [3, 4, 5], P.orange)],
                ["b", "by edges", "keep only the edges you picked", P.white, () => g([1, 3, 4], [3, 4], P.blue)],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 50 },
            );
          },
        },
        {
          name: "Same shape?",
          bg: "blue",
          t: "Is it *the same shape?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "graph isomorphism", "two graphs have the same shape"],
            ["w2", "subgraph isomorphism", "a small graph hides somewhere inside a big one"],
            ["w3", "NP-hard", "so hard that nobody knows a fast way that always works"],
          ],
          say: [
            "When do two graphs have the same shape? When you can match their nodes one to one, so that all the edges match too. [a]Watch: A goes to X, B goes to Y, and so on. After moving the nodes, it is the same picture. [w1]This is called graph isomorphism.",
            "[b]The harder question is: does this small graph hide somewhere inside that big one? [w2]This is subgraph isomorphism. In general, it is a very hard problem. [w3]The word for that is {NP-hard|N P hard}. The work can explode as the graphs grow.",
          ],
          draw(S) {
            const { P } = S,
              m = S.io(S.e("a", 3) / 2.4),
              A = { A: [230, 330], B: [560, 330], C: [230, 650], D: [560, 650] },
              T = { A: [1010, 285], B: [1230, 460], C: [1010, 635], D: [790, 460] },
              E = "A-B B-D D-C C-A A-D".split(" "),
              cross = { A: [230, 330], B: [560, 650], C: [560, 330], D: [230, 650] };
            const C = { A: P.yellow, B: P.pink, C: P.sky, D: P.lilac };
            const N1 = {},
              N2 = {};
            for (const k in A) {
              N1[k] = [S.lerp(cross[k][0], T[k][0] - 600, m), S.lerp(cross[k][1], T[k][1], m), k];
              N2[{ A: "X", B: "Y", C: "Z", D: "W" }[k]] = [...T[k], { A: "X", B: "Y", C: "Z", D: "W" }[k]];
            }
            const mp = { A: "X", B: "Y", C: "Z", D: "W" };
            S.net(N1, E.join(" "), { r: 54, col: C, id: "g1" });
            S.net(
              N2,
              E.map((e) =>
                e
                  .split("-")
                  .map((k) => mp[k])
                  .join("-"),
              ).join(" "),
              { r: 54, col: { X: P.yellow, Y: P.pink, Z: P.sky, W: P.lilac }, id: "g2" },
            );
            S.pill("the same shape", 600, 756, { size: 42, fill: P.ink, q: S.q("a", 0.5, 5.6) * (1 - S.q("b", 0.3)) });
            S.pill("finding a small one inside a big one: very hard", 640, 756, {
              size: 36,
              fill: P.mp,
              q: S.q("b", 0.5, 2),
            });
          },
        },
        {
          name: "What is a motif?",
          bg: "pink",
          t: "What is a *motif?*",
          dot: [800, 790, 0.5],
          chips: [["w1", "motif", "a small pattern that appears more often than by chance"]],
          say: [
            "[w1]A motif is a small pattern with three properties. [a]It is a pattern: a small piece, cut out by nodes. [b]It is recurring: you find it many times. [c]And it is significant: you find it more often than you would by pure chance.",
            "The third one is the interesting one.",
          ],
          draw(S) {
            const { P } = S,
              tri = (x, y, s, c) => {
                const p = [
                  [x, y - s],
                  [x - s * 0.95, y + s * 0.7],
                  [x + s * 0.95, y + s * 0.7],
                ];
                [
                  [0, 1],
                  [1, 2],
                  [0, 2],
                ].forEach(([a, b]) =>
                  S.link(S.sC(...p[a], s * 0.34, 5), S.sC(...p[b], s * 0.34, 5), { w: Math.max(4, s * 0.1) }),
                );
                p.forEach((q) => S.circ(...q, s * 0.34, c, P.ink, 5));
              };
            S.side(
              [
                ["a", "a pattern", "small and connected", P.white, () => tri(0, 5, 85, P.yellow)],
                [
                  "b",
                  "recurring",
                  "found many times",
                  P.white,
                  () =>
                    [
                      [-110, -55],
                      [10, -75],
                      [125, -45],
                      [-70, 60],
                      [60, 50],
                    ].forEach((p, i) => tri(...p, 40, [P.yellow, P.orange][i % 2])),
                ],
                [
                  "c",
                  "significant",
                  "more than by chance",
                  P.white,
                  () => {
                    S.rr(-90, -90, 70, 180, 14);
                    S.fill(P.orange, P.ink, 6);
                    S.rr(20, 45, 70, 45, 14);
                    S.fill(P.mg, P.ink, 6);
                    S.lab("real", -55, 115, { size: 28 });
                    S.lab("chance", 55, 115, { size: 28 });
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Three famous motifs",
          bg: "yellow",
          t: "Three *famous* motifs",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "feed-forward loop", "A leads to B and to C, and B leads to C"],
            ["b", "parallel loop", "two ways from one node to another"],
            ["c", "single-input module", "one node controls several others"],
          ],
          say: [
            "Here are three famous ones. [a]In networks of brain cells, we often see this triangle: one cell talks to a second, and both talk to a third. It is a feed forward loop, and it helps to filter out noise.",
            "[b]In food webs, we often see two ways that end at the same place. A hunter eats two kinds of animals, and both of them eat the same plant. That is a parallel loop.",
            "[c]And in networks of genes, one gene often controls several others. That is a single input module.",
          ],
          draw(S) {
            const { P } = S,
              net = (N, E, cue, c) =>
                S.net(Object.fromEntries(Object.entries(N).map(([k, p]) => [k, [...p, ""]])), E, {
                  at: cue,
                  d: 0.1,
                  r: 36,
                  w: 7,
                  col: c,
                });
            S.side(
              [
                [
                  "a",
                  "Feed-forward loop",
                  "brain cells and genes",
                  P.white,
                  () => net({ a: [-110, -80], b: [110, -80], c: [0, 95] }, "a>b a>c b>c", "a", P.sky),
                ],
                [
                  "b",
                  "Parallel loop",
                  "food webs",
                  P.white,
                  () => net({ a: [0, -115], b: [-110, 0], c: [110, 0], d: [0, 115] }, "a>b a>c b>d c>d", "b", P.pink),
                ],
                [
                  "c",
                  "Single-input module",
                  "networks of genes",
                  P.white,
                  () => net({ a: [0, -100], b: [-140, 80], c: [0, 95], d: [140, 80] }, "a>b a>c a>d", "c", P.lilac),
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "How to count",
          bg: "paper",
          t: [[1, "How many times *is it there?*"]],
          dot: [1410, 700, 0.75],
          chips: [
            ["w1", "frequency", "how often a pattern appears"],
            ["w2", "anchor", "a fixed node of the pattern, so that we count nodes, not all ways"],
          ],
          say: [
            "[w1]First, count. That is trickier than it sounds. [a]Here is a star with ten arms. How often does a small star with three arms fit inside? You can choose three of the ten arms in one hundred twenty ways!",
            "[b]So one single star would dominate the whole count. [w2]A fairer way is to fix one node, the anchor. For how many nodes can this node be the center? Only for one. So the count is one.",
          ],
          draw(S) {
            const { P } = S,
              n = 10,
              N = { v: [480, 490, ""] },
              E = [];
            for (let i = 0; i < n; i++) {
              const a = -S.PI / 2 + (i * S.PI * 2) / n;
              N["u" + i] = [480 + Math.cos(a) * 265, 490 + Math.sin(a) * 235, ""];
              E.push("v-u" + i);
            }
            const T = [
                [0, 1, 2],
                [2, 5, 8],
                [1, 4, 7],
                [3, 4, 5],
                [0, 6, 9],
                [2, 3, 7],
                [1, 5, 9],
                [0, 4, 8],
              ],
              k = S.on("a", 1.5) && !S.on("b", 0.4) ? Math.floor(S.e("a", 1.5) / 0.85) % 8 : -1,
              f = k >= 0 ? S.cl(Math.sin(((S.e("a", 1.5) / 0.85) % 1) * S.PI) * 2.2) * (1 - S.q("b", 0.4)) : 0;
            S.net(N, E.join(" "), {
              r: 36,
              rr: { v: 58 },
              col: (u) => (u === "v" ? P.orange : S.mix(P.sky, P.yellow, k >= 0 && T[k].includes(+u.slice(1)) ? f : 0)),
              hl: Object.fromEntries(E.map((e, i) => [e, k >= 0 && T[k].includes(i) ? f : 0])),
              ring: { v: [P.ink, S.q("b", 0.4, 2)] },
            });
            S.net({ p: [1130, 330, ""], x: [1010, 430, ""], y: [1130, 460, ""], z: [1250, 430, ""] }, "p-x p-y p-z", {
              r: 32,
              col: { p: P.orange, x: P.yellow, y: P.yellow, z: P.yellow },
              id: "sm",
            });
            S.pill("120 ways", 1130, 580, { size: 48, fill: P.mp, q: S.q("a", 0.5, 8.5) });
            S.pill("with an anchor: 1", 1130, 680, { size: 42, fill: P.blue, q: S.q("b", 0.5, 8) });
          },
        },
        {
          name: "What is chance?",
          bg: "lilac",
          t: "What would *chance* do?",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "Erdős–Rényi graph", "a random graph where a coin decides about every pair"],
            ["b", "configuration model", "a random graph where every node keeps its degree"],
            ["w1", "rewiring", "swap the ends of two edges, many times"],
          ],
          say: [
            "Now we need something to compare with: random graphs. [a]The simplest kind: take the nodes, and flip a coin for every pair. But real graphs have a few hubs, and coins do not make hubs.",
            "[b]A better way is to keep the degree of each node. Take the real graph, [w1]pick two edges at random, and swap their ends. [c]Do that many times. The connections are random now, but every node still has as many links as before.",
          ],
          draw(S) {
            const { P } = S,
              sw = S.io(S.e("b", 5) / 1.2),
              N = {
                a: [260, 320, ""],
                b: [260, 640, ""],
                c: [520, 480, ""],
                d: [800, 320, ""],
                e: [800, 640, ""],
                f: [1040, 480, ""],
              };
            const deg = { a: 2, b: 2, c: 3, d: 2, e: 2, f: 1 };
            S.net(N, "a-b b-c c-e d-e", { r: 52, col: P.yellow });
            const h = S.win(["b", 3], null);
            [
              ["a", "c", "f"],
              ["d", "f", "c"],
            ].forEach(([s, t1, t2], i) => {
              const p = [S.lerp(N[t1][0], N[t2][0], sw), S.lerp(N[t1][1], N[t2][1], sw)];
              S.link(
                S.sC(N[s][0], N[s][1], 52, 6),
                sw > 0.02 && sw < 0.98
                  ? { x: p[0], y: p[1], w: 4, h: 4, rad: 2 }
                  : S.sC(sw < 0.5 ? N[t1][0] : N[t2][0], sw < 0.5 ? N[t1][1] : N[t2][1], 52, 6),
                { w: S.lerp(9, 14, h), col: S.mix(P.ink, [P.orange, P.blue][i], h), q: S.q(1, 0.5, 0.6), id: "sw" + i },
              );
            });
            for (const k in N) S.circ(N[k][0], N[k][1], 52 * S.back(S.q(1, 0.4, 0.3)), P.yellow, P.ink, 6);
            const D = { a: 2, b: 2, c: 3, d: 2, e: 2, f: 1 };
            for (const k in D)
              S.txt(String(D[k]), N[k][0], N[k][1] + 2, { size: 46 * S.q("b", 0.4, 1.4) + 0.1, f: S.F.h });
            S.pill("the degrees stay the same", 650, 745, { size: 40, fill: P.ink, q: S.q("c", 0.5, 2) });
          },
        },
        {
          name: "The score",
          bg: "blue",
          t: "How *unusual* is it?",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["c", "standard deviation", "how much a number usually varies"],
            ["w1", "Z-score", "how many usual spreads a count lies above the average"],
            ["w2", "anti-motif", "a pattern that appears less often than by chance"],
          ],
          say: [
            "Now compare. [a]Count the pattern in the real graph. [b]Subtract the average count in the random graphs. [c]Divide by the standard deviation, which says how much that count usually varies. [w1]This is called the Z score.",
            "[d]For example: forty in the real graph, ten on average by chance, and a usual spread of five. That gives thirty divided by five, a Z score of six. That is very unusual, so it is a motif. A negative score means that the pattern is avoided. [w2]That is called an anti motif.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("z", {
              x: 740,
              y: S.lerp(430, 395, u),
              z: S.lerp(135, 96, u),
              ly: S.lerp(690, 580, u),
              cols: { 1: P.mo, 3: P.mb, 4: P.mp, 5: P.ml },
              st: [
                ["a", [3], "count it in the real graph", P.blue],
                ["b", [4], "the count by chance", P.mp],
                ["c", [5], "the usual spread", P.ml],
                ["d", null],
              ],
            });
            S.lab("(40 − 10) ÷ 5  =", 620, 680, { size: 58, q: S.q("d", 0.5, 3) });
            S.pill("6", 905, 680, { size: 64, q: S.q("d", 0.5, 8) });
          },
        },
        {
          name: "A fingerprint",
          bg: "yellow",
          t: "A *fingerprint* for networks",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "significance profile", "the Z-scores of all patterns, scaled to length one"]],
          say: [
            "Do this for every small pattern, and you get a list of scores. [a]Scale the list to length one, so that you can compare big and small networks. [w1]This is the significance profile.",
            "[b]It works like a fingerprint. In this sketch, networks from the same field look alike: two gene networks share a profile, and social networks share a different one. For example, triangles are common among friends.",
          ],
          draw(S) {
            const { P } = S,
              A = [0.1, 0.15, 0.55, -0.35, -0.5, 0.45, 0.2],
              B = [0.08, 0.2, 0.5, -0.4, -0.45, 0.5, 0.15],
              C = [-0.4, -0.35, 0.1, 0.3, 0.45, -0.2, 0.55],
              y0 = 490,
              X = (i) => 210 + i * 150;
            S.poly(
              [
                [150, y0],
                [1160, y0],
              ],
              { w: 6, col: P.mg, q: S.q(1, 0.5, 0.4) },
            );
            const L = (v, col, q) => {
              S.poly(
                v.map((z, i) => [X(i), y0 - z * 330]),
                { col, w: 11, q },
              );
              v.forEach((z, i) => {
                const k = S.cl(q * 7 - i);
                S.circ(X(i), y0 - z * 330, 15 * S.back(k), col, P.ink, 5);
              });
            };
            L(C, P.pink, S.q("b", 1, 5));
            L(A, P.blue, S.q(1, 1, 2));
            L(B, P.sky, S.q("b", 1, 2));
            S.pill("gene network 1", 1320, 310, { size: 32, fill: P.blue, q: S.q(1, 0.4, 2.6) });
            S.pill("gene network 2", 1320, 390, { size: 32, fill: P.sky, q: S.q("b", 0.4, 2.6) });
            S.pill("social network", 1320, 470, { size: 32, fill: P.pink, q: S.q("b", 0.4, 5.6) });
            S.lab("seven small patterns (a sketch)", 650, 760, { size: 36, col: P.mg, q: S.q(1, 0.5, 2) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A motif is a small pattern that appears more often than by chance",
            "Compare with random graphs that keep every degree",
            "The Z score says how unusual it is",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A motif is a small pattern that appears more often than by chance. [b]Compare with random graphs that keep the degree of every node. [c]The Z score says how unusual the pattern is.",
          ],
        },
      ],
    };
  })(),
);
