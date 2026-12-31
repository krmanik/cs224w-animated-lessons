(window.BUILD=window.BUILD||{})["11.1"]={"say":["In the last lessons, we asked for one missing fact. But people ask longer questions. Which proteins are linked to the side effects of this drug? To answer that, you need two steps, one after the other. That is reasoning.","There are three kinds of questions. One step: what does this drug cause? A path: which proteins are linked to what this drug causes? And a question with an and: which drug treats breast cancer, and also causes migraine?","If the graph were complete, this would be easy. Just walk. Start at the drug, and follow all the edges called causes. You reach the side effects.","From each side effect, follow all the edges called linked to. Where you end, there are your answers.","But we learned that most facts are missing. If this edge is not written down, the walk never gets there, and we lose an answer. We do not even notice!","Then fill in all the missing facts first? A model gives every possible fact some chance. Suddenly the graph is full of edges, and walking explodes. With a hundred choices at each step, three steps already make a million paths.","We need a way to answer directly, and fill the holes on the way, without writing every missing fact down. The idea: put every thing in a space, as a point. Put the question into the same space. Then the answers are simply the points close to the question.","These are called predictive queries. In the next two lessons, we see how to do that.","Three things to remember. Hard questions need several steps, or several conditions. Walking through the graph fails when facts are missing. It is better to put the question and all the things in one space, and look nearby."],"who":[0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.3864],["b",0,0.6591],["w1",0,0.7318]],"g1":0},{"g0":1,"cues":[["a",1,0.1644],["b",1,0.3333],["c",1,0.6073]],"g1":1},{"g0":2,"cues":[["a",2,0.4069],["b",3,0],["c",3,0.62]],"g1":3},{"g0":4,"cues":[["a",4,0.2933],["b",5,0.1858],["w1",5,0.3938]],"g1":5},{"g0":6,"cues":[["a",6,0.4157],["b",6,0.6118],["c",6,0.7608],["w1",7,0]],"g1":7},{"g0":8,"cues":[["a",8,0.1171],["b",8,0.3784],["c",8,0.6306]],"g1":8}],"glyphs":["M33 157Q33 258 109 349T280 441Q340 441 372 389Q373 390 377 395T388 406T404 418Q438 442 450 442Q454 442 457 439T460 434Q460 425 391 149Q320 -135 320 -139Q320 -147 365 -148H390Q396 -156 396 -157T393 -175Q389 -188 383 -194H370Q339 -192 262 -192Q234 -192 211 -192T174 -192T157 -193Q143 -193 143 -185Q143 -182 145 -170Q149 -154 152 -151T172 -148Q220 -148 230 -141Q238 -136 258 -53T279 32Q279 33 272 29Q224 -10 172 -10Q117 -10 75 30T33 157ZM352 326Q329 405 277 405Q242 405 210 374T160 293Q131 214 119 129Q119 126 119 118T118 106Q118 61 136 44T179 26Q233 26 290 98L298 109L352 326Z"],"math":{"$0":{"w":0.46,"h":0.442,"d":0.194,"p":[[0,1,1,0,0,0,0,0,460]],"b":{"0":[33,-194,460,442],"all":[33,-194,460,442]}}},"symbols":[{"m":"$0","say":"q","mean":"a question to the knowledge graph","col":"#E0480E"}],"words":[{"word":"multi-hop reasoning","mean":"answering a question that needs several steps in the graph"},{"word":"one-hop query","mean":"a question with one step"},{"word":"path query","mean":"a question with several steps in a row"},{"word":"conjunctive query","mean":"a question where several conditions must hold"},{"word":"anchor entity","mean":"the known thing where a question starts"},{"word":"traversal","mean":"walking through the graph, edge by edge"},{"word":"dense graph","mean":"a graph where almost every pair is joined"},{"word":"predictive query","mean":"a question we answer by prediction, even when facts are missing"}]};
LESSON(
  (() => {
    const N = () => ({
        q: [200, 480, "pill"],
        a: [620, 300, ""],
        b: [620, 480, ""],
        c: [620, 660, ""],
        x: [1040, 300, ""],
        y: [1040, 480, ""],
        z: [1040, 660, ""],
      }),
      L1 = "q>a q>b q>c",
      L2 = "a>x b>x b>y c>z";
    return {
      id: "11.1",
      tex: {},
      symbols: [{ tex: "q", col: "#E0480E", say: "q", mean: "a question to the knowledge graph" }],
      scenes: [
        {
          name: "Ask a harder question",
          bg: "orange",
          open: { n: "11.1", t: "Ask a|*harder question*", sub: "Reasoning over a knowledge graph", size: 116 },
          dot: [985, 720, 0.8],
          chips: [["w1", "multi-hop reasoning", "answering a question that needs several steps in the graph"]],
          say: [
            "In the last lessons, we asked for one missing fact. But people ask longer questions. [a]Which proteins are linked to the side effects of this drug? [b]To answer that, [w1]you need two steps, one after the other. That is reasoning.",
          ],
          draw(S) {
            const { P } = S;
            S.net({ q: [1090, 250, "pill"], s: [1290, 430, "drop"], p: [1450, 650, "protein"] }, "q>s s>p", {
              r: 72,
              col: { q: P.yellow, s: P.sky, p: P.lilac },
              q: (k, i) => S.q("a", 0.5, 0.3 + i * 0.8),
              eq: (e, i) => S.q("b", 0.5, 0.4 + i * 1.2),
              ec: P.cream,
              hl: { "q>s": 1, "s>p": 1 },
              hc: P.cream,
              w: 10,
              tag: {
                s: ["side effect", S.q("a", 0.4, 2.4), P.ink, -190, 20, 30],
                p: ["protein?", S.q("a", 0.4, 1.2), P.ink, -170, 20, 30],
              },
            });
          },
        },
        {
          name: "Three kinds of questions",
          bg: "yellow",
          t: "Three kinds of *questions*",
          dot: [800, 790, 0.5],
          chips: [
            ["a", "one-hop query", "a question with one step"],
            ["b", "path query", "a question with several steps in a row"],
            ["c", "conjunctive query", "a question where several conditions must hold"],
          ],
          say: [
            "There are three kinds of questions. [a]One step: what does this drug cause? [b]A path: which proteins are linked to what this drug causes? [c]And a question with an and: which drug treats breast cancer, and also causes migraine?",
          ],
          draw(S) {
            const { P } = S,
              c = (x, y, f, r = 30) => S.circ(x, y, r, f, P.ink, 5),
              l = (a, b) => S.link(S.sC(a[0], a[1], 30, 5), S.sC(b[0], b[1], 30, 5), { arrow: 1, w: 7 });
            S.side(
              [
                [
                  "a",
                  "one step",
                  "one relation",
                  P.white,
                  () => {
                    l([-100, 0], [100, 0]);
                    c(-100, 0, P.yellow);
                    c(100, 0, P.orange);
                  },
                ],
                [
                  "b",
                  "a path",
                  "one after the other",
                  P.white,
                  () => {
                    l([-140, 0], [0, 0]);
                    l([0, 0], [140, 0]);
                    c(-140, 0, P.yellow);
                    c(0, 0, P.cream);
                    c(140, 0, P.orange);
                  },
                ],
                [
                  "c",
                  'with an "and"',
                  "both must be true",
                  P.white,
                  () => {
                    l([-120, -65], [90, 0]);
                    l([-120, 65], [90, 0]);
                    c(-120, -65, P.yellow);
                    c(-120, 65, P.sky);
                    c(90, 0, P.orange);
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Just walk",
          bg: "paper",
          t: [[1, "If all the facts are there, *just walk*"]],
          dot: [1400, 700, 0.8],
          chips: [
            ["a", "anchor entity", "the known thing where a question starts"],
            ["b", "traversal", "walking through the graph, edge by edge"],
          ],
          say: [
            "If the graph were complete, this would be easy. Just walk. [a]Start at the drug, and follow all the edges called causes. You reach the side effects.",
            "[b]From each side effect, follow all the edges called linked to. [c]Where you end, there are your answers.",
          ],
          draw(S) {
            const { P } = S,
              a = S.q("a", 0.6, 0.8),
              b = S.q("b", 0.6, 0.6);
            S.net(N(), L1 + " " + L2, {
              r: 54,
              rr: { q: 70 },
              col: (k) =>
                k === "q"
                  ? P.yellow
                  : "abc".includes(k)
                    ? S.mix("#EFEAF6", P.sky, S.q("a", 0.5, 2))
                    : S.mix("#EFEAF6", P.lilac, S.q("b", 0.5, 1.6)),
              hl: Object.fromEntries([...L1.split(" ").map((e) => [e, a]), ...L2.split(" ").map((e) => [e, b])]),
              hc: Object.fromEntries([
                ...L1.split(" ").map((e) => [e, P.mp]),
                ...L2.split(" ").map((e) => [e, P.blue]),
              ]),
              pk: [
                ...L1.split(" ").map((e) => [e, "a", 0.8, undefined, P.mp]),
                ...L2.split(" ").map((e) => [e, "b", 0.6, undefined, P.blue]),
              ],
              ring: {
                x: [P.orange, S.q("c", 0.4, 0.4)],
                y: [P.orange, S.q("c", 0.4, 0.6)],
                z: [P.orange, S.q("c", 0.4, 0.8)],
              },
            });
            S.pill("causes", 400, 250, { size: 38, fill: P.mp, q: S.q("a", 0.5, 0.8) });
            S.pill("linked to", 830, 225, { size: 38, fill: P.blue, q: S.q("b", 0.5, 0.8) });
            S.pill("answers", 1270, 480, { size: 44, q: S.q("c", 0.5, 1) });
          },
        },
        {
          name: "But facts are missing",
          bg: "pink",
          t: "But facts *are missing*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "dense graph", "a graph where almost every pair is joined"]],
          say: [
            "But we learned that most facts are missing. [a]If this edge is not written down, the walk never gets there, and we lose an answer. We do not even notice!",
            "Then fill in all the missing facts first? [b]A model gives every possible fact some chance. [w1]Suddenly the graph is full of edges, and walking explodes. With a hundred choices at each step, three steps already make a million paths.",
          ],
          draw(S) {
            const { P } = S,
              g = S.q("a", 0.6, 0.8),
              b = S.q("b", 1.2, 1.2);
            const M = N();
            for (const k in M) M[k] = [M[k][0] * 0.86 + 20, M[k][1] * 0.94 + 30, M[k][2]];
            const all = [];
            for (const p of "abc") for (const r of "xyz") if (!L2.includes(p + ">" + r)) all.push(p + ">" + r);
            for (const [p, r] of ["ab", "bc", "ac", "xy", "yz", "xz"].map((v) => v.split(""))) all.push(p + ">" + r);
            S.net(M, L1 + " " + L2 + " " + all.join(" "), {
              r: 46,
              rr: { q: 60 },
              w: 7,
              col: (k) =>
                k === "q"
                  ? P.yellow
                  : k === "z"
                    ? S.mix(P.lilac, "#EFEAF6", g * (1 - b))
                    : "abc".includes(k)
                      ? P.sky
                      : P.lilac,
              eq: (e, i) =>
                i > 6 ? S.q("b", 0.5, 1 + (i - 7) * 0.1) : e === "c>z" ? S.q(1, 0.5, 0.7) * (1 - g) : S.q(1, 0.5, 0.7),
              bend: Object.fromEntries(["a>c", "x>z"].map((e) => [e, 0.25])),
            });
            S.pill("lost", M.z[0] + 125, M.z[1], { size: 38, fill: P.mp, q: S.q("a", 0.5, 2) * (1 - S.q("b", 0.3)) });
            S.pill("100 × 100 × 100 = 1,000,000", 1235, 300, { size: 34, fill: P.ink, q: S.q("b", 0.5, 7) });
          },
        },
        {
          name: "A better idea",
          bg: "blue",
          t: "So answer *without walking*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "predictive query", "a question we answer by prediction, even when facts are missing"]],
          say: [
            "We need a way to answer directly, and fill the holes on the way, without writing every missing fact down. [a]The idea: put every thing in a space, as a point. [b]Put the question into the same space. [c]Then the answers are simply the points close to the question.",
            "[w1]These are called predictive queries. In the next two lessons, we see how to do that.",
          ],
          draw(S) {
            const { P } = S,
              pts = [
                [260, 330],
                [380, 600],
                [520, 350],
                [640, 680],
                [1050, 330],
                [1120, 640],
                [330, 470],
                [900, 300],
                [780, 560],
                [850, 470],
                [760, 450],
              ],
              n = S.q("c", 0.7, 0.5);
            pts.forEach((p, i) => {
              const near = i > 7;
              S.circ(
                ...p,
                26 * S.back(S.q("a", 0.4, 0.6 + i * 0.08)),
                near ? S.mix(P.sky, P.orange, n) : P.sky,
                P.ink,
                5,
              );
            });
            if (n > 0) {
              S.c.setLineDash([16, 14]);
              S.circ(805, 500, 140 * S.out(n), null, P.orange, 7);
              S.c.setLineDash([]);
            }
            const q = S.q("b", 0.6, 0.4);
            S.at(
              S.lerp(805, 805, q),
              S.lerp(330, 505, q),
              () => {
                S.circ(0, 0, 34, P.ink);
                S.txt("q", 0, -2, { size: 40, f: S.F.h, col: P.white });
              },
              { k: S.back(q), a: S.cl(q * 3) },
            );
            S.pill("answers", 1060, 500, { size: 40, q: S.q("c", 0.5, 1.4) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Hard questions need several steps, or several conditions",
            "Walking the graph fails when facts are missing",
            "Better: put the question and the things in one space, and look nearby",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Hard questions need several steps, or several conditions. [b]Walking through the graph fails when facts are missing. [c]It is better to put the question and all the things in one space, and look nearby.",
          ],
        },
      ],
    };
  })(),
);
