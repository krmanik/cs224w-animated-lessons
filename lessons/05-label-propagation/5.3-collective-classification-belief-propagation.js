LESSON(
  (() => {
    const F = ["ana", "ben", "cal", "dia", "eli"];
    return {
      id: "5.3",
      tex: {
        m: "\\t1{m_{i\\rightarrow j}(c)}\\t2{=}\\mathop{\\t3{\\sum}}\\limits_{\\t3{c'}}\\t4{\\psi(c',c)}\\,\\t5{\\phi_i(c')}\\mathop{\\t6{\\prod}}\\limits_{\\t6{k\\neq j}}\\t7{m_{k\\rightarrow i}(c')}",
        b: "\\t1{b_i(c)}\\;\\t2{=}\\;\\t3{\\phi_i(c)}\\;\\mathop{\\t4{\\prod}}\\limits_{\\t4{j\\in N_i}}\\;\\t5{m_{j\\rightarrow i}(c)}",
      },
      symbols: [
        {
          tex: "m_{i\\rightarrow j}(c)",
          col: "#E0480E",
          say: "the message from i to j",
          mean: "how strongly i believes that j has label c",
        },
        { tex: "\\phi_i(c)", col: "#D42A68", say: "phi", mean: "what i believed about itself before asking anybody" },
        { tex: "\\psi(c',c)", col: "#2456F5", say: "psi", mean: "how well two labels go together on one edge" },
        { tex: "\\prod", col: "#7A45E6", say: "product", mean: "multiply them all together" },
        { tex: "b_i(c)", col: "#E0480E", say: "b", mean: "the final belief: how strongly i has label c" },
      ],
      scenes: [
        {
          name: "Nodes that talk",
          bg: "blue",
          open: { n: "5.3", t: "Belief|*propagation*", sub: "Nodes pass messages until they agree", size: 118 },
          dot: [890, 745, 0.68],
          chips: [["w1", "belief propagation", "nodes pass messages about what they believe, until they agree"]],
          say: [
            "Imagine nodes that can talk, but only to their direct neighbors. [a]They pass short messages, listen, and pass on what they learned. [b]After a while, they all agree.",
            "[w1]This is belief propagation.",
          ],
          draw(S) {
            const { P } = S,
              N = {
                a: [1090, 280, "ana", "face"],
                b: [1390, 250, "ben", "face"],
                c: [1240, 470, "cal", "face"],
                d: [1440, 600, "dia", "face"],
                e: [1090, 620, "eli", "face"],
              },
              E = "a-b a-c b-c c-d c-e d-e",
              pk = [];
            E.split(" ").forEach((e, i) => {
              const [x, y] = e.split("-");
              for (let r = 0; r < 4; r++)
                pk.push([e, "a", 0.2 + r * 2 + i * 0.1], [y + "-" + x, "a", 1.2 + r * 2 + i * 0.1]);
            });
            S.net(N, E, {
              r: 76,
              pk,
              w: 8,
              mood: S.on("b") ? { a: "joy", b: "joy", c: "joy", d: "joy", e: "joy" } : {},
            });
          },
        },
        {
          name: "A warm-up",
          bg: "paper",
          t: [
            [1, "How long is the *line?*"],
            [3, "The same on a *tree*"],
          ],
          dot: [1410, 705, 0.8],
          say: [
            "Here is a warm up. People stand in a line, in the dark. Each one can only whisper to the next one. How many are they?",
            "[a]The first says: one. The second adds one, and says: two. [b]Three. Four. And the last one knows: we are five. Nobody ever saw the whole line.",
            "[t]It works on a tree too. The leaves start. [u]Each node waits for everyone below it, adds them up, adds one for itself, and passes it on. The top node learns the total: seven.",
          ],
          draw(S) {
            const { P } = S;
            S.show(1, "t", () => {
              const X = (i) => 270 + i * 250;
              const N = {};
              F.forEach((f, i) => (N["p" + i] = [X(i), 470, f, "face"]));
              const cu = [
                ["a", 0.4],
                ["a", 2.6],
                ["b", -0.2],
                ["b", 0.7],
              ];
              S.net(N, "p0>p1 p1>p2 p2>p3 p3>p4", {
                r: 84,
                eq: (e, i) => S.q(cu[i][0], 0.4, cu[i][1] - 0.1),
                pk: cu.map((c, i) => ["p" + i + ">p" + (i + 1), c[0], c[1], String(i + 1), undefined, 1.2]),
                ps: 44,
              });
              [1, 2, 3, 4, 5].forEach((v, i) =>
                S.pill(String(v), X(i), 620, {
                  size: 50,
                  fill: i === 4 ? P.orange : P.ink,
                  q: S.q(
                    ...[
                      ["a", 0.5, 0],
                      ["a", 0.5, 1.6],
                      ["b", 0.5, -0.3],
                      ["b", 0.5, 0.8],
                      ["b", 0.5, 2],
                    ][i],
                  ),
                }),
              );
            });
            if (S.on("t")) {
              const N = {
                  r: [700, 280, ""],
                  a: [450, 480, ""],
                  b: [950, 480, ""],
                  c: [330, 700, ""],
                  d: [570, 700, ""],
                  e: [830, 700, ""],
                  f: [1070, 700, ""],
                },
                v = { c: "1", d: "1", e: "1", f: "1", a: "3", b: "3", r: "7" },
                at = (k) => ("cdef".includes(k) ? ["t", 1] : k === "r" ? ["u", 5.6] : ["u", 1.6]);
              S.net(N, "c>a d>a e>b f>b a>r b>r", {
                at: "t",
                r: 60,
                col: (k) => S.mix(P.sky, P.yellow, S.q(at(k)[0], 0.4, at(k)[1])),
                ring: { r: [P.orange, S.q("u", 0.5, 5.6)] },
                txt: Object.fromEntries(
                  Object.keys(N).map((k) => [
                    k,
                    [
                      ["t", ""],
                      [at(k), v[k]],
                    ],
                  ]),
                ),
                pk: [
                  ["c>a", "u", 0.2, "1"],
                  ["d>a", "u", 0.2, "1"],
                  ["e>b", "u", 0.2, "1"],
                  ["f>b", "u", 0.2, "1"],
                  ["a>r", "u", 4, "3"],
                  ["b>r", "u", 4, "3"],
                ],
                ps: 40,
              });
            }
          },
        },
        {
          name: "What is in a message?",
          bg: "yellow",
          t: "What is *in* a message?",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [
            ["w1", "message", "what node i thinks about the label of node j"],
            ["b", "prior belief φ", "what a node believes about itself at the start"],
            ["c", "label potential ψ", "a table that says how well two labels go together"],
          ],
          say: [
            "[w1]For labels, a message is not a count. It is an opinion. Node i tells node j: [a]I think you are this likely to be honest, and this likely to be a cheat.",
            "To write that message, node i needs three things. [b]One: what it believes about itself, called phi. [c]Two: how labels go together, called psi. Honest people mostly deal with honest people. [d]Three: what its other neighbors have told it.",
          ],
          draw(S) {
            const { P } = S,
              N = { k1: [240, 340, ""], k2: [240, 670, ""], i: [520, 505, "i"], j: [900, 505, "j"] };
            S.net(N, "k1>i k2>i i>j", {
              r: 60,
              rr: { k1: 46, k2: 46 },
              col: { i: P.orange, j: P.yellow },
              hl: { "i>j": S.win(1, 2), "k1>i": S.win("d", null), "k2>i": S.win("d", null) },
              hc: { "k1>i": P.ml, "k2>i": P.ml },
              pk: [
                ["i>j", "a", 0.3],
                ["k1>i", "d", 0.4],
                ["k2>i", "d", 0.7],
              ],
            });
            S.bars(
              [
                ["honest", 0.62, P.sky],
                ["cheat", 0.38, P.pink],
              ],
              710,
              430,
              220,
              150,
              { max: 1, q: (i) => S.q("a", 0.6, 1 + i * 0.8) * (1 - S.q(2, 0.4)), base: 0, size: 24 },
            );
            S.list(
              [
                ["b", "φ: my own belief", P.mp, 0.2],
                ["c", "ψ: what goes together", P.blue, 0.2],
                ["d", "what others told me", P.ml, 0.3],
              ],
              1215,
              320,
              { dy: 105, size: 36 },
            );
          },
        },
        {
          name: "The message formula",
          bg: "blue",
          t: "The message, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "Now the formula. It looks long, but you know every piece. [a]On the left is the message: how strongly {*i*|i} believes that {*j*|j} has label {*c*|c}. [b]We go through every label that {*i*|i} itself could have. [c]Psi: do these two labels go together? [d]Phi: how likely is that label for {*i*|i}? [e]And the big Pi means: multiply what all the other neighbors have said. We leave out {*j*|j}, because {*j*|j} knows its own opinion.",
            "How does it start? All the messages begin at one, which means: no opinion yet. Then every node sends, again and again, until the messages settle.",
          ],
          draw(S) {
            const { P } = S;
            S.read("m", {
              x: 800,
              y: 445,
              z: 105,
              a: 125,
              b: 1480,
              ly: 640,
              cols: { 1: P.mo, 3: P.ink, 4: P.mb, 5: P.mp, 6: P.ml, 7: P.ml },
              st: [
                ["a", [1], "the message", P.orange],
                ["b", [3], "every label i could have", P.ink],
                ["c", [4], "do they go together?", P.blue],
                ["d", [5], "my own belief", P.mp],
                ["e", [6, 7], "what the others said", P.ml],
              ],
            });
          },
        },
        {
          name: "Try it with numbers",
          bg: "lilac",
          t: "Try it *with numbers*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Let us try it. [a]Node {*i*|i} believes: I am honest with seventy percent, a cheat with thirty. [b]Equal labels go together with zero point eight. Different ones with zero point two. And {*i*|i} has no other neighbors.",
            "[c]How strongly does {*i*|i} say that {*j*|j} is honest? Zero point eight times zero point seven, plus zero point two times zero point three. That is zero point six two.",
            "[d]And a cheat? Zero point two times zero point seven, plus zero point eight times zero point three. That is zero point three eight.",
          ],
          draw(S) {
            const { P } = S;
            S.net({ i: [250, 350, "i"], j: [250, 660, "j"] }, "i>j", {
              r: 62,
              col: { i: P.orange, j: P.yellow },
              pk: [
                ["i>j", "c", 5.6],
                ["i>j", "d", 5.6],
              ],
            });
            S.pill("honest 0.7", 500, 315, { size: 36, fill: P.sky, q: S.q("a", 0.5, 0.6) });
            S.pill("cheat 0.3", 500, 390, { size: 36, fill: P.pink, q: S.q("a", 0.5, 1.8) });
            S.mat(
              [
                ["0.8", "0.2"],
                ["0.2", "0.8"],
              ],
              1130,
              390,
              150,
              96,
              {
                at: "b",
                cl: ["honest", "cheat"],
                rl: ["honest", "cheat"],
                lc: [P.sky, P.pink],
                ls: 28,
                size: 44,
                hot: (i, j) => (j === 0 ? S.win(["c", 2.4], "d") : S.win(["d", 1], null)),
              },
            );
            S.lab("0.8 × 0.7 + 0.2 × 0.3 =", 760, 590, { size: 50, q: S.q("c", 0.5, 3) });
            S.pill("0.62", 1170, 590, { size: 54, fill: P.sky, q: S.q("c", 0.5, 7) });
            S.lab("0.2 × 0.7 + 0.8 × 0.3 =", 760, 710, { size: 50, q: S.q("d", 0.5, 1.4) });
            S.pill("0.38", 1170, 710, { size: 54, fill: P.pink, q: S.q("d", 0.5, 5) });
          },
        },
        {
          name: "The final belief",
          bg: "pink",
          t: "The *final* belief",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["a", "belief", "what a node finally thinks about its own label"]],
          say: [
            "When the messages have settled, each node decides. [a]Its belief is its own starting belief, [b]multiplied by all the messages that came in.",
            "[c]Say {*j*|j} starts undecided, half and half. Two neighbors say honest: zero point six two, and zero point seven four. Multiply, and make the two results add up to one. [d]Now {*j*|j} is honest with eighty two percent. Two weak hints made one strong belief.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("b", {
              x: 740,
              y: S.lerp(440, 340, u),
              z: S.lerp(150, 105, u),
              ly: S.lerp(665, 480, u),
              cols: { 1: P.mo, 3: P.mp, 4: P.ml, 5: P.ml },
              st: [
                ["a", [3], "where I started", P.mp],
                ["b", [4, 5], "all incoming messages", P.ml],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              S.lab("honest:  0.5 × 0.62 × 0.74 = 0.229", 580, 560, { size: 44, q: S.q("c", 0.5, 3) });
              S.lab("cheat:  0.5 × 0.38 × 0.26 = 0.049", 580, 650, { size: 44, q: S.q("c", 0.5, 4.5) });
              S.pill("82%", 1130, 560, { size: 54, fill: P.sky, q: S.q("d", 0.5, 0.4) });
              S.pill("18%", 1130, 650, { size: 44, fill: P.pink, q: S.q("d", 0.5, 1) });
            }
          },
        },
        {
          name: "The echo problem",
          bg: "yellow",
          t: "Loops make an *echo*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [["w1", "loopy belief propagation", "belief propagation on a graph with loops"]],
          say: [
            "There is one catch. In a line or a tree, every message is fresh news. But with a loop, [a]your own opinion can travel around, and come back to you. You hear it, and think: somebody agrees with me! [g]On each trip around the loop, the same hint counts again. Two to one. Then four to one. Then eight to one. And you become too sure.",
            "[b]We can still run it. [w1]That is called loopy belief propagation. It may never settle. But real loops are often long, or have a weak link, so in practice it often works well.",
          ],
          draw(S) {
            const { P } = S,
              N = { a: [430, 330, ""], b: [740, 330, ""], c: [740, 660, ""], d: [430, 660, ""] },
              E = ["a>b", "b>c", "c>d", "d>a"],
              pk = [];
            for (let r = 0; r < 12; r++) pk.push([E[r % 4], "a", 0.3 + r * 1.2]);
            S.net(N, E.join(" "), {
              r: S.lerp(62, 62, 1),
              rr: {
                a:
                  62 +
                  Math.min(
                    4,
                    (() => {
                      const u = Math.max(0, S.e("a", 0.3) / 4.8),
                        n = Math.floor(u);
                      return n ? n - 1 + S.io(S.cl((u - n) * 10)) : 0;
                    })(),
                  ) *
                    7,
              },
              col: (k) => (k === "a" ? P.orange : P.sky),
              pk,
            });
            S.pill("echo!", 585, 495, { size: 50, fill: P.ink, q: S.q("a", 0.5, 5) });
            S.flip(
              [
                ["g", "2 to 1"],
                [["g", 5], "4 to 1"],
                [["g", 6.6], "8 to 1"],
              ],
              (t) => S.pill(t, 1180, 600, { size: 50, fill: P.blue, q: S.q("g", 0.5, 3.4) }),
            );
            S.list(
              [
                ["b", "may never settle", P.ink, 2.2],
                ["b", "often works anyway", P.orange, 6],
              ],
              1180,
              340,
              { dy: 105, size: 40 },
            );
          },
        },
        {
          name: "Good and bad",
          bg: "lilac",
          t: "What is *good*, what is *hard*",
          dot: [800, 790, 0.5],
          say: [
            "So, should you use it? [a]It is easy to program, and all the nodes can work at the same time. [b]It is also flexible. Psi can say that equal labels go together, or that opposite labels do.",
            "[c]But somebody has to choose psi. Usually, it is learned from data. And that can be tricky when the messages do not settle.",
          ],
          draw(S) {
            const { P } = S,
              tab = (a, b, y) =>
                [a, b, b, a].forEach((v, i) =>
                  S.cell(v, -45 + (i % 2) * 90, y - 40 + (i >> 1) * 80, 82, 72, {
                    size: 32,
                    lw: 5,
                    r: 14,
                    hot: v === "0.8" ? 1 : 0,
                  }),
                );
            S.side(
              [
                [
                  "a",
                  "Easy and parallel",
                  "all nodes send at once",
                  P.white,
                  () => {
                    const N = {
                      a: [-120, -70, ""],
                      b: [120, -70, ""],
                      c: [120, 90, ""],
                      d: [-120, 90, ""],
                      e: [0, 10, ""],
                    };
                    S.net(N, "a-e b-e c-e d-e", {
                      at: "a",
                      d: 0.1,
                      r: 34,
                      col: P.sky,
                      pk: ["a-e", "b-e", "c-e", "d-e"].flatMap((e) => [0.8, 2.6, 4.4].map((t) => [e, "a", t])),
                      ps: 16,
                    });
                  },
                ],
                [
                  "b",
                  "Flexible",
                  "any rule for pairs of labels",
                  P.white,
                  () => {
                    S.show("b", ["b", 5], () => tab("0.8", "0.2", 10));
                    S.show(["b", 5], null, () => tab("0.2", "0.8", 10));
                  },
                ],
                [
                  "c",
                  "Psi must be learned",
                  "from examples with labels",
                  P.white,
                  () => {
                    S.mach("ψ = ?", 0, 10, 250, 140, { size: 50 });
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
            "Each node tells its neighbors what it believes about them",
            "A belief is your own start, multiplied by every message you get",
            "Loops can echo, but it often works anyway",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Each node tells its neighbors what it believes about them. [b]A final belief is your own starting point, multiplied by every message you get. [c]Loops can create an echo, but in practice it often works anyway.",
          ],
        },
      ],
    };
  })(),
);
