LESSON(
  (() => {
    const G = { 1: [250, 320, "1"], 2: [480, 320, "2"], 3: [250, 560, "3"], 4: [480, 560, "4"], 5: [640, 440, "5"] };
    return {
      id: "15.2",
      tex: {
        h: "\\t1{h_i}\\;\\t2{=}\\;\\t3{\\sigma}\\big(\\t4{W\\,x_i}\\;\\t2{+}\\;\\t5{U\\,h_{i-1}}\\big)",
        l: "\\t1{L}\\;\\t2{=}\\;\\t3{-}\\,\\big[\\,\\t4{y^{*}\\log(\\hat{y})}\\;\\t2{+}\\;\\t5{(1-y^{*})\\log(1-\\hat{y})}\\,\\big]",
      },
      symbols: [
        { tex: "x_i", col: "#2456F5", say: "x sub i", mean: "the input at step i" },
        { tex: "h_i", col: "#E0480E", say: "h sub i", mean: "the memory after step i" },
        { tex: "W,\\,U", col: "#7A45E6", say: "W and U", mean: "trained tables of numbers" },
        { tex: "y^{*}", col: "#2456F5", say: "y star", mean: "the true answer: one for an edge, zero for no edge" },
        { tex: "\\hat{y}", col: "#D42A68", say: "y hat", mean: "the chance that the model gives to an edge" },
      ],
      scenes: [
        {
          name: "A graph as a story",
          bg: "blue",
          open: { n: "15.2", t: "A graph,|*word by word*", sub: "The model is called GraphRNN", size: 124 },
          dot: [985, 720, 0.8],
          chips: [["a", "GraphRNN", "a network that writes a graph node by node, edge by edge"]],
          say: [
            "A text model writes a story word by word. [a]GraphRNN does the same with a graph. It adds one node after the other, and for each new node it decides: who are you connected to?",
          ],
          draw(S) {
            const { P } = S,
              N = {
                1: [1130, 270, "1"],
                2: [1390, 270, "2"],
                3: [1130, 540, "3"],
                4: [1390, 540, "4"],
                5: [1270, 400, "5"],
              },
              d = [0, 1.2, 2.4, 3.8, 5.2];
            S.net(N, "1-2 1-3 2-4 3-4 3-5 4-5", {
              r: 54,
              col: (k) => [P.yellow, P.pink, P.sky, P.lilac, P.orange][k - 1],
              q: (k) => S.q("a", 0.4, 0.6 + d[k - 1]),
              eq: (e) => S.q("a", 0.4, 1.1 + d[+e[2] - 1]),
              ec: P.cream,
            });
          },
        },
        {
          name: "Two levels",
          bg: "yellow",
          t: "A list *of lists*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "node ordering", "the order in which the nodes are added"],
            ["a", "node-level sequence", "the list of nodes, one after the other"],
            ["w2", "edge-level sequence", "for a new node: yes or no for each earlier node"],
          ],
          say: [
            "[w1]Give the nodes an order, and the graph becomes a list of steps. [a]The outer list adds the nodes: one, two, three, and so on. [b]For each new node, [w2]there is an inner list. It has one yes or no for each node that is already there.",
            "[c]Node two: linked to one, yes. Node three: linked to one, yes. To two, no. Node four: to one, no. To two, yes. To three, yes. Read all the lists together, and you have the adjacency matrix, row by row.",
          ],
          draw(S) {
            const { P } = S,
              rows = [[], [1], [1, 0], [0, 1, 1]],
              at = [[], [1], [2.8, 4.2], [5.6, 6.8, 8]],
              dd = [0.6, 1.4, 2.2, 3];
            const N = { 1: [210, 350, "1"], 2: [430, 350, "2"], 3: [210, 600, "3"], 4: [430, 600, "4"] },
              E = { "1-2": [1, 0], "1-3": [2, 0], "2-4": [3, 1], "3-4": [3, 2] };
            S.net(N, Object.keys(E).join(" "), {
              r: 54,
              col: (k) => [P.yellow, P.pink, P.sky, P.lilac][k - 1],
              q: (k) => S.q("a", 0.4, dd[k - 1]),
              eq: (e) => S.q("c", 0.4, at[E[e][0]][E[e][1]] + 0.3),
            });
            rows.forEach((r, i) => {
              const y = 330 + i * 110;
              S.circ(680, y, 38 * S.back(S.q("a", 0.4, dd[i])), [P.yellow, P.pink, P.sky, P.lilac][i], P.ink, 5);
              S.txt(String(i + 1), 680, y + 2, { size: 40 * S.q("a", 0.4, dd[i]) + 0.1, f: S.F.h });
              r.forEach((v, j) => {
                S.cell(S.on("c", at[i][j]) ? String(v) : "?", 820 + j * 120, y, 100, 84, {
                  size: 44,
                  hot: S.q("c", 0.4, at[i][j]) * v,
                  hcol: P.orange,
                  col: S.on("c", at[i][j]) && v ? P.white : P.mg,
                  q: S.q("b", 0.4, 0.6 + i * 0.3 + j * 0.15),
                });
              });
            });
            [1, 2, 3].forEach((t, j) =>
              S.lab("to " + t, 820 + j * 120, 262, { size: 32, col: P.mg, q: S.q("b", 0.4, 0.6 + j * 0.1) }),
            );
          },
        },
        {
          name: "A network with memory",
          bg: "blue",
          t: "A network *with a memory*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "recurrent network (RNN)", "a network with a memory, for lists"],
            ["w2", "hidden state", "the memory that the network carries from step to step"],
            ["w3", "start and end tokens", "special signs for the beginning and the end of a list. Also SOS and EOS"],
          ],
          say: [
            "To make a list, we need a network with a memory: [w1]a recurrent network, or RNN. [a]At each step, it takes the new input, [b]and its old memory, [c]mixes and bends them, [w2]and gets the new memory. The same tables of numbers are used at every step.",
            "[d]From the memory, it makes its output. And that output becomes the next input.",
            "[e]How does a list begin and end? [w3]With two special signs. A start sign is the first input. And an end sign says: this list is complete. Better memories have names like GRU and LSTM, but the idea is the same.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("h", {
              x: 750,
              y: S.lerp(440, 320, u),
              z: S.lerp(155, 110, u),
              ly: S.lerp(660, 440, u),
              cols: { 1: P.mo, 3: P.my, 4: P.mb, 5: P.ml },
              st: [
                ["a", [4], "the new input", P.blue],
                ["b", [5], "the old memory", P.ml],
                ["c", [1, 3], "the new memory", P.orange],
                ["d", null],
              ],
            });
            if (S.on("d")) {
              const B = [0, 1, 2, 3].map((i) =>
                S.block("RNN", 270 + i * 280, 610, 160, 110, {
                  col: P.lilac,
                  q: S.q("d", 0.4, 0.4 + i * 0.35),
                  size: 44,
                }),
              );
              [0, 1, 2].forEach((i) => S.arrow(B[i], B[i + 1], S.q("d", 0.4, 0.6 + i * 0.35), { col: P.orange }));
              B.forEach((b, i) => {
                S.link(
                  { x: b.x, y: 610, w: 160, h: 110, rad: 20 },
                  { x: b.x, y: 488, w: 70, h: 30, rad: 15 },
                  { arrow: 1, w: 7, q: S.q("d", 0.4, 0.8 + i * 0.35) },
                );
                S.circ(b.x, 478, 24 * S.back(S.q("d", 0.4, 1 + i * 0.35)), P.yellow, P.ink, 5);
              });
              S.lab("the memory is passed on", 690, 725, { size: 36, col: P.mg, q: S.q("d", 0.4, 2) });
            }
          },
        },
        {
          name: "Two networks",
          bg: "pink",
          t: "Two networks *work together*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "GraphRNN uses two of them. [a]The node network runs along the outer list. For each new node, it passes its memory [b]to the edge network. That one runs along the inner list, and says yes or no for each earlier node.",
            "[c]When it is finished, its memory goes back to the node network, for the next node. And if a new node gets no links at all, we stop. The graph is complete.",
          ],
          draw(S) {
            const { P } = S,
              Bn = [0, 1, 2].map((i) =>
                S.block("node " + (i + 2), 260 + i * 430, 320, 210, 110, {
                  col: P.orange,
                  q: S.q("a", 0.4, 0.4 + i * 0.5),
                  size: 42,
                }),
              );
            [0, 1].forEach((i) => S.arrow(Bn[i], Bn[i + 1], S.q("a", 0.4, 0.7 + i * 0.5)));
            [1, 2, 3].forEach((n, c) => {
              const x0 = 260 + c * 430,
                w = 110,
                Y = 580;
              const B = [...Array(n).keys()].map((j) =>
                S.block(["yes", "yes|no", "no|yes|yes"][c].split("|")[j], x0 + (j - (n - 1) / 2) * (w + 16), Y, w, 86, {
                  col: ["yes", "yes|no", "no|yes|yes"][c].split("|")[j] === "yes" ? P.yellow : "#EFEAF6",
                  q: S.q("b", 0.4, 0.8 + c * 1 + j * 0.25),
                  size: 36,
                }),
              );
              S.arrow(Bn[c], { x: x0, y: Y, w: 200, h: 96, rad: 14 }, S.q("b", 0.4, 0.4 + c * 1));
            });
            S.pill("the edge network", 480, 720, { size: 40, fill: P.ink, q: S.q("b", 0.4, 2) });
            S.pill("no links: stop", 950, 720, { size: 40, fill: P.mp, q: S.q("c", 0.5, 4.6) });
          },
        },
        {
          name: "Not always the same",
          bg: "lilac",
          t: "Not always *the same graph*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "If the model always answered yes or no in the same way, it would make the same graph again and again. [a]So it gives a chance instead: zero point nine for this edge, zero point four for the next, zero point seven for the third.",
            "[b]Then we roll the dice. With zero point nine, we usually get an edge, but not always. [c]Roll again, and you get another graph from the same family.",
          ],
          draw(S) {
            const { P } = S,
              p = [0.9, 0.4, 0.7],
              R = [
                [1, 0, 1],
                [1, 1, 1],
                [1, 0, 0],
              ],
              n = S.on("c") ? 1 + Math.floor(Math.min(1.9, Math.max(0, S.e("c", 0.6) / 2.6))) : 0;
            p.forEach((v, i) => {
              const x = 330 + i * 300;
              S.poly(
                [
                  [x - 80, 560],
                  [x + 80, 560],
                ],
                { w: 6, q: S.q("a", 0.4, 1 + i * 1.4) },
              );
              S.bar(x, 560, 110, 280, v * S.q("a", 0.6, 1.2 + i * 1.4), {
                fill: [P.orange, P.yellow, P.pink][i],
                val: String(v),
              });
              const r = R[n][i];
              S.cell(S.on("b", 1) ? (r ? "edge" : "no") : "", x, 660, 150, 90, {
                size: 40,
                hot: S.on("b", 1) ? r : 0,
                hcol: P.orange,
                col: S.on("b", 1) && r ? P.white : P.ink,
                q: S.q("b", 0.4, 0.3 + i * 0.2),
              });
            });
            S.at(
              1230,
              400,
              () =>
                S.ico("dice", 0, 0, 80, { rot: S.on("b") ? Math.sin(Math.min(1, S.e("b") % 2.6) * S.PI) * 0.5 : 0 }),
              { k: S.back(S.q("b", 0.5, 0.2)) },
            );
          },
        },
        {
          name: "Learning from the answer",
          bg: "blue",
          t: "Learning *with a teacher*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "binary cross entropy", "the loss for yes-or-no questions"],
            ["w2", "teacher forcing", "during training, the next input is the true answer"],
            ["w3", "backpropagation through time", "the blame flows back through all the steps of the list"],
          ],
          say: [
            "How does it learn? We know the real graphs, so we know every correct answer. [w1]This is the cross entropy loss, for yes and no questions. [a]If there is an edge, only the first part counts. The chance should be close to one. [b]If there is no edge, only the second part counts. The chance should be close to zero.",
            "[c]A true edge, with a chance of zero point nine: the loss is zero point one one. No edge, but a chance of zero point four: zero point five one.",
            "[d]One more trick. During training, the next input is the true answer, and not the model's own guess. So one early mistake does not spoil the rest. [w2]It is called teacher forcing. And then the blame flows back through all the steps. [w3]That is back propagation through time.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("l", {
              x: 780,
              y: S.lerp(430, 340, u),
              z: S.lerp(108, 92, u),
              a: 125,
              b: 1450,
              ly: S.lerp(640, 460, u),
              cols: { 1: P.mo, 3: P.ink, 4: P.mb, 5: P.mp },
              st: [
                ["a", [4], "if there is an edge", P.blue],
                ["b", [5], "if there is no edge", P.mp],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              S.lab("edge, chance 0.9", 400, 540, { size: 44, q: S.q("c", 0.4, 0.4) });
              S.pill("loss 0.11", 760, 540, { size: 44, fill: P.blue, q: S.q("c", 0.5, 3.4) });
              S.lab("no edge, chance 0.4", 400, 635, { size: 44, q: S.q("c", 0.4, 5.4) });
              S.pill("loss 0.51", 760, 635, { size: 44, fill: P.mp, q: S.q("c", 0.5, 8.4) });
              S.pill("next input: the true answer", 600, 745, { size: 42, fill: P.ink, q: S.q("d", 0.5, 2) });
            }
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A graph becomes a list of nodes, and each node has a list of yes and no",
            "One network runs over the nodes, a second one over the edges",
            "Use chances, not fixed answers. Train with the true answers",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A graph becomes a list of nodes, and each node has a list of yes and no. [b]One network runs over the nodes, and a second one over the edges. [c]Use chances, not fixed answers, and train with the true answers.",
          ],
        },
      ],
    };
  })(),
);
