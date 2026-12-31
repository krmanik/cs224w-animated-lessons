LESSON(
  (() => {
    const L = [
        [230, 330],
        [200, 560],
        [400, 640],
        [420, 400],
      ],
      R = [
        [1010, 340],
        [1200, 420],
        [1130, 640],
        [930, 600],
      ],
      W = [...L, ...R],
      EE = [];
    for (const o of [0, 4]) for (let i = 0; i < 4; i++) for (let j = 0; j < i; j++) EE.push([o + j, o + i]);
    return {
      id: "13.1",
      tex: {
        o: "\\t1{O_{ij}}\\;\\t2{=}\\;\\frac{\\t3{|\\,\\text{friends of both}\\,|}}{\\t4{|\\,\\text{friends of } i \\text{ or } j\\,|}}",
      },
      symbols: [
        {
          tex: "O_{ij}",
          col: "#E0480E",
          say: "O of i and j",
          mean: "the overlap: which share of the friends is common to both",
        },
        { tex: "|\\cdot|", col: "#7A45E6", say: "the number of", mean: "how many things are in the group" },
      ],
      scenes: [
        {
          name: "How did you find your job?",
          bg: "yellow",
          open: { n: "13.1", t: "Strong ties,|*weak ties*", sub: "How information travels between groups", size: 122 },
          dot: [890, 745, 0.68],
          say: [
            "In the nineteen sixties, a sociologist called Mark Granovetter asked people: how did you hear about your job? [a]Many said: from someone I know. [b]But then came the surprise. It was often not a close friend. It was somebody they hardly ever saw. Why?",
          ],
          draw(S) {
            const { P } = S;
            const a = S.sFace(1280, 430, 92),
              b = [
                [1090, 270, "ben"],
                [1100, 610, "cal"],
              ],
              c = [1450, 250, "dia"];
            b.forEach(([x, y], i) => S.link(a, S.sFace(x, y, 66), { w: 15, q: S.q("a", 0.5, 0.4 + i * 0.3) }));
            S.link(a, S.sFace(c[0], c[1], 66), { w: 7, dash: [3, 20], col: P.orange, q: S.q("b", 0.5, 1.4) });
            S.face("ana", 1280, 430, 92 * S.back(S.q(1, 0.5, 0.5)));
            b.forEach(([x, y, f], i) => S.face(f, x, y, 66 * S.back(S.q("a", 0.5, 0.2 + i * 0.3))));
            S.face(c[2], c[0], c[1], 66 * S.back(S.q("b", 0.5, 1.2)));
            S.pill("a job!", 1440, 365, { size: 42, q: S.q("b", 0.5, 3) });
          },
        },
        {
          name: "Friends of friends",
          bg: "paper",
          t: [[1, "Friends of friends *become friends*"]],
          dot: [1400, 700, 0.8],
          chips: [["w1", "triadic closure", "two people with a shared friend often become friends"]],
          say: [
            "First, a simple rule about friendships. [a]Ana and Ben do not know each other, but both are friends with Cal. [b]Sooner or later, they will probably meet. [w1]This is called triadic closure: the triangle closes.",
            "[c]There are good reasons. They meet through Cal. They trust each other, because Cal knows both. And it is easier for Cal to see both friends together.",
          ],
          draw(S) {
            const { P } = S,
              b = S.q("b", 0.8, 1.8),
              A = [330, 640],
              B = [790, 640],
              C = [560, 340];
            S.link(S.sFace(...A, 88), S.sFace(...C, 88), { w: 12, q: S.q("a", 0.5, 1.6) });
            S.link(S.sFace(...B, 88), S.sFace(...C, 88), { w: 12, q: S.q("a", 0.5, 2) });
            S.link(S.sFace(...A, 88), S.sFace(...B, 88), { w: 14, col: P.orange, q: b });
            S.face("ana", ...A, 88);
            S.face("ben", ...B, 88);
            S.face("cal", ...C, 88);
            S.list(
              [
                ["c", "they meet", P.blue, 1],
                ["c", "they trust", P.ml, 3],
                ["c", "it is easier", P.ink, 6],
              ],
              1170,
              320,
              { dy: 105, size: 44 },
            );
          },
        },
        {
          name: "What this does to a network",
          bg: "pink",
          t: "So the network *clumps*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "strong tie", "a tie between people who are in touch a lot"],
            ["w2", "weak tie", "a tie between people who rarely meet"],
          ],
          say: [
            "Do this again and again, and the network clumps together. [a]Inside a group, everybody knows everybody, and [w1]the ties are strong. [b]Between the groups, only a few long ties are left, [w2]and they tend to be weak.",
            "[c]Now the puzzle is solved. Your close friends know the same news as you. But a weak tie reaches into another world. That is where new information comes from, such as a job.",
          ],
          draw(S) {
            const { P } = S,
              a = S.q("a", 0.6, 0.5),
              b = S.q("b", 0.6, 0.8);
            EE.forEach(([i, j], k) =>
              S.link(S.sC(...W[i], 46, 6), S.sC(...W[j], 46, 6), {
                w: S.lerp(6, 13, a),
                q: S.q(1, 0.5, 0.8 + k * 0.06),
                id: "e" + k,
              }),
            );
            S.link(S.sC(...W[3], 46, 6), S.sC(...W[7], 46, 6), {
              w: 8,
              dash: [3, 18],
              col: S.mix(P.ink, P.orange, b),
              q: S.q("b", 0.5, 0.4),
              id: "weak",
            });
            W.forEach((p, i) =>
              S.circ(...p, 46 * S.back(S.q(1, 0.4, 0.3 + i * 0.06)), i < 4 ? P.yellow : P.sky, P.ink, 6),
            );
            const z = S.q("c", 1.4, 4.2);
            if (z > 0 && z < 1) {
              const x = S.lerp(930, 420, z),
                y = S.lerp(600, 400, z);
              S.pill("news", x, y - 10, { size: 34, fill: P.mp });
            }
            S.pill("weak tie", 690, 600, { size: 36, q: S.q("b", 0.4, 1.4) });
            S.pill("strong ties", 300, 750, { size: 36, fill: P.ink, q: S.q("a", 0.4, 1.4) });
          },
        },
        {
          name: "Can we measure it?",
          bg: "blue",
          t: "Measure *the overlap*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "edge overlap", "shared friends, divided by all friends of the two"],
            ["w2", "local bridge", "an edge between two people who share no friend"],
          ],
          say: [
            "Is that true in real life? To test it, we need a number for each tie. [w1]It is called the edge overlap. [a]On top: how many friends do the two people share? [b]Below: how many friends do they have in all, not counting each other?",
            "[c]Say one has the friends A, B and C, and the other has A, B and D. They share two, out of four. The overlap is one half. [w2]If they share nobody, the overlap is zero, and the tie is a bridge between two worlds.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("c", 0.7);
            S.read("o", {
              x: 740,
              y: S.lerp(430, 345, u),
              z: S.lerp(110, 78, u),
              ly: S.lerp(680, 460, u),
              cols: { 1: P.mo, 3: P.mb, 4: P.ml },
              st: [
                ["a", [3], "friends they share", P.blue],
                ["b", [4], "all their friends", P.ml],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              S.net(
                {
                  i: [330, 610, "i"],
                  j: [620, 610, "j"],
                  a: [475, 500, "A"],
                  b: [475, 725, "B"],
                  c: [170, 680, "C"],
                  d: [780, 540, "D"],
                },
                "i-j i-a j-a i-b j-b i-c j-d",
                {
                  at: "c",
                  r: 42,
                  rr: { i: 50, j: 50 },
                  col: { i: P.yellow, j: P.yellow, a: P.orange, b: P.orange, c: P.sky, d: P.sky },
                  hl: { "i-j": 1 },
                  hc: P.mp,
                },
              );
              S.pill("2 ÷ 4 = 0.5", 1060, 600, { size: 52, q: S.q("c", 0.5, 6) });
            }
          },
        },
        {
          name: "Millions of phone calls",
          bg: "lilac",
          t: "Test: *millions of phones*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Researchers looked at the phone calls of about one fifth of the people in a country. A tie is strong if two people call each other a lot. [a]And indeed: the more calls, the higher the overlap. Strong ties sit inside the groups.",
            "[b]Then they deleted ties, one by one. Delete the strong ones first, and the network shrinks slowly. [c]Delete the weak ones first, and at some point it falls apart. The weak ties hold the whole society together.",
          ],
          draw(S) {
            const { P } = S,
              pl = S.plane(170, 290, 560, 400, { q: S.q(1, 0.5, 0.4) });
            S.graphOf((u) => 0.12 + 0.7 * u ** 0.8, pl, { q: S.q("a", 0.9, 0.4), n: 50, a: 0.03, b: 0.95 });
            S.lab("calls", 450, 735, { size: 36, col: P.mg, q: S.q(1, 0.5, 0.8) });
            S.lab("overlap", 280, 265, { size: 36, col: P.mg, q: S.q(1, 0.5, 0.8) });
            if (S.on("b")) {
              const p2 = S.plane(850, 290, 400, 400, { q: S.q("b", 0.4) });
              S.poly(
                [...Array(40).keys()].map((i) => {
                  const u = i / 39;
                  return p2(u * 0.95, 0.9 - 0.55 * u * u);
                }),
                { col: P.blue, w: 12, q: S.q("b", 0.8, 1.4) },
              );
              S.poly(
                [...Array(60).keys()].map((i) => {
                  const u = i / 59;
                  return p2(u * 0.95, 0.9 * (1 / (1 + Math.exp((u - 0.68) * 26))));
                }),
                { col: P.mp, w: 12, q: S.q("c", 0.9, 0.6) },
              );
              S.lab("ties deleted", 1050, 735, { size: 36, col: P.mg, q: S.q("b", 0.4, 0.4) });
              S.pill("strong first", 1330, 430, { size: 32, fill: P.blue, q: S.q("b", 0.4, 2) });
              S.pill("weak first", 1330, 520, { size: 32, fill: P.mp, q: S.q("c", 0.4, 1.2) });
            }
          },
        },
        {
          name: "Communities",
          bg: "yellow",
          t: "These clumps are *communities*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "community", "a group with many edges inside, and few to the outside. Also called a cluster"]],
          say: [
            "So networks are made of groups with many ties inside, and few ties to the outside. [w1]We call them communities, or clusters.",
            "[a]A famous small example is a karate club. The members argued, and the club split in two. Looking only at the friendships before the fight, you can predict almost perfectly who goes where. [b]In the next lesson, we find such groups automatically.",
          ],
          draw(S) {
            const { P } = S,
              s = S.q("a", 1, 4.5),
              off = s * 60,
              Y = [
                [0, 0],
                [-150, -110],
                [-20, -165],
                [-190, 40],
                [-90, 150],
                [60, 160],
                [120, -90],
                [150, 60],
              ],
              p = (k) => (k < 8 ? [430 + Y[k][0] - off, 480 + Y[k][1]] : [850 - Y[k - 8][0] + off, 480 - Y[k - 8][1]]),
              R = (k) => (k % 8 ? 28 : 46),
              E = [
                [0, 1],
                [0, 2],
                [0, 3],
                [0, 4],
                [0, 5],
                [0, 6],
                [0, 7],
                [1, 2],
                [1, 3],
                [3, 4],
                [2, 6],
                [4, 5],
              ],
              X = [
                [7, 8 + 7],
                [6, 8 + 5],
                [5, 8 + 6],
              ];
            X.forEach(([a, b], i) =>
              S.fade(1 - s, () =>
                S.link(S.sC(...p(a), 28, 5), S.sC(...p(b), 28, 5), {
                  w: 6,
                  dash: [3, 14],
                  q: S.q(1, 0.5, 2),
                  id: "x" + i,
                }),
              ),
            );
            [0, 8].forEach((o) =>
              E.forEach(([a, b], i) =>
                S.link(S.sC(...p(o + a), R(a), 5), S.sC(...p(o + b), R(b), 5), {
                  w: 6,
                  q: S.q(1, 0.5, 0.8 + i * 0.03),
                  id: "k" + o + i,
                }),
              ),
            );
            for (let i = 0; i < 16; i++)
              S.circ(
                ...p(i),
                R(i) * S.back(S.q(1, 0.4, 0.3 + i * 0.04)),
                S.mix(P.cream, i < 8 ? P.orange : P.blue, S.q("a", 0.6, 6.5)),
                P.ink,
                5,
              );
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Friends of friends become friends, so networks clump into groups",
            "Strong ties sit inside the groups. Weak ties connect them",
            "New information often comes through a weak tie",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Friends of friends become friends, so networks clump into groups. [b]Strong ties sit inside the groups, and weak ties connect them. [c]New information often comes through a weak tie.",
          ],
        },
      ],
    };
  })(),
);
