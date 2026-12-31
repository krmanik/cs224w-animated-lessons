LESSON(
  (() => {
    const G = { 1: [250, 330], 2: [250, 630], 3: [450, 480], 4: [720, 480], 5: [920, 330], 6: [920, 630] },
      E = "1-2 1-3 2-3 3-4 4-5 4-6 5-6",
      NN = () => Object.fromEntries(Object.entries(G).map(([k, p]) => [k, [...p, ""]]));
    return {
      id: "13.2",
      tex: {
        x: "\\t1{\\text{expected}}\\;\\t2{=}\\;\\frac{\\t3{k_i}\\cdot\\t4{k_j}}{\\t5{2m}}",
        q: "\\t1{Q}\\;\\t2{=}\\;\\t3{\\frac{1}{2m}}\\mathop{\\t4{\\sum}}\\limits_{\\t4{i,j\\ \\text{in the same group}}}\\Big(\\t5{A_{ij}}\\;\\t2{-}\\;\\t6{\\frac{k_ik_j}{2m}}\\Big)",
      },
      symbols: [
        { tex: "k_i", col: "#2456F5", say: "k sub i", mean: "the degree of node i: how many edges it has" },
        { tex: "m", col: "#7A45E6", say: "m", mean: "how many edges the whole graph has" },
        {
          tex: "A_{ij}",
          col: "#2456F5",
          say: "A of i and j",
          mean: "one if there is an edge between i and j, zero if not",
        },
        { tex: "Q", col: "#E0480E", say: "Q", mean: "the modularity: how good the groups are" },
      ],
      scenes: [
        {
          name: "What is a good group?",
          bg: "orange",
          open: { n: "13.2", t: "What makes a|*good group?*", sub: "A score called modularity", size: 112 },
          dot: [985, 720, 0.8],
          chips: [["w1", "modularity", "more edges inside the groups than chance would give"]],
          say: [
            "Anybody can draw circles around some nodes and call them groups. [a]But which grouping is a good one? We need a score. [w1]It is called modularity, and it asks one simple question: are there more edges inside the groups than you would expect by chance?",
          ],
          draw(S) {
            const { P } = S,
              s = S.io(S.cl((S.e("a", 1) % 6) / 1)) * (S.on("a", 1) ? 1 : 0),
              N = {
                a: [1100, 290, ""],
                b: [1120, 470, ""],
                c: [1250, 370, ""],
                d: [1370, 500, ""],
                e: [1470, 370, ""],
                f: [1450, 630, ""],
              };
            S.c.setLineDash([20, 16]);
            const q = S.q(1, 0.6, 1.4);
            if (q > 0) {
              const y = S.q("a", 0.9, 2);
              S.at(
                S.lerp(1230, 1155, y),
                S.lerp(520, 375, y),
                () => {
                  S.rr(-155, -150, 310, 300, 90);
                  S.fill(null, P.cream, 8);
                },
                { rot: S.lerp(0.5, 0, y), k: S.back(q) },
              );
            }
            S.c.setLineDash([]);
            S.net(N, "a-b a-c b-c c-d d-e d-f e-f", {
              r: 46,
              col: (k) =>
                "abc".includes(k)
                  ? S.mix(P.cream, P.yellow, S.q("a", 0.6, 2.4))
                  : S.mix(P.cream, P.blue, S.q("a", 0.6, 2.4)),
            });
          },
        },
        {
          name: "What would chance do?",
          bg: "yellow",
          t: "What would *chance* do?",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "null model", "a picture of what pure chance would do"],
            ["a", "configuration model", "join loose ends at random, so every node keeps its degree"],
            ["w2", "multigraph", "a graph where two nodes can have several edges"],
          ],
          say: [
            "[w1]Chance means: mix all the connections, but every node keeps its degree. [a]Imagine that each node holds as many loose ends as it has edges. Here there are seven edges, so there are fourteen ends. [b]Now join the ends at random. Two nodes may even be joined twice. [w2]That is a multigraph.",
            "A node with many ends gets many connections, also by chance. So we expect an edge between two popular nodes more often than between two quiet ones.",
          ],
          draw(S) {
            const { P } = S,
              a = S.q("a", 0.6, 0.6),
              b = S.q("b", 1, 0.6),
              K = { 1: 2, 2: 2, 3: 3, 4: 3, 5: 2, 6: 2 };
            const go = () =>
              S.net(NN(), E, {
                r: 50,
                col: P.sky,
                eq: () => S.q(1, 0.5, 0.6) * (1 - S.q("a", 0.4)),
                txt: Object.fromEntries(
                  Object.keys(G).map((k) => [
                    k,
                    [
                      [1, ""],
                      [["a", 1], String(K[k])],
                    ],
                  ]),
                ),
              });
            if (a <= 0) go();
            if (a > 0) {
              const ends = [];
              for (const k in G)
                for (let i = 0; i < K[k]; i++) {
                  const t = (i / K[k]) * S.PI * 2 + { 1: 1.2, 2: -1.2, 3: 0, 4: 0.5, 5: 2.2, 6: -2.2 }[k];
                  ends.push([G[k][0] + Math.cos(t) * 50, G[k][1] + Math.sin(t) * 50, Math.cos(t), Math.sin(t)]);
                }
              const M = [
                [0, 11],
                [1, 5],
                [2, 9],
                [3, 13],
                [4, 7],
                [6, 10],
                [8, 12],
              ];
              ends.forEach((e, i) =>
                S.fade(1 - b, () =>
                  S.poly(
                    [
                      [e[0], e[1]],
                      [e[0] + e[2] * 44, e[1] + e[3] * 44],
                    ],
                    { w: 9, col: P.orange, q: a },
                  ),
                ),
              );
              M.forEach(([i, j], k) =>
                S.poly(
                  [
                    [ends[i][0], ends[i][1]],
                    [ends[j][0], ends[j][1]],
                  ],
                  { w: 7, col: P.orange, q: S.q("b", 0.5, 0.4 + k * 0.2) },
                ),
              );
              go();
            }
            S.pill("7 edges, 14 ends", 1220, 330, { size: 42, fill: P.ink, q: S.q("a", 0.5, 4) });
          },
        },
        {
          name: "The expected number",
          bg: "blue",
          t: "How many edges *do we expect?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "expected number of edges", "how many edges chance would put between two nodes, on average"]],
          say: [
            "[w1]Here is the number we expect between two nodes. [a]Node {*i*|i} has {*k i*|k i} ends. [b]Each one lands on node {*j*|j} with a chance of {*k j*|k j}, [c]out of all the ends, two times {*m*|m}.",
            "[d]In our graph, the two middle nodes have degree three. Three times three, divided by fourteen, is zero point six four. Two corner nodes: two times two over fourteen, zero point two nine.",
            "[e]Is that fair? Yes. Add up the expected numbers over all the pairs, and you get exactly as many edges as in the real graph. Here, that is seven.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("x", {
              x: 740,
              y: S.lerp(430, 360, u),
              z: S.lerp(140, 105, u),
              ly: S.lerp(670, 500, u),
              cols: { 1: P.mo, 3: P.mb, 4: P.mp, 5: P.ml },
              st: [
                ["a", [3], "the ends of node i", P.blue],
                ["b", [4], "the ends of node j", P.mp],
                ["c", [5], "all the ends", P.ml],
                ["d", null],
              ],
            });
            S.lab("3 × 3 ÷ 14  =", 560, 600, { size: 52, q: S.q("d", 0.4, 2) });
            S.pill("0.64", 850, 600, { size: 52, q: S.q("d", 0.5, 5) });
            S.lab("2 × 2 ÷ 14  =", 560, 710, { size: 52, q: S.q("d", 0.4, 7) });
            S.pill("0.29", 850, 710, { size: 52, fill: P.yellow, q: S.q("d", 0.5, 10) });
            S.pill("all pairs together: 7", 1150, 590, { size: 38, fill: P.ink, q: S.q("e", 0.5, 4) });
          },
        },
        {
          name: "The modularity",
          bg: "blue",
          t: "The *modularity*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["e", "modularity Q", "edges inside the groups, minus what chance would give"]],
          say: [
            "Now the score. [a]Go through all pairs of nodes in the same group. [b]Is there really an edge? One or zero. [c]Subtract what we expected by chance. [d]Finally, divide by the number of all ends, so that big and small graphs can be compared.",
            "[e]So Q is the share of edges inside the groups, minus the share that chance would give.",
          ],
          draw(S) {
            const { P } = S;
            S.read("q", {
              x: 780,
              y: 420,
              z: 120,
              a: 125,
              b: 1450,
              ly: 670,
              cols: { 1: P.mo, 3: P.ml, 4: P.ml, 5: P.mb, 6: P.mp },
              st: [
                ["a", [4], "pairs in the same group", P.ml],
                ["b", [5], "is there an edge?", P.blue],
                ["c", [6], "what chance would give", P.mp],
                ["d", [3], "to compare big and small", P.ml],
                ["e", [1], "real minus chance", P.orange],
              ],
            });
          },
        },
        {
          name: "Try it",
          bg: "pink",
          t: "Try it on *our graph*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Try three groupings on our graph. [a]The two triangles: Q is zero point three six. Good groups. [b]Everybody in one single group: exactly zero. That is no better than chance. [c]And a silly mix, one here and one there: minus zero point two two. Worse than chance.",
            "[d]Q lies between minus one and one. Values from about zero point three to zero point seven mean that the graph really has groups.",
          ],
          draw(S) {
            const { P } = S,
              sets = [
                { 1: 0, 2: 0, 3: 0, 4: 1, 5: 1, 6: 1 },
                { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 },
                { 1: 0, 2: 1, 3: 0, 4: 1, 5: 0, 6: 1 },
              ],
              C = [P.orange, P.blue],
              st = S.on("c") ? 2 : S.on("b") ? 1 : 0,
              f = S.q("abc"[st], 0.5, 0.3);
            S.net(NN(), E, { r: 58, col: (k) => S.mix(st ? C[sets[st - 1][k]] : "#EFEAF6", C[sets[st][k]], f) });
            S.flip(
              [
                ["a", "Q = 0.36"],
                [["b", 1.6], "Q = 0"],
                [["c", 2.6], "Q = −0.22"],
              ],
              (t) => S.pill(t, 1230, 340, { size: 58, fill: P.ink, q: S.q("a", 0.5, 1.6) }),
            );
            S.pill("0.3 to 0.7: real groups", 600, 755, { size: 40, q: S.q("d", 0.5, 3) });
          },
        },
        {
          name: "Now turn it around",
          bg: "lilac",
          t: "So *look for* the best Q",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Now we can turn the question around. [a]Finding good groups means: find the grouping with the highest Q. [b]The score even tells us how many groups there are. We do not have to say it in advance.",
            "[c]But trying every grouping would take forever. In the next lesson, a fast method finds very good ones.",
          ],
          draw(S) {
            const { P } = S,
              pl = S.plane(190, 280, 900, 430, { q: S.q(1, 0.5, 0.4) }),
              v = [0, 0.22, 0.36, 0.28, 0.17, 0.05, -0.02],
              m = S.q("a", 0.8, 1.4);
            S.poly(
              v.map((z, i) => pl(0.06 + i * 0.145, 0.12 + z * 2)),
              { col: P.orange, w: 12, q: S.q("a", 1, 0.4) },
            );
            v.forEach((z, i) =>
              S.circ(
                ...pl(0.06 + i * 0.145, 0.12 + z * 2),
                16 * S.back(S.q("a", 0.3, 0.4 + i * 0.12)),
                i === 2 ? P.blue : P.yellow,
                P.ink,
                5,
              ),
            );
            const p = pl(0.35, 0.12 + 0.72);
            S.pill("best", p[0], p[1] - 60, { size: 42, fill: P.blue, q: S.q("a", 0.5, 2.2) });
            S.lab("grouping", 640, 765, { size: 38, col: P.mg, q: S.q(1, 0.5, 0.8) });
            S.lab("Q", 140, 300, { size: 48, q: S.q(1, 0.5, 0.8) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Good groups have more edges inside than chance would give",
            "Chance means: mix the edges, but keep every degree",
            "The modularity Q measures it. Higher is better",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Good groups have more edges inside than chance would give. [b]Chance means: mix the edges, but keep every degree. [c]The modularity, Q, measures it, and higher is better.",
          ],
        },
      ],
    };
  })(),
);
