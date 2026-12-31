LESSON(
  (() => {
    return {
      id: "9.2",
      tex: {
        f: "\\t1{f(S)}\\;\\t2{=}\\;\\t3{\\Phi}\\Big(\\mathop{\\t4{\\sum}}\\limits_{\\t4{x\\in S}}\\;\\t5{\\phi(x)}\\Big)",
        g: "\\t1{h_v^{(l+1)}}\\t2{=}\\t3{\\mathrm{MLP}}\\Big(\\t4{(1+\\epsilon)}\\,\\t5{h_v^{(l)}}\\;\\t2{+}\\mathop{\\t6{\\sum}}\\limits_{\\t6{u\\in N(v)}}\\t7{h_u^{(l)}}\\Big)",
      },
      symbols: [
        { tex: "S", col: "#D42A68", say: "S", mean: "a bag of messages, where repeats count" },
        { tex: "\\phi", col: "#2456F5", say: "small phi", mean: "a small network used on each message, before adding" },
        { tex: "\\Phi", col: "#7A45E6", say: "big phi", mean: "another small network, used after adding" },
        { tex: "\\mathrm{MLP}", col: "#7A45E6", say: "M L P", mean: "a small ordinary network with a few layers" },
        {
          tex: "\\epsilon",
          col: "#AD6500",
          say: "epsilon",
          mean: "a small number, often learned, that marks the node itself",
        },
        {
          tex: "h_v^{(l)}",
          col: "#E0480E",
          say: "h of v, at layer l",
          mean: "the numbers that node v holds after layer l",
        },
      ],
      scenes: [
        {
          name: "Build the strongest one",
          bg: "blue",
          open: { n: "9.2", t: "The strongest|*GNN*", sub: "How to never lose information", size: 130 },
          dot: [985, 720, 0.8],
          say: [
            "The average forgets how many there were. The maximum forgets even more. [a]So which way of combining never forgets? [b]The plain sum. Today we build the strongest graph neural network from it.",
          ],
          draw(S) {
            const { P } = S;
            ["maximum", "average", "sum"].forEach((t, i) => {
              const h = [170, 290, 420][i],
                q = i < 2 ? S.q(1, 0.6, 0.6 + i * 0.3) : S.q("b", 0.6, 0.2);
              if (q <= 0) return;
              const x = 1110 + i * 160;
              S.rr(x - 65, 700 - h * S.out(q), 130, h * S.out(q), 18);
              S.fill([P.pink, P.lilac, P.yellow][i], P.ink, 6);
              S.lab(t, x, 742, { size: 34, col: P.cream, q });
            });
          },
        },
        {
          name: "The sum remembers",
          bg: "yellow",
          t: "The *sum* remembers",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "sum pooling", "add up the messages: keeps every count"]],
          say: [
            "Here are the two bags that fooled us before. [a]One yellow and one blue: [w1]the sum is one, one. [b]Two yellow and two blue: the sum is two, two. Now they are different!",
            "[c]It works because every color has its own place. The sum simply counts how many there are of each. From the counts, you can rebuild the whole bag.",
            "[d]So here is the ranking. The sum sees the most, then the average, and then the maximum.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["YB", "a", 330, ["1", "1"]],
              ["YYBB", "b", 600, ["2", "2"]],
            ].forEach(([l, c, y, n], i) => {
              const B = S.sBox(330, y, 240, 190, 6);
              S.at(
                330,
                y,
                () => {
                  S.rr(-120, -95, 240, 190, 34);
                  S.fill("#F6F2FF", P.ink, 6);
                },
                { k: S.back(S.q(1, 0.5, 0.4 + i * 0.3)) },
              );
              l.split("").forEach((k, j) => {
                const m = l.length;
                S.circ(
                  330 + (j % 2 ? 42 : -42),
                  y + (m > 2 ? (j < 2 ? -42 : 42) : 0),
                  36 * S.back(S.q(1, 0.4, 0.8 + i * 0.3 + j * 0.1)),
                  k === "Y" ? P.yellow : P.blue,
                  P.ink,
                  6,
                );
              });
              S.mach("sum", 690, y, 230, 130, { q: S.q(1, 0.5, 1.2 + i * 0.2) });
              const M = S.sBox(690, y, 230, 130, 6);
              S.arrow(B, M, S.q(c, 0.5, 0.3));
              S.arrow(M, S.sBox(1000, y, 200, 90, 6), S.q(c, 0.5, 1.8));
              S.cell(n[0], 950, y, 96, 96, { size: 50, hot: 1, hcol: P.yellow, q: S.q(c, 0.4, 2.2) });
              S.cell(n[1], 1050, y, 96, 96, { size: 50, hot: 1, hcol: P.blue, col: P.white, q: S.q(c, 0.4, 2.4) });
            });
            S.pill("sum > average > maximum", 760, 752, { size: 44, fill: P.ink, q: S.q("d", 0.5, 1) });
            S.pill("different!", 1300, 465, { size: 50, fill: P.blue, q: S.q("b", 0.5, 4) });
          },
        },
        {
          name: "The general recipe",
          bg: "blue",
          t: "It works for *anything*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "multi-layer perceptron (MLP)", "a few layers with bends in between"],
            [
              "w2",
              "universal approximation theorem",
              "a network with enough units can copy any smooth function closely",
            ],
          ],
          say: [
            "Real messages are not neat colors. But there is a theorem. Any function of a bag that loses nothing can be written like this. [a]First change each message with a function, small phi. Think of it as giving each kind of message its own place. [b]Then add them up. [c]Then change the result once more, with big Phi.",
            "[d]We do not know the best small phi and big Phi. [w1]So we let two small neural networks learn them. A network with enough units can come as close as we like. [w2]That is called the universal approximation theorem. In practice, one hundred to five hundred units are usually enough.",
          ],
          draw(S) {
            const { P } = S;
            S.read("f", {
              x: 750,
              y: 440,
              z: 170,
              ly: 660,
              cols: { 1: P.mo, 3: P.ml, 4: P.mp, 5: P.mb },
              st: [
                ["a", [5], "give each kind its place", P.blue],
                ["b", [4], "add them up", P.mp],
                ["c", [3], "change it once more", P.ml],
                ["d", [3, 5], "learned by small networks", P.ink],
              ],
            });
          },
        },
        {
          name: "GIN",
          bg: "lilac",
          t: "The network is called *GIN*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "GIN", "graph isomorphism network: sum the neighbors, add yourself, then an MLP"],
            ["w2", "ε (epsilon)", "a small learned number that marks the node's own message"],
          ],
          say: [
            "Put it into a layer, and you get the graph isomorphism network, [w1]called GIN. [a]Add up the numbers of all the neighbors. [b]Add your own numbers, a little stronger, [w2]by one plus epsilon. That way, the network can tell yourself from your neighbors. [c]Then a small network, an M L P, mixes it all.",
            "That is the whole recipe. It is as simple as GCN, with a sum in place of the average.",
          ],
          draw(S) {
            const { P } = S;
            S.read("g", {
              x: 790,
              y: 440,
              z: 112,
              a: 125,
              b: 1475,
              ly: 645,
              cols: { 1: P.mo, 3: P.ml, 4: P.my, 5: P.mo, 6: P.mb, 7: P.mb },
              st: [
                ["a", [6, 7], "add the neighbors", P.blue],
                ["b", [4, 5], "myself, a little stronger", P.orange],
                ["c", [3], "a small network", P.ml],
              ],
            });
          },
        },
        {
          name: "One step by hand",
          bg: "pink",
          t: "One step, *by hand*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "With numbers. [a]The three neighbors hold one zero, zero one, and one one. The sum is two, two. [b]Our node holds two and zero. Take epsilon as one half. Then one point five times two is three, and one point five times zero is zero. [c]Together: five, and two. This goes into the small network.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["1", "0"],
              ["0", "1"],
              ["1", "1"],
            ].forEach((v, i) => {
              const y = 330 + i * 140;
              S.circ(190, y, 42 * S.back(S.q(1, 0.4, 0.4 + i * 0.12)), P.sky, P.ink, 6);
              S.vec([0.2, 0.2], 320, y, {
                dir: "h",
                w: 74,
                h: 74,
                num: v,
                size: 38,
                col: P.sky,
                q: S.q("a", 0.4, 0.8 + i * 0.8),
              });
            });
            S.link({ x: 320, y: 470, w: 160, h: 360, rad: 20 }, S.sBox(600, 470, 164, 82, 6), {
              arrow: 1,
              w: 8,
              q: S.q("a", 0.5, 3.6),
            });
            S.vec([0.4, 0.4], 600, 470, {
              dir: "h",
              w: 80,
              h: 80,
              num: ["2", "2"],
              size: 42,
              col: P.blue,
              q: S.q("a", 0.5, 4.2),
            });
            S.lab("sum", 600, 555, { size: 34, col: P.mg, q: S.q("a", 0.4, 4.4) });
            S.lab("+", 735, 470, { size: 70, q: S.q("b", 0.4, 0.4) });
            S.vec([0.4, 0.4], 870, 470, {
              dir: "h",
              w: 80,
              h: 80,
              num: ["3", "0"],
              size: 42,
              col: P.orange,
              q: S.q("b", 0.5, 5),
            });
            S.flip(
              [
                ["b", "(2, 0)"],
                [["b", 4], "1.5 × (2, 0)"],
              ],
              (t) => S.lab(t, 870, 555, { size: 34, col: P.mg, q: S.q("b", 0.4, 0.8) }),
            );
            S.lab("=", 1005, 470, { size: 70, q: S.q("c", 0.4) });
            S.vec([0.6, 0.4], 1140, 470, {
              dir: "h",
              w: 80,
              h: 80,
              num: ["5", "2"],
              size: 42,
              col: P.yellow,
              q: S.q("c", 0.5, 0.3),
            });
            S.arrow(S.sBox(1140, 470, 164, 82, 6), { x: 1360, y: 470, w: 150, h: 110, rad: 26 }, S.q("c", 0.5, 1.8));
            S.mach("MLP", 1360, 470, 150, 110, { gear: 0, q: S.q("c", 0.5, 2), size: 44 });
          },
        },
        {
          name: "An old friend",
          bg: "paper",
          t: [[1, "We have *seen this before*"]],
          card: [860, 225, 640, 570],
          dot: [760, 740, 0.62],
          chips: [["w1", "WL color refinement", "the coloring test of Weisfeiler and Lehman"]],
          say: [
            "Does this look familiar? [w1]In lesson two point three, we colored graphs. A node takes its own color, and the bag of colors around it, and turns them into a new color.",
            "[a]GIN does the same, but it learns the coloring. The colors become lists of numbers, so similar neighborhoods can get similar embeddings. [b]And GIN is exactly as strong as that coloring. If the coloring can tell two graphs apart, GIN can too. If not, then no network that passes messages like this can do it.",
          ],
          draw(S) {
            const { P } = S,
              W = [P.yellow, P.orange, P.lilac, P.sky, P.pink],
              n = Math.min(2, Math.floor(Math.max(0, S.e(1, 2)) / 2.6)),
              f = S.cl((Math.max(0, S.e(1, 2)) / 2.6 - n) * 4),
              C = [
                { a: 0, b: 0, c: 0, d: 0, e: 0 },
                { a: 1, b: 1, c: 2, d: 1, e: 3 },
                { a: 1, b: 1, c: 2, d: 4, e: 3 },
              ];
            const cc = (k) => S.mix(W[C[Math.max(0, n - 1)][k]], W[C[n][k]], n ? f : 1);
            S.net(
              { a: [250, 340, ""], b: [250, 620, ""], c: [450, 480, ""], d: [640, 360, ""], e: [740, 560, ""] },
              "a-b a-c b-c c-d d-e",
              { r: 62, col: cc },
            );
            [
              ["colors", "learned numbers"],
              ["a fixed table", "a small network"],
              ["the same power", "the same power"],
            ].forEach((r, i) => {
              const y = 350 + i * 130;
              S.pill(r[0], 1020, y, { size: 30, fill: P.sky, q: S.q("a", 0.4, 0.4 + i * 1.2 + (i > 1 ? 4 : 0)) });
              S.pill(r[1], 1325, y, { size: 32, q: S.q("a", 0.4, 0.8 + i * 1.2 + (i > 1 ? 4 : 0)) });
            });
            S.lab("coloring", 1010, 270, { size: 36, q: S.q("a", 0.4) });
            S.lab("GIN", 1325, 270, { size: 36, q: S.q("a", 0.4, 0.2) });
          },
        },
        {
          name: "Is it enough?",
          bg: "blue",
          t: "Is that *enough?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "WL test", "color both graphs and compare: different colors mean different graphs"]],
          say: [
            "For most real graphs, yes. [w1]The coloring test tells nearly all of them apart.",
            "[a]But some simple shapes fool it. A ring of six, and two rings of three: every node has two neighbors, and all the trees look the same. So the network cannot count circles. [b]In lecture sixteen, we make the network even stronger.",
          ],
          draw(S) {
            const { P } = S,
              ring = (x, y, r, n, id, q) => {
                const N = {},
                  E = [];
                for (let i = 0; i < n; i++) {
                  const a = -S.PI / 2 + (i * S.PI * 2) / n;
                  N["p" + i] = [x + Math.cos(a) * r, y + Math.sin(a) * r, ""];
                  E.push("p" + i + "-p" + ((i + 1) % n));
                }
                S.net(N, E.join(" "), {
                  r: 40,
                  id,
                  col: P.yellow,
                  q: (k, i) => S.q("a", 0.4, q + i * 0.06),
                  eq: (e, i) => S.q("a", 0.4, q + 0.5 + i * 0.05),
                });
              };
            ring(370, 480, 185, 6, "h", 0.2);
            ring(790, 480, 125, 3, "t1", 1.8);
            ring(1110, 480, 125, 3, "t2", 2.2);
            S.pill("GIN gives the same answer", 740, 740, { size: 42, fill: P.mp, q: S.q("a", 0.5, 5) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "The sum keeps every count, so nothing is lost",
            "GIN: sum the neighbors, add yourself, then a small network",
            "No network that only passes messages this way is stronger",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]The sum keeps every count, so nothing is lost. [b]GIN sums the neighbors, adds yourself, and then uses a small network. [c]And no network that only passes messages in this way is stronger.",
          ],
        },
      ],
    };
  })(),
);
