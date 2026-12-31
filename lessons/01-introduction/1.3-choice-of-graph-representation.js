LESSON(
  (() => {
    const G4 = { A: [430, 340], B: [290, 560], C: [640, 520], D: [640, 700] },
      E4 = "A-B A-C B-C C-D";
    return {
      id: "1.3",
      tex: {
        h: "\\t1{G}\\;=\\;(\\t2{N},\\;\\t3{E},\\;\\t4{T},\\;\\t5{R})",

        g: "\\t1{G}\\,=\\,(\\t2{N},\\;\\t3{E})",
        k: "\\t1{\\bar{k}}\\;\\t2{=}\\;\\t6{\\frac{\\t3{2}\\,\\t4{E}}{\\t5{N}}}",
        a: "\\t1{A_{ij}}\\;\\t2{=}\\;\\t3{1}",
      },
      symbols: [
        { tex: "G", col: "#2A2140", say: "G", mean: "the graph" },
        { tex: "N", col: "#E0480E", say: "N", mean: "the nodes. In a count, how many nodes" },
        { tex: "E", col: "#2456F5", say: "E", mean: "the edges. In a count, how many edges" },
        { tex: "k", col: "#D42A68", say: "k", mean: "the degree of a node: how many edges touch it" },
        { tex: "\\bar{k}", col: "#D42A68", say: "k bar", mean: "the average degree" },
        {
          tex: "A_{ij}",
          col: "#7A45E6",
          say: "A i j",
          mean: "the adjacency matrix: 1 if there is an edge from node i to node j, and 0 if not",
        },
        { tex: "T", col: "#0F8A5F", say: "T", mean: "the types of nodes, when a graph mixes several kinds" },
        { tex: "R", col: "#7A45E6", say: "R", mean: "the types of links, also called relations" },
      ],
      scenes: [
        {
          name: "How to draw a graph",
          bg: "blue",
          open: { n: "1.3", t: "Choosing a|*graph*", sub: "The same facts can be drawn in many ways", size: 126 },
          dot: [1020, 705, 0.9],
          say: [
            "The same facts can be drawn as many different graphs. [a]And your choice decides which questions you can answer.",
            "So here are the basic building blocks, one by one.",
          ],
          draw(S) {
            const { P } = S,
              N = {
                a: [1130, 300, ""],
                b: [1370, 240, ""],
                c: [1290, 460, ""],
                d: [1450, 590, ""],
                e: [1180, 600, ""],
              };
            const m = S.q("a", 0.8);
            S.net(N, "a-b a-c b-c c-d c-e", {
              r: 50,
              col: { a: P.yellow, b: P.pink, c: P.orange, d: P.lilac, e: P.sky },
              dim: { "a-b": m, "c-d": m },
            });
            S.net({ a: [1130, 300, "", ""], e: [1180, 600, ""], d: [1450, 590, ""] }, "a-e e-d", {
              r: 50,
              q: 0,
              eq: (e, i) => S.q("a", 0.7, 0.4 + i * 0.2),
              hl: 1,
              hc: P.yellow,
            });
          },
        },
        {
          name: "Nodes and edges",
          bg: "paper",
          t: [
            [1, "Two *lists*"],
            ["g", "The graph, *written down*"],
          ],
          card: [860, 225, 640, 560, "n"],
          dot: [770, 300, 0.72],
          say: [
            "A graph is made of two lists. [n]A list of nodes, written {*N*|N}. [e]And a list of edges, written {*E*|E}.",
            "[g]So we write the graph as {*G* = (*N*, *E*)|G, made of N and E}. [c]This one has four nodes, and four edges.",
          ],
          draw(S) {
            const { P } = S;
            S.net(G4, E4, {
              r: 60,
              col: P.yellow,
              ring: Object.fromEntries("ABCD".split("").map((k) => [k, [P.orange, S.win("n", "e")]])),
              hl: S.win("e", "g"),
              hc: P.blue,
            });
            S.show("n", "g", () => {
              S.lab("N", 990, 400, { size: 96, col: P.mo, q: S.q("n") });
              S.lab("A  B  C  D", 1240, 402, { size: 58, q: S.q("n", 0.5, 0.5) });
              S.lab("E", 990, 600, { size: 96, col: P.mb, q: S.q("e") });
              S.lab("A–B   A–C", 1240, 560, { size: 48, q: S.q("e", 0.5, 0.5) });
              S.lab("B–C   C–D", 1240, 630, { size: 48, q: S.q("e", 0.5, 0.8) });
            });
            if (S.on("g")) {
              S.eq("g", 1180, 430, S.fitz("g", 540), {
                cols: { 2: P.mo, 3: P.mb },
                q: (k) => S.q("g", 0.6, 0.3 + k * 0.3),
              });
              S.pill("4 nodes", 1050, 650, { size: 44, fill: P.orange, q: S.q("c", 0.5, 0.3) });
              S.pill("4 edges", 1310, 650, { size: 44, fill: P.blue, q: S.q("c", 0.5, 1.2) });
            }
          },
        },
        {
          name: "What counts as an edge?",
          bg: "yellow",
          t: "What counts as an *edge?*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          say: [
            "The hard part is choosing what an edge means. Take five people.",
            "[a]Join the ones who work together, and you see teams.",
            "[b]Join the ones who are friends, and you see who trusts whom.",
            "[c]Join the ones whose names have three letters, and you get a graph too. But it tells you nothing useful.",
            "[d]So choose edges that fit your question.",
          ],
          draw(S) {
            const { P } = S,
              F = {
                ana: [260, 360, "ana", "face"],
                ben: [270, 650, "ben", "face"],
                cal: [560, 500, "cal", "face"],
                dia: [850, 360, "dia", "face"],
                eli: [840, 660, "eli", "face"],
              };
            const w = (a, b) => S.win(a, b, 0.4, 0.4);
            const set = (E, q, col) => q > 0 && S.net(F, E, { r: 86, q: 0, eq: q, ec: col, w: 11 });
            set("ana-ben ana-cal dia-eli", w(["a", 0.4], ["b", 0]), P.blue);
            set("ana-cal cal-dia ben-cal cal-eli", w(["b", 0.4], ["c", 0]), P.orange);
            set(
              "ana-ben ana-cal ana-dia ana-eli ben-cal ben-dia ben-eli cal-dia cal-eli dia-eli",
              w(["c", 0.4], ["d", 0.6]),
              P.mg,
            );
            set("ana-cal cal-dia ben-cal cal-eli", w(["d", 0.8], null), P.orange);
            S.net(F, "", { r: 86 });
            [
              ["a", "b", "work together", P.blue],
              ["b", "c", "are friends", P.orange],
              ["c", "d", "three-letter names", P.ink],
            ].forEach(([p, q, t, f]) =>
              S.show(p, q, () => S.pill(t, 1230, 400, { size: 46, fill: f, q: S.q(p, 0.5, 0.2) }), 0.3, 0.3),
            );
            S.pill("fit your question", 1230, 400, { size: 46, fill: P.ml, q: S.q("d", 0.5, 0.3) });
          },
        },
        {
          name: "One way or both",
          bg: "pink",
          t: "One way, or *both* ways?",
          chips: [
            ["w1", "undirected graph", "every edge goes both ways"],
            ["w2", "directed graph", "every edge is an arrow, with a start and an end"],
          ],
          say: [
            "Some links go both ways. [a]If Ana is a friend of Ben, then Ben is a friend of Ana. We draw a plain line. [w1]This is an undirected graph.",
            "[b]Other links have a direction. Ana can follow a singer, who does not follow Ana back. We draw an arrow. [w2]This is a directed graph.",
          ],
          dot: [800, 775, 0.55],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "undirected",
                  "friends, people who work together",
                  P.white,
                  () => {
                    S.link(S.sFace(-150, 20, 88), S.sFace(150, 20, 88), { w: 12, q: S.q("a", 0.6, 0.5) });
                    S.face("ana", -150, 20, 88);
                    S.face("ben", 150, 20, 88);
                  },
                ],
                [
                  "b",
                  "directed",
                  "follows, phone calls, web links",
                  P.white,
                  () => {
                    S.link(S.sFace(-150, 20, 88), S.sFace(150, 20, 88), {
                      w: 12,
                      arrow: 1,
                      q: S.q("b", 0.6, 0.6),
                      col: P.orange,
                    });
                    S.face("ana", -150, 20, 88);
                    S.face("zoe", 150, 20, 88);
                    S.ico("music", 205, -85, 34, { q: S.q("b", 0.5, 1) });
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 225, h: 480, ts: 52 },
            );
          },
        },
        {
          name: "Counting links",
          bg: "paper",
          t: [[1, "The *degree* of a node"]],
          card: [860, 225, 640, 560, ["s", -0.2]],
          dot: [1410, 715, 0.55],
          chips: [["d", "degree", "how many edges touch a node"]],
          say: [
            "How connected is a node? Count the edges that touch it. [d]That number is its degree, written {*k*|k}. [d2]Node C touches three edges, so its degree is three. [d3]A and B have two. D has one.",
            "What is the average? [s]Add them up: two, two, three, and one make eight. [v]Eight divided by four nodes is two.",
            "Notice that eight is exactly two times the number of edges. [w]Every edge has two ends, so it is counted twice.",
          ],
          draw(S) {
            const { P } = S,
              D = { A: "2", B: "2", C: "3", D: "1" },
              q = (k) => (k === "C" ? S.q("d2", 0.5, 0.4) : S.q("d3", 0.5, k === "D" ? 2 : 0.3));
            S.net(G4, E4, {
              r: 60,
              col: P.yellow,
              hl: {
                "A-C": S.win("d2", "d3") + S.win("w", null),
                "B-C": S.win("d2", "d3") + S.win("w", null),
                "C-D": S.win("d2", "d3") + S.win("w", null),
                "A-B": S.win("w", null),
              },
              ring: { C: [P.orange, S.win("d2", "d3")] },
              tag: Object.fromEntries(
                Object.keys(D).map((k) => [
                  k,
                  [
                    "k = " + D[k],
                    q(k),
                    P.mp,
                    k === "B" ? -20 : k === "D" ? -150 : k === "C" ? 120 : -150,
                    k === "B" ? 100 : k === "C" ? -70 : 0,
                    38,
                  ],
                ]),
              ),
            });
            S.lab("2 + 2 + 3 + 1 = 8", 1130, 440, { size: 62, q: S.q("s", 0.5, 0.6) });
            S.lab("8 ÷ 4 = 2", 1130, 560, { size: 62, col: P.mp, q: S.q("v", 0.5, 0.5) });
            S.pill("average degree", 1130, 665, { size: 42, fill: P.mp, q: S.q("v", 0.5, 1.4) });
            S.pill("8 = 2 × 4 edges", 1130, 320, { size: 42, fill: P.blue, q: S.q(3, 0.5, 1) });
          },
        },
        {
          name: "The average degree",
          bg: "blue",
          t: "The average *degree*",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          chips: [
            ["a", "average degree", "two times the edges, divided by the nodes"],
            ["i", "in-degree", "how many arrows come in"],
            ["o", "out-degree", "how many arrows go out"],
          ],
          say: [
            "As a formula, it is short. [a]The bar on top of {*k*|k} means average. [b]It is two times the edges, because every edge has two ends, [c]divided by the number of nodes.",
            "In a directed graph, we keep two counts. [i]The in degree counts arrows that come in. [o]The out degree counts arrows that go out.",
          ],
          draw(S) {
            const { P } = S;
            S.show(1, 2, () =>
              S.read("k", {
                x: 700,
                y: 450,
                z: 230,
                cols: { 1: P.mp, 4: P.mb, 5: P.mo },
                st: [
                  ["a", [1], "average degree", P.mp],
                  ["b", [3, 4], "two ends per edge", P.blue],
                  ["c", [5, 6], "number of nodes", P.orange],
                ],
              }),
            );
            if (S.on(2)) {
              const L = {
                a: [260, 340, ""],
                b: [260, 660, ""],
                v: [640, 500, "v"],
                c: [1010, 330, ""],
                d: [1010, 500, ""],
                e: [1010, 670, ""],
              };
              S.net(L, "a>v b>v v>c v>d v>e", {
                at: 2,
                r: 58,
                col: (k) => (k === "v" ? P.yellow : P.sky),
                hl: { "a>v": S.q("i"), "b>v": S.q("i"), "v>c": S.q("o"), "v>d": S.q("o"), "v>e": S.q("o") },
                hc: { "a>v": P.blue, "b>v": P.blue },
              });
              S.pill("in: 2", 430, 745, { size: 46, fill: P.blue, q: S.q("i", 0.5, 0.5) });
              S.pill("out: 3", 830, 745, { size: 46, fill: P.orange, q: S.q("o", 0.5, 0.5) });
            }
          },
        },
        {
          name: "Two kinds of nodes",
          bg: "lilac",
          t: [
            [1, "Two *kinds* of nodes"],
            ["f", "*Fold* it down"],
          ],
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [
            ["w1", "bipartite graph", "two sets of nodes, and edges only between the sets"],
            [
              "f",
              "folded graph",
              "one set only: two nodes are joined if they shared a neighbor. Also called a projection",
            ],
          ],
          say: [
            "Some graphs have two kinds of nodes, and edges only go from one kind to the other. [a]Authors and papers. Actors and films. [w1]This is called a bipartite graph.",
            "[f]We can fold it down to one kind. [g]Join two authors if they wrote a paper together. Now you have a network of who works with whom.",
          ],
          draw(S) {
            const { P } = S,
              U = {
                ana: [330, 310, "ana", "face"],
                ben: [330, 510, "ben", "face"],
                dia: [330, 710, "dia", "face"],
                p1: [740, 310, "doc"],
                p2: [740, 510, "doc"],
                p3: [740, 710, "doc"],
              };
            S.net(U, "ana-p1 ben-p1 ben-p2 dia-p2 dia-p3", {
              r: 72,
              rr: { p1: 58, p2: 58, p3: 58 },
              col: P.cream,
              hl: {
                "ana-p1": S.win("g", ["g", 2.5]),
                "ben-p1": S.win("g", ["g", 2.5]),
                "ben-p2": S.win(["g", 2.5], ["g", 5]),
                "dia-p2": S.win(["g", 2.5], ["g", 5]),
              },
            });
            if (S.on("f"))
              S.net(
                { ana: [1120, 310, "ana", "face"], ben: [1120, 500, "ben", "face"], dia: [1120, 690, "dia", "face"] },
                "ana-ben ben-dia",
                { at: "f", r: 72, eq: (e, i) => S.q("g", 0.6, 0.8 + i * 2.5), hl: 1, hc: P.orange },
              );
            S.show("a", "f", () => {
              S.pill("bipartite", 1160, 420, { size: 50, fill: P.ml, q: S.q("a", 0.5, 2) });
              S.lab("two sets, no edges inside a set", 1150, 520, { size: 34, q: S.q("a", 0.5, 2.6) });
            });
          },
        },
        {
          name: "Many kinds at once",
          bg: "yellow",
          t: [
            [1, "Many *kinds* at once"],
            ["c", "Four lists *describe* it"],
          ],
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [["c", "heterogeneous graph", "a graph with several types of nodes and several types of links"]],
          say: [
            "And many real graphs mix even more. [a]Here the nodes are people, papers, and a conference. [b]The links have types too. A person writes a paper. A paper cites another paper, and appears at a conference.",
            "[c]This is called a heterogeneous graph. To describe it, we need four lists: [n]the nodes, the edges, [k]the types of nodes, [r]and the types of links, also called relations.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.8),
              V = {
                ana: [230, 330, "ana", "face"],
                ben: [230, 650, "ben", "face"],
                p1: [620, 330, "doc"],
                p2: [620, 650, "doc"],
                c: [1010, 490, "city"],
              },
              b = (d) => S.q("b", 0.5, d);
            S.at(
              S.lerp(140, 20, u),
              S.lerp(0, 130, u),
              () =>
                S.net(V, "ana>p1 ben>p2 p1>p2 p1>c p2>c", {
                  at: 1,
                  d: 0.9,
                  r: 66,
                  sw: 0.25,
                  col: (k) => (k === "c" ? P.sky : P.cream),
                  eq: (e, i) => b(0.3 + i * 0.5),
                  el: {
                    "ana>p1": ["writes", b(0.6), P.orange, 32],
                    "p1>p2": ["cites", b(2.6), P.blue, 32],
                    "p1>c": ["appears at", b(4.2), P.ml, 32],
                  },
                }),
              { k: S.lerp(1, 0.7, u) },
            );
            if (S.on("c"))
              S.read("h", {
                cue: "c",
                d: 0.5,
                x: 1150,
                y: 440,
                z: 105,
                a: 880,
                b: 1480,
                cols: { 2: P.mo, 3: P.mb, 4: "#0F8A5F", 5: P.ml },
                ly: 590,
                st: [
                  ["n", [2, 3], "nodes and edges", P.orange],
                  ["k", [4], "types of nodes", "#0F8A5F"],
                  ["r", [5], "types of links", P.ml],
                ],
              });
          },
        },
        {
          name: "A graph as a table",
          bg: "paper",
          t: [
            [1, "A graph as a *table*"],
            ["s", "The table is a *mirror*"],
            ["r", "Add a row, get the *degree*"],
          ],
          card: [800, 215, 710, 590, "a"],
          dot: [640, 320, 0.66],
          chips: [["a", "adjacency matrix", "a table with a one where two nodes are joined, and a zero where not"]],
          say: [
            "How does a computer store a graph? Often as a table, called the adjacency matrix.",
            "[a]One row and one column for each node. [b]Put a one where two nodes are joined, [c]and a zero where they are not.",
            "[s]In an undirected graph, the table mirrors itself across the diagonal. A to B is the same edge as B to A.",
            "[r]And here is a neat trick. Add up a row, and you get the degree of that node. Row C gives one plus one plus zero plus one. That is three.",
          ],
          draw(S) {
            const { P } = S,
              M = [
                [0, 1, 1, 0],
                [1, 0, 1, 0],
                [1, 1, 0, 1],
                [0, 0, 1, 0],
              ],
              K = ["A", "B", "C", "D"],
              s = S.win("s", "r"),
              r = S.win("r", null);
            S.net(G4, E4, {
              r: 60,
              x: -40,
              col: P.yellow,
              ring: { C: [P.orange, r] },
              hl: { "A-B": s, "A-C": r, "B-C": r, "C-D": r },
            });
            S.mat(M, 1130, 505, 112, 100, {
              at: "a",
              rl: K,
              cl: K,
              lc: [P.yellow],
              ls: 33,
              q: (i, j) => S.q("a", 0.4, 0.2 + (i + j) * 0.06),
              a: (i, j) => 1 - (r && i !== 2 ? r * 0.6 : 0),
              hot: (i, j) =>
                Math.max(
                  s * ((i === 0 && j === 1) || (i === 1 && j === 0) ? 1 : 0),
                  r * (i === 2 ? 1 : 0),
                  (M[i][j] ? S.win("b", "c") : S.win("c", ["c", 1.6])) * 0.5,
                ),
              size: 46,
              col: (i, j, v) => (v ? P.ink : P.mg),
            });
            if (s > 0)
              S.fade(s, () =>
                S.poly(
                  [
                    [905, 295],
                    [1355, 705],
                  ],
                  { col: P.orange, w: 9, dash: [4, 22], q: S.q("s", 0.8, 0.3) },
                ),
              );
            S.pill("1 + 1 + 0 + 1 = 3", 1130, 745, { size: 42, fill: P.orange, q: S.q("r", 0.5, 3.5) });
          },
        },
        {
          name: "Mostly empty",
          bg: "yellow",
          t: [
            [1, "Real graphs are mostly *empty*"],
            ["l", "Store only the *neighbors*"],
          ],
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [
            ["w1", "sparse", "almost all entries are zero"],
            ["w2", "adjacency list", "for each node, a short list of its neighbors"],
          ],
          say: [
            "Real networks are huge, but each node has few links. You know hundreds of people, not eight billion. [a]So the table is almost all zeros. [w1]We say it is sparse.",
            "[l]Then it is wasteful to store the table. Instead, for each node, keep a short list of its neighbors. [w2]This is called an adjacency list.",
          ],
          draw(S) {
            const { P } = S;
            S.show(1, "l", () => {
              const n = 16,
                z = 33;
              for (let i = 0; i < n; i++)
                for (let j = 0; j < n; j++) {
                  const on = (i * 7 + j * 13) % 29 === 0 || (j * 7 + i * 13) % 29 === 0,
                    x = 560 + (j - 7.5) * z,
                    y = 510 + (i - 7.5) * z,
                    q = S.q(1, 0.3, 0.5 + (i + j) * 0.06);
                  if (q > 0) {
                    S.rr(x - 14 * q, y - 14 * q, 28 * q, 28 * q, 6);
                    S.fill(on && i !== j ? P.orange : "#EFEAF6");
                  }
                }
              S.pill("almost all zeros", 1130, 450, { size: 48, fill: P.ink, q: S.q("a", 0.5, 1) });
              S.pill("sparse", 1130, 560, { size: 48, fill: P.orange, q: S.q("a", 0.5, 2) });
            });
            if (S.on("l")) {
              [
                ["A", ["B", "C"]],
                ["B", ["A", "C"]],
                ["C", ["A", "B", "D"]],
                ["D", ["C"]],
              ].forEach(([k, l], i) => {
                const y = 290 + i * 140;
                S.circ(330, y, 50 * S.back(S.q("l", 0.4, 0.3 + i * 0.25)), P.yellow, P.ink, 6);
                S.txt(k, 330, y, { size: 44, f: S.F.h, a: S.q("l", 0.4, 0.4 + i * 0.25) });
                const q0 = S.q("l", 0.4, 0.6 + i * 0.25);
                S.poly(
                  [
                    [395, y],
                    [470, y],
                  ],
                  { q: q0 },
                );
                S.head(
                  [
                    [395, y],
                    [480, y],
                  ],
                  q0,
                  P.ink,
                  6,
                );
                l.forEach((v, j) =>
                  S.cell(v, 550 + j * 120, y, 100, 92, { q: S.q("l", 0.4, 0.8 + i * 0.25 + j * 0.12), size: 44 }),
                );
              });
              S.pill("adjacency list", 1130, 470, { size: 48, fill: P.blue, q: S.q("l", 0.5, 2.6) });
            }
          },
        },
        {
          name: "Extras",
          bg: "pink",
          t: "A few *extras*",
          dot: [1430, 745, 0.5],
          chips: [
            ["a", "weighted edge", "an edge with a number on it"],
            ["b", "self loop", "an edge from a node to itself"],
            ["w1", "multigraph", "two nodes can have several edges at once"],
          ],
          say: [
            "Three extras you will meet. [a]Edges can have weights, like how often two people talk. [b]A node can have an edge to itself, called a self loop. [c]And two nodes can have several edges at once. [w1]That is a multigraph.",
          ],
          draw(S) {
            const { P } = S,
              two = (f) => {
                const a = S.sC(-105, 0, 46, 6),
                  b = S.sC(105, 0, 46, 6);
                f(a, b);
                S.circ(-105, 0, 46, P.yellow, P.ink, 6);
                S.circ(105, 0, 46, P.yellow, P.ink, 6);
              };
            S.side(
              [
                [
                  "a",
                  "weights",
                  "how strong is the link?",
                  P.white,
                  () => {
                    two((a, b) => S.link(a, b, { w: 16, col: P.orange }));
                    S.pill("0.8", 0, -70, { size: 40, fill: P.ink });
                  },
                ],
                [
                  "b",
                  "self loop",
                  "a node linked to itself",
                  P.white,
                  () => {
                    S.circ(0, -62, 60, null, P.orange, 10);
                    S.circ(0, 20, 54, P.yellow, P.ink, 6);
                  },
                ],
                [
                  "c",
                  "multigraph",
                  "several links at once",
                  P.white,
                  () =>
                    two((a, b) =>
                      [-0.45, 0, 0.45].forEach((v) =>
                        S.link(a, b, { w: 8, bend: v, col: v < 0 ? P.orange : v > 0 ? P.ml : P.blue }),
                      ),
                    ),
                ],
              ],
              { x0: 90, x1: 1510, y: 230, h: 460 },
            );
          },
        },
        {
          name: "All in one piece?",
          bg: "blue",
          t: "Is it all *one piece?*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [
            ["a", "connected", "there is a way from every node to every other node"],
            ["b", "component", "one of the separate pieces of a graph"],
            ["w1", "strongly connected", "with arrows: there is a way from every node to every other, and back"],
          ],
          say: [
            "Last question. Is the graph in one piece? [a]If you can walk from any node to any other, it is connected. [b]If not, it falls into separate pieces, called components.",
            "[c]With arrows, there is a catch. You may walk from here to there, [d]but not back again. [w1]If you can always get back, the graph is strongly connected.",
          ],
          draw(S) {
            const { P } = S,
              c1 = S.win("b", 2);
            S.show(1, 2, () => {
              S.net(
                {
                  a: [300, 360, ""],
                  b: [260, 620, ""],
                  c: [500, 490, ""],
                  d: [790, 490, ""],
                  e: [1010, 350, ""],
                  f: [1030, 640, ""],
                },
                "a-b a-c b-c c-d d-e d-f e-f",
                {
                  r: 56,
                  col: (k) => S.mix(P.sky, "abc".includes(k) ? P.orange : P.lilac, S.q("b")),
                  dim: { "c-d": S.q("b", 0.5) * 1.25 },
                  pk: [
                    ["a-c", "a", 0.3],
                    ["c-d", "a", 1.4],
                    ["d-e", "a", 2.5],
                  ],
                },
              );
              S.pill("2 components", 650, 745, { size: 44, fill: P.ink, q: S.q("b", 0.5, 0.8) });
              S.pill("connected", 650, 745, { size: 44, fill: P.ink, q: S.q("a", 0.5, 0.5) * (1 - S.q("b", 0.3)) });
            });
            if (S.on(2)) {
              S.net(
                { a: [330, 340, "A"], b: [330, 660, "B"], c: [600, 500, "C"], d: [960, 500, "D"] },
                "a>b b>c c>a c>d",
                {
                  at: 2,
                  r: 60,
                  col: P.yellow,
                  hl: { "c>d": S.q("c") },
                  ring: { d: [P.orange, S.q("d")] },
                  pk: [["c>d", "c", 0.6]],
                },
              );
              S.pill("no way back", 980, 650, { size: 44, fill: P.orange, q: S.q("d", 0.5, 0.4) });
              S.pill("A, B, C: always a way back", 500, 765, { size: 36, fill: P.blue, q: S.q("d", 0.5, 2.4) });
            }
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A graph is a list of nodes and a list of edges. You choose what an edge means",
            "Degree counts edges. The average is 2E divided by N",
            "Store it as a table of ones and zeros, or as short lists of neighbors",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A graph is a list of nodes and a list of edges, and you choose what an edge means. [b]The degree counts the edges at a node. The average is two times the edges, divided by the nodes. [c]A computer stores a graph as a table of ones and zeros, or as short lists of neighbors.",
          ],
        },
      ],
    };
  })(),
);
