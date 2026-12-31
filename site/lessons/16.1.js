(window.BUILD=window.BUILD||{})["16.1"]={"say":["Imagine the perfect graph neural network. It looks at the area around a node, and never loses any information. Would it solve every problem? Surprisingly, no. Today we find two blind spots.","A perfect network would follow two rules. One: if two nodes have the same surroundings, they get the same embedding. Two: if the surroundings are different, the embeddings are different. Never mixing two things up like that is called injective.","Both sound right. And both cause trouble.","The first rule can be wrong. Look at this street grid. The two orange corners have the same surroundings: two streets, two neighbors, and so on. So even a perfect network gives them the same embedding.","But they are in different parts of the city! If we want to know where a node is, and not only what it looks like, the network must fail. This is a position task.","The second rule is hard to reach. We saw in lesson nine that passing messages has a limit. This node sits in a circle of three. This one sits in a circle of four. Different surroundings!","But unfold what they hear. Everyone has two neighbors, who have two neighbors. The two trees are the same, so the embeddings are the same. The network cannot even count to three.","There is a tempting fix. Give each node its own number, as a name tag. Then all of them are different. Done?","No. The tag needs one place per node, so with a million nodes, each tag has a million places. And it does not carry over. On a new graph, node five is somebody else. What the network learned about node five is worthless.","There are better ways, and we see them next. For the first blind spot: tell each node how far it is from a few landmarks. That is a position aware network. For the second: mark the node we are looking at, so that it recognizes itself when a message comes back. That is an identity aware network.","And a third question comes at the end: can somebody fool a graph neural network on purpose?","Three things to remember. If two places have the same surroundings, the network cannot tell them apart. Different circles can give exactly the same tree. Numbering the nodes does not work, so we need smarter fixes."],"who":[0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.5873]],"g1":0},{"g0":1,"cues":[["a",1,0.1721],["b",1,0.4795],["w1",1,0.7664]],"g1":2},{"g0":3,"cues":[["a",3,0.1443],["b",4,0],["w2",4,0.5031],["w1",4,0.8509]],"g1":4},{"g0":5,"cues":[["a",5,0.4892],["b",5,0.6882],["c",6,0],["w1",6,0.7809]],"g1":6},{"g0":7,"cues":[["w1",7,0.2315],["a",8,0],["b",8,0.4273]],"g1":8},{"g0":9,"cues":[["a",9,0.1525],["w1",9,0.4136],["b",9,0.5288],["w2",9,0.8847],["c",10,0],["w3",10,0.4286]],"g1":10},{"g0":11,"cues":[["a",11,0.1215],["b",11,0.486],["c",11,0.7196]],"g1":11}],"glyphs":[],"math":{},"symbols":[],"words":[{"word":"injective","mean":"different inputs always give different outputs"},{"word":"structure-aware task","mean":"the label depends on what the area around a node looks like"},{"word":"position-aware task","mean":"the label depends on where a node is"},{"word":"computation graph","mean":"the tree of everything a node can hear"},{"word":"WL test limit","mean":"networks that only pass messages see no more than the coloring test"},{"word":"one-hot ID","mean":"a list with a single one, different for each node"},{"word":"position-aware GNN","mean":"knows how far each node is from a few landmarks"},{"word":"identity-aware GNN","mean":"marks the node it looks at"},{"word":"adversarial attack","mean":"small changes, made on purpose to fool a network"}]};
LESSON(
  (() => {
    const ring = (S, x, y, r, n, o = {}) => {
      const N = {},
        E = [];
      for (let i = 0; i < n; i++) {
        const a = -S.PI / 2 + (i * S.PI * 2) / n + (o.rot || 0);
        N["n" + i] = [x + Math.cos(a) * r, y + Math.sin(a) * r, ""];
        E.push("n" + i + "-n" + ((i + 1) % n));
      }
      S.net(N, E.join(" "), {
        r: o.nr || 44,
        id: o.id || "r" + n,
        at: o.at || 1,
        d: o.d || 0.4,
        col: (k) => (k === "n0" ? o.c0 || S.P.orange : o.c || S.P.sky),
      });
    };
    return {
      id: "16.1",
      tex: {},
      symbols: [],
      scenes: [
        {
          name: "A perfect network?",
          bg: "pink",
          open: { n: "16.1", t: "What GNNs|*cannot see*", sub: "Two blind spots, and how to fix them", size: 126 },
          dot: [985, 720, 0.8],
          say: [
            "Imagine the perfect graph neural network. It looks at the area around a node, and never loses any information. [a]Would it solve every problem? Surprisingly, no. Today we find two blind spots.",
          ],
          draw(S) {
            const { P } = S,
              a = S.q("a", 0.6, 0.6);
            S.net(
              {
                a: [1110, 290, ""],
                b: [1280, 230, ""],
                c: [1450, 300, ""],
                d: [1200, 430, ""],
                e: [1370, 440, ""],
                f: [1120, 580, ""],
                g: [1290, 620, ""],
                h: [1450, 570, ""],
              },
              "a-b b-c a-d b-d b-e c-e d-e d-f f-g g-h e-h d-g",
              { r: 44, col: P.cream },
            );
            [
              [1140, 340],
              [1420, 540],
            ].forEach(([x, y], i) =>
              S.at(
                x,
                y,
                () => {
                  S.fade(0.9, () => S.circ(0, 0, 110, P.ink));
                  S.txt("?", 0, 4, { size: 110, f: S.F.h, col: P.yellow });
                },
                { k: S.back(S.q("a", 0.5, 1.6 + i * 0.6)) },
              ),
            );
          },
        },
        {
          name: "What perfect would mean",
          bg: "yellow",
          t: "What would *perfect* mean?",
          dot: [800, 790, 0.5],
          chips: [["w1", "injective", "different inputs always give different outputs"]],
          say: [
            "A perfect network would follow two rules. [a]One: if two nodes have the same surroundings, they get the same embedding. [b]Two: if the surroundings are different, the embeddings are different. [w1]Never mixing two things up like that is called injective.",
            "Both sound right. And both cause trouble.",
          ],
          draw(S) {
            const { P } = S,
              star = (x, n, c) => {
                for (let i = 0; i < n; i++) {
                  const a = (i / n) * S.PI * 2 - 1.57,
                    p = [x + Math.cos(a) * 72, Math.sin(a) * 72 - 10];
                  S.link(S.sC(x, -10, 28, 5), S.sC(...p, 18, 5), { w: 6 });
                  S.circ(...p, 18, P.sky, P.ink, 5);
                }
                S.circ(x, -10, 28, c, P.ink, 5);
              };
            S.side(
              [
                [
                  "a",
                  "same surroundings",
                  "same embedding",
                  P.white,
                  () => {
                    star(-120, 3, P.orange);
                    star(120, 3, P.orange);
                    S.txt("=", 0, -8, { size: 80, f: S.F.h });
                  },
                ],
                [
                  "b",
                  "different surroundings",
                  "different embedding",
                  P.white,
                  () => {
                    star(-120, 3, P.orange);
                    star(120, 5, P.blue);
                    S.txt("≠", 0, -8, { size: 80, f: S.F.h });
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 46 },
            );
          },
        },
        {
          name: "Blind spot one: where am I?",
          bg: "paper",
          t: [[1, "Blind spot 1: *where am I?*"]],
          dot: [1410, 700, 0.75],
          chips: [
            ["w2", "structure-aware task", "the label depends on what the area around a node looks like"],
            ["w1", "position-aware task", "the label depends on where a node is"],
          ],
          say: [
            "The first rule can be wrong. [a]Look at this street grid. The two orange corners have the same surroundings: two streets, two neighbors, and so on. So even a perfect network gives them the same embedding.",
            "[b]But they are in different parts of the city! If we want to know where a node is, [w2]and not only what it looks like, the network must fail. [w1]This is a position task.",
          ],
          draw(S) {
            const { P } = S,
              N = {},
              E = [];
            for (let r = 0; r < 4; r++)
              for (let c = 0; c < 6; c++) {
                N[r + "_" + c] = [240 + c * 170, 300 + r * 125, ""];
                if (c) E.push(r + "_" + (c - 1) + "-" + r + "_" + c);
                if (r) E.push(r - 1 + "_" + c + "-" + r + "_" + c);
              }
            const a = S.q("a", 0.5, 2),
              b = S.q("b", 0.5, 1);
            S.net(N, E.join(" "), {
              r: 30,
              q: (k, i) => S.q(1, 0.4, 0.3 + i * 0.02),
              eq: () => S.q(1, 0.5, 0.8),
              col: (k) =>
                k === "0_0"
                  ? S.mix(P.sky, P.orange, a)
                  : k === "3_5"
                    ? S.mix(S.mix(P.sky, P.orange, a), P.blue, b)
                    : P.sky,
              rr: { "0_0": 30 + a * 16, "3_5": 30 + a * 16 },
            });
            S.pill("west", 240, 220 + 10, { size: 34, q: S.q("b", 0.4, 1.2) });
            S.pill("east", 1090, 750, { size: 34, fill: P.blue, q: S.q("b", 0.4, 1.5) });
          },
        },
        {
          name: "Blind spot two: circles",
          bg: "blue",
          t: "Blind spot 2: *circles*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["c", "computation graph", "the tree of everything a node can hear"],
            ["w1", "WL test limit", "networks that only pass messages see no more than the coloring test"],
          ],
          say: [
            "The second rule is hard to reach. We saw in lesson nine that passing messages has a limit. [a]This node sits in a circle of three. [b]This one sits in a circle of four. Different surroundings!",
            "[c]But unfold what they hear. Everyone has two neighbors, who have two neighbors. The two trees are the same, so the embeddings are the same. [w1]The network cannot even count to three.",
          ],
          draw(S) {
            const { P } = S;
            ring(S, 290, 372, 88, 3, { at: "a", d: 0.2, nr: 36 });
            ring(S, 640, 352, 92, 4, { at: "b", d: 0.2, id: "r4", nr: 36 });
            const T = (x, id) => {
              const N = {
                r: [x, 565, ""],
                a: [x - 70, 650, ""],
                b: [x + 70, 650, ""],
                c: [x - 105, 745, ""],
                d: [x - 35, 745, ""],
                e: [x + 35, 745, ""],
                f: [x + 105, 745, ""],
              };
              S.net(N, "r-a r-b a-c a-d b-e b-f", {
                at: "c",
                d: 0.6,
                r: 20,
                w: 5,
                id,
                col: (k) => (k === "r" ? P.orange : P.sky),
              });
            };
            T(290, "t1");
            T(640, "t2");
            S.pill("the same tree", 1060, 650, { size: 46, fill: P.mp, q: S.q("c", 0.5, 4) });
          },
        },
        {
          name: "A tempting fix",
          bg: "lilac",
          t: "Why not just *number the nodes?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "one-hot ID", "a list with a single one, different for each node"]],
          say: [
            "There is a tempting fix. [w1]Give each node its own number, as a name tag. Then all of them are different. Done?",
            "[a]No. The tag needs one place per node, so with a million nodes, each tag has a million places. [b]And it does not carry over. On a new graph, node five is somebody else. What the network learned about node five is worthless.",
          ],
          draw(S) {
            const { P } = S;
            [1, 2, 3, 4, 5].forEach((v, i) => {
              const p = [
                [230, 340],
                [430, 300],
                [380, 480],
                [220, 560],
                [470, 640],
              ][i];
              S.circ(...p, 46 * S.back(S.q(1, 0.4, 2.4 + i * 0.2)), P.yellow, P.ink, 6);
              S.txt(String(v), p[0], p[1] + 2, { size: 46 * S.q(1, 0.4, 2.4 + i * 0.2) + 0.1, f: S.F.h });
            });
            for (let i = 0; i < 8; i++)
              S.cell(i === 4 ? "1" : "0", 650 + i * 76, 360, 68, 78, {
                size: 38,
                hot: i === 4 ? 1 : 0,
                hcol: P.orange,
                col: i === 4 ? P.white : P.mg,
                q: S.q("a", 0.4, 1 + i * 0.12),
              });
            S.lab("…", 1260, 360, { size: 54, q: S.q("a", 0.4, 2.2) });
            S.lab("one place per node", 910, 440, { size: 34, col: P.mg, q: S.q("a", 0.4, 2.4) });
            S.pill("too long", 780, 560, { size: 42, fill: P.mp, q: S.q("a", 0.5, 4) });
            S.pill("useless on a new graph", 1010, 660, { size: 42, fill: P.ink, q: S.q("b", 0.5, 2) });
          },
        },
        {
          name: "Two better fixes",
          bg: "yellow",
          t: "Two *better* fixes",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "position-aware GNN", "knows how far each node is from a few landmarks"],
            ["w2", "identity-aware GNN", "marks the node it looks at"],
            ["w3", "adversarial attack", "small changes, made on purpose to fool a network"],
          ],
          say: [
            "There are better ways, and we see them next. [a]For the first blind spot: tell each node how far it is from a few landmarks. [w1]That is a position aware network. [b]For the second: mark the node we are looking at, so that it recognizes itself when a message comes back. [w2]That is an identity aware network.",
            "[c]And a third question comes at the end: [w3]can somebody fool a graph neural network on purpose?",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "landmarks",
                  "lesson 16.2",
                  P.white,
                  () => {
                    [
                      [-110, -60],
                      [110, 50],
                    ].forEach((p) =>
                      S.link(S.sC(0, 0, 36, 6), S.sC(...p, 30, 6), { w: 8, dash: [3, 16], col: P.blue }),
                    );
                    S.circ(0, 0, 36, P.orange, P.ink, 6);
                    S.ico("house", -110, -60, 38);
                    S.ico("house", 110, 50, 38);
                  },
                ],
                [
                  "b",
                  "mark yourself",
                  "lesson 16.3",
                  P.white,
                  () => {
                    const N = [
                      [0, -85],
                      [-85, 55],
                      [85, 55],
                    ];
                    [
                      [0, 1],
                      [1, 2],
                      [0, 2],
                    ].forEach(([a, b]) => S.link(S.sC(...N[a], 34, 6), S.sC(...N[b], 34, 6), { w: 8 }));
                    N.forEach((n, i) => S.circ(...n, 34, i ? P.sky : P.orange, P.ink, 6));
                  },
                ],
                ["c", "attacks", "lesson 16.4", P.white, () => S.ico("shield", 0, 0, 84)],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Same surroundings in different places: the network cannot tell them apart",
            "Different circles can give the same tree",
            "Numbering the nodes does not work. We need smarter fixes",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]If two places have the same surroundings, the network cannot tell them apart. [b]Different circles can give exactly the same tree. [c]Numbering the nodes does not work, so we need smarter fixes.",
          ],
        },
      ],
    };
  })(),
);
