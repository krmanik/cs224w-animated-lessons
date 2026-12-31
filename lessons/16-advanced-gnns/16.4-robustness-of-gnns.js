LESSON(
  (() => {
    return {
      id: "16.4",
      tex: {
        m: "\\t1{\\Phi}\\;\\t2{=}\\;\\t3{\\log p(\\text{new class})}\\;\\t2{-}\\;\\t4{\\log p(\\text{old class})}",
      },
      symbols: [
        {
          tex: "\\Phi",
          col: "#E0480E",
          say: "big phi",
          mean: "the margin of the attack. Above zero: the attack worked",
        },
        {
          tex: "p(\\cdot)",
          col: "#2456F5",
          say: "p of a class",
          mean: "the chance that the network gives to this class",
        },
        { tex: "\\log", col: "#7A45E6", say: "the logarithm", mean: "it turns a ratio into a difference" },
      ],
      scenes: [
        {
          name: "Can you fool it?",
          bg: "orange",
          open: { n: "16.4", t: "Can you|*fool it?*", sub: "Attacks on graph neural networks", size: 150 },
          dot: [985, 720, 0.8],
          chips: [["w1", "adversarial example", "an input with tiny changes that fool a network"]],
          say: [
            "Take a photo of a panda. [w1]Change a few dots, so little that no human can see it. And the computer says: this is a gibbon. [a]Image networks can be fooled like that. What about graph neural networks?",
          ],
          draw(S) {
            const { P } = S;
            S.at(
              1280,
              390,
              () => {
                S.rr(-170, -150, 340, 300, 24);
                S.fill(P.cream, P.ink, 6);
                S.circ(-78, -68, 38, P.ink);
                S.circ(78, -68, 38, P.ink);
                S.circ(0, 10, 100, P.white, P.ink, 6);
                [-38, 38].forEach((x) => {
                  S.c.beginPath();
                  S.c.ellipse(x, -2, 24, 32, x > 0 ? -0.4 : 0.4, 0, 7);
                  S.fill(P.ink);
                  S.circ(x, -4, 9, P.white);
                });
                S.c.beginPath();
                S.c.ellipse(0, 38, 17, 12, 0, 0, 7);
                S.fill(P.ink);
                if (S.on(1, 4.6))
                  for (let i = 0; i < 40; i++) {
                    const q = S.q(1, 0.2, 4.6 + i * 0.03);
                    S.rr(-150 + ((i * 97) % 300), -130 + ((i * 61) % 260), 9 * q + 0.1, 9 * q + 0.1, 2);
                    S.fill([P.orange, P.blue, P.pink][i % 3]);
                  }
              },
              { k: S.back(S.q(1, 0.5, 0.5)) },
            );
            S.flip(
              [
                [1, "panda"],
                [[1, 8], "gibbon!"],
              ],
              (t) => S.pill(t, 1280, 610, { size: 52, fill: t[0] === "p" ? P.ink : P.mp, q: S.q(1, 0.5, 1.4) }),
            );
          },
        },
        {
          name: "Why it matters",
          bg: "yellow",
          t: "Why would anybody *do that?*",
          dot: [800, 790, 0.5],
          say: [
            "Would anybody do that to a graph? Of course, because there is money in it. [a]Buy fake likes, and a shop recommends your product. [b]Build a farm of web pages that link to each other, and you climb in the search results. [c]Make friends with honest people, and your fake account looks honest.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "fake likes",
                  "push a product",
                  P.white,
                  () => {
                    S.ico("cart", -60, 20, 66);
                    S.ico("thumb", 75, -30, 50);
                  },
                ],
                [
                  "b",
                  "link farms",
                  "climb in the search",
                  P.white,
                  () => {
                    const c = S.sC(0, 0, 40, 6);
                    for (let i = 0; i < 7; i++) {
                      const a = (i / 7) * S.PI * 2,
                        p = [Math.cos(a) * 120, Math.sin(a) * 90];
                      S.link(S.sC(...p, 18, 5), c, { w: 6, arrow: 1 });
                      S.circ(...p, 18, P.pink, P.ink, 5);
                    }
                    S.circ(0, 0, 40, P.orange, P.ink, 6);
                  },
                ],
                [
                  "c",
                  "fake friends",
                  "look honest",
                  P.white,
                  () => {
                    S.link(S.sFace(-80, 10, 68), S.sFace(85, 10, 68), { w: 9 });
                    S.face("ana", -80, 10, 68);
                    S.face("eli", 85, 10, 68, { mood: "think" });
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Two ways to attack",
          bg: "pink",
          t: "Direct, or *through a friend*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "target node", "the node whose label the attacker wants to change"],
            ["a", "direct attack", "change the target itself"],
            ["b", "indirect attack", "change only other nodes, not the target"],
            ["w2", "attacker node", "a node that the attacker controls"],
          ],
          say: [
            "[w1]There is one target, whose label the attacker wants to change. [a]In a direct attack, the attacker changes the target itself. For example: change its text, add links, or remove some.",
            "[b]In an indirect attack, the target is not touched. [w2]The attacker works through its neighbors: hijack a friend, and change the friend. That is harder, but also harder to notice.",
          ],
          draw(S) {
            const { P } = S,
              N = {
                t: [560, 480, ""],
                a: [330, 330, ""],
                b: [320, 600, ""],
                c: [780, 340, ""],
                d: [800, 620, ""],
                x: [1030, 480, ""],
              };
            S.net(N, "t-a t-b t-c t-d d-x", {
              r: 54,
              rr: { t: 76 },
              col: (k) => (k === "t" ? P.yellow : k === "d" ? S.mix(P.sky, P.pink, S.q("b", 0.5, 3.4)) : P.sky),
              q: (k) => (k === "x" ? S.q("b", 0.4, 4.4) : 1 * S.q(1, 0.4, 0.5)),
              eq: (e) =>
                e === "d-x"
                  ? S.q("b", 0.4, 5)
                  : e === "t-a"
                    ? S.q(1, 0.5, 0.8) * (1 - S.q("a", 0.5, 6.4) * (1 - S.q("b", 0.4)))
                    : S.q(1, 0.5, 0.8),
              hl: { "d-x": 1 },
              hc: P.mp,
            });
            S.link(S.sC(560, 480, 76, 6), S.sC(560, 730, 40, 6), {
              w: 12,
              col: P.mp,
              q: S.q("a", 0.5, 4.4) * (1 - S.q("b", 0.4)),
              id: "nw",
            });
            S.circ(560, 730, 40 * S.back(S.q("a", 0.4, 4.2) * (1 - S.q("b", 0.4))), P.pink, P.ink, 6);
            S.txt("target", 560, 482, { size: 36 * S.q(1, 0.4, 0.7) + 0.1, f: S.F.h });
            S.pill("direct", 1290, 330, { size: 46, fill: P.mp, q: S.q("a", 0.4, 0.3) });
            S.pill("indirect", 1290, 435, { size: 46, fill: P.ink, q: S.q("b", 0.4, 0.3) });
          },
        },
        {
          name: "What the attacker wants",
          bg: "blue",
          t: "The goal, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "margin", "log chance of the wrong class, minus log chance of the right one"]],
          say: [
            "Let us write down the goal of the attacker. [a]The chance of a new, wrong class should go up. [b]The chance of the old, right class should go down. The difference of the logarithms [w1]is called the margin.",
            "[c]Before the attack: five percent against ninety. The margin is minus two point nine. [d]After it: eighty percent against ten. Now it is plus two point one. Above zero, the attack has worked.",
            "[e]And there is one condition: change only very little. Otherwise somebody notices.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("m", {
              x: 780,
              y: S.lerp(440, 330, u),
              z: S.lerp(125, 98, u),
              a: 125,
              b: 1450,
              ly: S.lerp(650, 450, u),
              cols: { 1: P.mo, 3: P.mp, 4: P.mb },
              st: [
                ["a", [3], "push the wrong one up", P.mp],
                ["b", [4], "push the right one down", P.blue],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              S.lab("before:  5% against 90%", 440, 530, { size: 46, q: S.q("c", 0.4, 0.4) });
              S.pill("−2.9", 860, 530, { size: 50, fill: P.blue, q: S.q("c", 0.5, 4.4) });
              S.lab("after:  80% against 10%", 440, 635, { size: 46, q: S.q("d", 0.4, 0.4) });
              S.pill("+2.1", 860, 635, { size: 50, fill: P.mp, q: S.q("d", 0.5, 4) });
              S.pill("change only a little", 620, 745, { size: 40, fill: P.ink, q: S.q("e", 0.5, 1.2) });
            }
          },
        },
        {
          name: "Why it is hard",
          bg: "lilac",
          t: "Not easy *for the attacker*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Finding the best attack is hard, for two reasons. [a]An edge is there, or it is not. You cannot change it by a tiny bit, so walking downhill step by step does not work. [b]And after each change, the network may be trained again. To test every option, you would have to train it thousands of times.",
            "So the attackers use clever shortcuts, that give a good answer quickly.",
          ],
          draw(S) {
            const { P } = S,
              on = Math.floor(S.t / 1.3) % 2;
            S.at(
              400,
              470,
              () => {
                const A = S.sC(-130, 0, 54, 6),
                  B = S.sC(130, 0, 54, 6);
                S.link(A, B, {
                  w: 12,
                  col: P.orange,
                  q: on ? S.cl(((S.t / 1.3) % 1) * 5) : 1 - S.cl(((S.t / 1.3) % 1) * 5),
                });
                S.circ(-130, 0, 54, P.sky, P.ink, 6);
                S.circ(130, 0, 54, P.sky, P.ink, 6);
              },
              { k: S.back(S.q("a", 0.5, 0.4)) },
            );
            S.pill("there, or not there", 400, 620, { size: 40, fill: P.ink, q: S.q("a", 0.5, 2) });
            S.mach("train", 900, 470, 290, 150, { q: S.q("b", 0.5, 0.8), size: 52 });
            if (S.on("b", 1)) {
              S.at(900, 470, () => {
                const pts = [];
                for (let i = 0; i <= 30; i++) {
                  const a = -2.4 + (i / 30) * 4.6;
                  pts.push([Math.cos(a) * 190, Math.sin(a) * 130]);
                }
                S.poly(pts, { w: 11, col: P.orange, q: S.q("b", 0.8, 1.4) });
              });
            }
            S.pill("again, and again", 900, 650, { size: 40, fill: P.mp, q: S.q("b", 0.5, 3) });
          },
        },
        {
          name: "How bad is it?",
          bg: "yellow",
          t: "How *bad* is it?",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "robustness", "how well a network keeps its answers when the data is changed"]],
          say: [
            "Researchers tried it on a network of about two thousand eight hundred scientific papers. The network had to guess the topic of each paper. [a]Without an attack, it was right, and very sure. [b]Then they changed just five links of one paper. After that, the network was sure of the wrong topic.",
            "[c]Random changes did much less harm, and indirect attacks were weaker too. [w1]So a plain GCN can withstand noise, but not a clever enemy.",
          ],
          draw(S) {
            const { P } = S;
            const V = [
              ["no attack", 0.92, "a", 0.6, P.blue],
              ["5 clever links", -0.85, "b", 1.4, P.mp],
              ["random links", 0.5, "c", 0.6, P.sky],
              ["indirect", 0.3, "c", 2.4, P.lilac],
            ];
            S.poly(
              [
                [190, 480],
                [1180, 480],
              ],
              { w: 6, q: S.q(1, 0.5, 0.5) },
            );
            V.forEach(([t, v, c, d, f], i) => {
              const x = 300 + i * 250,
                q = S.q(c, 0.7, d),
                h = v * 200 * S.out(q);
              if (q > 0) {
                S.rr(x - 60, h > 0 ? 480 - h : 480, 120, Math.max(6, Math.abs(h)), 18);
                S.fill(f, P.ink, 6);
              }
              S.lab(t, x, v > 0 ? 522 : 445, { size: 34, q: S.q(c, 0.4, d) });
            });
            S.lab("right and sure", 360, 248, { size: 32, col: P.mg, q: S.q(1, 0.4, 0.8) });
            S.lab("wrong and sure", 360, 712, { size: 32, col: P.mg, q: S.q(1, 0.4, 0.8) });
            S.lab("a sketch of the result", 700, 765, { size: 30, col: P.mg, q: S.q("c", 0.4, 1) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Graph neural networks can be fooled by a few clever changes",
            "A direct attack changes the target. An indirect one works through its neighbors",
            "Five links were enough. Random noise does far less harm",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Graph neural networks can be fooled by a few clever changes. [b]A direct attack changes the target itself, and an indirect one works through its neighbors. [c]Five links were enough. Random noise does far less harm.",
          ],
        },
      ],
    };
  })(),
);
