(window.BUILD=window.BUILD||{})["10.2"]={"say":["Search for a famous writer, and a box appears: born here, wrote these books, won this prize. Behind that box is a knowledge graph. Every fact is an arrow between two things.","A fact has three parts. A head, a relation, and a tail. We write them as *h, r, t*. For example: aspirin, treats, headache.","The things are called entities, and they have types, such as drug or disease. So a knowledge graph is a heterogeneous graph, the kind we met in the last lesson.","Knowledge graphs work quietly behind many things. Search boxes. Assistants that answer your questions. And research, for example to connect drugs, genes and diseases.","Some are open to everyone, such as Wikidata, DBpedia, YAGO, and NELL.","These graphs are huge. Freebase, a famous one, has tens of millions of entities, about thirty eight thousand kinds of relations, and three billion facts. And still, most facts are missing.","Look at the people in Freebase. For ninety four out of a hundred, nobody wrote down where they were born. For seventy eight out of a hundred, the nationality is missing.","So the big task is this. You get a head and a relation, and the tail is missing. This writer, genre, and then? The model gives a score to every entity, and the right one should come out on top: science fiction.","This is called knowledge graph completion. In the next lesson, we see five clever ways to do it.","Three things to remember. A knowledge graph stores facts as a head, a relation, and a tail. It is huge, but most facts are missing. So the task is: given a head and a relation, find the missing tail."],"who":[0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.5376]],"g1":0},{"g0":1,"cues":[["a",1,0.1983],["b",1,0.2645],["c",1,0.3636],["w1",1,0.4628],["d",2,0]],"g1":2},{"g0":3,"cues":[["a",3,0.3012],["b",3,0.3855],["c",3,0.6205]],"g1":4},{"g0":5,"cues":[["a",5,0.8191],["b",6,0],["c",6,0.6272]],"g1":6},{"g0":7,"cues":[["a",7,0.119],["b",7,0.5286],["c",8,0]],"g1":8},{"g0":9,"cues":[["a",9,0.1307],["b",9,0.4623],["c",9,0.6633]],"g1":9}],"glyphs":["M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M137 683Q138 683 209 688T282 694Q294 694 294 685Q294 674 258 534Q220 386 220 383Q220 381 227 388Q288 442 357 442Q411 442 444 415T478 336Q478 285 440 178T402 50Q403 36 407 31T422 26Q450 26 474 56T513 138Q516 149 519 151T535 153Q555 153 555 145Q555 144 551 130Q535 71 500 33Q466 -10 419 -10H414Q367 -10 346 17T325 74Q325 90 361 192T398 345Q398 404 354 404H349Q266 404 205 306L198 293L164 158Q132 28 127 16Q114 -11 83 -11Q69 -11 59 -2T48 16Q48 30 121 320L195 616Q195 629 188 632T149 637H128Q122 643 122 645T124 664Q129 683 137 683Z","M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z","M21 287Q22 290 23 295T28 317T38 348T53 381T73 411T99 433T132 442Q161 442 183 430T214 408T225 388Q227 382 228 382T236 389Q284 441 347 441H350Q398 441 422 400Q430 381 430 363Q430 333 417 315T391 292T366 288Q346 288 334 299T322 328Q322 376 378 392Q356 405 342 405Q286 405 239 331Q229 315 224 298T190 165Q156 25 151 16Q138 -11 108 -11Q95 -11 87 -5T76 7T74 17Q74 30 114 189T154 366Q154 405 128 405Q107 405 92 377T68 316T57 280Q55 278 41 278H27Q21 284 21 287Z","M26 385Q19 392 19 395Q19 399 22 411T27 425Q29 430 36 430T87 431H140L159 511Q162 522 166 540T173 566T179 586T187 603T197 615T211 624T229 626Q247 625 254 615T261 596Q261 589 252 549T232 470L222 433Q222 431 272 431H323Q330 424 330 420Q330 398 317 385H210L174 240Q135 80 135 68Q135 26 162 26Q197 26 230 60T283 144Q285 150 288 151T303 153H307Q322 153 322 145Q322 142 319 133Q314 117 301 95T267 48T216 6T155 -11Q125 -11 98 4T59 56Q57 64 57 83V101L92 241Q127 382 128 383Q128 385 77 385H26Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z"],"math":{"$0":{"w":3.055,"h":0.75,"d":0.25,"p":[[0,1,1,0,0,0,0,0,333],[1,1,1,389,0,0,0,0,555],[2,1,1,965,0,0,0,0,210],[3,1,1,1410,0,0,0,0,430],[2,1,1,1861,0,0,0,0,210],[4,1,1,2305,0,0,0,0,330],[5,1,1,2666,0,0,0,0,294]],"b":{"0":[94,-250,2960,750],"all":[94,-250,2960,750]}}},"symbols":[{"m":"$0","say":"h, r, t","mean":"one fact: a head, a relation, and a tail","col":"#7A45E6"}],"words":[{"word":"knowledge graph","mean":"a graph where every edge is a fact"},{"word":"triple (h, r, t)","mean":"one fact: head, relation, tail"},{"word":"entity","mean":"a thing in a knowledge graph, such as a person or a drug"},{"word":"knowledge graph completion","mean":"given a head and a relation, find the missing tail"}]};
LESSON(
  (() => {
    return {
      id: "10.2",
      tex: {},
      symbols: [{ tex: "(h,r,t)", col: "#7A45E6", say: "h, r, t", mean: "one fact: a head, a relation, and a tail" }],
      scenes: [
        {
          name: "A map of facts",
          bg: "lilac",
          open: { n: "10.2", t: "Knowledge|*graphs*", sub: "Facts, stored as nodes and arrows", size: 130 },
          dot: [985, 720, 0.8],
          chips: [["a", "knowledge graph", "a graph where every edge is a fact"]],
          say: [
            "Search for a famous writer, and a box appears: born here, wrote these books, won this prize. [a]Behind that box is a knowledge graph. Every fact is an arrow between two things.",
          ],
          draw(S) {
            const { P } = S;
            S.net(
              {
                a: [1235, 440, "zoe", "face"],
                b: [1010, 255, "house"],
                c: [1475, 235, "book"],
                d: [1470, 620, "trophy"],
              },
              "a>b a>c a>d",
              {
                r: 66,
                rr: { a: 82 },
                col: { b: P.sky, c: P.yellow, d: P.orange },
                eq: (e, i) => S.q("a", 0.5, 1.4 + i * 0.9),
                el: {
                  "a>b": ["born in", S.q("a", 0.4, 1.9), P.ink, 28],
                  "a>c": ["wrote", S.q("a", 0.4, 2.8), P.ink, 28],
                  "a>d": ["won", S.q("a", 0.4, 3.7), P.ink, 28],
                },
              },
            );
          },
        },
        {
          name: "One fact, three parts",
          bg: "yellow",
          t: "One fact, *three parts*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "triple (h, r, t)", "one fact: head, relation, tail"],
            ["d", "entity", "a thing in a knowledge graph, such as a person or a drug"],
          ],
          say: [
            "A fact has three parts. [a]A head, [b]a relation, [c]and a tail. [w1]We write them as {*h, r, t*|h, r, t}. For example: aspirin, treats, headache.",
            "[d]The things are called entities, and they have types, such as drug or disease. So a knowledge graph is a heterogeneous graph, the kind we met in the last lesson.",
          ],
          draw(S) {
            const { P } = S;
            const A = S.sC(310, 430, 95, 7),
              B = S.sC(1050, 430, 95, 7);
            S.link(A, B, { arrow: 1, w: 12, col: P.blue, q: S.q("b", 0.6, 0.2) });
            S.at(
              310,
              430,
              () => {
                S.circ(0, 0, 95, P.yellow, P.ink, 7);
                S.ico("pill", 0, 0, 54);
              },
              { k: S.back(S.q("a", 0.5, 0.1)) },
            );
            S.at(
              1050,
              430,
              () => {
                S.circ(0, 0, 95, P.orange, P.ink, 7);
                S.ico("bug", 0, 0, 54);
              },
              { k: S.back(S.q("c", 0.5, 0.1)) },
            );
            S.flip(
              [
                ["a", "head"],
                [["c", 3], "aspirin"],
              ],
              (t) => S.lab(t, 310, 580, { size: 48, q: S.q("a", 0.4, 0.3) }),
            );
            S.flip(
              [
                ["b", "relation"],
                [["c", 3.6], "treats"],
              ],
              (t) => S.pill(t, 680, 430, { size: 46, fill: P.blue, q: S.q("b", 0.4, 0.5) }),
            );
            S.flip(
              [
                ["c", "tail"],
                [["c", 4.2], "headache"],
              ],
              (t) => S.lab(t, 1050, 580, { size: 48, q: S.q("c", 0.4, 0.3) }),
            );
            S.pill("drug", 310, 680, { size: 36, fill: P.ink, q: S.q("d", 0.4, 2) });
            S.pill("disease", 1050, 680, { size: 36, fill: P.ink, q: S.q("d", 0.4, 2.5) });
          },
        },
        {
          name: "Where they are used",
          bg: "blue",
          t: "They are *everywhere*",
          dot: [800, 790, 0.5],
          say: [
            "Knowledge graphs work quietly behind many things. [a]Search boxes. [b]Assistants that answer your questions. [c]And research, for example to connect drugs, genes and diseases.",
            "Some are open to everyone, such as Wikidata, DBpedia, YAGO, and NELL.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "search",
                  "the box with the facts",
                  P.white,
                  () => {
                    S.rr(-150, -90, 300, 64, 32);
                    S.fill(P.cream, P.ink, 6);
                    S.lens;
                    S.circ(105, -58, 15, null, P.ink, 6);
                    S.poly(
                      [
                        [116, -47],
                        [128, -35],
                      ],
                      { w: 7 },
                    );
                    S.rr(-150, 0, 300, 100, 18);
                    S.fill("#EDE6FF", P.ink, 6);
                    S.ico("book", -95, 50, 30);
                    S.poly(
                      [
                        [-40, 35],
                        [110, 35],
                      ],
                      { w: 8, col: P.mg },
                    );
                    S.poly(
                      [
                        [-40, 65],
                        [70, 65],
                      ],
                      { w: 8, col: P.mg },
                    );
                  },
                ],
                ["b", "questions", "answers, not just links", P.white, () => S.ico("chat", 0, 0, 84)],
                [
                  "c",
                  "research",
                  "drugs, genes, diseases",
                  P.white,
                  () => {
                    [
                      ["pill", -100, P.yellow],
                      ["gene", 0, P.lilac],
                      ["bug", 100, P.orange],
                    ].forEach(([n, x, c], i) => {
                      const y = i === 1 ? -45 : 45;
                      if (i)
                        S.link(S.sC(i === 1 ? -100 : 0, i === 1 ? 45 : -45, 44, 5), S.sC(x, y, 44, 5), {
                          w: 7,
                          id: "k" + i,
                        });
                    });
                    [
                      ["pill", -100, P.yellow],
                      ["gene", 0, P.lilac],
                      ["bug", 100, P.orange],
                    ].forEach(([n, x, c], i) => {
                      const y = i === 1 ? -45 : 45;
                      S.circ(x, y, 44, c, P.ink, 5);
                      S.ico(n, x, y, 24);
                    });
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Huge, and full of holes",
          bg: "pink",
          t: "Huge, and *full of holes*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "These graphs are huge. Freebase, a famous one, has tens of millions of entities, about thirty eight thousand kinds of relations, and three billion facts. [a]And still, most facts are missing.",
            "[b]Look at the people in Freebase. For ninety four out of a hundred, nobody wrote down where they were born. [c]For seventy eight out of a hundred, the nationality is missing.",
          ],
          draw(S) {
            const { P } = S;
            S.pill("38,000 relations, 3 billion facts", 760, 300, {
              size: 52,
              fill: P.ink,
              q: S.q(1, 0.5, 3) * (1 - S.q("b", 0.3)),
            });
            if (S.on("b")) {
              [
                ["birthplace", 94, "b", 0.6, 310],
                ["nationality", 78, "c", 0.3, 520],
              ].forEach(([n, v, c, d, y]) => {
                S.lab(n, 270, y + 30, { size: 44, q: S.q(c, 0.4) });
                for (let i = 0; i < 50; i++) {
                  const m = i >= 50 - v / 2,
                    q = S.q(c, 0.35, d + (i % 25) * 0.02);
                  S.at(
                    430 + (i % 25) * 29,
                    y + Math.floor(i / 25) * 70,
                    () => {
                      S.rr(-12, -26, 24, 52, 9);
                      S.fill(m ? "#F1EAF7" : P.blue, m ? P.mg : P.ink, 4);
                    },
                    { k: S.back(q), a: S.cl(q * 3) },
                  );
                }
                S.pill(v + "% missing", 1290, y + 30, { size: 36, fill: P.mp, q: S.q(c, 0.5, 2) });
              });
            }
          },
        },
        {
          name: "Fill the holes",
          bg: "paper",
          t: [[1, "*Fill* the holes"]],
          dot: [1410, 700, 0.75],
          chips: [["c", "knowledge graph completion", "given a head and a relation, find the missing tail"]],
          say: [
            "So the big task is this. [a]You get a head and a relation, and the tail is missing. This writer, genre, and then? [b]The model gives a score to every entity, and the right one should come out on top: science fiction.",
            "[c]This is called knowledge graph completion. In the next lesson, we see five clever ways to do it.",
          ],
          draw(S) {
            const { P } = S;
            const A = S.sC(290, 460, 96, 7),
              L = [
                ["romance", 0.22],
                ["science fiction", 0.93],
                ["history", 0.35],
                ["headache", 0.03],
              ];
            S.link(A, S.sC(690, 460, 62, 6), { arrow: 1, w: 11, col: P.blue, dash: [3, 20], q: S.q("a", 0.6, 1.6) });
            S.face("zoe", 290, 460, 96 * S.back(S.q("a", 0.5, 0.4)));
            S.pill("genre", 480, 460, { size: 38, fill: P.blue, q: S.q("a", 0.4, 2) });
            S.circ(690, 460, 62 * S.back(S.q("a", 0.5, 2.4)), P.cream, P.ink, 6);
            S.txt("?", 690, 464, { size: 72 * S.q("a", 0.5, 2.4) + 0.1, f: S.F.h });
            L.forEach(([t, v], i) => {
              const y = 290 + i * 115,
                q = S.q("b", 0.5, 0.4 + i * 0.2),
                w = S.q("b", 0.8, 1.4);
              if (q <= 0) return;
              S.at(
                1060,
                y,
                () => {
                  S.rr(-190, -42, 380, 84, 22);
                  S.fill(S.mix(P.white, P.yellow, i === 1 ? S.q("b", 0.4, 2.6) : 0), P.ink, 6);
                  S.rr(-172, 18, 344 * Math.max(0.04, v * w), 12, 6);
                  S.fill(i === 1 ? P.orange : P.lilac);
                  S.txt(t, 0, -8, { size: 38, f: S.F.h });
                },
                { k: S.back(q) },
              );
            });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A knowledge graph stores facts: head, relation, tail",
            "It is huge, but most facts are missing",
            "The task: given a head and a relation, find the tail",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A knowledge graph stores facts as a head, a relation, and a tail. [b]It is huge, but most facts are missing. [c]So the task is: given a head and a relation, find the missing tail.",
          ],
        },
      ],
    };
  })(),
);
