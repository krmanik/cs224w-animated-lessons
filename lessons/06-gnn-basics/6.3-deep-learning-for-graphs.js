LESSON(
  (() => {
    const G = { A: [250, 480], B: [470, 320], C: [480, 560], D: [300, 700], E: [690, 340], F: [710, 640] },
      GE = "A-B A-C A-D B-C C-E C-F E-F",
      C6 = { A: "#FFC933", B: "#FF6B35", C: "#A5DAFF", D: "#FF8FB3", E: "#B69CFF", F: "#3F6BFF" },
      NB = { A: "BCD", B: "AC", C: "ABEF", D: "A", E: "CF", F: "CE" };
    return {
      id: "6.3",
      tex: {
        i: "f(\\t1{P A P^{\\top}},\\,\\t2{P X})\\;=\\;\\t3{f(A,\\,X)}",
        q: "f(\\t1{P A P^{\\top}},\\,\\t2{P X})\\;=\\;\\t4{P}\\,\\t3{f(A,\\,X)}",
        s: "\\t1{\\mathcal{L}}\\;\\t2{=}\\;\\mathrm{CE}\\big(\\t3{y_v},\\;\\t4{f(z_v)}\\big)",
        u: "\\t1{\\mathcal{L}}\\;\\t2{=}\\;\\mathop{\\t2{\\sum}}\\limits_{\\t2{u,v}}\\,\\mathrm{CE}\\big(\\t3{y_{uv}},\\;\\t4{\\mathrm{DEC}(z_u,\\,z_v)}\\big)",

        h: "\\t1{h_v^{(l+1)}}\\t2{=}\\t3{\\sigma}\\Big(\\t4{W_l}\\mathop{\\t5{\\sum}}\\limits_{\\t5{u\\in N(v)}}\\t6{\\frac{h_u^{(l)}}{|N(v)|}}\\;\\t2{+}\\;\\t7{B_l}\\,\\t8{h_v^{(l)}}\\Big)",
        m: "\\t1{H^{(l+1)}}\\t2{=}\\t3{\\sigma}\\big(\\t4{D^{-1}A}\\,\\t5{H^{(l)}}\\t6{W_l^{\\top}}\\;\\t2{+}\\;\\t5{H^{(l)}}\\t7{B_l^{\\top}}\\big)",
      },
      symbols: [
        {
          tex: "h_v^{(l)}",
          col: "#E0480E",
          say: "h of v, at layer l",
          mean: "the numbers that node v holds after layer l",
        },
        { tex: "N(v)", col: "#2456F5", say: "N of v", mean: "the neighbors of v. With bars around it: how many" },
        {
          tex: "W_l",
          col: "#7A45E6",
          say: "W",
          mean: "trained numbers for the message from the neighbors. The same for every node",
        },
        { tex: "B_l", col: "#D42A68", say: "B", mean: "trained numbers for what the node keeps of itself" },
        { tex: "\\sigma", col: "#AD6500", say: "sigma", mean: "the bend, such as ReLU" },
        {
          tex: "x_v",
          col: "#2456F5",
          say: "x sub v",
          mean: "the features: the facts we know about node v at the start",
        },
        {
          tex: "D^{-1}A",
          col: "#2456F5",
          say: "D inverse A",
          mean: "the adjacency matrix, with every row divided by the degree: it takes averages",
        },
        { tex: "P", col: "#E0480E", say: "P", mean: "a new order for the nodes. It shuffles the rows of a table" },
        { tex: "X", col: "#2456F5", say: "X", mean: "the table of facts: one row per node" },
        { tex: "\\mathrm{CE}", col: "#2A2140", say: "C E", mean: "cross entropy: how wrong a predicted chance is" },
        { tex: "y_{uv}", col: "#E0480E", say: "y sub u v", mean: "one if nodes u and v are similar, zero if not" },
      ],
      scenes: [
        {
          name: "A network for graphs",
          bg: "orange",
          open: { n: "6.3", t: "Neural nets|for *graphs*", sub: "Every node listens to its neighbors", size: 122 },
          dot: [985, 720, 0.8],
          chips: [["w1", "message passing", "every node collects from its neighbors and updates itself"]],
          say: [
            "Now we build a neural network for graphs. [a]The idea fits in one sentence. [w1]Every node listens to its neighbors, and updates itself.",
          ],
          draw(S) {
            const { P } = S;
            const N = {
                v: [1290, 430, ""],
                a: [1110, 280, ""],
                b: [1460, 270, ""],
                c: [1130, 610, ""],
                d: [1470, 580, ""],
              },
              pk = [];
            for (let r = 0; r < 4; r++)
              "abcd"
                .split("")
                .forEach((k, i) =>
                  pk.push([k + "-v", "a", 0.2 + r * 1.5 + i * 0.1, undefined, [P.sky, P.pink, P.lilac, P.cream][i]]),
                );
            S.net(N, "a-v b-v c-v d-v", {
              r: 58,
              rr: { v: 88 + 8 * Math.sin(S.t * 4.2) * S.win("a", null) },
              pk,
              w: 9,
              col: { v: P.yellow, a: P.sky, b: P.pink, c: P.lilac, d: P.cream },
            });
          },
        },
        {
          name: "The naive try",
          bg: "paper",
          t: [
            [1, "Why not feed in the *table?*"],
            ["b", "Rename the nodes, and it *breaks*"],
          ],
          card: [800, 215, 710, 590],
          dot: [640, 740, 0.62],
          say: [
            "Could we feed the adjacency matrix into a normal network? Let us see why that fails.",
            "[a]The input would be as wide as the graph. A bigger graph would not fit.",
            "[b]And there is a worse problem. Swap the names of A and C. [c]It is still the same graph. But the table looks different, so the network gives a different answer. That must never happen.",
          ],
          draw(S) {
            const { P } = S,
              s = S.q("b", 0.9, 1),
              M = [
                [0, 1, 1, 0],
                [1, 0, 1, 0],
                [1, 1, 0, 1],
                [0, 0, 1, 0],
              ],
              R = [2, 1, 0, 3],
              M2 = R.map((i) => R.map((j) => M[i][j])),
              f = S.q("b", 0.6, 1.4);
            const N = { A: [240, 340], B: [240, 620], C: [480, 480], D: [690, 480] },
              L = (k) => (s > 0.5 && (k === "A" || k === "C") ? (k === "A" ? "C" : "A") : k);
            S.net(N, "A-B A-C B-C C-D", {
              r: 60,
              col: P.yellow,
              ring: { A: [P.orange, S.win("b", ["b", 4])], C: [P.orange, S.win("b", ["b", 4])] },
              txt: Object.fromEntries(Object.keys(N).map((k) => [k, L(k)])),
            });
            S.mat(
              M.map((r, i) => r.map((v, j) => (f > 0.5 ? M2[i][j] : v))),
              1175,
              510,
              108,
              94,
              {
                rl: ["A", "B", "C", "D"],
                cl: ["A", "B", "C", "D"],
                lc: [P.yellow],
                ls: 33,
                size: 46,
                hot: (i, j) => (M[i][j] !== M2[i][j] ? S.win(["c", 1.5], null) * 0.9 : 0),
                hcol: P.pink,
              },
            );
            S.pill("same graph, different table", 1175, 752, { size: 36, fill: P.mp, q: S.q("c", 0.5, 1.8) });
          },
        },
        {
          name: "The order must not matter",
          bg: "lilac",
          t: "The *order* must not matter",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["c", "permutation invariance", "shuffle the nodes, and the answer stays the same"],
            ["d", "permutation equivariance", "shuffle the nodes, and the answers are shuffled in the same way"],
          ],
          say: [
            "So we need two rules. [a]{*A*|A} is the table of links, and {*X*|X} holds the facts about the nodes. [b]{*P*|P} puts the nodes in a new order. Ten nodes already have more than three million orders.",
            "[c]Rule one is about the whole graph. Shuffle the nodes, and the answer stays the same. That is called permutation invariance.",
            "[d]Rule two is about single nodes. Shuffle the nodes, and the answers are shuffled in the same way. So every node keeps its own answer. That is called permutation equivariance. Graph neural networks are built from pieces that follow these rules.",
          ],
          draw(S) {
            const { P } = S,
              C = { 1: P.ml, 2: P.mb, 3: P.ink, 4: P.mo };
            S.show(1, ["c", -0.1], () => {
              S.pill("A = the links", 420, 350, { size: 48, fill: P.ml, q: S.q("a", 0.5, 0.1) });
              S.pill("X = the facts", 420, 480, { size: 48, fill: P.blue, q: S.q("a", 0.5, 1.6) });
              S.pill("P = a new order", 420, 610, { size: 48, fill: P.orange, q: S.q("b", 0.5, 0.2) });
              S.lab("10 nodes:", 1040, 400, { size: 48, q: S.q("b", 0.5, 2.6) });
              S.lab("3,628,800 orders", 1040, 490, { size: 66, col: P.mo, q: S.q("b", 0.5, 3) });
            });
            if (S.on("c")) {
              S.eq("i", 760, 330, 92, { cols: C, q: (k) => S.q("c", 0.5, 0.4 + k * 0.1) });
              S.pill("whole graph: the same answer", 760, 450, { size: 40, fill: P.ink, q: S.q("c", 0.5, 2) });
            }
            if (S.on("d")) {
              S.eq("q", 760, 590, 92, { cols: C, q: (k) => S.q("d", 0.5, 0.4 + k * 0.1) });
              S.pill("each node: the answer moves with it", 720, 715, {
                size: 40,
                fill: P.orange,
                q: S.q("d", 0.5, 3),
              });
            }
          },
        },
        {
          name: "Your neighborhood is your network",
          bg: "yellow",
          t: "Your neighborhood *is your network*",
          card: [90, 205, 1420, 610],
          dot: [1430, 745, 0.42],
          chips: [
            ["a", "neighborhood aggregation", "a node collects the messages of its neighbors"],
            ["c", "computation graph", "the tree that shows who sends to whom, layer by layer"],
            ["w1", "layer", "one round of sending and collecting"],
          ],
          say: [
            "Here is the better idea. Take node A. [a]It collects messages from its neighbors: B, C, and D.",
            "[b]But those neighbors collected messages too, from their own neighbors, one step earlier. [c]Draw it, and you get a small tree. The information flows from left to right, and ends in A.",
            "[d]Every node gets its own tree. The shape of the graph decides the shape of the network. [w1]Two layers let you hear nodes that are two steps away.",
          ],
          draw(S) {
            const { P } = S,
              sc = 0.66,
              N = {};
            for (const k in G) N[k] = [G[k][0] * sc + 10, G[k][1] * sc + 200, k];
            const a = S.win("a", "c");
            S.net(N, GE, {
              r: 38,
              col: C6,
              hl: { "A-B": a, "A-C": a, "A-D": a },
              ring: { A: [P.ink, 1] },
              pk: [
                ["B-A", "a", 0.4],
                ["C-A", "a", 0.6],
                ["D-A", "a", 0.8],
              ],
            });
            const T = { A: [1330, 460, "A"], B: [1090, 300, "B"], C: [1090, 460, "C"], D: [1090, 620, "D"] },
              E = ["B>A", "C>A", "D>A"];
            let y = 250;
            const y0 = { B: [262, 336], C: [401, 461, 521, 581], D: [660] };
            for (const p of "BCD")
              [...NB[p]].forEach((k, i) => {
                const id = p + i;
                T[id] = [830, p === "D" ? 665 : y0[p][i], k];
                E.push(id + ">" + p);
              });
            const L2 = E.slice(3);
            S.net(T, E.join(" "), {
              at: "a",
              r: 44,
              rr: Object.fromEntries(L2.map((e) => [e.split(">")[0], 28])),
              col: (k) => C6[T[k][2]],
              q: (k) =>
                k === "A"
                  ? S.q("a", 0.4, 0.2)
                  : k.length === 1
                    ? S.q("a", 0.4, 1.2 + "BCD".indexOf(k) * 0.3)
                    : S.q("b", 0.4, 0.6 + L2.findIndex((e) => e.startsWith(k + ">")) * 0.15),
              eq: (e, i) => (i < 3 ? S.q("a", 0.4, 1.4 + i * 0.3) : S.q("b", 0.4, 0.8 + (i - 3) * 0.15)),
              w: 6,
              pk: [
                ...L2.map((e, i) => [e, "c", 0.6 + i * 0.05]),
                ...E.slice(0, 3).map((e, i) => [e, "c", 2 + i * 0.05]),
                ...L2.map((e, i) => [e, "d", 0.6 + i * 0.05]),
                ...E.slice(0, 3).map((e, i) => [e, "d", 2 + i * 0.05]),
              ],
            });
            S.lab("start", 830, 738, { size: 30, col: P.mg, q: S.q("c", 0.4) });
            S.lab("layer 1", 1090, 738, { size: 30, col: P.mg, q: S.q("c", 0.4, 0.2) });
            S.lab("layer 2", 1310, 738, { size: 30, col: P.mg, q: S.q("c", 0.4, 0.4) });
          },
        },
        {
          name: "One layer by hand",
          bg: "lilac",
          t: "One layer, *by hand*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "What does one node do in one layer? Say node {*v*|v} has three neighbors, and everybody holds two numbers. [a]First, average the neighbors. One, three, and two give two. Zero, two, and four give two.",
            "[b]Then multiply by a weight, called {*W*|W}. To keep it simple, let it be one half. That gives one, and one.",
            "[c]Now add what the node knew about itself: two, and minus two. The sum is three, and minus one. [d]Finally the bend: negative numbers become zero. So the new numbers of {*v*|v} are three, and zero.",
          ],
          draw(S) {
            const { P } = S;
            const nb = [
              [1, 0],
              [3, 2],
              [2, 4],
            ];
            nb.forEach((v, i) => {
              const y = 340 + i * 150;
              S.circ(190, y, 44 * S.back(S.q(1, 0.4, 0.4 + i * 0.12)), [P.sky, P.pink, P.lilac][i], P.ink, 6);
              S.vec([0.2, 0.2], 310, y, {
                dir: "h",
                w: 66,
                h: 70,
                num: v,
                size: 36,
                q: S.q(1, 0.4, 0.6 + i * 0.12),
                col: P.yellow,
              });
            });
            const B = { x: 310, y: 490, w: 140, h: 380, rad: 20 };
            const st = (cue, x, t, lab, c, y = 490, d = 0.2) => {
              S.vec([0.2, 0.2], x, y, { w: 86, h: 86, num: t, size: 40, q: S.q(cue, 0.45, d), col: c });
              S.lab(lab, x, y + 125, { size: 34, col: P.mg, q: S.q(cue, 0.4, d) });
            };
            S.link(B, S.sBox(560, 490, 86, 172, 6), { arrow: 1, w: 8, q: S.q("a", 0.5, 0.2) });
            st("a", 560, ["2", "2"], "average", P.yellow, 490, 3);
            S.arrow(S.sBox(560, 490, 86, 172, 6), S.sBox(740, 490, 86, 172, 6), S.q("b", 0.4, 0.4));
            st("b", 740, ["1", "1"], "× ½", P.lilac, 490, 2.6);
            S.lab("+", 832, 490, { size: 70, q: S.q("c", 0.4, 0.3) });
            st("c", 920, ["2", "−2"], "itself", P.pink, 490, 0.8);
            S.lab("=", 1010, 490, { size: 70, q: S.q("c", 0.4, 3) });
            st("c", 1100, ["3", "−1"], "sum", P.sky, 490, 3.4);
            S.arrow(S.sBox(1100, 490, 86, 172, 6), S.sBox(1270, 490, 86, 172, 6), S.q("d", 0.4, 0.3));
            st("d", 1270, ["3", "0"], "bend", P.orange, 490, 1.2);
          },
        },
        {
          name: "The rule in symbols",
          bg: "blue",
          t: "The rule, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "weights W and B", "the numbers that training changes: W for the neighbors, B for the node itself"],
            ["w2", "hidden embedding h", "the numbers a node holds after a layer"],
          ],
          say: [
            "Here is the same thing in symbols. This is the most important formula of the course. [a]On the left, the new numbers of node {*v*|v}. [b]The sum adds up the neighbors, divided by how many there are. That is just the average. [c]{*W*|W} [w1]is the weight for the message. [d]{*B*|B} is the weight for the node's own old numbers. [e]And sigma is the bend.",
            "[f]At the start, the numbers are simply the facts about the node. [w2]After the last layer, they are its embedding.",
          ],
          draw(S) {
            const { P } = S;
            S.read("h", {
              x: 800,
              y: 440,
              z: 112,
              a: 125,
              b: 1485,
              ly: 640,
              cols: { 1: P.mo, 3: P.my, 4: P.ml, 5: P.mb, 6: P.mb, 7: P.mp, 8: P.mp },
              st: [
                ["a", [1], "the new numbers of v", P.orange],
                ["b", [5, 6], "the average of the neighbors", P.blue],
                ["c", [4], "weight for the message", P.ml],
                ["d", [7, 8], "weight for itself", P.mp],
                ["e", [3], "the bend", P.ink],
                ["f", null, "start: the facts. End: the embedding.", P.ink],
              ],
            });
          },
        },
        {
          name: "All nodes at once",
          bg: "pink",
          t: "All nodes *at once*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "matrix form", "the whole layer written with tables, for all nodes at once"],
            ["w2", "sparse matrix", "a table with mostly zeros, which is fast to use"],
          ],
          say: [
            "[w1]A computer does this for all nodes at once, with matrices. [a]Put the numbers of all nodes into one table, {*H*|H}, one row per node. [b]Multiply by the adjacency matrix, and divide each row by the degree. That takes every average in one go. [c]Then the two sets of weights do their work. [w2]Most entries of the matrix are zero, so this is fast, even on big graphs.",
          ],
          draw(S) {
            const { P } = S;
            S.read("m", {
              x: 790,
              y: 440,
              z: 108,
              a: 125,
              b: 1470,
              ly: 640,
              cols: { 1: P.mo, 3: P.my, 4: P.mb, 5: P.mo, 6: P.ml, 7: P.mp },
              st: [
                ["a", [5], "one row per node", P.orange],
                ["b", [4], "every average at once", P.blue],
                ["c", [6, 7], "the same weights as before", P.ml],
              ],
            });
          },
        },
        {
          name: "One network for everyone",
          bg: "yellow",
          t: "One network *for everyone*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "parameter sharing", "all nodes use the same weights"],
            ["c", "inductive", "works on nodes and graphs it has never seen"],
          ],
          say: [
            "Now the best part. [a]All the nodes share the same weights, {*W*|W} and {*B*|B}. So the network does not grow when the graph grows.",
            "[b]A new node joins? Run the same network on its neighbors, and you get its embedding. [c]A completely new graph? The same network works there too.",
            "[d]And how do we train it? With known labels, or without any labels at all.",
          ],
          draw(S) {
            const { P } = S;
            const N = {
              a: [200, 380, ""],
              b: [210, 600, ""],
              c: [370, 490, ""],
              d: [520, 370, ""],
              n: [510, 630, "new"],
            };
            S.net(N, "a-b a-c b-c c-d c~n", {
              r: 46,
              rr: { n: 52 },
              col: (k) => (k === "n" ? P.orange : P.sky),
              q: (k, i) => (k === "n" ? S.q("b", 0.5, 0.3) : S.q(1, 0.5, 0.4 + i * 0.06)),
              eq: (e, i) => (e === "c~n" ? S.q("b", 0.5, 0.8) : S.q(1, 0.5, 0.6)),
              hl: { "c~n": 1 },
              pk: [["c-n", "b", 1.6]],
            });
            S.mach("W and B", 800, 490, 300, 150, { size: 40, q: S.q("a", 0.5, 0.3) });
            const m = S.sBox(800, 490, 300, 150, 6);
            S.arrow(m, { x: 520, y: 490, w: 120, h: 260, rad: 20 }, S.q("a", 0.5, 0.9));
            S.arrow(m, { x: 1100, y: 490, w: 110, h: 260, rad: 20 }, S.q("c", 0.5, 0.3));
            S.net(
              { p: [1110, 350, ""], q: [1280, 330, ""], r: [1330, 480, ""], s: [1160, 540, ""], t: [1110, 680, ""] },
              "p-q q-r r-s p-s s-t",
              { at: "c", d: 0.7, r: 42, col: P.pink },
            );
            S.pill("with labels, or without", 760, 735, { size: 40, fill: P.ink, q: S.q("d", 0.5, 1) });
          },
        },
        {
          name: "Two ways to train it",
          bg: "blue",
          t: "Two ways to *train* it",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["a", "supervised", "learning from known answers"],
            ["b", "unsupervised", "learning without labels: the graph itself is the teacher"],
          ],
          say: [
            "Here are both ways in symbols. [a]Supervised: for some nodes, we know the label, {*y*|y}. Predict a label from the embedding, and compare the two, with cross entropy.",
            "[b]Unsupervised: there are no labels, so the graph is the teacher. [c]Now {*y*|y} belongs to a pair of nodes. It is one if they are similar, for example if they meet on a random walk. [d]The decoder, like the dot product, gives the pair a score. So similar nodes end up with similar embeddings.",
          ],
          draw(S) {
            const { P } = S,
              C = { 3: P.mo, 4: P.mb };
            S.lab("with labels", 760, 252, { size: 40, col: P.soft, q: S.q("a", 0.5, 0.1) });
            if (S.on("a")) S.eq("s", 760, 345, 100, { cols: C, q: (k) => S.q("a", 0.5, 0.4 + k * 0.12) });
            S.rule(180, 438, 1340, 438, { q: S.q("b", 0.6), col: P.tan, w: 4 });
            S.lab("without labels", 760, 484, { size: 40, col: P.soft, q: S.q("b", 0.5, 0.2) });
            if (S.on("b"))
              S.eq("u", 760, 622, 84, {
                cols: C,
                q: (k) => S.q("b", 0.5, 0.5 + k * 0.12),
                focus: [
                  [1, null],
                  ["c", [3]],
                  ["d", [4]],
                ],
              });
            S.show("c", ["d", -0.1], () =>
              S.pill("1 if the two are similar", 700, 755, { size: 38, fill: P.orange, q: S.q("c", 0.5, 0.6) }),
            );
            S.pill("a score for the pair", 980, 755, { size: 38, fill: P.blue, q: S.q("d", 0.5, 0.4) });
          },
        },
        {
          name: "Famous relatives",
          bg: "pink",
          t: "Two famous *relatives*",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "convolutional network (CNN)", "a network for photos: every pixel listens to the pixels around it"],
            ["c", "transformer", "the network behind chatbots: every word listens to every other word"],
          ],
          say: [
            "This idea has famous relatives. [a]In a network for photos, called a CNN, every pixel also listens to its neighbors. But they sit in fixed places. So each place can have its own weight.",
            "[b]In a graph, a node can have any number of neighbors, in any order. So all of them share one weight.",
            "[c]And a transformer, the network behind chatbots, is like a graph network where every word is connected to every other word.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "Photo network",
                  "fixed neighbors, fixed places",
                  P.white,
                  () => {
                    for (let i = 0; i < 9; i++)
                      S.cell("", -86 + (i % 3) * 86, -76 + ((i / 3) | 0) * 86, 78, 78, {
                        lw: 5,
                        r: 12,
                        hot: 1,
                        hcol: i === 4 ? P.orange : ["#FFE08A", "#BFE4FF", "#FFC2D4", "#D9CCFF"][i % 4],
                      });
                  },
                ],
                [
                  "b",
                  "Graph network",
                  "any number, in any order",
                  P.white,
                  () => {
                    S.net(
                      {
                        v: [0, 0, ""],
                        a: [-130, -70, ""],
                        b: [130, -80, ""],
                        c: [-110, 90, ""],
                        d: [60, 105, ""],
                        e: [150, 40, ""],
                      },
                      "v-a v-b v-c v-d v-e",
                      { at: "b", d: 0.1, r: 34, col: (k) => (k === "v" ? P.orange : "#BFE4FF") },
                    );
                  },
                ],
                [
                  "c",
                  "Transformer",
                  "everybody listens to everybody",
                  P.white,
                  () => {
                    const n = 6,
                      N = {},
                      E = [];
                    for (let i = 0; i < n; i++) {
                      N["n" + i] = [Math.cos((i / n) * S.PI * 2) * 130, 5 + Math.sin((i / n) * S.PI * 2) * 110, ""];
                      for (let j = 0; j < i; j++) E.push(`n${j}-n${i}`);
                    }
                    S.net(N, E.join(" "), { at: "c", d: 0.1, r: 32, w: 5, col: P.lilac });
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
            "Every node averages its neighbors, adds itself, and bends",
            "More layers let a node hear from further away",
            "All nodes share the same weights, so new nodes and new graphs just work",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]In one layer, every node averages its neighbors, adds itself, and bends. [b]With more layers, a node hears from further away. [c]All nodes share the same weights, so new nodes, and even new graphs, just work.",
          ],
        },
      ],
    };
  })(),
);
