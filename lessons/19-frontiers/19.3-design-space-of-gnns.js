LESSON(
  (() => {
    return {
      id: "19.3",
      tex: {
        t: "\\t1{\\text{similarity}}\\;\\t2{=}\\;\\t2{\\frac{\\t3{\\text{agree}}\\,-\\,\\t4{\\text{disagree}}}{\\t5{\\text{all pairs}}}}",
      },
      symbols: [
        {
          tex: "\\text{similarity}",
          col: "#E0480E",
          say: "similarity",
          mean: "1 means the same ranking, minus 1 means exactly the opposite",
        },
        {
          tex: "\\text{pair}",
          col: "#2456F5",
          say: "pair",
          mean: "two models. The tasks agree if the same one of the two wins in both",
        },
      ],
      scenes: [
        {
          name: "So many choices",
          bg: "yellow",
          open: { n: "19.3", t: "So many|*choices*", sub: "The design space of graph neural networks", size: 150 },
          dot: [985, 720, 0.8],
          say: [
            "You have seen many building blocks in this course: layers, aggregations, skip connections. [a]Now you have a new problem, and you want to build a network. Which blocks do you take? How many layers? Let us not guess. Let us measure.",
          ],
          draw(S) {
            const { P } = S,
              T = ["layers", "sum or mean?", "skip?", "batch norm?", "learning rate"];
            T.forEach((t, i) =>
              S.at(
                1290,
                250 + i * 96,
                () => {
                  S.rr(-190, -38, 380, 76, 20);
                  S.fill([P.orange, P.sky, P.pink, P.lilac, P.cream][i], P.ink, 6);
                  S.txt(t, -20, 2, { size: 36, f: S.F.h });
                  const u = Math.sin(S.t * (0.7 + i * 0.13) + i) * 0.5 + 0.5;
                  S.circ(152, 0, 20, P.white, P.ink, 5);
                  S.poly(
                    [
                      [152, 0],
                      [152 + Math.cos(u * 4 - 2) * 13, Math.sin(u * 4 - 2) * 13],
                    ],
                    { w: 6 },
                  );
                },
                { k: S.back(S.q(1, 0.4, 0.6 + i * 0.35)) },
              ),
            );
          },
        },
        {
          name: "Count the choices",
          bg: "blue",
          t: "How many *designs* are there?",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w2", "design space", "all the networks you could build"],
            ["w1", "design", "one concrete network, with every choice made"],
            ["b", "task space", "all the problems you could solve"],
          ],
          say: [
            "[w2]Each choice multiplies the number of designs. [a]Two, four, six, or eight layers. Sum, mean, or max. Several ways to skip, and so on. Together, that is [w1]about three hundred fifteen thousand designs.",
            "[b]And there are many tasks. With thirty two tasks, we would need about ten million experiments. [c]Nobody can run all that. So we need a clever way.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["layers", ["2", "4", "6", "8"]],
              ["aggregation", ["sum", "mean", "max"]],
              ["skip", ["none", "add", "stack"]],
            ].forEach(([t, o], i) => {
              const y = 310 + i * 105;
              S.lab(t, 150, y, { size: 42, al: "left", q: S.q("a", 0.4, 0.3 + i * 1.6) });
              o.forEach((v, j) =>
                S.cell(v, 500 + j * 150, y, 132, 74, { size: 36, q: S.q("a", 0.35, 0.6 + i * 1.6 + j * 0.15), hot: 0 }),
              );
            });
            S.lab("… and more", 1190, 520, { size: 34, col: P.mg, q: S.q("a", 0.4, 5.4) });
            S.lab("315,000 designs", 330, 650, { size: 48, col: P.mb, q: S.q("a", 0.5, 7) });
            S.lab("× 32 tasks", 690, 650, { size: 48, q: S.q("b", 0.5, 1.6) });
            S.pill("≈ 10 million", 1040, 650, { size: 50, fill: P.mp, q: S.q("b", 0.5, 3) });
          },
        },
        {
          name: "A fair test",
          bg: "paper",
          t: [
            [1, "The *usual* way"],
            ["a", "A *fairer* way"],
          ],
          dot: [1410, 700, 0.75],
          chips: [["a", "controlled random search", "compare one choice on many random networks and tasks"]],
          say: [
            "Say we want to know: does batch norm help? The usual way: take one network and one task, and try it with and without. But maybe you were just lucky with this pair.",
            "[a]The better way: pick many random networks and random tasks. For each one, run it twice, with and without batch norm, and note who wins. [b]Then count the wins. Here, with batch norm wins four times out of five. Now you can trust the answer.",
          ],
          draw(S) {
            const { P } = S,
              R = [
                ["3 layers · task 7", 1],
                ["8 layers · task 2", 1],
                ["4 layers · task 19", 0],
                ["6 layers · task 11", 1],
                ["2 layers · task 30", 1],
              ],
              a = S.on("a");
            S.lab("with", 820, 265, { size: 38, q: S.q(1, 0.4, 2) });
            S.lab("without", 1040, 265, { size: 38, q: S.q(1, 0.4, 2.2) });
            R.forEach(([t, w], i) => {
              const y = 335 + i * 88,
                c = i ? "a" : 1,
                d = i ? 2 + i * 0.7 : 3;
              S.lab(t, 470, y, { size: 40, q: S.q(c, 0.4, d) });
              [1, 0].forEach((k) =>
                S.at(
                  k ? 820 : 1040,
                  y,
                  () => {
                    S.circ(0, 0, 32, k === w ? P.yellow : P.white, P.ink, 5);
                    k === w ? S.ico("trophy", 0, 0, 17) : S.txt("2", 0, 2, { size: 34, f: S.F.h, col: P.mg });
                  },
                  { k: S.back(S.q(c, 0.4, d + 0.5)) },
                ),
              );
            });
            S.pill("4 of 5 wins", 700, 800 - 5, { size: 40, q: S.q("b", 0.5, 2) });
          },
        },
        {
          name: "What wins?",
          bg: "pink",
          t: "What *usually wins?*",
          dot: [800, 790, 0.5],
          chips: [["b", "design dimension", "one kind of choice, such as the number of layers"]],
          say: [
            "The researchers did this for many choices, and some answers are clear. [a]Batch norm helps in most cases. Sum is the best aggregation. And the training method Adam is a safe choice.",
            "[b]But other choices depend on the task: how many layers, which skip connections, and the batch size. There is no single best network for everything.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "clear winners",
                  "almost always good",
                  P.white,
                  () =>
                    ["batch norm", "sum", "Adam"].forEach((t, i) =>
                      S.pill(t, 0, -85 + i * 78, { size: 36, fill: [P.orange, P.blue, P.ml][i] }),
                    ),
                ],
                [
                  "b",
                  "it depends",
                  "on your task",
                  P.white,
                  () =>
                    ["how many layers", "which skips", "batch size"].forEach((t, i) =>
                      S.pill(t, 0, -85 + i * 78, { size: 36, fill: P.ink }),
                    ),
                ],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 50 },
            );
          },
        },
        {
          name: "Are two tasks alike?",
          bg: "lilac",
          t: "Are two tasks *alike?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "anchor models", "a few fixed networks that are run on every task"],
            ["w2", "rank correlation (Kendall)", "how well two rankings agree, from minus one to one"],
          ],
          say: [
            "So it depends on the task. But maybe similar tasks like similar networks? Here is a neat way to compare tasks. [w1]Take a few fixed models, and rank them on each task: who is first, who is second?",
            "[a]On task A, the ranks are one, two, three, four, five. Task B is almost the same: only two models change places. Task C is very different.",
            "[b]Now take every pair of models. Do the two tasks agree on who is better? [w2]Count the pairs that agree, minus those that do not, divided by all pairs. [c]A and B: nine agree, one does not. That gives zero point eight. [d]A and C: three agree, seven do not. Minus zero point four.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("b", 0.6),
              R = [
                ["A", [1, 2, 3, 4, 5], 1],
                ["B", [1, 3, 2, 4, 5], 6],
                ["C", [5, 1, 4, 3, 2], 10],
              ];
            R.forEach(([t, v, d], i) => {
              const y = S.lerp(330 + i * 125, 275 + i * 88, u),
                k = S.lerp(1, 0.78, u);
              S.lab("task " + t, 200, y, { size: 46 * k, q: S.q("a", 0.4, d - 0.6) });
              v.forEach((r, j) =>
                S.cell(String(r), 370 + j * S.lerp(120, 96, u), y, 104 * k, 96 * k, {
                  size: 48 * k,
                  hot: r === 1 ? 1 : 0,
                  hcol: P.yellow,
                  q: S.q("a", 0.35, d + j * 0.12),
                }),
              );
            });
            S.lab("5 models, ranked 1 to 5", 600, S.lerp(690, 700, 0), {
              size: 34,
              col: P.mg,
              q: S.q("a", 0.4, 2) * (1 - u),
            });
            if (S.on("b")) {
              S.eq("t", 740, 598, 80, { q: S.q("b", 0.6, 0.6), cols: { 1: P.mo, 3: P.mb, 4: P.mp, 5: P.ml } });
              S.pill("A and B: (9 − 1) / 10 = 0.8", 420, 740, { size: 38, fill: P.blue, q: S.q("c", 0.4, 3) });
              S.pill("A and C: (3 − 7) / 10 = −0.4", 980, 740, { size: 38, fill: P.mp, q: S.q("d", 0.4, 3) });
            }
          },
        },
        {
          name: "Use it",
          bg: "blue",
          t: "Copy from *a similar task*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "transferring designs", "using the best network of a similar task"],
            ["w2", "GraphGym", "a free tool for testing many network designs"],
          ],
          say: [
            "Now you have a plan for any new task. Run only twelve fixed models. Find the known task that is most similar. [w1]And take the network that was best there.",
            "[a]They tried it on a hard task: which molecules stop the HIV virus? The best earlier score was zero point seven seven one. [b]The best design from a similar task gave zero point seven eight five, a new record at that time. [c]The best design from a very different task: only zero point seven three six.",
            "All of these experiments were run with [w2]a free tool called GraphGym. You can use it for your own tasks, too.",
          ],
          draw(S) {
            const { P } = S;
            const B = [
              ["earlier best", 0.771, "a", 4.4, P.sky, ""],
              ["from a similar task", 0.785, "b", 2.4, P.orange, "0.47"],
              ["from a different task", 0.736, "c", 2.4, P.pink, "−0.61"],
            ];
            B.forEach(([t, v, c, d, f, s], i) => {
              const y = 330 + i * 140,
                q = S.q(c, 0.7, d),
                w = (v - 0.7) * 7000 * S.out(q);
              S.lab(t, 150, y, { size: 38, al: "left", q: S.q(c, 0.4, d - 0.6) });
              if (q > 0) {
                S.rr(560, y - 38, Math.max(8, w), 76, 16);
                S.fill(f, P.ink, 6);
              }
              S.lab(v.toFixed(3), 560 + (v - 0.7) * 7000 + 80, y, { size: 44, q: S.cl(q * 2 - 1) });
            });
            S.poly(
              [
                [560, 270],
                [560, 670],
              ],
              { w: 6, q: S.q("a", 0.4, 3.6) },
            );
            S.lab("the bars start at 0.7", 760, 735, { size: 30, col: P.mg, q: S.q("a", 0.4, 4.6) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Test a choice on many random networks and tasks, not on one",
            "Batch norm, sum and Adam are good starts. Depth depends on the task",
            "For a new task, copy from the most similar known task",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Test a choice on many random networks and tasks, not on one. [b]Batch norm, sum, and Adam are good starts, but the depth depends on the task. [c]For a new task, copy from the most similar known task.",
            "And that was the last lesson of the course. You came from simple dots and lines to networks that help to find new drugs. Well done!",
          ],
        },
      ],
    };
  })(),
);
