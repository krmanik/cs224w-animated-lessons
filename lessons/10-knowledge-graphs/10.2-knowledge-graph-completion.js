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
