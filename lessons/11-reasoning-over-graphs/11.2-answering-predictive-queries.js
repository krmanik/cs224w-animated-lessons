LESSON(
  (() => {
    const arr = (S, a, b, col, q = 1, o = {}) =>
      S.link(
        { x: a[0], y: a[1], w: 2, h: 2, rad: 1 },
        { x: b[0], y: b[1], w: 2, h: 2, rad: 1 },
        { arrow: 1, w: 12, col, q, ...o },
      );
    return {
      id: "11.2",
      tex: {
        q: "\\t1{q}\\;\\t2{=}\\;\\t3{v_a}\\;\\t2{+}\\;\\t4{r_1}\\;\\t2{+}\\;\\t5{r_2}\\;\\t2{+}\\cdots+\\;\\t6{r_n}",
      },
      symbols: [
        { tex: "q", col: "#E0480E", say: "q", mean: "the question, as a point in the space" },
        { tex: "v_a", col: "#2456F5", say: "v sub a", mean: "the anchor: the thing where the question starts" },
        {
          tex: "r_1,\\,r_2",
          col: "#7A45E6",
          say: "r one, r two",
          mean: "the relations, as arrows, in the order of the question",
        },
      ],
      scenes: [
        {
          name: "A question as a journey",
          bg: "lilac",
          open: { n: "11.2", t: "Questions|*as journeys*", sub: "Answering without walking the graph", size: 124 },
          dot: [985, 720, 0.8],
          chips: [["w1", "query embedding", "a question turned into a place on the map"]],
          say: [
            "We want to answer long questions, even when facts are missing. [a]The trick is to use the arrows from TransE. [b]One relation is one arrow. [w1]A longer question is simply several arrows, one after the other.",
          ],
          draw(S) {
            const { P } = S,
              p = [
                [1120, 600],
                [1240, 330],
                [1440, 420],
              ];
            arr(S, [p[0][0] + 22, p[0][1] - 52], [p[1][0] - 22, p[1][1] + 52], P.orange, S.q("a", 0.7, 1));
            arr(S, [p[1][0] + 52, p[1][1] + 22], [p[2][0] - 56, p[2][1] - 24], P.blue, S.q("b", 0.7, 2));
            p.forEach((q, i) =>
              S.circ(
                ...q,
                54 * S.back(S.q(i < 2 ? "a" : "b", 0.5, [0.2, 1.4, 2.6][i])),
                [P.yellow, P.cream, P.orange][i],
                P.ink,
                6,
              ),
            );
            S.txt("?", p[2][0], p[2][1] + 4, { size: 64 * S.q("b", 0.5, 2.6) + 0.1, f: S.F.h, col: P.white });
          },
        },
        {
          name: "Just add the arrows",
          bg: "yellow",
          t: "Just *add the arrows*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Our question again: which proteins are linked to the side effects of this drug? [a]Start at the drug, at the point one, one. [b]Add the arrow for causes: three to the right, and two up. [c]Add the arrow for linked to: two to the right, and one down. We land at six, two.",
            "[d]The answers should be the proteins close to this point. We never looked at a single side effect, and it does not matter if some edge is missing.",
          ],
          draw(S) {
            const { P } = S,
              pt = (x, y) => [190 + x * 118, 740 - y * 112];
            for (let i = 0; i <= 7; i++) S.poly([pt(i, 0), pt(i, 4)], { w: 3, col: "#E9E1F3" });
            for (let j = 0; j <= 4; j++) S.poly([pt(0, j), pt(7, j)], { w: 3, col: "#E9E1F3" });
            const a = pt(1, 1),
              b = pt(4, 3),
              c = pt(6, 2);
            arr(S, [a[0] + 30, a[1] - 19], [b[0] - 10, b[1] + 7], P.mp, S.q("b", 0.8, 0.8));
            arr(S, [b[0] + 4, b[1] + 2], [c[0] - 34, c[1] - 17], P.blue, S.q("c", 0.8, 0.8));
            S.circ(...b, 11 * S.q("b", 0.4, 1.6), P.ink);
            S.circ(...a, 36 * S.back(S.q("a", 0.5, 0.4)), P.yellow, P.ink, 6);
            S.ico("pill", ...a, 20, { q: S.q("a", 0.5, 0.5) });
            const n = S.q("d", 0.6, 0.6);
            [
              [5.4, 1.4],
              [6.5, 2.5],
              [6.6, 1.4],
              [2.4, 3.4],
              [2.6, 0.5],
            ].forEach((v, i) => {
              const p = pt(...v);
              S.circ(
                ...p,
                25 * S.back(S.q("d", 0.4, 0.2 + i * 0.12)),
                i < 3 ? S.mix(P.lilac, P.orange, n) : P.lilac,
                P.ink,
                5,
              );
              S.ico("protein", ...p, 13, { q: S.q("d", 0.4, 0.3 + i * 0.12) });
            });
            S.circ(...c, 30 * S.back(S.q("c", 0.5, 1.7)), P.ink);
            S.txt("q", c[0], c[1] - 2, { size: 36 * S.q("c", 0.5, 1.7) + 0.1, f: S.F.h, col: P.white });
            S.list(
              [
                ["a", "start (1, 1)", P.ink, 1.4],
                ["b", "causes (3, 2)", P.mp, 1.6],
                ["c", "linked to (2, −1)", P.blue, 1.8],
                ["c", "lands at (6, 2)", P.orange, 5],
              ],
              1230,
              290,
              { dy: 92, size: 36 },
            );
          },
        },
        {
          name: "In symbols",
          bg: "blue",
          t: "The same, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["w1", "anchor", "the known thing where the question starts"]],
          say: [
            "In symbols: [a]the question {*q*|q} [w1]is the starting point, called the anchor, [b]plus the first arrow, plus the second arrow, and so on.",
            "[c]A longer question only costs one more addition. It does not matter how many things are in the graph.",
          ],
          draw(S) {
            const { P } = S;
            S.read("q", {
              x: 750,
              y: 440,
              z: 135,
              ly: 650,
              cols: { 1: P.mo, 3: P.mb, 4: P.ml, 5: P.ml, 6: P.ml },
              st: [
                ["a", [3], "the anchor", P.blue],
                ["b", [4, 5, 6], "one arrow per step", P.ml],
                ["c", null, "one more step, one more addition", P.ink],
              ],
            });
          },
        },
        {
          name: "Why TransE?",
          bg: "pink",
          t: "Why *TransE?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["a", "composition", "two relations in a row make a third one"]],
          say: [
            "Why TransE, and not one of the others? Because TransE is good at chains. [a]Two arrows, one after the other, are again an arrow. [b]TransR, DistMult and ComplEx do not chain so easily. RotatE could do it, too. But adding arrows is the simplest.",
          ],
          draw(S) {
            const { P } = S,
              k = S.q("a", 0.8, 1.6),
              p = [
                [260, 640],
                [540, 330],
                [860, 560],
              ];
            arr(S, p[0], [p[1][0] - 6, p[1][1] + 8], P.mp, S.q(1, 0.7, 1), {});
            arr(S, p[1], [p[2][0] - 8, p[2][1] - 6], P.blue, S.q("a", 0.6, 0.3));
            arr(S, p[0], [p[2][0] - 18, p[2][1] + 3], P.orange, k, { w: 16 });
            p.forEach((q, i) => S.circ(...q, 14, P.ink));
            S.pill("still one arrow", 560, 690, { size: 42, q: S.q("a", 0.5, 2.6) });
            ["TransR", "DistMult", "ComplEx"].forEach((t, i) => {
              S.pill(t, 1190, 310 + i * 95, { size: 42, fill: P.lilac, q: S.q("b", 0.4, 0.3 + i * 0.6) });
              S.ico("cross", 1365, 310 + i * 95, 24, { q: S.q("b", 0.4, 0.6 + i * 0.6) });
            });
          },
        },
        {
          name: "The word and",
          bg: "paper",
          t: [[1, "The word *and* is harder"]],
          dot: [1410, 700, 0.75],
          chips: [["b", "intersection", "the things that are in both groups"]],
          say: [
            "Now a question with an and. [a]Which drugs treat a disease of this gene, and also cause short breath? Two journeys start at two different places. [b]The answer is where they meet: the things that are in both groups.",
            "[c]But look at the middle of the journey. A gene can be linked to several diseases at once. That is a whole group of points. And with one single point, we cannot describe a group.",
            "So we need something bigger than a point. In the next lesson, that will be a box.",
          ],
          draw(S) {
            const { P } = S,
              g = (x, y, c, q, n) => {
                for (let i = 0; i < n; i++) {
                  const a = (i / n) * S.PI * 2 + 0.4;
                  S.circ(
                    x + Math.cos(a) * 46,
                    y + Math.sin(a) * 42,
                    20 * S.back(S.q(q[0], 0.4, q[1] + i * 0.1)),
                    c,
                    P.ink,
                    5,
                  );
                }
              };
            const T = (x, y, c, ic, q) => {
              S.circ(x, y, 52 * S.back(q), c, P.ink, 6);
              S.ico(ic, x, y, 28, { q });
            };
            const e = (a, b, c, q) =>
              S.link(
                { x: a[0], y: a[1], w: a[2] || 110, h: a[2] || 110, rad: 55 },
                { x: b[0], y: b[1], w: b[2] || 150, h: b[2] || 150, rad: 75 },
                { arrow: 1, w: 10, col: c, q },
              );
            e([200, 320], [560, 320], P.ml, S.q("a", 0.5, 1));
            e([560, 320, 150], [930, 440, 170], P.blue, S.q("a", 0.5, 2));
            e([200, 660], [930, 520, 170], P.mp, S.q("a", 0.5, 4));
            T(200, 320, P.lilac, "gene", S.q("a", 0.5, 0.2));
            T(200, 660, P.sky, "drop", S.q("a", 0.5, 3.4));
            g(560, 320, P.orange, ["a", 1.6], 4);
            g(930, 480, P.yellow, ["b", 0.4], 3);
            S.pill("linked to", 380, 255, { size: 34, fill: P.ml, q: S.q("a", 0.4, 1.4) });
            S.pill("treated by", 770, 300, { size: 34, fill: P.blue, q: S.q("a", 0.4, 2.4) });
            S.pill("caused by", 560, 660, { size: 34, fill: P.mp, q: S.q("a", 0.4, 4.4) });
            S.pill("in both", 930, 360 - 0, { size: 0.1, q: 0 });
            S.pill("in both", 1130, 480, { size: 42, q: S.q("b", 0.5, 1) });
            const c = S.q("c", 0.6, 0.8);
            if (c > 0) {
              S.c.setLineDash([16, 14]);
              S.circ(560, 320, 100 * S.out(c), null, P.orange, 8);
              S.c.setLineDash([]);
              S.pill("a group, not a point", 560, 455, { size: 36, fill: P.ink, q: S.q("c", 0.5, 1.2) });
            }
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A question is a starting point plus one arrow per step",
            "The answers are the things near the place where you land",
            'Groups, and the word "and", need more than a point',
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A question is a starting point, plus one arrow for each step. [b]The answers are the things near the place where you land. [c]But groups of things, and the word and, need more than a single point.",
          ],
        },
      ],
    };
  })(),
);
