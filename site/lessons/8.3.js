(window.BUILD=window.BUILD||{})["8.3"]={"say":["A student who has seen the exam questions gets full marks, and has learned nothing. Models can cheat in the same way. So we split our data. With graphs, that is harder than it sounds.","We make three piles. The training set is for learning. The validation set is for choosing settings, such as the number of layers. The test set is for the final exam. Nobody touches it before the end.","A single split can be lucky, so we often repeat it with several random splits, and report the average.","With photos, splitting is easy. Every photo stands alone. Photo five knows nothing about photo one.","But nodes talk to each other. If node five is in the test set, and node one is in the training set, messages still flow between them. The exam leaks into the lesson! There are two honest ways to deal with it.","Way one. Everybody sees the whole graph, and we split only the labels. We train on the labels of nodes one and two, we choose settings on three and four, and we test on five and six.","This is called the transductive setting. It fits when there is one graph, and it is known from the start, such as one big social network. It works for questions about nodes and edges, but not about whole graphs.","Way two. Cut the edges between the piles. Now there are three separate graphs, and no message can leak.","This is called the inductive setting. It is harder, because the model must work on a graph it has never seen. That is exactly what we want for molecules, where each one is its own graph.","Predicting missing links is the trickiest case. The answers are the edges, and the messages also need edges.","So give each edge a job. Message edges carry messages. Supervision edges are hidden from the network, and it has to guess them. If the network could see an edge that it should guess, that would be cheating.","In one graph, we sort the edges into four kinds, and use them stage by stage. In training, the message edges are used to guess the supervision edges. In validation, the network may use both of those, to guess the validation edges. And in the test, it uses all three, to guess the test edges.","At each stage we use everything that is already known, and nothing more. Just like in real life, where the network grows, and you guess what comes next.","Three things to remember. Keep the test set locked away until the end. If everyone shares one graph, and only the labels are hidden, it is transductive. If the test comes on a new graph, it is inductive. And for link prediction, never show the network an edge that you want it to guess."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.6448]],"g1":0},{"g0":1,"cues":[["a",1,0.1055],["b",1,0.2764],["c",1,0.6533],["w1",2,0.2843]],"g1":2},{"g0":3,"cues":[["a",3,0.3232],["b",4,0],["w1",4,0.6442]],"g1":4},{"g0":5,"cues":[["a",5,0.2253],["b",6,0]],"g1":6},{"g0":7,"cues":[["a",7,0.0874],["b",8,0]],"g1":8},{"g0":9,"cues":[["a",10,0],["w1",10,0.1214],["b",10,0.267]],"g1":10},{"g0":11,"cues":[["a",11,0.268],["b",11,0.5155],["c",11,0.7938]],"g1":12},{"g0":13,"cues":[["a",13,0.0909],["b",13,0.2483],["c",13,0.7133]],"g1":13}],"glyphs":[],"math":{},"symbols":[],"words":[{"word":"training set","mean":"the examples the model learns from"},{"word":"validation set","mean":"the examples for choosing settings"},{"word":"test set","mean":"the examples for the final check, untouched until the end"},{"word":"random split","mean":"cutting the data into the three sets by chance"},{"word":"data leakage","mean":"the model sees something in training that belongs to the test"},{"word":"transductive setting","mean":"one graph for all, and only the labels are split"},{"word":"inductive setting","mean":"separate graphs for training, validation and test"},{"word":"message edge","mean":"an edge the network may use for its messages"},{"word":"supervision edge","mean":"an edge the network has to guess"}]};
LESSON(
  (() => {
    const G = { a: [230, 340], b: [250, 600], c: [440, 470], d: [650, 340], e: [660, 620], f: [880, 480] },
      E = "a-b a-c b-c c-d c-e d-e d-f e-f".split(" "),
      NN = () => Object.fromEntries(Object.entries(G).map(([k, p]) => [k, [...p, ""]]));
    return {
      id: "8.3",
      tex: {},
      symbols: [],
      scenes: [
        {
          name: "A fair exam",
          bg: "blue",
          open: { n: "8.3", t: "A fair|*exam*", sub: "How to split a graph for training and testing", size: 140 },
          dot: [985, 720, 0.8],
          say: [
            "A student who has seen the exam questions gets full marks, and has learned nothing. Models can cheat in the same way. [a]So we split our data. With graphs, that is harder than it sounds.",
          ],
          draw(S) {
            const { P } = S,
              s = S.q("a", 0.9, 0.6);
            S.at(
              1290,
              430,
              () => {
                [
                  [-1, P.yellow],
                  [0, P.lilac],
                  [1, P.orange],
                ].forEach(([k, c]) => {
                  S.rr(-190 + 0, -240 + (k + 1) * 165 + k * s * 16, 380, 150, 22);
                  S.fill(c, P.ink, 7);
                });
                ["train", "validate", "test"].forEach((t, k) =>
                  S.txt(t, 0, -165 + k * 165 + (k - 1) * s * 16, {
                    size: 54,
                    f: S.F.h,
                    col: S.onCol([P.yellow, P.lilac, P.orange][k]),
                  }),
                );
              },
              { k: S.back(S.q(1, 0.6, 0.5)) },
            );
          },
        },
        {
          name: "Train, validate, test",
          bg: "yellow",
          t: "Three *piles*",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "training set", "the examples the model learns from"],
            ["b", "validation set", "the examples for choosing settings"],
            ["c", "test set", "the examples for the final check, untouched until the end"],
            ["w1", "random split", "cutting the data into the three sets by chance"],
          ],
          say: [
            "We make three piles. [a]The training set is for learning. [b]The validation set is for choosing settings, such as the number of layers. [c]The test set is for the final exam. Nobody touches it before the end.",
            "A single split can be lucky, [w1]so we often repeat it with several random splits, and report the average.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                ["a", "train", "learn the weights", P.white, () => S.ico("book", 0, 0, 80)],
                ["b", "validate", "choose the settings", P.white, () => S.ico("check", 0, 0, 80)],
                ["c", "test", "the final exam", P.white, () => S.ico("lock", 0, 0, 80)],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Why graphs are different",
          bg: "paper",
          t: [
            [1, "Photos stand *alone*"],
            ["b", "Nodes *talk to each other*"],
          ],
          dot: [1400, 700, 0.8],
          chips: [["w1", "data leakage", "the model sees something in training that belongs to the test"]],
          say: [
            "With photos, splitting is easy. [a]Every photo stands alone. Photo five knows nothing about photo one.",
            "[b]But nodes talk to each other. If node five is in the test set, and node one is in the training set, messages still flow between them. [w1]The exam leaks into the lesson! There are two honest ways to deal with it.",
          ],
          draw(S) {
            const { P } = S;
            S.show(1, "b", () => {
              for (let i = 0; i < 6; i++)
                S.at(
                  300 + (i % 3) * 300,
                  350 + Math.floor(i / 3) * 260,
                  () => {
                    S.rr(-110, -95, 220, 190, 18);
                    S.fill([P.yellow, P.pink, P.sky, P.lilac, P.orange, P.cream][i], P.ink, 6);
                    S.txt(String(i + 1), 0, 3, { size: 80, f: S.F.h });
                  },
                  { k: S.back(S.q(1, 0.45, 0.4 + i * 0.12)) },
                );
            });
            if (S.on("b")) {
              const N = Object.fromEntries(
                Object.entries(G).map(([k, p], i) => [k, [p[0] + 60, p[1] + 20, String(i + 1)]]),
              );
              S.net(N, E.join(" "), {
                at: "b",
                r: 62,
                col: { a: P.yellow, b: P.yellow, c: P.lilac, d: P.lilac, e: P.orange, f: P.orange },
                pk: [0, 1, 2].flatMap((r) => [
                  ["e-c", "b", 2.4 + r * 2.4, undefined, P.orange],
                  ["c-a", "b", 3.4 + r * 2.4, undefined, P.orange],
                ]),
              });
              S.pill("train", 1230, 300, { size: 42, fill: P.yellow, q: S.q("b", 0.5, 1) });
              S.pill("validate", 1230, 390, { size: 42, fill: P.lilac, q: S.q("b", 0.5, 1.2) });
              S.pill("test", 1230, 480, { size: 42, q: S.q("b", 0.5, 1.4) });
            }
          },
        },
        {
          name: "Way one: hide only labels",
          bg: "pink",
          t: "Way 1: hide only *the labels*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["b", "transductive setting", "one graph for all, and only the labels are split"]],
          say: [
            "Way one. Everybody sees the whole graph, [a]and we split only the labels. We train on the labels of nodes one and two, we choose settings on three and four, and we test on five and six.",
            "[b]This is called the transductive setting. It fits when there is one graph, and it is known from the start, such as one big social network. It works for questions about nodes and edges, but not about whole graphs.",
          ],
          draw(S) {
            const { P } = S,
              N = Object.fromEntries(Object.entries(G).map(([k, p], i) => [k, [p[0], p[1], String(i + 1)]]));
            const c = {
              a: [P.yellow, 0.4],
              b: [P.yellow, 0.4],
              c: [P.lilac, 3],
              d: [P.lilac, 3],
              e: [P.orange, 5.4],
              f: [P.orange, 5.4],
            };
            S.net(N, E.join(" "), { r: 60, col: (k) => S.mix("#EFEAF6", c[k][0], S.q("a", 0.5, c[k][1])) });
            [
              ["train", P.yellow, 2],
              ["validate", P.lilac, 4.2],
              ["test", P.orange, 6.8],
            ].forEach(([t, f, d], i) => S.pill(t, 1200, 310 + i * 95, { size: 44, fill: f, q: S.q("a", 0.5, d) }));
            S.pill("transductive: one graph for all", 560, 745, { size: 40, fill: P.ink, q: S.q("b", 0.5, 0.6) });
          },
        },
        {
          name: "Way two: cut the graph",
          bg: "lilac",
          t: "Way 2: *cut* the graph",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["b", "inductive setting", "separate graphs for training, validation and test"]],
          say: [
            "Way two. [a]Cut the edges between the piles. Now there are three separate graphs, and no message can leak.",
            "[b]This is called the inductive setting. It is harder, because the model must work on a graph it has never seen. That is exactly what we want for molecules, where each one is its own graph.",
          ],
          draw(S) {
            const { P } = S,
              s = S.q("a", 0.9, 0.8),
              off = { a: [-20, 0], b: [-20, 0], c: [20, -60], d: [50, -40], e: [70, 5], f: [90, 10] },
              N = Object.fromEntries(
                Object.entries(G).map(([k, p], i) => [
                  k,
                  [p[0] + off[k][0] * s + 40, p[1] + off[k][1] * s, String(i + 1)],
                ]),
              ),
              same = { "a-b": 1, "c-d": 1, "e-f": 1 };
            S.net(N, E.join(" "), {
              r: 60,
              col: { a: P.yellow, b: P.yellow, c: P.lilac, d: P.lilac, e: P.orange, f: P.orange },
              eq: (e) => (same[e] ? 1 : S.q(1, 0.4, 0.5) * (1 - S.q("a", 0.6, 0.4))),
            });
            S.pill("inductive: a new graph each time", 600, 745, { size: 40, fill: P.ink, q: S.q("b", 0.5, 0.6) });
          },
        },
        {
          name: "Hide some edges",
          bg: "yellow",
          t: "Predicting links? *Hide edges*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "message edge", "an edge the network may use for its messages"],
            ["b", "supervision edge", "an edge the network has to guess"],
          ],
          say: [
            "Predicting missing links is the trickiest case. The answers are the edges, and the messages also need edges.",
            "[a]So give each edge a job. [w1]Message edges carry messages. [b]Supervision edges are hidden from the network, and it has to guess them. If the network could see an edge that it should guess, that would be cheating.",
          ],
          draw(S) {
            const { P } = S,
              sup = ["b-c", "d-f", "c-e"],
              b = S.q("b", 0.6, 0.4);
            S.net(NN(), E.join(" "), {
              r: 54,
              col: P.sky,
              eq: (e) => (sup.includes(e) ? S.q(1, 0.5, 0.6) * (1 - b) : S.q(1, 0.5, 0.6)),
              hl: Object.fromEntries(E.filter((e) => !sup.includes(e)).map((e) => [e, S.q("a", 0.6, 1.6)])),
              hc: P.blue,
              pk: [0, 1].flatMap((r) =>
                E.filter((e) => !sup.includes(e)).map((e) => [e, "a", 3 + r * 1.6, undefined, P.blue]),
              ),
            });
            if (b > 0)
              S.net(NN(), sup.join(" ").replaceAll("-", "~"), {
                r: 54,
                col: P.sky,
                eq: () => b,
                hl: Object.fromEntries(sup.map((e) => [e.replace("-", "~"), 1])),
                id: "sup",
              });
            S.pill("message edges", 1220, 320, { size: 42, fill: P.blue, q: S.q("a", 0.5, 1.6) });
            S.pill("to be guessed", 1220, 425, { size: 42, q: S.q("b", 0.5, 0.6) });
          },
        },
        {
          name: "More edges at each stage",
          bg: "blue",
          t: "More edges *at each stage*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "In one graph, we sort the edges into four kinds, and use them stage by stage. [a]In training, the message edges are used to guess the supervision edges. [b]In validation, the network may use both of those, to guess the validation edges. [c]And in the test, it uses all three, to guess the test edges.",
            "At each stage we use everything that is already known, and nothing more. Just like in real life, where the network grows, and you guess what comes next.",
          ],
          draw(S) {
            const { P } = S,
              C = [P.blue, P.yellow, P.lilac, P.orange],
              T = ["message", "supervision", "validation", "test"];
            [
              ["a", "training", 1],
              ["b", "validation", 2],
              ["c", "test", 3],
            ].forEach(([c, n, k], r) => {
              const y = 320 + r * 150;
              S.lab(n, 245, y, { size: 42, q: S.q(c, 0.4, 0.1) });
              for (let j = 0; j <= k; j++) {
                const g = j === k,
                  x = 490 + j * 232;
                S.at(
                  x,
                  y,
                  () => {
                    S.rr(-106, -46, 212, 92, 20);
                    S.fill(g ? P.white : C[j], g ? C[j] : P.ink, g ? 8 : 6);
                    S.txt(g ? "guess" : T[j], 0, 2, { size: g ? 38 : 32, f: S.F.h, col: g ? P.ink : S.onCol(C[j]) });
                  },
                  { k: S.back(S.q(c, 0.45, 0.4 + j * 0.5 + (g ? 1 : 0))) },
                );
              }
            });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Keep the test set locked away until the end",
            "One graph for all, with hidden labels: transductive. A new graph: inductive",
            "For link prediction, never show an edge that you want to guess",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Keep the test set locked away until the end. [b]If everyone shares one graph, and only the labels are hidden, it is transductive. If the test comes on a new graph, it is inductive. [c]And for link prediction, never show the network an edge that you want it to guess.",
          ],
        },
      ],
    };
  })(),
);
