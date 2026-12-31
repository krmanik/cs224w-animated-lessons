(window.BUILD=window.BUILD||{})["5.1"]={"say":["Imagine a payment network. A few people are known to be honest. A few are known cheats. And everybody else? Nobody knows.","Can we guess the missing labels, just by looking at who is connected to whom?","Here is the problem in general. Some nodes have a label, orange or blue. The gray ones do not. We want to find a label for every gray node.","This is called semi supervised node classification. Semi, because we know only a few of the answers. It is used to sort documents, to stop spam, and to find fraud.","Why should the neighbors tell us anything? Because the labels of connected nodes often go together. That is called correlation, and there are two reasons for it.","One: similar people connect. Runners know other runners. This is called homophily. Birds of a feather flock together.","Two: connected people become similar. Your friend keeps playing you a song, until you love it too. This is called influence.","Either way, neighbors carry a hint. If most of your neighbors are cheats, you are probably a cheat too. This is called guilt by association.","But one bad friend proves nothing!","True. So we never look at one neighbor alone. We weigh all of them, and we also look at the facts about the node itself.","So here is the plan, in three steps. It is called collective classification, because all the nodes are labeled together. Step one, the local classifier. Guess every label from the facts of the node alone. No network yet.","Step two, the relational classifier. Guess again, now looking at the labels of the neighbors.","Step three, collective inference. Repeat step two, again and again, so the hints travel through the network, until the labels stop changing.","We make one assumption, to keep things simple. To guess the label of a node, its direct neighbors are enough. Read the bar as: when we know.","Nodes further away still matter. But they reach you only through your neighbors, step by step, as we repeat. This is called a Markov assumption.","The next two lessons show three ways to do it.","Three things to remember. A few labels are known, and we want to guess the rest. Neighbors help, because similar people connect, and connected people become similar. So guess from the facts first, then look at the neighbors, and repeat."],"who":[0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.5289],["b",0,0.7273]],"g1":1},{"g0":2,"cues":[["a",2,0.2302],["b",2,0.5252],["c",3,0]],"g1":3},{"g0":4,"cues":[["w1",4,0.6211],["a",5,0],["w2",5,0.4872],["b",6,0],["w3",6,0.7984]],"g1":6},{"g0":7,"cues":[["a",7,0.2571],["w1",7,0.7429],["b",9,0.5667]],"g1":9},{"g0":10,"cues":[["w1",10,0.1682],["a",10,0.55],["b",11,0],["c",12,0]],"g1":12},{"g0":13,"cues":[["a",13,0.3357],["b",14,0],["w1",14,0.7569]],"g1":15},{"g0":16,"cues":[["a",16,0.1102],["b",16,0.3432],["c",16,0.7034]],"g1":16}],"glyphs":["M287 628Q287 635 230 637Q206 637 199 638T192 648Q192 649 194 659Q200 679 203 681T397 683Q587 682 600 680Q664 669 707 631T751 530Q751 453 685 389Q616 321 507 303Q500 302 402 301H307L277 182Q247 66 247 59Q247 55 248 54T255 50T272 48T305 46H336Q342 37 342 35Q342 19 335 5Q330 0 319 0Q316 0 282 1T182 2Q120 2 87 2T51 1Q33 1 33 11Q33 13 36 25Q40 41 44 43T67 46Q94 46 127 49Q141 52 146 61Q149 65 218 339T287 628ZM645 554Q645 567 643 575T634 597T609 619T560 635Q553 636 480 637Q463 637 445 637T416 636T404 636Q391 635 386 627Q384 621 367 550T332 412T314 344Q314 342 395 342H407H430Q542 342 590 392Q617 419 631 471T645 554Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M66 637Q54 637 49 637T39 638T32 641T30 647T33 664T42 682Q44 683 56 683Q104 680 165 680Q288 680 306 683H316Q322 677 322 674T320 656Q316 643 310 637H298Q242 637 242 624Q242 619 292 477T343 333L346 336Q350 340 358 349T379 373T411 410T454 461Q546 568 561 587T577 618Q577 634 545 637Q528 637 528 647Q528 649 530 661Q533 676 535 679T549 683Q551 683 578 682T657 680Q684 680 713 681T746 682Q763 682 763 673Q763 669 760 657T755 643Q753 637 734 637Q662 632 617 587Q608 578 477 424L348 273L322 169Q295 62 295 57Q295 46 363 46Q379 46 384 45T390 35Q390 33 388 23Q384 6 382 4T366 1Q361 1 324 1T232 2Q170 2 138 2T102 1Q84 1 84 9Q84 14 87 24Q88 27 89 30T90 35T91 39T93 42T96 44T101 45T107 45T116 46T129 46Q168 47 180 50T198 63Q201 68 227 171L252 274L129 623Q128 624 127 625T125 627T122 629T118 631T113 633T105 634T96 635T83 636T66 637Z","M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M139 -249H137Q125 -249 119 -235V251L120 737Q130 750 139 750Q152 750 159 735V-235Q151 -249 141 -249H139Z","M234 637Q231 637 226 637Q201 637 196 638T191 649Q191 676 202 682Q204 683 299 683Q376 683 387 683T401 677Q612 181 616 168L670 381Q723 592 723 606Q723 633 659 637Q635 637 635 648Q635 650 637 660Q641 676 643 679T653 683Q656 683 684 682T767 680Q817 680 843 681T873 682Q888 682 888 672Q888 650 880 642Q878 637 858 637Q787 633 769 597L620 7Q618 0 599 0Q585 0 582 2Q579 5 453 305L326 604L261 344Q196 88 196 79Q201 46 268 46H278Q284 41 284 38T282 19Q278 6 272 0H259Q228 2 151 2Q123 2 100 2T63 2T46 1Q31 1 31 10Q31 14 34 26T39 40Q41 46 62 46Q130 49 150 85Q154 91 221 362L289 634Q287 635 234 637Z","M33 157Q33 258 109 349T280 441Q331 441 370 392Q386 422 416 422Q429 422 439 414T449 394Q449 381 412 234T374 68Q374 43 381 35T402 26Q411 27 422 35Q443 55 463 131Q469 151 473 152Q475 153 483 153H487Q506 153 506 144Q506 138 501 117T481 63T449 13Q436 0 417 -8Q409 -10 393 -10Q359 -10 336 5T306 36L300 51Q299 52 296 50Q294 48 292 46Q233 -10 172 -10Q117 -10 75 30T33 157ZM351 328Q351 334 346 350T323 385T277 405Q242 405 210 374T160 293Q131 214 119 129Q119 126 119 118T118 106Q118 61 136 44T179 26Q217 26 254 59T298 110Q300 114 325 217T351 328Z","M73 647Q73 657 77 670T89 683Q90 683 161 688T234 694Q246 694 246 685T212 542Q204 508 195 472T180 418L176 399Q176 396 182 402Q231 442 283 442Q345 442 383 396T422 280Q422 169 343 79T173 -11Q123 -11 82 27T40 150V159Q40 180 48 217T97 414Q147 611 147 623T109 637Q104 637 101 637H96Q86 637 83 637T76 640T73 647ZM336 325V331Q336 405 275 405Q258 405 240 397T207 376T181 352T163 330L157 322L136 236Q114 150 114 114Q114 66 138 42Q154 26 178 26Q211 26 245 58Q270 81 285 114T318 219Q336 291 336 325Z"],"math":{"m":{"w":8.802,"h":0.75,"d":0.25,"p":[[0,1,1,0,0,1,0,0,751],[1,1,1,751,0,1,0,0,333],[2,1,1,1140,0,1,0,0,763],[3,0.707,0.707,1754,-150,1,0,0,467],[4,1,1,2147,0,1,0,0,294],[5,1,1,3092,0,2,0,0,722],[0,1,1,4426,0,1,0,0,751],[1,1,1,5177,0,1,0,0,333],[2,1,1,5566,0,1,0,0,763],[3,0.707,0.707,6180,-150,1,0,0,467],[6,1,1,6739,0,3,0,0,159],[7,1,1,7184,0,4,0,0,888],[3,0.707,0.707,8020,-150,4,0,0,467],[4,1,1,8413,0,1,0,0,294]],"b":{"1":[33,-250,8707,750],"2":[3148,133,3814,367],"3":[6858,-249,6898,750],"4":[7215,-158,8351,683],"all":[33,-250,8707,750]}},"$0":{"w":1.007,"h":0.683,"d":0.158,"p":[[2,1,1,0,0,0,0,0,763],[3,0.707,0.707,614,-150,0,0,0,467]],"b":{"0":[30,-158,944,683],"all":[30,-158,944,683]}},"$1":{"w":1.229,"h":0.683,"d":0.158,"p":[[7,1,1,0,0,0,0,0,888],[3,0.707,0.707,836,-150,0,0,0,467]],"b":{"0":[31,-158,1166,683],"all":[31,-158,1166,683]}},"$2":{"w":2.765,"h":0.75,"d":0.25,"p":[[0,1,1,0,0,0,0,0,751],[1,1,1,751,0,0,0,0,333],[8,1,1,1140,0,0,0,0,506],[6,1,1,1669,0,0,0,0,159],[9,1,1,1947,0,0,0,0,422],[4,1,1,2376,0,0,0,0,294]],"b":{"0":[33,-250,2670,750],"all":[33,-250,2670,750]}}},"symbols":[{"m":"$0","say":"Y sub v","mean":"the label of node v, for example honest or fraud","col":"#E0480E"},{"m":"$1","say":"N sub v","mean":"the neighbors of node v","col":"#2456F5"},{"m":"$2","say":"P of a, given b","mean":"the chance of a, when you already know b","col":"#7A45E6"}],"words":[{"word":"semi-supervised node classification","mean":"find the missing labels when only some nodes have one"},{"word":"correlation","mean":"two things tend to go together"},{"word":"homophily","mean":"similar people connect with each other"},{"word":"influence","mean":"connected people become similar"},{"word":"guilt by association","mean":"a node is judged by its neighbors"},{"word":"collective classification","mean":"label all the nodes together, so they can help each other"},{"word":"local classifier","mean":"guesses a label from the facts of the node alone"},{"word":"relational classifier","mean":"guesses a label from the labels of the neighbors"},{"word":"collective inference","mean":"repeat the guessing until the labels settle"},{"word":"Markov assumption","mean":"the direct neighbors tell you all you need"}]};
LESSON(
  (() => {
    const G = {
        1: [250, 330, ""],
        2: [260, 640, ""],
        3: [480, 490, ""],
        4: [720, 490, ""],
        5: [950, 330, ""],
        6: [960, 650, ""],
      },
      E = "1-2 1-3 2-3 3-4 4-5 4-6 5-6",
      O = "#FF6B35",
      B = "#3F6BFF",
      W = "#EFEAF6";
    return {
      id: "5.1",
      tex: { m: "\\t1{P(Y_v)}\\;\\t2{=}\\;\\t1{P(Y_v}\\,\\t3{|}\\,\\t4{N_v}\\t1{)}" },
      symbols: [
        { tex: "Y_v", col: "#E0480E", say: "Y sub v", mean: "the label of node v, for example honest or fraud" },
        { tex: "N_v", col: "#2456F5", say: "N sub v", mean: "the neighbors of node v" },
        { tex: "P(a|b)", col: "#7A45E6", say: "P of a, given b", mean: "the chance of a, when you already know b" },
      ],
      scenes: [
        {
          name: "Fill in the blanks",
          bg: "blue",
          open: {
            n: "5.1",
            t: "Fill in the|*missing labels*",
            sub: "A few known nodes can teach us about all the others",
            size: 112,
          },
          dot: [985, 720, 0.8],
          say: [
            "Imagine a payment network. A few people are known to be honest. [a]A few are known cheats. [b]And everybody else? Nobody knows.",
            "Can we guess the missing labels, just by looking at who is connected to whom?",
          ],
          draw(S) {
            const { P } = S;
            const N = {
                a: [1080, 250, ""],
                b: [1300, 210, ""],
                c: [1200, 400, ""],
                d: [1420, 390, ""],
                e: [1290, 580, ""],
                f: [1470, 610, ""],
              },
              q = S.q("b", 0.5);
            S.net(N, "a-b a-c b-c b-d c-d c-e d-e d-f e-f", {
              r: 54,
              col: {
                a: S.mix(P.cream, P.yellow, S.q(1, 0.5, 3)),
                b: S.mix(P.cream, P.yellow, S.q(1, 0.5, 3.3)),
                e: S.mix(P.cream, P.orange, S.q("a", 0.5)),
                f: S.mix(P.cream, P.orange, S.q("a", 0.5, 0.3)),
                c: P.cream,
                d: P.cream,
              },
              txt: {
                c: [
                  [1, ""],
                  ["b", "?"],
                ],
                d: [
                  [1, ""],
                  ["b", "?"],
                ],
              },
            });
          },
        },
        {
          name: "A little help",
          bg: "paper",
          t: [[1, "Some labels *known*, some not"]],
          dot: [1360, 620, 1.05],
          chips: [
            ["c", "semi-supervised node classification", "find the missing labels when only some nodes have one"],
          ],
          say: [
            "Here is the problem in general. [a]Some nodes have a label, orange or blue. [b]The gray ones do not. We want to find a label for every gray node.",
            "[c]This is called semi supervised node classification. Semi, because we know only a few of the answers. It is used to sort documents, to stop spam, and to find fraud.",
          ],
          draw(S) {
            const { P } = S,
              a = S.q("a", 0.6);
            S.net(G, E, {
              r: 66,
              id: "g5",
              col: { 1: S.mix(W, O, a), 2: S.mix(W, O, a), 5: S.mix(W, B, a), 6: S.mix(W, B, a), 3: W, 4: W },
              txt: {
                3: [
                  [1, ""],
                  ["b", "?"],
                ],
                4: [
                  [1, ""],
                  ["b", "?"],
                ],
              },
            });
            S.pill("a few answers known", 1330, 330, { size: 40, fill: P.ink, q: S.q("c", 0.5, 0.6) });
          },
        },
        {
          name: "Friends give it away",
          bg: "yellow",
          t: "Why do neighbors *help?*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "correlation", "two things tend to go together"],
            ["w2", "homophily", "similar people connect with each other"],
            ["w3", "influence", "connected people become similar"],
          ],
          say: [
            "Why should the neighbors tell us anything? Because the labels of connected nodes often go together. [w1]That is called correlation, and there are two reasons for it.",
            "[a]One: similar people connect. Runners know other runners. [w2]This is called homophily. Birds of a feather flock together.",
            "[b]Two: connected people become similar. Your friend keeps playing you a song, until you love it too. [w3]This is called influence.",
          ],
          draw(S) {
            const { P } = S,
              h = S.io(S.e("a", 1) / 1.6),
              m = S.q("b", 1.2, 2.6);
            S.side(
              [
                [
                  "a",
                  "homophily",
                  "alike, so they connect",
                  P.white,
                  () => {
                    const d = S.lerp(185, 95, h);
                    S.link(S.sFace(-d, 15, 78), S.sFace(d, 15, 78), { w: 11, col: P.orange, q: S.q("a", 0.5, 2.6) });
                    S.face("ana", -d, 15, 78);
                    S.face("dia", d, 15, 78);
                    S.ico("trophy", -d, -100, 28);
                    S.ico("trophy", d, -100, 28);
                  },
                ],
                [
                  "b",
                  "influence",
                  "connected, so they become alike",
                  P.white,
                  () => {
                    const p = S.link(S.sFace(-135, 15, 78), S.sFace(135, 15, 78), { w: 11 });
                    S.face("ben", -135, 15, 78);
                    S.face("cal", 135, 15, 78, { mood: m > 0.5 ? "joy" : "happy" });
                    S.ico("music", -135, -100, 30);
                    S.at(
                      S.lerp(-135, 135, m),
                      S.lerp(-100, -100, m) - Math.sin(m * S.PI) * 40,
                      () => S.ico("music", 0, 0, 30),
                      { a: S.cl(m * 6) },
                    );
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 225, h: 480, ts: 50 },
            );
          },
        },
        {
          name: "Guilt by association",
          bg: "pink",
          t: "Guilt by *association*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          bub: { 2: ["But one bad friend proves nothing!", 1130, 320, 440, [0.6, 1]] },
          chips: [["w1", "guilt by association", "a node is judged by its neighbors"]],
          say: [
            "Either way, neighbors carry a hint. [a]If most of your neighbors are cheats, you are probably a cheat too. [w1]This is called guilt by association.",
            "Dot: But one bad friend proves nothing!",
            "True. So we never look at one neighbor alone. We weigh all of them, [b]and we also look at the facts about the node itself.",
          ],
          draw(S) {
            const { P } = S,
              a = S.q("a", 0.6, 0.4),
              N = { v: [560, 510, ""], a: [330, 330, ""], b: [300, 570, ""], c: [540, 730, ""], d: [800, 360, ""] };
            S.net(N, "v-a v-b v-c v-d", {
              r: 60,
              rr: { v: 78 },
              col: { a: O, b: O, c: O, d: B, v: S.mix(W, O, a * 0.8) },
              pk: [
                ["a-v", "a", 0.2, undefined, O],
                ["b-v", "a", 0.4, undefined, O],
                ["c-v", "a", 0.6, undefined, O],
                ["d-v", "a", 0.8, undefined, B],
              ],
              txt: {
                v: [
                  [1, "?"],
                  [["a", 1.6], "75%"],
                ],
              },
              size: 44,
            });
            S.pill("+ facts about the node", 860, 620, { size: 38, fill: P.ink, q: S.q("b", 0.5, 0.4) });
          },
        },
        {
          name: "Three steps",
          bg: "lilac",
          t: "The plan has *three steps*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "collective classification", "label all the nodes together, so they can help each other"],
            ["a", "local classifier", "guesses a label from the facts of the node alone"],
            ["b", "relational classifier", "guesses a label from the labels of the neighbors"],
            ["c", "collective inference", "repeat the guessing until the labels settle"],
          ],
          say: [
            "So here is the plan, in three steps. [w1]It is called collective classification, because all the nodes are labeled together. [a]Step one, the local classifier. Guess every label from the facts of the node alone. No network yet.",
            "[b]Step two, the relational classifier. Guess again, now looking at the labels of the neighbors.",
            "[c]Step three, collective inference. Repeat step two, again and again, so the hints travel through the network, until the labels stop changing.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.6, 0.6),
              c = S.q("c", 0.8, 1.2),
              A = S.q("a", 0.6, 0.5),
              X = { 1: [A, O], 2: [A, B], 3: [A, O], 4: [A, B], 5: [A, O], 6: [A, B] },
              to = { 2: O, 5: B };
            const N = {};
            for (const k in G) N[k] = [G[k][0] * 0.82 + 20, G[k][1] * 0.86 + 50, ""];
            const E2 = E.split(" ");
            S.net(N, E, {
              r: 52,
              col: (k) => {
                let v = S.mix(W, X[k][1], X[k][0]);
                if (k === "2") v = S.mix(v, O, b);
                if (k === "5") v = S.mix(v, B, c);
                return v;
              },
              pk: [
                ...E2.flatMap((e) => {
                  const [p, q] = e.split("-");
                  return [
                    [p + "-" + q, "b", 0.2],
                    [q + "-" + p, "b", 0.2],
                    [p + "-" + q, "c", 0.4],
                    [q + "-" + p, "c", 0.4],
                    [p + "-" + q, "c", 2.4],
                    [q + "-" + p, "c", 2.4],
                  ];
                }),
              ],
            });
            S.list(
              [
                ["a", "1. look at the facts", P.ink, 0.2],
                ["b", "2. look at the neighbors", P.blue, 0.2],
                ["c", "3. repeat", P.orange, 0.2],
              ],
              1210,
              330,
              { dy: 110, size: 38 },
            );
          },
        },
        {
          name: "One small promise",
          bg: "blue",
          t: "One *assumption*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [["w1", "Markov assumption", "the direct neighbors tell you all you need"]],
          say: [
            "We make one assumption, to keep things simple. [a]To guess the label of a node, its direct neighbors are enough. Read the bar as: when we know.",
            "[b]Nodes further away still matter. But they reach you only through your neighbors, step by step, as we repeat. [w1]This is called a Markov assumption.",
            "The next two lessons show three ways to do it.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("b", 0.6),
              b = S.q("b", 0.6, 0.6);
            S.read("m", {
              x: 740,
              y: S.lerp(440, 340, u),
              z: S.lerp(150, 105, u),
              cols: { 1: P.mo, 4: P.mb },
              ly: S.lerp(640, 470, u),
              st: [
                ["a", [4], "the direct neighbors", P.blue],
                ["b", null],
              ],
            });
            if (S.on("b"))
              S.net({ a: [260, 640, ""], b: [500, 640, ""], c: [740, 640, ""], v: [980, 640, "v"] }, "a-b b-c c-v", {
                at: "b",
                r: 58,
                col: { a: P.lilac, b: P.sky, c: P.sky, v: P.orange },
                pk: [
                  ["a-b", "b", 1.4, undefined, P.lilac],
                  ["b-c", "b", 2.8, undefined, P.lilac],
                  ["c-v", "b", 4.2, undefined, P.lilac],
                ],
              });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Some labels are known, and we guess the rest",
            "Neighbors help, because similar people connect, and connected people become similar",
            "Guess from the facts, look at the neighbors, repeat",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A few labels are known, and we want to guess the rest. [b]Neighbors help, because similar people connect, and connected people become similar. [c]So guess from the facts first, then look at the neighbors, and repeat.",
          ],
        },
      ],
    };
  })(),
);
