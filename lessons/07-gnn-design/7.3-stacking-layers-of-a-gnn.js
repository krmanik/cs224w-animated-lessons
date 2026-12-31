LESSON(
  (() => {
    const T = { a: [200, 340], b: [200, 630], c: [400, 485], d: [640, 485], e: [840, 340], f: [840, 630] },
      TE = "a-b a-c b-c c-d d-e d-f e-f",
      nb = { a: "abc", b: "abc", c: "abcd", d: "cdef", e: "def", f: "def" };
    const it = [{ a: 1, b: 1, c: 1, d: 0, e: 0, f: 0 }];
    for (let r = 0; r < 24; r++) {
      const p = it[r],
        n = {};
      for (const k in nb) n[k] = [...nb[k]].reduce((s, u) => s + p[u], 0) / nb[k].length;
      it.push(n);
    }
    return {
      id: "7.3",
      tex: { s: "\\t1{h_v^{(l)}}\\;\\t2{=}\\;\\t3{F\\big(h_v^{(l-1)}\\big)}\\;\\t4{+}\\;\\t5{h_v^{(l-1)}}" },
      symbols: [
        {
          tex: "h_v^{(l)}",
          col: "#E0480E",
          say: "h of v, at layer l",
          mean: "the numbers that node v holds after layer l",
        },
        {
          tex: "F(\\cdot)",
          col: "#7A45E6",
          say: "F",
          mean: "everything that one layer does: message, aggregation and bend",
        },
      ],
      scenes: [
        {
          name: "More layers, better?",
          bg: "pink",
          open: { n: "7.3", t: "How many|*layers?*", sub: "Why deeper is not always better", size: 130 },
          dot: [985, 720, 0.8],
          say: [
            "In image recognition, more layers usually help. Some networks have more than a hundred. [a]For graphs, two or three are often enough. Why is that? And what if we do need more?",
          ],
          draw(S) {
            const { P } = S,
              n = 8;
            for (let i = 0; i < n; i++) {
              const q = S.q(1, 0.35, 0.6 + i * 0.14),
                dim = i >= 3 ? S.q("a", 0.5, 0.6 + (n - i) * 0.06) : 0;
              S.at(
                1290,
                720 - i * 72,
                () => {
                  S.rr(-150, -29, 300, 58, 16);
                  S.fill(
                    S.mix([P.yellow, P.orange, P.sky, P.lilac][i % 4], "#F5B9CB", dim * 0.85),
                    S.mix(P.ink, "#C76B87", dim * 0.7),
                    6,
                  );
                },
                { k: S.back(q) },
              );
            }
          },
        },
        {
          name: "How far a node hears",
          bg: "paper",
          t: [
            [1, "How *far* can a node hear?"],
            ["c", "The *receptive field* grows fast"],
          ],
          dot: [1390, 690, 0.85],
          chips: [["w1", "receptive field", "all the nodes that can reach a node through the layers"]],
          say: [
            "Every layer lets a node hear one step further. [a]With one layer, it hears its direct neighbors. [b]With two, their neighbors too. [c]With three, in many real networks, it already hears almost everybody. [w1]The part of the graph that a node can hear is called its receptive field.",
            "[d]And two nodes hear more and more of the same crowd. In one example graph, two nodes share one neighbor after one layer. After two layers, they share about twenty nodes. After three, almost everybody.",
          ],
          draw(S) {
            const { P } = S,
              N = { v: [620, 480] },
              R = [
                [6, 150],
                [11, 255],
                [16, 345],
              ],
              E = [];
            R.forEach(([n, r], l) => {
              for (let i = 0; i < n; i++) {
                const a = (i / n) * S.PI * 2 + l * 0.3;
                N[l + "_" + i] = [620 + Math.cos(a) * r * 1.45, 480 + Math.sin(a) * r * 0.86];
                const pn = l ? R[l - 1][0] : 1,
                  best = l
                    ? [...Array(pn).keys()]
                        .map((j) => [
                          l - 1 + "_" + j,
                          Math.hypot(
                            N[l - 1 + "_" + j][0] - N[l + "_" + i][0],
                            N[l - 1 + "_" + j][1] - N[l + "_" + i][1],
                          ),
                        ])
                        .sort((x, y) => x[1] - y[1])[0][0]
                    : "v";
                E.push(best + "-" + l + "_" + i);
              }
            });
            const on = [S.q("a", 0.6, 0.8), S.q("b", 0.6, 0.6), S.q("c", 0.8, 0.8)],
              C = [P.orange, P.yellow, P.sky];
            S.net(Object.fromEntries(Object.entries(N).map(([k, p]) => [k, [...p, ""]])), E.join(" "), {
              r: 22,
              rr: { v: 44 },
              w: 5,
              q: (k, i) => S.q(1, 0.4, 0.4 + i * 0.012),
              eq: () => S.q(1, 0.5, 0.8),
              col: (k) => (k === "v" ? P.mp : S.mix("#E9E3F2", C[+k[0]], on[+k[0]])),
            });
            S.flip(
              [
                [1, "0 layers"],
                ["a", "1 layer"],
                ["b", "2 layers"],
                ["c", "3 layers"],
              ],
              (t) => S.pill(t, 1340, 330, { size: 52, fill: P.ink, q: S.q(1, 0.5, 0.8) }),
            );
          },
        },
        {
          name: "Everybody sounds the same",
          bg: "yellow",
          t: "Everybody sounds *the same*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "over-smoothing", "after too many layers, all nodes hold almost the same numbers"]],
          say: [
            "Here is the danger. [a]Give the left group the number one, and the right group the number zero. In each layer, every node takes the average of its neighbors and itself.",
            "[b]After three layers, you can still tell the two groups apart. [c]After twenty layers, everybody holds almost the same number. The groups are gone.",
            "[w1]This is called over smoothing. All the nodes heard the same crowd, so they all sound the same.",
          ],
          draw(S) {
            const { P } = S;
            const L = S.on("c")
                ? S.lerp(3, 20, S.io(S.e("c", 0.3) / 3.2))
                : S.on("b")
                  ? S.lerp(0, 3, S.io(S.e("b", 0.2) / 2.4))
                  : 0,
              i = Math.floor(L),
              f = L - i,
              v = (k) => S.lerp(it[i][k], it[i + 1][k], f),
              N = {};
            for (const k in T) N[k] = [T[k][0] + 20, T[k][1] + 20, ""];
            S.net(N, TE, {
              r: 64,
              col: (k) => (S.on("a") ? S.mix("#EFEAF6", S.mix(P.blue, P.orange, v(k)), S.q("a", 0.5, 0.5)) : "#EFEAF6"),
              txt: (k) => 0,
            });
            if (S.on("a", 0.6))
              for (const k in N) S.txt(v(k).toFixed(2), N[k][0], N[k][1] + 2, { size: 36, f: S.F.h, col: P.white });
            S.pill("layers: " + Math.round(L), 1200, 330, { size: 54, fill: P.ink, q: S.q("a", 0.5, 1) });
            const sp = Math.max(...Object.keys(T).map(v)) - Math.min(...Object.keys(T).map(v));
            S.lab("difference", 1200, 450, { size: 36, q: S.q("b", 0.4) });
            S.rr(1040, 490, 320, 44, 22);
            if (S.q("b", 0.4) > 0) {
              S.fade(S.q("b", 0.4), () => {
                S.rr(1040, 490, 320, 44, 22);
                S.fill("#EFEAF6", P.ink, 5);
                const w = Math.max(44, 320 * sp);
                S.rr(1040, 490, w, 44, 22);
                S.fill(P.orange, P.ink, 5);
              });
            }
          },
        },
        {
          name: "Lesson one: few layers",
          bg: "blue",
          t: "So start *shallow*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "diameter", "the longest of all shortest ways between two nodes"],
            ["c", "pre- and post-processing layers", "ordinary layers before and after the graph layers"],
          ],
          say: [
            "So be careful with layers. First ask: how far away is the information that I need? [w1]The diameter gives a hint. It is the longest of all the shortest ways in the graph. [a]Then use just a few more steps than that, and no more.",
            "[b]Need more power? Make each layer stronger instead. The box inside a layer can be a small network of its own. [c]Or add ordinary layers, before and after. Those look only at the node itself, so they do not smooth anything.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.6, 0.4),
              { B } = S.chain(
                [
                  ["before", P.sky, "node only"],
                  ["GNN 1", P.lilac],
                  ["GNN 2", P.lilac],
                  ["after", P.sky, "node only"],
                ],
                440,
                {
                  x0: 150,
                  x1: 1450,
                  h: 200,
                  gap: 90,
                  q: (i) => (i === 1 || i === 2 ? S.q(1, 0.5, 0.5 + i * 0.2) : S.q("c", 0.5, 0.3 + i * 0.3)),
                },
              );
            S.fade(1 - S.q("b", 0.3), () =>
              S.pill("just enough layers", 800, 640, { size: 42, fill: P.ink, q: S.q("a", 0.5, 0.8) }),
            );
            [1, 2].forEach((i) => {
              for (let j = 0; j < 3; j++)
                S.at(
                  B[i].x - 62 + j * 62,
                  600,
                  () => {
                    S.rr(-26, -34, 52, 68, 12);
                    S.fill(P.yellow, P.ink, 5);
                  },
                  { k: S.back(S.q("b", 0.4, 0.8 + i * 0.3 + j * 0.15)) },
                );
            });
            S.lab("a small network inside each layer", 800, 690, { size: 38, q: S.q("b", 0.5, 2.4) });
          },
        },
        {
          name: "Lesson two: skip",
          bg: "lilac",
          t: "Or add *shortcuts*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "skip connection", "a shortcut that adds the old numbers to the new ones"]],
          say: [
            "What if you really need many layers? [w1]Then add shortcuts, called skip connections. [a]The layer does its usual work, [b]and then we add the old numbers back. [c]So early knowledge, from when the nodes still looked different, is never lost.",
          ],
          draw(S) {
            const { P } = S;
            S.read("s", {
              x: 750,
              y: 440,
              z: 140,
              ly: 650,
              cols: { 1: P.mo, 3: P.ml, 4: P.mb, 5: P.mb },
              st: [
                ["a", [3], "the usual layer", P.ml],
                ["b", [4, 5], "the shortcut", P.blue],
                ["c", null, "nothing early is lost", P.ink],
              ],
            });
          },
        },
        {
          name: "Many networks in one",
          bg: "pink",
          t: "Eight networks *in one*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Why does it work so well? Look at three layers with shortcuts. [a]At each layer, a signal can go through, or around. Two ways, times two ways, times two ways. [b]That makes eight different paths. Some are deep, and some are shallow.",
            "So you get a mix of eight networks, and training can lean on the ones that work best.",
          ],
          draw(S) {
            const { P } = S,
              n = S.on("b") ? 8 : S.on("a") ? Math.min(8, 1 + Math.floor(Math.max(0, S.e("a", 1.2)) / 0.95)) : 0,
              Y = 490,
              X = [360, 700, 1040],
              k = S.on("a") ? Math.floor(Math.max(0, S.e("a", 1.2)) / 0.95) % 8 : 0,
              path = (j) => {
                const p = [[150, Y]];
                X.forEach((x, i) => {
                  const up = (j >> (2 - i)) & 1;
                  if (up) p.push([x - 140, Y], [x - 140, Y - 170], [x + 140, Y - 170], [x + 140, Y]);
                  else p.push([x - 140, Y], [x + 140, Y]);
                });
                p.push([1240, Y]);
                return p;
              };
            S.poly(
              [
                [150, Y],
                [1240, Y],
              ],
              { w: 8, q: S.q(1, 0.8, 0.4) },
            );
            X.forEach((x, i) =>
              S.poly(
                [
                  [x - 140, Y],
                  [x - 140, Y - 170],
                  [x + 140, Y - 170],
                  [x + 140, Y],
                ],
                { w: 8, q: S.q(1, 0.7, 1 + i * 0.2) },
              ),
            );
            if (S.on("a", 1.2)) {
              const f = S.cl((Math.max(0, S.e("a", 1.2)) / 0.95 - Math.floor(Math.max(0, S.e("a", 1.2)) / 0.95)) * 1.5);
              const u = Math.max(0, S.e("a", 1.2)) / 0.95,
                v = u - Math.floor(u);
              S.fade(S.cl((1 - v) * 7), () => S.poly(path(k), { w: 16, col: P.orange, q: S.cl(v * 1.5) }));
            }
            X.forEach((x, i) =>
              S.block("layer " + (i + 1), x, Y, 190, 130, { col: P.lilac, q: S.q(1, 0.5, 0.6 + i * 0.2) }),
            );
            S.pill(n + (n === 1 ? " path" : " paths"), 700, 710, { size: 52, fill: P.ink, q: S.q("a", 0.5, 1.2) });
            S.lab("2 × 2 × 2 = 8", 1080, 710, { size: 48, q: S.q("b", 0.5, 0.8) });
          },
        },
        {
          name: "Look at every layer",
          bg: "yellow",
          t: "Or look at *every layer*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["c", "jumping knowledge", "the last step looks at the results of all layers"]],
          say: [
            "There is another kind of shortcut. [a]Let the last step look at the results of every layer, not only the deepest one. [b]Then each node can use what fits it best: the close view of layer one, or the wide view of layer three. [c]This is called jumping knowledge.",
          ],
          draw(S) {
            const { P } = S,
              X = [240, 510, 780],
              B = X.map((x, i) =>
                S.block("layer " + (i + 1), x, 340, 200, 110, {
                  q: S.q(1, 0.5, 0.4 + i * 0.25),
                  col: ["#FFD9C7", "#FFE9A8", "#CBE8FF"][i],
                  size: 38,
                }),
              ),
              V = X.map((x) => S.sBox(x, 530, 176, 56, 6)),
              m = S.sBox(1130, 530, 220, 120, 6);
            B.forEach((b, i) => i && S.arrow(B[i - 1], b, S.q(1, 0.5, 0.6 + i * 0.25)));
            X.forEach((x, i) => {
              S.arrow(B[i], V[i], S.q(1, 0.5, 1.4 + i * 0.2));
              S.vec([0.9 - i * 0.2, 0.3 + i * 0.1, 0.7 - i * 0.3, 0.2 + i * 0.2], x, 530, {
                dir: "h",
                w: 44,
                h: 56,
                col: [P.orange, P.yellow, P.blue][i],
                q: S.q(1, 0.5, 1.6 + i * 0.2),
              });
            });
            S.poly(
              [
                [240, 562],
                [240, 690],
                [1130, 690],
                [1130, 600],
              ],
              { q: S.q("a", 1.2, 0.3), col: P.mo, w: 8 },
            );
            S.poly(
              [
                [510, 562],
                [510, 690],
              ],
              { q: S.q("a", 0.5, 0.7), col: P.mo, w: 8 },
            );
            S.arrow(V[2], m, S.q("a", 0.5, 1), { col: P.mo });
            S.block("last step", 1130, 530, 220, 120, { q: S.q("a", 0.5, 0.2), col: P.lilac, size: 40 });
            S.lab("close view", 240, 760, { size: 34, col: P.soft, q: S.q("b", 0.5, 1) });
            S.lab("wide view", 780, 760, { size: 34, col: P.soft, q: S.q("b", 0.5, 2.5) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Each layer hears one step further",
            "Too many layers, and all the nodes sound the same: over smoothing",
            "Use few layers, make each one stronger, and add shortcuts if you go deep",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Each layer lets a node hear one step further. [b]With too many layers, all the nodes sound the same. That is over smoothing. [c]So use few layers, make each one stronger, and add shortcuts if you go deep.",
          ],
        },
      ],
    };
  })(),
);
