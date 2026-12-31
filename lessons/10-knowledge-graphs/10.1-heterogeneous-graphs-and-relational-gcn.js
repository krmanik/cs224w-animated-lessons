LESSON(
  (() => {
    return {
      id: "10.1",
      tex: {
        f: "\\t1{f_r(u,v)}\\;=\\;\\t2{h_u^{\\top}}\\,\\t3{W_r}\\,\\t4{h_v}",
        l: "\\t1{\\mathcal{L}}\\;=\\;\\t2{-\\log\\sigma\\big(f_r(u,v)\\big)}\\;\\t3{-\\,\\log\\Big(1-\\sigma\\big(f_r(u,w)\\big)\\Big)}",

        r: "\\t1{h_v^{(l+1)}}\\t2{=}\\t3{\\sigma}\\Big(\\mathop{\\t4{\\sum}}\\limits_{\\t4{r}}\\mathop{\\t5{\\sum}}\\limits_{\\t5{u\\in N_v^r}}\\t6{\\tfrac{1}{c_{v,r}}}\\,\\t7{W_r}\\,h_u^{(l)}\\;\\t2{+}\\;\\t8{W_0\\,h_v^{(l)}}\\Big)",
      },
      symbols: [
        { tex: "r", col: "#7A45E6", say: "r", mean: "a relation: one kind of edge, such as treats or causes" },
        {
          tex: "N_v^r",
          col: "#2456F5",
          say: "N of v, for relation r",
          mean: "the neighbors of v that are linked by relation r",
        },
        { tex: "c_{v,r}", col: "#D42A68", say: "c of v and r", mean: "how many such neighbors there are" },
        { tex: "W_r", col: "#7A45E6", say: "W sub r", mean: "the trained table of relation r" },
        { tex: "W_0", col: "#E0480E", say: "W zero", mean: "the trained table for what the node keeps of itself" },
        {
          tex: "h_v^{(l)}",
          col: "#E0480E",
          say: "h of v, at layer l",
          mean: "the numbers that node v holds after layer l",
        },
        { tex: "f_r(u,v)", col: "#E0480E", say: "f r of u and v", mean: "the score of an edge of kind r from u to v" },
        { tex: "w", col: "#2456F5", say: "w", mean: "a wrong end: a node that is not joined to u by this relation" },
      ],
      scenes: [
        {
          name: "Many kinds of edges",
          bg: "pink",
          open: { n: "10.1", t: "Many kinds|*of edges*", sub: "Relational graph neural networks", size: 128 },
          dot: [985, 720, 0.8],
          chips: [["b", "heterogeneous graph", "a graph with several types of nodes and edges"]],
          say: [
            "So far, every edge meant the same thing. The real world is richer. [a]A drug treats a disease. A drug causes a side effect. A protein is linked to a disease. [b]A graph with several kinds of nodes and edges is called heterogeneous.",
          ],
          draw(S) {
            const { P } = S;
            S.net(
              { d: [1110, 300, "pill"], s: [1420, 250, "bug"], p: [1390, 600, "protein"], e: [1165, 525, "drop"] },
              "d>s d>e p>s",
              {
                r: 70,
                col: { d: P.yellow, s: P.orange, p: P.lilac, e: P.sky },
                eq: (e, i) => S.q("a", 0.5, 0.4 + i * 2),
                hl: { "d>s": 1, "d>e": 1, "p>s": 1 },
                hc: { "d>s": P.blue, "d>e": P.mp, "p>s": P.ink },
                el: {
                  "d>s": ["treats", S.q("a", 0.4, 0.9), P.blue, 28],
                  "d>e": ["causes", S.q("a", 0.4, 2.9), P.mp, 28],
                  "p>s": ["linked to", S.q("a", 0.4, 4.9), P.ink, 28],
                },
              },
            );
          },
        },
        {
          name: "The four parts",
          bg: "yellow",
          t: "A richer *graph*",
          dot: [800, 790, 0.5],
          chips: [
            ["c", "node type", "what kind of thing a node is, such as drug or disease"],
            ["d", "relation type", "what kind of link an edge is, such as treats or causes"],
          ],
          say: [
            "Such a graph has four parts. [a]Nodes, and [b]edges, as always. [c]But now every node also has a type, such as drug or disease. [d]And every edge has a relation type, such as treats or causes. The edges also have a direction: the pill treats the disease, not the other way around.",
            "Do you always need this? Not if the types only say what a node is. Then you can write the type into its features. You need it when nodes talk differently along each kind of edge.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "nodes",
                  "",
                  P.white,
                  () => {
                    S.circ(-50, -30, 46, P.sky, P.ink, 6);
                    S.circ(60, 40, 46, P.sky, P.ink, 6);
                  },
                ],
                [
                  "b",
                  "edges",
                  "",
                  P.white,
                  () => {
                    const a = S.sC(-80, 40, 38, 6),
                      b = S.sC(80, -40, 38, 6);
                    S.link(a, b, { arrow: 1, w: 9 });
                    S.circ(-80, 40, 38, P.sky, P.ink, 6);
                    S.circ(80, -40, 38, P.sky, P.ink, 6);
                  },
                ],
                [
                  "c",
                  "node types",
                  "",
                  P.white,
                  () => {
                    S.circ(-68, 0, 56, P.yellow, P.ink, 6);
                    S.ico("pill", -68, 0, 30);
                    S.circ(68, 0, 56, P.orange, P.ink, 6);
                    S.ico("bug", 68, 0, 30);
                  },
                ],
                [
                  "d",
                  "relation types",
                  "",
                  P.white,
                  () => {
                    S.pill("treats", 0, -42, { size: 42, fill: P.blue });
                    S.pill("causes", 0, 48, { size: 42, fill: P.mp });
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 235, h: 440, ts: 40 },
            );
          },
        },
        {
          name: "One table per relation",
          bg: "paper",
          t: [
            [1, "One table *is not enough*"],
            ["a", "One table *per relation*"],
          ],
          dot: [1410, 700, 0.75],
          chips: [["b", "RGCN", "relational GCN: one table of weights for each relation"]],
          say: [
            "How do we run a graph neural network on this? A plain GCN has one table of weights for all neighbors. But a drug that treats you, and a drug that harms you, should not send the same message.",
            "[a]So use a different table for each relation. Blue edges use the blue table, and pink edges use the pink one. [b]This is the relational GCN, called RGCN.",
          ],
          draw(S) {
            const { P } = S,
              a = S.q("a", 0.7, 0.4),
              N = { v: [620, 490, ""], a: [300, 300, ""], b: [270, 540, ""], c: [460, 730, ""], d: [960, 330, ""] };
            const C = { "a>v": P.blue, "b>v": P.blue, "c>v": P.mp, "d>v": P.mp };
            S.net(N, "a>v b>v c>v d>v", {
              r: 54,
              rr: { v: 80 },
              col: { v: P.yellow, a: P.sky, b: P.sky, c: P.sky, d: P.sky },
              hl: Object.fromEntries(Object.keys(C).map((k) => [k, 1])),
              hc: C,
              pk: [0, 1, 2].flatMap((r) => Object.keys(C).map((e) => [e, "a", 3 + r * 1.6, undefined, C[e]])),
              el: Object.fromEntries(
                Object.entries(C).map(([e, c], i) => [
                  e,
                  [c === P.blue ? "W1" : "W2", S.q("a", 0.4, 1 + (i > 1 ? 1.6 : 0) + i * 0.1), c, 32],
                ]),
              ),
            });
            S.pill("W", 620, 300, { size: 46, fill: P.ink, q: S.q(1, 0.5, 3) * (1 - a) });
            S.pill("RGCN", 1230, 330, { size: 60, q: S.q("b", 0.5, 0.8) });
          },
        },
        {
          name: "The rule",
          bg: "blue",
          t: "The rule, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "Here is the formula. It is the one from lesson six, with one more sum. [a]Go through every relation {*r*|r}. [b]For each one, go through the neighbors with that relation, [c]take their average, by dividing by how many there are, [d]and use the table of that relation. [e]Finally, add what the node knew itself, with its own table.",
          ],
          draw(S) {
            const { P } = S;
            S.read("r", {
              x: 800,
              y: 440,
              z: 104,
              a: 122,
              b: 1480,
              ly: 640,
              cols: { 1: P.mo, 3: P.my, 4: P.ml, 5: P.mb, 6: P.mp, 7: P.ml, 8: P.mo },
              st: [
                ["a", [4], "every relation", P.ml],
                ["b", [5], "its neighbors", P.blue],
                ["c", [6], "their average", P.mp],
                ["d", [7], "the table of this relation", P.ml],
                ["e", [8], "and myself", P.orange],
              ],
            });
          },
        },
        {
          name: "Too many tables",
          bg: "lilac",
          t: "Too many *numbers*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "block diagonal matrix", "a table with small blocks on the diagonal, and zeros elsewhere"],
            ["w2", "basis learning", "all relations share a few basic tables, and mix them"],
          ],
          say: [
            "There is one danger. Say a table is one hundred by one hundred. That is ten thousand numbers. With one hundred relations, it is one million, for a single layer! Rare relations will not have enough data to learn from.",
            "[a]Fix one: [w1]keep only small blocks on the diagonal, and zeros everywhere else. With ten blocks, each table needs only one thousand numbers.",
            "[b]Fix two: share. [w2]Learn ten basic tables, and mix them. Then each relation only learns ten numbers, how much of each basic table it takes.",
          ],
          draw(S) {
            const { P } = S,
              g = (x, y, n, s, f, q) => {
                if (q <= 0) return;
                S.fade(S.cl(q * 3), () => {
                  for (let i = 0; i < n; i++)
                    for (let j = 0; j < n; j++) {
                      S.rr(x - (n * s) / 2 + j * s + 1.5, y - (n * s) / 2 + i * s + 1.5, s - 3, s - 3, 4);
                      S.fill(f(i, j));
                    }
                  S.rr(x - (n * s) / 2 - 6, y - (n * s) / 2 - 6, n * s + 12, n * s + 12, 12);
                  S.fill(null, P.ink, 6);
                });
              };
            const b = S.q("a", 0.8, 0.6);
            g(
              310,
              430,
              12,
              24,
              (i, j) => (Math.floor(i / 3) === Math.floor(j / 3) ? P.lilac : S.mix(P.lilac, "#F6F2FF", b)),
              S.q(1, 0.5, 0.4),
            );
            S.flip(
              [
                [1, "10,000 each"],
                [["a", 4.5], "1,000 each"],
              ],
              (t) => S.pill(t, 310, 650, { size: 42, fill: P.ink, q: S.q(1, 0.5, 3) }),
            );
            S.pill("100 relations: 1,000,000", 345, 735, {
              size: 32,
              fill: P.mp,
              q: S.q(1, 0.5, 7.5) * (1 - S.q("a", 0.4)),
            });
            [P.yellow, P.pink, P.sky].forEach((c, k) => {
              g(
                740 + k * 180,
                370,
                5,
                24,
                (i, j) => S.mix(c, P.white, ((i * 3 + j * 5 + k) % 4) * 0.22),
                S.q("b", 0.4, 0.5 + k * 0.3),
              );
            });
            S.lab("…", 1240, 370, { size: 60, q: S.q("b", 0.4, 1.4) });
            [0.6, 0.1, 0.3].forEach((v, k) =>
              S.pill("× " + v, 740 + k * 180, 480, {
                size: 36,
                fill: [P.yellow, P.pink, P.sky][k],
                q: S.q("b", 0.4, 2.6 + k * 0.3),
              }),
            );
            S.lab("mix them, 10 numbers per relation", 920, 590, { size: 40, q: S.q("b", 0.5, 3.6) });
          },
        },
        {
          name: "A score for an edge",
          bg: "yellow",
          t: "A *score* for an edge",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["a", "edge score", "how likely the model finds an edge of a given kind"],
            ["d", "negative edge", "a wrong edge, made up for training"],
          ],
          say: [
            "Now let us guess a missing edge. First, we need a score. [a]Take the embedding of {*u*|u}, and the embedding of {*v*|v}. [b]Between them sits a table for the relation, {*W* sub *r*|W sub r}. So the same two nodes get a different score for treats than for causes.",
            "[c]For the training, we want a high score for the real edge. [d]And we want a low score for a wrong edge, from {*u*|u} to some other node, {*w*|w}. That is a negative edge. Check first that it is not in the graph, or we would punish a true fact.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("f", {
              x: 760,
              y: S.lerp(445, 335, u),
              z: S.lerp(165, 110, u),
              cols: { 1: P.mo, 2: P.mb, 3: P.ml, 4: P.mb },
              ly: S.lerp(690, 455, u),
              st: [
                ["a", [2, 4], "the two nodes", P.blue],
                ["b", [3], "the table of the relation", P.ml],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              S.eq("l", 785, 585, 65, {
                cols: { 1: P.mp, 2: P.mo, 3: P.mb },
                q: (k) => (k === 3 ? S.q("d", 0.5, 0.2) : S.q("c", 0.5, 0.4 + k * 0.1)),
              });
              S.pill("real edge: high", 470, 722, { size: 40, fill: P.orange, q: S.q("c", 0.5, 1.4) });
              S.pill("wrong edge: low", 1050, 722, { size: 40, fill: P.blue, q: S.q("d", 0.5, 1) });
            }
          },
        },
        {
          name: "Guess a missing edge",
          bg: "pink",
          t: "Guess a *missing edge*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["c", "rank", "the place of the true edge in the list of scores"],
            ["w1", "Hits@k", "how often the true edge is among the best k"],
            ["w2", "reciprocal rank", "one divided by the rank. 1 is best"],
          ],
          say: [
            "What can we do with it? We can label nodes, as before. And we can guess missing edges, of a given kind.",
            "[a]Take the true edge, and a few wrong ones. To make a wrong one, keep the start and the relation, and pick another end. [b]Give all of them a score. The true edge should win. [c]If it comes second, its rank is two. We often report how frequently the true edge is among the best ten. [w1]That is called hits at ten. [w2]Another score is one divided by the rank. Here, that is one half.",
          ],
          draw(S) {
            const { P } = S,
              Y = [290, 410, 530, 650];
            const A = S.sC(260, 470, 70, 6);
            Y.forEach((y, i) =>
              S.link(A, S.sC(720, y, 42, 6), {
                arrow: 1,
                w: 9,
                col: i === 1 ? P.blue : P.mg,
                dash: i === 1 ? null : [3, 18],
                q: S.q("a", 0.5, i === 1 ? 0.4 : 2 + i * 0.5),
                id: "e" + i,
              }),
            );
            S.circ(260, 470, 70 * S.back(S.q(1, 0.5, 0.4)), P.yellow, P.ink, 6);
            S.ico("pill", 260, 470, 38, { q: S.q(1, 0.5, 0.5) });
            Y.forEach((y, i) => {
              S.circ(720, y, 42 * S.back(S.q(1, 0.4, 0.6 + i * 0.1)), P.orange, P.ink, 6);
              S.ico("bug", 720, y, 22, { q: S.q(1, 0.4, 0.7 + i * 0.1) });
            });
            S.pill("true", 480, Y[1] + 14, { size: 32, fill: P.blue, q: S.q("a", 0.4, 0.9) });
            [0.31, 0.86, 0.92, 0.12].forEach((v, i) => {
              S.bar;
              const q = S.q("b", 0.7, 0.5 + i * 0.15);
              if (q > 0) {
                S.rr(820, y0(i), Math.max(30, 330 * v * S.out(q)), 52, 16);
                S.fill(i === 1 ? P.blue : "#DCD4EA", P.ink, 5);
                S.lab(v.toFixed(2), 820 + 330 * v + 60, y0(i) + 27, { size: 34, q });
              }
            });
            function y0(i) {
              return Y[i] - 26;
            }
            S.pill("rank 2", 1310, 410, { size: 44, fill: P.ink, q: S.q("c", 0.5, 1.4) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Real graphs have many kinds of nodes and edges",
            "RGCN uses one table of weights per relation",
            "Too many tables? Use small blocks, or share a few basic ones",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Real graphs have many kinds of nodes and edges. [b]RGCN uses one table of weights for each relation. [c]If that makes too many tables, use small blocks, or share a few basic ones.",
          ],
        },
      ],
    };
  })(),
);
