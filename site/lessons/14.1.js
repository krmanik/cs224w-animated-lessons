(window.BUILD=window.BUILD||{})["14.1"]={"say":["Until now, somebody gave us a graph. Today we ask: where do graphs come from? Can we write a recipe that makes new ones, that look just like real ones?","Why would you want that? To understand: a good recipe explains how a network grows. To predict: what will it look like next year? To simulate: test your ideas on many made up networks. And to spot something odd: a graph that no recipe would make deserves a second look.","First, we need to know what real graphs look like. We measure four things. Here they are, on a tiny graph.","One: the degrees. How many nodes have one link, two links, three links? Two: the clustering. How many of my friends know each other? For the node in the middle, one pair out of three. That is one third.","Three: the pieces. Can you reach everyone? How big is the biggest piece? To find out, start at one node, and spread outward, neighbor by neighbor. That is a breadth first search. Four: the distance. How many steps from one node to another, on average? Here, it is one point three three. The longest distance of all is called the diameter.","Now a real network. In one month, one hundred eighty million people chatted on MSN Messenger. They made one point three billion links.","The degrees are very uneven. The average is about fourteen, but most people have only a few contacts, and a few have a lot. The clustering is zero point one one. That is high for such a huge network.","Ninety nine percent of the people are in one single piece. And any two of them are only about six point six steps apart.","Six steps, in a network with a hundred and eighty million people! Start from one person. In the first step, you reach ten people. In the second, about eighty more. After five steps, it is over three million. After seven, more than half of everybody.","So what is typical, and what is special? To know that, we need a recipe to compare with. That is the next lesson.","Three things to remember. A good recipe explains a network, and can make new ones. We measure four things: the degrees, the clustering, the biggest piece, and the distance. Real networks have uneven degrees, high clustering, and short distances."],"who":[0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.5166]],"g1":0},{"g0":1,"cues":[["a",1,0.0929],["b",1,0.3123],["c",1,0.4833],["d",1,0.6877]],"g1":1},{"g0":2,"cues":[["a",3,0],["b",3,0.3564],["c",4,0],["w1",4,0.4349],["d",4,0.5296],["w2",4,0.932]],"g1":4},{"g0":5,"cues":[["a",6,0],["w1",6,0.5126],["b",6,0.6231],["c",7,0],["d",7,0.4917]],"g1":7},{"g0":8,"cues":[["w1",8,0],["a",8,0.2651],["b",8,0.6586]],"g1":9},{"g0":10,"cues":[["a",10,0.1061],["b",10,0.3388],["c",10,0.7061]],"g1":10}],"glyphs":["M287 628Q287 635 230 637Q206 637 199 638T192 648Q192 649 194 659Q200 679 203 681T397 683Q587 682 600 680Q664 669 707 631T751 530Q751 453 685 389Q616 321 507 303Q500 302 402 301H307L277 182Q247 66 247 59Q247 55 248 54T255 50T272 48T305 46H336Q342 37 342 35Q342 19 335 5Q330 0 319 0Q316 0 282 1T182 2Q120 2 87 2T51 1Q33 1 33 11Q33 13 36 25Q40 41 44 43T67 46Q94 46 127 49Q141 52 146 61Q149 65 218 339T287 628ZM645 554Q645 567 643 575T634 597T609 619T560 635Q553 636 480 637Q463 637 445 637T416 636T404 636Q391 635 386 627Q384 621 367 550T332 412T314 344Q314 342 395 342H407H430Q542 342 590 392Q617 419 631 471T645 554Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M121 647Q121 657 125 670T137 683Q138 683 209 688T282 694Q294 694 294 686Q294 679 244 477Q194 279 194 272Q213 282 223 291Q247 309 292 354T362 415Q402 442 438 442Q468 442 485 423T503 369Q503 344 496 327T477 302T456 291T438 288Q418 288 406 299T394 328Q394 353 410 369T442 390L458 393Q446 405 434 405H430Q398 402 367 380T294 316T228 255Q230 254 243 252T267 246T293 238T320 224T342 206T359 180T365 147Q365 130 360 106T354 66Q354 26 381 26Q429 26 459 145Q461 153 479 153H483Q499 153 499 144Q499 139 496 130Q455 -11 378 -11Q333 -11 305 15T277 90Q277 108 280 121T283 145Q283 167 269 183T234 206T200 217T182 220H180Q168 178 159 139T145 81T136 44T129 20T122 7T111 -2Q98 -11 83 -11Q66 -11 57 -1T48 16Q48 26 85 176T158 471L195 616Q196 629 188 632T149 637H144Q134 637 131 637T124 640T121 647Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M50 252Q50 367 117 473T286 641T490 704Q580 704 633 653Q642 643 648 636T656 626L657 623Q660 623 684 649Q691 655 699 663T715 679T725 690L740 705H746Q760 705 760 698Q760 694 728 561Q692 422 692 421Q690 416 687 415T669 413H653Q647 419 647 422Q647 423 648 429T650 449T651 481Q651 552 619 605T510 659Q484 659 454 652T382 628T299 572T226 479Q194 422 175 346T156 222Q156 108 232 58Q280 24 350 24Q441 24 512 92T606 240Q610 253 612 255T628 257Q648 257 648 248Q648 243 647 239Q618 132 523 55T319 -22Q206 -22 128 53T50 252Z","M137 683Q138 683 209 688T282 694Q294 694 294 685Q294 674 258 534Q220 386 220 383Q220 381 227 388Q288 442 357 442Q411 442 444 415T478 336Q478 285 440 178T402 50Q403 36 407 31T422 26Q450 26 474 56T513 138Q516 149 519 151T535 153Q555 153 555 145Q555 144 551 130Q535 71 500 33Q466 -10 419 -10H414Q367 -10 346 17T325 74Q325 90 361 192T398 345Q398 404 354 404H349Q266 404 205 306L198 293L164 158Q132 28 127 16Q114 -11 83 -11Q69 -11 59 -2T48 16Q48 30 121 320L195 616Q195 629 188 632T149 637H128Q122 643 122 645T124 664Q129 683 137 683Z"],"math":{"$0":{"w":2.05,"h":0.75,"d":0.25,"p":[[0,1,1,0,0,0,0,0,751],[1,1,1,751,0,0,0,0,333],[2,1,1,1140,0,0,0,0,503],[3,1,1,1661,0,0,0,0,294]],"b":{"0":[33,-250,1955,750],"all":[33,-250,1955,750]}},"$1":{"w":0.76,"h":0.705,"d":0.022,"p":[[4,1,1,0,0,0,0,0,760]],"b":{"0":[50,-22,760,705],"all":[50,-22,760,705]}},"$2":{"w":0.576,"h":0.694,"d":0.011,"p":[[5,1,1,0,0,0,0,0,555]],"b":{"0":[48,-11,555,694],"all":[48,-11,555,694]}}},"symbols":[{"m":"$0","say":"P of k","mean":"the share of nodes with k links","col":"#E0480E"},{"m":"$1","say":"C","mean":"the clustering coefficient: how many of my friends know each other","col":"#7A45E6"},{"m":"$2","say":"h","mean":"the average number of steps between two nodes","col":"#2456F5"}],"words":[{"word":"graph generation model","mean":"a recipe that makes new graphs"},{"word":"degree distribution","mean":"the share of nodes that have k links"},{"word":"clustering coefficient","mean":"the share of a node's friend pairs that are linked"},{"word":"breadth-first search","mean":"spread outward from a node, neighbor by neighbor"},{"word":"diameter","mean":"the longest of all shortest ways"},{"word":"hub","mean":"a node with very many links"},{"word":"giant component","mean":"one piece that holds most of the nodes"},{"word":"small world","mean":"a huge network where everybody is only a few steps apart"}]};
LESSON(
  (() => {
    return {
      id: "14.1",
      tex: {},
      symbols: [
        { tex: "P(k)", col: "#E0480E", say: "P of k", mean: "the share of nodes with k links" },
        {
          tex: "C",
          col: "#7A45E6",
          say: "C",
          mean: "the clustering coefficient: how many of my friends know each other",
        },
        { tex: "h", col: "#2456F5", say: "h", mean: "the average number of steps between two nodes" },
      ],
      scenes: [
        {
          name: "Making graphs",
          bg: "orange",
          open: { n: "14.1", t: "How to|*make a graph*", sub: "And how to tell if it looks real", size: 126 },
          dot: [985, 720, 0.8],
          chips: [["a", "graph generation model", "a recipe that makes new graphs"]],
          say: [
            "Until now, somebody gave us a graph. Today we ask: where do graphs come from? [a]Can we write a recipe that makes new ones, that look just like real ones?",
          ],
          draw(S) {
            const { P } = S,
              n = 11,
              t = S.e("a", 0.3) / 0.35,
              N = [
                [1280, 430],
                [1150, 300],
                [1400, 290],
                [1130, 540],
                [1440, 520],
                [1290, 620],
                [1280, 240],
                [1040, 420],
                [1480, 400],
                [1180, 680],
                [1400, 660],
              ],
              E = [
                [1, 0],
                [2, 0],
                [3, 0],
                [4, 0],
                [5, 0],
                [6, 1],
                [6, 2],
                [7, 1],
                [7, 3],
                [8, 2],
                [8, 4],
                [9, 3],
                [9, 5],
                [10, 4],
                [10, 5],
              ],
              q = (i) => S.cl((S.on("a") ? t : 0) - i + 2);
            E.forEach(([a, b], i) =>
              S.link(S.sC(...N[a], 42, 6), S.sC(...N[b], 42, 6), {
                w: 8,
                col: P.cream,
                q: a < 2 ? S.q(1, 0.4, 0.9) : S.cl((q(a) - 0.4) * 1.8),
                id: "e" + i,
              }),
            );
            N.forEach((p, i) =>
              S.circ(
                ...p,
                42 * S.back(i < 2 ? S.q(1, 0.4, 0.5 + i * 0.2) : q(i)),
                [P.yellow, P.pink, P.sky, P.lilac][i % 4],
                P.ink,
                6,
              ),
            );
          },
        },
        {
          name: "Why make graphs?",
          bg: "yellow",
          t: "Why *make* graphs?",
          dot: [800, 790, 0.5],
          say: [
            "Why would you want that? [a]To understand: a good recipe explains how a network grows. [b]To predict: what will it look like next year? [c]To simulate: test your ideas on many made up networks. [d]And to spot something odd: a graph that no recipe would make deserves a second look.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                ["a", "understand", "", P.white, () => S.ico("chip", 0, 0, 74)],
                ["b", "predict", "", P.white, () => S.ico("clock", 0, 0, 74)],
                ["c", "simulate", "", P.white, () => S.ico("dice", 0, 0, 74)],
                [
                  "d",
                  "spot the odd",
                  "",
                  P.white,
                  () => {
                    [
                      [-70, -50],
                      [0, -50],
                      [70, -50],
                      [-70, 40],
                      [70, 40],
                    ].forEach((p) => S.circ(...p, 26, P.sky, P.ink, 5));
                    S.circ(0, 40, 30, P.orange, P.ink, 5);
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 235, h: 440, ts: 40 },
            );
          },
        },
        {
          name: "What does real look like?",
          bg: "paper",
          t: [[1, "Four things to *measure*"]],
          dot: [1410, 700, 0.75],
          chips: [
            ["a", "degree distribution", "the share of nodes that have k links"],
            ["b", "clustering coefficient", "the share of a node's friend pairs that are linked"],
            ["w1", "breadth-first search", "spread outward from a node, neighbor by neighbor"],
            ["w2", "diameter", "the longest of all shortest ways"],
          ],
          say: [
            "First, we need to know what real graphs look like. We measure four things. Here they are, on a tiny graph.",
            "[a]One: the degrees. How many nodes have one link, two links, three links? [b]Two: the clustering. How many of my friends know each other? For the node in the middle, one pair out of three. That is one third.",
            "[c]Three: the pieces. Can you reach everyone? How big is the biggest piece? To find out, start at one node, and spread outward, neighbor by neighbor. [w1]That is a breadth first search. [d]Four: the distance. How many steps from one node to another, on average? Here, it is one point three three. The longest distance of all [w2]is called the diameter.",
          ],
          draw(S) {
            const { P } = S,
              N = { a: [250, 330, ""], b: [250, 650, ""], c: [470, 490, ""], d: [720, 490, ""] };
            const b = S.win("b", "c"),
              c = S.win("c", "d"),
              d = S.win("d", null);
            S.net(N, "a-b a-c b-c c-d", {
              r: 62,
              col: (k) => S.mix(S.mix(k === "c" ? P.orange : P.yellow, P.yellow, 0), P.sky, c),
              txt: {
                a: [
                  [1, ""],
                  ["a", "2"],
                  ["b", ""],
                ],
                b: [
                  [1, ""],
                  ["a", "2"],
                  ["b", ""],
                ],
                c: [
                  [1, ""],
                  ["a", "3"],
                  ["b", "1/3"],
                  ["c", ""],
                ],
                d: [
                  [1, ""],
                  ["a", "1"],
                  ["b", ""],
                ],
              },
              size: 46,
              hl: { "a-b": b, "c-d": d, "a-c": d },
              hc: { "a-b": P.orange, "c-d": P.blue, "a-c": P.blue },
              pk: [
                ["d-c", "d", 0.8, undefined, P.blue],
                ["c-a", "d", 1.8, undefined, P.blue],
              ],
            });
            S.list(
              [
                ["a", "degrees", P.ink, 0.4],
                ["b", "clustering", P.orange, 0.4],
                ["c", "the biggest piece", P.blue, 0.4],
                ["d", "distance", P.ml, 0.4],
              ],
              1150,
              290,
              { dy: 105, size: 44 },
            );
          },
        },
        {
          name: "A real one: MSN Messenger",
          bg: "blue",
          t: "A real one: *MSN Messenger*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "hub", "a node with very many links"],
            ["c", "giant component", "one piece that holds most of the nodes"],
          ],
          say: [
            "Now a real network. In one month, one hundred eighty million people chatted on MSN Messenger. They made one point three billion links.",
            "[a]The degrees are very uneven. The average is about fourteen, but most people have only a few contacts, [w1]and a few have a lot. [b]The clustering is zero point one one. That is high for such a huge network.",
            "[c]Ninety nine percent of the people are in one single piece. [d]And any two of them are only about six point six steps apart.",
          ],
          draw(S) {
            const { P } = S;
            const pl = S.plane(170, 300, 520, 390, { q: S.q(1, 0.5, 2) });
            S.poly(
              [...Array(50).keys()].map((i) => {
                const u = i / 49;
                return pl(0.02 + u * 0.93, 0.94 * Math.exp(-u * 7) + 0.03);
              }),
              { col: P.orange, w: 13, q: S.q("a", 1, 0.4) },
            );
            S.lab("number of contacts", 430, 735, { size: 34, col: P.mg, q: S.q("a", 0.4, 0.6) });
            S.lab("people", 255, 275, { size: 34, col: P.mg, q: S.q("a", 0.4, 0.6) });
            S.list(
              [
                ["a", "average degree 14.4", P.orange, 1.6],
                ["b", "clustering 0.11", P.ml, 0.6],
                ["c", "biggest piece 99%", P.blue, 0.6],
                ["d", "6.6 steps apart", P.ink, 0.8],
              ],
              1090,
              290,
              { dy: 100, size: 44 },
            );
          },
        },
        {
          name: "Small world",
          bg: "pink",
          t: "It is a *small world*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "small world", "a huge network where everybody is only a few steps apart"]],
          say: [
            "[w1]Six steps, in a network with a hundred and eighty million people! [a]Start from one person. In the first step, you reach ten people. In the second, about eighty more. [b]After five steps, it is over three million. After seven, more than half of everybody.",
            "So what is typical, and what is special? To know that, we need a recipe to compare with. That is the next lesson.",
          ],
          draw(S) {
            const { P } = S;
            const V = [
                ["1", 10, "10"],
                ["2", 78, "78"],
                ["5", 3299252, "3.3 M"],
                ["6", 28395849, "28 M"],
                ["7", 79059497, "79 M"],
                ["8", 52995778, "53 M"],
                ["9", 10321008, "10 M"],
              ],
              M = 79059497;
            S.poly(
              [
                [170, 680],
                [1190, 680],
              ],
              { w: 6, q: S.q(1, 0.5, 0.5) },
            );
            V.forEach(([k, v, l], i) => {
              const q = i < 2 ? S.q("a", 0.6, 2 + i * 3) : S.q("b", 0.6, 0.6 + (i - 2) * 0.6),
                h = Math.max(8, (340 * v) / M);
              if (q > 0)
                S.bar(240 + i * 145, 680, 96, 340, (h / 340) * q, {
                  fill: [P.yellow, P.yellow, P.orange, P.orange, P.mp, P.orange, P.orange][i],
                  val: l,
                  label: k,
                });
            });
            S.lab("steps away", 690, 765, { size: 36, col: P.mg, q: S.q("a", 0.4, 0.6) });
            S.lab("new people reached", 420, 265, { size: 36, col: P.mg, q: S.q("a", 0.4, 0.6) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A good recipe explains a network and can make new ones",
            "Measure four things: degrees, clustering, the biggest piece, the distance",
            "Real networks: uneven degrees, high clustering, short distances",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A good recipe explains a network, and can make new ones. [b]We measure four things: the degrees, the clustering, the biggest piece, and the distance. [c]Real networks have uneven degrees, high clustering, and short distances.",
          ],
        },
      ],
    };
  })(),
);
