(window.BUILD=window.BUILD||{})["11.2"]={"say":["We want to answer long questions, even when facts are missing. The trick is to use the arrows from TransE. One relation is one arrow. A longer question is simply several arrows, one after the other.","Our question again: which proteins are linked to the side effects of this drug? Start at the drug, at the point one, one. Add the arrow for causes: three to the right, and two up. Add the arrow for linked to: two to the right, and one down. We land at six, two.","The answers should be the proteins close to this point. We never looked at a single side effect, and it does not matter if some edge is missing.","In symbols: the question *q* is the starting point, called the anchor, plus the first arrow, plus the second arrow, and so on.","A longer question only costs one more addition. It does not matter how many things are in the graph.","Why TransE, and not one of the others? Because TransE is good at chains. Two arrows, one after the other, are again an arrow. TransR, DistMult and ComplEx do not chain so easily. RotatE could do it, too. But adding arrows is the simplest.","Now a question with an and. Which drugs treat a disease of this gene, and also cause short breath? Two journeys start at two different places. The answer is where they meet: the things that are in both groups.","But look at the middle of the journey. A gene can be linked to several diseases at once. That is a whole group of points. And with one single point, we cannot describe a group.","So we need something bigger than a point. In the next lesson, that will be a box.","Three things to remember. A question is a starting point, plus one arrow for each step. The answers are the things near the place where you land. But groups of things, and the word and, need more than a single point."],"who":[0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.3182],["b",0,0.5404],["w1",0,0.6768]],"g1":0},{"g0":1,"cues":[["a",1,0.3065],["b",1,0.4674],["c",1,0.6897],["d",2,0]],"g1":2},{"g0":3,"cues":[["a",3,0.0968],["w1",3,0.2177],["b",3,0.5565],["c",4,0]],"g1":4},{"g0":5,"cues":[["a",5,0.3067],["b",5,0.5294]],"g1":5},{"g0":6,"cues":[["a",6,0.134],["b",6,0.6842],["c",7,0]],"g1":8},{"g0":9,"cues":[["a",9,0.1204],["b",9,0.4074],["c",9,0.6759]],"g1":9}],"glyphs":["M33 157Q33 258 109 349T280 441Q340 441 372 389Q373 390 377 395T388 406T404 418Q438 442 450 442Q454 442 457 439T460 434Q460 425 391 149Q320 -135 320 -139Q320 -147 365 -148H390Q396 -156 396 -157T393 -175Q389 -188 383 -194H370Q339 -192 262 -192Q234 -192 211 -192T174 -192T157 -193Q143 -193 143 -185Q143 -182 145 -170Q149 -154 152 -151T172 -148Q220 -148 230 -141Q238 -136 258 -53T279 32Q279 33 272 29Q224 -10 172 -10Q117 -10 75 30T33 157ZM352 326Q329 405 277 405Q242 405 210 374T160 293Q131 214 119 129Q119 126 119 118T118 106Q118 61 136 44T179 26Q233 26 290 98L298 109L352 326Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z","M33 157Q33 258 109 349T280 441Q331 441 370 392Q386 422 416 422Q429 422 439 414T449 394Q449 381 412 234T374 68Q374 43 381 35T402 26Q411 27 422 35Q443 55 463 131Q469 151 473 152Q475 153 483 153H487Q506 153 506 144Q506 138 501 117T481 63T449 13Q436 0 417 -8Q409 -10 393 -10Q359 -10 336 5T306 36L300 51Q299 52 296 50Q294 48 292 46Q233 -10 172 -10Q117 -10 75 30T33 157ZM351 328Q351 334 346 350T323 385T277 405Q242 405 210 374T160 293Q131 214 119 129Q119 126 119 118T118 106Q118 61 136 44T179 26Q217 26 254 59T298 110Q300 114 325 217T351 328Z","M56 237T56 250T70 270H369V420L370 570Q380 583 389 583Q402 583 409 568V270H707Q722 262 722 250T707 230H409V-68Q401 -82 391 -82H389H387Q375 -82 369 -68V230H70Q56 237 56 250Z","M21 287Q22 290 23 295T28 317T38 348T53 381T73 411T99 433T132 442Q161 442 183 430T214 408T225 388Q227 382 228 382T236 389Q284 441 347 441H350Q398 441 422 400Q430 381 430 363Q430 333 417 315T391 292T366 288Q346 288 334 299T322 328Q322 376 378 392Q356 405 342 405Q286 405 239 331Q229 315 224 298T190 165Q156 25 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 114 189T154 366Q154 405 128 405Q107 405 92 377T68 316T57 280Q55 278 41 278H27Q21 284 21 287Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M109 429Q82 429 66 447T50 491Q50 562 103 614T235 666Q326 666 387 610T449 465Q449 422 429 383T381 315T301 241Q265 210 201 149L142 93L218 92Q375 92 385 97Q392 99 409 186V189H449V186Q448 183 436 95T421 3V0H50V19V31Q50 38 56 46T86 81Q115 113 136 137Q145 147 170 174T204 211T233 244T261 278T284 308T305 340T320 369T333 401T340 431T343 464Q343 527 309 573T212 619Q179 619 154 602T119 569T109 550Q109 549 114 549Q132 549 151 535T170 489Q170 464 154 447T109 429Z","M78 250Q78 274 95 292T138 310Q162 310 180 294T199 251Q199 226 182 208T139 190T96 207T78 250ZM525 250Q525 274 542 292T585 310Q609 310 627 294T646 251Q646 226 629 208T586 190T543 207T525 250ZM972 250Q972 274 989 292T1032 310Q1056 310 1074 294T1093 251Q1093 226 1076 208T1033 190T990 207T972 250Z","M21 287Q22 293 24 303T36 341T56 388T89 425T135 442Q171 442 195 424T225 390T231 369Q231 367 232 367L243 378Q304 442 382 442Q436 442 469 415T503 336T465 179T427 52Q427 26 444 26Q450 26 453 27Q482 32 505 65T540 145Q542 153 560 153Q580 153 580 145Q580 144 576 130Q568 101 554 73T508 17T439 -10Q392 -10 371 17T350 73Q350 92 386 193T423 345Q423 404 379 404H374Q288 404 229 303L222 291L189 157Q156 26 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 112 180T152 343Q153 348 153 366Q153 405 129 405Q91 405 66 305Q60 285 60 284Q58 278 41 278H27Q21 284 21 287Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z"],"math":{"q":{"w":13.755,"h":0.583,"d":0.194,"p":[[0,1,1,0,0,1,0,0,460],[1,1,1,1016,0,2,0,0,722],[2,1,1,2350,0,3,0,0,467],[3,0.707,0.707,2868,-150,3,0,0,506],[4,1,1,3792,0,2,0,0,722],[5,1,1,5070,0,4,0,0,430],[6,0.707,0.707,5554,-150,4,0,0,427],[4,1,1,6458,0,2,0,0,722],[5,1,1,7736,0,5,0,0,430],[7,0.707,0.707,8220,-150,5,0,0,449],[4,1,1,9124,0,2,0,0,722],[8,1,1,10124,0,0,0,0,1093],[4,1,1,11518,0,0,0,0,722],[5,1,1,12797,0,6,0,0,430],[9,0.707,0.707,13281,-150,6,0,0,580]],"b":{"0":[10202,-82,12240,583],"1":[33,-194,460,442],"2":[1072,-82,9846,583],"3":[2371,-157,3225,443],"4":[5091,-150,5856,442],"5":[7757,-150,8538,442],"6":[12818,-158,13691,442],"all":[33,-194,13691,583]}},"$0":{"w":0.46,"h":0.442,"d":0.194,"p":[[0,1,1,0,0,0,0,0,460]],"b":{"0":[33,-194,460,442],"all":[33,-194,460,442]}},"$1":{"w":0.942,"h":0.443,"d":0.157,"p":[[2,1,1,0,0,0,0,0,467],[3,0.707,0.707,518,-150,0,0,0,506]],"b":{"0":[21,-157,876,443],"all":[21,-157,876,443]}},"$2":{"w":2.387,"h":0.442,"d":0.194,"p":[[5,1,1,0,0,0,0,0,430],[6,0.707,0.707,484,-150,0,0,0,427],[10,1,1,888,0,0,0,0,210],[5,1,1,1499,0,0,0,0,430],[7,0.707,0.707,1983,-150,0,0,0,449]],"b":{"0":[21,-194,2301,442],"all":[21,-194,2301,442]}}},"symbols":[{"m":"$0","say":"q","mean":"the question, as a point in the space","col":"#E0480E"},{"m":"$1","say":"v sub a","mean":"the anchor: the thing where the question starts","col":"#2456F5"},{"m":"$2","say":"r one, r two","mean":"the relations, as arrows, in the order of the question","col":"#7A45E6"}],"words":[{"word":"query embedding","mean":"a question turned into a place on the map"},{"word":"anchor","mean":"the known thing where the question starts"},{"word":"composition","mean":"two relations in a row make a third one"},{"word":"intersection","mean":"the things that are in both groups"}]};
LESSON(
  (() => {
    const arr = (S, a, b, col, q = 1, o = {}) =>
      S.link(
        { x: a[0], y: a[1], w: 2, h: 2, rad: 1 },
        { x: b[0], y: b[1], w: 2, h: 2, rad: 1 },
        { arrow: 1, w: 12, col, q, ...o },
      );
    return {
      id: "11.2",
      tex: {
        q: "\\t1{q}\\;\\t2{=}\\;\\t3{v_a}\\;\\t2{+}\\;\\t4{r_1}\\;\\t2{+}\\;\\t5{r_2}\\;\\t2{+}\\cdots+\\;\\t6{r_n}",
      },
      symbols: [
        { tex: "q", col: "#E0480E", say: "q", mean: "the question, as a point in the space" },
        { tex: "v_a", col: "#2456F5", say: "v sub a", mean: "the anchor: the thing where the question starts" },
        {
          tex: "r_1,\\,r_2",
          col: "#7A45E6",
          say: "r one, r two",
          mean: "the relations, as arrows, in the order of the question",
        },
      ],
      scenes: [
        {
          name: "A question as a journey",
          bg: "lilac",
          open: { n: "11.2", t: "Questions|*as journeys*", sub: "Answering without walking the graph", size: 124 },
          dot: [985, 720, 0.8],
          chips: [["w1", "query embedding", "a question turned into a place on the map"]],
          say: [
            "We want to answer long questions, even when facts are missing. [a]The trick is to use the arrows from TransE. [b]One relation is one arrow. [w1]A longer question is simply several arrows, one after the other.",
          ],
          draw(S) {
            const { P } = S,
              p = [
                [1120, 600],
                [1240, 330],
                [1440, 420],
              ];
            arr(S, [p[0][0] + 22, p[0][1] - 52], [p[1][0] - 22, p[1][1] + 52], P.orange, S.q("a", 0.7, 1));
            arr(S, [p[1][0] + 52, p[1][1] + 22], [p[2][0] - 56, p[2][1] - 24], P.blue, S.q("b", 0.7, 2));
            p.forEach((q, i) =>
              S.circ(
                ...q,
                54 * S.back(S.q(i < 2 ? "a" : "b", 0.5, [0.2, 1.4, 2.6][i])),
                [P.yellow, P.cream, P.orange][i],
                P.ink,
                6,
              ),
            );
            S.txt("?", p[2][0], p[2][1] + 4, { size: 64 * S.q("b", 0.5, 2.6) + 0.1, f: S.F.h, col: P.white });
          },
        },
        {
          name: "Just add the arrows",
          bg: "yellow",
          t: "Just *add the arrows*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Our question again: which proteins are linked to the side effects of this drug? [a]Start at the drug, at the point one, one. [b]Add the arrow for causes: three to the right, and two up. [c]Add the arrow for linked to: two to the right, and one down. We land at six, two.",
            "[d]The answers should be the proteins close to this point. We never looked at a single side effect, and it does not matter if some edge is missing.",
          ],
          draw(S) {
            const { P } = S,
              pt = (x, y) => [190 + x * 118, 740 - y * 112];
            for (let i = 0; i <= 7; i++) S.poly([pt(i, 0), pt(i, 4)], { w: 3, col: "#E9E1F3" });
            for (let j = 0; j <= 4; j++) S.poly([pt(0, j), pt(7, j)], { w: 3, col: "#E9E1F3" });
            const a = pt(1, 1),
              b = pt(4, 3),
              c = pt(6, 2);
            arr(S, [a[0] + 30, a[1] - 19], [b[0] - 10, b[1] + 7], P.mp, S.q("b", 0.8, 0.8));
            arr(S, [b[0] + 4, b[1] + 2], [c[0] - 34, c[1] - 17], P.blue, S.q("c", 0.8, 0.8));
            S.circ(...b, 11 * S.q("b", 0.4, 1.6), P.ink);
            S.circ(...a, 36 * S.back(S.q("a", 0.5, 0.4)), P.yellow, P.ink, 6);
            S.ico("pill", ...a, 20, { q: S.q("a", 0.5, 0.5) });
            const n = S.q("d", 0.6, 0.6);
            [
              [5.4, 1.4],
              [6.5, 2.5],
              [6.6, 1.4],
              [2.4, 3.4],
              [2.6, 0.5],
            ].forEach((v, i) => {
              const p = pt(...v);
              S.circ(
                ...p,
                25 * S.back(S.q("d", 0.4, 0.2 + i * 0.12)),
                i < 3 ? S.mix(P.lilac, P.orange, n) : P.lilac,
                P.ink,
                5,
              );
              S.ico("protein", ...p, 13, { q: S.q("d", 0.4, 0.3 + i * 0.12) });
            });
            S.circ(...c, 30 * S.back(S.q("c", 0.5, 1.7)), P.ink);
            S.txt("q", c[0], c[1] - 2, { size: 36 * S.q("c", 0.5, 1.7) + 0.1, f: S.F.h, col: P.white });
            S.list(
              [
                ["a", "start (1, 1)", P.ink, 1.4],
                ["b", "causes (3, 2)", P.mp, 1.6],
                ["c", "linked to (2, −1)", P.blue, 1.8],
                ["c", "lands at (6, 2)", P.orange, 5],
              ],
              1230,
              290,
              { dy: 92, size: 36 },
            );
          },
        },
        {
          name: "In symbols",
          bg: "blue",
          t: "The same, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "anchor", "the known thing where the question starts"]],
          say: [
            "In symbols: [a]the question {*q*|q} [w1]is the starting point, called the anchor, [b]plus the first arrow, plus the second arrow, and so on.",
            "[c]A longer question only costs one more addition. It does not matter how many things are in the graph.",
          ],
          draw(S) {
            const { P } = S;
            S.read("q", {
              x: 750,
              y: 440,
              z: 135,
              ly: 650,
              cols: { 1: P.mo, 3: P.mb, 4: P.ml, 5: P.ml, 6: P.ml },
              st: [
                ["a", [3], "the anchor", P.blue],
                ["b", [4, 5, 6], "one arrow per step", P.ml],
                ["c", null, "one more step, one more addition", P.ink],
              ],
            });
          },
        },
        {
          name: "Why TransE?",
          bg: "pink",
          t: "Why *TransE?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["a", "composition", "two relations in a row make a third one"]],
          say: [
            "Why TransE, and not one of the others? Because TransE is good at chains. [a]Two arrows, one after the other, are again an arrow. [b]TransR, DistMult and ComplEx do not chain so easily. RotatE could do it, too. But adding arrows is the simplest.",
          ],
          draw(S) {
            const { P } = S,
              k = S.q("a", 0.8, 1.6),
              p = [
                [260, 640],
                [540, 330],
                [860, 560],
              ];
            arr(S, p[0], [p[1][0] - 6, p[1][1] + 8], P.mp, S.q(1, 0.7, 1), {});
            arr(S, p[1], [p[2][0] - 8, p[2][1] - 6], P.blue, S.q("a", 0.6, 0.3));
            arr(S, p[0], [p[2][0] - 18, p[2][1] + 3], P.orange, k, { w: 16 });
            p.forEach((q, i) => S.circ(...q, 14, P.ink));
            S.pill("still one arrow", 560, 690, { size: 42, q: S.q("a", 0.5, 2.6) });
            ["TransR", "DistMult", "ComplEx"].forEach((t, i) => {
              S.pill(t, 1190, 310 + i * 95, { size: 42, fill: P.lilac, q: S.q("b", 0.4, 0.3 + i * 0.6) });
              S.ico("cross", 1365, 310 + i * 95, 24, { q: S.q("b", 0.4, 0.6 + i * 0.6) });
            });
          },
        },
        {
          name: "The word and",
          bg: "paper",
          t: [[1, "The word *and* is harder"]],
          dot: [1410, 700, 0.75],
          chips: [["b", "intersection", "the things that are in both groups"]],
          say: [
            "Now a question with an and. [a]Which drugs treat a disease of this gene, and also cause short breath? Two journeys start at two different places. [b]The answer is where they meet: the things that are in both groups.",
            "[c]But look at the middle of the journey. A gene can be linked to several diseases at once. That is a whole group of points. And with one single point, we cannot describe a group.",
            "So we need something bigger than a point. In the next lesson, that will be a box.",
          ],
          draw(S) {
            const { P } = S,
              g = (x, y, c, q, n) => {
                for (let i = 0; i < n; i++) {
                  const a = (i / n) * S.PI * 2 + 0.4;
                  S.circ(
                    x + Math.cos(a) * 46,
                    y + Math.sin(a) * 42,
                    20 * S.back(S.q(q[0], 0.4, q[1] + i * 0.1)),
                    c,
                    P.ink,
                    5,
                  );
                }
              };
            const T = (x, y, c, ic, q) => {
              S.circ(x, y, 52 * S.back(q), c, P.ink, 6);
              S.ico(ic, x, y, 28, { q });
            };
            const e = (a, b, c, q) =>
              S.link(
                { x: a[0], y: a[1], w: a[2] || 110, h: a[2] || 110, rad: 55 },
                { x: b[0], y: b[1], w: b[2] || 150, h: b[2] || 150, rad: 75 },
                { arrow: 1, w: 10, col: c, q },
              );
            e([200, 320], [560, 320], P.ml, S.q("a", 0.5, 1));
            e([560, 320, 150], [930, 440, 170], P.blue, S.q("a", 0.5, 2));
            e([200, 660], [930, 520, 170], P.mp, S.q("a", 0.5, 4));
            T(200, 320, P.lilac, "gene", S.q("a", 0.5, 0.2));
            T(200, 660, P.sky, "drop", S.q("a", 0.5, 3.4));
            g(560, 320, P.orange, ["a", 1.6], 4);
            g(930, 480, P.yellow, ["b", 0.4], 3);
            S.pill("linked to", 380, 255, { size: 34, fill: P.ml, q: S.q("a", 0.4, 1.4) });
            S.pill("treated by", 770, 300, { size: 34, fill: P.blue, q: S.q("a", 0.4, 2.4) });
            S.pill("caused by", 560, 660, { size: 34, fill: P.mp, q: S.q("a", 0.4, 4.4) });
            S.pill("in both", 930, 360 - 0, { size: 0.1, q: 0 });
            S.pill("in both", 1130, 480, { size: 42, q: S.q("b", 0.5, 1) });
            const c = S.q("c", 0.6, 0.8);
            if (c > 0) {
              S.c.setLineDash([16, 14]);
              S.circ(560, 320, 100 * S.out(c), null, P.orange, 8);
              S.c.setLineDash([]);
              S.pill("a group, not a point", 560, 455, { size: 36, fill: P.ink, q: S.q("c", 0.5, 1.2) });
            }
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A question is a starting point plus one arrow per step",
            "The answers are the things near the place where you land",
            'Groups, and the word "and", need more than a point',
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A question is a starting point, plus one arrow for each step. [b]The answers are the things near the place where you land. [c]But groups of things, and the word and, need more than a single point.",
          ],
        },
      ],
    };
  })(),
);
