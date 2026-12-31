(window.BUILD=window.BUILD||{})["1.2"]={"say":["You know what a graph is. So what can we do with one?","In this lesson, we meet four kinds of questions, and the real systems that answer them, from medicine to maps.","Take any graph. We can ask about it at four levels.","Node level. What is this one thing? For example, is this account a robot?","Edge level. Is there a link missing between these two?","Community level. Which nodes belong together, as one group?","Graph level. What can we say about the graph as a whole? For example, is this molecule poisonous?","First, a famous node level example. A protein starts as a long chain of small parts, called amino acids.","In the body, the chain folds itself into a shape. The shape decides what the protein can do.","Can a computer predict the shape from the chain alone? People tried for about fifty years.","AlphaFold made the breakthrough with a graph. Each amino acid is a node. Two nodes are joined when they end up close to each other in space. Then it predicts where each node goes.","Next, edge level. Think of a shop, a film site, or Pinterest. People are nodes, and things are nodes.","When somebody watches, buys, or saves a thing, we draw an edge.","Now, which edge is missing? Ana and Ben like the same two things. Ben also likes a third one. So Ana will probably like it too.","Predicting the missing edge is a recommendation.","Here is a more serious edge. Many people take several medicines at once. Among people in their seventies, nearly half take more than five.","Two medicines that are safe alone can cause trouble together. And there are far too many pairs to test them all.","So we draw a graph. Medicines and proteins are nodes. An edge between two medicines says which side effect they cause together. The computer predicts the edges nobody has tested yet.","Now a part of a graph. You ask a map app how long the drive will take.","Cut every road into short pieces. Each piece is a node. Pieces that touch are joined by an edge.","Your route is a small group of nodes inside the big graph. The computer looks at the whole group, and predicts the time.","Google Maps uses this idea to estimate arrival times.","Graph level comes last. A medicine is a small molecule, and a molecule is a graph. Atoms are nodes. Bonds are edges.","Give the computer a huge pile of molecules. It gives each whole graph one score: how likely is it to stop bacteria?","Scientists then test only the best few in the lab. A new antibiotic was found this way.","We can even turn it around, and let the computer draw brand new molecules, that nobody has made before.","One more. Drop some water in a box. How will it splash?","Make every drop a node, and join drops that are close, because they push each other.","Now predict how each node will move, one small moment later. Draw the graph again, and repeat. Step by step, the computer plays out the whole splash.","The same idea works for the weather. A model called GraphCast lays a graph over the whole planet, and forecasts the next ten days in about a minute.","Three things to remember. We can ask questions about a node, an edge, a group, or a whole graph. A missing edge can be a film that you will like, or two pills that should not be mixed. And very different things, proteins, roads, and molecules, all turn into graphs."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.4906],["b",1,0.4455]],"g1":1},{"g0":2,"cues":[["n",3,0],["e",4,0],["c",5,0],["g",6,0]],"g1":6},{"g0":7,"cues":[["f",8,0],["k",10,0],["l",10,0.4078]],"g1":10},{"g0":11,"cues":[["a",11,0.6139],["b",12,0],["c",13,0],["d",13,0.2205],["z",14,0]],"g1":14},{"g0":15,"cues":[["a",15,0.529],["b",16,0],["c",17,0],["d",17,0.2967],["e",17,0.7033]],"g1":17},{"g0":18,"cues":[["a",19,0],["b",19,0.5833],["c",20,0],["d",21,0]],"g1":21},{"g0":22,"cues":[["a",22,0.7155],["b",23,0],["c",23,0.7043],["d",24,0],["e",25,0]],"g1":25},{"g0":26,"cues":[["a",27,0],["b",27,0.3333],["c",28,0],["d",28,0.6376]],"g1":29},{"g0":30,"cues":[["a",30,0.0981],["b",30,0.366],["c",30,0.6981]],"g1":30}],"glyphs":[],"math":{},"symbols":[],"words":[{"word":"node level","mean":"questions about one node"},{"word":"edge level","mean":"questions about a pair of nodes"},{"word":"community level","mean":"questions about a group of nodes inside the graph"},{"word":"graph level","mean":"questions about a whole graph"},{"word":"link prediction","mean":"guessing which edges are missing, or will appear next"},{"word":"recommendation","mean":"a missing edge between a person and a thing they may like"},{"word":"molecular graph","mean":"a molecule as a graph: atoms are nodes, bonds are edges"},{"word":"graph generation","mean":"letting the computer build new graphs"},{"word":"simulation","mean":"playing out what happens, one small time step after another"}]};
LESSON(
  (() => {
    const G = {
        a: [330, 350, ""],
        b: [300, 620, ""],
        c: [520, 480, ""],
        d: [800, 500, ""],
        e: [1010, 340, ""],
        f: [1040, 650, ""],
      },
      GE = "a-b a-c b-c c-d d-e d-f e-f";
    // a chain of 14 amino acids, first straight, then folded
    const FOLD = [
        [520, 640],
        [440, 560],
        [450, 440],
        [560, 360],
        [690, 340],
        [760, 430],
        [690, 520],
        [600, 560],
        [640, 660],
        [760, 680],
        [860, 600],
        [880, 480],
        [960, 390],
        [1070, 430],
      ],
      CN = ["#FF6B35", "#FFC933", "#3F6BFF", "#A5DAFF", "#FF8FB3", "#B69CFF"],
      NEAR = [
        [0, 7],
        [1, 7],
        [3, 5],
        [5, 11],
        [6, 8],
        [7, 8],
        [9, 6],
      ];
    return {
      id: "1.2",
      symbols: [],
      scenes: [
        {
          name: "What can graphs do?",
          bg: "orange",
          open: {
            n: "1.2",
            t: "What can|graphs *do?*",
            sub: "Four kinds of questions, and real systems that answer them",
            size: 118,
          },
          dot: [1010, 700, 0.95],
          say: [
            "You know what a graph is. [a]So what can we do with one?",
            "In this lesson, we meet four kinds of questions, [b]and the real systems that answer them, from medicine to maps.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["pill", 1130, 300],
              ["car", 1340, 230],
              ["film", 1420, 440],
              ["protein", 1210, 500],
              ["mol", 1430, 650],
            ].forEach(([k, x, y], i) => {
              S.circ(
                x,
                y,
                92 * S.back(S.q("a", 0.5, i * 0.18)),
                [P.cream, P.yellow, P.pink, P.sky, P.lilac][i],
                P.ink,
                6,
              );
              S.ico(k, x, y, 54, { q: S.q("a", 0.5, 0.1 + i * 0.18) });
            });
          },
        },
        {
          name: "Four kinds of questions",
          bg: "paper",
          t: [[1, "Four kinds of *questions*"]],
          dot: [1380, 640, 1],
          chips: [
            ["n", "node level", "questions about one node"],
            ["e", "edge level", "questions about a pair of nodes"],
            ["c", "community level", "questions about a group of nodes inside the graph"],
            ["g", "graph level", "questions about a whole graph"],
          ],
          say: [
            "Take any graph. We can ask about it at four levels.",
            "[n]Node level. What is this one thing? For example, is this account a robot?",
            "[e]Edge level. Is there a link missing between these two?",
            "[c]Community level. Which nodes belong together, as one group?",
            "[g]Graph level. What can we say about the graph as a whole? For example, is this molecule poisonous?",
          ],
          draw(S) {
            const { P } = S,
              n = S.win("n", "e"),
              e = S.win("e", "c"),
              c = S.win("c", "g"),
              g = S.win("g", null);
            if (c > 0)
              S.fade(c, () => {
                S.circ(385, 480, 235, "#FFD9C7");
                S.circ(950, 495, 225, "#D6E0FF");
              });
            if (g > 0)
              S.fade(g, () => {
                S.rr(200, 240, 960, 520, 120);
                S.fill("#E7DDFF", P.ml, 8);
              });
            S.net(G, GE, {
              r: 58,
              col: (k) => S.mix(S.mix(P.sky, "ab c".includes(k) ? P.orange : P.blue, c), P.lilac, g),
              ring: { c: [P.orange, n] },
              txt: {
                c: [
                  ["1", ""],
                  ["n", "?"],
                  ["e", ""],
                ],
              },
            });
            if (e > 0)
              S.link(S.sC(330, 350, 58, 6), S.sC(1010, 340, 58, 6), {
                q: S.q("e", 0.8, 0.3),
                dash: [4, 24],
                col: P.orange,
                w: 13,
                alpha: e,
                bend: -0.06,
              });
            if (e > 0) S.fade(e, () => S.pill("?", 670, 290, { size: 48, q: S.q("e", 0.5, 0.8) }));
            [
              ["n", "node", P.orange],
              ["e", "edge", P.blue],
              ["c", "community", P.pink],
              ["g", "whole graph", P.lilac],
            ].forEach(([q, t, f], i) =>
              S.pill(t, 1340, 235 + i * 78, { size: 38, fill: f, col: S.onCol(f), q: S.q(q, 0.5, 0.1) }),
            );
          },
        },
        {
          name: "Folding proteins",
          bg: "blue",
          t: [[1, "Node level: *folding* a protein"]],
          card: [90, 205, 1420, 610],
          dot: [1385, 690, 0.75],
          say: [
            "First, a famous node level example. A protein starts as a long chain of small parts, called amino acids.",
            "[f]In the body, the chain folds itself into a shape. The shape decides what the protein can do.",
            "Can a computer predict the shape from the chain alone? People tried for about fifty years.",
            "[k]AlphaFold made the breakthrough with a graph. Each amino acid is a node. [l]Two nodes are joined when they end up close to each other in space. Then it predicts where each node goes.",
          ],
          draw(S) {
            const { P } = S,
              m = S.io(S.e("f", 0.6) / 3),
              p = FOLD.map((q, i) => [
                S.lerp(210 + i * 92, q[0] - 30, m),
                S.lerp(500 + Math.sin(i * 0.9) * 24, q[1], m),
              ]);
            NEAR.forEach(([a, b], i) =>
              S.link(S.sC(...p[a], 34, 5), S.sC(...p[b], 34, 5), {
                q: S.q("l", 0.5, 0.3 + i * 0.15),
                col: P.orange,
                w: 7,
                dash: [2, 16],
              }),
            );
            for (let i = 0; i < 13; i++)
              S.link(S.sC(...p[i], 34, 5), S.sC(...p[i + 1], 34, 5), { w: 9, q: S.q(1, 0.3, 0.4 + i * 0.05) });
            p.forEach((q, i) => S.circ(...q, 34 * S.back(S.q(1, 0.4, 0.3 + i * 0.05)), CN[(i * 5) % 6], P.ink, 5));
            S.show([1, 1], ["f", 0.3], () => S.pill("a chain of amino acids", 800, 330, { size: 44, fill: P.ink }));
            S.show(["f", 3.2], ["k", 0], () => S.pill("its shape", 1240, 380, { size: 44, fill: P.orange, rot: 0.03 }));
            S.pill("node = amino acid", 1290, 370, { size: 36, fill: P.blue, q: S.q("k", 0.5, 2) });
            S.pill("edge = close in space", 1290, 460, { size: 36, fill: P.orange, q: S.q("l", 0.5, 1) });
          },
        },
        {
          name: "Recommending",
          bg: "yellow",
          t: "Edge level: *what next?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 705, 0.62],
          chips: [
            ["c", "link prediction", "guessing which edges are missing, or will appear next"],
            ["z", "recommendation", "a missing edge between a person and a thing they may like"],
          ],
          say: [
            "Next, edge level. Think of a shop, a film site, or Pinterest. [a]People are nodes, and things are nodes.",
            "[b]When somebody watches, buys, or saves a thing, we draw an edge.",
            "[c]Now, which edge is missing? [d]Ana and Ben like the same two things. Ben also likes a third one. So Ana will probably like it too.",
            "[z]Predicting the missing edge is a recommendation.",
          ],
          draw(S) {
            const { P } = S;
            const U = {
              u1: [330, 320, "ana", "face"],
              u2: [330, 510, "ben", "face"],
              u3: [330, 700, "dia", "face"],
              i1: [850, 300, "film"],
              i2: [850, 440, "music"],
              i3: [850, 580, "book"],
              i4: [850, 720, "cup"],
            };
            S.net(U, "u1-i1 u1-i2 u2-i1 u2-i2 u2-i3 u3-i3 u3-i4", {
              r: 66,
              rr: { i1: 58, i2: 58, i3: 58, i4: 58 },
              col: P.cream,
              q: (k, i) => S.q(1, 0.5, (k[0] === "u" ? 0.6 : 1.4) + (i % 4) * 0.12),
              eq: (e, i) => S.q("b", 0.5, 0.2 + i * 0.18),
              hl: {
                "u1-i1": S.win("d", "z"),
                "u1-i2": S.win("d", "z"),
                "u2-i1": S.win("d", "z"),
                "u2-i2": S.win("d", "z"),
                "u2-i3": S.win(["d", 3], null),
              },
              hc: { "u2-i3": P.blue },
              dim: { "u3-i3": S.q("d"), "u3-i4": S.q("d"), u3: S.q("d"), i4: S.q("d") },
              ring: { i3: [P.orange, S.win(["d", 5], null)] },
            });
            S.link(S.sC(330, 320, 68, 6), S.sC(850, 580, 58, 6), {
              q: S.q(["d", 5.2], 1),
              dash: [4, 24],
              w: 13,
              col: P.orange,
            });
            S.pill("Will Ana like it?", 1190, 350, { size: 46, fill: P.ink, q: S.q("c", 0.5, 0.3) });
            S.pill("yes, probably", 1190, 470, { size: 46, fill: P.orange, q: S.q(["d", 6], 0.5) });
            S.pill("missing edge = recommendation", 1200, 560, { size: 36, fill: P.blue, q: S.q("z", 0.5, 0.3) });
          },
        },
        {
          name: "Pills that clash",
          bg: "pink",
          t: "Edge level: pills that *clash*",
          card: [90, 205, 1420, 610],
          dot: [215, 715, 0.68],
          say: [
            "Here is a more serious edge. Many people take several medicines at once. [a]Among people in their seventies, nearly half take more than five.",
            "[b]Two medicines that are safe alone can cause trouble together. And there are far too many pairs to test them all.",
            "[c]So we draw a graph. Medicines and proteins are nodes. [d]An edge between two medicines says which side effect they cause together. [e]The computer predicts the edges nobody has tested yet.",
          ],
          draw(S) {
            const { P } = S;
            const old = S.win("a", "b");
            S.show(1, ["b", 0.3], () => {
              for (let i = 0; i < 8; i++)
                S.ico("pill", 470 + (i % 4) * 220, 390 + (i >> 2) * 170, 66, {
                  q: S.q(1, 0.4, 0.8 + i * 0.3),
                  rot: i * 0.5,
                });
              S.pill("46% take more than 5", 800, 720, { size: 46, fill: P.ink, q: S.q("a", 0.5, 1.2) });
            });
            S.show("b", "c", () => {
              S.ico("pill", 560, 470, 110, { q: S.q("b", 0.5, 0.2) });
              S.ico("pill", 1040, 470, 110, { q: S.q("b", 0.5, 0.6), rot: 1.2 });
              S.doodle("burst", 800, 470, 92, P.yellow, { q: S.q("b", 0.5, 2) });
              S.txt("!", 800, 472, { size: 110, f: S.F.h, a: S.q("b", 0.4, 2.1) });
              S.pill("safe alone, risky together", 800, 690, { size: 46, fill: P.ink, q: S.q("b", 0.5, 2.4) });
            });
            if (S.on("c")) {
              const L = S.net(
                {
                  p1: [480, 330, "protein"],
                  p2: [480, 680, "protein"],
                  p3: [800, 745, "protein"],
                  d1: [760, 360, "pill"],
                  d2: [1060, 520, "pill"],
                  d3: [700, 570, "pill"],
                },
                "d1-p1 d3-p1 d3-p2 d3-p3 d2-p3 d1-d2 d1-d3 d3~d2",
                {
                  at: "c",
                  r: 56,
                  rr: { p1: 48, p2: 48, p3: 44 },
                  col: (k) => (k[0] === "d" ? P.yellow : P.cream),
                  eq: (e, i) =>
                    i < 5
                      ? S.q("c", 0.5, 1 + i * 0.1)
                      : e === "d3~d2"
                        ? S.q("e", 0.8, 0.4)
                        : S.q("d", 0.6, 0.2 + i * 0.05),
                  hl: { "d1-d2": 1, "d1-d3": 1, "d3~d2": 1 },
                  hc: { "d3~d2": P.blue, "d1-d2": P.orange, "d1-d3": P.orange },
                  el: {
                    "d1-d2": ["headache", S.q("d", 0.5, 1), P.orange, 30],
                    "d1-d3": ["bleeding", S.q("d", 0.5, 1.4), P.orange, 30],
                    "d3~d2": ["?", S.q("e", 0.5, 0.9), P.blue, 44],
                  },
                },
              );
              S.pill("predict this one", 1270, 700, { size: 40, fill: P.blue, q: S.q("e", 0.5, 1.4) });
            }
          },
        },
        {
          name: "How long to get home?",
          bg: "lilac",
          t: "Group level: *how long* to drive?",
          card: [90, 205, 1420, 610],
          dot: [1390, 700, 0.7],
          say: [
            "Now a part of a graph. You ask a map app how long the drive will take.",
            "[a]Cut every road into short pieces. Each piece is a node. [b]Pieces that touch are joined by an edge.",
            "[c]Your route is a small group of nodes inside the big graph. The computer looks at the whole group, and predicts the time.",
            "[d]Google Maps uses this idea to estimate arrival times.",
          ],
          draw(S) {
            const { P } = S;
            const R = {
                a: [260, 640, ""],
                b: [420, 560, ""],
                c: [580, 620, ""],
                d: [600, 440, ""],
                e: [770, 370, ""],
                f: [780, 600, ""],
                g: [950, 470, ""],
                h: [430, 350, ""],
                i: [1100, 330, ""],
                j: [1130, 560, ""],
              },
              on = S.q("c", 1),
              rt = "abdegi";
            S.fade(S.q(1, 0.6, 0.4) * (1 - 0.75 * S.q("b")), () => {
              [
                [260, 640, 600, 440],
                [600, 440, 1100, 330],
                [420, 560, 780, 600],
                [600, 440, 430, 350],
                [780, 600, 950, 470],
                [950, 470, 1130, 560],
                [580, 620, 420, 560],
              ].forEach((r) =>
                S.poly(
                  [
                    [r[0], r[1]],
                    [r[2], r[3]],
                  ],
                  { w: 34, col: "#D9D3E6" },
                ),
              );
            });
            S.net(R, "a-b b-c b-d d-e e-g g-i c-f f-g g-j d-h", {
              at: "a",
              r: 36,
              eq: (e, i) => S.q("b", 0.5, 0.2 + i * 0.08),
              col: (k) => S.mix(P.sky, P.orange, rt.includes(k) ? S.q("c", 0.4, 0.2 + rt.indexOf(k) * 0.16) : 0),
              hl: Object.fromEntries(
                "a-b b-d d-e e-g g-i".split(" ").map((e, i) => [e, S.q("c", 0.4, 0.3 + i * 0.16)]),
              ),
            });
            const u = S.io(S.e("c", 2) / 5);
            if (S.on("c")) {
              const L = [..."abdegi"].map((k) => R[k]),
                p = S.along(L, u);
              S.ico("car", p[0], p[1] - 62, 46, { q: S.q("c", 0.5, 1.2) });
            }
            S.pill("node = a piece of road", 1190, 690, {
              size: 36,
              fill: P.blue,
              q: S.q("a", 0.5, 1) * (1 - S.q("c", 0.4)),
            });
            S.pill(S.on("c", 3) ? S.count(0, 18, "c", 3, 3) + " min" : "? min", 760, 745, {
              size: 50,
              fill: P.orange,
              q: S.q("c", 0.5, 1.6),
            });
          },
        },
        {
          name: "Finding new medicine",
          bg: "paper",
          t: [[1, "Graph level: *new medicine*"]],
          dot: [1400, 700, 0.9],
          chips: [
            ["a", "molecular graph", "a molecule as a graph: atoms are nodes, bonds are edges"],
            ["e", "graph generation", "letting the computer build new graphs"],
          ],
          say: [
            "Graph level comes last. A medicine is a small molecule, and a molecule is a graph. [a]Atoms are nodes. Bonds are edges.",
            "[b]Give the computer a huge pile of molecules. It gives each whole graph one score: [c]how likely is it to stop bacteria?",
            "[d]Scientists then test only the best few in the lab. A new antibiotic was found this way.",
            "[e]We can even turn it around, and let the computer draw brand new molecules, that nobody has made before.",
          ],
          draw(S) {
            const { P } = S,
              sc = ["0.1", "0.3", "0.9", "0.2", "0.7", "0.1"];
            S.card(90, 215, 1130, 590, { q: S.e(1, 0.2) / 0.6 });
            for (let i = 0; i < 6; i++) {
              const x = 290 + (i % 3) * 365,
                y = 370 + (i >> 1 >= 0 ? Math.floor(i / 3) : 0) * 270,
                best = i === 2,
                g = S.q("d", 0.6) * (best ? 0 : 1) * (1 - S.q("e", 0.4)),
                nw = S.q("e", 0.5, 0.3 + i * 0.12);
              S.fade(1 - g * 0.7, () => {
                const k = i ? S.q("b", 0.5, 0.1 + i * 0.1) : S.q(1, 0.5, 0.5);
                S.ico("mol", x - 20, y, i ? 88 : S.lerp(120, 88, S.q("b", 0.5)), {
                  q: k * (1 - S.win("e", null, 0.3)),
                  rot: i * 0.5,
                });
                if (S.on("e")) S.ico("mol", x - 20, y, 88, { q: nw, rot: i * 0.9 + 2 + S.t * 0.08 });
                if (S.on("c") && !S.on("e", 0.4))
                  S.pill(sc[i], x + 100, y - 70, {
                    size: 36,
                    fill: best ? P.orange : P.ink,
                    q: S.q("c", 0.4, 0.2 + i * 0.12) * (1 - S.q("e", 0.3)),
                  });
              });
            }
            S.show("a", "b", () => {
              S.pill("atom = node", 640, 330, { size: 44, fill: P.blue, q: S.q("a", 0.5) });
              S.pill("bond = edge", 640, 440, { size: 44, fill: P.orange, q: S.q("a", 0.5, 0.8) });
            });
            S.pill("test this one", 1040, 490, {
              size: 38,
              fill: P.orange,
              q: S.q("d", 0.5, 0.6) * (1 - S.q("e", 0.3)),
            });
            S.pill("newly drawn", 655, 512, { size: 44, fill: P.ml, q: S.q("e", 0.5, 1.4) });
          },
        },
        {
          name: "Guessing the future",
          bg: "blue",
          t: "Graphs that *move*",
          card: [90, 205, 1420, 610],
          dot: [1385, 695, 0.72],
          chips: [["d", "simulation", "playing out what happens, one small time step after another"]],
          say: [
            "One more. Drop some water in a box. How will it splash?",
            "[a]Make every drop a node, and [b]join drops that are close, because they push each other.",
            "[c]Now predict how each node will move, one small moment later. Draw the graph again, and repeat. [d]Step by step, the computer plays out the whole splash.",
            "The same idea works for the weather. A model called GraphCast lays a graph over the whole planet, and forecasts the next ten days in about a minute.",
          ],
          draw(S) {
            const { P } = S,
              u = S.cl(S.e("c", 1) / 6),
              N = [],
              n = 24;
            S.poly(
              [
                [330, 300],
                [330, 760],
                [1090, 760],
                [1090, 300],
              ],
              { w: 10, q: S.q(1, 0.8, 0.3) },
            );
            for (let i = 0; i < n; i++) {
              const c = i % 4,
                r = (i / 4) | 0,
                x0 = 400 + c * 74,
                y0 = 350 + r * 70,
                x1 = 386 + ((i * 7) % n) * 28.5,
                y1 = 718 - ((i * 5) % 3) * 66,
                m = S.io(u),
                b = Math.sin(u * S.PI) * 70 * S.nz(i, 2);
              N.push([S.lerp(x0, x1, m) + b, S.lerp(y0, y1, m * m) - Math.abs(b) * 0.3]);
            }
            for (let i = 0; i < n; i++)
              for (let j = i + 1; j < n; j++) {
                const d = Math.hypot(N[i][0] - N[j][0], N[i][1] - N[j][1]);
                if (d < 88)
                  S.fade(S.q("b", 0.6) * S.cl((88 - d) / 14), () => S.poly([N[i], N[j]], { w: 5, col: P.orange }));
              }
            N.forEach((p, i) =>
              S.circ(
                ...p,
                22 * S.back(S.q(1, 0.4, 0.3 + i * 0.03)),
                S.mix(P.sky, P.blue, S.q("a", 0.5) * 0.55),
                P.ink,
                4,
              ),
            );
            S.pill("drop = node", 1290, 330, { size: 40, fill: P.blue, q: S.q("a", 0.5) });
            S.pill("close = edge", 1290, 425, { size: 40, fill: P.orange, q: S.q("b", 0.5) });
            S.pill("move, redraw, repeat", 1295, 520, { size: 34, fill: P.ink, q: S.q("c", 0.5, 0.8) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Ask at four levels: node, edge, group, whole graph",
            "A missing edge can be a film you will like, or a bad mix of pills",
            "Proteins, roads and molecules all become graphs",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]We can ask questions about a node, an edge, a group, or a whole graph. [b]A missing edge can be a film that you will like, or two pills that should not be mixed. [c]And very different things, proteins, roads, and molecules, all turn into graphs.",
          ],
        },
      ],
    };
  })(),
);
