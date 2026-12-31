LESSON(
  (() => {
    const box = (S, x, y, w, h, col, q = 1, o = {}) => {
      if (q <= 0) return;
      S.at(
        x,
        y,
        () => {
          S.rr(-w / 2, -h / 2, w, h, 20);
          S.fade(o.a ?? 0.5, () => S.fill(col));
          S.rr(-w / 2, -h / 2, w, h, 20);
          S.fill(null, o.line || S.P.ink, o.lw || 7);
        },
        { k: S.back(q), a: S.cl(q * 3) },
      );
    };
    return {
      id: "11.3",
      tex: {
        c: "\\t1{c}\\;=\\;\\mathop{\\t2{\\sum}}\\limits_{\\t2{i}}\\t3{w_i}\\,\\t4{c_i}",
        o: "\\t1{o}\\;=\\;\\t5{\\min(o_1,\\,\\dots,\\,o_n)}\\;\\t6{\\sigma(\\cdots)}",

        d: "\\t1{d}\\;\\t2{=}\\;\\t3{d_{\\mathrm{out}}}\\;\\t2{+}\\;\\t4{\\alpha}\\cdot\\t5{d_{\\mathrm{in}}}",
        l: "\\t1{\\mathrm{loss}}\\t2{=}\\t3{-\\log\\sigma(\\mathrm{score}_{\\mathrm{right}})}\\;\\t4{-\\log(1-\\sigma(\\mathrm{score}_{\\mathrm{wrong}}))}",
      },
      symbols: [
        {
          tex: "d_{\\mathrm{out}}",
          col: "#D42A68",
          say: "d out",
          mean: "the way from the point to the edge of the box. Zero if it is inside",
        },
        { tex: "d_{\\mathrm{in}}", col: "#2456F5", say: "d in", mean: "the way from there to the middle of the box" },
        {
          tex: "\\alpha",
          col: "#AD6500",
          say: "alpha",
          mean: "a number between 0 and 1, so that the inside counts less",
        },
        {
          tex: "\\sigma",
          col: "#7A45E6",
          say: "sigma",
          mean: "here: the sigmoid, which turns any score into a number between 0 and 1",
        },
        { tex: "c", col: "#E0480E", say: "c", mean: "the center of a box" },
        { tex: "o", col: "#2456F5", say: "o", mean: "the offset of a box: how far it reaches to each side" },
        { tex: "w_i", col: "#7A45E6", say: "w sub i", mean: "how much box i counts. All of them add up to one" },
      ],
      scenes: [
        {
          name: "Points are too small",
          bg: "blue",
          open: { n: "11.3", t: "Reasoning|*with boxes*", sub: "The method is called Query2box", size: 128 },
          dot: [985, 720, 0.8],
          chips: [["w1", "Query2box", "a method that turns a question into a box"]],
          say: [
            "A single point cannot hold a group of answers. [a]But a box can. Everything inside the box is an answer. [b]And when two boxes overlap, the overlap is a box again. [w1]This idea is called {Query2box|Query to box}.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.6, 0.4);
            box(S, 1220, 380, 290, 280, P.yellow, S.q("a", 0.6, 0.3), { line: P.ink, a: 1 });
            box(S, 1360, 510, 290, 280, P.pink, S.q("b", 0.6, 0.3), { line: P.ink, a: 1 });
            box(S, 1290, 445, 150, 150, P.orange, S.q("b", 0.5, 2), { line: P.ink, a: 1 });
            [
              [1130, 310],
              [1180, 430],
              [1265, 420],
              [1320, 470],
              [1440, 590],
              [1430, 440],
            ].forEach((p, i) =>
              S.circ(...p, 18 * S.back(S.q(i < 4 ? "a" : "b", 0.4, 0.8 + i * 0.1)), P.white, P.ink, 5),
            );
          },
        },
        {
          name: "What is a box?",
          bg: "yellow",
          t: "A box has *two parts*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "center", "where the middle of the box is"],
            ["b", "offset", "how far the box reaches to each side"],
          ],
          say: [
            "A box needs only two things. [a]A center, which says where it is, [b]and an offset, which says how far it reaches to each side.",
            "[c]For example: center four, three, and offset two, one. Then the box goes from two to six, and from two to four. [d]Every single thing, such as a drug, is a box too: a box of size zero.",
          ],
          draw(S) {
            const { P } = S,
              pt = (x, y) => [180 + x * 105, 750 - y * 98];
            for (let i = 0; i <= 8; i++) {
              S.poly([pt(i, 0), pt(i, 5)], { w: 3, col: "#E9E1F3" });
              S.lab(String(i), pt(i, 0)[0], 778, { size: 26, col: P.mg, q: S.q("c", 0.4) });
            }
            for (let j = 0; j <= 5; j++) S.poly([pt(0, j), pt(8, j)], { w: 3, col: "#E9E1F3" });
            const c = pt(4, 3);
            box(S, c[0], c[1], 420, 196, P.yellow, S.q("b", 0.7, 0.4));
            S.circ(...c, 16 * S.back(S.q("a", 0.5, 0.3)), P.ink);
            const l = (a, b, q) =>
              S.link(
                { x: a[0], y: a[1], w: 2, h: 2, rad: 1 },
                { x: b[0], y: b[1], w: 2, h: 2, rad: 1 },
                { arrow: 1, w: 8, col: P.orange, q },
              );
            l(c, [c[0] + 204, c[1]], S.q("b", 0.5, 1.4));
            l(c, [c[0], c[1] - 94], S.q("b", 0.5, 2));
            S.circ(...pt(1, 1), 18 * S.back(S.q("d", 0.5, 1)), P.sky, P.ink, 5);
            S.list(
              [
                ["a", "center (4, 3)", P.ink, 0.6],
                ["b", "offset (2, 1)", P.orange, 1.4],
                ["d", "one thing: size 0", P.blue, 1.4],
              ],
              1240,
              310,
              { dy: 105, size: 40 },
            );
          },
        },
        {
          name: "Step 1: move the box",
          bg: "pink",
          t: "A relation *moves* the box",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["b", "projection operator", "one step of the question: the relation moves the box and makes it bigger"],
          ],
          say: [
            "Now the question becomes a journey of boxes. [a]Start with the drug. It is a point, a box of size zero. [b]Each relation has a center and an offset too. We add both. So the box moves, and grows. Inside are now all the side effects.",
            "[c]Add the next relation, and it moves and grows again. The center plus the center, the offset plus the offset. Now the proteins are inside.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 1, 1.8),
              c = S.q("c", 1, 0.8),
              x = S.lerp(S.lerp(220, 560, b), 1010, c),
              y = S.lerp(S.lerp(600, 400, b), 510, c),
              w = S.lerp(S.lerp(36, 250, b), 400, c),
              h = S.lerp(S.lerp(36, 190, b), 320, c);
            const A = (p, q, col, k) =>
              S.link(
                { x: p[0], y: p[1], w: 2, h: 2, rad: 1 },
                { x: q[0], y: q[1], w: 2, h: 2, rad: 1 },
                { arrow: 1, w: 9, col, dash: [3, 18], q: k },
              );
            if (c > 0) box(S, 560, 400, 250, 190, P.sky, 1, { a: 0.3, line: P.mg });
            A([240, 588], [455, 462], P.mp, S.q("b", 0.6, 0.8));
            A([690, 425], [800, 460], P.blue, S.q("c", 0.6, 0.3));
            S.at(
              x,
              y,
              () => {
                S.rr(-w / 2, -h / 2, w, h, 20);
                S.fade(0.55, () => S.fill(S.mix(S.mix(P.yellow, P.sky, b), P.lilac, c)));
                S.rr(-w / 2, -h / 2, w, h, 20);
                S.fill(null, P.ink, 7);
              },
              { k: S.back(S.q("a", 0.5, 0.3)) },
            );
            [
              [500, 370],
              [600, 350],
              [590, 450],
            ].forEach((p, i) => {
              S.circ(...p, 26 * S.back(S.q("b", 0.4, 2.6 + i * 0.12)), P.orange, P.ink, 5);
              S.ico("drop", ...p, 13, { q: S.q("b", 0.4, 2.7 + i * 0.12) });
            });
            [
              [900, 440],
              [1010, 590],
              [1120, 450],
              [1090, 590],
            ].forEach((p, i) => {
              S.circ(...p, 28 * S.back(S.q("c", 0.4, 1.8 + i * 0.12)), P.lilac, P.ink, 5);
              S.ico("protein", ...p, 14, { q: S.q("c", 0.4, 1.9 + i * 0.12) });
            });
            S.circ(220, 600, 32 * S.back(S.q("a", 0.5, 0.2)), P.yellow, P.ink, 6);
            S.ico("pill", 220, 600, 18, { q: S.q("a", 0.5, 0.3) });
            S.pill("causes", 330, 440, { size: 36, fill: P.mp, q: S.q("b", 0.4, 1) });
            S.pill("linked to", 800, 285, { size: 36, fill: P.blue, q: S.q("c", 0.4, 0.5) });
          },
        },
        {
          name: "Step 2: overlap",
          bg: "blue",
          t: "The word *and:* overlap",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["a", "intersection operator", "the word and: several boxes become their overlap"]],
          say: [
            "And how do we do the word and? With the overlap. [a]We have two boxes, one from each journey. [b]The new center is an average of the old ones. A small network decides how much each one counts.",
            "[c]And the new box has to be smaller than both. So we take the smaller offset on each side, and shrink it a little more. Offsets two, three, and three, one give at most two, one.",
          ],
          draw(S) {
            const { P } = S;
            box(S, 430, 430, 440, 340, P.yellow, S.q("a", 0.6, 0.3), { a: 0.4 });
            box(S, 660, 560, 440, 300, P.pink, S.q("a", 0.6, 1), { a: 0.4 });
            S.circ(430, 430, 15 * S.back(S.q("a", 0.4, 0.6)), P.ink);
            S.circ(660, 560, 15 * S.back(S.q("a", 0.4, 1.3)), P.ink);
            const m = [552, 502];
            S.poly(
              [
                [430, 430],
                [660, 560],
              ],
              { w: 6, dash: [3, 16], q: S.q("b", 0.6, 0.4) },
            );
            box(S, ...m, 170, 160, P.orange, S.q("c", 0.7, 1.6), { a: 0.95 });
            S.circ(...m, 18 * S.back(S.q("b", 0.5, 1.2)), P.blue, P.ink, 5);
            S.list(
              [
                ["b", "center: an average", P.blue, 1.6],
                ["c", "size: smaller than both", P.orange, 1.6],
                ["c", "min of (2, 3) and (3, 1)", P.ink, 6.4],
                ["c", "is (2, 1)", P.ink, 8.6],
              ],
              1180,
              300,
              { dy: 95, size: 34 },
            );
          },
        },
        {
          name: "The overlap in symbols",
          bg: "lilac",
          t: "The overlap *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["b", "attention weights", "shares that add up to one, made by a softmax"]],
          say: [
            "In symbols, there are two short lines. [a]The new center is a sum over all the boxes: [b]each old center, times its weight. A small network gives every box a score, and softmax turns the scores into weights that add up to one. So the center always stays between the old ones.",
            "[c]For the new offset, take the smallest of the old offsets, on each side. [d]Then multiply by a number between zero and one, that comes out of a sigmoid. So the new box can only get smaller, never bigger.",
          ],
          draw(S) {
            const { P } = S,
              C = { 1: P.ink, 2: P.ink, 3: P.ml, 4: P.mo, 5: P.mb, 6: P.mp };
            S.eq("c", 520, 350, 100, {
              cols: { ...C, 1: P.mo },
              q: (k) => S.q(1, 0.5, 0.4 + k * 0.12),
              focus: [
                ["a", null],
                ["b", [3, 4]],
                ["c", null],
              ],
            });
            S.pill("weights add up to 1", 1160, 350, { size: 38, fill: P.ml, q: S.q("b", 0.5, 4) });
            if (S.on("c"))
              S.eq("o", 690, 615, 82, {
                cols: { ...C, 1: P.mb },
                q: (k) => (k === 6 ? S.q("d", 0.5, 0.3) : S.q("c", 0.5, 0.2 + k * 0.1)),
              });
            S.show("c", ["d", -0.1], () =>
              S.pill("the smallest one", 640, 745, { size: 38, fill: P.blue, q: S.q("c", 0.5, 1) }),
            );
            S.pill("shrinks a little more", 900, 745, { size: 38, fill: P.mp, q: S.q("d", 0.5, 0.8) });
          },
        },
        {
          name: "How far from the box?",
          bg: "yellow",
          t: "How far *from the box?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "outside distance", "the way from a thing to the edge of the box"],
            ["b", "inside distance", "the way from the edge to the middle. It counts less"],
          ],
          say: [
            "At the end, we need a score for every thing. [a]The distance has two parts. [w1]The outside part is the way to the edge of the box. [b]The inside part is the way from there to the middle. It counts less, because inside is already good. Here alpha is zero point two.",
            "[c]Take the box from before. The point five, three is inside. It is one away from the middle, so its distance is only zero point two. [d]The point eight, three is outside: two to the edge, and two more to the middle, counted at one fifth. That makes two point four.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("d", {
              x: 740,
              y: S.lerp(440, 310, u),
              z: S.lerp(190, 105, u),
              ly: S.lerp(660, 410, u),
              cols: { 1: P.mo, 3: P.mp, 4: P.my, 5: P.mb },
              st: [
                ["a", [3], "to the edge of the box", P.mp],
                ["b", [4, 5], "to the middle, counted less", P.blue],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              const pt = (x, y) => [130 + x * 95, 770 - y * 68],
                c = pt(4, 3);
              box(S, c[0], c[1], 380, 136, P.yellow, S.q("c", 0.5, 0.3));
              S.circ(...c, 12 * S.q("c", 0.4, 0.6), P.ink);
              const p = pt(5, 3),
                o = pt(8, 3),
                e = pt(6, 3);
              S.poly([c, p], { w: 9, col: P.blue, q: S.q("c", 0.5, 4) });
              S.poly([o, e], { w: 10, col: P.mp, q: S.q("d", 0.5, 2.4) });
              S.poly([e, c], { w: 9, col: P.blue, q: S.q("d", 0.5, 4) });
              S.circ(...p, 20 * S.back(S.q("c", 0.4, 1.6)), P.sky, P.ink, 5);
              S.circ(...o, 20 * S.back(S.q("d", 0.4, 0.6)), P.pink, P.ink, 5);
              S.pill("0 + 0.2 × 1 = 0.2", 1200, 470, { size: 40, fill: P.blue, q: S.q("c", 0.5, 6) });
              S.pill("2 + 0.2 × 2 = 2.4", 1200, 570, { size: 40, fill: P.mp, q: S.q("d", 0.5, 7) });
            }
          },
        },
        {
          name: "The word or",
          bg: "lilac",
          t: "The word *or*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "union", "the things that are in at least one of the groups"],
            ["w2", "disjunctive normal form (DNF)", "a question rewritten so that the word or comes last"],
          ],
          say: [
            "[w1]What about the word or? Which drug treats breast cancer, or lung cancer? [a]Two boxes, far apart. One box around both would also catch many wrong things in between.",
            "[b]So keep them separate. [w2]Do every other step first, and leave the or for the very end. [c]Then a thing is measured against each box, and the smallest distance counts.",
            "[d]Could a smarter map give every or its own box? Only with far too many directions. For a knowledge graph with about fifteen thousand things, it would take about thirteen thousand directions. So keeping the or for the end is the better way.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.6, 0.4);
            [
              [330, 460],
              [1010, 430],
            ].forEach((c, i) =>
              box(S, ...c, 230, 220, [P.yellow, P.pink][i], S.q("a", 0.5, 0.3 + i * 0.5), { a: 0.6 }),
            );
            const big = S.q("a", 0.7, 3) * (1 - b);
            if (big > 0) {
              S.fade(big, () => {
                S.c.setLineDash([18, 16]);
                S.rr(190, 300, 960, 300, 26);
                S.fill(null, P.mp, 8);
                S.c.setLineDash([]);
              });
            }
            [
              [290, 420],
              [360, 500],
              [970, 400],
              [1050, 470],
            ].forEach((p, i) => S.circ(...p, 24 * S.back(S.q("a", 0.4, 1 + i * 0.1)), P.blue, P.ink, 5));
            [
              [560, 400],
              [660, 520],
              [780, 380],
              [820, 540],
            ].forEach((p, i) => S.circ(...p, 24 * S.back(S.q("a", 0.4, 3.6 + i * 0.1)), P.mg, P.ink, 5));
            const c = S.q("c", 0.6, 1);
            const x = [600, 665];
            S.circ(...x, 26 * S.back(S.q("c", 0.4, 0.3)), P.orange, P.ink, 5);
            S.link(S.sC(...x, 26, 5), S.sBox(330, 460, 230, 220, 7), { w: 10, col: P.orange, q: c });
            S.link(S.sC(...x, 26, 5), S.sBox(1010, 430, 230, 220, 7), { w: 6, col: P.mg, dash: [3, 16], q: c });
            S.pill("15,000 things:", 1325, 290, { size: 34, fill: P.ink, q: S.q("d", 0.5, 4) });
            S.pill("13,000 directions", 1325, 370, { size: 34, fill: P.mp, q: S.q("d", 0.5, 7) });
            S.pill("the smaller one counts", 600, 755, { size: 38, fill: P.ink, q: S.q("c", 0.5, 2) });
          },
        },
        {
          name: "How it learns",
          bg: "blue",
          t: "How does it *learn?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "query template", "the shape of a question, which we fill with real things"]],
          say: [
            "Where do all the centers and offsets come from? They are learned. [a]Take a question, and one right answer. Its score should be high, so pull it into the box. [b]Take a wrong answer of the same type. Its score should be low, so push it out.",
            "[c]The training questions come from the graph itself. [w1]Pick an answer, and walk backward to build a question that fits.",
          ],
          draw(S) {
            const { P } = S;
            S.read("l", {
              x: 790,
              y: 430,
              z: 96,
              a: 125,
              b: 1470,
              ly: 640,
              cols: { 1: P.mo, 3: P.mb, 4: P.mp },
              st: [
                ["a", [3], "pull the right answer in", P.blue],
                ["b", [4], "push the wrong one out", P.mp],
                ["c", null, "questions come from the graph itself", P.ink],
              ],
            });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A question is a box, and everything inside is an answer",
            'A relation moves and grows the box. The word "and" is an overlap',
            'The word "or" waits until the very end',
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A question is a box, and everything inside it is an answer. [b]A relation moves and grows the box, and the word and is an overlap. [c]The word or waits until the very end.",
          ],
        },
      ],
    };
  })(),
);
