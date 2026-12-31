LESSON(
  (() => {
    return {
      id: "6.2",
      tex: {
        r2: "\\t1{\\mathcal{L}}\\;\\t2{=}\\;\\t3{(\\t4{y}-\\t5{f(x)})^2}",

        l: "\\t1{\\min_{\\Theta}}\\;\\;\\t2{\\mathcal{L}}\\big(\\t3{y}\\,,\\,\\t4{f(x)}\\big)",
        g: "\\t1{\\Theta}\\;\\t2{\\leftarrow}\\;\\t1{\\Theta}\\;\\t3{-}\\;\\t4{\\eta}\\;\\t5{\\nabla\\mathcal{L}}",
        n: "\\t1{x^{(l+1)}}\\;\\t2{=}\\;\\t3{\\sigma}\\big(\\t4{W_l}\\,\\t5{x^{(l)}}\\;\\t2{+}\\;\\t6{b_l}\\big)",
      },
      symbols: [
        { tex: "x", col: "#2456F5", say: "x", mean: "the input" },
        { tex: "f(x)", col: "#7A45E6", say: "f of x", mean: "the guess of the model" },
        { tex: "y", col: "#E0480E", say: "y", mean: "the true answer" },
        { tex: "\\mathcal{L}", col: "#D42A68", say: "the loss", mean: "one number that says how wrong the guess is" },
        { tex: "\\Theta", col: "#7A45E6", say: "theta", mean: "all the numbers inside the model that can be trained" },
        {
          tex: "\\nabla\\mathcal{L}",
          col: "#D42A68",
          say: "the gradient of the loss",
          mean: "which way is uphill, and how steep, for every number",
        },
        { tex: "\\eta", col: "#2456F5", say: "eta", mean: "the learning rate: the size of one step" },
        { tex: "\\sigma", col: "#E0480E", say: "sigma", mean: "here: a bend, such as ReLU" },
        {
          tex: "W_l,\\,b_l",
          col: "#7A45E6",
          say: "W and b of layer l",
          mean: "the numbers of layer l that are trained",
        },
      ],
      scenes: [
        {
          name: "A quick refresher",
          bg: "blue",
          open: { n: "6.2", t: "Deep learning|*basics*", sub: "Everything you need, in a few minutes", size: 112 },
          dot: [985, 720, 0.8],
          say: [
            "Before we build networks for graphs, let us refresh how any neural network learns. [a]There are only a few ideas: a guess, a mistake, and a small correction. [b]Then repeat, many times.",
          ],
          draw(S) {
            const { P } = S;
            ["guess", "mistake", "correct"].forEach((t, i) => {
              const n = (i + 1) % 3,
                at = (j) => [
                  1270 + Math.cos(-S.PI / 2 + (j * S.PI * 2) / 3) * 200,
                  430 + Math.sin(-S.PI / 2 + (j * S.PI * 2) / 3) * 180,
                ],
                a = at(i),
                b = at(n);
              S.link(
                { x: a[0], y: a[1], w: 240, h: 92, rad: 46 },
                { x: b[0], y: b[1], w: 240, h: 92, rad: 46 },
                { arrow: 1, w: 9, bend: -0.25, col: P.cream, q: S.q("b", 0.5, i * 0.25) },
              );
            });
            ["guess", "mistake", "correct"].forEach((t, i) =>
              S.pill(
                t,
                1270 + Math.cos(-S.PI / 2 + (i * S.PI * 2) / 3) * 200,
                430 + Math.sin(-S.PI / 2 + (i * S.PI * 2) / 3) * 180,
                { size: 50, fill: [P.yellow, P.pink, P.lilac][i], q: S.q("a", 0.5, 0.6 + i * 0.7) },
              ),
            );
          },
        },
        {
          name: "Guess and mistake",
          bg: "paper",
          t: [[1, "A *guess*, and a *mistake*"]],
          dot: [1390, 690, 0.85],
          chips: [
            ["w1", "supervised learning", "learning from examples with known answers"],
            ["w2", "cross entropy", "minus the logarithm of the chance given to the right answer"],
          ],
          say: [
            "[w1]Take a photo of a digit. It is really a three. [a]The model looks at it, and gives a chance to each digit. For three, it says forty percent.",
            "[b]How bad is that? We take minus the logarithm of the chance it gave to the right answer. That gives zero point nine two. [w2]This is called the cross entropy loss.",
            "[c]If the model were ninety percent sure of the right answer, the loss would be only zero point one one. [d]If it gave the right answer only ten percent, the loss would be two point three. So the loss is small when the model is right, and sure.",
          ],
          draw(S) {
            const { P } = S,
              v = S.key(
                [
                  [1, 0.4],
                  ["c", 0.9],
                  ["d", 0.1],
                ],
                0.8,
              );
            const I = S.sBox(240, 470, 220, 220, 6),
              M = S.sBox(530, 470, 200, 150, 6);
            S.arrow(I, M, S.q("a", 0.4, 0.2));
            S.at(
              240,
              470,
              () => {
                S.rr(-110, -110, 220, 220, 24);
                S.fill(P.white, P.ink, 6);
                S.poly(
                  [
                    [-45, -60],
                    [15, -72],
                    [48, -40],
                    [8, -6],
                    [50, 30],
                    [14, 72],
                    [-48, 58],
                  ],
                  { w: 22 },
                );
              },
              { k: S.back(S.q(1, 0.5, 0.5)) },
            );
            S.mach("model", 530, 470, 200, 150, { size: 40, q: S.q("a", 0.5, 0.3) });
            const r = (1 - v) / 4,
              B = [
                ["1", r],
                ["2", r],
                ["3", v],
                ["4", r],
                ["5", r],
              ];
            S.fade(S.q("a", 0.5, 0.8), () => {
              S.arrow(M, { x: 720, y: 470, w: 20, h: 60, rad: 4 }, S.q("a", 0.4, 0.8));
              B.forEach(([k, p], i) =>
                S.bar(790 + i * 92, 640, 72, 340, p * S.q("a", 0.8, 1), {
                  fill: i === 2 ? P.orange : P.sky,
                  label: k,
                  val: i === 2 ? Math.round(p * 100) + "%" : undefined,
                }),
              );
              S.poly(
                [
                  [740, 642],
                  [1210, 642],
                ],
                { w: 6 },
              );
            });
            S.pill("loss = −log " + v.toFixed(1), 1330, 300, { size: 42, fill: P.ink, q: S.q("b", 0.5, 0.6) });
            if (S.on("b", 2.4))
              S.pill((-Math.log(v)).toFixed(2), 1330, 400, {
                size: 64,
                fill: S.mix(P.mb, P.mp, S.cl(-Math.log(v) / 2.3)),
                q: S.q("b", 0.5, 2.4),
              });
          },
        },
        {
          name: "Labels or numbers",
          bg: "lilac",
          t: "A *label*, or a *number?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["a", "classification", "the answer is one of a few labels"],
            ["b", "regression", "the answer is a number"],
            ["c", "L2 loss", "the difference, squared. Also called squared error"],
          ],
          say: [
            "Which digit is it? [a]The answer is one of ten labels. That is called classification, and cross entropy is the usual loss.",
            "Sometimes the answer is a number, like the price of a house, or the travel time. [b]That is called regression. [c]Then we take the difference, and square it. That is the {L2|L two} loss. [d]Say the truth is five, and the guess is three. The difference is two, so the loss is four. If the guess is right, the loss is zero.",
          ],
          draw(S) {
            const { P } = S;
            S.show(1, ["b", -0.2], () => {
              for (let i = 0; i < 10; i++)
                S.cell(String(i), 245 + i * 110, 420, 96, 110, {
                  q: S.q(1, 0.4, 0.5 + i * 0.07),
                  size: 54,
                  hot: i === 3 ? S.q("a", 0.5, 0.4) : 0,
                });
              S.pill("pick one label", 740, 600, { size: 46, fill: P.orange, q: S.q("a", 0.5, 0.6) });
            });
            if (S.on("b")) {
              S.read("r2", {
                cue: "c",
                x: 740,
                y: 400,
                z: 165,
                cols: { 1: P.mp, 4: P.mo, 5: P.mb },
                ly: 560,
                st: [["d", null]],
              });
              S.lab("(5 − 3)² = 2² = 4", 740, 630, { size: 70, q: S.q("d", 0.5, 2) });
              S.show("b", ["c", -0.1], () => {
                S.ico("house", 520, 440, 90, { q: S.q("b", 0.5, 0.1) });
                S.ico("clock", 940, 440, 90, { q: S.q("b", 0.5, 0.3) });
              });
            }
          },
        },
        {
          name: "Learning means less loss",
          bg: "yellow",
          t: "Learning = *less loss*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [
            ["c", "loss function", "a number that says how wrong a guess is"],
            ["d", "parameters Θ", "all the numbers inside the model that training may change"],
            ["w1", "objective", "what training tries to reach: the smallest loss"],
          ],
          say: [
            "Here is that idea in symbols. [a]{*y*|y} is the true answer. [b]{*f(x)*|f of x} is the guess for the input {*x*|x}. [c]The curly L is the loss. It compares the two.",
            "[d]And theta stands for all the numbers inside the model. [w1]Learning means: pick the numbers that make the loss as small as possible.",
          ],
          draw(S) {
            const { P } = S;
            S.read("l", {
              x: 740,
              y: 440,
              z: 190,
              ly: 665,
              cols: { 1: P.ml, 2: P.mp, 3: P.mo, 4: P.mb },
              st: [
                ["a", [3], "the true answer", P.orange],
                ["b", [4], "the guess", P.blue],
                ["c", [2], "how wrong is it?", P.mp],
                ["d", [1], "pick the best numbers", P.ml],
              ],
            });
          },
        },
        {
          name: "Walk downhill",
          bg: "pink",
          t: "Walk *downhill*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "gradient", "which way is uphill, and how steep it is"],
            ["w2", "gradient descent", "walk downhill in small steps to make the loss smaller"],
          ],
          say: [
            "How do we find those numbers? Think of the loss as a landscape. [a]We stand somewhere on a slope, and we want to get to the valley. [w1]The gradient tells us which way is up, and how steep it is. [w2]So we take a step the other way.",
            "[b]Here is a tiny model with one number, w. It guesses w times two, and the answer should be six. We start with w equal to one. The guess is two, and the loss is four squared, sixteen.",
            "[c]After one step, w is two point six, and the loss is zero point six four. [d]After another, w is two point nine two. The loss is almost zero. The best value is three.",
          ],
          draw(S) {
            const { P } = S,
              pl = S.plane(190, 270, 720, 440, { xl: "w" }),
              f = (w) => (6 - 2 * w) ** 2,
              sx = (w) => (w - 0) / 6,
              sy = (l) => l / 36,
              W = S.key(
                [
                  [1, 1],
                  [["c", 0.4], 2.6],
                  [["d", 0.4], 2.92],
                ],
                1.1,
              );
            S.graphOf((u) => sy(f(u * 6)), pl, { q: S.q(1, 1, 0.6), n: 60, a: 0.02, b: 0.98 });
            const p = pl(sx(W), sy(f(W)));
            S.circ(p[0], p[1] - 14, 28, P.blue, P.ink, 6);
            S.pill("w = " + (W === 1 ? "1" : W.toFixed(2)), 1180, 320, {
              size: 50,
              fill: P.blue,
              q: S.q("b", 0.5, 0.6),
            });
            S.pill("guess " + (2 * W).toFixed(W === 1 ? 0 : 2).replace(/0$/, "") + ", answer 6", 1180, 430, {
              size: 42,
              fill: P.ink,
              q: S.q("b", 0.5, 3),
            });
            S.pill("loss " + (W === 1 ? "16" : f(W) < 0.1 ? "0.03" : f(W).toFixed(2)), 1180, 540, {
              size: 50,
              fill: P.mp,
              q: S.q("b", 0.5, 7),
            });
          },
        },
        {
          name: "One step in symbols",
          bg: "blue",
          t: "One step, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1395, 695, 0.7],
          chips: [
            ["c", "learning rate η", "the size of one step"],
            ["w1", "Adam", "gradient descent that adjusts its own step size"],
          ],
          say: [
            "One step, in symbols. [a]This upside down triangle, with the loss, is the gradient: which way is uphill, for every number in the model. [b]The minus sign turns us downhill. [c]Eta is the learning rate, the size of the step. Too small, and it takes forever. Too big, and you jump over the valley. [d]Then replace the old numbers by the new ones, and repeat. [w1]Smarter versions, like Adam, also adjust the size of the step by themselves.",
          ],
          draw(S) {
            const { P } = S;
            S.read("g", {
              x: 740,
              y: 440,
              z: 190,
              ly: 665,
              cols: { 1: P.ml, 4: P.mb, 5: P.mp },
              st: [
                ["a", [5], "which way is uphill", P.mp],
                ["b", [3], "so go the other way", P.ink],
                ["c", [4], "the size of the step", P.blue],
                ["d", [1, 2], "new numbers for old", P.ml],
              ],
            });
          },
        },
        {
          name: "Small batches",
          bg: "lilac",
          t: "Small *batches*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "batch", "a small group of examples used for one step"],
            ["w1", "stochastic gradient descent (SGD)", "gradient descent with a random batch for each step"],
            ["b", "epoch", "one pass over all the training examples"],
          ],
          say: [
            "Real data sets have millions of examples. Using all of them for every step is too slow. [a]So we take a small random handful, called a batch, make one step, and take the next handful. [w1]This is stochastic gradient descent.",
            "[b]When every example has been used once, we call it one epoch. [c]Here, twenty examples in batches of five make four steps per epoch.",
            "And when do we stop? We keep some examples aside, and never train on them. When the results on those stop getting better, training is over.",
          ],
          draw(S) {
            const { P } = S,
              ord = [3, 11, 6, 18, 0, 9, 14, 2, 16, 7, 12, 5, 19, 1, 8, 17, 4, 10, 15, 13],
              st = Math.max(0, S.e("a", 1)) / 1.7,
              col = [P.orange, P.yellow, P.pink, P.lilac];
            for (let i = 0; i < 20; i++) {
              const b = Math.floor(ord.indexOf(i) / 5),
                k = ord.indexOf(i) % 5,
                m = S.on("a") ? S.io(S.cl(st - b)) : 0,
                x0 = 200 + (i % 5) * 92,
                y0 = 350 + Math.floor(i / 5) * 92,
                x1 = 840 + k * 78,
                y1 = 350 + b * 92;
              S.circ(
                S.lerp(x0, x1, m),
                S.lerp(y0, y1, m) - Math.sin(m * S.PI) * 40,
                34 * S.back(S.q(1, 0.4, 0.3 + i * 0.03)),
                S.mix(P.sky, col[b], m),
                P.ink,
                5,
              );
            }
            [0, 1, 2, 3].forEach((b) =>
              S.pill("step " + (b + 1), 1310, 350 + b * 92, { size: 34, fill: P.ink, q: S.cl((st - b - 0.8) * 4) }),
            );
            S.pill("1 epoch = 4 steps", 700, 745, { size: 44, q: S.q("c", 0.5, 0.8) });
          },
        },
        {
          name: "One layer",
          bg: "paper",
          t: [
            [1, "Inside *one layer*"],
            ["b", "The bend: *ReLU*"],
          ],
          card: [880, 225, 620, 560, "b"],
          dot: [770, 745, 0.6],
          chips: [
            ["a", "linear layer", "multiply by a table of numbers, and add up"],
            ["b", "ReLU", "negative numbers become zero, the rest stays"],
            ["w1", "sigmoid", "squeezes any number into the range from zero to one"],
          ],
          say: [
            "What is inside the model? Layers. [a]One layer multiplies the input by a table of numbers, and adds them up. Here, the input is one and two. The first output is one times one, minus one times two. That is minus one. The second is two times one, plus one times two. That is four.",
            "[b]Then comes a bend, called ReLU. It turns every negative number into zero, and keeps the rest. So we get zero, and four. [w1]Another classic bend is the sigmoid. It squeezes every number into the range from zero to one.",
            "[c]Why bend at all? Without it, two layers melt into one. Times two, and then times three, is just times six. The bend is what makes deep networks powerful.",
          ],
          draw(S) {
            const { P } = S;
            const X = { x1: [240, 350, "1"], x2: [240, 640, "2"], h1: [620, 350, ""], h2: [620, 640, ""] };
            S.net(X, "x1>h1 x2>h1 x1>h2 x2>h2", {
              r: 62,
              col: { x1: P.sky, x2: P.sky, h1: P.yellow, h2: P.yellow },
              eq: (e, i) => S.q("a", 0.5, 0.3 + i * 0.15),
              el: {},
              txt: {
                h1: [
                  [1, ""],
                  [["a", 9], "−1"],
                  [["b", 3], "0"],
                ],
                h2: [
                  [1, ""],
                  [["a", 14], "4"],
                ],
              },
            });
            [
              [430, 318, "1"],
              [350, 520, "−1"],
              [350, 465, "2"],
              [430, 675, "1"],
            ].forEach(([x, y, t], i) =>
              S.pill(t, [430, 535, 360, 430][i], [318, 430, 440, 672][i], {
                size: 34,
                fill: P.ink,
                q: S.q("a", 0.4, 0.9 + i * 0.15),
              }),
            );
            if (S.on("b")) {
              const u = S.q("c", 0.6),
                pl = S.plane(960, 300, 460, 300, { q: S.q("b", 0.6, 0.3) });
              S.poly([pl(0, 0.12), pl(0.5, 0.12)], { col: P.orange, w: 13, q: S.q("b", 0.5, 1) });
              S.poly([pl(0.5, 0.12), pl(1, 0.95)], { col: P.orange, w: 13, q: S.q("b", 0.6, 1.5) });
              S.graphOf((u) => 0.12 + 0.45 / (1 + Math.exp(-(u - 0.5) * 12)), pl, {
                q: S.q("w1", 1.2, 0.8),
                col: P.blue,
                w: 9,
              });
              S.lab("ReLU", 1290, 330, { size: 36, col: P.mo, q: S.q("b", 0.5, 2) });
              S.lab("sigmoid", 1085, 430, { size: 36, col: P.mb, q: S.q("w1", 0.5, 1.4) });
              S.lab("0", 1190, 642, { size: 36, q: S.q("b", 0.4, 0.6) });
              S.pill("× 2, then × 3  =  × 6", 1190, 720, { size: 36, fill: P.ink, q: S.q("c", 0.5, 3) });
            }
          },
        },
        {
          name: "The layer in symbols",
          bg: "yellow",
          t: "One layer, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["b", "weights W", "the table of numbers inside a layer"],
            ["c", "bias b", "a small shift that is added in a layer"],
            ["w1", "multi-layer perceptron (MLP)", "a few layers with bends in between"],
          ],
          say: [
            "So one layer looks like this. [a]Take the numbers that come in, {*x* of layer *l*|x of layer l}. [b]Multiply by the weights, {*W*|W}. [c]Add the bias, {*b*|b}, a small shift. [d]Then bend, with sigma. [e]Out come the numbers for the next layer. [w1]Stack a few of these, and you have a multi layer perceptron, an M L P.",
          ],
          draw(S) {
            const { P } = S;
            S.read("n", {
              x: 760,
              y: 440,
              z: 140,
              b: 1400,
              ly: 640,
              cols: { 1: P.mb, 3: P.mo, 4: P.ml, 5: P.mb, 6: P.ml },
              st: [
                ["a", [5], "what comes in", P.blue],
                ["b", [4], "the weights", P.ml],
                ["c", [6], "a small shift", P.ml],
                ["d", [3], "the bend", P.orange],
                ["e", [1], "what goes out", P.blue],
              ],
            });
          },
        },
        {
          name: "Blame flows back",
          bg: "pink",
          t: "Blame flows *backward*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "backpropagation", "passing the blame back through the layers, to find every slope"],
            ["w2", "chain rule", "the slope of a chain is the product of the slopes"],
          ],
          say: [
            "One question is left. There may be millions of weights. How do we know which way to change each one?",
            "[a]First, run forward. The numbers flow through the layers, and we get the loss. [b]Then run backward. Every layer passes its share of the blame to the layer before. [w1]This is back propagation. [w2]It is the chain rule from school, used again and again.",
            "[c]Now every weight knows its own slope, and we take one step downhill. Libraries do this part for you.",
          ],
          draw(S) {
            const { P } = S,
              N = {},
              E = [];
            [3, 3, 3, 1].forEach((n, l) => {
              for (let i = 0; i < n; i++) N[l + "_" + i] = [250 + l * 245, n === 1 ? 500 : 330 + i * 170, ""];
            });
            for (let l = 0; l < 3; l++)
              for (let i = 0; i < 3; i++)
                for (let j = 0; j < (l === 2 ? 1 : 3); j++) E.push(l + "_" + i + "-" + (l + 1) + "_" + j);
            const pk = [];
            for (let r = 0; r < 2; r++)
              E.forEach((e) => {
                const l = +e[0],
                  [a, b] = e.split("-");
                pk.push([e, "a", 0.2 + l * 0.7 + r * 2.4, undefined, P.sky, 0.8]);
                pk.push([b + "-" + a, "b", 0.3 + (2 - l) * 0.7 + r * 2.6, undefined, P.mp, 0.8]);
              });
            const b = S.win("b", "c");
            S.net(N, E.join(" "), {
              r: 46,
              w: 5,
              ec: S.mix(P.ink, P.mp, b),
              pk,
              col: (k) => S.mix([P.sky, P.yellow, P.yellow, P.orange][+k[0]], P.pink, b * 0.5),
            });
            S.pill("loss", 1170, 500, { size: 44, fill: P.mp, q: S.q("a", 0.5, 2.2) });
            S.pill("forward", 1230, 330, { size: 40, fill: P.blue, q: S.q("a", 0.4) * (1 - S.q("b", 0.3)) });
            S.pill("backward", 1230, 330, { size: 40, fill: P.mp, q: S.q("b", 0.4, 0.2) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "The loss says how wrong the guess is. Learning makes it smaller",
            "Take small steps downhill, one small batch at a time",
            "A layer multiplies, adds, and bends. Blame flows backward",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]The loss says how wrong the guess is, and learning makes it smaller. [b]We take small steps downhill, one small batch at a time. [c]A layer multiplies, adds, and bends. And the blame flows backward, so every weight knows how to change.",
          ],
        },
      ],
    };
  })(),
);
