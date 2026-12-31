LESSON(
  (() => {
    const N = { A: [210, 360], B: [400, 560], C: [600, 350], D: [800, 560], E: [1010, 370], F: [1040, 690] },
      E = "A-B A-C B-C C-D D-E D-F E-F",
      WALK = ["A", "B", "C", "D", "E", "D", "C"];
    return {
      id: "3.2",
      tex: {
        o: "\\t1{L}\\;\\t2{=}\\;\\mathop{\\t3{\\sum}}\\limits_{\\t3{u}}\\;\\mathop{\\t4{\\sum}}\\limits_{\\t4{v\\in N(u)}}\\;\\t5{-\\log}\\,\\t6{P(v\\,|\\,z_u)}",
        p: "\\t1{P(v\\,|\\,z_u)}\\;\\t2{=}\\;\\t6{\\frac{\\t3{e^{z_u^{\\top}z_v}}}{\\t4{\\sum_{n}\\,e^{z_u^{\\top}z_n}}}}",
        n: "\\t1{\\log}\\,\\t2{\\sigma}\\,\\t3{(z_u^{\\top}z_v)}\\;\\t4{+}\\;\\mathop{\\t5{\\sum}}\\limits_{\\t5{i=1}}^{\\t5{k}}\\,\\t6{\\log}\\,\\t7{\\sigma}\\,\\t8{(-z_u^{\\top}z_{n_i})}",
      },
      symbols: [
        {
          tex: "N(u)",
          col: "#D42A68",
          say: "N of u",
          mean: "in this lesson: all nodes met on random walks from u. Repeats count",
        },
        { tex: "P(v|z_u)", col: "#2456F5", say: "P of v, given z u", mean: "the chance of meeting v on a walk from u" },
        {
          tex: "\\log",
          col: "#2A2140",
          say: "log",
          mean: "the logarithm. Here, minus log of a small chance is a big penalty",
        },
        {
          tex: "e^{x}",
          col: "#E0480E",
          say: "e to the x",
          mean: "about 2.72 multiplied by itself x times. It is always positive, and grows fast",
        },
        {
          tex: "\\sigma",
          col: "#7A45E6",
          say: "sigma",
          mean: "the sigmoid: squeezes any number into the range from 0 to 1",
        },
        { tex: "p,\\,q", col: "#AD6500", say: "p and q", mean: "the two steering wheels of node2vec" },
        { tex: "n_i", col: "#2456F5", say: "n sub i", mean: "one of the random strangers, the negatives" },
        { tex: "k", col: "#2456F5", say: "k", mean: "how many strangers we compare with, usually five to twenty" },
      ],
      scenes: [
        {
          name: "What is similar?",
          bg: "blue",
          open: {
            n: "3.2",
            t: "Random|*walks*",
            sub: "Two nodes are similar if you often meet them on the same walk",
            size: 130,
          },
          dot: [1290, 560, 1.3, { L: [-1.45, -0.6] }],
          say: [
            "Last time, one question was left open. When are two nodes similar? [a]Here is a lovely answer. Go for a random walk. If you often meet both of them on the same short walk, call them similar.",
          ],
        },
        {
          name: "Take a walk",
          bg: "paper",
          t: [[1, "Take a *walk*"]],
          dot: [1400, 690, 0.9],
          chips: [["w1", "random walk", "a trip through the graph that picks a random neighbor at each step"]],
          say: [
            "[w1]A random walk is easy. Start at a node. [a]Pick one of its neighbors at random, and go there. Then do it again, and again.",
            "[b]This walk starts at A, and visits B, C, D, E, then D and C again. [c]Nodes that are near, and well connected, keep showing up. Nodes that are far away almost never do.",
            "[d]This has two big advantages. A walk sees close nodes, and also nodes a few steps away. And training is cheap, because we only look at pairs that really met.",
          ],
          draw(S) {
            const { P } = S,
              u = Math.max(0, S.e("a", 0.6)) / 1.15,
              i = Math.min(5, Math.floor(u)),
              f = Math.min(1, u - i),
              vis = (k) => {
                const j = WALK.indexOf(k);
                return j >= 0 ? S.cl((u - j) * 3 + (j === 0 ? 1 : 0)) : 0;
              };
            const hl = {};
            for (let j = 0; j <= i; j++)
              if (u > 0) {
                const e = WALK[j] + "-" + WALK[j + 1];
                hl[e] = j < i ? 1 : S.cl(f * 2);
              }
            const L = S.net(N, E, { r: 62, col: (k) => S.mix(P.sky, P.yellow, vis(k) * S.q("a", 0.4)), hl });
            if (u > 0) {
              const p = L[WALK[i] + "-" + WALK[i + 1]],
                a = N[WALK[i]],
                b = N[WALK[i + 1]],
                m = S.io(f);
              S.circ(S.lerp(a[0], b[0], m), S.lerp(a[1], b[1], m) - 64, 22, P.orange, P.ink, 6);
            }
            WALK.forEach((k, j) =>
              S.cell(k, 1210 + (j % 4) * 92, 300 + (j >> 2) * 92, 84, 80, {
                q: S.q("b", 0.4, 0.5 + j * 0.45),
                size: 40,
                hot: 0.5,
              }),
            );
          },
        },
        {
          name: "The recipe",
          bg: "yellow",
          t: "The recipe has *three steps*",
          dot: [800, 790, 0.5],
          chips: [["w1", "walk neighborhood N(u)", "all nodes met on the walks from u, with repeats"]],
          say: [
            "The full recipe has three steps. [a]First, from every node, run several short walks.",
            "[b]Second, for each node {*u*|u}, write down all the nodes you met. [w1]Call that list {*N(u)*|N of u}. If you met someone twice, write it twice.",
            "[c]Third, train the embeddings, so that from the numbers of {*u*|u}, you can guess who is on its list.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "1. walk",
                  "many short walks",
                  P.white,
                  () => {
                    const p = [
                        [-130, 70],
                        [-50, -60],
                        [40, 50],
                        [130, -50],
                      ],
                      s = p.map((v) => S.sC(...v, 34, 5));
                    for (let i = 0; i < 3; i++)
                      S.link(s[i], s[i + 1], { w: 8, col: P.orange, arrow: 1, q: S.q("a", 0.4, 0.5 + i * 0.35) });
                    p.forEach((v, i) => S.circ(...v, 34, i ? P.sky : P.yellow, P.ink, 5));
                  },
                ],
                [
                  "b",
                  "2. list",
                  "who did you meet?",
                  P.white,
                  () => {
                    ["B", "C", "B", "D"].forEach((k, i) =>
                      S.cell(k, -120 + i * 80, 0, 72, 80, {
                        q: S.q("b", 0.4, 0.5 + i * 0.3),
                        size: 38,
                        hot: k === "B" ? 0.6 : 0,
                      }),
                    );
                  },
                ],
                [
                  "c",
                  "3. train",
                  "guess the list",
                  P.white,
                  () => {
                    const a = S.sBox(-100, 0, 70, 190, 6);
                    S.vec([0.9, 0.2, 0.6, 0.4], -100, 0, { w: 70, h: 48 });
                    S.arrow(a, { x: 100, y: 0, w: 150, h: 100, rad: 20 }, 1, { w: 7 });
                    S.pill("B, C, D", 100, 0, { size: 38, fill: P.ink });
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "From scores to chances",
          bg: "lilac",
          t: "From scores to *chances*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "softmax", "turns scores into chances that add up to one"]],
          say: [
            "How do we turn dot products into chances? Say node {*u*|u} has these dot products with three nodes: two, one, and zero.",
            "[a]Step one. Put each score on top of the number e. That makes every score positive, and makes big ones stand out. We get seven point four, two point seven, and one.",
            "[b]Step two. Divide each one by their sum, eleven point one. [c]Now we have sixty seven percent, twenty four percent, and nine percent. They add up to one hundred. [w1]This is called the softmax.",
          ],
          draw(S) {
            const { P } = S;
            const R = [
              ["B", "2", "7.4", "67%", P.orange, 0.67],
              ["C", "1", "2.7", "24%", P.yellow, 0.24],
              ["D", "0", "1", "9%", P.sky, 0.09],
            ];
            ["score", "e to the score", "chance"].forEach((t, j) =>
              S.lab(t, [420, 680, 1040][j], 275, { size: 38, col: P.mg, q: S.q([1, "a", "c"][j], 0.4, 0.4) }),
            );
            R.forEach(([k, s, e, p, c, w], i) => {
              const y = 365 + i * 115;
              S.circ(230, y, 44 * S.back(S.q(1, 0.4, 0.5 + i * 0.12)), c, P.ink, 6);
              S.txt(k, 230, y, { size: 42, f: S.F.h, a: S.q(1, 0.4, 0.6 + i * 0.12) });
              S.cell(s, 420, y, 120, 92, { q: S.q(1, 0.4, 2.4 + i * 0.35), size: 50 });
              S.cell(e, 680, y, 140, 92, { q: S.q("a", 0.4, 2.8 + i * 0.4), size: 50 });
              const g = S.q("c", 0.8, 0.2 + i * 0.3);
              if (g > 0) {
                S.rr(880, y - 40, Math.max(20, 480 * w * g), 80, 14);
                S.fill(c, P.ink, 5);
                S.lab(p, 900 + 480 * w * g + 60, y, { size: 50, q: g });
              }
            });
            S.pill("÷ 11.1", 680, 725, { size: 48, fill: P.ink, q: S.q("b", 0.5, 0.6) });
          },
        },
        {
          name: "Softmax in symbols",
          bg: "blue",
          t: "The same, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          say: [
            "Here is the same thing in symbols. [a]On the left, the chance of meeting {*v*|v}, when we start from {*u*|u}. [b]On top, e to the dot product of the two. [c]Below, the same thing summed over every node {*n*|n} in the graph.",
            "[d]But look at that sum. With a million nodes, we need a million dot products for one single chance. That is far too slow.",
          ],
          draw(S) {
            const { P } = S;
            S.read("p", {
              x: 730,
              y: 450,
              z: 140,
              cols: { 1: P.mb, 3: P.mo, 4: P.mp },
              st: [
                ["a", [1], "the chance to meet v", P.blue],
                ["b", [3], "the score of v", P.orange],
                ["c", [4], "the scores of all nodes", P.mp],
                ["d", [4], "too slow!", P.ink],
              ],
            });
          },
        },
        {
          name: "The training goal",
          bg: "pink",
          t: "What training *minimizes*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["d", "loss", "the penalty that training makes as small as possible"],
            ["w1", "−log likelihood", "minus the log of a chance: small when a true thing gets a high chance"],
          ],
          say: [
            "And this is what we minimize. [a]For every node {*u*|u}, [b]and every node {*v*|v} on its list, [c]take the chance of meeting {*v*|v}. [d]Minus log turns it into a penalty. A sure thing costs nothing. An unlikely one costs a lot. [w1]So the training pushes the chances of real walk partners up.",
          ],
          draw(S) {
            const { P } = S;
            S.read("o", {
              x: 745,
              y: 450,
              z: 140,
              cols: { 3: P.mo, 4: P.mp, 6: P.mb },
              st: [
                ["a", [3], "every node u", P.orange],
                ["b", [4], "everyone on its list", P.mp],
                ["c", [6], "the chance to meet v", P.blue],
                ["d", [5], "penalty for a small chance", P.ink],
              ],
            });
          },
        },
        {
          name: "The shortcut",
          bg: "yellow",
          t: "The shortcut: *a few strangers*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "negative sampling", "compare with a few random nodes, not with all of them"],
            ["w2", "DeepWalk", "embeddings trained on plain random walks"],
          ],
          say: [
            "[w1]Now the shortcut, called negative sampling. Do not compare with everyone. [a]Take the real partner, [b]and just a few random nodes. We call those the negatives.",
            "[c]Pull the partner closer. Push the strangers away. Five to twenty strangers are enough. Nodes with many links are picked more often.",
            "[w2]DeepWalk was the first method to train embeddings on random walks like this.",
          ],
          draw(S) {
            const { P } = S,
              m = S.io(S.e("c", 0.3) / 2.2),
              bx = [
                [930, 330],
                [1080, 520],
                [900, 690],
                [330, 690],
                [250, 380],
              ],
              u = [600, 500],
              pt = [S.lerp(860, 740, m), S.lerp(430, 470, m)];
            const all = Array.from({ length: 22 }, (_, i) => [
              210 + S.cl(0.5 + S.nz(i, 5) * 0.5) * 940,
              280 + S.cl(0.5 + S.nz(i, 9) * 0.5) * 480,
            ]).filter((p) => Math.hypot(p[0] - 600, p[1] - 500) > 170);
            all.forEach((p, i) =>
              S.fade(0.35, () => S.circ(...p, 18 * S.back(S.q(1, 0.4, 0.3 + i * 0.03)), P.sky, P.ink, 4)),
            );
            S.link(S.sC(...u, 60), S.sC(...pt, 50), { col: P.orange, w: 12, q: S.q("a", 0.6, 0.3) });
            bx.forEach((b, i) => {
              const d = S.lerp(1, 1.13, m),
                x = u[0] + (b[0] - u[0]) * d,
                y = S.cl(u[1] + (b[1] - u[1]) * d, 270, 750);
              S.link(S.sC(...u, 60), S.sC(x, y, 40), {
                col: P.mb,
                w: 7,
                dash: [3, 18],
                q: S.q("b", 0.5, 0.4 + i * 0.12),
              });
              S.circ(x, y, 40 * S.back(S.q("b", 0.4, 0.3 + i * 0.12)), P.sky, P.ink, 6);
              S.txt("−", x, y, { size: 50, f: S.F.h, a: S.q("b", 0.4, 0.4 + i * 0.12) });
            });
            S.circ(...u, 60 * S.back(S.q(1, 0.5, 0.5)), P.orange, P.ink, 6);
            S.txt("u", ...u, { size: 54, f: S.F.h, col: P.white, a: S.q(1, 0.4, 0.6) });
            S.circ(...pt, 50 * S.back(S.q("a", 0.5, 0.3)), P.yellow, P.ink, 6);
            S.txt("v", ...pt, { size: 46, f: S.F.h, a: S.q("a", 0.4, 0.4) });
            S.pill("pull", 1280, 330, { size: 46, fill: P.orange, q: S.q("c", 0.5, 0.2) });
            S.pill("push", 1280, 430, { size: 46, fill: P.blue, q: S.q("c", 0.5, 1.4) });
          },
        },
        {
          name: "The shortcut in symbols",
          bg: "lilac",
          t: "The shortcut *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["b", "sigmoid σ", "squeezes any number into the range from zero to one"]],
          say: [
            "In symbols, one real pair looks like this. [a]The first part is about {*u*|u} and its real partner, {*v*|v}. It gets better when their dot product is large.",
            "[b]Sigma is a new symbol. It is the sigmoid. It squeezes any number into the range from zero to one, so that we can read it as a chance.",
            "[c]The second part adds up over the {*k*|k} strangers. [d]Notice the minus sign. For strangers, we want a small dot product. Training pushes the whole line up, step by step.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.7),
              c = S.q("c", 0.7),
              k = b * (1 - c);
            S.read("n", {
              x: 780,
              y: S.lerp(450, 350, k),
              z: S.lerp(118, 84, k),
              b: 1480,
              cols: { 1: P.ink, 2: P.ml, 3: P.mo, 5: P.mb, 6: P.ink, 7: P.ml, 8: P.mb },
              ly: S.lerp(690, 480, k),
              st: [
                ["a", [1, 2, 3], "real partner: large", P.orange],
                ["b", [2, 7], null],
                ["c", [5, 6, 7, 8], "k strangers", P.blue],
                ["d", [8], "strangers: small", P.blue],
              ],
            });
            if (k > 0.01)
              S.fade(k, () => {
                const pl = S.plane(480, 520, 460, 220, { q: S.q("b", 0.7, 0.5) });
                S.graphOf((u) => 0.92 / (1 + Math.exp(-(u - 0.5) * 11)), pl, { q: S.q("b", 1.6, 0.9), col: P.ml });
                S.lab("1", 452, 540, { size: 34, q: S.q("b", 0.5, 1.2) });
                S.lab("0", 452, 740, { size: 34, q: S.q("b", 0.5, 1.2) });
                S.lab("sigmoid", 1060, 600, { size: 44, col: P.ml, q: S.q("b", 0.5, 1.6) });
              });
          },
        },
        {
          name: "Steer the walk",
          bg: "paper",
          t: [[1, "node2vec: *steer* the walk"]],
          card: [880, 225, 620, 560, "d"],
          dot: [780, 755, 0.5],
          chips: [
            ["w1", "node2vec", "embeddings trained on walks that you can steer with p and q"],
            ["b", "return parameter p", "controls how often the walk steps back"],
            ["w2", "in-out parameter q", "controls how often the walk moves outward"],
          ],
          say: [
            "DeepWalk wanders blindly. [w1]Another method, node2vec, steers. It remembers where it just came from.",
            "[a]Say we came from S, and now stand at W. [b]Going back to S gets the weight one over {*p*|p}. [c]Staying near S, by going to T, gets the weight one. [w2]Moving further away, to X or Y, gets one over {*q*|q}.",
            "[d]Take {*p*|p} equal to four, and {*q*|q} equal to two. The weights are one quarter, one, one half, and one half. They add up to two and a quarter. [e]Divide, and you get the chances: eleven percent back, forty four percent to T, and twenty two percent each for X and Y.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.5),
              c = S.q("c", 0.5),
              far = S.q("c", 0.5, 3);
            S.net(
              { S: [220, 440], W: [450, 520], T: [340, 290], X: [690, 330], Y: [700, 620] },
              "S-W S-T W-T W-X W-Y",
              {
                r: 58,
                col: (k) => (k === "W" ? P.orange : k === "S" ? P.yellow : P.sky),
                pk: [["S-W", "a", 0.5]],
                hl: { "S-W": b, "W-T": c, "W-X": far, "W-Y": far },
                hc: { "S-W": P.ml, "W-T": P.orange, "W-X": P.blue, "W-Y": P.blue },
                el: {
                  "S-W": ["1/p", b, P.ml, 36],
                  "W-T": ["1", c, P.orange, 36],
                  "W-X": ["1/q", far, P.blue, 36],
                  "W-Y": ["1/q", far, P.blue, 36],
                },
              },
            );
            [
              ["S", "0.25", "11%", P.yellow],
              ["T", "1", "44%", P.sky],
              ["X", "0.5", "22%", P.sky],
              ["Y", "0.5", "22%", P.sky],
            ].forEach(([k, w, p, f], i) => {
              const y = 310 + i * 108;
              S.circ(980, y, 42 * S.back(S.q("d", 0.4, 1 + i * 0.3)), f, P.ink, 6);
              S.txt(k, 980, y, { size: 40, f: S.F.h, a: S.q("d", 0.4, 1.1 + i * 0.3) });
              S.lab(w, 1150, y, { size: 54, q: S.q("d", 0.4, 3.4 + i * 0.9) });
              S.pill(p, 1360, y, { size: 46, fill: P.orange, q: S.q("e", 0.4, 1.2 + i * 1.1) });
            });
            S.lab("sum 2.25", 1150, 735, { size: 40, col: P.mg, q: S.q("d", 0.4, 8) });
          },
        },
        {
          name: "Local or global",
          bg: "blue",
          t: "Stay *near*, or go *far*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "breadth-first search (BFS)", "look at everything close by, before going further"],
            ["w2", "depth-first search (DFS)", "go far away first, step after step"],
          ],
          say: [
            "With these two wheels, you choose what the walk sees. [a]A small {*p*|p} keeps jumping back, so the walk stays close to home. You learn the local neighborhood. [w1]This is like breadth first search.",
            "[b]A small {*q*|q} pushes the walk outward. You learn the larger layout. [w2]This is like depth first search.",
            "[c]Neither is best for everything. In tests, node2vec was better at labeling nodes, and other methods were better at guessing links. So pick the walk that fits your task.",
          ],
          draw(S) {
            const { P } = S;
            const G = [
                [0, 0],
                [-70, -60],
                [70, -60],
                [-80, 55],
                [60, 70],
                [160, -20],
                [-170, -20],
                [170, 90],
                [-170, 100],
                [0, -120],
              ],
              GE = [
                [0, 1],
                [0, 2],
                [0, 3],
                [0, 4],
                [2, 5],
                [1, 6],
                [4, 7],
                [3, 8],
                [1, 9],
              ],
              g = (w, cue) => {
                const s = G.map((p, i) => S.sC(...p, 24, 5)),
                  L = GE.map(([a, b]) =>
                    S.link(s[a], s[b], {
                      w: w.some((x) => x[0] === a && x[1] === b) ? 12 : 5,
                      col: w.some((x) => x[0] === a && x[1] === b) ? P.orange : P.ink,
                    }),
                  );
                G.forEach((p, i) => S.circ(...p, 24, i ? P.sky : P.yellow, P.ink, 5));
                const u = (Math.max(0, S.e(cue, 0.6)) / 0.9) % w.length,
                  e = w[Math.floor(u)],
                  f = S.io(u % 1);
                S.circ(S.lerp(G[e[0]][0], G[e[1]][0], f), S.lerp(G[e[0]][1], G[e[1]][1], f), 15, P.orange, P.ink, 5);
              };
            S.side(
              [
                [
                  "a",
                  "small p",
                  "stay close to home",
                  P.white,
                  () =>
                    g(
                      [
                        [0, 1],
                        [1, 0],
                        [0, 2],
                        [2, 0],
                        [0, 3],
                        [3, 0],
                        [0, 4],
                        [4, 0],
                      ],
                      "a",
                    ),
                ],
                [
                  "b",
                  "small q",
                  "explore far away",
                  P.white,
                  () =>
                    g(
                      [
                        [0, 4],
                        [4, 7],
                        [7, 4],
                        [4, 0],
                        [0, 1],
                        [1, 6],
                        [6, 1],
                        [1, 0],
                      ],
                      "b",
                    ),
                ],
              ],
              { x0: 110, x1: 1490, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Similar means: often met on the same short random walk",
            "Train by pulling real partners together and pushing a few strangers away",
            "DeepWalk walks blindly. node2vec steers with p and q",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Two nodes are similar if you often meet them on the same short random walk. [b]We train by pulling real partners together, and pushing a few random strangers away. [c]DeepWalk walks blindly, and node2vec steers, with p and q.",
          ],
        },
      ],
    };
  })(),
);
