LESSON(
  (() => {
    return {
      id: "14.2",
      tex: { b: "\\t1{P(k)}\\;\\t2{=}\\;\\t3{\\binom{n-1}{k}}\\;\\t4{p^{k}}\\;\\t5{(1-p)^{\\,n-1-k}}" },
      symbols: [
        { tex: "n", col: "#2456F5", say: "n", mean: "the number of nodes" },
        { tex: "p", col: "#E0480E", say: "p", mean: "the chance of an edge between any two nodes" },
        { tex: "P(k)", col: "#E0480E", say: "P of k", mean: "the share of nodes with k edges" },
        {
          tex: "\\binom{n-1}{k}",
          col: "#7A45E6",
          say: "n minus one, choose k",
          mean: "in how many ways you can pick k out of the n minus one others",
        },
      ],
      scenes: [
        {
          name: "The coin flip graph",
          bg: "lilac",
          open: { n: "14.2", t: "Graphs made|*by coin flips*", sub: "The Erdős–Rényi random graph", size: 112 },
          dot: [985, 720, 0.8],
          chips: [["w1", "Erdős–Rényi graph", "a random graph: one coin flip for every pair of nodes"]],
          say: [
            "What is the simplest recipe for a graph? Take some nodes. [a]Then, for every pair, flip a coin. Heads: draw an edge. Tails: no edge. That is all. [w1]This model is named after two mathematicians, Erdős and Rényi.",
          ],
          draw(S) {
            const { P } = S,
              n = 7,
              N = [],
              E = [];
            for (let i = 0; i < n; i++)
              N.push([
                1285 + Math.cos((i / n) * S.PI * 2 - 1.57) * 185,
                420 + Math.sin((i / n) * S.PI * 2 - 1.57) * 185,
              ]);
            for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) E.push([j, i]);
            const on = [1, 4, 5, 9, 11, 14, 16, 19],
              t = S.e("a", 0.4) / 0.32;
            E.forEach(([a, b], i) => {
              const u = S.cl(t - i);
              if (S.on("a", 0.4) && u > 0 && u < 1)
                S.link(S.sC(...N[a], 44, 6), S.sC(...N[b], 44, 6), { w: 6, dash: [3, 16], col: P.cream, id: "t" });
              if (on.includes(i))
                S.link(S.sC(...N[a], 44, 6), S.sC(...N[b], 44, 6), {
                  w: 8,
                  q: S.on("a") ? S.cl((t - i - 0.6) * 2.5) : 0,
                  id: "e" + i,
                });
            });
            N.forEach((p, i) => S.circ(...p, 44 * S.back(S.q(1, 0.4, 0.4 + i * 0.08)), P.yellow, P.ink, 6));
          },
        },
        {
          name: "Same recipe, different graphs",
          bg: "yellow",
          t: "Same recipe, *different graphs*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "G(n, p)", "n nodes, and every edge appears with chance p"],
            ["w2", "G(n, m)", "n nodes and exactly m edges, placed at random"],
          ],
          say: [
            "[w1]The recipe has two numbers. {*n*|n} is the number of nodes, and {*p*|p} is the chance of an edge. [a]Run it three times with ten nodes and a chance of one in six, and you get three different graphs. But on average, they behave alike. [w2]There is also a sister recipe. It fixes the number of edges instead, and places them at random.",
          ],
          draw(S) {
            const { P } = S;
            const R = (s) => () => {
              let x = s;
              return ((x = (x * 16807) % 2147483647), (x - 1) / 2147483646);
            };
            const g = (seed) => () => {
              let x = seed;
              const r = () => ((x = (x * 16807) % 2147483647), (x - 1) / 2147483646),
                N = [...Array(10).keys()].map((i) => [
                  Math.cos((i / 10) * S.PI * 2) * 120,
                  Math.sin((i / 10) * S.PI * 2) * 105,
                ]);
              for (let i = 0; i < 10; i++)
                for (let j = 0; j < i; j++)
                  if (r() < 1 / 6) S.link(S.sC(...N[i], 20, 5), S.sC(...N[j], 20, 5), { w: 6 });
              N.forEach((p) => S.circ(...p, 20, P.orange, P.ink, 5));
            };
            S.side(
              [
                [["a", 0.2], "try 1", "10 nodes, p = 1/6", P.white, g(1234)],
                [["a", 0.9], "try 2", "10 nodes, p = 1/6", P.white, g(777)],
                [["a", 1.6], "try 3", "10 nodes, p = 1/6", P.white, g(4021)],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "The degrees",
          bg: "blue",
          t: "How many links *does a node get?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "binomial distribution", "how many heads you get from many coin flips"]],
          say: [
            "How many links does a node get? [a]There are {*n*|n} minus one others, and we choose which {*k*|k} of them it is linked to. [b]Those {*k*|k} coins came up heads. [c]All the other coins came up tails.",
            "[d]With ten nodes and one in six, nineteen percent of the nodes have no link at all, and thirty five percent have one. Then it falls quickly. The average is nine times one sixth: one and a half. [w1]This shape is called the binomial distribution.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("b", {
              x: 750,
              y: S.lerp(440, 322, u),
              z: S.lerp(135, 80, u),
              ly: S.lerp(660, 410, u),
              cols: { 1: P.mo, 3: P.ml, 4: P.mb, 5: P.mp },
              st: [
                ["a", [3], "which k of the others?", P.ml],
                ["b", [4], "k heads", P.blue],
                ["c", [5], "the rest are tails", P.mp],
                ["d", null],
              ],
            });
            if (S.on("d")) {
              const V = [0.194, 0.349, 0.279, 0.13, 0.039, 0.008];
              S.poly(
                [
                  [210, 720],
                  [1010, 720],
                ],
                { w: 6, q: S.q("d", 0.4, 0.4) },
              );
              S.show(["d", 0.5], null, () =>
                V.forEach((v, i) =>
                  S.bar(280 + i * 130, 720, 86, 280, (v / 0.38) * S.q("d", 0.7, 0.8 + i * 0.4), {
                    fill: i === 1 ? P.orange : P.sky,
                    val: Math.round(v * 100) + "%",
                    label: String(i),
                  }),
                ),
              );
              S.lab("links", 1080, 757, { size: 34, col: P.mg, q: S.q("d", 0.4, 0.6) });
            }
          },
        },
        {
          name: "The giant appears",
          bg: "pink",
          t: "Suddenly, *a giant appears*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "giant component", "one piece that holds most of the nodes"],
            ["w2", "phase transition", "a sudden change when a number passes a limit"],
          ],
          say: [
            "Now something surprising. [a]Turn the chance up slowly. At first, there are only tiny pieces. [b]But when the average degree passes one, [w1]a giant piece appears, almost at once. It soon holds most of the nodes. [c]So one link per person, on average, [w2]is the tipping point.",
          ],
          draw(S) {
            const { P } = S;
            const n = 60;
            if (!S.gz) {
              let x = 99;
              const r = () => ((x = (x * 16807) % 2147483647), (x - 1) / 2147483646),
                p = [],
                E = [];
              for (let i = 0; i < n; i++) {
                const a = i * 2.39996,
                  d = Math.sqrt(i + 0.5) * 32;
                p.push([460 + Math.cos(a) * d * 1.25, 480 + Math.sin(a) * d * 0.95]);
              }
              const all = [];
              for (let i = 0; i < n; i++)
                for (let j = 0; j < i; j++)
                  all.push([i, j, r() + Math.max(0, Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1]) - 170) * 0.01]);
              all.sort((a, b) => a[2] - b[2]);
              S.gz = { p, all };
            }
            const { p, all } = S.gz,
              d = S.key(
                [
                  [1, 0],
                  ["a", 0.8],
                  ["b", 1.9],
                ],
                3.4,
              ),
              m = Math.floor((d * n) / 2),
              par = [...Array(n).keys()],
              f = (i) => (par[i] === i ? i : (par[i] = f(par[i])));
            for (let i = 0; i < m; i++) par[f(all[i][0])] = f(all[i][1]);
            const c = {};
            for (let i = 0; i < n; i++) c[f(i)] = (c[f(i)] || 0) + 1;
            const big = +Object.keys(c).sort((a, b) => c[b] - c[a])[0],
              g = S.cl((d - 0.95) * 4);
            for (let i = 0; i < m; i++) {
              const [a, b] = all[i];
              S.poly([p[a], p[b]], { w: 6, col: f(a) === big ? S.mix(P.ink, P.orange, g) : P.ink });
            }
            p.forEach((q, i) =>
              S.circ(
                ...q,
                15 * S.back(S.q(1, 0.4, 0.3 + i * 0.01)),
                f(i) === big ? S.mix(P.sky, P.orange, g) : P.sky,
                P.ink,
                4,
              ),
            );
            S.pill("average degree " + d.toFixed(1), 1150, 330, { size: 44, fill: P.ink, q: S.q(1, 0.5, 1) });
            S.pill("biggest: " + c[big] + " of 60", 1150, 435, { size: 44, q: S.q("a", 0.5, 0.6) });
          },
        },
        {
          name: "Is it like real life?",
          bg: "blue",
          t: "Is it *like real life?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Compare it with the chat network from the last lesson. Same number of people, same average degree. [a]The distances are short in both. Good. [b]Both have a giant piece. Good.",
            "[c]But the clustering is hopeless. In the real network, it is zero point one one. In the coin flip graph, my friends know each other only by pure chance, about eight in a hundred million. It is just the average degree, divided by the number of people. [d]And the degrees are wrong as well: there are no stars, everybody is close to the average.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["short distances", "a", 1, 1],
              ["a giant piece", "b", 1, 1],
              ["clustering", "c", 1, 0],
              ["degrees", "d", 1, 0],
            ].forEach(([t, c, a, b], i) => {
              const y = 355 + i * 108;
              S.lab(t, 370, y, { size: 44, q: S.q(c, 0.4, 0.1) });
              [a, b].forEach((v, j) => {
                const q = S.q(c, 0.4, 0.6 + j * 0.8);
                S.at(
                  760 + j * 300,
                  y,
                  () => {
                    S.rr(-120, -40, 240, 80, 20);
                    S.fill(v ? "#DCEBFF" : "#FFE0EA", P.ink, 5);
                    S.ico(v ? "check" : "cross", 0, 0, 25);
                  },
                  { k: S.back(q), a: S.cl(q * 3) },
                );
              });
            });
            S.lab("real", 760, 265, { size: 44, q: S.q(1, 0.4, 1) });
            S.lab("coin flips", 1060, 265, { size: 44, q: S.q(1, 0.4, 1.4) });
          },
        },
        {
          name: "Why the ways are short",
          bg: "lilac",
          t: "Why are the ways so *short?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["b", "expansion", "each step reaches many more nodes than the step before"],
            ["d", "logarithm", "how often you must multiply to reach a number"],
          ],
          say: [
            "Why are the ways so short, even in a random graph? [a]Say everybody has fourteen friends. One step reaches fourteen people. Two steps reach about fourteen times fourteen. That is almost two hundred.",
            "[b]Each step multiplies by fourteen, as long as you rarely meet somebody twice. This is called expansion. [c]After seven steps, it is already more than a hundred million people.",
            "[d]So the number of steps grows very slowly, like a logarithm. If the network becomes ten times bigger, you need less than one more step.",
          ],
          draw(S) {
            const { P } = S,
              V = ["14", "196", "2,744", "38,416", "537,824", "7.5 million", "105 million"];
            V.forEach((v, i) => {
              const y = 262 + i * 68,
                q =
                  i < 2 ? S.q("a", 0.5, 1.6 + i * 2.6) : S.q(i < 6 ? "b" : "c", 0.5, i < 6 ? 0.4 + (i - 2) * 0.7 : 0.6);
              S.lab(i + 1 + (i ? " steps" : " step"), 230, y, { size: 38, q });
              if (q > 0) {
                S.c.save();
                S.c.globalAlpha *= Math.min(1, q * 2);
                S.rr(330, y - 23, 60 + 78 * i * S.io(q), 46, 14);
                S.fill(i === 6 ? P.orange : P.sky, P.ink, 5);
                S.c.restore();
              }
              S.lab(v, 330 + 60 + 78 * i + 24, y, { size: 38, al: "l", q });
            });
            S.pill("× 14 each step", 1180, 330, { size: 44, fill: P.blue, q: S.q("b", 0.5, 0.3) });
            S.pill("10 times bigger: +1 step at most", 1150, 440, { size: 36, fill: P.ink, q: S.q("d", 0.5, 4) });
          },
        },
        {
          name: "So, is it useless?",
          bg: "yellow",
          t: "So what is it *good for?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "So real networks are not random. Is the model useless? Not at all. [a]It is a ruler. We hold it next to a real network, and see at once what is special. Here, the special thing is the clustering.",
            "[b]And the simple model teaches us which things come for free. Short distances come for free. Clustering does not. Somebody has to explain it. We try that in the next lesson.",
          ],
          draw(S) {
            const { P } = S,
              V = [
                ["distance", 0.5, 0.55],
                ["giant", 0.95, 0.97],
                ["clustering", 0.62, 0.015],
              ];
            S.poly(
              [
                [190, 680],
                [1130, 680],
              ],
              { w: 6, q: S.q(1, 0.5, 0.5) },
            );
            V.forEach(([t, a, b], i) => {
              const x = 330 + i * 300;
              S.bar(x - 52, 680, 90, 380, a * S.q("a", 0.7, 0.4 + i * 0.4), { fill: P.blue, label: "" });
              S.bar(x + 52, 680, 90, 380, b * S.q("a", 0.7, 0.8 + i * 0.4), { fill: P.yellow, label: "" });
              S.lab(t, x, 725, { size: 40, q: S.q(1, 0.4, 0.8 + i * 0.1) });
            });
            S.pill("real", 1240, 300, { size: 40, fill: P.blue, q: S.q("a", 0.4, 0.6) });
            S.pill("coin flips", 1240, 385, { size: 40, fill: P.yellow, q: S.q("a", 0.4, 0.9) });
            S.lab("a sketch, not to scale", 660, 772, { size: 26, col: P.mg, q: S.q("a", 0.4, 1) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Flip a coin for every pair of nodes. That is the whole recipe",
            "When the average degree passes one, a giant piece appears",
            "Distances are short, but clustering and stars are missing",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Flip a coin for every pair of nodes. That is the whole recipe. [b]When the average degree passes one, a giant piece appears. [c]The distances are short, but the clustering and the stars are missing.",
          ],
        },
      ],
    };
  })(),
);
