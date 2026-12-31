(window.BUILD=window.BUILD||{})["15.4"]={"say":["Imitating is nice. But often we want something better than what we have. Can a network invent a molecule that dissolves well, that is safe, and that could become a medicine?","The generated molecules should have three properties. High scores: good at what we want. Valid: they must follow the rules of chemistry. An atom has only so many bonds. And realistic: they should look like molecules that people have really made.","The trouble is the score. There is no simple formula for \"is a good medicine\". It depends on physics and biology. We can hand in a molecule, and get a score back. That is all. It is a black box.","This is like training a dog. You cannot explain. But you can give a reward, right after it did something good. In machine learning, this is called reinforcement learning.","The model GCPN builds a molecule step by step. First, put a few new pieces next to it, such as a carbon, or a nitrogen. A graph neural network looks at everything, and gives each atom an embedding. From two embeddings, it decides which bond to add.","Then a checker looks at the rules of chemistry. Is the new bond allowed? If not, it is taken back. Then comes the reward, and the next step.","GraphRNN guesses the next edge from its memory. GCPN looks at the whole graph each time. That sees more, but it also takes longer.","What does it get rewarded for? A small reward for every step that follows the rules. And a big reward at the end, if the finished molecule has the property that we want. The model learns to choose the steps that bring the most reward in total.","Learning by reward alone would take forever, because random molecules are almost always useless. So first, the model copies. It watches how real molecules are built, and imitates each step. That is ordinary supervised learning.","Only then does it explore on its own, with rewards. That stage is called policy gradient. It keeps what it learned, and slowly gets better than its examples.","Two things came out of it. It can design new molecules from zero, with very high scores. And it can repair: take a molecule that people already know, change it in a few steps, and make it dissolve better, for example. That is very close to how a chemist works.","Three things to remember. When there is no formula for the goal, learn from rewards. GCPN adds a piece, looks with a graph neural network, chooses a bond, and checks it. First it copies real molecules, and then it explores."],"who":[0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.422]],"g1":0},{"g0":1,"cues":[["w1",1,0],["a",1,0.2204],["b",1,0.3633],["c",1,0.6898]],"g1":1},{"g0":2,"cues":[["a",2,0.5876],["w1",2,0.9072],["b",3,0],["w3",3,0.1706],["w2",3,0.7765]],"g1":3},{"g0":4,"cues":[["w1",4,0],["a",4,0.1895],["b",4,0.4839],["c",4,0.7984],["d",5,0]],"g1":6},{"g0":7,"cues":[["a",7,0.1276],["b",7,0.3498],["c",7,0.6996]],"g1":7},{"g0":8,"cues":[["a",8,0.4273],["w1",8,0.5507],["b",9,0],["w2",9,0.3312]],"g1":9},{"g0":10,"cues":[["a",10,0.1038],["b",10,0.3423]],"g1":10},{"g0":11,"cues":[["a",11,0.1166],["b",11,0.3812],["c",11,0.7623]],"g1":11}],"glyphs":[],"math":{},"symbols":[],"words":[{"word":"goal-directed generation","mean":"make a graph that is good at something, valid, and realistic"},{"word":"black box","mean":"something that gives an answer, but does not show how"},{"word":"agent and environment","mean":"the agent acts, and the environment answers with a reward"},{"word":"reinforcement learning","mean":"learning from rewards"},{"word":"GCPN","mean":"graph convolutional policy network: a GNN that chooses the next bond"},{"word":"link prediction","mean":"from two embeddings, decide if there should be an edge"},{"word":"step reward","mean":"a small reward for each step that follows the rules"},{"word":"final reward","mean":"a big reward if the finished molecule has the wanted property"},{"word":"imitation learning","mean":"copying the steps of real examples"},{"word":"policy gradient","mean":"change the network so that steps with a high reward become more likely"}]};
LESSON(
  (() => {
    return {
      id: "15.4",
      tex: {},
      symbols: [],
      scenes: [
        {
          name: "Graphs with a purpose",
          bg: "orange",
          open: { n: "15.4", t: "Molecules|*made to order*", sub: "The model is called GCPN", size: 118 },
          dot: [985, 720, 0.8],
          say: [
            "Imitating is nice. But often we want something better than what we have. [a]Can a network invent a molecule that dissolves well, that is safe, and that could become a medicine?",
          ],
          draw(S) {
            const { P } = S;
            S.ico("mol", 1280, 400, 150, { q: S.q(1, 0.6, 0.5), rot: S.t * 0.12 });
            ["dissolves", "is safe", "works"].forEach((t, i) =>
              S.pill(t, 1130 + i * 165, 640 - (i % 2) * 36, {
                size: 36,
                fill: [P.yellow, P.pink, P.sky][i],
                q: S.q("a", 0.4, 1.8 + i * 0.9),
              }),
            );
          },
        },
        {
          name: "Three wishes",
          bg: "yellow",
          t: "Three *wishes*",
          dot: [800, 790, 0.5],
          chips: [["w1", "goal-directed generation", "make a graph that is good at something, valid, and realistic"]],
          say: [
            "[w1]The generated molecules should have three properties. [a]High scores: good at what we want. [b]Valid: they must follow the rules of chemistry. An atom has only so many bonds. [c]And realistic: they should look like molecules that people have really made.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                ["a", "a high score", "good at the goal", P.white, () => S.ico("trophy", 0, 0, 84)],
                [
                  "b",
                  "valid",
                  "follows the rules",
                  P.white,
                  () => {
                    const c = S.sC(0, 0, 46, 6);
                    [
                      [-110, -60],
                      [110, -60],
                      [-110, 70],
                      [110, 70],
                    ].forEach((p) => {
                      S.link(c, S.sC(...p, 28, 5), { w: 9 });
                      S.circ(...p, 28, P.cream, P.ink, 5);
                    });
                    S.circ(0, 0, 46, P.lilac, P.ink, 6);
                    S.txt("C", 0, 2, { size: 50, f: S.F.h });
                  },
                ],
                [
                  "c",
                  "realistic",
                  "like known molecules",
                  P.white,
                  () => {
                    S.ico("mol", -80, 0, 62);
                    S.ico("mol", 85, 0, 62, { rot: 0.5 });
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "A black box",
          bg: "paper",
          t: [[1, "Nobody gives us *the formula*"]],
          dot: [1410, 700, 0.75],
          chips: [
            ["w1", "black box", "something that gives an answer, but does not show how"],
            ["w3", "agent and environment", "the agent acts, and the environment answers with a reward"],
            ["w2", "reinforcement learning", "learning from rewards"],
          ],
          say: [
            'The trouble is the score. There is no simple formula for "is a good medicine". It depends on physics and biology. [a]We can hand in a molecule, and get a score back. That is all. [w1]It is a black box.',
            "[b]This is like training a dog. [w3]You cannot explain. But you can give a reward, right after it did something good. In machine learning, [w2]this is called reinforcement learning.",
          ],
          draw(S) {
            const { P } = S,
              B = S.sBox(700, 430, 330, 240, 7),
              t = (S.e("a", 1) % 4) / 4,
              on = S.on("a", 1);
            S.link({ x: 290, y: 430, w: 200, h: 180, rad: 40 }, B, { arrow: 1, w: 11, q: S.q("a", 0.5, 0.4) });
            S.link(B, { x: 1130, y: 430, w: 220, h: 120, rad: 40 }, { arrow: 1, w: 11, q: S.q("a", 0.5, 1.2) });
            S.ico("mol", 290, 430, 80, { q: S.q(1, 0.5, 0.5), rot: S.t * 0.15 });
            S.at(
              700,
              430,
              () => {
                S.rr(-165, -120, 330, 240, 28);
                S.fill(P.ink, P.ink, 6);
                S.txt("?", 0, 4, { size: 130, f: S.F.h, col: P.white });
              },
              { k: S.back(S.q(1, 0.5, 0.7)) },
            );
            S.pill("0.95", 1130, 430, { size: 62, q: S.q("a", 0.5, 2) });
            S.pill("act, get a reward, learn, repeat", 690, 690, { size: 44, fill: P.blue, q: S.q("b", 0.5, 6) });
          },
        },
        {
          name: "One step of GCPN",
          bg: "blue",
          t: "One step *of GCPN*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "GCPN", "graph convolutional policy network: a GNN that chooses the next bond"],
            ["c", "link prediction", "from two embeddings, decide if there should be an edge"],
          ],
          say: [
            "[w1]The model GCPN builds a molecule step by step. [a]First, put a few new pieces next to it, such as a carbon, or a nitrogen. [b]A graph neural network looks at everything, and gives each atom an embedding. [c]From two embeddings, it decides which bond to add.",
            "[d]Then a checker looks at the rules of chemistry. Is the new bond allowed? If not, it is taken back. Then comes the reward, and the next step.",
            "GraphRNN guesses the next edge from its memory. GCPN looks at the whole graph each time. That sees more, but it also takes longer.",
          ],
          draw(S) {
            const { P } = S,
              b = S.win(["b", 0.4], "c", 0.5, 0.5),
              N = {
                a: [230, 380, "C"],
                b: [400, 320, "C"],
                c: [560, 420, "O"],
                d: [230, 560, "C"],
                e: [400, 620, "C"],
                f: [780, 330, "C"],
                g: [790, 560, "N"],
              };
            S.net(N, "a-b b-c a-d d-e", {
              r: 52,
              col: { a: P.lilac, b: P.lilac, c: P.pink, d: P.lilac, e: P.lilac, f: P.yellow, g: P.sky },
              q: (k, i) => ("fg".includes(k) ? S.q("a", 0.4, 2 + (k === "g" ? 0.9 : 0)) : S.q(1, 0.4, 0.4 + i * 0.06)),
              ring: Object.fromEntries("abcdefg".split("").map((k) => [k, [P.orange, b]])),
            });
            const w = S.q("c", 0.6, 2);
            S.link(S.sC(560, 420, 52, 6), S.sC(790, 560, 52, 6), {
              w: 13,
              col: S.mix(P.orange, P.blue, S.q("d", 0.4, 2.6)),
              dash: [3, 20],
              q: w,
              id: "nw",
            });
            S.list(
              [
                ["a", "1. add pieces", P.ink, 0.2],
                ["b", "2. look with a GNN", P.orange, 0.2],
                ["c", "3. choose a bond", P.blue, 0.2],
                ["d", "4. check and reward", P.ml, 0.2],
              ],
              1200,
              290,
              { dy: 95, size: 38 },
            );
          },
        },
        {
          name: "Two kinds of rewards",
          bg: "pink",
          t: "Two kinds of *rewards*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "step reward", "a small reward for each step that follows the rules"],
            ["b", "final reward", "a big reward if the finished molecule has the wanted property"],
          ],
          say: [
            "What does it get rewarded for? [a]A small reward for every step that follows the rules. [b]And a big reward at the end, if the finished molecule has the property that we want. [c]The model learns to choose the steps that bring the most reward in total.",
          ],
          draw(S) {
            const { P } = S;
            const L = (x) => 300;
            S.poly(
              [
                [190, 560],
                [1190, 560],
              ],
              { w: 8, q: S.q(1, 0.8, 0.4) },
            );
            for (let i = 0; i < 6; i++) {
              const x = 240 + i * 150;
              S.circ(x, 560, 26 * S.back(S.q(1, 0.4, 0.6 + i * 0.1)), P.sky, P.ink, 5);
              S.pill("+", x, 470 - S.q("a", 0.5, 0.8 + i * 0.35) * 20, {
                size: 42,
                fill: P.yellow,
                q: S.q("a", 0.4, 0.8 + i * 0.35),
              });
            }
            S.ico("trophy", 1180, 430, 90, { q: S.q("b", 0.6, 0.8) });
            S.circ(1180, 560, 34 * S.back(S.q(1, 0.4, 1.3)), P.orange, P.ink, 6);
            S.lab("steps", 560, 650, { size: 40, col: P.mg, q: S.q(1, 0.4, 1) });
            S.pill("small rewards", 480, 330, { size: 40, fill: P.yellow, q: S.q("a", 0.4, 0.4) });
            S.pill("one big reward", 930, 330, { size: 40, q: S.q("b", 0.4, 0.4) });
          },
        },
        {
          name: "First copy, then explore",
          bg: "lilac",
          t: "First *copy*, then *explore*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "imitation learning", "copying the steps of real examples"],
            ["w2", "policy gradient", "change the network so that steps with a high reward become more likely"],
          ],
          say: [
            "Learning by reward alone would take forever, because random molecules are almost always useless. [a]So first, the model copies. [w1]It watches how real molecules are built, and imitates each step. That is ordinary supervised learning.",
            "[b]Only then does it explore on its own, with rewards. [w2]That stage is called policy gradient. It keeps what it learned, and slowly gets better than its examples.",
          ],
          draw(S) {
            const { P } = S,
              pl = S.plane(190, 280, 900, 420, { q: S.q(1, 0.5, 0.4) }),
              a = S.q("a", 1.6, 1.5),
              b = S.q("b", 1.8, 1.2),
              f = (u) => 0.62 * (1 - Math.exp(-u * 6)),
              g = (u) => f(0.45) + 0.36 * (1 - Math.exp(-(u - 0.45) * 5));
            S.poly(
              [...Array(40).keys()].map((i) => {
                const u = (i / 39) * 0.45;
                return pl(u, f(u));
              }),
              { col: P.blue, w: 14, q: a },
            );
            S.poly(
              [...Array(40).keys()].map((i) => {
                const u = 0.45 + (i / 39) * 0.5;
                return pl(u, g(u));
              }),
              { col: P.orange, w: 14, q: b },
            );
            S.poly([pl(0, 0.62), pl(0.98, 0.62)], { w: 5, dash: [3, 16], col: P.mg, q: S.q("a", 0.6, 0.8) });
            S.lab("real molecules", pl(0.8, 0.62)[0], pl(0, 0.54)[1], { size: 32, col: P.mg, q: S.q("a", 0.4, 1) });
            S.pill("1. copy", 400, 640, { size: 42, fill: P.blue, q: S.q("a", 0.5, 2) });
            S.pill("2. explore", 840, 640, { size: 42, q: S.q("b", 0.5, 2) });
            S.lab("training", 640, 745, { size: 36, col: P.mg, q: S.q(1, 0.4, 0.6) });
            S.lab("score", 270, 262, { size: 36, col: P.mg, q: S.q(1, 0.4, 0.6) });
          },
        },
        {
          name: "What it can do",
          bg: "yellow",
          t: "What it *can do*",
          dot: [800, 790, 0.5],
          say: [
            "Two things came out of it. [a]It can design new molecules from zero, with very high scores. [b]And it can repair: take a molecule that people already know, change it in a few steps, and make it dissolve better, for example. That is very close to how a chemist works.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "design",
                  "from zero to a high score",
                  P.white,
                  () => {
                    S.ico("mol", -95, 0, 56);
                    S.link(
                      { x: -95, y: 0, w: 130, h: 120, rad: 40 },
                      { x: 95, y: 0, w: 110, h: 110, rad: 40 },
                      { arrow: 1, w: 9 },
                    );
                    S.ico("trophy", 95, 0, 54);
                  },
                ],
                [
                  "b",
                  "repair",
                  "change a known molecule a little",
                  P.white,
                  () => {
                    S.ico("flask", -105, 0, 60);
                    S.link(
                      { x: -105, y: 0, w: 120, h: 120, rad: 40 },
                      { x: 100, y: 0, w: 130, h: 120, rad: 40 },
                      { arrow: 1, w: 9 },
                    );
                    S.ico("mol", 100, 0, 56);
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 50 },
            );
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "When there is no formula for the goal, learn from rewards",
            "GCPN: add a piece, look with a GNN, choose a bond, check it",
            "First copy real molecules, then explore",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]When there is no formula for the goal, learn from rewards. [b]GCPN adds a piece, looks with a graph neural network, chooses a bond, and checks it. [c]First it copies real molecules, and then it explores.",
          ],
        },
      ],
    };
  })(),
);
