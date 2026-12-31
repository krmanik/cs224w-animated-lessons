(window.BUILD=window.BUILD||{})["1.1"]={"say":["Welcome! This whole course grows out of one idea. Things are connected, and the connections tell us a lot.","This is Dot. Dot is new to all of this, and will ask the questions you may be asking too.","Hi! I know some basic math. Is that enough?","That is enough. Let us begin.","Picture five friends. If I only list them, I know their names and nothing else.","Now draw a line between the ones who know each other. Suddenly you can see who has many friends, and who holds two groups together.","That picture is a graph. Each thing is called a node. Each line is called an edge.","So it has nothing to do with bar charts?","Right! In this course, a graph means things joined by lines. Another word for it is a network.","Once you look for graphs, you see them everywhere. Friendships. Roads between cities. Web pages that link to each other.","Sometimes the graph is hidden. A molecule is atoms joined by bonds. A computer program is functions calling other functions.","So this is the big question of the course. Can the connections help us predict things better?","So what makes graphs hard? Most deep learning tools expect tidy data. A sentence is a line of words. A photo is a neat grid of small squares.","A graph is not tidy. It can have any size and any shape. There is no left or right, no top or bottom.","And there is no first node. I can number the nodes like this, or like this. It is still exactly the same graph.","So our method must give the same answer, whichever way we number it.","Now, how do we feed a graph to a computer? Computers work with numbers. So we give every node a short list of numbers.","Such a list is called a vector. It sounds fancy, but it is only numbers in a fixed order. Here is one for Ana: zero point nine, and zero point two.","With two numbers, we can put Ana on a map. Go right by zero point nine, then up by zero point two. That is her spot.","Ben is a friend of Ana, so we want his numbers close to hers. Zoe belongs to another group, so her spot should be far away.","How do we see that in the numbers? Compare them one at a time. Ana and Ben differ by only zero point one, both times. Ana and Zoe differ by zero point eight, and zero point seven. That is a big gap.","People write this whole idea in one short line. Let us read it, one symbol at a time.","*u* is one node, for example Ana.","*f* is a machine. A node goes in, and a list of numbers comes out.","The arrow means: turns into.","This fancy R means ordinary numbers, the kind you find on a ruler. The small *d* says how many of them are in the list. For Ana it is two.","So, read aloud: *f* turns a node *u* into a list of *d* numbers. That list has a name you will hear all the time. It is the embedding of the node.","But who picks the numbers?","For a long time, people did. They sat down and designed clues by hand: how many friends, how many triangles. And they started again for every new problem.","In this course, the computer finds good numbers by itself, straight from the graph. This is called representation learning.","And once every node has good numbers, we can answer real questions. About one node: is this account a robot? About a pair: will these two become friends? About a whole graph: is this molecule safe?","Three things to remember. A graph is nodes joined by edges. It has no fixed shape, and no first node. We turn each node into a list of numbers, so that similar nodes end up close together.","Well done. That is lesson one!"],"who":[0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.4717],["d",1,0.1461],["h",2,0.093]],"g1":3},{"g0":4,"cues":[["a",4,0.2785],["b",5,0],["c",5,0.7405],["w1",6,0],["n",6,0.3049],["e",6,0.6585],["x",8,0.6489]],"g1":8},{"g0":9,"cues":[["a",9,0.425],["b",9,0.5333],["c",9,0.7167],["d",10,0.25],["f",10,0.5484],["q",11,0]],"g1":11},{"g0":12,"cues":[["t",12,0.4965],["i",12,0.7163],["g",13,0.2079],["n",14,0.2523],["m",14,0.5586],["s",14,0.6847],["w",15,0]],"g1":15},{"g0":16,"cues":[["a",16,0.3644],["v",17,0],["n",17,0.6122]],"g1":17},{"g0":18,"cues":[["x",18,0.3707],["y",18,0.6207],["b",19,0],["z",19,0.5041]],"g1":19},{"g0":20,"cues":[["d",20,0.3182],["e",20,0.596]],"g1":20},{"g0":21,"cues":[["f",21,0.5647],["u",22,0],["ff",23,0],["ar",24,0]],"g1":24},{"g0":25,"cues":[["r",25,0],["d",25,0.4926],["w",26,0],["e",26,0.4214]],"g1":26},{"g0":27,"cues":[["h",28,0.1883],["r",28,0.7078],["l",29,0.1301]],"g1":29},{"g0":30,"cues":[["a",30,0.3452],["b",30,0.5533],["c",30,0.7817]],"g1":30},{"g0":31,"cues":[["a",31,0.1383],["b",31,0.3191],["c",31,0.5426],["z",32,0]],"g1":32}],"glyphs":["M118 -162Q120 -162 124 -164T135 -167T147 -168Q160 -168 171 -155T187 -126Q197 -99 221 27T267 267T289 382V385H242Q195 385 192 387Q188 390 188 397L195 425Q197 430 203 430T250 431Q298 431 298 432Q298 434 307 482T319 540Q356 705 465 705Q502 703 526 683T550 630Q550 594 529 578T487 561Q443 561 443 603Q443 622 454 636T478 657L487 662Q471 668 457 668Q445 668 434 658T419 630Q412 601 403 552T387 469T380 433Q380 431 435 431Q480 431 487 430T498 424Q499 420 496 407T491 391Q489 386 482 386T428 385H372L349 263Q301 15 282 -47Q255 -132 212 -173Q175 -205 139 -205Q107 -205 81 -186T55 -132Q55 -95 76 -78T118 -61Q162 -61 162 -103Q162 -122 151 -136T127 -157L118 -162Z","M78 370Q78 394 95 412T138 430Q162 430 180 414T199 371Q199 346 182 328T139 310T96 327T78 370ZM78 60Q78 84 95 102T138 120Q162 120 180 104T199 61Q199 36 182 18T139 0T96 17T78 60Z","M21 287Q21 295 30 318T55 370T99 420T158 442Q204 442 227 417T250 358Q250 340 216 246T182 105Q182 62 196 45T238 27T291 44T328 78L339 95Q341 99 377 247Q407 367 413 387T427 416Q444 431 463 431Q480 431 488 421T496 402L420 84Q419 79 419 68Q419 43 426 35T447 26Q469 29 482 57T512 145Q514 153 532 153Q551 153 551 144Q550 139 549 130T540 98T523 55T498 17T462 -8Q454 -10 438 -10Q372 -10 347 46Q345 45 336 36T318 21T296 6T267 -6T233 -11Q189 -11 155 7Q103 38 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z","M56 237T56 250T70 270H835Q719 357 692 493Q692 494 692 496T691 499Q691 511 708 511H711Q720 511 723 510T729 506T732 497T735 481T743 456Q765 389 816 336T935 261Q944 258 944 250Q944 244 939 241T915 231T877 212Q836 186 806 152T761 85T740 35T732 4Q730 -6 727 -8T711 -11Q691 -11 691 0Q691 7 696 25Q728 151 835 230H70Q56 237 56 250Z","M17 665Q17 672 28 683H221Q415 681 439 677Q461 673 481 667T516 654T544 639T566 623T584 607T597 592T607 578T614 565T618 554L621 548Q626 530 626 497Q626 447 613 419Q578 348 473 326L455 321Q462 310 473 292T517 226T578 141T637 72T686 35Q705 30 705 16Q705 7 693 -1H510Q503 6 404 159L306 310H268V183Q270 67 271 59Q274 42 291 38Q295 37 319 35Q344 35 353 28Q362 17 353 3L346 -1H28Q16 5 16 16Q16 35 55 35Q96 38 101 52Q106 60 106 341T101 632Q95 645 55 648Q17 648 17 665ZM241 35Q238 42 237 45T235 78T233 163T233 337V621L237 635L244 648H133Q136 641 137 638T139 603T141 517T141 341Q141 131 140 89T134 37Q133 36 133 35H241ZM457 496Q457 540 449 570T425 615T400 634T377 643Q374 643 339 648Q300 648 281 635Q271 628 270 610T268 481V346H284Q327 346 375 352Q421 364 439 392T457 496ZM492 537T492 496T488 427T478 389T469 371T464 361Q464 360 465 360Q469 360 497 370Q593 400 593 495Q593 592 477 630L457 637L461 626Q474 611 488 561Q492 537 492 496ZM464 243Q411 317 410 317Q404 317 401 315Q384 315 370 312H346L526 35H619L606 50Q553 109 464 243Z","M366 683Q367 683 438 688T511 694Q523 694 523 686Q523 679 450 384T375 83T374 68Q374 26 402 26Q411 27 422 35Q443 55 463 131Q469 151 473 152Q475 153 483 153H487H491Q506 153 506 145Q506 140 503 129Q490 79 473 48T445 8T417 -8Q409 -10 393 -10Q359 -10 336 5T306 36L300 51Q299 52 296 50Q294 48 292 46Q233 -10 172 -10Q117 -10 75 30T33 157Q33 205 53 255T101 341Q148 398 195 420T280 442Q336 442 364 400Q369 394 369 396Q370 400 396 505T424 616Q424 629 417 632T378 637H357Q351 643 351 645T353 664Q358 683 366 683ZM352 326Q329 405 277 405Q242 405 210 374T160 293Q131 214 119 129Q119 126 119 118T118 106Q118 61 136 44T179 26Q233 26 290 98L298 109L352 326Z"],"math":{"f":{"w":5.796,"h":0.904,"d":0.205,"p":[[0,1,1,0,0,1,0,0,550],[1,1,1,1106,0,0,0,0,199],[2,1,1,1940,0,2,0,0,551],[3,1,1,3067,0,3,0,0,944],[4,1,1,4623,0,4,0,0,705],[5,0.707,0.707,5378,413,5,0,0,523]],"b":{"0":[1184,0,1305,430],"1":[55,-205,550,705],"2":[1961,-11,2491,442],"3":[3123,-11,4011,511],"4":[4639,-1,5328,683],"5":[5401,406,5748,904],"all":[55,-205,5748,904]}},"$0":{"w":0.572,"h":0.442,"d":0.011,"p":[[2,1,1,0,0,0,0,0,551]],"b":{"0":[21,-11,551,442],"all":[21,-11,551,442]}},"$1":{"w":0.55,"h":0.705,"d":0.205,"p":[[0,1,1,0,0,0,0,0,550]],"b":{"0":[55,-205,550,705],"all":[55,-205,550,705]}},"$2":{"w":1,"h":0.511,"d":0.011,"p":[[3,1,1,0,0,0,0,0,944]],"b":{"0":[56,-11,944,511],"all":[56,-11,944,511]}},"$3":{"w":0.722,"h":0.683,"d":0,"p":[[4,1,1,0,0,0,0,0,705]],"b":{"0":[16,-1,705,683],"all":[16,-1,705,683]}},"$4":{"w":0.52,"h":0.694,"d":0.01,"p":[[5,1,1,0,0,0,0,0,523]],"b":{"0":[33,-10,523,694],"all":[33,-10,523,694]}},"$5":{"w":1.173,"h":0.904,"d":0,"p":[[4,1,1,0,0,0,0,0,705],[5,0.707,0.707,755,413,0,0,0,523]],"b":{"0":[16,-1,1125,904],"all":[16,-1,1125,904]}}},"symbols":[{"m":"$0","say":"u","mean":"one node of the graph, for example Ana","col":"#E0480E"},{"m":"$1","say":"f","mean":"a machine: a node goes in, a list of numbers comes out","col":"#7A45E6"},{"m":"$2","say":"goes to","mean":"turns into","col":"#2A2140"},{"m":"$3","say":"R","mean":"ordinary numbers, the kind on a ruler","col":"#2456F5"},{"m":"$4","say":"d","mean":"how many numbers are in the list","col":"#D42A68"},{"m":"$5","say":"R to the d","mean":"a list of d ordinary numbers, also called a vector","col":"#2456F5"}],"words":[{"word":"graph","mean":"things joined by lines"},{"word":"node","mean":"one thing in the graph, drawn as a circle"},{"word":"edge","mean":"a line that joins two nodes"},{"word":"network","mean":"another word for a graph"},{"word":"vector","mean":"a list of numbers in a fixed order"},{"word":"embedding","mean":"the list of numbers that stands for a node"},{"word":"hand-made features","mean":"numbers about a node that people choose themselves"},{"word":"representation learning","mean":"the computer finds good numbers for each node by itself"}]};
LESSON(
  (() => {
    // five friends: used on several screens
    const PPL = [
        ["ana", 270, 330],
        ["ben", 600, 620],
        ["cal", 800, 315],
        ["dia", 1050, 610],
        ["eli", 1330, 350],
      ],
      FR = [
        [0, 1],
        [0, 2],
        [1, 2],
        [2, 3],
        [3, 4],
      ];
    const V = { ana: [0.9, 0.2], ben: [0.8, 0.1], zoe: [0.1, 0.9] },
      NMS = { ana: "Ana", ben: "Ben", zoe: "Zoe" };
    // a list of two numbers: one box with two cells
    const pair = (S, x, y, w, h, q, v, o = {}) => {
      if (q <= 0) return;
      S.reg({ x, y, w: 2 * w + 6, h: h + 6, rad: 20 });
      S.at(
        x,
        y,
        () => {
          S.rr(-w, -h / 2, 2 * w, h, 20);
          S.fill("#FFFFFF");
          [o.h0 || 0, o.h1 || 0].forEach((k, i) => {
            if (k > 0)
              S.fade(k, () => {
                S.rr(i ? 0 : -w, -h / 2, w, h, 20);
                S.fill(S.P.yellow);
              });
          });
          S.rr(-w, -h / 2, 2 * w, h, 20);
          S.fill(null, S.P.ink, 6);
          S.poly(
            [
              [0, -h / 2],
              [0, h / 2],
            ],
            { w: 6 },
          );
        },
        { k: S.back(q), a: S.cl(q * 3) },
      );
      v.forEach((t, i) =>
        S.lab(t, x + (i ? w / 2 : -w / 2), y, {
          size: h * 0.52,
          col: t === "?" ? S.P.mg : S.P.ink,
          q: o.nq ? o.nq(i) : q,
        }),
      );
    };
    // the map: a white card with two axes
    const mx = (q) => 860 + q * 540,
      my = (q) => 730 - q * 430;
    const map = (S, m) => {
      const { P } = S;
      S.fade(m, () => {
        ["0", "0.5", "1"].forEach((v, i) => {
          S.txt(v, mx(i / 2), my(0) + 40, { size: 34, f: S.F.h });
          if (i) S.txt(v, mx(0) - 44, my(i / 2), { size: 34, f: S.F.h });
        });
      });
      S.rule(mx(0), my(0), mx(1) + 24, my(0), { q: m, w: 6 });
      S.rule(mx(0), my(0), mx(0), my(1) - 24, { q: m, w: 6 });
      S.head(
        [
          [mx(1) - 20, my(0)],
          [mx(1) + 36, my(0)],
        ],
        m,
        P.ink,
        6,
      );
      S.head(
        [
          [mx(0), my(1) + 20],
          [mx(0), my(1) - 36],
        ],
        m,
        P.ink,
        6,
      );
    };
    const idea = (S, qa, qm, qo, ql, trips, hot = 0) => {
      const { P } = S,
        y = 660,
        bx = S.sBox(740, y, 270, 170, 6),
        fa = S.sFace(300, y, 92),
        vx = { x: 1215, y, w: 306, h: 126, rad: 20 };
      const L1 = S.link(fa, bx, { q: qm, arrow: 1, w: 8 }),
        L2 = S.link(bx, vx, { q: qo, arrow: 1, w: 8 });
      if (qm > 0)
        S.at(
          740,
          y,
          () => {
            S.reg({ x: 0, y: 0, w: 276, h: 176, rad: 26 });
            S.rr(-135, -85, 270, 170, 26);
            S.fill(P.lilac, P.ink, 6);
            S.txt("f", -42, 2, { size: 110, f: S.F.h });
            S.at(
              52,
              0,
              () => {
                for (let i = 0; i < 8; i++) {
                  const a = (i * S.PI) / 4;
                  S.poly(
                    [
                      [Math.cos(a) * 30, Math.sin(a) * 30],
                      [Math.cos(a) * 44, Math.sin(a) * 44],
                    ],
                    { w: 15 },
                  );
                }
                S.circ(0, 0, 30, P.yellow, P.ink, 9);
              },
              { rot: S.t * 0.9 },
            );
          },
          { k: S.back(qm), a: S.cl(qm * 3) },
        );
      pair(S, 1215, y, 150, 120, qo, ["0.9", "0.2"], { h0: hot, h1: hot });
      for (const c of trips) {
        const a = S.e(...c) / 1.3;
        if (a > 0 && a < 1) {
          const p = S.along(L1, S.io(a));
          S.face("ana", p[0], p[1], 52 * Math.min(1, a * 6, (1 - a) * 4));
        }
        S.packet(L2, (S.e(...c) - 1.5) / 1.2, { label: "0.9  0.2", size: 36, fill: P.yellow });
      }
      S.face("ana", 300, y, 92, { q: qa });
    };
    return {
      id: "1.1",
      tex: { f: "\\t1{f}\\;:\\;\\t2{u}\\;\\t3{\\rightarrow}\\;\\t4{\\mathbb{R}}^{\\t5{d}}" },
      symbols: [
        { tex: "u", col: "#E0480E", say: "u", mean: "one node of the graph, for example Ana" },
        { tex: "f", col: "#7A45E6", say: "f", mean: "a machine: a node goes in, a list of numbers comes out" },
        { tex: "\\rightarrow", col: "#2A2140", say: "goes to", mean: "turns into" },
        { tex: "\\mathbb{R}", col: "#2456F5", say: "R", mean: "ordinary numbers, the kind on a ruler" },
        { tex: "d", col: "#D42A68", say: "d", mean: "how many numbers are in the list" },
        {
          tex: "\\mathbb{R}^d",
          col: "#2456F5",
          say: "R to the d",
          mean: "a list of d ordinary numbers, also called a vector",
        },
      ],
      scenes: [
        {
          name: "Welcome",
          bg: "orange",
          say: [
            "Welcome! This whole course grows out of one idea. [a]Things are connected, and the connections tell us a lot.",
            "This is Dot. [d]Dot is new to all of this, and will ask the questions you may be asking too.",
            "Dot: Hi! [h]I know some basic math. Is that enough?",
            "That is enough. Let us begin.",
          ],
          draw(S) {
            const { P } = S;
            const N = [
                [1120, 300, 64, P.yellow],
                [1370, 215, 46, P.pink],
                [1330, 500, 60, P.sky],
                [1100, 600, 44, P.cream],
                [1500, 410, 40, P.lilac],
              ],
              E = [
                [0, 1],
                [0, 2],
                [0, 3],
                [1, 2],
                [2, 3],
                [1, 4],
                [2, 4],
              ];
            if (!S.on(2, 0.6))
              S.layer(1 - S.win(2, null, 0.55), () => {
                const n = N.map(([x, y, r], i) => S.sC(x, y + Math.sin(S.t * 1.4 + i) * 5, r, 6));
                E.forEach(([a, b], i) => S.link(n[a], n[b], { q: S.q("a", 0.6, i * 0.14), w: 7 }));
                N.forEach((v, i) =>
                  S.circ(n[i].x, n[i].y, v[2] * S.back(S.e(1, 0.3 + i * 0.13) / 0.55), v[3], P.ink, 6),
                );
              });
            S.pill("Lesson 1.1", 170, 250, { al: "l", fill: P.ink, size: 34, q: S.q(1, 0.5, 0.2) });
            S.title("Why *graphs?*", {
              x: 165,
              y: 390,
              size: 128,
              al: "l",
              col: P.cream,
              mcol: P.yellow,
              mtext: P.ink,
              e: S.s - 0.35,
            });
            S.para("Machine learning with graphs", 170, 535, {
              size: 46,
              al: "l",
              max: 760,
              col: P.cream,
              a: S.q(1, 0.6, 1),
            });
            S.circ(1300, 500, 238 * S.back(S.e(2, 0.2) / 0.6), P.yellow);
            S.doodle("spark", 1535, 295, 44, P.cream, { q: S.q("d", 0.5, 0.2) });
            S.dot(1300, 520, 1.75, {
              q: S.q(2, 0.8, 0.3),
              mood: [
                [1, "happy"],
                [3, "ask"],
                [4, "joy"],
              ],
              R: [
                [1, [1.45, 0.5]],
                ["d", [1.5, -0.7]],
                ["h", [1.45, 0.4]],
                [4, [1.45, -0.75]],
              ],
              look: [
                [1, [0, 0]],
                [3, [-0.6, -0.1]],
              ],
            });
            S.show([3, 0.1], 4, () => S.bubble("Is basic math enough?", 930, 190, { w: 480, size: 42, tail: [1, 1] }));
            if (S.on(4))
              S.bubble("Let’s go!", 1000, 190, { w: 330, size: 50, q: S.q(4, 0.5, 0.3), tail: [1, 1], fill: P.cream });
          },
        },
        {
          name: "Five friends",
          bg: "paper",
          chips: [
            ["w1", "graph", "things joined by lines"],
            ["n", "node", "one thing in the graph, drawn as a circle"],
            ["e", "edge", "a line that joins two nodes"],
            ["x", "network", "another word for a graph"],
          ],
          say: [
            "Picture five friends. [a]If I only list them, I know their names and nothing else.",
            "[b]Now draw a line between the ones who know each other. Suddenly you can see who has many friends, [c]and who holds two groups together.",
            "[w1]That picture is a graph. [n]Each thing is called a node. [e]Each line is called an edge.",
            "Dot: So it has nothing to do with bar charts?",
            "Right! In this course, a graph means things joined by lines. [x]Another word for it is a network.",
          ],
          draw(S) {
            const { P } = S;
            S.titles([
              [1, "Five *friends*"],
              [3, "*Nodes* and *edges*"],
            ]);
            const mv = S.q("b", 1.1),
              hub = S.win("c", 3),
              nd = S.win("n", "e");
            const Z = PPL.map(([k, x, y], i) => {
              const X = S.lerp(250 + i * 245, x, mv),
                Y = S.lerp(420, y, mv),
                h = i === 2 || i === 3 ? hub : 0;
              return { k, X, Y, h, r: 96 + h * 10 + nd * 4 };
            });
            FR.forEach(([a, b], i) =>
              S.link(S.sFace(Z[a].X, Z[a].Y, Z[a].r), S.sFace(Z[b].X, Z[b].Y, Z[b].r), {
                q: S.q("b", 0.6, 1 + i * 0.35),
                col: S.mix(P.ink, P.blue, S.q("e", 0.5, i * 0.1)),
                w: 8 + S.q("e", 0.5, i * 0.1) * 5,
              }),
            );
            Z.forEach((z, i) => {
              S.face(z.k, z.X, z.Y, z.r, {
                q: S.e(1, 0.45 + i * 0.16) / 0.55,
                mood: [
                  [1, "happy"],
                  ["b", "joy"],
                  [3, "happy"],
                ],
                ring: S.mix(S.mix(P.ink, P.yellow, z.h), P.orange, nd),
                lw: 8 + (z.h + nd) * 12,
              });
              S.fade(1 - S.q("b", 0.4), () =>
                S.txt(z.k[0].toUpperCase() + z.k.slice(1), z.X, z.Y + 146, {
                  size: 46,
                  f: S.F.h,
                  a: S.q(1, 0.5, 0.8 + i * 0.16),
                }),
              );
            });
            S.pill("node", 270, 490, { size: 44, fill: P.orange, q: S.q("n", 0.5, 0.2), rot: -0.04 });
            S.pill("edge", 535, 262, { size: 44, fill: P.blue, q: S.q("e", 0.5, 0.3), rot: -0.04 });
            S.dot(1428, 650, 1, {
              mood: [
                [1, "happy"],
                [4, "ask"],
                [5, "joy"],
              ],
              look: [
                [1, [-0.8, -0.3]],
                [4, [-0.8, -0.5]],
              ],
              L: [
                [1, [-1.45, 0.5]],
                ["c", [-1.35, -0.8]],
                [3, [-1.45, 0.5]],
              ],
            });
            S.show([4, 0.1], 5, () => S.bubble("Not a bar chart?", 1060, 790, { w: 400, size: 40, tail: [1, -0.2] }));
          },
        },
        {
          name: "Graphs are everywhere",
          bg: "blue",
          say: [
            "Once you look for graphs, you see them everywhere. [a]Friendships. [b]Roads between cities. [c]Web pages that link to each other.",
            "Sometimes the graph is hidden. [d]A molecule is atoms joined by bonds. [f]A computer program is functions calling other functions.",
            "[q]So this is the big question of the course. Can the connections help us predict things better?",
          ],
          draw(S) {
            const { P } = S;
            if (!S.on("q", 0.7))
              S.layer(1 - S.win("q", null, 0.6), () => {
                S.title("Graphs are *everywhere*", { col: P.white, mcol: P.yellow, mtext: P.ink });
                const box = (cue, x, y, w, h, name, fn, col) => {
                  S.slot(x, y, w, h, { q: S.q(1, 0.5, 0.4) * (1 - S.q(cue)), col: P.white, a: 0.45 });
                  if (!S.on(cue)) return;
                  S.layer(S.win(cue, null, 0.5), () => {
                    S.card(x, y, w, h, { q: S.e(cue) / 0.55, sh: "#2C50D0" });
                    S.at(x + w / 2, y + h / 2 - 28, fn, { k: S.back(S.e(cue, 0.05) / 0.55) });
                    S.pill(name, x + w / 2, y + h - 49, {
                      size: 32,
                      fill: col,
                      q: S.q(cue, 0.5, 0.25),
                      col: [P.yellow, P.pink, P.lilac].includes(col) ? P.ink : P.white,
                    });
                  });
                };
                box(
                  "a",
                  130,
                  205,
                  420,
                  290,
                  "friendships",
                  () => {
                    const f = [
                        ["zoe", -120, -22],
                        ["cal", 0, 28],
                        ["dia", 120, -32],
                      ],
                      s = f.map((v) => S.sFace(v[1], v[2], 52));
                    S.link(s[0], s[1], { q: S.q("a", 0.5, 0.5), w: 7 });
                    S.link(s[1], s[2], { q: S.q("a", 0.5, 0.7), w: 7 });
                    f.forEach((v) => S.face(v[0], v[1], v[2], 52));
                  },
                  P.orange,
                );
                box(
                  "b",
                  590,
                  205,
                  420,
                  290,
                  "roads",
                  () => {
                    const c = [
                        [-140, 32],
                        [-40, -58],
                        [55, 32],
                        [145, -42],
                      ],
                      s = c.map((p) => S.sC(p[0], p[1], 20));
                    let first;
                    [
                      [0, 1],
                      [1, 2],
                      [2, 3],
                      [0, 2],
                    ].forEach(([i, j], k) => {
                      const p = S.link(s[i], s[j], {
                        q: S.q("b", 0.6, 0.3 + k * 0.12),
                        w: 16,
                        col: P.soft,
                        bend: 0.12,
                      });
                      if (!k) first = p;
                      S.poly(p, { q: S.q("b", 0.6, 0.4 + k * 0.12), col: P.white, w: 3, dash: [10, 10] });
                    });
                    c.forEach((p) => {
                      S.circ(p[0], p[1], 20, P.pink, P.ink, 5);
                      S.circ(p[0], p[1], 7, P.white);
                    });
                    S.packet(first, (S.e("b", 1.2) / 2.4) % 1.3, { r: 20 });
                  },
                  P.pink,
                );
                box(
                  "c",
                  1050,
                  205,
                  420,
                  290,
                  "web pages",
                  () => {
                    const a = [
                        [-130, -34],
                        [0, 34],
                        [130, -34],
                      ],
                      s = a.map((p) => S.sPage(...p, 92));
                    S.link(s[0], s[1], { arrow: 1, q: S.q("c", 0.5, 0.5), w: 5 });
                    S.link(s[1], s[2], { arrow: 1, q: S.q("c", 0.5, 0.7), w: 5 });
                    S.link(s[0], s[2], { arrow: 1, q: S.q("c", 0.5, 0.9), w: 5, bend: -0.16 });
                    a.forEach((p, i) => S.page(...p, 92, { label: "123"[i], bar: [P.orange, P.yellow, P.pink][i] }));
                  },
                  P.yellow,
                );
                box(
                  "d",
                  270,
                  525,
                  420,
                  290,
                  "molecule",
                  () => {
                    const h = [];
                    for (let i = 0; i < 6; i++) {
                      const a = -S.PI / 2 + (i * S.PI) / 3;
                      h.push(S.sC(Math.cos(a) * 68 - 32, Math.sin(a) * 68 - 2, 19, 4));
                    }
                    for (let i = 0; i < 6; i++) S.link(h[i], h[(i + 1) % 6], { q: S.q("d", 0.4, 0.3 + i * 0.1), w: 7 });
                    const o = S.sC(116, -62, 27);
                    S.link(h[1], o, { q: S.q("d", 0.4, 0.95), w: 7 });
                    h.forEach((p, i) => S.circ(p.x, p.y, 19, i === 4 ? P.blue : P.ink, P.ink, 4));
                    S.circ(o.x, o.y, 27, P.orange, P.ink, 5);
                    S.txt("O", o.x, o.y, { size: 30, f: S.F.h, col: P.white });
                  },
                  P.orange,
                );
                box(
                  "f",
                  730,
                  525,
                  420,
                  290,
                  "code",
                  () => {
                    const b = [
                        [0, -62, "main"],
                        [-104, 40, "load"],
                        [104, 40, "train"],
                      ],
                      s = b.map((v) => S.sBox(v[0], v[1], 152, 62));
                    const e = S.link(s[0], s[1], { q: S.q("f", 0.5, 0.4), w: 6, arrow: 1 });
                    S.link(s[0], s[2], { q: S.q("f", 0.5, 0.6), w: 6, arrow: 1 });
                    b.forEach(([x, y, t], i) => {
                      S.rr(x - 76, y - 31, 152, 62, 14);
                      S.fill([P.yellow, P.sky, P.pink][i], P.ink, 5);
                      S.txt(t + "()", x, y, { size: 32, w: 800 });
                    });
                  },
                  P.lilac,
                );
              });
            if (S.on("q")) {
              S.circ(700, 455, 355 * S.back(S.e("q", 0.3) / 0.7), P.yellow);
              S.title("Can the", { x: 700, y: 295, size: 84, e: S.e("q", 0.5) });
              S.title("*connections*", { x: 700, y: 415, size: 112, mcol: P.orange, mtext: P.white, e: S.e("q", 0.8) });
              S.title("help us predict?", { x: 700, y: 540, size: 84, e: S.e("q", 1.1) });
              S.doodle("spark", 1120, 215, 56, P.cream, { q: S.q("q", 0.6, 1.5) });
              S.doodle("rays", 300, 230, 64, P.pink, { q: S.q("q", 0.6, 1.5), rot: -0.6 });
            }
            S.dot(
              S.key(
                [
                  [1, 1360],
                  [["q", 0.5], 1310],
                ],
                1,
              ),
              S.key(
                [
                  [1, 725],
                  [["q", 0.5], 650],
                ],
                1,
              ),
              S.key(
                [
                  [1, 0.85],
                  [["q", 0.5], 1.3],
                ],
                1,
              ),
              {
                mood: [
                  [1, "wow"],
                  ["a", "happy"],
                  ["q", "think"],
                ],
                look: [-1, -0.5],
              },
            );
          },
        },
        {
          name: "Why graphs are hard",
          bg: "yellow",
          say: [
            "So what makes graphs hard? Most deep learning tools expect tidy data. [t]A sentence is a line of words. [i]A photo is a neat grid of small squares.",
            "A graph is not tidy. [g]It can have any size and any shape. There is no left or right, no top or bottom.",
            "And there is no first node. [n]I can number the nodes like this, [m]or like this. [s]It is still exactly the same graph.",
            "[w]So our method must give the same answer, whichever way we number it.",
          ],
          draw(S) {
            const { P } = S,
              o = { mcol: P.orange, mtext: P.white };
            S.titles([
              [1, "Computers like *tidy* data", { mcol: P.blue, mtext: P.white }],
              [2, "A graph is *messy*", o],
              [3, "There is no *first* node", o],
              [4, "Same graph, *same* answer", o],
            ]);
            if (!S.on(2, 0.6))
              S.layer(1 - S.win(2, null, 0.55), () => {
                S.slot(110, 235, 660, 420, { q: S.q(1, 0.5, 0.5) * (1 - S.q("t")) });
                S.slot(830, 235, 660, 420, { q: S.q(1, 0.5, 0.7) * (1 - S.q("i")) });
                if (S.on("t"))
                  S.layer(S.win("t", null, 0.5), () => {
                    S.card(110, 235, 660, 420, { q: S.e("t") / 0.55, sh: "#E3A400" });
                    const w = ["Graphs", "are", "really", "fun"],
                      ws = w.map((v) => S.mw(v, 36, S.F.h) + 34),
                      G = 34,
                      tot = ws.reduce((a, b) => a + b, 0) + G * 3;
                    let x = 440 - tot / 2;
                    const bx = ws.map((v) => {
                      const q = S.sBox(x + v / 2, 410, v, 74);
                      x += v + G;
                      return q;
                    });
                    for (let i = 0; i < 3; i++) S.link(bx[i], bx[i + 1], { w: 6, q: S.q("t", 0.35, 0.75 + i * 0.18) });
                    w.forEach((t, i) =>
                      S.at(
                        bx[i].x,
                        410,
                        () => {
                          S.rr(-ws[i] / 2, -37, ws[i], 74, 18);
                          S.fill([P.orange, P.sky, P.pink, P.lilac][i], P.ink, 5);
                          S.txt(t, 0, 0, { size: 36, f: S.F.h });
                        },
                        { k: S.back(S.e("t", 0.3 + i * 0.18) / 0.45) },
                      ),
                    );
                    S.txt("text: a line", 440, 590, { size: 44, f: S.F.h, a: S.q("t", 0.5, 0.9) });
                  });
                if (S.on("i"))
                  S.layer(S.win("i", null, 0.5), () => {
                    S.card(830, 235, 660, 420, { q: S.e("i") / 0.55, sh: "#E3A400" });
                    "0011100,0111110,1101011,1111111,1011101,0100010".split(",").forEach((r, y) =>
                      [...r].forEach((v, x) =>
                        S.at(
                          1160 + (x - 3) * 44,
                          400 + (y - 2.5) * 44,
                          () => {
                            S.rr(-20, -20, 40, 40, 8);
                            S.fill(v === "1" ? P.orange : "#FFE9B8");
                          },
                          { k: S.back(S.e("i", 0.3 + (x + y) * 0.05) / 0.35) },
                        ),
                      ),
                    );
                    S.txt("photo: a grid", 1160, 590, { size: 44, f: S.F.h, a: S.q("i", 0.5, 1) });
                  });
              });
            if (S.on(2)) {
              S.card(140, 205, 820, 600, { q: S.e(2, 0.35) / 0.6, sh: "#E3A400" });
              const A = [
                  [270, 350],
                  [480, 300],
                  [420, 500],
                  [690, 380],
                  [620, 650],
                  [850, 560],
                  [330, 690],
                ],
                B = [
                  [260, 570],
                  [340, 340],
                  [560, 500],
                  [640, 300],
                  [870, 350],
                  [830, 650],
                  [480, 710],
                ],
                E = [
                  [0, 1],
                  [0, 2],
                  [1, 3],
                  [2, 3],
                  [2, 4],
                  [3, 5],
                  [4, 5],
                  [2, 6],
                ];
              const k = S.q("g", 1.6, 1.6) * (1 - S.q(3, 1.4)) + S.q("s", 1.6, 0.2);
              const pos = A.map((a, i) => [S.lerp(a[0], B[i][0], k) + Math.sin(S.t + i) * 3, S.lerp(a[1], B[i][1], k)]);
              E.forEach(([a, b], i) =>
                S.link(S.sC(...pos[a], 48, 6), S.sC(...pos[b], 48, 6), { q: S.q(2, 0.5, 1.3 + i * 0.08), w: 8 }),
              );
              const n1 = [1, 2, 3, 4, 5, 6, 7],
                n2 = [4, 7, 1, 6, 2, 5, 3],
                cs = [P.orange, P.sky, P.pink, P.lilac, P.yellow, P.blue, P.cream];
              pos.forEach((p, i) =>
                S.at(
                  p[0],
                  p[1],
                  () => {
                    S.circ(0, 0, 48, cs[i], P.ink, 6);
                    const u = S.q("m", 0.5, i * 0.09);
                    if (S.on("n"))
                      S.at(
                        0,
                        0,
                        () =>
                          S.txt((u > 0.5 ? n2 : n1)[i], 0, 0, { size: 46, f: S.F.h, col: i === 5 ? P.white : P.ink }),
                        { k: 1, ky: Math.max(0.02, Math.abs(Math.cos(u * S.PI))), a: S.q("n", 0.4, i * 0.09) },
                      );
                  },
                  { k: S.back(S.e(2, 0.7 + i * 0.09) / 0.5) },
                ),
              );
              S.show(1, 3, () =>
                [
                  ["any size", 0.4, P.orange],
                  ["any shape", 1.5, P.blue],
                  ["no left or right", 3, P.ink],
                ].forEach(([t, d, f], i) =>
                  S.pill(t, 1250, 280 + i * 105, {
                    size: 46,
                    fill: f,
                    q: S.q("g", 0.5, d),
                    rot: [-0.03, 0.03, -0.02][i],
                  }),
                ),
              );
              S.show(["s", 0.6], 4, () =>
                S.bubble("Different numbers, same graph!", 1230, 390, { w: 420, size: 40, tail: [-0.4, 1] }),
              );
              if (S.on(4))
                S.bubble("Any order is fine", 1230, 400, { w: 420, size: 42, q: S.q(4, 0.5, 0.3), tail: [-0.4, 1] });
            }
            S.dot(
              S.key(
                [
                  [1, 800],
                  [[2, 0.35], 1250],
                ],
                1.2,
              ),
              S.key(
                [
                  [1, 775],
                  [[2, 0.35], 718],
                ],
                1.2,
              ),
              S.key(
                [
                  [1, 0.56],
                  [[2, 0.35], 1.06],
                ],
                1.2,
              ),
              {
                mood: [
                  [1, "happy"],
                  [2, "wow"],
                  [3, "think"],
                  ["s", "wow"],
                  [4, "joy"],
                ],
                look: [
                  [1, [0, -0.8]],
                  [2, [-1, -0.2]],
                ],
                L: [
                  [1, [-1.45, 0.5]],
                  ["n", [-1.4, -0.4]],
                  [4, [-1.4, -0.9]],
                ],
              },
            );
          },
        },
        {
          name: "A list of numbers",
          bg: "lilac",
          chips: [["v", "vector", "a list of numbers in a fixed order"]],
          say: [
            "Now, how do we feed a graph to a computer? [a]Computers work with numbers. So we give every node a short list of numbers.",
            "[v]Such a list is called a vector. It sounds fancy, but it is only numbers in a fixed order. [n]Here is one for Ana: zero point nine, and zero point two.",
          ],
          draw(S) {
            const { P } = S,
              o = { mcol: P.ink, mtext: P.white };
            S.titles([[1, "A node becomes a list of *numbers*", o]]);
            S.card(90, 205, 1420, 610, { sh: "#8E70E0", q: S.e(1, 0.2) / 0.6 });
            const Y = 470;
            S.link(
              S.sFace(370, Y, 140),
              { x: 905, y: Y, w: 446, h: 176, rad: 20 },
              { arrow: 1, w: 10, q: S.q("a", 0.7, 0.5) },
            );
            S.face("ana", 370, Y, 140, { q: S.e(1, 0.5) / 0.6 });
            S.lab("Ana", 370, Y + 205, { size: 56, q: S.q(1, 0.6, 0.8) });
            if (S.on("a"))
              pair(S, 905, Y, 220, 170, S.q("a", 0.6, 0.9), ["0.9", "0.2"], {
                nq: (i) => S.q("n", 0.5, 1.6 + i * 1.3),
                h0: S.win(["n", 1.6], ["n", 2.9]),
                h1: S.win(["n", 2.9], ["n", 4.4]),
              });
            S.show(["a", 0.9], ["n", 0.35], () =>
              [795, 1015].forEach((x, i) => S.lab("?", x, Y, { size: 88, col: P.mg, q: S.q("a", 0.5, 1.2 + i * 0.3) })),
            );
            S.pill("a vector", 905, Y - 160, { size: 50, fill: P.orange, q: S.q("v", 0.6, 0.2), rot: -0.03 });
            S.pill("numbers in a fixed order", 905, Y + 175, {
              size: 44,
              fill: P.ink,
              q: S.q("v", 0.6, 2.6),
              rot: 0.015,
            });
            S.dot(1365, 650, 1.05, {
              mood: [
                [1, "think"],
                ["v", "wow"],
                ["n", "joy"],
              ],
              look: [-1, -0.4],
              L: [
                [1, [-1.45, 0.5]],
                ["v", [-1.45, -0.4]],
              ],
            });
          },
        },
        {
          name: "A place on the map",
          bg: "paper",
          say: [
            "With two numbers, we can put Ana on a map. [x]Go right by zero point nine, [y]then up by zero point two. That is her spot.",
            "[b]Ben is a friend of Ana, so we want his numbers close to hers. [z]Zoe belongs to another group, so her spot should be far away.",
          ],
          draw(S) {
            const { P } = S;
            S.titles([
              [1, "The numbers are a *place*", { mcol: P.orange, mtext: P.white }],
              [2, "Friends sit *close* together", { mcol: P.orange, mtext: P.white }],
            ]);
            S.card(770, 205, 740, 610, { q: S.e(1, 0.3) / 0.6 });
            map(S, S.q(1, 0.8, 0.8));
            const gx = S.win("x", "y"),
              gy = S.win("y", 2),
              up = S.q(2, 0.9);
            const row = (k, y, q, o) => {
              if (q <= 0) return;
              S.face(k, 185, y, 78, { q });
              S.lab(NMS[k], 345, y, { size: 46, q });
              pair(
                S,
                590,
                y,
                118,
                114,
                q,
                V[k].map((v) => v.toFixed(1)),
                o,
              );
            };
            row("ana", S.lerp(450, 300, up), S.q(1, 0.6, 0.4), { h0: gx, h1: gy });
            row("ben", 490, S.q("b", 0.6));
            row("zoe", 680, S.q("z", 0.6));
            if (S.on("x")) {
              const g = 1 - S.q(2, 0.5);
              S.poly(
                [
                  [mx(0), my(0)],
                  [mx(0.9), my(0)],
                ],
                { q: S.q("x", 1.1, 0.3), col: P.orange, w: 14, alpha: g },
              );
              S.poly(
                [
                  [mx(0.9), my(0)],
                  [mx(0.9), my(0.2)],
                ],
                { q: S.q("y", 0.8, 0.2), col: P.blue, w: 14, alpha: g },
              );
              S.show("x", 2, () => {
                S.pill("0.9 right", mx(0.28), my(0) - 60, { size: 44, fill: P.orange, q: S.q("x", 0.6, 0.6) });
                if (S.on("y"))
                  S.pill("0.2 up", mx(0.9) - 150, my(0.2) - 30, { size: 44, fill: P.blue, q: S.q("y", 0.6, 0.5) });
              });
            }
            const pr = S.win(["b", 2.6], null, 0.6);
            if (pr > 0)
              S.poly(
                [
                  [mx(0.9), my(0.2)],
                  [mx(0.8), my(0.1)],
                ],
                { q: pr, col: P.orange, w: 10, dash: [4, 18] },
              );
            const pt = (k, q) => q > 0 && S.face(k, mx(V[k][0]), my(V[k][1]), 44, { q });
            pt("ben", S.q("b", 0.6, 2));
            pt("zoe", S.q("z", 0.6, 2));
            pt("ana", S.q("y", 0.6, 0.9));
            S.dot(1335, 395, 0.72, {
              mood: [
                [1, "happy"],
                ["y", "joy"],
                [2, "happy"],
              ],
              look: [-0.2, 0.9],
            });
          },
        },
        {
          name: "Close or far",
          bg: "blue",
          say: [
            "How do we see that in the numbers? Compare them one at a time. [d]Ana and Ben differ by only zero point one, both times. [e]Ana and Zoe differ by zero point eight, and zero point seven. That is a big gap.",
          ],
          draw(S) {
            const { P } = S;
            S.title("Friends sit *close* together", { col: P.white, mcol: P.yellow, mtext: P.ink });
            S.card(90, 205, 1420, 610, { sh: "#2C50D0", q: S.e(1) / 0.6 });
            map(S, S.q(1, 0.6, 0.2));
            const pr = (a, b, w, col) => {
              if (w > 0)
                S.poly(
                  [
                    [mx(V[a][0]), my(V[a][1])],
                    [mx(V[b][0]), my(V[b][1])],
                  ],
                  { col, w: 12, q: w, dash: [4, 22] },
                );
            };
            pr("ana", "zoe", S.win("e", null, 1), P.ml);
            pr("ana", "ben", S.win("d", "e", 0.6), P.orange);
            for (const k of ["ben", "zoe", "ana"]) S.face(k, mx(V[k][0]), my(V[k][1]), 46);
            const early = S.win(1, "d", 0.5, 0.4);
            if (early > 0)
              S.fade(early, () => {
                S.face("ana", 270, 400, 80);
                S.face("ben", 470, 400, 80);
                S.lab("How far apart?", 370, 570, { size: 56, q: S.q(1, 0.6, 0.6) });
              });
            [
              ["ben", "d", P.orange, 350, "close", 2.8],
              ["zoe", "e", P.ml, 650, "far", 4.2],
            ].forEach(([b, c, col, y, w, dl], n) => {
              if (!S.on(c)) return;
              S.fade(n ? 1 : 1 - S.q("e", 0.6) * 0.55, () => {
                S.face("ana", 185, y - 40, 58, { q: S.q(c, 0.5) });
                S.face(b, 300, y - 40, 58, { q: S.q(c, 0.5, 0.1) });
                S.pill(w, 243, y + 66, { size: 46, fill: col, q: S.q(c, 0.6, dl) });
                [0, 1].forEach((i) => {
                  const hi = Math.max(V.ana[i], V[b][i]),
                    lo = Math.min(V.ana[i], V[b][i]),
                    yy = y - 46 + i * 92,
                    q = (d) => S.q(c, 0.5, 0.6 + i * 1.2 + d);
                  S.lab(`${hi.toFixed(1)} − ${lo.toFixed(1)} =`, 392, yy, { size: 58, al: "l", q: q(0) });
                  S.lab((hi - lo).toFixed(1), 748, yy, { size: 66, col: n ? P.ml : P.mo, q: q(0.6) });
                });
              });
            });
            S.dot(1335, 395, 0.72, {
              mood: [
                [1, "think"],
                ["d", "happy"],
                ["e", "wow"],
              ],
              look: [-0.2, 0.9],
            });
          },
        },
        {
          name: "The idea in one line",
          bg: "orange",
          say: [
            "People write this whole idea in one short line. [f]Let us read it, one symbol at a time.",
            "[u]{*u*|u} is one node, for example Ana.",
            "[ff]{*f*|f} is a machine. A node goes in, and a list of numbers comes out.",
            "[ar]The arrow means: turns into.",
          ],
          draw(S) {
            const { P } = S,
              C = { 1: P.ml, 2: P.mo, 3: P.ink, 4: P.mb, 5: P.mp };
            S.title("The idea in *one* line", { col: P.white, mcol: P.yellow, mtext: P.ink });
            S.card(90, 205, 1420, 610, { sh: "#D9501F", q: S.e(1) / 0.6 });
            const g = S.q("u", 0.8, -0.3),
              X = S.lerp(705, 720, g),
              Y = S.lerp(510, 335, g),
              Z = S.lerp(188, 170, g),
              od = { 1: 0, 0: 1, 2: 2, 3: 3, 4: 4, 5: 5 },
              B = (k) => S.box("f", X, Y, Z, k);
            S.eq("f", X, Y, Z, {
              cols: C,
              q: (k) => S.q(1, 0.6, 0.6 + od[k] * 0.2),
              focus: [
                [1, null],
                ["u", [2]],
                ["ff", [1]],
                ["ar", [3]],
              ],
            });
            [
              ["u", "ff", "one node", 2, P.orange],
              ["ff", "ar", "a machine", 1, P.ml],
              ["ar", null, "turns into", 3, P.ink],
            ].forEach(([a, b, t, k, f]) => {
              const v = S.win(a, b, 0.3, 0.3);
              if (v > 0) S.fade(v, () => S.pin(t, B(k).cx, 478, { size: 44, fill: f, q: S.q(a, 0.5, 0.2) }));
            });
            idea(S, S.q("u", 0.6, 0.1), S.q("ff", 0.6, 0.2), S.q("ff", 0.6, 2.2), S.q("ar", 0.6, 0.2), [["ff", 1.2]]);
            S.dot(1385, 372, 0.72, {
              mood: [
                [1, "wow"],
                [2, "happy"],
              ],
              look: [-0.8, 0.1],
              L: [
                [1, [-1.35, -0.75]],
                [2, [-1.45, 0.5]],
              ],
            });
          },
        },
        {
          name: "What comes out",
          bg: "paper",
          chips: [["e", "embedding", "the list of numbers that stands for a node"]],
          say: [
            "[r]This fancy {R|R} means ordinary numbers, the kind you find on a ruler. [d]The small {*d*|d} says how many of them are in the list. For Ana it is two.",
            "[w]So, read aloud: {*f*|f} turns a node {*u*|u} into a list of {*d*|d} numbers. [e]That list has a name you will hear all the time. It is the embedding of the node.",
          ],
          draw(S) {
            const { P } = S,
              C = { 1: P.ml, 2: P.mo, 3: P.ink, 4: P.mb, 5: P.mp },
              o = { mcol: P.orange, mtext: P.white };
            S.titles([
              [1, "What comes *out?*", o],
              ["e", "The *embedding* of a node", o],
            ]);
            S.card(90, 205, 1420, 610, { q: S.e(1) / 0.6 });
            const X = 720,
              Y = 335,
              Z = 170,
              B = (k) => S.box("f", X, Y, Z, k);
            S.eq("f", X, Y, Z, {
              cols: C,
              focus: [
                [1, null],
                ["r", [4]],
                ["d", [5]],
                ["w", null],
                [
                  ["w", 0.9],
                  [1, 2],
                ],
                [
                  ["w", 2.4],
                  [4, 5],
                ],
                ["e", null],
              ],
            });
            S.show(
              "r",
              "d",
              () => S.pill("ordinary numbers", B(4).cx - 60, 478, { size: 44, fill: P.blue, q: S.q("r", 0.5, 0.3) }),
              0.3,
              0.3,
            );
            S.show(
              "d",
              "w",
              () => S.pill("how many: 2", B(5).cx - 60, 478, { size: 44, fill: P.mp, q: S.q("d", 0.5, 0.3) }),
              0.3,
              0.3,
            );
            idea(
              S,
              1,
              1,
              1,
              1,
              [
                ["w", 0.8],
                ["e", 0.6],
              ],
              S.win("d", "w"),
            );
            if (S.on("e"))
              S.pill("embedding", 1215, 500, {
                size: 46,
                fill: P.yellow,
                col: P.ink,
                q: S.q("e", 0.6, 2.6),
                rot: -0.03,
              });
            S.dot(1385, 372, 0.72, {
              mood: [
                [1, "happy"],
                ["w", "joy"],
              ],
              look: [-0.8, 0.4],
              L: [
                [1, [-1.45, 0.5]],
                ["w", [-1.35, -0.8]],
              ],
            });
          },
        },
        {
          name: "Who picks the numbers?",
          bg: "pink",
          chips: [
            ["h", "hand-made features", "numbers about a node that people choose themselves"],
            ["l", "representation learning", "the computer finds good numbers for each node by itself"],
          ],
          say: [
            "Dot: But who picks the numbers?",
            "For a long time, people did. [h]They sat down and designed clues by hand: how many friends, how many triangles. [r]And they started again for every new problem.",
            "In this course, [l]the computer finds good numbers by itself, straight from the graph. This is called representation learning.",
          ],
          draw(S) {
            const { P } = S;
            S.titles([
              [1, "Who picks the *numbers?*"],
              [3, "The computer *learns* them", { mcol: P.blue, mtext: P.white }],
            ]);
            S.show([1, 0.5], [2, -0.75], () =>
              S.bubble("Who picks the numbers?", 1080, 400, { w: 560, size: 54, tail: [-1, 0.6] }),
            );
            if (S.on(2) && !S.on(3, 0.6))
              S.layer(1 - S.win(3, null, 0.55), () => {
                S.card(120, 220, 1130, 560, { q: S.e(2, 0.4) / 0.6, sh: "#F06E98" });
                S.face("eli", 330, 460, 145, {
                  q: S.e(2, 0.5) / 0.6,
                  mood: [
                    [2, "think"],
                    ["r", "sad"],
                  ],
                  look: [1, 0.2],
                });
                S.txt("by hand", 330, 680, { size: 46, f: S.F.h, a: S.q(2, 0.5, 0.8) });
                [
                  ["friends", "4", P.orange],
                  ["triangles", "2", P.blue],
                  ["bridges", "1", P.lilac],
                ].forEach(([t, v, f], i) => {
                  const gone = S.q("r", 0.5, 0.4 + i * 0.15);
                  S.at(
                    870,
                    335 + i * 155,
                    () => {
                      S.rr(-300, -62, 600, 124, 30);
                      S.fill(P.cream, P.ink, 5);
                      S.txt(t, -255, 0, { al: "l", size: 46, f: S.F.h });
                      S.fade(1 - gone, () => S.pill(v, 220, 0, { size: 50, fill: f }));
                      S.fade(gone, () => S.pill("?", 220, 0, { size: 50, fill: P.pink }));
                    },
                    { k: S.back(S.e("h", 0.4 + i * 0.8) / 0.55), rot: gone * (i - 1) * 0.04 },
                  );
                });
                S.pill("new problem!", 1090, 225, { size: 44, fill: P.ink, q: S.q("r", 0.5, 0.2), rot: 0.05 });
              });
            if (S.on(3)) {
              S.card(110, 215, 560, 570, { sh: "#F06E98", q: S.e(3, 0.35) / 0.6 });
              S.card(930, 215, 560, 570, { sh: "#F06E98", q: S.e(3, 0.5) / 0.6 });
              const a = S.q(3, 0.5, 0.9);
              const G = [
                  [230, 360, "ana"],
                  [250, 600, "ben"],
                  [400, 470, "cal"],
                  [545, 340, "zoe"],
                  [545, 640, "dia"],
                ],
                E = [
                  [0, 1],
                  [0, 2],
                  [1, 2],
                  [2, 3],
                  [2, 4],
                  [3, 4],
                ],
                M = [
                  [1065, 350],
                  [1090, 470],
                  [1180, 390],
                  [1385, 560],
                  [1330, 660],
                ];
              S.fade(a, () => {
                E.forEach(([p, q]) => S.link(S.sFace(G[p][0], G[p][1], 56), S.sFace(G[q][0], G[q][1], 56), { w: 7 }));
                S.poly(
                  [
                    [985, 735],
                    [985, 262],
                  ],
                  { w: 6 },
                );
                S.poly(
                  [
                    [985, 735],
                    [1448, 735],
                  ],
                  { w: 6 },
                );
                S.head(
                  [
                    [985, 320],
                    [985, 250],
                  ],
                  1,
                  P.ink,
                  6,
                );
                S.head(
                  [
                    [1390, 735],
                    [1460, 735],
                  ],
                  1,
                  P.ink,
                  6,
                );
                G.forEach((g) => S.face(g[2], g[0], g[1], 56));
              });
              S.link(S.sBox(390, 430, 560, 570, 0), S.sBox(1210, 430, 560, 570, 0), {
                w: 12,
                arrow: 1,
                q: S.q("l", 0.7),
              });
              G.forEach((g, i) => {
                const q = S.io(S.e("l", 0.6 + i * 0.18) / 1.6);
                if (q > 0) {
                  const j = (1 - S.io(S.e("l", 2.2) / 2.6)) * Math.sin(S.t * 2.2 + i * 2) * 30 * q;
                  S.face(
                    g[2],
                    S.lerp(g[0], M[i][0], q) + j,
                    S.lerp(g[1], M[i][1], q) + j * 0.6 - Math.sin(q * S.PI) * 90,
                    S.lerp(56, 46, q),
                    { a: S.cl(q * 8) },
                  );
                }
              });
              S.pill("learn", 800, 365, { size: 46, fill: P.blue, q: S.q("l", 0.5, 0.3) });
            }
            S.dot(
              S.key(
                [
                  [1, 500],
                  [[2, -0.4], 1400],
                  [[3, 0.4], 800],
                ],
                1.2,
              ),
              S.key(
                [
                  [1, 540],
                  [[2, -0.4], 690],
                  [[3, 0.4], 650],
                ],
                1.2,
              ),
              S.key(
                [
                  [1, 2],
                  [[2, -0.4], 0.95],
                  [[3, 0.4], 0.8],
                ],
                1.2,
              ),
              {
                mood: [
                  [1, "ask"],
                  [2, "happy"],
                  ["r", "sad"],
                  [3, "joy"],
                ],
                look: [
                  [1, [0.6, -0.4]],
                  [2, [-1, -0.2]],
                  [3, [0, -0.6]],
                ],
                R: [
                  [1, [1.4, -0.7]],
                  [2, [1.45, 0.5]],
                ],
              },
            );
          },
        },
        {
          name: "Now we can predict",
          bg: "paper",
          say: [
            "And once every node has good numbers, we can answer real questions. [a]About one node: is this account a robot? [b]About a pair: will these two become friends? [c]About a whole graph: is this molecule safe?",
          ],
          draw(S) {
            const { P } = S;
            S.title("Now we can *predict*", { mcol: P.orange, mtext: P.white });
            const C = (cue, i, col, t, sub, fn) => {
              const x = 90 + i * 400;
              S.slot(x, 220, 370, 540, { q: S.q(1, 0.5, 0.5 + i * 0.12) * (1 - S.q(cue)) });
              if (!S.on(cue)) return;
              S.layer(S.win(cue, null, 0.5), () => {
                S.card(x, 220, 370, 540, { fill: col, q: S.e(cue) / 0.55 });
                S.at(x + 185, 415, fn, { k: S.back(S.e(cue, 0.05) / 0.55) });
                S.txt(t, x + 185, 615, { size: 48, f: S.F.h, col: i === 1 ? P.white : P.ink });
                S.para(sub, x + 185, 690, { size: 32, max: 330, col: i === 1 ? P.white : P.ink });
              });
            };
            C("a", 0, P.yellow, "one node", "Is this a robot?", () => {
              const b = S.sBox(0, 0, 124, 112, 6);
              [
                [-118, -92],
                [-122, 72],
                [116, -96],
                [120, 78],
              ].forEach((p) => {
                S.link(b, S.sC(...p, 24), { w: 7 });
                S.circ(...p, 24, P.cream, P.ink, 5);
              });
              S.poly(
                [
                  [0, -56],
                  [0, -86],
                ],
                { w: 6 },
              );
              S.circ(0, -92, 11, P.orange, P.ink, 5);
              S.rr(-62, -56, 124, 112, 26);
              S.fill(P.sky, P.ink, 6);
              const g = S.mix(P.ink, P.orange, 0.5 + 0.5 * Math.sin(S.t * 3));
              S.circ(-25, -8, 14, g, P.ink, 4);
              S.circ(25, -8, 14, g, P.ink, 4);
              S.poly(
                [
                  [-26, 28],
                  [26, 28],
                ],
                { w: 6 },
              );
            });
            C("b", 1, P.blue, "a pair", "Will they be friends?", () => {
              S.link(S.sFace(-98, 0, 62), S.sFace(98, 0, 62), {
                w: 9,
                col: P.yellow,
                dash: [4, 20],
                q: S.q("b", 0.8, 0.4),
              });
              S.face("ben", -98, 0, 62, { look: [1, 0] });
              S.face("dia", 98, 0, 62, {
                look: [-1, 0],
                mood: [
                  [1, "happy"],
                  [["b", 1.6], "joy"],
                ],
              });
              S.doodle("heart", 0, -82, 32, P.pink, { q: S.q("b", 0.6, 1.4) });
            });
            C("c", 2, P.pink, "a whole graph", "Is this molecule safe?", () => {
              const h = [];
              for (let i = 0; i < 6; i++) {
                const a = -S.PI / 2 + (i * S.PI) / 3 + Math.sin(S.t * 0.6) * 0.06;
                h.push(S.sC(Math.cos(a) * 64 - 18, Math.sin(a) * 64, 21));
              }
              const o = S.sC(88, -70, 25, 6);
              h.forEach((p, i) => S.link(p, h[(i + 1) % 6], { w: 8 }));
              S.link(h[1], o, { w: 8 });
              h.forEach((p, i) => S.circ(p.x, p.y, 21, i % 3 ? P.ink : P.blue, P.ink, 5));
              S.circ(o.x, o.y, 25, P.orange, P.ink, 6);
              S.scribble(4, -8, 144, 136, { q: S.q("c", 1.2, 0.7), col: P.white, w: 9 });
            });
            S.dot(1425, 640, 0.95, {
              mood: [
                [1, "happy"],
                ["a", "think"],
                ["b", "joy"],
                ["c", "wow"],
              ],
              look: [-1, -0.3],
              L: [
                [1, [-1.45, 0.5]],
                ["a", [-1.4, -0.5]],
              ],
            });
          },
        },
        {
          name: "Three things to remember",
          bg: "blue",
          say: [
            "Three things to remember. [a]A graph is nodes joined by edges. [b]It has no fixed shape, and no first node. [c]We turn each node into a list of numbers, so that similar nodes end up close together.",
            "[z]Well done. That is lesson one!",
          ],
          draw(S) {
            const { P } = S;
            S.title("Three things to *remember*", { col: P.white, mcol: P.yellow, mtext: P.ink });
            [
              ["a", "A graph is nodes joined by edges", P.orange],
              ["b", "No fixed shape, and no first node", P.pink],
              ["c", "Each node becomes a list of numbers. Similar nodes end up close.", P.lilac],
            ].forEach(([cue, t, f], i) => {
              const y = 225 + i * 190;
              S.slot(120, y, 980, 155, { q: S.q(1, 0.5, 0.4 + i * 0.12) * (1 - S.q(cue)), col: P.white, a: 0.45 });
              if (S.on(cue))
                S.layer(S.win(cue, null, 0.5), () => {
                  S.card(120, y, 980, 155, { q: S.e(cue) / 0.5, sh: "#2C50D0" });
                  S.circ(205, y + 77, 46 * S.back(S.e(cue, 0.1) / 0.5), f, P.ink, 5);
                  S.txt(i + 1, 205, y + 77, { size: 50, f: S.F.h, a: S.q(cue, 0.4, 0.2) });
                  S.fade(S.q(cue, 0.4, 0.2), () => S.para(t, 280, y + 77, { al: "l", size: 42, max: 780, f: S.F.h }));
                });
            });
            if (S.on("z"))
              for (let i = 0; i < 18; i++) {
                const e = S.e("z", i * 0.06);
                if (e > 0 && e < 4.5)
                  S.at(
                    1330 + S.nz(i, 1) * 250,
                    205 + S.nz(i, 2) * 50 + e * e * 26,
                    () =>
                      S.doodle(
                        ["spark", "ring", "heart"][i % 3],
                        0,
                        0,
                        20 * S.back(e / 0.4),
                        [P.yellow, P.pink, P.orange, P.white][i % 4],
                        { sway: 0 },
                      ),
                    { rot: e * 1.6 * S.nz(i, 3), a: S.cl(4 - e) },
                  );
              }
            S.dot(1330, 560, 1.6, {
              mood: [
                [1, "happy"],
                ["z", "joy"],
              ],
              look: [-1, 0],
              L: [
                [1, [-1.5, 0.1]],
                ["z", [-1.35, -0.95]],
              ],
              R: [
                [1, [1.4, 0.5]],
                ["z", [1.35, -0.95]],
              ],
            });
          },
        },
      ],
    };
  })(),
);
