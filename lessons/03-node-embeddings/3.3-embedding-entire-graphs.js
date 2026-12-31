LESSON(
  (() => {
    const G = { a: [230, 340, ""], b: [440, 300, ""], c: [330, 520, ""], d: [560, 500, ""], e: [430, 700, ""] },
      GE = "a-b a-c b-c b-d c-d c-e d-e",
      NV = { a: [0.6, 0.2, -0.3], b: [0.4, 0.8, 0.1], c: [0.7, 0.5, -0.2], d: [0.2, 0.6, 0.5], e: [0.1, 0.4, 0.4] };
    return {
      id: "3.3",
      tex: {
        m: "\\t1{m}\\;=\\;\\frac{2}{\\t3{\\varepsilon}^2}\\,\\Big(\\log\\big(2^{\\t2{\\eta}}-2\\big)\\;-\\;\\log\\t4{\\delta}\\Big)",
        s: "\\t1{z_G}\\;\\t2{=}\\;\\mathop{\\t3{\\sum}}\\limits_{\\t4{v\\in G}}\\;\\t5{z_v}",
      },
      symbols: [
        { tex: "z_G", col: "#7A45E6", say: "z sub G", mean: "the embedding of the whole graph: one list of numbers" },
        { tex: "z_v", col: "#E0480E", say: "z sub v", mean: "the embedding of one node v" },
        { tex: "v\\in G", col: "#2456F5", say: "v in G", mean: "every node v of the graph G" },
        { tex: "\\sum", col: "#D42A68", say: "sum", mean: "add them all up" },
        { tex: "\\eta", col: "#2456F5", say: "eta", mean: "how many different patterns there are" },
        { tex: "\\varepsilon", col: "#E0480E", say: "epsilon", mean: "the error we accept" },
        { tex: "\\delta", col: "#7A45E6", say: "delta", mean: "the chance that the error is larger than that" },
      ],
      scenes: [
        {
          name: "One list for a whole graph",
          bg: "orange",
          open: { n: "3.3", t: "Embed a|*whole graph*", sub: "From many nodes to one list of numbers", size: 112 },
          dot: [980, 725, 0.8],
          chips: [["b", "graph embedding", "one list of numbers for a whole graph"]],
          say: [
            "We can turn a node into numbers. But sometimes the question is about the whole graph. [a]Is this molecule poisonous? [b]Then we need one list of numbers for all of it. Here are three ways to get it.",
          ],
          draw(S) {
            const { P } = S,
              a = S.sC(1160, 330, 140, 6),
              b = S.sBox(1420, 330, 110, 360, 6);
            S.arrow(a, b, S.q("b", 0.5, 0.4));
            S.circ(1160, 330, 140 * S.back(S.q(1, 0.5, 0.7)), P.cream, P.ink, 6);
            S.ico("mol", 1160, 330, 90, { q: S.q(1, 0.5, 0.8) });
            S.vec([0.7, 0.3, 0.9, 0.5, 0.2, 0.6], 1420, 330, { w: 100, h: 60, q: S.q("b", 0.5, 0.8), col: P.lilac });
            S.pill("poisonous?", 1170, 520, { size: 42, fill: P.ink, q: S.q("a", 0.5, 0.3) });
          },
        },
        {
          name: "Way 1: add them up",
          bg: "paper",
          t: [[1, "Way 1: *add up* the nodes"]],
          card: [760, 215, 750, 590, "a"],
          dot: [660, 300, 0.55],
          chips: [["b", "sum pooling", "adding up the lists of all nodes to get one list"]],
          say: [
            "The first way is very simple. [a]Make an embedding for every node, as before. [b]Then add them all up, or take the average.",
            "It sounds too easy, but it works surprisingly well for molecules. Lesson eight point two shows a smarter version, that adds up group by group.",
            "[c]In symbols: {*z* sub *G*|z sub G} is the sum of {*z* sub *v*|z sub v}, over every node {*v*|v} in the graph.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("b", 1.2, 0.4),
              Y = S.lerp(510, 390, S.q("c", 0.6)),
              ks = "abcde".split(""),
              sum = [2, 2.5, 0.5].map((v) => v / 2.6);
            S.net(G, GE, { r: 58, col: P.yellow });
            ks.forEach((k, i) => {
              const e = S.q("a", 0.5, 0.4 + i * 0.18),
                x0 = 850 + i * 115,
                x = S.lerp(x0, 1080, u);
              S.fade(1 - S.cl((u - 0.75) * 5), () => S.vec(NV[k], x, Y, { w: 70, h: 74, q: e }));
            });
            S.vec(sum, 1080, Y, { w: 92, h: 92, q: S.q("b", 0.5, 1.4), col: P.lilac });
            S.pill("the whole graph", 1310, Y, { size: 36, fill: P.ml, q: S.q("b", 0.5, 2) });
            if (S.on("c"))
              S.eq("s", 1130, 665, S.fitz("s", 560, 190), {
                cols: { 1: P.ml, 3: P.mp, 4: P.mb, 5: P.mo },
                q: (k) => S.q("c", 0.5, 0.3 + k * 0.35),
              });
          },
        },
        {
          name: "Way 2: a virtual node",
          bg: "yellow",
          t: "Way 2: one *extra* node",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [["w1", "virtual node", "an extra node that is joined to every node of the graph"]],
          say: [
            "The second way: add one extra node, [a]and connect it to every node of the graph. [w1]We call it a virtual node.",
            "[b]Now train node embeddings as usual. The extra node is in touch with everyone, so its embedding describes the whole graph. [c]You can also connect it to only a part, to describe that part.",
          ],
          draw(S) {
            const { P } = S,
              N = {};
            for (const k in G) N[k] = [G[k][0] + 20, G[k][1], ""];
            N.x = [900, 500, ""];
            const q = S.q("a", 0.5);
            S.net(N, GE + " x~a x~b x~c x~d x~e", {
              r: 54,
              bend: { "x~a": -0.18, "x~b": -0.12, "x~c": 0.08, "x~e": 0.1 },
              rr: { x: 72 },
              q: (k, i) => (k === "x" ? S.q(1, 0.5, 2) : S.q(1, 0.5, 0.4 + i * 0.06)),
              eq: (e, i) => (e[0] === "x" ? S.q("a", 0.5, 0.2 + (i - 7) * 0.15) : S.q(1, 0.4, 0.7 + i * 0.04)),
              col: (k) => (k === "x" ? P.orange : P.yellow),
              hl: { "x~a": 1, "x~b": 1, "x~c": 1, "x~d": 1, "x~e": 1 },
              pk: ["a", "b", "c", "d", "e"].map((k, i) => [k + "-x", "b", 0.5 + i * 0.2]),
            });
            S.vec([0.7, 0.3, 0.9, 0.5], 1190, 500, { w: 90, h: 70, q: S.q("b", 0.5, 2.4), col: P.lilac });
            S.link(S.sC(900, 500, 72, 6), S.sBox(1190, 500, 90, 280, 6), { arrow: 1, q: S.q("b", 0.5, 2.1), w: 8 });
          },
        },
        {
          name: "Way 3: forget the names",
          bg: "lilac",
          t: "Way 3: walks *without names*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "anonymous walk", "a walk that only notes when each place was first seen"]],
          say: [
            "The third way uses random walks again, with a twist. [a]Say a walk visits A, B, C, B, C.",
            "[b]Now forget the names. Only write down when you first saw each place. [c]A is the first new place, so one. B is two. C is three. Then B again, which is two, and C again, which is three. [d]One, two, three, two, three. [w1]This is an anonymous walk.",
            "[e]Another walk, C, D, B, D, B, gives exactly the same pattern. So the pattern describes the shape of the graph, and not who lives there.",
          ],
          draw(S) {
            const { P } = S,
              C = { A: P.yellow, B: P.sky, C: P.pink, D: P.lilac },
              row = (W, D, y, cue, d2) => {
                const s = W.map((k, i) => S.sC(250 + i * 210, y, 58, 6));
                for (let i = 0; i < 4; i++)
                  S.link(s[i], s[i + 1], { arrow: 1, q: S.q(cue, 0.4, 0.5 + i * 0.45), w: 8 });
                W.forEach((k, i) => {
                  const f = S.q(d2[0], 0.45, d2[1] + i * d2[2]);
                  S.at(
                    250 + i * 210,
                    y,
                    () => {
                      S.circ(0, 0, 58, S.mix(C[k], P.orange, f), P.ink, 6);
                      S.flip(
                        [
                          [1, k],
                          [[d2[0], d2[1] + i * d2[2]], D[i]],
                        ],
                        (t) => S.txt(t, 0, 0, { size: 54, f: S.F.h, col: t === k ? P.ink : P.white }),
                      );
                    },
                    { k: S.back(S.q(cue, 0.4, 0.3 + i * 0.45)) },
                  );
                });
              };
            const Y = S.lerp(460, 360, S.q("e", 0.6));
            row(["A", "B", "C", "B", "C"], ["1", "2", "3", "2", "3"], Y, "a", ["c", 0.3, 1.6]);
            S.pill("1 2 3 2 3", 670, Y + 115, { size: 44, fill: P.ink, q: S.q("d", 0.5, 0.2) });
            if (S.on("e")) row(["C", "D", "B", "D", "B"], ["1", "2", "3", "2", "3"], 600, "e", ["e", 3.4, 0.25]);
            S.pill("same pattern", 670, 720, { size: 44, fill: P.ml, q: S.q("e", 0.5, 5) });
          },
        },
        {
          name: "Count the patterns",
          bg: "blue",
          t: "A graph as a *mix of patterns*",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          say: [
            "Now take many walks, and count each pattern. [a]With three stops, there are only five patterns. [b]The share of each pattern becomes one number. Those five numbers describe the graph.",
            "[c]Longer walks see more, but the patterns explode. With seven stops, there are eight hundred seventy seven. [d]To estimate all those shares well, you need about one hundred twenty two thousand five hundred walks.",
          ],
          draw(S) {
            const { P } = S;
            const w = S.win(1, ["c", 0.3]);
            if (w > 0)
              S.fade(w, () => {
                const T = [
                  ["1 1 1", 0.06, P.orange],
                  ["1 1 2", 0.12, P.yellow],
                  ["1 2 1", 0.27, P.pink],
                  ["1 2 2", 0.15, P.lilac],
                  ["1 2 3", 0.4, P.sky],
                ];
                S.bars(T, 690, 690, 1000, 330, { max: 0.4, q: (i) => S.q("b", 0.8, 0.2 + i * 0.15) });
                S.pill("5 patterns", 690, 275, { size: 44, fill: P.ink, q: S.q("a", 0.5, 1) });
              });
            if (S.on("c")) {
              S.lab("3 stops", 330, 400, { size: 46, col: P.mg, q: S.q("c", 0.4, 0.2) });
              S.lab("5", 330, 520, { size: 120, q: S.q("c", 0.4, 0.3) });
              S.link(
                { x: 330, y: 520, w: 220, h: 120, rad: 20 },
                { x: 850, y: 520, w: 420, h: 160, rad: 20 },
                { arrow: 1, q: S.q("c", 0.6, 2), w: 9 },
              );
              S.lab("7 stops", 850, 400, { size: 46, col: P.mg, q: S.q("c", 0.4, 2.2) });
              if (S.on("c", 2.2))
                S.lab(S.count(5, 877, "c", 1.6, 2.4), 850, 520, { size: 150, col: P.mo, q: S.q("c", 0.4, 2.3) });
              S.pill("about 122,500 walks needed", 700, 710, { size: 46, fill: P.ink, q: S.q("d", 0.5, 1) });
            }
          },
        },
        {
          name: "How many walks?",
          bg: "yellow",
          t: "How *many* walks?",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "Where does that number come from? There is a formula. [a]{*m*|m} is how many walks we need. [b]Eta is the number of patterns: eight hundred seventy seven.",
            "[c]Epsilon is the error we accept. Say, one tenth. [d]Delta is the chance that the error is larger than that. Say, one in a hundred.",
            "[e]Put in the numbers, and out come about one hundred twenty two thousand five hundred walks. A smaller error costs a lot. Half the error needs four times the walks.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("e", 0.7);
            S.read("m", {
              x: 780,
              y: S.lerp(445, 340, u),
              z: S.lerp(140, 105, u),
              b: 1480,
              cols: { 1: P.ink, 2: P.mb, 3: P.mo, 4: P.ml },
              ly: S.lerp(700, 500, u),
              st: [
                ["a", [1], "how many walks", P.ink],
                ["b", [2], "patterns: 877", P.blue],
                ["c", [3], "error: 0.1", P.orange],
                ["d", [4], "chance of more: 0.01", P.ml],
                ["e", null],
              ],
            });
            S.lab("200 × (607.9 + 4.6) ≈ 122,500", 760, 590, { size: 60, q: S.q("e", 0.5, 1) });
            S.pill("half the error = 4 times the walks", 760, 720, { size: 42, fill: P.orange, q: S.q("e", 0.5, 7) });
          },
        },
        {
          name: "Or learn the patterns",
          bg: "lilac",
          t: "Or *learn* the patterns",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["c", "walk embedding", "a learned list of numbers for one walk pattern"]],
          say: [
            "Counting is not the only way. We can also learn. [a]Give the whole graph one list of numbers, {*z* sub *G*|z sub G}. [c]And give each pattern a list of its own.",
            "[b]Then play a guessing game. Start several walks at the same node, and hide one of them. From the other walks, and from the list of the graph, guess the hidden pattern.",
            "[d]Train all the lists until the guesses are good. In the end, {*z* sub *G*|z sub G} tells you what is special about this graph.",
          ],
          draw(S) {
            const { P } = S,
              W = ["1 2 3 2", "1 2 1 2", "1 2 3 1"],
              m = S.sBox(800, 500, 230, 170, 6),
              o = S.sBox(1180, 500, 250, 100, 6);
            W.forEach((w, i) => {
              const q = S.q("c", 0.5, 0.2 + i * 0.25),
                b = S.block(w, 300, 440 + i * 130, 230, 92, { q, size: 40, col: "#FFE9A8" });
              S.vec([0.8, 0.3, 0.6], 480, 440 + i * 130, { w: 34, h: 30, q, col: P.blue });
              S.arrow(S.sBox(480, b.y, 40, 90, 6), m, S.q("b", 0.5, 2 + i * 0.2));
            });
            S.arrow(S.sBox(800, 295, 220, 60, 6), m, S.q("b", 0.5, 2.8));
            S.vec([0.9, 0.4, 0.7, 0.2], 800, 295, { dir: "h", w: 55, h: 60, q: S.q("a", 0.5, 0.2) });
            S.pill("z of the graph", 1085, 295, { size: 34, fill: P.orange, q: S.q("a", 0.5, 0.5) });
            S.arrow(m, o, S.q("b", 0.5, 4.2));
            S.mach("guess", 800, 500, 230, 170, { q: S.q(1, 0.5, 0.8) });
            S.flip(
              [
                ["b", "?"],
                [["d", 0.6], "1 2 3 3"],
              ],
              (v) =>
                S.block(v, 1180, 500, 250, 100, {
                  q: S.q("b", 0.5, 4.4),
                  size: 44,
                  col: S.mix(P.white, P.yellow, S.q("d", 0.5, 1)),
                }),
            );
            S.lab("the hidden walk", 1180, 595, { size: 34, q: S.q("b", 0.5, 4.8) });
          },
        },
        {
          name: "What to do with it",
          bg: "pink",
          t: "Now *use* the numbers",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "node classification", "giving each node a label"],
            ["w2", "concatenate", "put two lists one after the other, to make one longer list"],
            ["w3", "Hadamard product", "multiply two lists number by number, without adding up"],
            ["w4", "graph classification", "giving a whole graph a label"],
          ],
          say: [
            "Once you have the lists, how do you use them? [a]For nodes, find groups of points, or train a simple model to label each point. [w1]That is node classification.",
            "[b]For a link, combine two lists into one. [w2]You can put them side by side, which is called concatenating. [w3]You can multiply them number by number, which is called the Hadamard product. Or add them, or measure how far apart they are.",
            "[c]For a graph, feed its one list to a classifier: poisonous, or not. [w4]That is graph classification.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "nodes",
                  "find groups, give labels",
                  P.white,
                  () => {
                    [
                      [-120, -60],
                      [-70, -90],
                      [-90, -20],
                      [-140, -5],
                    ].forEach((p) => S.circ(...p, 24, P.orange, P.ink, 5));
                    [
                      [80, 40],
                      [130, 70],
                      [60, 95],
                      [140, 10],
                    ].forEach((p) => S.circ(...p, 24, P.blue, P.ink, 5));
                    S.poly(
                      [
                        [-140, 100],
                        [130, -90],
                      ],
                      { w: 7, dash: [4, 18], col: P.mg },
                    );
                  },
                ],
                [
                  "b",
                  "links",
                  "combine two lists",
                  P.white,
                  () => {
                    S.vec([0.9, 0.2, 0.6], -130, 0, { w: 62, h: 62 });
                    S.lab("+", -70, 0, { size: 60 });
                    S.vec([0.8, 0.1, 0.7], -10, 0, { w: 62, h: 62, col: P.blue });
                    S.arrow({ x: -10, y: 0, w: 70, h: 186, rad: 10 }, { x: 130, y: 0, w: 90, h: 90, rad: 20 }, 1, {
                      w: 7,
                    });
                    S.pill("?", 130, 0, { size: 50 });
                  },
                ],
                [
                  "c",
                  "graphs",
                  "poisonous, or not?",
                  P.white,
                  () => {
                    S.vec([0.7, 0.3, 0.9], -110, 0, { w: 70, h: 66, col: P.lilac });
                    S.arrow({ x: -110, y: 0, w: 76, h: 200, rad: 10 }, { x: 90, y: 0, w: 130, h: 130, rad: 60 }, 1, {
                      w: 7,
                    });
                    S.ico("flask", 95, 0, 66);
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Add up the node lists: simple, and it works well",
            "Or add one virtual node that touches every node",
            "Or count anonymous walks: patterns without names",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three ways to embed a whole graph. [a]Add up the lists of all its nodes. It is simple, and works well. [b]Or add one virtual node that touches everyone. [c]Or count anonymous walks, which are patterns without names.",
          ],
        },
      ],
    };
  })(),
);
