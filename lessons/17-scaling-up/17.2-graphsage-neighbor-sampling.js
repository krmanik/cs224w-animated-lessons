LESSON(
  (() => {
    return {
      id: "17.2",
      tex: {
        s: "\\t1{\\text{leaves}}\\;\\t2{\\le}\\;\\t3{S_1}\\t2{\\times}\\t4{S_2}\\t2{\\times\\cdots\\times\\,}\\t5{S_L}",
      },
      symbols: [
        {
          tex: "S_1,\\,S_2",
          col: "#D42A62",
          say: "S one, S two",
          mean: "how many neighbors we keep, at most, in step 1 and in step 2",
        },
        { tex: "L", col: "#7A45E6", say: "L", mean: "the number of layers in the network" },
        { tex: "\\le", say: "at most", mean: "this many, or fewer" },
      ],
      scenes: [
        {
          name: "Ask only a few",
          bg: "orange",
          open: { n: "17.2", t: "Ask only|*a few friends*", sub: "Neighbor sampling", size: 128 },
          dot: [985, 720, 0.8],
          say: [
            "You want to know which phone to buy. Do you ask everybody you know, and everybody they know? No. [a]You ask two or three friends, and that is good enough. Large graph neural networks do exactly the same.",
          ],
          draw(S) {
            const { P } = S,
              n = 9,
              C = [1280, 440],
              on = [0, 3, 7];
            for (let i = 0; i < n; i++) {
              const a = (i / n) * S.PI * 2 - 1.2,
                p = [C[0] + Math.cos(a) * 210, C[1] + Math.sin(a) * 205],
                g = on.includes(i) ? 0 : S.q("a", 0.6, 0.8);
              S.link(S.sC(...p, 44, 6), S.sC(...C, 74, 6), {
                w: on.includes(i) ? 9 : 6,
                col: S.mix(P.ink, "#F0895F", g),
                q: S.q(1, 0.4, 0.6 + i * 0.05),
              });
              S.circ(
                ...p,
                44 * S.back(S.q(1, 0.4, 0.5 + i * 0.05)),
                S.mix(P.cream, "#FF9A70", g),
                S.mix(P.ink, "#F0895F", g),
                6,
              );
              if (on.includes(i)) S.ico("chat", p[0], p[1], 22, { q: S.q("a", 0.4, 1.2) });
            }
            S.face("cal", ...C, 74 * S.back(S.q(1, 0.5, 0.4)), { mood: S.on("a") ? "joy" : "ask" });
          },
        },
        {
          name: "What one node needs",
          bg: "blue",
          t: "What does *one node* need?",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["a", "L-hop neighborhood", "all nodes within L steps: all that L layers can hear"]],
          say: [
            "Here is a useful fact. To compute the embedding of one node, we do not need the full graph. [a]With two layers, we need its neighbors, and their neighbors. Nothing else. The rest of the graph can stay on the disk.",
            "[b]So a batch works like this: pick a few nodes. For each of them, cut out its own small area, and put only this on the fast chip.",
          ],
          draw(S) {
            const { P } = S,
              N = {},
              E = [],
              Q = [
                [640, 480],
                [480, 360],
                [520, 620],
                [790, 390],
                [340, 282],
                [330, 430],
                [380, 690],
                [650, 720],
                [930, 290],
                [950, 470],
                [200, 340],
                [200, 600],
                [1090, 380],
                [1100, 600],
                [820, 650],
              ],
              hop = { 0: 0, 1: 1, 2: 1, 3: 1, 4: 2, 5: 2, 6: 2, 7: 2, 8: 2, 9: 2 },
              g = S.q("a", 0.6, 4),
              e2 = [
                [0, 1],
                [0, 2],
                [0, 3],
                [1, 4],
                [1, 5],
                [2, 6],
                [2, 7],
                [3, 8],
                [3, 9],
                [4, 10],
                [5, 10],
                [6, 11],
                [9, 12],
                [9, 13],
                [8, 12],
                [7, 14],
                [13, 14],
              ];
            Q.forEach((p, i) => (N[i] = [...p, ""]));
            S.net(N, e2.map((e) => e.join("-")).join(" "), {
              r: 36,
              eq: () => S.q(1, 0.5, 0.8),
              q: (k) => S.q(1, 0.4, 0.3 + k * 0.04),
              ec: (e) => (e.split("-").every((k) => hop[k] != null) ? P.ink : S.mix(P.ink, "#DDD6E8", g)),
              col: (k) =>
                hop[k] === 0
                  ? P.orange
                  : hop[k] === 1
                    ? S.mix(P.sky, P.yellow, S.q("a", 0.5, 1.2))
                    : hop[k] === 2
                      ? S.mix(P.sky, P.lilac, S.q("a", 0.5, 2.4))
                      : S.mix(P.sky, "#F1EEF7", g),
            });
            S.pill("1 step away", 1285, 320, { size: 36, fill: P.yellow, ink: P.ink, q: S.q("a", 0.4, 1.2) });
            S.pill("2 steps away", 1285, 400, { size: 36, fill: P.lilac, ink: P.ink, q: S.q("a", 0.4, 2.4) });
          },
        },
        {
          name: "It explodes",
          bg: "pink",
          t: "But it *explodes*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "neighborhood explosion", "each extra step multiplies the number of nodes"],
            ["d", "hub node", "a node with very many links"],
          ],
          say: [
            "There is a problem. [w1]The area grows very fast. [a]If everybody has one hundred friends, then one step gives one hundred. [b]Two steps: ten thousand. [c]Three steps: one million! All that, for a single node.",
            "[d]And some nodes are hubs, like a star with millions of followers. Hit one of them, and the area explodes at once.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["a", "1 step", "100", 22, P.yellow],
              ["b", "2 steps", "10,000", 62, P.lilac],
              ["c", "3 steps", "1,000,000", 150, P.pink],
            ].forEach(([c, t, n, r, f], i) => {
              const x = [230, 480, 870][i];
              S.circ(x, 430, r * S.back(S.q(c, 0.6, 0.8)), f, P.ink, 6);
              S.lab(n, x, 640, { size: 52, q: S.q(c, 0.4, 1.2) });
              S.lab(t, x, 705, { size: 34, col: P.mg, q: S.q(c, 0.4, 0.6) });
            });
            S.pill("hubs make it worse", 1265, 330, { size: 40, fill: P.mp, q: S.q("d", 0.5, 1) });
          },
        },
        {
          name: "Sample a few",
          bg: "paper",
          t: [
            [1, "Keep *a few neighbors*"],
            ["b", "Only *4 leaves*, not 9"],
          ],
          dot: [1410, 700, 0.75],
          chips: [["w1", "neighbor sampling", "keep at most a few random neighbors in each step"]],
          say: [
            "The idea of GraphSAGE: do not listen to everybody. [w1]In each step, keep at most a few random neighbors, and drop the rest.",
            "[a]Here we keep two. The orange node has three neighbors: keep two, drop one. Each of those has three neighbors of its own: again keep two, and drop one.",
            "[b]Now there are two times two, four leaves, instead of nine. In the next round we draw again, so over time, everybody gets heard.",
          ],
          draw(S) {
            const { P } = S,
              N = { r: [700, 280, ""] },
              E = [],
              keep = new Set(["r", "0", "2", "00", "02", "21", "22"]),
              step = (k) => (k.length === 1 ? S.q("a", 0.5, 4.6) : S.q("a", 0.5, 9));
            [0, 1, 2].forEach((i) => {
              const a = String(i);
              N[a] = [330 + i * 370, 480, ""];
              E.push("r-" + a);
              [0, 1, 2].forEach((j) => {
                N[a + j] = [330 + i * 370 + (j - 1) * 112, 680, ""];
                E.push(a + "-" + a + j);
              });
            });
            const gone = (k) => (keep.has(k) ? 0 : Math.max(step(k), k[0] === "1" ? S.q("a", 0.5, 4.6) : 0));
            S.net(N, E.join(" "), {
              r: 42,
              rr: { r: 60 },
              q: (k) => S.q(1, 0.4, 0.3 + (k === "r" ? 0 : k.length * 0.4)),
              eq: (e) => S.q(1, 0.5, 0.6 + e.split("-")[1].length * 0.4),
              col: (k) => (k === "r" ? P.orange : S.mix(k.length === 1 ? P.yellow : P.lilac, "#F3EAD6", gone(k))),
              ec: (e) => S.mix(P.ink, "#E4DAC4", gone(e.split("-")[1])),
            });
          },
        },
        {
          name: "How big now?",
          bg: "lilac",
          t: "How big is it *now?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "Let us count. [a]In the first step we keep at most S one neighbors. [b]For each of them, at most S two in the second step, and so on. [c]Multiply, and you have the largest possible number of leaves.",
            "[d]With ten in each of three steps, that is one thousand, and not one million. Much better. But each new layer still makes it ten times larger.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("s", {
              x: 780,
              y: S.lerp(370, 330, u),
              z: S.lerp(135, 112, u),
              b: 1450,
              ly: S.lerp(585, 480, u),
              cols: { 1: P.mo, 3: P.mp, 4: P.mb, 5: P.ml },
              st: [
                ["a", [3], "step 1: keep S₁", P.mp],
                ["b", [4], "step 2: keep S₂", P.blue],
                ["c", [1], "multiply them all", P.orange],
                ["d", null],
              ],
            });
            if (S.on("d")) {
              S.lab("10 × 10 × 10 = 1,000", 500, 600, { size: 58, q: S.q("d", 0.5, 1.6) });
              S.lab("without sampling: 1,000,000", 500, 700, { size: 38, col: P.mg, q: S.q("d", 0.5, 4) });
            }
          },
        },
        {
          name: "How many, and whom?",
          bg: "yellow",
          t: "How many, and *whom?*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "variance", "how much an answer jumps around from draw to draw"],
            ["w2", "random walk with restarts", "short walks that always start again at the same node"],
          ],
          say: [
            "Two things to decide. How many should we keep? [a]Few neighbors: fast, but the answer jumps around from draw to draw. [w1]That is called a high variance. [b]Many neighbors: steady, but slow.",
            "[c]And whom do we keep? Purely random is quick, but often picks unimportant nodes. [w2]It is better to take short random walks from our node, always starting again, and to keep the neighbors that we visit most often.",
          ],
          draw(S) {
            const { P } = S,
              star = (n, j) => {
                const c = S.sC(0, 0, 34, 6);
                for (let i = 0; i < n; i++) {
                  const a = (i / n) * S.PI * 2 - 1.57 + j,
                    p = [Math.cos(a) * 115, Math.sin(a) * 88];
                  S.link(S.sC(...p, 20, 5), c, { w: 7 });
                  S.circ(...p, 20, P.sky, P.ink, 5);
                }
                S.circ(0, 0, 34, P.orange, P.ink, 6);
              };
            S.side(
              [
                ["a", "few", "fast, but jumpy", P.white, () => star(2, Math.sin(S.t * 1.6) * 0.5)],
                ["b", "many", "steady, but slow", P.white, () => star(9, 0)],
                [
                  "c",
                  "the important ones",
                  "by random walks",
                  P.white,
                  () => {
                    const c = S.sC(0, 0, 34, 6);
                    [
                      [-115, -45, 1],
                      [-85, 75, 0],
                      [110, -55, 0],
                      [95, 65, 1],
                      [0, -95, 0],
                    ].forEach(([x, y, b]) => {
                      S.link(S.sC(x, y, b ? 30 : 18, 5), c, { w: b ? 10 : 5 });
                      S.circ(x, y, b ? 30 : 18, b ? P.yellow : P.sky, P.ink, 5);
                    });
                    S.circ(0, 0, 34, P.orange, P.ink, 6);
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
            "One node needs only its own area, not the full graph",
            "The area explodes, so keep at most a few neighbors in each step",
            "Few are fast but jumpy. Random walks help to pick the important ones",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]One node needs only its own area, not the full graph. [b]The area explodes, so we keep at most a few neighbors in each step. [c]Few are fast, but jumpy. Random walks help to pick the important ones.",
          ],
        },
      ],
    };
  })(),
);
