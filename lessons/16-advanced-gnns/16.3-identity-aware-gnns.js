LESSON(
  (() => {
    return {
      id: "16.3",
      tex: {},
      symbols: [
        {
          tex: "A^k",
          col: "#2456F5",
          say: "A to the power k",
          mean: "counts the walks of k steps. On the diagonal: walks that come back to the start",
        },
      ],
      scenes: [
        {
          name: "Mark yourself",
          bg: "lilac",
          open: { n: "16.3", t: "Remember|*who you are*", sub: "Identity-aware graph neural networks", size: 128 },
          dot: [985, 720, 0.8],
          say: [
            "You send a letter around the world. After three stops, it lands in your own mailbox. [a]If your name is on it, you know at once: I am part of a circle. Without a name, you would never notice. This is the whole trick of today.",
          ],
          draw(S) {
            const { P } = S,
              N = [
                [1280, 260],
                [1120, 560],
                [1440, 560],
              ],
              t = ((S.e("a", 0.4) % 4.2) / 4.2) * 3,
              i = Math.floor(t) % 3,
              f = S.io(S.cl((t % 1) * 1.2));
            [
              [0, 1],
              [1, 2],
              [2, 0],
            ].forEach(([a, b], k) =>
              S.link(S.sC(...N[a], 70, 6), S.sC(...N[b], 70, 6), {
                w: 10,
                arrow: 1,
                q: S.q(1, 0.5, 0.8 + k * 0.1),
                id: "l" + k,
              }),
            );
            N.forEach((n, k) =>
              S.circ(...n, 70 * S.back(S.q(1, 0.5, 0.4 + k * 0.1)), k ? P.cream : P.orange, P.ink, 6),
            );
            if (S.on("a", 0.4)) {
              const a = N[i],
                b = N[(i + 1) % 3];
              S.at(S.lerp(a[0], b[0], f), S.lerp(a[1], b[1], f), () => {
                S.rr(-36, -25, 72, 50, 8);
                S.fill(P.yellow, P.ink, 5);
                S.poly(
                  [
                    [-34, -22],
                    [0, 6],
                    [34, -22],
                  ],
                  { w: 5 },
                );
              });
            }
          },
        },
        {
          name: "Three times blind",
          bg: "yellow",
          t: "Blind on *three levels*",
          dot: [800, 790, 0.5],
          say: [
            "Normal networks are blind on three levels. [a]For nodes: a circle of three, or of four, looks the same. [b]For edges: two possible links can look the same, although one is closer. [c]And for whole graphs: one ring of six, or two rings of three. All the same to them.",
          ],
          draw(S) {
            const { P } = S,
              ring = (x, y, r, n, c, k = 20) => {
                const p = [...Array(n).keys()].map((i) => [
                  x + Math.cos((i / n) * S.PI * 2 - 1.57) * r,
                  y + Math.sin((i / n) * S.PI * 2 - 1.57) * r,
                ]);
                p.forEach((a, i) => S.link(S.sC(...a, k, 5), S.sC(...p[(i + 1) % n], k, 5), { w: 6 }));
                p.forEach((a, i) => S.circ(...a, k, i ? P.sky : c, P.ink, 5));
              };
            S.side(
              [
                [
                  "a",
                  "nodes",
                  "which circle?",
                  P.white,
                  () => {
                    ring(-95, 10, 62, 3, P.orange);
                    ring(90, 0, 66, 4, P.orange);
                  },
                ],
                [
                  "b",
                  "edges",
                  "which link?",
                  P.white,
                  () => {
                    const N = [
                      [-140, -50],
                      [-140, 50],
                      [0, -60],
                      [0, 60],
                      [140, -50],
                      [140, 50],
                    ];
                    [
                      [0, 1],
                      [0, 2],
                      [1, 3],
                      [2, 4],
                      [3, 5],
                      [4, 5],
                    ].forEach(([a, b]) => S.link(S.sC(...N[a], 22, 5), S.sC(...N[b], 22, 5), { w: 6 }));
                    S.link(S.sC(...N[0], 22, 5), S.sC(...N[3], 22, 5), { w: 7, col: P.orange, dash: [3, 14] });
                    S.link(S.sC(...N[0], 22, 5), S.sC(...N[5], 22, 5), { w: 7, col: P.mp, dash: [3, 14] });
                    N.forEach((n, i) => S.circ(...n, 22, i ? P.sky : P.yellow, P.ink, 5));
                  },
                ],
                [
                  "c",
                  "graphs",
                  "one ring or two?",
                  P.white,
                  () => {
                    ring(-85, 0, 72, 6, P.lilac, 17);
                    ring(75, -48, 38, 3, P.lilac, 15);
                    ring(105, 58, 38, 3, P.lilac, 15);
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Color yourself",
          bg: "paper",
          t: [
            [1, "*Color* the node you look at"],
            ["b", "Now the trees *are different*"],
          ],
          dot: [1410, 700, 0.75],
          chips: [["a", "node coloring", "marking the one node whose embedding we want"]],
          say: [
            "The fix is simple. [a]Give a color to the one node whose embedding we want. All others stay plain. This works on any graph, and for new nodes too, because the color only means: this is me.",
            "[b]Now unfold what the node hears. In the circle of three, the color comes back after three steps. [c]In the circle of four, after three steps, there is no color. The two trees are different now, so the embeddings are different.",
            "For a link, color one end, and look at the embedding of the other one. For a full graph, do it for every node in turn, and combine the results.",
          ],
          draw(S) {
            const { P } = S,
              T = (x, n, cue, d, id) => {
                const c = S.q("a", 0.5, 1.4),
                  tr = { r: [x, 300, 0] },
                  E = [],
                  lev = [["r"]];
                const pos = [[0], [-110, 110], [-165, -55, 55, 165], [-190, -135, -82, -28, 28, 82, 135, 190]],
                  y = [300, 410, 520, 630];
                const kids = (v) => [(v + 1) % n, (v + n - 1) % n];
                let L = ["r"];
                for (let l = 1; l <= 3; l++) {
                  const M = [];
                  L.forEach((k, i) =>
                    kids(tr[k][2]).forEach((v, j) => {
                      const id2 = k + j;
                      tr[id2] = [x + pos[l][M.length], y[l], v];
                      E.push(k + "-" + id2);
                      M.push(id2);
                    }),
                  );
                  L = M;
                }
                const N = Object.fromEntries(Object.entries(tr).map(([k, v]) => [k, [v[0], v[1], ""]]));
                S.net(N, E.join(" "), {
                  at: "b",
                  d: 0.2,
                  id,
                  r: 21,
                  w: 5,
                  rr: { r: 30 },
                  col: (k) => (tr[k][2] === 0 ? S.mix(P.sky, P.orange, 1) : P.sky),
                  q: (k) => S.q("b", 0.35, 0.2 + (k.length - 1) * 0.8),
                  eq: (e) => S.q("b", 0.35, 0.5 + (e.split("-")[1].length - 2) * 0.8),
                });
                [...L].forEach((k) => {
                  if (tr[k][2] === 0) S.circ(tr[k][0], tr[k][1], 34 * S.back(S.q("b", 0.4, 3.4)), null, P.orange, 6);
                });
              };
            const ring = (x, n, id) => {
              const N = {},
                E = [];
              for (let i = 0; i < n; i++) {
                const a = -S.PI / 2 + (i * S.PI * 2) / n;
                N["n" + i] = [x + Math.cos(a) * 125, 460 + Math.sin(a) * 125, ""];
                E.push("n" + i + "-n" + ((i + 1) % n));
              }
              S.net(N, E.join(" "), {
                r: 46,
                id,
                col: (k) => (k === "n0" ? S.mix(P.sky, P.orange, S.q("a", 0.5, 1.4)) : P.sky),
              });
            };
            S.show(1, "b", () => {
              ring(370, 3, "c3");
              ring(860, 4, "c4");
            });
            if (S.on("b")) {
              T(350, 3, "b", 0, "x3");
              T(860, 4, "b", 0, "x4");
              S.pill("circle of 3", 350, 730, { size: 38, fill: P.ink, q: S.q("b", 0.4, 1) });
              S.pill("circle of 4", 860, 730, { size: 38, fill: P.ink, q: S.q("b", 0.4, 1.2) });
            }
          },
        },
        {
          name: "Two kinds of messages",
          bg: "pink",
          t: "Two kinds of *messages*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["b", "heterogeneous message passing", "different weights for different kinds of nodes"],
            ["w1", "ID-GNN", "identity-aware graph neural network"],
          ],
          say: [
            "Inside the network, one thing changes. [a]Plain nodes use one set of weights for their messages. [b]The colored node uses another set. So its messages sound different, and the difference travels along.",
            "[c]This is called an identity aware network, [w1]or ID GNN. You can add this to GCN, to GraphSAGE, and to all the others. And it can see more than any normal network that passes messages.",
          ],
          draw(S) {
            const { P } = S,
              N = { v: [620, 480, ""], a: [330, 320, ""], b: [310, 500, ""], c: [380, 690, ""], d: [900, 480, ""] },
              C = { "a>v": P.blue, "b>v": P.blue, "c>v": P.orange, "d>v": P.blue };
            S.net(N, "a>v b>v c>v d>v", {
              r: 52,
              rr: { v: 72 },
              col: { v: P.yellow, a: P.sky, b: P.sky, c: P.orange, d: P.sky },
              hl: {
                "a>v": S.q("a", 0.5, 0.6),
                "b>v": S.q("a", 0.5, 0.6),
                "d>v": S.q("a", 0.5, 0.6),
                "c>v": S.q("b", 0.5, 0.6),
              },
              hc: C,
              pk: [0, 1, 2, 3].flatMap((r) => [
                ["a>v", "a", 1.4 + r * 2, undefined, P.blue],
                ["b>v", "a", 1.5 + r * 2, undefined, P.blue],
                ["d>v", "a", 1.6 + r * 2, undefined, P.blue],
                ["c>v", "b", 1.2 + r * 2, undefined, P.orange],
              ]),
            });
            S.pill("weights 1", 1180, 330, { size: 42, fill: P.blue, q: S.q("a", 0.4, 0.8) });
            S.pill("weights 2", 1180, 430, { size: 42, q: S.q("b", 0.4, 0.8) });
            S.pill("ID-GNN", 1180, 545, { size: 50, fill: P.ink, q: S.q("c", 0.5, 0.6) });
          },
        },
        {
          name: "The quick version",
          bg: "blue",
          t: "The *quick* version",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "closed walk", "a walk that ends where it started"],
            ["w2", "ID-GNN-Fast", "count the closed walks, and add the counts as features"],
          ],
          say: [
            "There is an even simpler version. What the color really gives us is counts: [w1]how often do I come back to myself, after zero, one, two, or three steps?",
            "[a]In a circle of three: one, zero, two, two. [b]In a circle of four: one, zero, two, zero. The last number is different. [c]So just compute these counts, and add them to the features. No new network needed. [w2]This is called ID GNN fast.",
          ],
          draw(S) {
            const { P } = S;
            ["0", "1", "2", "3"].forEach((t, i) =>
              S.lab(t + (i === 1 ? " step" : " steps"), 570 + i * 165, 275, {
                size: 32,
                col: P.mg,
                q: S.q(1, 0.4, 4 + i * 0.4),
              }),
            );
            [
              [3, "a", 400, [1, 0, 2, 2]],
              [4, "b", 600, [1, 0, 2, 0]],
            ].forEach(([n, c, y, v]) => {
              const N = {},
                E = [];
              for (let i = 0; i < n; i++) {
                const a = -S.PI / 2 + (i * S.PI * 2) / n;
                N["n" + i] = [280 + Math.cos(a) * 72, y + Math.sin(a) * 72, ""];
                E.push("n" + i + "-n" + ((i + 1) % n));
              }
              S.net(N, E.join(" "), {
                at: c,
                d: 0.1,
                r: 25,
                w: 6,
                id: "q" + n,
                col: (k) => (k === "n0" ? P.orange : P.sky),
              });
              v.forEach((z, i) =>
                S.cell(String(z), 570 + i * 165, y, 120, 104, {
                  size: 52,
                  hot: i === 3 ? S.q("b", 0.4, 5) : 0,
                  hcol: P.orange,
                  col: i === 3 && S.on("b", 5) ? P.white : P.ink,
                  q: S.q(c, 0.4, 1.6 + i * 0.7),
                }),
              );
            });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Color the node you look at, so it knows when a message comes back",
            "Then the network can tell circles of different length apart",
            "Quick version: count the walks that return, and add them as features",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Color the node that you look at, so it knows when a message comes back. [b]Then the network can tell circles of different length apart. [c]The quick version: count the walks that return, and add them as features.",
          ],
        },
      ],
    };
  })(),
);
