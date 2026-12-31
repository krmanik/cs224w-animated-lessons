LESSON(
  (() => {
    const arr = (S, a, b, col, q = 1, o = {}) =>
      S.link(
        { x: a[0], y: a[1], w: 2, h: 2, rad: 1 },
        { x: b[0], y: b[1], w: 2, h: 2, rad: 1 },
        { arrow: 1, w: 11, col, q, ...o },
      );
    return {
      id: "10.3",
      tex: {
        g: "\\t1{\\mathcal{L}}\\;=\\;\\max\\big(0,\\;\\t2{\\gamma}\\;+\\;\\t3{d_{\\mathrm{true}}}\\;-\\;\\t4{d_{\\mathrm{wrong}}}\\big)",
        o: "\\t1{f_r(h,t)}\\;=\\;\\t2{-}\\,\\lVert\\,\\t3{h}\\,\\t4{\\circ\\,r}\\;-\\;\\t5{t}\\,\\rVert",

        t: "\\t1{\\mathrm{score}}\\;\\t2{=}\\;\\t3{-}\\,\\t4{\\lVert}\\,\\t5{h}\\t2{+}\\t6{r}\\t2{-}\\t7{t}\\,\\t4{\\rVert}",
        m: "\\t1{\\mathrm{score}}\\;\\t2{=}\\;\\t3{\\sum_i}\\;\\t4{h_i}\\cdot\\t5{r_i}\\cdot\\t6{t_i}",
      },
      symbols: [
        { tex: "h", col: "#2456F5", say: "h", mean: "the embedding of the head" },
        { tex: "r", col: "#E0480E", say: "r", mean: "the embedding of the relation" },
        { tex: "t", col: "#7A45E6", say: "t", mean: "the embedding of the tail" },
        {
          tex: "\\lVert\\cdot\\rVert",
          col: "#D42A68",
          say: "length",
          mean: "the length of an arrow: how far apart two points are",
        },
        { tex: "\\gamma", col: "#7A45E6", say: "gamma", mean: "the margin: how much better the true fact has to be" },
        { tex: "d", col: "#2A2140", say: "d", mean: "the distance between where we land and the tail" },
        {
          tex: "\\circ",
          col: "#7A45E6",
          say: "turned by",
          mean: "in RotatE: multiply place by place, which turns the point",
        },
      ],
      scenes: [
        {
          name: "Facts as arrows",
          bg: "blue",
          open: {
            n: "10.3",
            t: "Four ways to|*fill the holes*",
            sub: "TransE, TransR, DistMult and ComplEx",
            size: 112,
          },
          dot: [985, 720, 0.8],
          chips: [["w1", "score function", "a rule that gives each fact a number: high means likely"]],
          say: [
            "[w1]How can a computer guess a missing fact? [a]Turn every thing into a point, and every relation into a move. Then a fact is a short journey: start at the head, follow the relation, and arrive at the tail.",
          ],
          draw(S) {
            const { P } = S,
              a = [1130, 560],
              b = [1430, 260];
            arr(S, S.lerp ? [a[0] + 44, a[1] - 41] : a, [b[0] - 52, b[1] + 49], P.yellow, S.q("a", 0.9, 2.6), {
              w: 14,
            });
            S.circ(...a, 56 * S.back(S.q("a", 0.5, 0.4)), P.sky, P.ink, 6);
            S.txt("h", ...a, { size: 54 * S.q("a", 0.5, 0.4) + 0.1, f: S.F.h });
            S.circ(...b, 56 * S.back(S.q("a", 0.5, 1)), P.lilac, P.ink, 6);
            S.txt("t", ...b, { size: 54 * S.q("a", 0.5, 1) + 0.1, f: S.F.h });
            S.pill("r", 1272, 418, { size: 52, q: S.q("a", 0.4, 3) });
          },
        },
        {
          name: "TransE: add an arrow",
          bg: "yellow",
          t: "TransE: *add an arrow*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "TransE", "head plus relation should land on the tail"]],
          say: [
            "[w1]The first way is TransE. [a]Put the head at one, two. [b]The relation is an arrow: two to the right, and one up. [c]We land at three, three. If the tail sits exactly there, the fact is probably true.",
            "[d]Now try another tail, at one, four. It is two point two four away from where we landed. That is a bad fit, so this fact is probably false.",
          ],
          draw(S) {
            const { P } = S,
              pt = (x, y) => [210 + x * 150, 745 - y * 105];
            for (let i = 0; i <= 5; i++) {
              S.poly([pt(i, 0), pt(i, 4.6)], { w: 3, col: "#E9E1F3" });
            }
            for (let j = 0; j <= 4; j++) S.poly([pt(0, j), pt(5, j)], { w: 3, col: "#E9E1F3" });
            S.poly([pt(0, 0), pt(5.1, 0)], { w: 6 });
            S.poly([pt(0, 0), pt(0, 4.7)], { w: 6 });
            const h = pt(1, 2),
              e = pt(3, 3),
              w = pt(1, 4);
            arr(S, [h[0] + 38, h[1] - 12], [e[0] - 38, e[1] + 13], P.orange, S.q("b", 0.8, 0.6));
            S.poly(
              [
                [e[0] - 32, e[1] - 12],
                [w[0] + 34, w[1] + 13],
              ],
              { w: 7, col: P.mp, dash: [4, 18], q: S.q("d", 0.7, 2) },
            );
            const c = (p, t, f, q) => {
              S.circ(...p, 36 * S.back(q), f, P.ink, 6);
              S.txt(t, p[0], p[1] + 2, { size: 38 * q + 0.1, f: S.F.h });
            };
            c(h, "h", P.sky, S.q("a", 0.5, 0.3));
            c(e, "t", P.lilac, S.q("c", 0.5, 0.4));
            c(w, "?", P.pink, S.q("d", 0.5, 0.5));
            S.list(
              [
                ["a", "head (1, 2)", P.blue, 1],
                ["b", "relation (2, 1)", P.orange, 1.6],
                ["c", "lands at (3, 3)", P.ml, 0.6],
                ["d", "2.24 away", P.mp, 4.5],
              ],
              1210,
              300,
              { dy: 98, size: 40 },
            );
          },
        },
        {
          name: "TransE in symbols",
          bg: "blue",
          t: "TransE, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          say: [
            "In symbols. [a]Head plus relation, minus tail, is the gap that is left. [b]The double bars measure its length. [c]The minus sign turns a small gap into a high score. The best score is zero.",
          ],
          draw(S) {
            const { P } = S;
            S.read("t", {
              x: 750,
              y: 440,
              z: 160,
              ly: 650,
              cols: { 1: P.mo, 4: P.mp, 5: P.mb, 6: P.mo, 7: P.ml },
              st: [
                ["a", [5, 6, 7], "the gap that is left", P.ink],
                ["b", [4], "how long is it?", P.mp],
                ["c", [3], "small gap, high score", P.orange],
              ],
            });
          },
        },
        {
          name: "How it learns",
          bg: "lilac",
          t: "How the points are *learned*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["a", "corrupted fact", "a true fact with one end swapped, so that it is wrong"],
            ["b", "margin γ", "how much better the true fact has to be"],
            ["c", "contrastive loss", "a loss that compares a true example with a wrong one"],
          ],
          say: [
            "Where do the points and arrows come from? They are learned. [a]Take a true fact, and break it: swap the tail for a random one. That is a corrupted fact.",
            "[b]The true fact should fit better, and by a safe distance, called the margin. [c]In symbols: the margin, plus the distance of the true fact, minus the distance of the wrong one. If that is below zero, the loss is zero, and nothing has to change.",
            "[d]Say the margin is one, and the true fact is off by zero point five. If the wrong one is off by two, all is well. [e]But if it is off by only zero point eight, the loss is zero point seven. So push the wrong one away, and pull the true one closer.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.6);
            S.show(1, ["b", -0.1], () => {
              [
                ["aspirin", "treats", "headache", 380, P.blue, 1, 0.8],
                ["aspirin", "treats", "baldness", 600, P.mp, "a", 1],
              ].forEach(([h, r, t, y, c, q, d]) => {
                const a = S.block(h, 340, y, 270, 110, { q: S.q(q, 0.5, d), size: 44 }),
                  b = S.block(t, 1000, y, 290, 110, {
                    q: S.q(q, 0.5, d + 0.3),
                    size: 44,
                    col: q === "a" ? "#FFE0EA" : "#DCEBFF",
                  });
                S.arrow(a, b, S.q(q, 0.5, d + 0.2), { col: c });
                S.pill(r, 660, y - 44, { size: 34, fill: c, q: S.q(q, 0.5, d + 0.4) });
                S.pill(q === "a" ? "wrong" : "true", 1290, y, { size: 38, fill: c, q: S.q(q, 0.5, d + 0.6) });
              });
            });
            if (S.on("b"))
              S.read("g", {
                cue: "b",
                x: 770,
                y: S.lerp(440, 330, u),
                z: S.lerp(116, 96, u),
                b: 1470,
                cols: { 1: P.mo, 2: P.ml, 3: P.mb, 4: P.mp },
                ly: 640,
                st: [
                  [["b", 2], [2], "the margin", P.ml],
                  ["c", null],
                  ["d", null],
                ],
              });
            S.lab("1 + 0.5 − 2 = −0.5, so the loss is 0", 740, 520, { size: 52, col: P.mb, q: S.q("d", 0.5, 4) });
            S.lab("1 + 0.5 − 0.8 = 0.7", 740, 650, { size: 52, col: P.mp, q: S.q("e", 0.5, 2) });
          },
        },
        {
          name: "What it cannot do",
          bg: "pink",
          t: "What TransE *cannot do*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "inverse relation", "the same relation, read backward, like parent and child"],
            ["w2", "composition", "two relations in a row make a third one"],
            ["a", "symmetric relation", "works both ways, like roommate"],
            ["b", "one-to-many", "one head with several correct tails"],
          ],
          say: [
            "TransE is simple, and good at many things. [w1]You can go backward, by turning the arrow around. [w2]You can chain relations: mother, then husband, gives father. Just add the arrows.",
            "But it has two weak spots. [a]One: relations that work both ways, like roommate. Ana plus the arrow must be Ben, and Ben plus the same arrow must be Ana. That only works if the arrow has length zero, and then Ana and Ben sit on the same point.",
            "[b]Two: one head with many tails. A teacher has many students. One arrow lands on one point, so all the students would have to be the same.",
          ],
          draw(S) {
            const { P } = S;
            S.show(1, "a", () => {
              const p = [
                [250, 640],
                [610, 640],
                [840, 340],
              ];
              arr(S, [p[0][0] + 75, 640], [p[1][0] - 75, 640], P.blue, S.q(1, 0.6, 7));
              arr(S, [p[1][0] + 45, p[1][1] - 62], [p[2][0] - 46, p[2][1] + 62], P.ml, S.q(1, 0.6, 8));
              arr(S, [p[0][0] + 62, p[0][1] - 42], [p[2][0] - 70, p[2][1] + 32], P.orange, S.q(1, 0.6, 9.5));
              p.forEach((q, i) => S.face(["eli", "dia", "ben"][i], ...q, 68 * S.back(S.q(1, 0.5, 5 + i * 0.3))));
              S.pill("mother", 430, 700, { size: 34, fill: P.blue, q: S.q(1, 0.4, 7.4) });
              S.pill("husband", 840, 520, { size: 34, fill: P.ml, q: S.q(1, 0.4, 8.4) });
              S.pill("father", 480, 440, { size: 34, q: S.q(1, 0.4, 10) });
            });
            S.show("a", "b", () => {
              const s = S.io(S.e("a", 8) / 2),
                d = S.lerp(190, 34, s);
              const a = [720 - d, 480],
                b = [720 + d, 480];
              if (d > 95) {
                arr(S, [a[0] + 74, 455], [b[0] - 74, 455], P.orange, S.q("a", 0.6, 1.5));
                arr(S, [b[0] - 74, 510], [a[0] + 74, 510], P.orange, S.q("a", 0.6, 4));
              }
              S.face("ana", ...a, 70);
              S.face("ben", ...b, 70);
              S.pill("roommate", 720, 340, { size: 42, q: S.q("a", 0.5, 1) });
              S.pill("the same point?", 720, 640, { size: 42, fill: P.mp, q: S.q("a", 0.5, 10) });
            });
            if (S.on("b")) {
              const T = ["ben", "cal", "eli"],
                s = S.io(S.e("b", 5.5) / 1.4);
              S.face("zoe", 300, 480, 84 * S.back(S.q("b", 0.5, 0.35)));
              T.forEach((f, i) => {
                const p = [S.lerp(900, 900 + (i - 1) * 24, s), S.lerp(300 + i * 180, 480 + (i - 1) * 14, s)];
                arr(
                  S,
                  [390, 480 + (p[1] - 480) * 0.14],
                  [p[0] - 78, 480 + (p[1] - 480) * 0.86],
                  P.orange,
                  S.q("b", 0.5, 1.6 + i * 0.5),
                );
                S.face(f, ...p, 68 * S.back(S.q("b", 0.5, 0.6 + i * 0.12)));
              });
              S.pill("teaches", 590, 360, { size: 40, q: S.q("b", 0.4, 1.6) });
            }
          },
        },
        {
          name: "TransR: change the view first",
          bg: "lilac",
          t: "TransR: *change the view first*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "TransR", "move the points into the view of the relation, then add the arrow"]],
          say: [
            "[w1]The second way, TransR, fixes both. [a]Every relation gets its own view of the world. It is a matrix, that moves all the points into a new space. [b]In that view, the students may fall on the same spot, while they stay different people in the real space.",
            "[c]The price: a big matrix for each relation. And chains get harder, because each relation lives in a space of its own.",
          ],
          draw(S) {
            const { P } = S,
              m = S.q("b", 1, 0.5);
            S.rr(140, 250, 470, 460, 30);
            S.fill("#EEF6FF", P.ink, 5);
            S.lab("things", 375, 665, { size: 36, col: P.mg });
            S.at(
              1060,
              480,
              () => {
                S.rr(-235, -230, 470, 460, 30);
                S.fill("#FFF3E0", P.ink, 5);
                S.lab('"teaches" view', 0, 185, { size: 36, col: P.mg });
              },
              { k: S.back(S.q("a", 0.6, 0.4)) },
            );
            S.link(
              { x: 375, y: 480, w: 470, h: 460, rad: 30 },
              { x: 1060, y: 480, w: 470, h: 460, rad: 30 },
              { arrow: 1, w: 11, q: S.q("a", 0.5, 1.2) },
            );
            S.pill("M", 718, 420, { size: 42, fill: P.ink, q: S.q("a", 0.4, 1.6) });
            S.face("zoe", 215, 440, 52);
            [
              ["ben", 500, 320],
              ["cal", 420, 460],
              ["eli", 520, 580],
            ].forEach(([f, x, y], i) => S.face(f, x, y, 46));
            if (S.on("a", 2)) {
              const h = [920, 520],
                t = [1190, 400];
              arr(S, [h[0] + 50, h[1] - 22], [t[0] - 60, t[1] + 27], P.orange, S.q("b", 0.6, 2.4));
              S.face("zoe", ...h, 48 * S.back(S.q("a", 0.5, 2)));
              [
                ["ben", -60, -70],
                ["cal", -40, 80],
                ["eli", 40, 130],
              ].forEach(([f, x, y], i) =>
                S.face(
                  f,
                  t[0] + S.lerp(x, (i - 1) * 13, m),
                  t[1] + S.lerp(y, (i - 1) * 7, m),
                  42 * S.back(S.q("a", 0.5, 2.2 + i * 0.2)),
                ),
              );
            }
          },
        },
        {
          name: "DistMult: multiply",
          bg: "blue",
          t: "DistMult: *multiply*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "DistMult", "multiply head, relation and tail place by place, and add up"]],
          say: [
            "[w1]The third way, DistMult, does not move. It multiplies. [a]Take the head, the relation, and the tail, [b]multiply them place by place, and add. A big number means a likely fact.",
            "[c]For example: one times two times three is six, two times one times one is two. Together, eight.",
            "[d]But swap the head and the tail, and you get the same number. So DistMult is perfect for roommate, but it cannot understand mother. If you are my mother, I am not yours.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("m", {
              x: 750,
              y: S.lerp(440, 345, u),
              z: S.lerp(165, 96, u),
              ly: S.lerp(660, 480, u),
              cols: { 1: P.mo, 3: P.mp, 4: P.mb, 5: P.mo, 6: P.ml },
              st: [
                ["a", [4, 5, 6], "head, relation, tail", P.ink],
                ["b", [3], "add it all up", P.mp],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              const sw = S.io(S.e("d", 1.2) / 0.8);
              [
                [["1", "2"], P.sky, 300],
                [["2", "1"], P.orange, 520],
                [["3", "1"], P.lilac, 740],
              ].forEach(([v, c, x], i) => {
                const X = i === 1 ? x : S.lerp(x, i ? 300 : 740, sw);
                S.vec([0.7, 0.7], X, 620 - (i === 1 ? 0 : Math.sin(sw * S.PI) * (i ? -1 : 1) * 70), {
                  w: 84,
                  h: 84,
                  num: v,
                  size: 42,
                  col: c,
                  q: S.q("c", 0.4, 0.4 + i * 0.2),
                });
              });
              [410, 630].forEach((x, i) => S.lab("×", x, 620, { size: 56, q: S.q("c", 0.4, 0.8 + i * 0.2) }));
              S.lab("= 6 + 2 =", 900, 620, { size: 48, q: S.q("c", 0.4, 3) });
              S.pill("8", 1060, 620, { size: 60, q: S.q("c", 0.5, 7.4) });
              S.pill("still 8", 1090, 730, { size: 40, fill: P.mp, q: S.q("d", 0.5, 2.4) });
            }
          },
        },
        {
          name: "ComplEx: a small twist",
          bg: "yellow",
          t: "ComplEx: *a small twist*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "ComplEx", "DistMult with complex numbers"],
            ["w2", "complex conjugate", "a complex number with the sign of its imaginary part changed"],
          ],
          say: [
            "[w1]The fourth way, ComplEx, is DistMult with complex numbers. [a]A complex number has two parts, a real one, and an imaginary one. You can see it as a point in a plane.",
            "[b]Before we multiply, we flip the tail: [w2]we change the sign of its imaginary part. Because only the tail is flipped, swapping head and tail now gives a different score. Take a head of one, and let the relation and the tail both be i. Forward, the score is plus one. Backward, it is minus one. [c]So it can say: she is my mother, and I am not hers. It is still not made for chains.",
          ],
          draw(S) {
            const { P } = S,
              o = [430, 500],
              f = S.io(S.e("b", 1.6) / 1);
            S.poly(
              [
                [190, 500],
                [690, 500],
              ],
              { w: 6 },
            );
            S.poly(
              [
                [430, 270],
                [430, 740],
              ],
              { w: 6 },
            );
            S.lab("real", 640, 545, { size: 34, col: P.mg });
            S.lab("imaginary", 545, 285, { size: 34, col: P.mg });
            const y = S.lerp(-130, 130, f);
            S.poly([o, [430, 500 + y]], { w: 12, col: P.ml, q: S.q("a", 0.6, 2.4) });
            S.circ(430, 500 - 130, 22 * S.back(S.q("b", 0.4, 1.4)), "#E6DCFA", P.mg, 5);
            S.circ(430, 500 + y, 30 * S.back(S.q("a", 0.5, 3)), P.lilac, P.ink, 6);
            S.flip(
              [
                ["a", "tail = i"],
                [["b", 2.4], "tail = −i"],
              ],
              (T) => S.pill(T, 590, 500 + y, { size: 36, fill: P.ml, q: S.q("a", 0.4, 3.2) }),
            );
            S.pill("head to tail: +1", 1100, 420, { size: 46, fill: P.blue, q: S.q("b", 0.5, 14.5) });
            S.pill("h = 1,  r = i,  t = i", 1100, 300, { size: 42, fill: P.ink, q: S.q("b", 0.5, 10) });
            S.pill("tail to head: −1", 1100, 530, { size: 46, fill: P.mp, q: S.q("b", 0.5, 16.5) });
          },
        },
        {
          name: "RotatE: turn",
          bg: "blue",
          t: "RotatE: *turn* the head",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["r", "RotatE", "the relation turns the head around a circle, onto the tail"]],
          say: [
            "The [r]fifth way is called RotatE. It uses complex numbers, too. [a]Here, the relation is a turn. Take the head, turn it by some angle, and you should land on the tail. [b]The score is minus the distance that is left.",
            "[c]Turn by half a circle, twice, and you are back where you started. So it can do roommate. [d]And two turns, one after the other, are again one turn. So it can do chains, too.",
            "[e]But one head and one turn still lead to one place only. So one to many stays a problem, just as in TransE.",
          ],
          draw(S) {
            const { P } = S,
              o = [430, 520],
              R = 215,
              at = (a) => [o[0] + Math.cos(a) * R, o[1] - Math.sin(a) * R],
              D = S.PI / 180,
              g = S.key(
                [
                  [1, 20],
                  [["a", 2.6], 110],
                  [["c", 0.1], 20],
                  [["c", 1], 200],
                  [["c", 2.4], 380],
                  [["d", 0.4], 380],
                  [["d", 1.2], 430],
                  [["d", 2.4], 500],
                ],
                1,
              );
            S.circ(o[0], o[1], R * S.back(S.q(1, 0.6, 0.4)), null, "#D9D2E4", 6);
            S.circ(o[0], o[1], 9, P.ink);
            const arc = (a, b, c) =>
              S.poly(
                Array.from({ length: 41 }, (_, i) => {
                  const t = S.lerp(a, b, i / 40) * D;
                  return [o[0] + Math.cos(t) * (R - 45), o[1] - Math.sin(t) * (R - 45)];
                }),
                { col: c, w: 9 },
              );
            const A = S.on("d") ? 1 - S.q("d", 0.3) : 1;
            if (S.on("a") && !S.on("d", 0.3) && g > 21) S.fade(A, () => arc(20, g, P.ml));
            if (S.on("d", 0.3) && g > 381) arc(380, g, P.ml);
            S.show("a", "c", () => {
              const t = at(110 * D);
              S.circ(...t, 60 * S.back(S.q("a", 0.5, 1.2)), P.yellow, P.ink, 6);
              S.pill("t", t[0] - 95, t[1], { size: 40, fill: P.yellow, q: S.q("a", 0.5, 1.3) });
            });
            const h = at(20 * D),
              m = at(g * D);
            S.fade(0.35, () => S.circ(...h, 38, P.orange, P.ink, 5));
            S.circ(...m, 38 * S.back(S.q(1, 0.5, 0.7)), P.orange, P.ink, 6);
            S.txt("h", m[0], m[1] - 1, { size: 42, f: S.F.h, col: P.white, a: S.q(1, 0.4, 0.8) });
            if (S.on("b"))
              S.eq("o", 1085, 330, 60, {
                cols: { 1: P.mo, 3: P.mo, 4: P.ml, 5: P.my },
                q: (k) => S.q("b", 0.5, 0.1 + k * 0.1),
              });
            S.list(
              [
                ["c", "both ways: yes", P.blue, 3.4],
                ["d", "chains: yes", P.blue, 3.4],
                ["e", "one to many: no", P.mp, 2.6],
              ],
              1060,
              460,
              { dy: 100, size: 42 },
            );
          },
        },
        {
          name: "Which one to choose?",
          bg: "pink",
          t: "Which one *to choose?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.55],
          chips: [["b", "antisymmetric relation", "works one way only, like mother"]],
          say: [
            "Here they are, side by side. [a]Both ways, like roommate: TransE cannot. [b]One way only, like mother: DistMult cannot. [c]Going backward: DistMult cannot. [d]Chains: TransE and RotatE do it naturally. [e]One to many: TransE and RotatE cannot.",
            "No model wins everywhere. Try TransE first, as a quick test. If your graph has many two way relations, move on to a stronger one, such as ComplEx.",
          ],
          draw(S) {
            const { P } = S;
            const R = [
              ["both ways", "a", [0, 1, 1, 1, 1]],
              ["one way", "b", [1, 1, 0, 1, 1]],
              ["backward", "c", [1, 1, 0, 1, 1]],
              ["chains", "d", [1, 2, 0, 0, 1]],
              ["one to many", "e", [0, 1, 1, 1, 0]],
            ];
            ["TransE", "TransR", "DistMult", "ComplEx", "RotatE"].forEach((t, j) =>
              S.lab(t, 505 + j * 184, 265, { size: 38, q: S.q(1, 0.4, 0.6 + j * 0.15) }),
            );
            R.forEach(([n, c, v], i) => {
              const y = 355 + i * 92;
              S.lab(n, 255, y, { size: 40, q: S.q(c, 0.4, 0.1) });
              v.forEach((k, j) => {
                const q = S.q(c, 0.4, 0.4 + j * 0.15);
                S.at(
                  505 + j * 184,
                  y,
                  () => {
                    S.rr(-76, -36, 152, 72, 18);
                    S.fill(k === 2 ? "#FFF0C2" : k ? "#DCEBFF" : "#FFE0EA", P.ink, 5);
                    if (k === 2) S.txt("hard", 0, 0, { size: 34, f: S.F.h });
                    else if (k) S.ico("check", 0, 0, 24);
                    else S.ico("cross", 0, 0, 22);
                  },
                  { k: S.back(q), a: S.cl(q * 3) },
                );
              });
            });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "TransE: head plus relation lands on the tail",
            "TransR changes the view first. DistMult multiplies. ComplEx flips. RotatE turns",
            "Each one can express some relations and not others, so look at your graph first",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]In TransE, head plus relation lands on the tail. [b]TransR changes the view first, DistMult multiplies, ComplEx flips the tail, and RotatE turns the head. [c]Each one can express some relations and not others, so look at your graph first.",
          ],
        },
      ],
    };
  })(),
);
