(window.BUILD=window.BUILD||{})["9.1"]={"say":["Two nodes sit in different places in a graph. Can our network tell them apart? Sometimes it can, and sometimes it is blind. Today we find out why. And the answer is surprisingly simple.","To make it hard, give all the nodes the same features. Then only the shape of the graph can help. We number the nodes for us, but the network does not see the numbers.","Look at node one, and node five. One has two neighbors, and five has three. So they are different. Node one and node four both have two neighbors. But go one step further: the neighbors of four have one and three, while the neighbors of one have two and three. Different again.","Now node one and node two. Every step looks the same, however far you go. They sit in mirror places, so the network gives them the same answer.","Why? Remember how the network works. Every node collects messages from its neighbors, and those from theirs. Unfold that, and you get a tree. This tree is everything the node can ever hear.","For node one and node two, the two trees have exactly the same shape. So a graph neural network must give both the same embedding. The best network we can hope for gives different trees different embeddings.","When do different trees get different embeddings? Each step squeezes the messages of the neighbors into one. If two different bags of messages give the same result, something is lost, and it never comes back.","A function that never gives the same result for two different things is called injective. If every squeeze is injective, the network can tell all different trees apart. So everything depends on one choice: how we aggregate.","Let us test the famous networks. A bag of messages, where the same one can appear twice, is called a multiset. Write yellow as one zero, and blue as zero one.","GCN takes the average. One yellow and one blue give one half, one half. Two yellow and two blue? Also one half, one half! The average only knows the share of each color, not how many there are.","GraphSAGE can take the maximum. For one yellow and one blue, that is one, one. For two and two: one, one again. And for one yellow with many blue: still one, one. The maximum only knows which colors are there.","So these two are fast and useful, but they are not the most powerful networks. In the next lesson, we build one that never loses anything.","Three things to remember. A node only hears a tree: its neighbors, their neighbors, and so on. Same tree, same embedding. And different trees should give different ones. But the average and the maximum both lose information on the way."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["w1",0,0.2486],["a",0,0.427]],"g1":0},{"g0":1,"cues":[["w1",1,0.3293],["a",2,0],["b",2,0.3574],["c",3,0]],"g1":3},{"g0":4,"cues":[["a",4,0.5767],["b",5,0],["c",5,0.6329]],"g1":5},{"g0":6,"cues":[["a",7,0],["b",7,0.4036],["c",7,0.7578]],"g1":7},{"g0":8,"cues":[["w1",8,0.5633],["a",9,0],["b",9,0.3731]],"g1":9},{"g0":10,"cues":[["w1",10,0],["a",10,0.1531],["b",10,0.378],["c",10,0.5359]],"g1":11},{"g0":12,"cues":[["a",12,0.1106],["b",12,0.4043],["c",12,0.7234]],"g1":12}],"glyphs":["M434 -231Q434 -244 428 -250H410Q281 -250 230 -184Q225 -177 222 -172T217 -161T213 -148T211 -133T210 -111T209 -84T209 -47T209 0Q209 21 209 53Q208 142 204 153Q203 154 203 155Q189 191 153 211T82 231Q71 231 68 234T65 250T68 266T82 269Q116 269 152 289T203 345Q208 356 208 377T209 529V579Q209 634 215 656T244 698Q270 724 324 740Q361 748 377 749Q379 749 390 749T408 750H428Q434 744 434 732Q434 719 431 716Q429 713 415 713Q362 710 332 689T296 647Q291 634 291 499V417Q291 370 288 353T271 314Q240 271 184 255L170 250L184 245Q202 239 220 230T262 196T290 137Q291 131 291 1Q291 -134 296 -147Q306 -174 339 -192T415 -213Q429 -213 431 -216Q434 -219 434 -231Z","M65 731Q65 745 68 747T88 750Q171 750 216 725T279 670Q288 649 289 635T291 501Q292 362 293 357Q306 312 345 291T417 269Q428 269 431 266T434 250T431 234T417 231Q380 231 345 210T298 157Q293 143 292 121T291 -28V-79Q291 -134 285 -156T256 -198Q202 -250 89 -250Q71 -250 68 -247T65 -230Q65 -224 65 -223T66 -218T69 -214T77 -213Q91 -213 108 -210T146 -200T183 -177T207 -139Q208 -134 209 3L210 139Q223 196 280 230Q315 247 330 250Q305 257 280 270Q225 304 212 352L210 362L209 498Q208 635 207 640Q195 680 154 696T77 713Q68 713 67 716T65 731Z"],"math":{"$0":{"w":1.167,"h":0.75,"d":0.25,"p":[[0,1,1,0,0,0,0,0,434],[1,1,1,667,0,0,0,0,434]],"b":{"0":[65,-250,1101,750],"all":[65,-250,1101,750]}}},"symbols":[{"m":"$0","say":"multiset","mean":"a bag of things. The order does not matter, but repeats count","col":"#7A45E6"}],"words":[{"word":"expressive power","mean":"how many different things a network can tell apart"},{"word":"neighborhood structure","mean":"the shape of the graph around a node"},{"word":"computation graph","mean":"the tree of everything a node can hear"},{"word":"rooted subtree","mean":"the same tree, seen from its node at the top"},{"word":"injective function","mean":"different inputs always give different outputs"},{"word":"multiset","mean":"a set where the same thing can appear more than once"},{"word":"mean pooling","mean":"the average of the messages: knows the shares, not the counts"},{"word":"max pooling","mean":"the largest value at each place: only knows which kinds are there"}]};
LESSON(
  (() => {
    const pal = (S) => ({ Y: S.P.yellow, B: S.P.blue });
    const bag = (S, l, x, y, r, o = {}) =>
      l.split("").forEach((k, i) => {
        const n = l.length,
          c = n > 2 ? 2 : n,
          px = x + ((i % c) - (c - 1) / 2) * r * 2.35,
          py = y + (Math.floor(i / c) - (Math.ceil(n / c) - 1) / 2) * r * 2.35;
        S.circ(px, py, r * S.back(o.q ? o.q(i) : 1), pal(S)[k], S.P.ink, 6);
      });
    return {
      id: "9.1",
      tex: {},
      symbols: [
        {
          tex: "\\{\\,\\}",
          col: "#7A45E6",
          say: "multiset",
          mean: "a bag of things. The order does not matter, but repeats count",
        },
      ],
      scenes: [
        {
          name: "What can a GNN see?",
          bg: "orange",
          open: { n: "9.1", t: "What can a|GNN *see?*", sub: "And what does it miss?", size: 134 },
          dot: [985, 720, 0.8],
          chips: [["w1", "expressive power", "how many different things a network can tell apart"]],
          say: [
            "Two nodes sit in different places in a graph. [w1]Can our network tell them apart? [a]Sometimes it can, and sometimes it is blind. Today we find out why. And the answer is surprisingly simple.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("a", 0.6, 0.4),
              N = {
                a: [1150, 250, ""],
                b: [1380, 240, ""],
                c: [1450, 440, ""],
                d: [1290, 600, ""],
                e: [1090, 470, ""],
              };
            S.net(N, "a-b b-c c-d d-e e-a a-c", { r: 58, col: P.cream });
            const l = S.key(
              [
                [1, [1150, 250]],
                [
                  ["a", 1],
                  [1380, 240],
                ],
                [
                  ["a", 3],
                  [1450, 440],
                ],
                [
                  ["a", 5],
                  [1290, 600],
                ],
                [
                  ["a", 7],
                  [1090, 470],
                ],
              ],
              0.8,
            );
            S.circ(l[0], l[1], 86 * S.back(S.q(1, 0.5, 1)), null, P.yellow, 14);
            const q = S.q(1, 0.5, 1);
            if (q > 0)
              S.poly(
                [
                  [l[0] + 62, l[1] + 62],
                  [l[0] + 130, l[1] + 130],
                ],
                { w: 24, col: P.yellow, q },
              );
          },
        },
        {
          name: "Same features everywhere",
          bg: "paper",
          t: [
            [1, "Nodes with *no name*"],
            ["a", "One and five: *different*"],
            ["c", "One and two: *the same*"],
          ],
          dot: [1410, 700, 0.75],
          chips: [["w1", "neighborhood structure", "the shape of the graph around a node"]],
          say: [
            "To make it hard, give all the nodes the same features. [w1]Then only the shape of the graph can help. We number the nodes for us, but the network does not see the numbers.",
            "[a]Look at node one, and node five. One has two neighbors, and five has three. So they are different. [b]Node one and node four both have two neighbors. But go one step further: the neighbors of four have one and three, while the neighbors of one have two and three. Different again.",
            "[c]Now node one and node two. Every step looks the same, however far you go. They sit in mirror places, so the network gives them the same answer.",
          ],
          draw(S) {
            const { P } = S,
              N = {
                1: [300, 330, "1"],
                2: [300, 640, "2"],
                5: [560, 485, "5"],
                4: [840, 485, "4"],
                3: [1100, 485, "3"],
              };
            const w = (...a) => S.win(...a);
            S.net(N, "1-2 1-5 2-5 5-4 4-3", {
              r: 66,
              col: (k) =>
                S.mix(
                  P.sky,
                  k === "1" ? P.orange : k === "5" ? P.yellow : k === "4" ? P.yellow : k === "2" ? P.orange : P.sky,
                  k === "1"
                    ? S.q("a", 0.4)
                    : k === "5"
                      ? w("a", "b")
                      : k === "4"
                        ? w("b", "c")
                        : k === "2"
                          ? S.q("c", 0.4)
                          : 0,
                ),
              ring: {
                1: [P.ink, S.q("a", 0.4)],
                5: [P.ink, w("a", "b")],
                4: [P.ink, w("b", "c")],
                2: [P.ink, S.q("c", 0.4)],
              },
              tag: {
                1: ["2", S.on("a") ? 1 - 0 : 0, P.ink, 0, -100, 34],
                5: ["3", S.q("a", 0.4, 2) * 1, P.ink, 0, -100, 34],
                4: ["2", S.q("b", 0.4, 1), P.ink, 0, -100, 34],
                3: ["1", S.q("b", 0.4, 5), P.ink, 0, -100, 34],
                2: ["2", S.q("b", 0.4, 7), P.ink, 0, 100, 34],
              },
            });
            S.lab("dark numbers: how many neighbors", 760, 760, { size: 36, q: S.q("a", 0.5, 2.4) });
          },
        },
        {
          name: "The tree of what it hears",
          bg: "blue",
          t: "It sees only *a tree*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "computation graph", "the tree of everything a node can hear"],
            ["b", "rooted subtree", "the same tree, seen from its node at the top"],
          ],
          say: [
            "Why? Remember how the network works. Every node collects messages from its neighbors, and those from theirs. [a]Unfold that, and you get a tree. This tree is everything the node can ever hear.",
            "[b]For node one and node two, the two trees have exactly the same shape. So a graph neural network must give both the same embedding. [c]The best network we can hope for gives different trees different embeddings.",
          ],
          draw(S) {
            const { P } = S,
              T = (x, root, l1, cue, d) => {
                const N = { r: [x, 300, root] },
                  E = [];
                let i = 0;
                const W = { 2: [2], 5: [3] };
                l1.forEach(([k, ch], a) => {
                  const px = x + (a ? 130 : -170);
                  N["m" + a] = [px, 480, k];
                  E.push("r-m" + a);
                  ch.forEach((c, j) => {
                    N["m" + a + j] = [px + (j - (ch.length - 1) / 2) * 100, 680, c];
                    E.push("m" + a + "-m" + a + j);
                  });
                });
                const lv = (k) => (k === "r" ? 0 : k.length === 2 ? 1 : 2);
                S.net(N, E.join(" "), {
                  at: cue,
                  d,
                  r: 44,
                  id: "T" + root,
                  col: (k) => [P.orange, P.yellow, P.sky][lv(k)],
                  q: (k) => S.q(cue, 0.4, d + lv(k) * 0.9),
                  eq: (e) => S.q(cue, 0.4, d + 0.4 + lv(e.split("-")[1]) * 0.7),
                });
              };
            T(
              430,
              "1",
              [
                ["2", ["1", "5"]],
                ["5", ["1", "2", "4"]],
              ],
              "a",
              0.4,
            );
            T(
              1010,
              "2",
              [
                ["1", ["2", "5"]],
                ["5", ["1", "2", "4"]],
              ],
              "b",
              0.2,
            );
            S.pill("the same shape", 1320, 330, { size: 40, fill: P.ink, q: S.q("b", 0.5, 2.6) });
          },
        },
        {
          name: "Never lose anything",
          bg: "yellow",
          t: "Never *lose* anything",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["a", "injective function", "different inputs always give different outputs"]],
          say: [
            "When do different trees get different embeddings? Each step squeezes the messages of the neighbors into one. If two different bags of messages give the same result, something is lost, and it never comes back.",
            "[a]A function that never gives the same result for two different things is called injective. [b]If every squeeze is injective, the network can tell all different trees apart. [c]So everything depends on one choice: how we aggregate.",
          ],
          draw(S) {
            const { P } = S;
            const L = [
              ["good", 300, 1],
              ["bad", 300, 0],
            ];
            const b = [
              [260, 320],
              [260, 480],
              [260, 640],
            ];
            b.forEach(([x, y], i) => {
              bag(S, ["YB", "YY", "YBB"][i], x, y, 24, { q: (j) => S.q(1, 0.4, 0.4 + i * 0.2 + j * 0.08) });
              [0, 1].forEach((m) => {});
            });
            const g = S.win("a", null),
              tgt = (i) => (g > 0.5 ? i : [0, 0, 1][i]);
            b.forEach(([x, y], i) => {
              const tx = 820,
                ty0 = [380, 380, 600][i],
                ty = S.lerp(ty0, y, S.q("a", 0.8, 1.4));
              S.link({ x: x, y: y, w: 180, h: 90, rad: 20 }, S.sC(tx, ty, 46, 6), {
                arrow: 1,
                w: 9,
                q: S.q(1, 0.5, 2 + i * 0.6),
              });
            });
            const s = S.q("a", 0.8, 1.4),
              C = [P.orange, P.pink, P.lilac];
            [2, 1, 0].forEach((i) => {
              const y = S.lerp([380, 380, 600][i], b[i][1], s);
              S.circ(
                820,
                y,
                46 * S.back(S.q(1, 0.5, 2.4 + i * 0.6)),
                S.mix([P.orange, P.orange, P.lilac][i], C[i], s),
                P.ink,
                6,
              );
            });
            S.flip(
              [
                [1, "something is lost"],
                [["a", 1.4], "nothing is lost"],
              ],
              (t) => S.pill(t, 1180, 330, { size: 46, fill: t[0] === "n" ? P.blue : P.mp, q: S.q(1, 0.5, 4) }),
            );
            S.pill("injective", 1180, 430, { size: 46, fill: P.ink, q: S.q("a", 0.5, 3) });
          },
        },
        {
          name: "The average is blind",
          bg: "pink",
          t: "The average *is blind*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "multiset", "a set where the same thing can appear more than once"],
            ["a", "mean pooling", "the average of the messages: knows the shares, not the counts"],
          ],
          say: [
            "Let us test the famous networks. A bag of messages, where the same one can appear twice, [w1]is called a multiset. Write yellow as one zero, and blue as zero one.",
            "[a]GCN takes the average. One yellow and one blue give one half, one half. [b]Two yellow and two blue? Also one half, one half! The average only knows the share of each color, not how many there are.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["YB", "a", 0.2, 330],
              ["YYBB", "b", 0, 600],
            ].forEach(([l, c, d, y], i) => {
              const B = S.sBox(330, y, 240, 190, 6);
              S.at(
                330,
                y,
                () => {
                  S.rr(-120, -95, 240, 190, 34);
                  S.fill("#F6F2FF", P.ink, 6);
                },
                { k: S.back(S.q(1, 0.5, 0.4 + i * 0.3)) },
              );
              bag(S, l, 330, y, 36, { q: (j) => S.q(1, 0.4, 0.8 + i * 0.3 + j * 0.1) });
              S.mach("average", 690, y, 250, 130, { q: S.q(1, 0.5, 1.2 + i * 0.2) });
              const M = S.sBox(690, y, 250, 130, 6);
              S.arrow(B, M, S.q(c, 0.5, d + 0.4));
              S.vec([0.5, 0.5], 1000, y, {
                dir: "h",
                w: 100,
                h: 86,
                num: ["½", "½"],
                size: 44,
                col: P.orange,
                q: S.q(c, 0.5, c === "a" ? 3.4 : 2),
              });
              S.arrow(M, S.sBox(1000, y, 200, 86, 6), S.q(c, 0.5, c === "a" ? 3 : 1.6));
            });
            S.pill("the same!", 1300, 465, { size: 52, fill: P.mp, q: S.q("b", 0.5, 3.2) });
          },
        },
        {
          name: "The maximum is blinder",
          bg: "lilac",
          t: "The maximum *is blinder*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "max pooling", "the largest value at each place: only knows which kinds are there"]],
          say: [
            "[w1]GraphSAGE can take the maximum. [a]For one yellow and one blue, that is one, one. [b]For two and two: one, one again. [c]And for one yellow with many blue: still one, one. The maximum only knows which colors are there.",
            "So these two are fast and useful, but they are not the most powerful networks. In the next lesson, we build one that never loses anything.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["YB", "a", 0.2, 300],
              ["YYBB", "b", 0, 490],
              ["YBBB", "c", 0, 680],
            ].forEach(([l, c, d, y], i) => {
              const B = S.sBox(330, y, 230, 150, 6);
              S.at(
                330,
                y,
                () => {
                  S.rr(-115, -75, 230, 150, 30);
                  S.fill("#F6F2FF", P.ink, 6);
                },
                { k: S.back(S.q(1, 0.5, 0.4 + i * 0.2)) },
              );
              bag(S, l, 330, y, 28, { q: (j) => S.q(1, 0.4, 0.8 + i * 0.2 + j * 0.08) });
              S.mach("maximum", 690, y, 250, 110, { q: S.q(1, 0.5, 1.2 + i * 0.2) });
              const M = S.sBox(690, y, 250, 110, 6);
              S.arrow(B, M, S.q(c, 0.5, 0.3));
              S.arrow(M, S.sBox(1000, y, 180, 80, 6), S.q(c, 0.5, 1.2));
              S.vec([0.8, 0.8], 1000, y, {
                dir: "h",
                w: 90,
                h: 80,
                num: ["1", "1"],
                size: 44,
                col: P.orange,
                q: S.q(c, 0.5, 1.5),
              });
            });
            S.pill("all the same", 1300, 420, { size: 44, fill: P.mp, q: S.q("c", 0.5, 2.6) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A node hears only a tree: its neighbors, their neighbors, and so on",
            "Same tree, same embedding. Different trees should differ",
            "The average and the maximum both lose information",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A node only hears a tree: its neighbors, their neighbors, and so on. [b]Same tree, same embedding. And different trees should give different ones. [c]But the average and the maximum both lose information on the way.",
          ],
        },
      ],
    };
  })(),
);
