(window.BUILD=window.BUILD||{})["8.1"]={"say":["The graph you are given is almost never perfect for a graph neural network. Maybe it has no facts about the nodes. Maybe it has too few edges, or far too many. So we repair the graph first. This is called graph augmentation.","Four things can go wrong. One: the nodes have no features, so there is nothing to start from. Two: too few edges, so messages travel slowly. Three: too many edges, and every step becomes expensive. Four: the graph is so big that it does not fit in memory.","Start with missing features. There are two simple ways to make some. One: give every node the same number, one. That is cheap, and it works for new nodes too. All the nodes look alike, but the network can still learn from the shape of the graph.","Two: give every node its own name tag, a list with a single one. With six nodes, node five gets this list. Now everybody is different. But the list is as long as the graph is big, and a new node has no tag.","So the constant fits when new nodes or new graphs will come. The name tags tell the network more, but they only fit one small graph, where nobody new arrives.","There is another reason to add features. Some things a graph neural network simply cannot see. Is this node in a circle of three, or in a circle of four? In both, everyone has exactly two neighbors, and all neighbors look the same. So the messages are the same, and the network gives the same answer.","The fix is easy. Count it, and hand it over as a feature. This list has one place for each length, starting from zero. A one in place three says: circle of three. A one in place four says: circle of four.","You can add any helpful number from lesson two: the degree, the clustering coefficient, or the PageRank.","Now the edges. If there are too few, add virtual ones. A good choice: connect every node to the neighbors of its neighbors.","Take three writers, and the papers they wrote. Two writers with a common paper are two steps apart. The matrix *A* squared finds exactly these pairs. Add them, and you get a direct link: they worked together.","Another trick is a virtual node. Two nodes may be ten steps apart. A message would need ten layers to get there.","Now add one new node, and link it to everybody. Suddenly, every pair of nodes is at most two steps apart. It works like a group chat for the whole graph.","And if there are too many edges? A star with a million fans cannot read a million messages, for every step of training. So pick a few neighbors at random, and listen only to them. In the next step, pick others.","On average, you hear almost the same as before, but it costs far less. This is called neighbor sampling. It is how graph neural networks run on really big networks.","Three things to remember. No features? Give every node a constant, a name tag, or something you counted. Too few edges? Add virtual edges, or one node that knows everybody. Too many edges? Listen to a random few."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.3393],["b",0,0.7143],["w1",0,0.8482]],"g1":0},{"g0":1,"cues":[["a",1,0.102],["b",1,0.3686],["c",1,0.5529],["d",1,0.7765]],"g1":1},{"g0":2,"cues":[["a",2,0.2816],["b",3,0]],"g1":4},{"g0":5,"cues":[["a",5,0.3167],["b",6,0],["c",7,0]],"g1":7},{"g0":8,"cues":[["w1",8,0.122],["a",8,0.4472],["b",9,0]],"g1":9},{"g0":10,"cues":[["a",10,0.2946],["b",11,0],["c",11,0.3137]],"g1":11},{"g0":12,"cues":[["a",12,0.5714],["b",12,0.8571],["c",13,0],["w1",13,0.4329]],"g1":13},{"g0":14,"cues":[["a",14,0.1226],["b",14,0.4953],["c",14,0.816]],"g1":14}],"glyphs":["M208 74Q208 50 254 46Q272 46 272 35Q272 34 270 22Q267 8 264 4T251 0Q249 0 239 0T205 1T141 2Q70 2 50 0H42Q35 7 35 11Q37 38 48 46H62Q132 49 164 96Q170 102 345 401T523 704Q530 716 547 716H555H572Q578 707 578 706L606 383Q634 60 636 57Q641 46 701 46Q726 46 726 36Q726 34 723 22Q720 7 718 4T704 0Q701 0 690 0T651 1T578 2Q484 2 455 0H443Q437 6 437 9T439 27Q443 40 445 43L449 46H469Q523 49 533 63L521 213H283L249 155Q208 86 208 74ZM516 260Q516 271 504 416T490 562L463 519Q447 492 400 412L310 260L413 259Q516 259 516 260Z","M56 237T56 250T70 270H369V420L370 570Q380 583 389 583Q402 583 409 568V270H707Q722 262 722 250T707 230H409V-68Q401 -82 391 -82H389H387Q375 -82 369 -68V230H70Q56 237 56 250Z","M109 429Q82 429 66 447T50 491Q50 562 103 614T235 666Q326 666 387 610T449 465Q449 422 429 383T381 315T301 241Q265 210 201 149L142 93L218 92Q375 92 385 97Q392 99 409 186V189H449V186Q448 183 436 95T421 3V0H50V19V31Q50 38 56 46T86 81Q115 113 136 137Q145 147 170 174T204 211T233 244T261 278T284 308T305 340T320 369T333 401T340 431T343 464Q343 527 309 573T212 619Q179 619 154 602T119 569T109 550Q109 549 114 549Q132 549 151 535T170 489Q170 464 154 447T109 429Z"],"math":{"e":{"w":3.715,"h":0.884,"d":0.082,"p":[[0,1,1,0,0,1,0,0,726],[1,1,1,1250,0,2,0,0,722],[0,1,1,2528,0,3,0,0,726],[2,0.707,0.707,3311,413,3,0,0,449]],"b":{"1":[35,0,726,716],"2":[1306,-82,1972,583],"3":[2563,0,3629,884],"all":[35,-82,3629,884]}},"$0":{"w":0.75,"h":0.716,"d":0,"p":[[0,1,1,0,0,0,0,0,726]],"b":{"0":[35,0,726,716],"all":[35,0,726,716]}},"$1":{"w":1.187,"h":0.884,"d":0,"p":[[0,1,1,0,0,0,0,0,726],[2,0.707,0.707,783,413,0,0,0,449]],"b":{"0":[35,0,1100,884],"all":[35,0,1100,884]}}},"symbols":[{"m":"$0","say":"A","mean":"the adjacency matrix: one where two nodes are linked, zero where not","col":"#2456F5"},{"m":"$1","say":"A squared","mean":"A times A. It counts the paths of two steps between two nodes","col":"#E0480E"}],"words":[{"word":"graph augmentation","mean":"changing the features or the edges before the network runs"},{"word":"constant feature","mean":"every node starts with the same number"},{"word":"one-hot ID","mean":"a list with a single one, different for each node"},{"word":"cycle count","mean":"how many circles of each length a node is in"},{"word":"virtual edge","mean":"an extra edge that was not in the graph"},{"word":"virtual node","mean":"an extra node that is joined to every node"},{"word":"neighbor sampling","mean":"listen to a few random neighbors, not to all of them"}]};
LESSON(
  (() => {
    return {
      id: "8.1",
      tex: { e: "\\t1{A}\\;\\t2{+}\\;\\t3{A^2}" },
      symbols: [
        {
          tex: "A",
          col: "#2456F5",
          say: "A",
          mean: "the adjacency matrix: one where two nodes are linked, zero where not",
        },
        {
          tex: "A^2",
          col: "#E0480E",
          say: "A squared",
          mean: "A times A. It counts the paths of two steps between two nodes",
        },
      ],
      scenes: [
        {
          name: "Fix the graph first",
          bg: "blue",
          open: {
            n: "8.1",
            t: "Fix the graph|*first*",
            sub: "Small changes that help a graph neural network",
            size: 120,
          },
          dot: [985, 720, 0.8],
          chips: [["w1", "graph augmentation", "changing the features or the edges before the network runs"]],
          say: [
            "The graph you are given is almost never perfect for a graph neural network. [a]Maybe it has no facts about the nodes. Maybe it has too few edges, or far too many. [b]So we repair the graph first. [w1]This is called graph augmentation.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.7, 0.3),
              N = { a: [1090, 290], b: [1300, 230], c: [1450, 390], d: [1360, 600], e: [1120, 560], f: [1270, 420] };
            for (const k in N) N[k] = [...N[k], ""];
            S.net(N, "a-f f-c e~a d~e b~c d~f", {
              r: 54,
              col: (k) =>
                S.mix("#8CA5FF", { a: P.yellow, b: P.pink, c: P.orange, d: P.lilac, e: P.sky, f: P.cream }[k], b),
              eq: (e) =>
                e.includes("~") ? S.q("b", 0.5, 0.4 + "e~a d~e b~c d~f".split(" ").indexOf(e) * 0.2) : S.q(1, 0.5, 0.7),
              ec: P.cream,
              hc: P.yellow,
              hl: { "e~a": 1, "d~e": 1, "b~c": 1, "d~f": 1 },
            });
          },
        },
        {
          name: "What can go wrong",
          bg: "yellow",
          t: "What can *go wrong?*",
          dot: [800, 790, 0.5],
          say: [
            "Four things can go wrong. [a]One: the nodes have no features, so there is nothing to start from. [b]Two: too few edges, so messages travel slowly. [c]Three: too many edges, and every step becomes expensive. [d]Four: the graph is so big that it does not fit in memory.",
          ],
          draw(S) {
            const { P } = S,
              g = (n, E, o = {}) => {
                const p = [];
                for (let i = 0; i < n; i++)
                  p.push([Math.cos((i / n) * S.PI * 2 - 0.5) * 105, Math.sin((i / n) * S.PI * 2 - 0.5) * 88]);
                E.forEach(([a, b]) => S.link(S.sC(...p[a], 24, 5), S.sC(...p[b], 24, 5), { w: o.w || 6 }));
                p.forEach((q, i) => {
                  S.circ(...q, 24, o.c || P.sky, P.ink, 5);
                  o.t && S.txt("?", q[0], q[1], { size: 32, f: S.F.h });
                });
              };
            const all = [];
            for (let i = 0; i < 8; i++) for (let j = 0; j < i; j++) all.push([i, j]);
            S.side(
              [
                [
                  "a",
                  "no features",
                  "",
                  P.white,
                  () =>
                    g(
                      6,
                      [
                        [0, 1],
                        [1, 2],
                        [2, 3],
                        [3, 4],
                        [4, 5],
                      ],
                      { t: 1, c: P.cream },
                    ),
                ],
                [
                  "b",
                  "too sparse",
                  "",
                  P.white,
                  () =>
                    g(
                      7,
                      [
                        [0, 1],
                        [3, 4],
                      ],
                      { c: P.pink },
                    ),
                ],
                ["c", "too dense", "", P.white, () => g(8, all, { w: 3.5, c: P.lilac })],
                [
                  "d",
                  "too big",
                  "",
                  P.white,
                  () => {
                    for (let i = 0; i < 60; i++) {
                      const a = i * 2.4,
                        r = Math.sqrt(i) * 14.5;
                      S.circ(Math.cos(a) * r, Math.sin(a) * r, 7, [P.orange, P.yellow, P.blue][i % 3], P.ink, 2.5);
                    }
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 235, h: 440, ts: 40 },
            );
          },
        },
        {
          name: "No features? Make some",
          bg: "pink",
          t: "No features? *Make some*",
          dot: [800, 790, 0.5],
          card: [],
          chips: [
            ["a", "constant feature", "every node starts with the same number"],
            ["b", "one-hot ID", "a list with a single one, different for each node"],
          ],
          say: [
            "Start with missing features. There are two simple ways to make some. [a]One: give every node the same number, one. That is cheap, and it works for new nodes too. All the nodes look alike, but the network can still learn from the shape of the graph.",
            "[b]Two: give every node its own name tag, a list with a single one. With six nodes, node five gets this list. Now everybody is different. But the list is as long as the graph is big, and a new node has no tag.",
            "So the constant fits when new nodes or new graphs will come. The name tags tell the network more, but they only fit one small graph, where nobody new arrives.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "the same number",
                  "cheap, and works for new nodes",
                  P.white,
                  () => {
                    const N = [
                      [-150, -70],
                      [0, -95],
                      [140, -50],
                      [-110, 65],
                      [70, 75],
                    ];
                    [
                      [0, 1],
                      [1, 2],
                      [1, 3],
                      [3, 4],
                      [4, 2],
                    ].forEach(([a, b]) => S.link(S.sC(...N[a], 38, 5), S.sC(...N[b], 38, 5), { w: 7 }));
                    N.forEach((p, i) => {
                      S.circ(...p, 38, P.sky, P.ink, 5);
                      S.txt("1", p[0], p[1] + 2, { size: 42 * S.q("a", 0.4, 0.8 + i * 0.12) + 0.1, f: S.F.h });
                    });
                  },
                ],
                [
                  "b",
                  "a name tag",
                  "clear, but long, and closed to newcomers",
                  P.white,
                  () => {
                    S.circ(0, -85, 50, P.orange, P.ink, 6);
                    S.txt("5", 0, -83, { size: 52, f: S.F.h, col: P.white });
                    [0, 0, 0, 0, 1, 0].forEach((v, i) =>
                      S.cell(String(v), -190 + i * 76, 45, 70, 80, {
                        size: 40,
                        hot: v,
                        hcol: P.orange,
                        col: v ? P.white : P.mg,
                        q: S.q("b", 0.4, 3 + i * 0.12),
                      }),
                    );
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 215, h: 490, ts: 50 },
            );
          },
        },
        {
          name: "What the network cannot see",
          bg: "paper",
          t: [
            [1, "A circle of *three*, or of *four?*"],
            ["b", "So *tell* the network"],
          ],
          dot: [1410, 700, 0.75],
          chips: [["b", "cycle count", "how many circles of each length a node is in"]],
          say: [
            "There is another reason to add features. Some things a graph neural network simply cannot see. [a]Is this node in a circle of three, or in a circle of four? In both, everyone has exactly two neighbors, and all neighbors look the same. So the messages are the same, and the network gives the same answer.",
            "[b]The fix is easy. Count it, and hand it over as a feature. This list has one place for each length, starting from zero. A one in place three says: circle of three. A one in place four says: circle of four.",
            "[c]You can add any helpful number from lesson two: the degree, the clustering coefficient, or the PageRank.",
          ],
          draw(S) {
            const { P } = S;
            S.net({ a: [380, 270, ""], b: [250, 480, ""], c: [510, 480, ""] }, "a-b b-c a-c", {
              r: 52,
              col: (k) => (k === "a" ? P.orange : P.sky),
              id: "t3",
              pk: [0, 1, 2].flatMap((r) => [
                ["b-a", "a", 1 + r * 2],
                ["c-a", "a", 1 + r * 2],
              ]),
            });
            S.net(
              { a: [1000, 250, ""], b: [850, 380, ""], c: [1150, 380, ""], d: [1000, 510, ""] },
              "a-b a-c b-d c-d",
              {
                r: 52,
                col: (k) => (k === "a" ? P.orange : P.sky),
                id: "t4",
                pk: [0, 1, 2].flatMap((r) => [
                  ["b-a", "a", 1 + r * 2],
                  ["c-a", "a", 1 + r * 2],
                ]),
              },
            );
            const v = (x, k, d) =>
              [0, 1, 2, 3, 4, 5].forEach((i) => {
                S.cell(i === k ? "1" : "0", x + (i - 2.5) * 78, 650, 72, 82, {
                  size: 42,
                  hot: i === k ? 1 : 0,
                  hcol: P.orange,
                  col: i === k ? P.white : P.mg,
                  q: S.q("b", 0.4, d + i * 0.08),
                });
                S.lab(String(i), x + (i - 2.5) * 78, 722, { size: 28, col: P.mg, q: S.q("b", 0.4, d + 0.4) });
              });
            v(380, 3, 2);
            v(1000, 4, 2.4);
            S.show("a", "b", () =>
              S.pill("same messages, same answer", 690, 650, { size: 46, fill: P.mp, q: S.q("a", 0.5, 6) }),
            );
          },
        },
        {
          name: "Add virtual edges",
          bg: "blue",
          t: "Too sparse? *Add edges*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "virtual edge", "an extra edge that was not in the graph"]],
          say: [
            "Now the edges. [w1]If there are too few, add virtual ones. [a]A good choice: connect every node to the neighbors of its neighbors.",
            "[b]Take three writers, and the papers they wrote. Two writers with a common paper are two steps apart. The matrix {*A* squared|A squared} finds exactly these pairs. Add them, and you get a direct link: they worked together.",
          ],
          draw(S) {
            const { P } = S;
            const N = {
              a: [270, 310, "ana", "face"],
              b: [270, 500, "ben", "face"],
              c: [270, 690, "cal", "face"],
              p: [680, 300, "doc", "box"],
              q: [680, 430, "doc", "box"],
              r: [680, 570, "doc", "box"],
              s: [680, 700, "doc", "box"],
            };
            const A = { a: [270, 310], b: [270, 500], c: [270, 690] },
              D = [
                [680, 300],
                [680, 435],
                [680, 570],
                [680, 705],
              ],
              E = [
                ["a", 0],
                ["a", 1],
                ["b", 1],
                ["b", 2],
                ["c", 2],
                ["c", 3],
              ];
            E.forEach(([k, j], i) =>
              S.link(S.sFace(...A[k], 66), S.sBox(...D[j], 100, 100, 6), {
                w: 8,
                q: S.q(1, 0.5, 0.7 + i * 0.08),
                id: "w" + i,
              }),
            );
            [
              ["a", "b"],
              ["b", "c"],
            ].forEach(([x, y], i) =>
              S.link(S.sFace(...A[x], 66), S.sFace(...A[y], 66), {
                w: 13,
                col: P.orange,
                dash: [2, 22],
                q: S.q("b", 0.6, 8 + i * 0.6),
                id: "v" + i,
              }),
            );
            "abc"
              .split("")
              .forEach((k, i) => S.face(["ana", "ben", "cal"][i], ...A[k], 66 * S.back(S.q(1, 0.4, 0.3 + i * 0.12))));
            D.forEach((d, i) =>
              S.at(
                ...d,
                () => {
                  S.rr(-50, -50, 100, 100, 20);
                  S.fill(P.sky, P.ink, 6);
                  S.ico("doc", 0, 0, 34);
                },
                { k: S.back(S.q(1, 0.4, 0.6 + i * 0.1)) },
              ),
            );
            if (S.on("a"))
              S.read("e", {
                x: 1130,
                y: 430,
                z: 150,
                a: 900,
                b: 1450,
                at: "a",
                cue: "a",
                ly: 620,
                cols: { 1: P.mb, 3: P.mo },
                st: [["b", [3], "two steps apart", P.orange]],
              });
          },
        },
        {
          name: "Add a virtual node",
          bg: "lilac",
          t: "Or add *one new node*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["b", "virtual node", "an extra node that is joined to every node"]],
          say: [
            "Another trick is a virtual node. [a]Two nodes may be ten steps apart. A message would need ten layers to get there.",
            "[b]Now add one new node, and link it to everybody. [c]Suddenly, every pair of nodes is at most two steps apart. It works like a group chat for the whole graph.",
          ],
          draw(S) {
            const { P } = S,
              N = {},
              E = [];
            for (let i = 0; i <= 10; i++) {
              N["n" + i] = [200 + i * 108, 600 + (i % 2 ? 26 : -26), ""];
              if (i) E.push("n" + (i - 1) + "-n" + i);
            }
            N.h = [740, 330, ""];
            for (let i = 0; i <= 10; i++) E.push("h-n" + i);
            S.net(N, E.join(" "), {
              r: 32,
              rr: { h: 58 },
              col: (k) => (k === "h" ? P.orange : k === "n0" || k === "n10" ? P.yellow : P.sky),
              q: (k, i) => (k === "h" ? S.q("b", 0.5, 0.3) : S.q(1, 0.4, 0.4 + i * 0.05)),
              eq: (e, i) => (e[0] === "h" ? S.q("b", 0.5, 0.8 + (i - 10) * 0.05) : S.q(1, 0.4, 0.6 + i * 0.05)),
              w: 6,
              pk: [
                ...E.slice(0, 10).map((e, i) => [e, "a", 1.2 + i * 0.55, undefined, P.orange, 0.55]),
                ["n0-h", "c", 0.6],
                ["h-n10", "c", 1.6],
              ],
            });
            S.flip(
              [
                ["a", "10 steps"],
                ["c", "2 steps"],
              ],
              (t) => S.pill(t, 1230, 320, { size: 52, fill: P.ink, q: S.q("a", 0.5, 1) }),
            );
          },
        },
        {
          name: "Too dense? Listen to a few",
          bg: "pink",
          t: "Too dense? *Listen to a few*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "neighbor sampling", "listen to a few random neighbors, not to all of them"]],
          say: [
            "And if there are too many edges? A star with a million fans cannot read a million messages, for every step of training. [a]So pick a few neighbors at random, and listen only to them. [b]In the next step, pick others.",
            "[c]On average, you hear almost the same as before, but it costs far less. [w1]This is called neighbor sampling. It is how graph neural networks run on really big networks.",
          ],
          draw(S) {
            const { P } = S,
              n = 12,
              N = { v: [640, 500, ""] },
              E = [];
            for (let i = 0; i < n; i++) {
              const a = (i / n) * S.PI * 2;
              N["u" + i] = [640 + Math.cos(a) * 400 * 0.95, 500 + Math.sin(a) * 225, ""];
              E.push("u" + i + "-v");
            }
            const pick = [
                [0, 4, 9],
                [2, 7, 10],
                [1, 5, 8],
                [3, 6, 11],
                [0, 5, 10],
              ],
              s = Math.max(0, S.on("b") ? 1 + S.e("b") / 2.4 : 0),
              k = Math.floor(s) % 5,
              pk = [];
            const on = (i) => {
              if (!S.on("a")) return 0;
              const f = S.cl((s - Math.floor(s)) * 6),
                p = pick[(k + 4) % 5].includes(i) ? 1 : 0,
                c = pick[k].includes(i) ? 1 : 0;
              return s < 1 ? S.q("a", 0.5, 0.4) * c : S.lerp(s < 2 ? (pick[0].includes(i) ? 1 : 0) : p, c, f);
            };
            S.net(N, E.join(" "), {
              r: 36,
              rr: { v: 70 },
              w: 5,
              col: (u) =>
                u === "v"
                  ? P.orange
                  : S.mix("#E9E3F2", P.yellow, S.on("a") ? Math.max(1 - S.q("a", 0.5), on(+u.slice(1))) : 1),
              hl: Object.fromEntries(E.map((e, i) => [e, on(i)])),
              hc: P.blue,
            });
            S.ico("star", 640, 500, 40, {});
            S.pill("3 of 12", 1230, 330, { size: 52, fill: P.ink, q: S.q("a", 0.5, 1) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "No features? Give a constant, a name tag, or something you counted",
            "Too few edges? Add virtual edges, or one node that knows everybody",
            "Too many? Listen to a random few",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]No features? Give every node a constant, a name tag, or something you counted. [b]Too few edges? Add virtual edges, or one node that knows everybody. [c]Too many edges? Listen to a random few.",
          ],
        },
      ],
    };
  })(),
);
