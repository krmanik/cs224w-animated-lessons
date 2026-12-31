LESSON(
  (() => {
    return {
      id: "17.1",
      tex: {
        l: "\\t1{\\mathcal L(\\theta)}\\;\\t2{=}\\;\\t3{\\frac{1}{B}}\\;\\t4{\\sum_{i\\in\\text{batch}}}\\;\\t5{\\ell_i(\\theta)}",
      },
      symbols: [
        {
          tex: "\\mathcal L(\\theta)",
          col: "#E0480E",
          say: "L of theta",
          mean: "the average error of the network with the weights theta",
        },
        { tex: "B", col: "#7A45E6", say: "B", mean: "the batch size: how many examples we look at in one step" },
        { tex: "\\ell_i(\\theta)", col: "#D42A62", say: "small l i", mean: "the error on one example, number i" },
      ],
      scenes: [
        {
          name: "Billions of nodes",
          bg: "blue",
          open: { n: "17.1", t: "Graphs that|*do not fit*", sub: "Why large graphs are a problem", size: 126 },
          dot: [985, 720, 0.8],
          say: [
            "Our graphs had six nodes, or ten. [a]A real shop has hundreds of millions of customers. A social network has billions of people. How do we train a network on that? It does not even fit into the computer.",
          ],
          draw(S) {
            const { P } = S,
              q = S.q("a", 2.2, 0.2);
            S.at(
              1290,
              520,
              () => {
                S.rr(-130, -75, 260, 150, 22);
                S.fill(P.cream, P.ink, 6);
                S.txt("GPU", 0, 2, { size: 64, f: S.F.h });
              },
              { k: S.back(S.q(1, 0.5, 0.5)) },
            );
            for (let i = 0; i < 70; i++) {
              const p = S.cl(q * 3 - i / 35),
                a = i * 2.4,
                r = 26 * Math.sqrt(i) * 0.98,
                x = 1290 + Math.cos(a) * r * 0.86,
                y = 300 + Math.sin(a) * r * 0.42;
              if (p > 0) S.circ(x, y, 15 * S.back(p), [P.orange, P.pink, P.yellow, P.sky][i % 4], P.ink, 4);
            }
          },
        },
        {
          name: "How big?",
          bg: "yellow",
          t: "How *big* are real graphs?",
          dot: [800, 790, 0.5],
          say: [
            "Some examples. [a]Online shops: up to a billion users, and up to a billion products. [b]Social networks: up to three billion people. [c]Research papers: about one hundred twenty million, with as many authors. In general, we talk about ten million to ten billion nodes, and even more edges.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                ["a", "shops", "up to 1 billion users", P.white, () => S.ico("cart", 0, 0, 86)],
                [
                  "b",
                  "social networks",
                  "up to 3 billion people",
                  P.white,
                  () => {
                    S.link(S.sFace(-80, 10, 66), S.sFace(80, 10, 66), { w: 9 });
                    S.face("cal", -80, 10, 66);
                    S.face("zoe", 80, 10, 66);
                  },
                ],
                ["c", "papers", "120 million", P.white, () => S.ico("doc", 0, 0, 86)],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Small batches",
          bg: "lilac",
          t: "The usual trick: *small batches*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["a", "mini-batch", "a small random group of examples for one step"],
            ["c", "stochastic gradient descent (SGD)", "gradient descent with a random batch in each step"],
          ],
          say: [
            "Normal deep learning has a trick for large data. The error is an average over all examples. But we do not need all of them for each step.",
            "[a]Take a small random batch, only B examples. [b]Compute the error of each one, and average them. [c]Then improve the weights a little, and take the next batch. Each step is small and fast, even if the data is huge.",
          ],
          draw(S) {
            const { P } = S;
            S.read("l", {
              x: 780,
              y: 385,
              z: 118,
              b: 1450,
              ly: 600,
              cols: { 1: P.mo, 3: P.ml, 4: P.ml, 5: P.mp },
              st: [
                ["a", [4], "a few random examples", P.ml],
                ["b", [3, 5], "their average error", P.mp],
                ["c", [1], "improve, and repeat", P.orange],
              ],
            });
          },
        },
        {
          name: "It breaks on graphs",
          bg: "paper",
          t: [
            [1, "Pick a few *random nodes*"],
            ["a", "The neighbors *are missing*"],
          ],
          dot: [1410, 700, 0.75],
          say: [
            "Let us try the same with a graph. We pick a few random nodes as our batch.",
            "[a]But look: the picked nodes are not connected to each other. Their neighbors stayed behind. And a graph neural network lives from its neighbors! [b]Without them, there are no messages. So random batches do not work here.",
          ],
          draw(S) {
            const { P } = S,
              N = {},
              E = [];
            const pts = [];
            for (let r = 0; r < 5; r++)
              for (let c = 0; c < 8; c++) {
                const x = 230 + c * 125 + ((r * 37 + c * 53) % 50) - 25,
                  y = 270 + r * 112 + ((r * 59 + c * 31) % 40) - 20;
                pts.push([x, y]);
                N[r * 8 + c] = [x, y, ""];
              }
            for (let r = 0; r < 5; r++)
              for (let c = 0; c < 8; c++) {
                const i = r * 8 + c;
                if (c < 7 && (r * 3 + c * 5) % 4) E.push(i + "-" + (i + 1));
                if (r < 4 && (r + c * 3) % 3) E.push(i + "-" + (i + 8));
              }
            const pick = [2, 15, 20, 25, 37],
              g = S.q("a", 0.8, 0.4);
            S.net(N, E.join(" "), {
              r: 26,
              w: 5,
              id: "g",
              ec: S.mix(P.ink, "#E4DCC8", g),
              col: (k) =>
                pick.includes(+k) ? S.mix(P.sky, P.orange, S.q([1, 0.4], 0.5, 4.4)) : S.mix(P.sky, "#EFE7D3", g),
              rr: Object.fromEntries(pick.map((k) => [k, 26 + S.q([1, 0.4], 0.5, 4.4) * 14])),
            });
          },
        },
        {
          name: "All at once?",
          bg: "pink",
          t: "What about *all at once?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "full-batch training", "use the whole graph in every step"],
            ["a", "GPU memory", "the small, fast memory of the chip that does the training"],
          ],
          say: [
            "[w1]Then take the full graph in each step? For a small graph, that is what everybody does. [a]But the fast chip, the GPU, has only about ten to twenty gigabytes of memory. [b]A normal processor can have a thousand gigabytes or more, but it is much too slow.",
            "[c]And the graph needs a lot. One hundred eighty million nodes, with one hundred numbers each: that alone is seventy two gigabytes.",
          ],
          draw(S) {
            const { P } = S;
            const T = [
              ["GPU", "10 to 20 GB", "fast", 220, P.lilac, "a", 0.8],
              ["CPU", "1,000 GB or more", "slow", 420, P.sky, "b", 0.4],
            ];
            T.forEach(([n, m, s, y, f, c, d], i) => {
              const Y = 330 + i * 160;
              S.at(
                270,
                Y,
                () => {
                  S.rr(-100, -52, 200, 104, 18);
                  S.fill(f, P.ink, 6);
                  S.txt(n, 0, 2, { size: 52, f: S.F.h });
                },
                { k: S.back(S.q(c, 0.5, d)) },
              );
              S.lab(m, 400, Y, { size: 46, al: "left", q: S.q(c, 0.4, d + 0.6) });
              S.pill(s, 930, Y, { size: 42, fill: i ? P.mp : P.blue, q: S.q(c, 0.4, d + 1.4) });
            });
            S.lab("180 million × 100 numbers × 4 bytes = 72 GB", 690, 670, { size: 46, q: S.q("c", 0.5, 3) });
          },
        },
        {
          name: "Three ways out",
          bg: "yellow",
          t: "Three *ways out*",
          dot: [800, 790, 0.5],
          say: [
            "There are three ways out, one for each of the next lessons. [a]Neighbor sampling: for each node, take only a few of its neighbors. [b]Cluster GCN: cut the graph into groups, and load one group after the other. [c]Simplified GCN: do all the neighbor work once, before the training starts.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "sample neighbors",
                  "lesson 17.2",
                  P.white,
                  () => {
                    const c = S.sC(0, 0, 36, 6);
                    for (let i = 0; i < 7; i++) {
                      const a = (i / 7) * S.PI * 2,
                        p = [Math.cos(a) * 125, Math.sin(a) * 92],
                        on = i % 3 === 0;
                      S.link(S.sC(...p, 22, 5), c, { w: on ? 8 : 5, col: on ? P.ink : "#D8D2E4" });
                      S.circ(...p, 22, on ? P.sky : "#EFEBF6", on ? P.ink : "#C9C2DA", 5);
                    }
                    S.circ(0, 0, 36, P.orange, P.ink, 6);
                  },
                ],
                [
                  "b",
                  "take one group",
                  "lesson 17.3",
                  P.white,
                  () => {
                    [
                      [-95, -35, P.orange],
                      [90, -45, "#EFEBF6"],
                      [5, 75, "#EFEBF6"],
                    ].forEach(([x, y, f], k) => {
                      S.circ(x, y, 58, null, k ? "#C9C2DA" : P.orange, 5, [10, 10]);
                      [0, 1, 2].forEach((i) => {
                        const a = i * 2.1;
                        S.circ(x + Math.cos(a) * 28, y + Math.sin(a) * 28, 15, f, k ? "#C9C2DA" : P.ink, 5);
                      });
                    });
                  },
                ],
                ["c", "work ahead", "lesson 17.4", P.white, () => S.ico("clock", 0, 0, 84)],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Real graphs have up to billions of nodes, and do not fit on a fast chip",
            "Random batches fail, because the neighbors are missing",
            "Three ways out: sample neighbors, load groups, or work ahead",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Real graphs have up to billions of nodes, and do not fit on a fast chip. [b]Random batches fail, because the neighbors are missing. [c]There are three ways out: sample neighbors, load groups, or do the work ahead.",
          ],
        },
      ],
    };
  })(),
);
