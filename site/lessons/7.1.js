(window.BUILD=window.BUILD||{})["7.1"]={"say":["There are many graph neural networks, with many names. They look different, but they are all made with one recipe. The recipe has five choices. Know the five, and you can read any of them.","Look inside one layer. Two things happen. Choice one is the message. Every neighbor turns its numbers into something to send.","Choice two is the aggregation. The node squeezes everything it hears into one new set of numbers.","The famous names, GCN, GraphSAGE, and GAT, differ mostly in these two choices.","Choice three: how do we connect the layers? The simplest way is to stack them, one after the other.","Or we add shortcuts, that carry the old numbers around a layer. They are called skip connections. We come back to them in lesson seven point three.","Choice four may surprise you. The graph you are given does not have to be the graph you compute on. No facts about the nodes? Make some. Too few edges? Add some. Too many? Use only a few of them at a time. This is called graph augmentation.","Choice five is the goal. What should the network learn to predict? Something about each node. Something about each edge. Or something about the whole graph.","And where do the right answers come from? From labels that people gave us, or from the graph itself.","Three things to remember. Inside a layer, there is a message, and then an aggregation. Around the layers, you choose how they connect, and which graph they run on. And you choose the goal: nodes, edges, or whole graphs."],"who":[0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.6117]],"g1":0},{"g0":1,"cues":[["a",1,0.336],["b",2,0],["c",3,0]],"g1":3},{"g0":4,"cues":[["w1",4,0.1414],["a",4,0.4444],["b",5,0],["w2",5,0.4354]],"g1":5},{"g0":6,"cues":[["a",6,0.4167],["b",6,0.5708],["c",6,0.675],["w1",6,0.8583]],"g1":6},{"g0":7,"cues":[["w1",7,0],["a",7,0.4295],["b",7,0.6026],["c",7,0.7756],["d",8,0]],"g1":8},{"g0":9,"cues":[["a",9,0.1187],["b",9,0.3973],["c",9,0.7489]],"g1":9}],"glyphs":["M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z","M21 287Q21 295 30 318T55 370T99 420T158 442Q204 442 227 417T250 358Q250 340 216 246T182 105Q182 62 196 45T238 27T291 44T328 78L339 95Q341 99 377 247Q407 367 413 387T427 416Q444 431 463 431Q480 431 488 421T496 402L420 84Q419 79 419 68Q419 43 426 35T447 26Q469 29 482 57T512 145Q514 153 532 153Q551 153 551 144Q550 139 549 130T540 98T523 55T498 17T462 -8Q454 -10 438 -10Q372 -10 347 46Q345 45 336 36T318 21T296 6T267 -6T233 -11Q189 -11 155 7Q103 38 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z"],"math":{"$0":{"w":0.485,"h":0.443,"d":0.011,"p":[[0,1,1,0,0,0,0,0,467]],"b":{"0":[21,-11,467,443],"all":[21,-11,467,443]}},"$1":{"w":0.572,"h":0.442,"d":0.011,"p":[[1,1,1,0,0,0,0,0,551]],"b":{"0":[21,-11,551,442],"all":[21,-11,551,442]}}},"symbols":[{"m":"$0","say":"v","mean":"the node we are looking at","col":"#2456F5"},{"m":"$1","say":"u","mean":"one of its neighbors","col":"#7A45E6"}],"words":[{"word":"message","mean":"what a neighbor sends"},{"word":"aggregation","mean":"squeezing all the messages into one list"},{"word":"layer connectivity","mean":"how the layers are joined: stacked, or with shortcuts"},{"word":"skip connection","mean":"a shortcut that carries old numbers around a layer"},{"word":"graph augmentation","mean":"changing the facts or the edges of a graph before computing on it"},{"word":"learning objective","mean":"what the network should learn to predict"},{"word":"prediction level","mean":"about nodes, edges, or the whole graph"}]};
LESSON(
  (() => {
    const SG = (S, x, y, o = {}) =>
      S.net(
        { v: [x + 300, y, ""], a: [x, y - 150, ""], b: [x - 20, y + 20, ""], c: [x + 30, y + 180, ""] },
        "a>v b>v c>v",
        { r: 54, rr: { v: 70 }, col: { a: S.P.sky, b: S.P.pink, c: S.P.lilac, v: S.P.yellow }, ...o },
      );
    return {
      id: "7.1",
      tex: {},
      symbols: [
        { tex: "v", col: "#2456F5", say: "v", mean: "the node we are looking at" },
        { tex: "u", col: "#7A45E6", say: "u", mean: "one of its neighbors" },
      ],
      scenes: [
        {
          name: "One recipe",
          bg: "blue",
          open: {
            n: "7.1",
            t: "One recipe,|*five choices*",
            sub: "Every graph neural network is built the same way",
            size: 116,
          },
          dot: [985, 720, 0.8],
          say: [
            "There are many graph neural networks, with many names. They look different, but they are all made with one recipe. [a]The recipe has five choices. Know the five, and you can read any of them.",
          ],
          draw(S) {
            const { P } = S;
            [P.yellow, P.pink, P.lilac, P.orange, P.sky].forEach((c, i) => {
              const a = -S.PI / 2 + (i * S.PI * 2) / 5,
                q = S.q("a", 0.5, 0.3 + i * 0.3);
              S.link(
                { x: 1280, y: 430, w: 150, h: 150, rad: 75 },
                S.sC(1280 + Math.cos(a) * 220, 430 + Math.sin(a) * 220, 58, 6),
                { q, w: 9, col: P.cream },
              );
              S.at(
                1280 + Math.cos(a) * 220,
                430 + Math.sin(a) * 220,
                () => {
                  S.circ(0, 0, 58, c, P.ink, 6);
                  S.txt(String(i + 1), 0, 2, { size: 56, f: S.F.h, col: S.onCol(c) });
                },
                { k: S.back(q) },
              );
            });
            S.circ(1280, 430, 75 * S.back(S.q(1, 0.5, 0.5)), P.cream, P.ink, 6);
            S.txt("GNN", 1280, 432, { size: 46 * S.q(1, 0.5, 0.5) + 0.1, f: S.F.h });
          },
        },
        {
          name: "Message and aggregation",
          bg: "paper",
          t: [[1, "Inside *one layer*"]],
          dot: [1385, 690, 0.85],
          chips: [
            ["a", "message", "what a neighbor sends"],
            ["b", "aggregation", "squeezing all the messages into one list"],
          ],
          say: [
            "Look inside one layer. Two things happen. [a]Choice one is the message. Every neighbor turns its numbers into something to send.",
            "[b]Choice two is the aggregation. The node squeezes everything it hears into one new set of numbers.",
            "[c]The famous names, GCN, GraphSAGE, and GAT, differ mostly in these two choices.",
          ],
          draw(S) {
            const { P } = S,
              sz = 70 + S.win("b", null) * 6 * Math.sin(S.t * 4);
            SG(S, 300, 480, {
              rr: { v: sz },
              pk: ["a", "b", "c"].flatMap((k, i) =>
                [0, 1, 2, 3, 4, 5].map((r) => [
                  k + ">v",
                  "a",
                  0.4 + r * 1.6 + i * 0.1,
                  undefined,
                  [P.sky, P.pink, P.lilac][i],
                ]),
              ),
            });
            S.pill("1. message", 420, 235, { size: 44, fill: P.blue, q: S.q("a", 0.5, 0.2) });
            S.pill("2. aggregation", 830, 480, { size: 44, q: S.q("b", 0.5, 0.2) });
            ["GCN", "GraphSAGE", "GAT"].forEach((t, i) =>
              S.pill(t, 1290, 300 + i * 105, { size: 46, fill: P.ink, q: S.q("c", 0.45, 0.8 + i * 0.6) }),
            );
          },
        },
        {
          name: "Connect the layers",
          bg: "yellow",
          t: "Choice 3: *connect the layers*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "layer connectivity", "how the layers are joined: stacked, or with shortcuts"],
            ["w2", "skip connection", "a shortcut that carries old numbers around a layer"],
          ],
          say: [
            "Choice three: [w1]how do we connect the layers? [a]The simplest way is to stack them, one after the other.",
            "[b]Or we add shortcuts, that carry the old numbers around a layer. [w2]They are called skip connections. We come back to them in lesson seven point three.",
          ],
          draw(S) {
            const { P } = S,
              { B } = S.chain(
                [
                  ["features", P.sky],
                  ["layer 1", P.lilac],
                  ["layer 2", P.lilac],
                  ["layer 3", P.lilac],
                  ["embedding", P.yellow],
                ],
                520,
                { x0: 140, x1: 1460, h: 150, gap: 60, q: (i) => S.q("a", 0.4, 0.2 + i * 0.3) },
              );
            [1, 2, 3].forEach((i) =>
              S.link({ ...B[i - 1], y: B[i - 1].y - 6 }, { ...B[i], y: B[i].y - 6 }, { arrow: 0, w: 0.1, q: 0 }),
            );
            for (let i = 1; i < 4; i++) {
              const x0 = B[i].x - 120,
                x1 = B[i].x + 120,
                q = S.q("b", 0.6, 0.3 + i * 0.3);
              S.poly(
                [
                  [x0 - 8, 510],
                  [x0 - 8, 385],
                  [x1 - 6, 385],
                  [x1 - 6, 510],
                ],
                { col: P.orange, w: 9, q },
              );
            }
            S.pill("skip connections", 760, 305, { size: 42, q: S.q("b", 0.5, 1.6) });
          },
        },
        {
          name: "Change the graph",
          bg: "pink",
          t: "Choice 4: *change the graph*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "graph augmentation", "changing the facts or the edges of a graph before computing on it"]],
          say: [
            "Choice four may surprise you. The graph you are given does not have to be the graph you compute on. [a]No facts about the nodes? Make some. [b]Too few edges? Add some. [c]Too many? Use only a few of them at a time. [w1]This is called graph augmentation.",
          ],
          draw(S) {
            const { P } = S,
              m = (id, x, cue, extra) => {
                const N = {
                  a: [x - 120, 360, ""],
                  b: [x + 110, 340, ""],
                  c: [x + 120, 560, ""],
                  d: [x - 100, 570, ""],
                  e: [x, 455, ""],
                };
                return S.net(N, "a-e b-e c-e d-e", { at: 1, r: 36, col: P.sky, id: id, ...extra });
              };
            m("g1", 310, "a", { ov: 1 });
            ["1", "3", "2", "5", "4"].forEach((v, i) =>
              S.pill(
                v,
                [
                  [190, 300],
                  [420, 280],
                  [430, 620],
                  [210, 632],
                  [310, 392],
                ][i][0],
                [
                  [190, 300],
                  [420, 280],
                  [430, 620],
                  [210, 632],
                  [310, 392],
                ][i][1],
                { size: 30, fill: P.orange, q: S.q("a", 0.4, 0.3 + i * 0.12) },
              ),
            );
            S.net(
              { a: [640, 360, ""], b: [870, 340, ""], c: [880, 560, ""], d: [660, 570, ""], e: [760, 455, ""] },
              "a-e c-e a~b b~c c~d d~a",
              {
                r: 36,
                col: P.sky,
                q: (k, i) => S.q(1, 0.5, 0.5 + i * 0.06),
                eq: (e) => (e.includes("~") ? S.q("b", 0.5, 0.5) : S.q(1, 0.5, 0.7)),
                hl: { "a~b": 1, "b~c": 1, "c~d": 1, "d~a": 1 },
                id: "g2",
              },
            );
            const f = ["v-a", "v-c", "v-d", "v-f"],
              N = { v: [1230, 455, ""] };
            "abcdefg"
              .split("")
              .forEach(
                (k, i) =>
                  (N[k] = [1230 + Math.cos((i * S.PI * 2) / 7) * 150, 455 + Math.sin((i * S.PI * 2) / 7) * 150, ""]),
              );
            const c = S.q("c", 0.6, 0.6);
            S.net(N, "v-a v-b v-c v-d v-e v-f v-g", {
              r: 32,
              rr: { v: 46 },
              col: { ...Object.fromEntries("abcdefg".split("").map((k) => [k, P.sky])), v: P.yellow },
              dim: 0,
              ec: undefined,
              hl: Object.fromEntries(f.map((e) => [e, c])),
              id: "g3",
            });
            S.pill("make features", 310, 730, { size: 36, fill: P.ink, q: S.q("a", 0.5, 0.6) });
            S.pill("add edges", 760, 730, { size: 36, fill: P.ink, q: S.q("b", 0.5, 0.9) });
            S.pill("use a few edges", 1150, 730, { size: 36, fill: P.ink, q: S.q("c", 0.5, 0.9) });
          },
        },
        {
          name: "The goal",
          bg: "lilac",
          t: "Choice 5: *the goal*",
          dot: [1420, 745, 0.6],
          chips: [
            ["w1", "learning objective", "what the network should learn to predict"],
            ["a", "prediction level", "about nodes, edges, or the whole graph"],
          ],
          say: [
            "[w1]Choice five is the goal. What should the network learn to predict? [a]Something about each node. [b]Something about each edge. [c]Or something about the whole graph.",
            "[d]And where do the right answers come from? From labels that people gave us, or from the graph itself.",
          ],
          draw(S) {
            const { P } = S,
              b = (cue, hn, he, all) => () => {
                const N = { a: [-90, -70], b: [80, -90], c: [-40, 60], d: [110, 50] };
                if (all) {
                  S.rr(-160, -135, 320, 250, 40);
                  S.fill("#FFE9B8", P.orange, 7);
                }
                const q = {};
                for (const e of ["a-b", "a-c", "b-c", "b-d", "c-d"]) {
                  const [x, y] = e.split("-");
                  S.link(S.sC(...N[x], 30, 5), S.sC(...N[y], 30, 5), {
                    w: he && e === "b-c" ? 14 : 7,
                    col: he && e === "b-c" ? P.orange : P.ink,
                  });
                }
                for (const k in N) S.circ(...N[k], 30, hn && k === "b" ? P.orange : P.sky, P.ink, 5);
              };
            S.side(
              [
                ["a", "nodes", "", P.white, b("a", 1)],
                ["b", "edges", "", P.white, b("b", 0, 1)],
                ["c", "whole graphs", "", P.white, b("c", 0, 0, 1)],
              ],
              { x0: 110, x1: 1490, y: 205, h: 410 },
            );
            S.pill("labels from people, or from the graph itself", 740, 700, {
              size: 38,
              fill: P.ink,
              q: S.q("d", 0.5, 1.2),
            });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Inside a layer: a message, then an aggregation",
            "Around the layers: how they connect, and which graph they run on",
            "And the goal: nodes, edges, or whole graphs",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Inside a layer, there is a message, and then an aggregation. [b]Around the layers, you choose how they connect, and which graph they run on. [c]And you choose the goal: nodes, edges, or whole graphs.",
          ],
        },
      ],
    };
  })(),
);
