LESSON(
  (() => {
    return {
      id: "15.1",
      tex: {
        m: "\\t1{\\theta^{*}}\\;\\t2{=}\\;\\t3{\\arg\\max_{\\theta}}\\;\\mathop{\\t4{\\sum}}\\limits_{\\t4{i}}\\;\\t5{\\log}\\,\\t6{p_{\\mathrm{model}}(G_i;\\theta)}",
        c: "\\t1{p(x)}\\;\\t2{=}\\;\\mathop{\\t3{\\prod}}\\limits_{\\t3{i=1}}^{\\t3{n}}\\;\\t4{p(x_i}\\;\\t5{|}\\;\\t6{x_1,\\dots,x_{i-1}}\\t4{)}",
      },
      symbols: [
        {
          tex: "p_{\\mathrm{model}}(G;\\theta)",
          col: "#2456F5",
          say: "p model of G",
          mean: "how likely the model makes the graph G",
        },
        { tex: "\\theta", col: "#7A45E6", say: "theta", mean: "all the numbers inside the model that can be trained" },
        {
          tex: "\\arg\\max",
          col: "#D42A68",
          say: "arg max",
          mean: "the value that makes something as large as possible",
        },
        { tex: "\\prod", col: "#7A45E6", say: "product", mean: "multiply all of them" },
        {
          tex: "p(a\\,|\\,b)",
          col: "#E0480E",
          say: "p of a, given b",
          mean: "the chance of a, when you already know b",
        },
      ],
      scenes: [
        {
          name: "Learn the recipe",
          bg: "pink",
          open: { n: "15.1", t: "Learn|*the recipe*", sub: "Deep generative models for graphs", size: 134 },
          dot: [985, 720, 0.8],
          chips: [["w1", "deep graph generator", "a neural network that learns to make graphs"]],
          say: [
            "In the last lecture, people invented a recipe, and hoped that it fits. [a]Now we do it the other way around. Show the computer many real graphs, and [w1]let it learn the recipe by itself.",
          ],
          draw(S) {
            const { P } = S,
              m = S.sBox(1280, 470, 300, 150, 6),
              g = (x, y, s, c, q, k) =>
                S.at(
                  x,
                  y,
                  () => {
                    const N =
                        k === 0
                          ? [
                              [-1, 0.6],
                              [1, 0.6],
                              [0, -1],
                            ]
                          : k === 1
                            ? [
                                [-1, -0.8],
                                [1, -0.8],
                                [1, 0.8],
                                [-1, 0.8],
                              ]
                            : [
                                [-1.2, 0],
                                [0, -0.9],
                                [1.2, 0],
                                [0, 0.9],
                              ],
                      E =
                        k === 0
                          ? [
                              [0, 1],
                              [1, 2],
                              [0, 2],
                            ]
                          : k === 1
                            ? [
                                [0, 1],
                                [1, 2],
                                [2, 3],
                                [3, 0],
                                [0, 2],
                              ]
                            : [
                                [0, 1],
                                [1, 2],
                                [2, 3],
                                [3, 0],
                                [1, 3],
                              ];
                    E.forEach(([a, b]) =>
                      S.link(S.sC(N[a][0] * s, N[a][1] * s, s * 0.38, 5), S.sC(N[b][0] * s, N[b][1] * s, s * 0.38, 5), {
                        w: 6,
                      }),
                    );
                    N.forEach((n) => S.circ(n[0] * s, n[1] * s, s * 0.38, c, P.ink, 5));
                  },
                  { k: S.back(q) },
                );
            [0, 1, 2].forEach((i) =>
              g(1120 + i * 160, 270, 40, [P.yellow, P.sky, P.lilac][i], S.q("a", 0.5, 0.3 + i * 0.3), i),
            );
            S.arrow({ x: 1280, y: 270, w: 360, h: 120, rad: 20 }, m, S.q("a", 0.5, 2.4));
            S.mach("model", 1280, 470, 300, 150, { q: S.q("a", 0.5, 2.6) });
            S.arrow(m, { x: 1280, y: 700, w: 200, h: 120, rad: 20 }, S.q("a", 0.5, 4));
            g(1280, 695, 46, P.orange, S.q("a", 0.5, 4.4), 1);
          },
        },
        {
          name: "Two different jobs",
          bg: "yellow",
          t: "Two different *jobs*",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "realistic generation", "make new graphs that look like the given ones"],
            ["b", "goal-directed generation", "make a graph that is good at something"],
          ],
          say: [
            "There are two jobs. [a]The first one is imitation: make new graphs that look like the given ones. [b]The second one has a goal: make a graph that is good at something. For example, a molecule that is likely to work as a medicine.",
            "We start with the first job. The second comes in lesson fifteen point four.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "imitate",
                  "more of the same kind",
                  P.white,
                  () => {
                    [
                      [-120, P.yellow],
                      [0, P.yellow],
                      [120, P.orange],
                    ].forEach(([x, c], i) => {
                      const N = [
                        [x - 34, 26],
                        [x + 34, 26],
                        [x, -38],
                      ];
                      [
                        [0, 1],
                        [1, 2],
                        [0, 2],
                      ].forEach(([a, b]) => S.link(S.sC(...N[a], 17, 5), S.sC(...N[b], 17, 5), { w: 6 }));
                      N.forEach((n) => S.circ(...n, 17, c, P.ink, 5));
                    });
                  },
                ],
                [
                  "b",
                  "reach a goal",
                  "as good as possible",
                  P.white,
                  () => {
                    S.ico("mol", -75, 0, 70);
                    S.ico("trophy", 85, 0, 62);
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 50 },
            );
          },
        },
        {
          name: "What the model has to do",
          bg: "paper",
          t: [[1, "*Learn* it, then *draw* from it"]],
          dot: [1410, 700, 0.75],
          chips: [
            ["a", "data distribution", "how common each graph is in the real world"],
            ["b", "density estimation", "learning how likely each graph is"],
            ["c", "sampling", "drawing a new example from the model"],
          ],
          say: [
            "Think of all the possible graphs as places on a landscape. [a]Real graphs are common in some places, and rare in others. We do not know this landscape. We only see some samples from it.",
            "The model needs two skills. [b]One: learn a landscape with hills where the samples are. [c]Two: pick a new point from its own landscape. That is a new graph. The usual trick is to feed random numbers into a network.",
            "Some models use two separate networks for the two skills. The one we build does both with the same network.",
          ],
          draw(S) {
            const { P } = S,
              f = (x) => Math.exp(-(((x - 0.28) / 0.09) ** 2)) * 0.95 + Math.exp(-(((x - 0.68) / 0.13) ** 2)) * 0.62,
              pl = (u, v) => [190 + u * 1050, 660 - v * 330],
              b = S.q("b", 1.4, 0.8),
              pts = [0.2, 0.25, 0.29, 0.31, 0.36, 0.55, 0.62, 0.68, 0.72, 0.8];
            S.poly([pl(0, 0), pl(1.02, 0)], { w: 7, q: S.q(1, 0.5, 0.4) });
            if (b > 0)
              S.poly(
                [...Array(90).keys()].map((i) => {
                  const u = i / 89;
                  return pl(u, f(u) * b);
                }),
                { col: P.blue, w: 13 * Math.min(1, b * 12) + 0.1 },
              );
            pts.forEach((u, i) =>
              S.circ(...pl(u, 0.055), 18 * S.back(S.q("a", 0.4, 3 + i * 0.12)), P.yellow, P.ink, 5),
            );
            const c = S.q("c", 0.5, 1.8);
            S.circ(...pl(0.33, f(0.33) * 0.5), 24 * S.back(c), P.orange, P.ink, 6);
            S.pill("new!", ...[pl(0.33, 0)[0] + 90, pl(0, f(0.33) * 0.5)[1]], { size: 38, q: S.q("c", 0.4, 2.2) });
            S.lab("real samples", 700, 735, { size: 38, col: P.mg, q: S.q("a", 0.4, 4) });
            S.pill("the learned landscape", 1000, 330, { size: 38, fill: P.blue, q: S.q("b", 0.5, 1.6) });
          },
        },
        {
          name: "Learning",
          bg: "blue",
          t: "Skill one: *learn*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "maximum likelihood", "pick the numbers that make the real graphs most likely"]],
          say: [
            "How do we learn it? [w1]With maximum likelihood, the idea from lesson thirteen point four. [a]Take a real graph, and ask the model: how likely is it that you would make this one? [b]We take the logarithm, [c]add this up for all the real graphs, [d]and pick the numbers inside the model that make the total as large as possible.",
          ],
          draw(S) {
            const { P } = S;
            S.read("m", {
              x: 760,
              y: 440,
              z: 115,
              b: 1420,
              ly: 645,
              cols: { 1: P.mo, 3: P.mp, 4: P.ml, 5: P.ink, 6: P.mb },
              st: [
                ["a", [6], "would you make this graph?", P.blue],
                ["b", [5], "the logarithm", P.ink],
                ["c", [4], "for all the real graphs", P.ml],
                ["d", [1, 3], "the best numbers", P.mp],
              ],
            });
          },
        },
        {
          name: "One step at a time",
          bg: "lilac",
          t: "Skill two: *build it step by step*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["a", "chain rule", "the chance of a whole story is the product of the chances of its steps"],
            ["w1", "autoregressive model", "a model where each step depends on all the steps before"],
          ],
          say: [
            "A whole graph at once is too much to decide. So we build it in small steps: add a node, add an edge, and so on. [a]The chance of the whole thing is a product of many small chances. [b]Each one is the next step, [c]given everything that was done before.",
            "[d]For example, three steps with zero point nine, zero point five, and zero point eight. Together: zero point three six. [w1]A model that works like this is called auto regressive. Text models write the same way, word after word.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("c", {
              x: 750,
              y: S.lerp(440, 340, u),
              z: S.lerp(140, 100, u),
              ly: S.lerp(670, 480, u),
              cols: { 1: P.mo, 3: P.ml, 4: P.mb, 5: P.ink, 6: P.mp },
              st: [
                ["a", [3], "many small chances", P.ml],
                ["b", [4], "the next step", P.blue],
                ["c", [5, 6], "everything before it", P.mp],
                ["d", null],
              ],
            });
            if (S.on("d")) {
              ["0.9", "0.5", "0.8"].forEach((v, i) => {
                S.cell(v, 330 + i * 190, 620, 130, 110, {
                  size: 48,
                  hot: 1,
                  hcol: [P.yellow, P.pink, P.sky][i],
                  q: S.q("d", 0.4, 1.4 + i * 1),
                });
                if (i) S.lab("×", 235 + i * 190, 620, { size: 54, q: S.q("d", 0.4, 1.6 + i * 1) });
              });
              S.lab("=", 850, 620, { size: 60, q: S.q("d", 0.4, 5) });
              S.pill("0.36", 990, 620, { size: 60, q: S.q("d", 0.5, 5.4) });
            }
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Do not invent the recipe. Learn it from real graphs",
            "Learn: make the real graphs as likely as possible",
            "Create: small steps, where each one depends on all the steps before",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Do not invent the recipe. Learn it from real graphs. [b]To learn, make the real graphs as likely as possible. [c]To create, take small steps, where each one depends on all the steps before.",
          ],
        },
      ],
    };
  })(),
);
