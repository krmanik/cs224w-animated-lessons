LESSON(
  (() => {
    const st = (S, cue, x, y, t, c, d = 0.2, o = {}) =>
      S.vec(
        t.map(() => 0.25),
        x,
        y,
        { w: 80, h: 80, num: t, size: 38, q: S.q(cue, 0.45, d), col: c, ...o },
      );
    return {
      id: "7.2",
      tex: {
        e: "\\t1{e_{vu}}\\;\\t2{=}\\;\\t3{\\mathrm{Linear}}\\Big(\\t4{\\mathrm{CONCAT}}\\big(\\t5{W h_v},\\;\\t6{W h_u}\\big)\\Big)",

        m: "\\t1{m_u}\\;\\t2{=}\\;\\t3{W}\\,\\t4{h_u}\\qquad\\qquad\\t5{h_v}\\;\\t2{=}\\;\\t6{\\sigma}\\big(\\t7{\\mathrm{AGG}}\\{\\t1{m_u}\\}\\big)",
        s: "\\t1{h_v}\\;\\t2{=}\\;\\t3{\\sigma}\\big(\\t4{W}\\cdot\\t5{\\mathrm{CONCAT}}(\\t6{h_v},\\,\\t7{\\mathrm{AGG}\\{h_u\\}})\\big)",
        a: "\\t1{\\alpha_{vu}}\\;\\t2{=}\\;\\frac{\\t3{\\exp(e_{vu})}}{\\t4{\\sum_{k\\in N(v)}\\exp(e_{vk})}}",
        g: "\\t1{h_v}\\;\\t2{=}\\;\\t3{\\sigma}\\Big(\\mathop{\\t4{\\sum}}\\limits_{\\t4{u\\in N(v)}}\\t5{\\alpha_{vu}}\\,\\t6{W}\\,\\t7{h_u}\\Big)",
      },
      symbols: [
        { tex: "h_u", col: "#2456F5", say: "h sub u", mean: "the numbers that neighbor u holds now" },
        { tex: "m_u", col: "#E0480E", say: "m sub u", mean: "the message that u sends" },
        { tex: "W", col: "#7A45E6", say: "W", mean: "a table of trained numbers, the same for every node" },
        {
          tex: "\\mathrm{AGG}",
          col: "#D42A68",
          say: "aggregation",
          mean: "squeeze many messages into one: sum, average or maximum",
        },
        {
          tex: "\\mathrm{CONCAT}",
          col: "#D42A68",
          say: "concatenate",
          mean: "put two lists of numbers one after the other",
        },
        { tex: "e_{vu}", col: "#2456F5", say: "e of v and u", mean: "a raw score: how much v cares about u" },
        {
          tex: "\\alpha_{vu}",
          col: "#E0480E",
          say: "alpha of v and u",
          mean: "the share of attention that v gives to u",
        },
        { tex: "\\sigma", col: "#AD6500", say: "sigma", mean: "the bend, such as ReLU" },
      ],
      scenes: [
        {
          name: "Open the box",
          bg: "orange",
          open: { n: "7.2", t: "Inside|*one layer*", sub: "GCN, GraphSAGE and GAT, side by side", size: 130 },
          dot: [985, 720, 0.8],
          say: [
            "Today we open the box. What exactly happens inside one layer of a graph neural network? [a]We build it from two simple steps. Then three famous designs will look easy: GCN, GraphSAGE, and GAT.",
          ],
          draw(S) {
            const { P } = S,
              o = S.io(S.e("a", 0.3) / 1);
            ["GCN", "GraphSAGE", "GAT"].forEach((t, i) =>
              S.pill(t, 1290, S.lerp(560, 260 + i * 95, S.back(S.q("a", 0.6, 0.7 + i * 0.35))), {
                size: 54,
                fill: [P.yellow, P.pink, P.lilac][i],
                q: S.q("a", 0.4, 0.7 + i * 0.35),
              }),
            );
            S.rr(1110, 530, 360, 210, 30);
            S.fill(P.lilac, P.ink, 7);
            S.txt("layer", 1290, 640, { size: 58, f: S.F.h });
            S.at(
              1110,
              530,
              () => {
                S.rr(0, -52, 360, 56, 18);
                S.fill("#CDBBFF", P.ink, 7);
              },
              { rot: -o * 1.8 },
            );
          },
        },
        {
          name: "Two steps",
          bg: "blue",
          t: "Step 1: *message.* Step 2: *aggregate.*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "message", "what a neighbor sends: its numbers times a table of weights"],
            ["w2", "aggregation", "one list made from all the messages, by sum, average or maximum"],
            ["c", "activation", "the bend at the end of a layer, such as ReLU"],
          ],
          say: [
            "Here are the two steps in symbols. [a]Neighbor {*u*|u} has some numbers, {*h*|h}. It multiplies them by a trained table, {*W*|W}. [w1]That is its message, {*m*|m}.",
            "[b]Then node {*v*|v} [w2]squeezes all the messages into one. It can add them, average them, or take the biggest. The order never matters, so the names of the nodes do not matter either. [c]A bend, sigma, comes at the end.",
          ],
          draw(S) {
            const { P } = S;
            S.read("m", {
              x: 800,
              y: 440,
              z: 120,
              a: 125,
              b: 1480,
              ly: 620,
              cols: { 1: P.mo, 3: P.ml, 4: P.mb, 5: P.mo, 6: P.my, 7: P.mp },
              st: [
                ["a", [1, 3, 4], "what neighbor u sends", P.ml],
                ["b", [7], "sum, average or maximum", P.mp],
                ["c", [6], "the bend", P.ink],
              ],
            });
          },
        },
        {
          name: "Do not forget yourself",
          bg: "yellow",
          t: "Do not forget *yourself*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["a", "self-message", "a message from a node to itself, so it keeps what it knew"]],
          say: [
            "One problem. If a node only listens to others, it forgets what it knew. [a]So the node also sends a message to itself, often with its own table of weights. [b]Then it combines both: what the neighbors said, and what it knew already.",
          ],
          draw(S) {
            const { P } = S,
              q = S.q("a", 0.7, 0.3),
              N = { v: [700, 480, "v"], a: [330, 330, ""], b: [300, 520, ""], c: [380, 700, ""] };
            S.net(N, "a>v b>v c>v", {
              r: 52,
              rr: { v: 76 },
              col: { a: P.sky, b: P.sky, c: P.sky, v: P.yellow },
              pk: [0, 1, 2, 3, 4, 5].flatMap((r) =>
                ["a", "b", "c"].map((k, i) => [k + ">v", 1, 1.5 + r * 1.7 + i * 0.1, undefined, P.sky]),
              ),
            });
            const p = [];
            for (let i = 0; i <= 30; i++) {
              const a = -2.5 + (i / 30) * 5;
              p.push([830 + Math.cos(a + S.PI) * -1 * 0 + 95 * Math.cos(a), 480 + 70 * Math.sin(a)]);
            }
            S.poly(
              p.map(([x, y]) => [x - 10, y]),
              { col: P.orange, w: 10, q },
            );
            S.pill("neighbors", 1180, 350, { size: 44, fill: P.sky, q: S.q("b", 0.4, 0.8) });
            S.lab("+", 1180, 435, { size: 64, q: S.q("b", 0.4, 1.6) });
            S.pill("myself", 1180, 520, { size: 44, q: S.q("b", 0.4, 2) });
          },
        },
        {
          name: "GCN: a plain average",
          bg: "pink",
          t: "GCN: *a plain average*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "GCN", "graph convolutional network: average the neighbors"]],
          say: [
            "Now the famous designs. [w1]The first is GCN, the graph convolutional network. [a]Every neighbor sends its numbers, divided by the number of neighbors. The node adds them up. So it is simply an average.",
            "[b]Three neighbors hold two and zero, zero and two, four and one. The average is two, and one. Everybody has the same weight: one third.",
          ],
          draw(S) {
            const { P } = S;
            [
              [2, 0],
              [0, 2],
              [4, 1],
            ].forEach((v, i) => {
              const y = 340 + i * 150;
              S.circ(210, y, 46 * S.back(S.q(1, 0.4, 0.4 + i * 0.12)), P.sky, P.ink, 6);
              st(S, 1, 360, y, v, P.yellow, 0.6 + i * 0.12, { dir: "h" });
              S.link(S.sBox(360, y, 160, 80, 6), S.sC(890, 490, 80, 6), {
                arrow: 1,
                w: 8,
                q: S.q("a", 0.5, 0.4 + i * 0.2),
              });
              S.pill("1/3", 620, 340 + i * 150 + (490 - 340 - i * 150) * 0.42, {
                size: 36,
                fill: P.ink,
                q: S.q("a", 0.4, 2.4 + i * 0.2),
              });
            });
            S.circ(890, 490, 80 * S.back(S.q(1, 0.5, 0.7)), P.yellow, P.ink, 6);
            S.txt("v", 890, 490, { size: 60 * S.q(1, 0.5, 0.7) + 0.1, f: S.F.h });
            S.arrow(S.sC(890, 490, 80, 6), S.sBox(1190, 490, 160, 80, 6), S.q("b", 0.4, 4.2));
            st(S, "b", 1190, 490, [2, 1], P.orange, 4.5, { dir: "h" });
          },
        },
        {
          name: "GraphSAGE: keep them apart",
          bg: "blue",
          t: "GraphSAGE: *keep them apart*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "GraphSAGE", "squeeze the neighbors, then put the result next to the node's own numbers"],
            ["w2", "concatenation", "putting two lists one after the other"],
            ["w3", "L2 normalization", "dividing a list by its length, so that the length becomes one"],
          ],
          say: [
            "[w1]The second is GraphSAGE. [a]First, squeeze the neighbors, with an average, a maximum, or something fancier. [b]Then put the result next to the node's own numbers, instead of mixing them. [w2]This is called concatenation. [c]Then multiply by one table, and bend.",
            "[d]There is also an optional extra. [w3]Rescale every result to length one. For example, three and four become zero point six and zero point eight. The direction stays, only the length changes.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("s", {
              x: 800,
              y: S.lerp(440, 330, u),
              z: S.lerp(118, 92, u),
              a: 125,
              b: 1470,
              ly: S.lerp(620, 440, u),
              cols: { 1: P.mo, 3: P.my, 4: P.ml, 5: P.mp, 6: P.mo, 7: P.mb },
              st: [
                ["a", [7], "squeeze the neighbors", P.blue],
                ["b", [5, 6], "put them side by side", P.mp],
                ["c", [3, 4], "one table, then bend", P.ml],
                ["d", null],
              ],
            });
            if (S.on("d")) {
              S.poly(
                [
                  [260, 740],
                  [620, 740],
                ],
                { w: 6, q: S.q("d", 0.5, 0.4) },
              );
              S.poly(
                [
                  [260, 740],
                  [260, 500],
                ],
                { w: 6, q: S.q("d", 0.5, 0.4) },
              );
              const k = S.io(S.e("d", 5) / 1.4),
                L = S.lerp(1, 0.34, k),
                e = [260 + (300 * 0.6 * 1.15 * L) / 0.95, 740 - 300 * 0.8 * L];
              S.link(
                { x: 260, y: 740, w: 2, h: 2, rad: 1 },
                { x: e[0], y: e[1], w: 2, h: 2, rad: 1 },
                { arrow: 1, w: 12, col: P.orange, q: S.q("d", 0.5, 1.2) },
              );
              S.flip(
                [
                  ["d", "(3, 4), length 5"],
                  [["d", 6], "(0.6, 0.8), length 1"],
                ],
                (t) => S.pill(t, 900, 620, { size: 50, fill: P.orange, q: S.q("d", 0.5, 3) }),
              );
            }
          },
        },
        {
          name: "Three ways to squeeze",
          bg: "yellow",
          t: "Three ways to *squeeze*",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "mean", "the average of all messages"],
            ["b", "pool", "a small network for each message, then the largest value at each place"],
            ["c", "LSTM", "a network that reads a sequence step by step"],
          ],
          say: [
            "What does something fancier mean? GraphSAGE offers three ways to squeeze. [a]The mean is just the average.",
            "[b]Pool sends every message through a small network first. Then it takes the largest value at each place.",
            "[c]And an LSTM reads the messages one by one. It was made for sequences, and a sequence has an order. Neighbors do not. So we shuffle them again and again, until the order stops mattering.",
          ],
          draw(S) {
            const { P } = S,
              M = [
                [1, 3],
                [4, 0],
                [1, 3],
              ],
              row = (cue, out, d) => {
                M.forEach((v, i) =>
                  S.vec(
                    v.map((q) => q / 5),
                    -120,
                    -80 + i * 82,
                    { dir: "h", w: 58, h: 60, num: v.map(String), col: P.sky },
                  ),
                );
                S.arrow(S.sBox(-120, 2, 116, 120, 6), S.sBox(120, 2, 124, 66, 6), S.q(cue, 0.5, d));
                S.vec(
                  out.map((q) => q / 5),
                  120,
                  2,
                  { dir: "h", w: 62, h: 66, num: out.map(String), q: S.q(cue, 0.5, d + 0.3) },
                );
              };
            S.side(
              [
                ["a", "Mean", "the average", P.white, () => row("a", [2, 2], 0.8)],
                ["b", "Pool", "small network, then the largest", P.white, () => row("b", [4, 3], 3)],
                [
                  "c",
                  "LSTM",
                  "read one by one, in shuffled order",
                  P.white,
                  () => {
                    const k = Math.floor(Math.max(0, S.e("c", 6) / 1.4)) % 3,
                      f = S.io(S.cl(((Math.max(0, S.e("c", 6)) / 1.4) % 1) * 2));
                    [0, 1, 2].forEach((i) => {
                      const y = (n) => -80 + ((i + n) % 3) * 82;
                      S.vec(
                        M[i].map((q) => q / 5),
                        -130,
                        S.lerp(y(k), y(k + 1), S.e("c", 6) > 0 ? f : 0),
                        { dir: "h", w: 58, h: 60, num: M[i].map(String), col: [P.sky, P.pink, P.yellow][i] },
                      );
                    });
                    S.mach("LSTM", 100, 2, 190, 110, { size: 36 });
                    S.arrow(S.sBox(-130, 2, 116, 120, 6), S.sBox(100, 2, 190, 110, 6), S.q("c", 0.5, 0.8));
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "GAT: pay attention",
          bg: "lilac",
          t: "GAT: *pay attention*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "GAT", "graph attention network: the node learns which neighbors matter"],
            ["b", "attention weight α", "the share of attention that one neighbor gets"],
          ],
          say: [
            "[w1]The third is GAT, the graph attention network. In GCN, all the neighbors count the same. But some neighbors matter more than others.",
            "[a]So a small network looks at the node and one neighbor, and gives a score. Say the scores are two, one, and zero. [b]Softmax turns them into shares: sixty seven percent, twenty four percent, and nine percent. The shares add up to one.",
            "[c]Now the node takes a weighted sum. It listens a lot to the first neighbor, and barely to the last.",
          ],
          draw(S) {
            const { P } = S,
              sh = [0.665, 0.245, 0.09],
              b = S.q("b", 0.8, 0.6),
              N = { v: [720, 490, "v"], a: [260, 330, ""], b: [230, 490, ""], c: [260, 660, ""] };
            ["a", "b", "c"].forEach((k, i) =>
              S.link(S.sC(...N[k].slice(0, 2), 52, 6), S.sC(720, 490, 78, 6), {
                w: S.lerp(9, 4 + sh[i] * 42, b),
                col: S.mix(P.ink, P.orange, b * sh[i] * 1.3),
                q: S.q(1, 0.5, 0.6),
                id: k,
              }),
            );
            S.net(N, "", { r: 52, rr: { v: 78 }, col: { a: P.sky, b: P.sky, c: P.sky, v: P.yellow } });
            [0, 1, 2].forEach((i) => {
              const p = [
                [470, 383],
                [470, 490],
                [470, 600],
              ][i];
              S.pill("score " + (2 - i), p[0], p[1], {
                size: 32,
                fill: P.ink,
                q: S.q("a", 0.4, 3.6 + i * 0.5) * (1 - S.q("b", 0.3)),
              });
            });
            S.bars(
              [
                ["1st", 0.665, P.orange, "67%"],
                ["2nd", 0.245, P.yellow, "24%"],
                ["3rd", 0.09, P.sky, "9%"],
              ],
              1160,
              640,
              400,
              380,
              { max: 0.8, q: (i) => S.q("b", 0.6, 1.6 + i * 0.8) },
            );
          },
        },
        {
          name: "Attention in symbols",
          bg: "blue",
          t: "Attention, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "In symbols. [a]On top is the score of one neighbor, made positive with an exponential. [b]Below is the sum over all the neighbors. [c]So alpha is a share between zero and one. [g]And the layer is the same weighted sum as before, now with alpha in it. [h]The scores are learned together with everything else. Nobody tells the network who is important.",
          ],
          draw(S) {
            const { P } = S;
            S.show(1, ["g", 0.1], () =>
              S.read("a", {
                x: 740,
                y: 430,
                z: 135,
                ly: 655,
                cols: { 1: P.mo, 3: P.mb, 4: P.mp },
                st: [
                  ["a", [3], "one neighbor", P.blue],
                  ["b", [4], "all the neighbors", P.mp],
                  ["c", [1], "a share from 0 to 1", P.orange],
                ],
              }),
            );
            if (S.on("g"))
              S.read("g", {
                cue: "g",
                d: 0.4,
                x: 740,
                y: 430,
                z: 150,
                ly: 655,
                cols: { 1: P.mo, 3: P.my, 4: P.mp, 5: P.mo, 6: P.ml, 7: P.mb },
                st: [
                  [["g", 1.2], [5], "the share of attention", P.orange],
                  ["h", null, "everything is learned", P.ink],
                ],
              });
          },
        },
        {
          name: "Where the score comes from",
          bg: "yellow",
          t: [
            [1, "Where does the *score* come from?"],
            ["d", "Why attention is *handy*"],
          ],
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["c", "attention mechanism", "the small network that gives each neighbor a score"]],
          say: [
            "And where does the score {*e*|e} come from? [a]Take the two nodes, both multiplied by {*W*|W}. [b]Put them side by side. [c]Then one small layer turns that long list into a single number. This part is called the attention mechanism, and it is trained too.",
            "[d]Attention is handy for more reasons. All the scores can be computed at the same time. [f]The small layer is the same for every edge, so it does not grow with the graph. [g]It looks only at direct neighbors. [h]And it works on graphs it has never seen.",
          ],
          draw(S) {
            const { P } = S;
            S.show(1, "d", () =>
              S.read("e", {
                x: 780,
                y: 445,
                z: 120,
                b: 1470,
                cols: { 1: P.mp, 3: P.ml, 4: P.my, 5: P.mo, 6: P.mb },
                ly: 700,
                st: [
                  ["a", [5, 6], "the two nodes", P.orange],
                  ["b", [4], "side by side", P.my],
                  ["c", [3], "one small layer", P.ml],
                ],
              }),
            );
            S.list(
              [
                ["d", "all scores at the same time", P.orange, 2],
                ["f", "one small layer for every edge", P.blue],
                ["g", "looks only at neighbors", P.ml],
                ["h", "works on new graphs", P.ink],
              ],
              720,
              320,
              { dy: 122, size: 50 },
            );
          },
        },
        {
          name: "Many heads",
          bg: "pink",
          t: "Several heads *see more*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "multi-head attention", "several copies of attention, each with its own weights"]],
          say: [
            "Learning attention can be shaky. The trick is to do it several times in parallel. [a]Each copy has its own weights, and looks for something else. [w1]The copies are called heads. [b]Then we put their results side by side, or average them.",
          ],
          draw(S) {
            const { P } = S;
            [P.orange, P.blue, P.ml].forEach((c, i) => {
              const x = 250,
                y = 325 + i * 165,
                w = [
                  [16, 5, 3],
                  [3, 16, 6],
                  [6, 4, 16],
                ][i],
                q = S.q("a", 0.5, 0.3 + i * 0.6);
              S.at(
                0,
                0,
                () => {
                  [
                    [x - 80, y - 50],
                    [x - 95, y + 5],
                    [x - 75, y + 60],
                  ].forEach((p, j) => {
                    S.link(S.sC(...p, 22, 5), S.sC(x + 90, y, 36, 5), { w: w[j], col: c, id: "h" + i + j });
                    S.circ(...p, 22, P.sky, P.ink, 5);
                  });
                  S.circ(x + 90, y, 36, P.yellow, P.ink, 5);
                },
                { a: q },
              );
              S.lab("head " + (i + 1), x + 230, y, { size: 38, q });
              S.vec([0.8, 0.4], 700, y, { dir: "h", w: 74, h: 74, col: c, q: S.q("a", 0.4, 0.8 + i * 0.6) });
              S.arrow(
                { x: 700, y, w: 154, h: 80, rad: 10 },
                { x: 960, y: 490, w: 110, h: 110, rad: 20 },
                S.q("b", 0.5, 0.2 + i * 0.1),
              );
            });
            [P.orange, P.blue, P.ml].forEach((c, i) =>
              S.vec([0.8, 0.4], 1055 + i * 130, 490, {
                dir: "h",
                w: 62,
                h: 80,
                col: c,
                q: S.q("b", 0.5, 1 + i * 0.15),
              }),
            );
            S.lab("side by side", 1185, 590, { size: 36, q: S.q("b", 0.5, 1.4) });
          },
        },
        {
          name: "Three helpers from deep learning",
          bg: "yellow",
          t: "Helpers from *deep learning*",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "batch normalization", "rescale the numbers of a batch to average 0 and spread 1"],
            ["b", "dropout", "switch off random numbers during training"],
            ["w1", "PReLU", "a ReLU that keeps a small, learned part of the negative numbers"],
          ],
          say: [
            "In practice, a layer also gets a few helpers. [a]Batch normalization shifts and rescales the numbers, so that they have average zero, and a standard spread. Two, four, six becomes minus one point two two, zero, and one point two two. Then the layer learns its own best shift and spread. Training becomes calmer.",
            "[b]Dropout switches off random numbers during training. The network cannot rely on one single number. [c]And the bend, such as ReLU, lets it learn more than straight lines. [w1]A popular version, PReLU, keeps a small part of the negative numbers, and learns how much.",
          ],
          draw(S) {
            const { P } = S,
              ti = Math.floor(S.t * 0.7),
              fr = S.cl((S.t * 0.7 - ti) * 5);
            S.side(
              [
                [
                  "a",
                  "batch norm",
                  "calmer numbers",
                  P.white,
                  () => {
                    const u = S.io(S.e("a", 5) / 1.4);
                    [2, 4, 6].forEach((v, i) => {
                      const n = [-1.22, 0, 1.22][i],
                        y = S.lerp(70 - v * 24, -n * 62, u);
                      S.circ(-90 + i * 90, y, 30, [P.pink, P.yellow, P.sky][i], P.ink, 5);
                      S.txt(u < 0.5 ? String(v) : ["−1.2", "0", "1.2"][i], -90 + i * 90, y - 50, {
                        size: 32,
                        f: S.F.h,
                      });
                    });
                  },
                ],
                [
                  "b",
                  "dropout",
                  "switch some off",
                  P.white,
                  () => {
                    for (let i = 0; i < 9; i++) {
                      const off = (k) => ((k * 7 + i * 5) % 9 < 3 ? 1 : 0),
                        o = S.on("b", 1) ? S.lerp(off(ti - 1), off(ti), fr) * S.q("b", 0.4, 1) : 0;
                      S.circ(
                        -80 + (i % 3) * 80,
                        -80 + Math.floor(i / 3) * 80,
                        30,
                        S.mix(P.orange, "#EFEAF6", o),
                        P.ink,
                        5,
                      );
                    }
                  },
                ],
                [
                  "c",
                  "the bend",
                  "more than lines",
                  P.white,
                  () => {
                    S.poly(
                      [
                        [-140, 40],
                        [0, 40],
                        [120, -95],
                      ],
                      { col: P.orange, w: 14, q: S.q("c", 0.8, 0.6) },
                    );
                    S.poly(
                      [
                        [-150, 55],
                        [150, 55],
                      ],
                      { w: 6 },
                    );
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
            "One layer: messages from the neighbors and yourself, squeezed into one",
            "GCN averages. GraphSAGE keeps the node and its neighbors side by side",
            "GAT learns who deserves attention",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]In one layer, the messages from your neighbors, and from yourself, are squeezed into one. [b]GCN takes an average. GraphSAGE keeps the node and its neighbors side by side. [c]And GAT learns who deserves attention.",
          ],
        },
      ],
    };
  })(),
);
