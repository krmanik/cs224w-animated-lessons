LESSON(
  (() => {
    const G = {
        1: [250, 330, ""],
        2: [260, 640, ""],
        3: [480, 490, ""],
        4: [720, 490, ""],
        5: [950, 330, ""],
        6: [960, 650, ""],
      },
      E = "1-2 1-3 2-3 3-4 4-5 4-6 5-6",
      O = "#FF6B35",
      B = "#3F6BFF",
      W = "#EFEAF6";
    return {
      id: "5.1",
      tex: { m: "\\t1{P(Y_v)}\\;\\t2{=}\\;\\t1{P(Y_v}\\,\\t3{|}\\,\\t4{N_v}\\t1{)}" },
      symbols: [
        { tex: "Y_v", col: "#E0480E", say: "Y sub v", mean: "the label of node v, for example honest or fraud" },
        { tex: "N_v", col: "#2456F5", say: "N sub v", mean: "the neighbors of node v" },
        { tex: "P(a|b)", col: "#7A45E6", say: "P of a, given b", mean: "the chance of a, when you already know b" },
      ],
      scenes: [
        {
          name: "Fill in the blanks",
          bg: "blue",
          open: {
            n: "5.1",
            t: "Fill in the|*missing labels*",
            sub: "A few known nodes can teach us about all the others",
            size: 112,
          },
          dot: [985, 720, 0.8],
          say: [
            "Imagine a payment network. A few people are known to be honest. [a]A few are known cheats. [b]And everybody else? Nobody knows.",
            "Can we guess the missing labels, just by looking at who is connected to whom?",
          ],
          draw(S) {
            const { P } = S;
            const N = {
                a: [1080, 250, ""],
                b: [1300, 210, ""],
                c: [1200, 400, ""],
                d: [1420, 390, ""],
                e: [1290, 580, ""],
                f: [1470, 610, ""],
              },
              q = S.q("b", 0.5);
            S.net(N, "a-b a-c b-c b-d c-d c-e d-e d-f e-f", {
              r: 54,
              col: {
                a: S.mix(P.cream, P.yellow, S.q(1, 0.5, 3)),
                b: S.mix(P.cream, P.yellow, S.q(1, 0.5, 3.3)),
                e: S.mix(P.cream, P.orange, S.q("a", 0.5)),
                f: S.mix(P.cream, P.orange, S.q("a", 0.5, 0.3)),
                c: P.cream,
                d: P.cream,
              },
              txt: {
                c: [
                  [1, ""],
                  ["b", "?"],
                ],
                d: [
                  [1, ""],
                  ["b", "?"],
                ],
              },
            });
          },
        },
        {
          name: "A little help",
          bg: "paper",
          t: [[1, "Some labels *known*, some not"]],
          dot: [1360, 620, 1.05],
          chips: [
            ["c", "semi-supervised node classification", "find the missing labels when only some nodes have one"],
          ],
          say: [
            "Here is the problem in general. [a]Some nodes have a label, orange or blue. [b]The gray ones do not. We want to find a label for every gray node.",
            "[c]This is called semi supervised node classification. Semi, because we know only a few of the answers. It is used to sort documents, to stop spam, and to find fraud.",
          ],
          draw(S) {
            const { P } = S,
              a = S.q("a", 0.6);
            S.net(G, E, {
              r: 66,
              id: "g5",
              col: { 1: S.mix(W, O, a), 2: S.mix(W, O, a), 5: S.mix(W, B, a), 6: S.mix(W, B, a), 3: W, 4: W },
              txt: {
                3: [
                  [1, ""],
                  ["b", "?"],
                ],
                4: [
                  [1, ""],
                  ["b", "?"],
                ],
              },
            });
            S.pill("a few answers known", 1330, 330, { size: 40, fill: P.ink, q: S.q("c", 0.5, 0.6) });
          },
        },
        {
          name: "Friends give it away",
          bg: "yellow",
          t: "Why do neighbors *help?*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "correlation", "two things tend to go together"],
            ["w2", "homophily", "similar people connect with each other"],
            ["w3", "influence", "connected people become similar"],
          ],
          say: [
            "Why should the neighbors tell us anything? Because the labels of connected nodes often go together. [w1]That is called correlation, and there are two reasons for it.",
            "[a]One: similar people connect. Runners know other runners. [w2]This is called homophily. Birds of a feather flock together.",
            "[b]Two: connected people become similar. Your friend keeps playing you a song, until you love it too. [w3]This is called influence.",
          ],
          draw(S) {
            const { P } = S,
              h = S.io(S.e("a", 1) / 1.6),
              m = S.q("b", 1.2, 2.6);
            S.side(
              [
                [
                  "a",
                  "homophily",
                  "alike, so they connect",
                  P.white,
                  () => {
                    const d = S.lerp(185, 95, h);
                    S.link(S.sFace(-d, 15, 78), S.sFace(d, 15, 78), { w: 11, col: P.orange, q: S.q("a", 0.5, 2.6) });
                    S.face("ana", -d, 15, 78);
                    S.face("dia", d, 15, 78);
                    S.ico("trophy", -d, -100, 28);
                    S.ico("trophy", d, -100, 28);
                  },
                ],
                [
                  "b",
                  "influence",
                  "connected, so they become alike",
                  P.white,
                  () => {
                    const p = S.link(S.sFace(-135, 15, 78), S.sFace(135, 15, 78), { w: 11 });
                    S.face("ben", -135, 15, 78);
                    S.face("cal", 135, 15, 78, { mood: m > 0.5 ? "joy" : "happy" });
                    S.ico("music", -135, -100, 30);
                    S.at(
                      S.lerp(-135, 135, m),
                      S.lerp(-100, -100, m) - Math.sin(m * S.PI) * 40,
                      () => S.ico("music", 0, 0, 30),
                      { a: S.cl(m * 6) },
                    );
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 225, h: 480, ts: 50 },
            );
          },
        },
        {
          name: "Guilt by association",
          bg: "pink",
          t: "Guilt by *association*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          bub: { 2: ["But one bad friend proves nothing!", 1130, 320, 440, [0.6, 1]] },
          chips: [["w1", "guilt by association", "a node is judged by its neighbors"]],
          say: [
            "Either way, neighbors carry a hint. [a]If most of your neighbors are cheats, you are probably a cheat too. [w1]This is called guilt by association.",
            "Dot: But one bad friend proves nothing!",
            "True. So we never look at one neighbor alone. We weigh all of them, [b]and we also look at the facts about the node itself.",
          ],
          draw(S) {
            const { P } = S,
              a = S.q("a", 0.6, 0.4),
              N = { v: [560, 510, ""], a: [330, 330, ""], b: [300, 570, ""], c: [540, 730, ""], d: [800, 360, ""] };
            S.net(N, "v-a v-b v-c v-d", {
              r: 60,
              rr: { v: 78 },
              col: { a: O, b: O, c: O, d: B, v: S.mix(W, O, a * 0.8) },
              pk: [
                ["a-v", "a", 0.2, undefined, O],
                ["b-v", "a", 0.4, undefined, O],
                ["c-v", "a", 0.6, undefined, O],
                ["d-v", "a", 0.8, undefined, B],
              ],
              txt: {
                v: [
                  [1, "?"],
                  [["a", 1.6], "75%"],
                ],
              },
              size: 44,
            });
            S.pill("+ facts about the node", 860, 620, { size: 38, fill: P.ink, q: S.q("b", 0.5, 0.4) });
          },
        },
        {
          name: "Three steps",
          bg: "lilac",
          t: "The plan has *three steps*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "collective classification", "label all the nodes together, so they can help each other"],
            ["a", "local classifier", "guesses a label from the facts of the node alone"],
            ["b", "relational classifier", "guesses a label from the labels of the neighbors"],
            ["c", "collective inference", "repeat the guessing until the labels settle"],
          ],
          say: [
            "So here is the plan, in three steps. [w1]It is called collective classification, because all the nodes are labeled together. [a]Step one, the local classifier. Guess every label from the facts of the node alone. No network yet.",
            "[b]Step two, the relational classifier. Guess again, now looking at the labels of the neighbors.",
            "[c]Step three, collective inference. Repeat step two, again and again, so the hints travel through the network, until the labels stop changing.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.6, 0.6),
              c = S.q("c", 0.8, 1.2),
              A = S.q("a", 0.6, 0.5),
              X = { 1: [A, O], 2: [A, B], 3: [A, O], 4: [A, B], 5: [A, O], 6: [A, B] },
              to = { 2: O, 5: B };
            const N = {};
            for (const k in G) N[k] = [G[k][0] * 0.82 + 20, G[k][1] * 0.86 + 50, ""];
            const E2 = E.split(" ");
            S.net(N, E, {
              r: 52,
              col: (k) => {
                let v = S.mix(W, X[k][1], X[k][0]);
                if (k === "2") v = S.mix(v, O, b);
                if (k === "5") v = S.mix(v, B, c);
                return v;
              },
              pk: [
                ...E2.flatMap((e) => {
                  const [p, q] = e.split("-");
                  return [
                    [p + "-" + q, "b", 0.2],
                    [q + "-" + p, "b", 0.2],
                    [p + "-" + q, "c", 0.4],
                    [q + "-" + p, "c", 0.4],
                    [p + "-" + q, "c", 2.4],
                    [q + "-" + p, "c", 2.4],
                  ];
                }),
              ],
            });
            S.list(
              [
                ["a", "1. look at the facts", P.ink, 0.2],
                ["b", "2. look at the neighbors", P.blue, 0.2],
                ["c", "3. repeat", P.orange, 0.2],
              ],
              1210,
              330,
              { dy: 110, size: 38 },
            );
          },
        },
        {
          name: "One small promise",
          bg: "blue",
          t: "One *assumption*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          chips: [["w1", "Markov assumption", "the direct neighbors tell you all you need"]],
          say: [
            "We make one assumption, to keep things simple. [a]To guess the label of a node, its direct neighbors are enough. Read the bar as: when we know.",
            "[b]Nodes further away still matter. But they reach you only through your neighbors, step by step, as we repeat. [w1]This is called a Markov assumption.",
            "The next two lessons show three ways to do it.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("b", 0.6),
              b = S.q("b", 0.6, 0.6);
            S.read("m", {
              x: 740,
              y: S.lerp(440, 340, u),
              z: S.lerp(150, 105, u),
              cols: { 1: P.mo, 4: P.mb },
              ly: S.lerp(640, 470, u),
              st: [
                ["a", [4], "the direct neighbors", P.blue],
                ["b", null],
              ],
            });
            if (S.on("b"))
              S.net({ a: [260, 640, ""], b: [500, 640, ""], c: [740, 640, ""], v: [980, 640, "v"] }, "a-b b-c c-v", {
                at: "b",
                r: 58,
                col: { a: P.lilac, b: P.sky, c: P.sky, v: P.orange },
                pk: [
                  ["a-b", "b", 1.4, undefined, P.lilac],
                  ["b-c", "b", 2.8, undefined, P.lilac],
                  ["c-v", "b", 4.2, undefined, P.lilac],
                ],
              });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Some labels are known, and we guess the rest",
            "Neighbors help, because similar people connect, and connected people become similar",
            "Guess from the facts, look at the neighbors, repeat",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A few labels are known, and we want to guess the rest. [b]Neighbors help, because similar people connect, and connected people become similar. [c]So guess from the facts first, then look at the neighbors, and repeat.",
          ],
        },
      ],
    };
  })(),
);
