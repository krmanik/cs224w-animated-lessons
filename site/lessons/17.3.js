(window.BUILD=window.BUILD||{})["17.3"]={"say":["You must deliver letters in a whole country. You do not drive across the country for each letter. You finish one town, then the next one. In a town, all the houses are close together. Today, we train a graph neural network town by town.","Neighbor sampling has a weakness. Two nodes that share friends each build their own tree. So the shared friends are computed twice. In a large batch, the same work is done again and again.","If we could take all of them together, layer by layer, each node would be computed just once per layer, and everybody could use the result.","So we take a piece of the graph that fits on the fast chip, and train on this piece as if it was the full graph. But which piece?","Random nodes are bad. Most of their edges are cut, and some nodes are alone. A community is good. In lesson thirteen we saw that real graphs have dense groups. Inside a group, almost all the edges are still there. So messages can flow.","Now the method. Step one: a fast program cuts the graph into groups, like Louvain from lesson thirteen.","Step two: pick one group, load it, compute all its nodes layer by layer, and improve the weights. Then pick the next group.","But something is missing. The edges between the groups are never used. And each group is special. If one step sees only sports fans, and the next one only musicians, then the training jumps back and forth.","The better version fixes both. Cut the graph into many small groups. For each step, pick a few of them at random, and put them together. The edges between the picked groups come along too.","Now each step sees a good mix of nodes, and the training is steadier. Still, some edges are missing in each step, so the result is a good estimate, not the exact one.","Let us compare. We train one thousand nodes, with three layers, and each node has one hundred neighbors.","Neighbor sampling, keeping fifty: one thousand, times fifty, times fifty, times fifty. That is one hundred twenty five million. Cluster GCN: one thousand, times three layers, times one hundred. That is three hundred thousand. About four hundred times less! And one more layer costs only a little more.","Three things to remember. Cut the graph into groups that keep most of their edges inside. Load a few groups at a time, together with the edges between them. The work grows gently with more layers, and does not explode."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.4153]],"g1":0},{"g0":1,"cues":[["a",1,0.1809],["b",1,0.4787],["c",2,0]],"g1":2},{"g0":3,"cues":[["w1",3,0],["a",4,0],["b",4,0.3277]],"g1":4},{"g0":5,"cues":[["w1",5,0],["a",6,0],["b",7,0],["c",7,0.3463],["w2",7,0.8098]],"g1":7},{"g0":8,"cues":[["a",8,0.1649],["w1",8,0.367],["b",8,0.7287],["c",9,0]],"g1":9},{"g0":10,"cues":[["a",11,0],["b",11,0.4252],["c",11,0.7508]],"g1":11},{"g0":12,"cues":[["a",12,0.1193],["b",12,0.4128],["c",12,0.7202]],"g1":12}],"glyphs":["M308 24Q367 24 416 76T466 197Q466 260 414 284Q308 311 278 321T236 341Q176 383 176 462Q176 523 208 573T273 648Q302 673 343 688T407 704H418H425Q521 704 564 640Q565 640 577 653T603 682T623 704Q624 704 627 704T632 705Q645 705 645 698T617 577T585 459T569 456Q549 456 549 465Q549 471 550 475Q550 478 551 494T553 520Q553 554 544 579T526 616T501 641Q465 662 419 662Q362 662 313 616T263 510Q263 480 278 458T319 427Q323 425 389 408T456 390Q490 379 522 342T554 242Q554 216 546 186Q541 164 528 137T492 78T426 18T332 -20Q320 -22 298 -22Q199 -22 144 33L134 44L106 13Q83 -14 78 -18T65 -22Q52 -22 52 -14Q52 -11 110 221Q112 227 130 227H143Q149 221 149 216Q149 214 148 207T144 186T142 153Q144 114 160 87T203 47T255 29T308 24Z","M228 637Q194 637 192 641Q191 643 191 649Q191 673 202 682Q204 683 217 683Q271 680 344 680Q485 680 506 683H518Q524 677 524 674T522 656Q517 641 513 637H475Q406 636 394 628Q387 624 380 600T313 336Q297 271 279 198T252 88L243 52Q243 48 252 48T311 46H328Q360 46 379 47T428 54T478 72T522 106T564 161Q580 191 594 228T611 270Q616 273 628 273H641Q647 264 647 262T627 203T583 83T557 9Q555 4 553 3T537 0T494 -1Q483 -1 418 -1T294 0H116Q32 0 32 10Q32 17 34 24Q39 43 44 45Q48 46 59 46H65Q92 46 125 49Q139 52 144 61Q147 65 216 339T285 628Q285 635 228 637Z","M366 683Q367 683 438 688T511 694Q523 694 523 686Q523 679 450 384T375 83T374 68Q374 26 402 26Q411 27 422 35Q443 55 463 131Q469 151 473 152Q475 153 483 153H487H491Q506 153 506 145Q506 140 503 129Q490 79 473 48T445 8T417 -8Q409 -10 393 -10Q359 -10 336 5T306 36L300 51Q299 52 296 50Q294 48 292 46Q233 -10 172 -10Q117 -10 75 30T33 157Q33 205 53 255T101 341Q148 398 195 420T280 442Q336 442 364 400Q369 394 369 396Q370 400 396 505T424 616Q424 629 417 632T378 637H357Q351 643 351 645T353 664Q358 683 366 683ZM352 326Q329 405 277 405Q242 405 210 374T160 293Q131 214 119 129Q119 126 119 118T118 106Q118 61 136 44T179 26Q233 26 290 98L298 109L352 326Z"],"math":{"$0":{"w":1.261,"h":0.896,"d":0.022,"p":[[0,1,1,0,0,0,0,0,645],[1,0.707,0.707,730,413,0,0,0,647]],"b":{"0":[52,-22,1187,896],"all":[52,-22,1187,896]}},"$1":{"w":0.52,"h":0.694,"d":0.01,"p":[[2,1,1,0,0,0,0,0,523]],"b":{"0":[33,-10,523,694],"all":[33,-10,523,694]}}},"symbols":[{"m":"$0","say":"S to the power L","mean":"S times itself, L times. It grows very fast with each layer","col":"#D42A62"},{"m":"$1","say":"d","mean":"the average number of neighbors of a node","col":"#2456F5"}],"words":[{"word":"redundant computation","mean":"doing the same work more than once"},{"word":"layer-wise update","mean":"compute all nodes together, one layer after the other"},{"word":"induced subgraph","mean":"some nodes, and all the edges between them"},{"word":"community","mean":"a group with many edges inside"},{"word":"Cluster-GCN","mean":"cut the graph into groups, and train group by group"},{"word":"variance","mean":"how much the steps jump around"},{"word":"stochastic multi-cluster batch","mean":"several small groups, picked at random and put together"}]};
LESSON(
  (() => {
    const C = [
        [330, 360],
        [760, 340],
        [340, 650],
        [790, 660],
      ],
      M = [
        [0, -78],
        [78, -10],
        [45, 75],
        [-50, 75],
        [-80, -12],
      ],
      N = {},
      IN = [],
      BT = ["0b-1e", "0d-2a", "1c-3a", "2b-3e", "0c-3e", "1d-2b", "2c-3d"];
    C.forEach((c, g) => M.forEach((m, i) => (N[g + "abcde"[i]] = [c[0] + m[0] * 1.15, c[1] + m[1] * 1.0, ""])));
    C.forEach((c, g) => ["ab", "bc", "cd", "de", "ea", "ac", "bd"].forEach((p) => IN.push(g + p[0] + "-" + g + p[1])));
    return {
      id: "17.3",
      tex: {},
      symbols: [
        {
          tex: "S^L",
          col: "#D42A62",
          say: "S to the power L",
          mean: "S times itself, L times. It grows very fast with each layer",
        },
        { tex: "d", col: "#2456F5", say: "d", mean: "the average number of neighbors of a node" },
      ],
      scenes: [
        {
          name: "Town by town",
          bg: "pink",
          open: { n: "17.3", t: "One town|*at a time*", sub: "Cluster-GCN", size: 140 },
          dot: [985, 720, 0.8],
          say: [
            "You must deliver letters in a whole country. You do not drive across the country for each letter. [a]You finish one town, then the next one. In a town, all the houses are close together. Today, we train a graph neural network town by town.",
          ],
          draw(S) {
            const { P } = S,
              T = [
                [1130, 290],
                [1400, 320],
                [1190, 580],
                [1440, 590],
              ],
              u = S.on("a") ? S.e("a") / 1.6 : 0,
              k = S.on("a") ? Math.floor(u) % 4 : -1,
              w = S.cl(Math.min((u % 1) * 6, (1 - (u % 1)) * 6));
            T.forEach(([x, y], i) => {
              S.circ(
                x,
                y,
                112 * S.back(S.q(1, 0.5, 0.4 + i * 0.15)),
                i === k ? S.mix(P.cream, P.yellow, w) : P.cream,
                P.ink,
                6,
              );
              [
                [-42, -25],
                [38, -32],
                [0, 40],
              ].forEach(([a, b]) => S.ico("house", x + a, y + b, 34, { q: S.q(1, 0.4, 0.7 + i * 0.15) }));
            });
          },
        },
        {
          name: "The same work twice",
          bg: "yellow",
          t: "The *same work* twice",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["b", "redundant computation", "doing the same work more than once"],
            ["c", "layer-wise update", "compute all nodes together, one layer after the other"],
          ],
          say: [
            "Neighbor sampling has a weakness. [a]Two nodes that share friends each build their own tree. [b]So the shared friends are computed twice. In a large batch, the same work is done again and again.",
            "[c]If we could take all of them together, layer by layer, each node would be computed just once per layer, and everybody could use the result.",
          ],
          draw(S) {
            const { P } = S,
              N = {
                u: [300, 320, "u"],
                v: [660, 320, "v"],
                a: [180, 520, ""],
                b: [480, 520, ""],
                c: [780, 520, ""],
                d: [330, 700, ""],
                e: [630, 700, ""],
              };
            const s = S.q("b", 0.5, 0.6) * (1 - S.q("c", 0.5, 0.6)),
              n = S.q("c", 0.5, 0.6);
            S.net(N, "a>u b>u b>v c>v d>b e>b", {
              r: 52,
              col: (k) =>
                k === "u" || k === "v"
                  ? P.orange
                  : k === "b" || k === "d" || k === "e"
                    ? S.mix(P.sky, P.pink, s)
                    : P.sky,
            });
            [
              ["b", 0],
              ["d", 0],
              ["e", 0],
            ].forEach(([k]) => S.pill("2 ×", N[k][0], N[k][1] - 84, { size: 32, q: s }));
            S.pill("two trees: double work", 1160, 320, { size: 38, fill: P.mp, q: S.q("b", 0.4, 1) });
            S.pill("together: once", 1160, 430, { size: 38, fill: P.blue, q: S.q("c", 0.4, 3) });
          },
        },
        {
          name: "Which piece?",
          bg: "lilac",
          t: "Which piece is *a good piece?*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "induced subgraph", "some nodes, and all the edges between them"],
            ["b", "community", "a group with many edges inside"],
          ],
          say: [
            "[w1]So we take a piece of the graph that fits on the fast chip, and train on this piece as if it was the full graph. But which piece?",
            "[a]Random nodes are bad. Most of their edges are cut, and some nodes are alone. [b]A community is good. In lesson thirteen we saw that real graphs have dense groups. Inside a group, almost all the edges are still there. So messages can flow.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                [
                  "a",
                  "random nodes",
                  "edges are lost",
                  P.white,
                  () => {
                    const n = [
                      [-140, -60],
                      [-40, 60],
                      [30, -70],
                      [120, 20],
                      [-120, 70],
                      [150, -70],
                    ];
                    S.link(S.sC(...n[2], 24, 5), S.sC(...n[5], 24, 5), { w: 7 });
                    n.forEach((p) => S.circ(...p, 24, P.sky, P.ink, 5));
                  },
                ],
                [
                  "b",
                  "a community",
                  "edges are kept",
                  P.white,
                  () => {
                    const n = [
                      [0, -85],
                      [105, -20],
                      [65, 75],
                      [-65, 75],
                      [-105, -20],
                    ];
                    [
                      [0, 1],
                      [1, 2],
                      [2, 3],
                      [3, 4],
                      [4, 0],
                      [0, 2],
                      [1, 3],
                    ].forEach(([a, b]) => S.link(S.sC(...n[a], 25, 5), S.sC(...n[b], 25, 5), { w: 7 }));
                    n.forEach((p) => S.circ(...p, 25, P.orange, P.ink, 5));
                  },
                ],
              ],
              { x0: 110, x1: 1490, y: 220, h: 480, ts: 48 },
            );
          },
        },
        {
          name: "Cut and train",
          bg: "paper",
          t: [
            [1, "Step 1: *cut into groups*"],
            ["a", "Step 2: *one group at a time*"],
            ["b", "Lost: *the edges between*"],
          ],
          dot: [1410, 700, 0.75],
          chips: [
            ["w1", "Cluster-GCN", "cut the graph into groups, and train group by group"],
            ["w2", "variance", "how much the steps jump around"],
          ],
          say: [
            "[w1]Now the method. Step one: a fast program cuts the graph into groups, like Louvain from lesson thirteen.",
            "[a]Step two: pick one group, load it, compute all its nodes layer by layer, and improve the weights. Then pick the next group.",
            "[b]But something is missing. The edges between the groups are never used. [c]And each group is special. If one step sees only sports fans, and the next one only musicians, [w2]then the training jumps back and forth.",
          ],
          draw(S) {
            const { P } = S,
              F = [P.orange, P.blue, P.yellow, P.pink],
              u = S.on("a", 2) ? S.e("a", 2) / 2 : 0,
              k = S.on("a", 2) ? Math.floor(u) % 4 : -1,
              w = S.cl(Math.min((u % 1) * 7, (1 - (u % 1)) * 7)) * (1 - S.q("b", 0.4)),
              ql = S.q("b", 0.5, 0.8);
            C.forEach((c, g) => {
              const a = S.q([1, 2.2], 0.6, g * 0.2);
              if (a > 0)
                S.circ(
                  c[0],
                  c[1],
                  140 * a,
                  S.mix("#FFFDF6", "#FFE9B8", g === k ? w : 0),
                  S.mix(P.mg, P.orange, g === k ? w : 0),
                  5,
                  [12, 12],
                );
            });
            S.net(N, [...IN, ...BT].join(" "), {
              r: 27,
              w: 6,
              q: () => S.q(1, 0.5, 0.4),
              eq: () => S.q(1, 0.5, 0.8),
              col: (n) => S.mix(P.sky, F[+n[0]], S.q([1, 2.2], 0.6, +n[0] * 0.2)),
              ec: (e) => (BT.includes(e) ? S.mix(P.ink, P.mp, ql) : P.ink),
            });
            S.pill("never used", 1130, 320, { size: 40, fill: P.mp, q: S.q("b", 0.4, 2) });
            S.pill("jumpy training", 1130, 425, { size: 40, fill: P.ink, q: S.q("c", 0.4, 4) });
          },
        },
        {
          name: "Mix several groups",
          bg: "blue",
          t: "Better: *mix several groups*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "stochastic multi-cluster batch", "several small groups, picked at random and put together"]],
          say: [
            "The better version fixes both. [a]Cut the graph into many small groups. [w1]For each step, pick a few of them at random, and put them together. [b]The edges between the picked groups come along too.",
            "[c]Now each step sees a good mix of nodes, and the training is steadier. Still, some edges are missing in each step, so the result is a good estimate, not the exact one.",
          ],
          draw(S) {
            const { P } = S,
              F = [P.orange, P.blue, P.yellow, P.pink],
              pk = [0, 3],
              g = S.q("a", 0.6, 4.2),
              on = (k) => pk.includes(+k[0]);
            S.net(N, [...IN, ...BT].join(" "), {
              r: 27,
              w: 6,
              col: (n) => (on(n) ? F[+n[0]] : S.mix(F[+n[0]], "#F1EEF7", g)),
              ec: (e) => {
                const [a, b] = e.split("-");
                return on(a) && on(b)
                  ? BT.includes(e)
                    ? S.mix(P.ink, P.mp, S.q("b", 0.4, 0.6))
                    : P.ink
                  : S.mix(P.ink, "#E2DCEC", g);
              },
            });
            S.pill("pick 2 of 4 groups", 1190, 330, { size: 38, q: S.q("a", 0.4, 4.2) });
            S.pill("keep the edge between", 1190, 425, { size: 38, fill: P.mp, q: S.q("b", 0.4, 0.8) });
            S.pill("steadier", 1190, 520, { size: 38, fill: P.ink, q: S.q("c", 0.4, 2.4) });
          },
        },
        {
          name: "How much work?",
          bg: "yellow",
          t: "How much *work* is it?",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "Let us compare. We train one thousand nodes, with three layers, and each node has one hundred neighbors.",
            "[a]Neighbor sampling, keeping fifty: one thousand, times fifty, times fifty, times fifty. That is one hundred twenty five million. [b]Cluster GCN: one thousand, times three layers, times one hundred. That is three hundred thousand. [c]About four hundred times less! And one more layer costs only a little more.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["a", "sampling", "1,000 × 50 × 50 × 50", "125,000,000", P.mp, 330],
              ["b", "Cluster-GCN", "1,000 × 3 × 100", "300,000", P.blue, 490],
            ].forEach(([c, n, f, r, col, y]) => {
              S.lab(n, 150, y, { size: 40, al: "left", q: S.q(c, 0.4, 0.3) });
              S.lab(f, 670, y, { size: 46, col: P.mg, q: S.q(c, 0.4, 1.6) });
              S.pill(r, 1190, y, { size: 52, fill: col, q: S.q(c, 0.5, c === "a" ? 6.4 : 4.8) });
            });
            S.pill("about 400 times less", 670, 660, { size: 52, fill: P.ink, q: S.q("c", 0.5, 0.4) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Cut the graph into groups that keep most of their edges inside",
            "Load a few groups at a time, together with the edges between them",
            "The work grows gently with more layers, and does not explode",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Cut the graph into groups that keep most of their edges inside. [b]Load a few groups at a time, together with the edges between them. [c]The work grows gently with more layers, and does not explode.",
          ],
        },
      ],
    };
  })(),
);
