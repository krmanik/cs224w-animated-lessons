LESSON(
  (() => {
    return {
      id: "18",
      tex: {},
      symbols: [
        {
          tex: "\\text{protein}",
          col: "#2456F5",
          say: "protein",
          mean: "a tiny machine in our cells. Proteins work together, and that gives a graph",
        },
        {
          tex: "\\text{subgraph}",
          col: "#7A45E6",
          say: "subgraph",
          mean: "a small part of a large graph, for example the symptoms of one patient",
        },
      ],
      scenes: [
        {
          name: "Networks inside us",
          bg: "pink",
          open: { n: "18", t: "Networks|*inside us*", sub: "Graph neural networks in biology and medicine", size: 140 },
          dot: [985, 720, 0.8],
          chips: [["w1", "protein–protein network", "a graph of proteins, joined when they work together"]],
          say: [
            "Inside your body, [w1]thousands of proteins work together, all the time. That is a graph! [a]And when a drug touches one protein, the effect travels through this graph. Today: three medical questions, answered with graph neural networks.",
          ],
          draw(S) {
            const { P } = S,
              N = {
                a: [1090, 280, ""],
                b: [1260, 230, ""],
                c: [1440, 300, ""],
                d: [1180, 430, ""],
                e: [1350, 440, ""],
                f: [1470, 560, ""],
                g: [1130, 590, ""],
                h: [1300, 620, ""],
              },
              ds = { a: 1, b: 2, c: 3, d: 2, e: 3, f: 4, g: 3, h: 3 };
            S.net(N, "a-b b-c a-d b-e d-e c-e e-f d-g e-h g-h f-h", {
              r: 46,
              rr: { a: 62 },
              col: (k) =>
                k === "a"
                  ? S.mix(P.cream, P.yellow, S.q("a", 0.4))
                  : S.mix(P.cream, P.orange, S.q("a", 0.6, 1.6 + ds[k] * 0.8) * (1 - ds[k] * 0.17)),
            });
            S.ico("pill", 1090, 280, 34, { q: S.q("a", 0.5, 0.4) });
          },
        },
        {
          name: "Why graphs?",
          bg: "yellow",
          t: "Why is biology *full of graphs?*",
          dot: [800, 790, 0.5],
          say: [
            "Why does this fit so well? [a]First, proteins work in teams. Who touches whom, that is a graph. [b]Second, a disease is rarely one broken part. The proteins of one disease often sit close together, like a neighborhood. [c]Third, drugs work through the network too. They hit a few proteins, and the effect spreads.",
          ],
          draw(S) {
            const { P } = S,
              n = [
                [-115, -70],
                [0, -85],
                [-60, 10],
                [60, -5],
                [125, -60],
                [-120, 75],
                [10, 85],
                [120, 75],
              ],
              e = [
                [0, 1],
                [0, 2],
                [1, 2],
                [1, 3],
                [2, 3],
                [3, 4],
                [2, 5],
                [2, 6],
                [3, 6],
                [3, 7],
                [6, 7],
                [1, 4],
              ],
              g = (f) => {
                e.forEach(([a, b]) => S.link(S.sC(...n[a], 22, 5), S.sC(...n[b], 22, 5), { w: 6 }));
                n.forEach((p, i) => S.circ(...p, 22, f(i), P.ink, 5));
              };
            S.side(
              [
                ["a", "proteins", "work in teams", P.white, () => g(() => P.sky)],
                [
                  "b",
                  "diseases",
                  "are neighborhoods",
                  P.white,
                  () => g((i) => ([0, 1, 2, 3].includes(i) ? P.mp : P.sky)),
                ],
                [
                  "c",
                  "drugs",
                  "spread their effect",
                  P.white,
                  () => {
                    g((i) => (i === 3 ? P.orange : [1, 2, 4, 6, 7].includes(i) ? "#FFC2A8" : P.sky));
                    S.ico("pill", 60, -5, 17);
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Question one: two drugs",
          bg: "lilac",
          t: "1. Are two drugs *safe together?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "polypharmacy", "taking several drugs at the same time"],
            ["w2", "side effect", "an unwanted effect of a drug"],
          ],
          say: [
            "Question one. [w1]Many older people take more than five drugs at the same time. Each one alone is fine. [w2]But together, they can have side effects that nobody expected.",
            "[a]There are more than thirteen million possible pairs. You cannot test all of them on people. [b]So we build a graph: drugs, proteins, which drug hits which protein, and which proteins work together. [c]Known side effects are links between two drugs, one type of link for each side effect. About one thousand types!",
          ],
          draw(S) {
            const { P } = S,
              D = { x: [330, 320, ""], y: [720, 320, ""], z: [1040, 350, ""] },
              N = { p: [210, 560, ""], q: [370, 690, ""], r: [530, 540, ""], s: [690, 690, ""], t: [850, 560, ""] };
            S.net({ ...D, ...N }, "x-p x-r y-r y-t z-t p-q q-r r-s s-t", {
              r: 44,
              rr: { x: 60, y: 60, z: 60 },
              q: (k) =>
                D[k]
                  ? S.q(1, 0.5, 0.8 + ["x", "y", "z"].indexOf(k) * 0.3)
                  : S.q("b", 0.4, 1 + "pqrst".indexOf(k) * 0.2),
              eq: () => S.q("b", 0.5, 2.6),
              col: (k) => (D[k] ? P.yellow : P.sky),
            });
            ["x", "y", "z"].forEach((k, i) => S.ico("pill", D[k][0], D[k][1], 32, { q: S.q(1, 0.4, 1 + i * 0.3) }));
            S.link(S.sC(...D.x.slice(0, 2), 60, 6), S.sC(...D.y.slice(0, 2), 60, 6), {
              w: 10,
              col: P.mp,
              bend: -0.1,
              q: S.q("c", 0.6, 0.6),
              id: "e1",
            });
            S.link(S.sC(...D.y.slice(0, 2), 60, 6), S.sC(...D.z.slice(0, 2), 60, 6), {
              w: 10,
              col: P.blue,
              q: S.q("c", 0.6, 1.4),
              bend: -0.1,
              id: "e2",
            });
            S.pill("13 million pairs", 1290, 300, { size: 38, fill: P.ink, q: S.q("a", 0.5, 0.8) });
            S.pill("about 1,000 link types", 1275, 520, { size: 38, fill: P.mp, q: S.q("c", 0.5, 4) });
          },
        },
        {
          name: "Predict the side effect",
          bg: "blue",
          t: "Then *predict the link*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "Decagon", "a graph network that predicts side effects of drug pairs"],
            ["a", "encoder", "turns each drug into an embedding"],
            ["b", "decoder", "turns two embeddings and a side effect into a chance"],
          ],
          say: [
            "Now it is link prediction, just like in the lessons on knowledge graphs. [w1]The method is called Decagon. [a]An encoder, a graph neural network with its own weights for each type of link, gives each drug an embedding. [b]A decoder takes two drugs and one side effect, and gives a probability.",
            "[c]For example: how likely is it that these two drugs together damage the muscles? The model learned from data before 2012. Several of its predictions were confirmed by doctors later.",
          ],
          draw(S) {
            const { P } = S;
            [0, 1].forEach((i) => {
              const y = 370 + i * 200;
              S.circ(200, y, 58 * S.back(S.q(1, 0.4, 0.5 + i * 0.3)), P.yellow, P.ink, 6);
              S.ico("pill", 200, y, 30, { q: S.q(1, 0.4, 0.7 + i * 0.3) });
              S.arrow(
                { x: 200, y, w: 116, h: 116, rad: 58 },
                { x: 490, y: S.lerp(470, y, 0.45), w: 290, h: 200, rad: 24 },
                S.q("a", 0.4, 0.6),
              );
            });
            S.mach("encoder", 490, 470, 290, 210, { q: S.q("a", 0.5, 0.4), size: 46 });
            [0, 1].forEach((i) =>
              S.vec(
                [
                  [0.9, 0.3, 0.6],
                  [0.2, 0.8, 0.5],
                ][i],
                730,
                370 + i * 200,
                { w: 44, h: 44, col: i ? P.blue : P.orange, q: S.q("a", 0.4, 2.6 + i * 0.3) },
              ),
            );
            S.mach("decoder", 970, 470, 290, 210, { q: S.q("b", 0.5, 0.4), size: 46, col: P.sky });
            [0, 1].forEach((i) =>
              S.arrow(
                { x: 730, y: 370 + i * 200, w: 50, h: 138, rad: 14 },
                { x: 970, y: S.lerp(470, 370 + i * 200, 0.45), w: 290, h: 200, rad: 24 },
                S.q("b", 0.4, 0.8),
              ),
            );
            S.pill("muscle damage?", 1312, 420, { size: 36, fill: P.mp, q: S.q("c", 0.4, 2.4) });
            S.arrow(
              { x: 970, y: 520, w: 290, h: 110, rad: 24 },
              { x: 1312, y: 520, w: 230, h: 80, rad: 24 },
              S.q("b", 0.4, 3.4),
            );
            S.pill("risk: 3%", 1312, 520, { size: 46, fill: P.ink, q: S.q("b", 0.4, 3.8) });
            S.lab("invented number", 1312, 590, { size: 28, col: P.mg, q: S.q("b", 0.4, 4.2) });
          },
        },
        {
          name: "Question two: which disease?",
          bg: "paper",
          t: [
            [1, "2. Which *disease* is it?"],
            ["b", "A patient is *a subgraph*"],
          ],
          dot: [1410, 700, 0.75],
          chips: [
            ["a", "phenotype", "a symptom, or anything else you can observe in a patient"],
            ["w1", "subgraph", "a handful of nodes on the map"],
          ],
          say: [
            "Question two. A patient has fever, a rash, and weak muscles. Which disease is it?",
            "[a]Doctors have a large map of symptoms, where related symptoms are linked. [b]One patient is a handful of nodes on this map: [w1]a small part of a graph, a subgraph. The task is to give this subgraph a label, the disease.",
            "[c]That is new for us. We had nodes, edges, and full graphs. A subgraph is in between. And its nodes can even lie far apart.",
          ],
          draw(S) {
            const { P } = S,
              N = {},
              Q = [
                [230, 320],
                [400, 280],
                [570, 340],
                [740, 280],
                [910, 330],
                [1080, 290],
                [260, 480],
                [430, 440],
                [610, 500],
                [780, 440],
                [950, 490],
                [1110, 450],
                [240, 650],
                [410, 610],
                [580, 670],
                [760, 610],
                [930, 660],
                [1090, 620],
              ],
              E = [
                "0-1",
                "1-2",
                "2-3",
                "3-4",
                "4-5",
                "0-6",
                "1-7",
                "2-8",
                "3-9",
                "4-10",
                "5-11",
                "6-7",
                "7-8",
                "8-9",
                "9-10",
                "10-11",
                "6-12",
                "7-13",
                "8-14",
                "9-15",
                "10-16",
                "11-17",
                "12-13",
                "13-14",
                "14-15",
                "15-16",
                "16-17",
                "2-7",
                "9-4",
                "14-9",
              ],
              sub = [7, 8, 13, 10];
            Q.forEach((p, i) => (N[i] = [...p, ""]));
            S.net(N, E.join(" "), {
              r: 32,
              w: 6,
              rr: Object.fromEntries(sub.map((k) => [k, 32 + S.q("b", 0.5, 0.8) * 16])),
              q: (k) => S.q("a", 0.4, 0.5 + k * 0.06),
              eq: () => S.q("a", 0.5, 1.6),
              col: (k) => (sub.includes(+k) ? S.mix(P.sky, P.orange, S.q("b", 0.5, 0.8)) : P.sky),
              ec: (e) => P.ink,
            });
            if (!S.on("a", 2)) {
              const o = 1 - S.q("a", 0.4);
              ["fever", "rash", "weak muscles"].forEach((t, i) =>
                S.pill(t, 640, 350 + i * 120, {
                  size: 52,
                  fill: [P.orange, P.mp, P.blue][i],
                  q: S.q(1, 0.4, 2 + i * 0.9) * o,
                }),
              );
            }
            S.lab("one patient", 760, 755, { size: 42, col: P.mo, q: S.q("b", 0.4, 2) });
          },
        },
        {
          name: "Describe a subgraph",
          bg: "yellow",
          t: "Three things about *a subgraph*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "SubGNN", "gives an embedding to a subgraph"],
            ["a", "position", "where the subgraph lies in the graph"],
            ["b", "neighborhood", "what surrounds the subgraph"],
            ["c", "structure", "how the subgraph is connected inside"],
          ],
          say: [
            "How do you describe such a group of nodes? [w1]The method SubGNN asks three questions. [a]Where is it on the map? [b]Who is around it? [c]And what shape does it have?",
            "For each question, it sends messages from other small pieces of the graph, and the more similar a piece is, the louder its message. The three answers together are the embedding.",
          ],
          draw(S) {
            const { P } = S,
              sub = (x, y, k = 1) => {
                const n = [
                  [-40, 20],
                  [40, 25],
                  [0, -40],
                ].map(([a, b]) => [x + a * k, y + b * k]);
                [
                  [0, 1],
                  [1, 2],
                  [0, 2],
                ].forEach(([a, b]) => S.link(S.sC(...n[a], 17 * k, 5), S.sC(...n[b], 17 * k, 5), { w: 6 }));
                n.forEach((p) => S.circ(...p, 17 * k, P.orange, P.ink, 5));
              };
            S.side(
              [
                [
                  "a",
                  "position",
                  "where is it?",
                  P.white,
                  () => {
                    sub(-60, 20);
                    S.poly(
                      [
                        [0, 5],
                        [88, -42],
                      ],
                      { w: 7, dash: [3, 15], col: P.blue },
                    );
                    S.ico("house", 115, -58, 36);
                  },
                ],
                [
                  "b",
                  "neighborhood",
                  "who is around?",
                  P.white,
                  () => {
                    const r = [...Array(7).keys()].map((i) => [
                      Math.cos((i / 7) * 6.283) * 125,
                      Math.sin((i / 7) * 6.283) * 95,
                    ]);
                    r.forEach((p, i) => {
                      S.poly([p, [p[0] * 0.45, p[1] * 0.45]], { w: 5 });
                      S.circ(...p, 16, P.sky, P.ink, 5);
                    });
                    sub(0, 5);
                  },
                ],
                ["c", "structure", "what shape?", P.white, () => sub(0, 10, 1.7)],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Question three: new diseases",
          bg: "pink",
          t: "3. A *new disease*, and no data",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "drug repurposing", "using a known drug for a new disease"],
            ["b", "meta-learning", "learning how to learn, on many small tasks"],
            ["w1", "few-shot learning", "learning from only a few examples"],
            ["w2", "G-Meta", "meta-learning on small areas of a graph"],
          ],
          say: [
            "Question three. A new disease appears. Making a new drug takes years. [a]But maybe a drug that we already have can help. Which one?",
            "The problem: for a new disease, we have almost no examples. [b]So the network must learn how to learn. It practices on many small tasks, [w1]each with only a few examples. Then, when the new task arrives, a few examples are enough. [w2]The method is called {G-Meta|G Meta}.",
            "[c]And it looks only at the small area around each node. That works, because far away nodes hardly matter.",
          ],
          draw(S) {
            const { P } = S;
            S.pill("new disease", 245, 330, { size: 38, fill: P.mp, q: S.q(1, 0.4, 0.8) });
            S.ico("bug", 220, 470, 70, { q: S.q(1, 0.5, 0.6) });
            [0, 1, 2].forEach((i) => {
              const y = 310 + i * 130,
                q = S.q("b", 0.5, 1.4 + i * 0.8);
              S.at(
                660,
                y,
                () => {
                  S.rr(-190, -52, 380, 104, 20);
                  S.fill(["#FFE9B8", "#DCEBFF", "#E9DDFF"][i], P.ink, 5);
                  S.txt("task " + (i + 1), -105, 2, { size: 36, f: S.F.h });
                  [0, 1, 2, 3].forEach((j) => S.circ(10 + j * 46, 0, 18, [P.orange, P.blue][(j + i) % 2], P.ink, 4));
                },
                { k: S.back(q) },
              );
            });
            S.arrow(
              { x: 660, y: 440, w: 380, h: 364, rad: 20 },
              { x: 1100, y: 440, w: 260, h: 150, rad: 24 },
              S.q("b", 0.5, 5),
            );
            S.mach("quick learner", 1100, 440, 280, 150, { q: S.q("b", 0.5, 5.4), size: 38, gear: 0 });
            S.lab("a few examples are enough", 1100, 555, { size: 32, col: P.mg, q: S.q("b", 0.4, 7.4) });
            S.ico("pill", 220, 630, 56, { q: S.q("a", 0.5, 1.6) });
            S.lab("an old drug?", 220, 725, { size: 34, q: S.q("a", 0.4, 2) });
          },
        },
        {
          name: "It was tested in the lab",
          bg: "blue",
          t: "Tested *in the lab*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Scientists did this for Covid nineteen. They used the network of human proteins, and ranked the known drugs by computer. Then they tested nine hundred eighteen of them in the lab. [a]Seventy seven worked, at least a little.",
            "[b]The surprise: seventy six of these seventy seven do not even touch the proteins that the virus attacks. They seem to help through the network! A method that looks at one protein at a time would never have found them. [c]These were tests on cells, not on patients. But they show where to look.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["918 tested", 1, 1, 0.8, 10, P.sky, 320],
              ["77 worked", "a", (77 / 918) * 1, 0.6, 10, P.yellow, 460],
              ["76 through the network", "b", 76 / 918, 3, 10, P.orange, 600],
            ].forEach(([t, c, f, d, _, col, y]) => {
              const q = S.q(c, 0.8, d),
                Q = S.q(c, 0.4, d - 0.3);
              if (Q > 0) {
                S.rr(180, y - 36, 760 * Q, 72, 14);
                S.fill(P.white, "#D8D2E4", 5);
                if (q > 0) {
                  S.rr(180, y - 36, Math.max(12, 760 * f * S.io(q)), 72, 14);
                  S.fill(col, P.ink, 6);
                }
              }
            });
            S.lab("918 tested", 990, 320, { size: 44, al: "left", q: S.q(1, 0.4, 1.4) });
            S.lab("77 worked", 990, 460, { size: 44, al: "left", q: S.q("a", 0.4, 1) });
            S.lab("76 through the network", 990, 600, { size: 44, al: "left", col: P.mo, q: S.q("b", 0.4, 3.4) });
            S.pill("cells, not patients", 560, 735, { size: 38, fill: P.ink, q: S.q("c", 0.5, 1) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Proteins, drugs and diseases form one large graph",
            "A side effect is a link. A patient is a subgraph",
            "Learning on many small tasks helps when a disease is new",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Proteins, drugs and diseases form one large graph. [b]A side effect is a link between two drugs, and a patient is a subgraph of symptoms. [c]Learning on many small tasks helps when a disease is new.",
          ],
        },
      ],
    };
  })(),
);
