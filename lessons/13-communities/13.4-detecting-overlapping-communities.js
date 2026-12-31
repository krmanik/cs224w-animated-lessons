LESSON(
  (() => {
    return {
      id: "13.4",
      tex: {
        p: "\\t1{P(u,v)}\\;\\t2{=}\\;\\t3{1-}\\,\\t4{e^{\\t5{-F_u\\cdot F_v}}}",
        l: "\\t1{\\ell(F)}\\t2{=}\\t3{\\sum_{\\text{edges}}}\\t4{\\log\\big(1-e^{-F_u\\cdot F_v}\\big)}\\;\\t2{-}\\t5{\\sum_{\\text{no edge}}}\\t6{F_u\\cdot F_v}",
      },
      symbols: [
        {
          tex: "F_u",
          col: "#2456F5",
          say: "F sub u",
          mean: "a list of numbers: how strongly u belongs to each community",
        },
        {
          tex: "F_u\\cdot F_v",
          col: "#E0480E",
          say: "F u dot F v",
          mean: "multiply place by place, and add: how much the two share",
        },
        {
          tex: "e^{-x}",
          col: "#7A45E6",
          say: "e to the minus x",
          mean: "one when x is zero. It shrinks to zero when x grows",
        },
        {
          tex: "\\ell(F)",
          col: "#D42A68",
          say: "the log likelihood",
          mean: "how well the memberships F explain the graph",
        },
      ],
      scenes: [
        {
          name: "You belong to many groups",
          bg: "pink",
          open: { n: "13.4", t: "Groups that|*overlap*", sub: "A method called BigCLAM", size: 130 },
          dot: [985, 720, 0.8],
          chips: [["b", "overlapping communities", "groups that share some of their members"]],
          say: [
            "Think about your own friends. Some are from school, some from work, some from your sports team. [a]You are in all of these groups at once. [b]So real communities overlap. But Louvain puts each node in just one group. We need something else.",
          ],
          draw(S) {
            const { P } = S;
            [
              [1190, 310, P.yellow, "school"],
              [1400, 320, P.blue, "work"],
              [1300, 540, P.orange, "team"],
            ].forEach(([x, y, c, t], i) => {
              const q = S.q("a", 0.6, 0.2 + i * 0.5);
              if (q <= 0) return;
              S.at(
                x,
                y,
                () => {
                  S.fade(0.45, () => S.circ(0, 0, 160, c));
                  S.circ(0, 0, 160, null, P.ink, 6);
                },
                { k: S.back(q) },
              );
              S.txt(t, x + [-70, 70, 0][i], y + [-90, -90, 105][i], { size: 38 * q, f: S.F.h });
            });
            S.face("ana", 1297, 400, 64 * S.back(S.q(1, 0.5, 0.5)));
          },
        },
        {
          name: "A machine that makes graphs",
          bg: "yellow",
          t: "A machine that *makes graphs*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "affiliation graph model (AGM)", "a machine that builds a graph from groups and their members"],
          ],
          say: [
            "The idea is a little backward. First, imagine a machine that builds a graph from groups. [a]On top are the communities, and below are the people. A line means: this person is a member.",
            "[b]Each community has a chance. If two people share it, they become friends with that chance. [c]If two people share two communities, they get two chances. With thirty percent and forty percent, the chance that at least one works is fifty eight percent. So people who share more groups are linked more often. [w1]This machine is called the affiliation graph model. It can also make separate groups, or groups inside groups.",
          ],
          draw(S) {
            const { P } = S,
              C = [
                [420, 300],
                [800, 300],
              ],
              p = [
                [190, 600],
                [380, 600],
                [610, 600],
                [840, 600],
                [1030, 600],
              ],
              M = [
                [0, 0],
                [0, 1],
                [0, 2],
                [1, 2],
                [1, 1],
                [1, 3],
                [1, 4],
              ];
            M.forEach(([c, i], k) =>
              S.link(S.sBox(...C[c], 210, 96, 6), S.sFace(...p[i], 58), {
                w: 7,
                q: S.q("a", 0.5, 0.6 + k * 0.12),
                id: "m" + k,
                col: P.ink,
              }),
            );
            C.forEach((c, i) =>
              S.block("group " + "AB"[i], ...c, 210, 96, {
                col: [P.orange, P.blue][i],
                q: S.q("a", 0.5, 0.1 + i * 0.2),
                size: 42,
              }),
            );
            p.forEach((q, i) =>
              S.face(["ana", "ben", "cal", "dia", "eli"][i], ...q, 58 * S.back(S.q("a", 0.5, 0.3 + i * 0.12))),
            );
            S.pill("30%", 230, 300, { size: 38, fill: P.ink, q: S.q("b", 0.4, 0.4) });
            S.pill("40%", 990, 300, { size: 38, fill: P.ink, q: S.q("b", 0.4, 0.7) });
            S.link(S.sFace(...p[1], 58), S.sFace(...p[2], 58), { w: 13, col: P.mp, q: S.q("c", 0.5, 1) });
            S.pill("1 − 0.7 × 0.6 = 0.58", 560, 755, { size: 42, fill: P.mp, q: S.q("c", 0.5, 4) });
          },
        },
        {
          name: "How strongly?",
          bg: "lilac",
          t: "You can belong *a little*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "membership strength F", "how strongly each person belongs to each group"]],
          say: [
            "Membership is not only yes or no. [a]You may be at the heart of one group, and at the edge of another. [w1]So we give each person a list of numbers, called {*F*|F}. One number per community. [b]Zero means: not a member. A bigger number means: a stronger one.",
            "[c]Look at these three people. The first one is strong in community two. The second one is mostly in community four. The third one is very strong in community two.",
          ],
          draw(S) {
            const { P } = S,
              R = [
                [0, 1.2, 0, 0.2],
                [0.5, 0, 0, 0.8],
                [0, 1.8, 1, 0],
              ],
              hl = S.q("c", 0.5, 1);
            ["1", "2", "3", "4"].forEach((t, j) =>
              S.pill("group " + t, 480 + j * 210, 265, { size: 32, fill: P.ink, q: S.q("a", 0.4, 2 + j * 0.1) }),
            );
            R.forEach((r, i) => {
              const y = 370 + i * 145;
              S.face(["ana", "ben", "cal"][i], 240, y, 58 * S.back(S.q("a", 0.5, 0.3 + i * 0.15)));
              r.forEach((v, j) => {
                const q = S.q("a", 0.5, 2.4 + i * 0.2 + j * 0.08);
                S.circ(
                  480 + j * 210,
                  y,
                  (24 + v * 20) * S.back(q),
                  v ? S.mix(P.yellow, P.orange, S.cl(v / 1.8)) : "#EFEAF6",
                  P.ink,
                  5,
                );
                S.txt(String(v), 480 + j * 210, y + 2, {
                  size: (v ? 34 : 26) * q + 0.1,
                  f: S.F.h,
                  col: v > 1.1 ? P.white : P.ink,
                });
              });
            });
          },
        },
        {
          name: "From groups to a link",
          bg: "blue",
          t: "The chance of *a link*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["c", "link probability", "the chance that two people are linked"]],
          say: [
            "How likely is a link between two people? [a]First take the dot product: multiply their numbers, group by group, and add. It is large when they share strong groups. [b]Then e to the minus that number shrinks toward zero. [c]One minus it is a chance, between zero and one.",
            "[d]Ana and Ben share only a little: the product is zero point one six, so the chance is fifteen percent. Ana and Cal: two point one six, and eighty eight percent. Ben and Cal share nothing, so zero. In practice, such pairs still get a tiny chance, because strangers do meet sometimes.",
          ],
          draw(S) {
            const { P } = S,
              u = S.q("d", 0.7);
            S.read("p", {
              x: 740,
              y: S.lerp(440, 325, u),
              z: S.lerp(165, 115, u),
              ly: S.lerp(660, 450, u),
              cols: { 1: P.mo, 3: P.ink, 4: P.ml, 5: P.mb },
              st: [
                ["a", [5], "how much do they share?", P.blue],
                ["b", [4], "it shrinks toward zero", P.ml],
                ["c", [1, 3], "a chance from 0 to 1", P.orange],
                ["d", null],
              ],
            });
            if (S.on("d"))
              [
                ["ana", "ben", "0.16", "15%", 0.3],
                ["ana", "cal", "2.16", "88%", 6.5],
                ["ben", "cal", "0", "0%", 10],
              ].forEach(([a, b, x, p, d], i) => {
                const y = 465 + i * 118;
                S.face(a, 260, y, 46 * S.back(S.q("d", 0.4, d)));
                S.face(b, 400, y, 46 * S.back(S.q("d", 0.4, d + 0.1)));
                S.lab("product " + x, 680, y, { size: 42, q: S.q("d", 0.4, d + 1.4) });
                S.pill(p, 960, y, { size: 50, fill: [P.yellow, P.orange, P.mg][i], q: S.q("d", 0.5, d + 3) });
              });
          },
        },
        {
          name: "Now run it backward",
          bg: "pink",
          t: "Now run it *backward*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "maximum likelihood", "pick the numbers that make what we see most likely"],
            ["w2", "BigCLAM", "finds overlapping groups by learning the strengths F"],
          ],
          say: [
            "Now comes the turn. In real life, we see the graph, but not the groups. [a]So we ask: which memberships would most likely produce exactly this graph? [w1]This is called maximum likelihood.",
            "[b]Start with random numbers, and improve them, step by step. If two people are linked, they should share more. If they are not linked, they should share less. [c]In the end, the strong numbers show the groups. [w2]This method is called BigCLAM.",
          ],
          draw(S) {
            const { P } = S,
              B = S.sBox(300, 470, 300, 270, 6),
              M = S.sBox(1110, 470, 330, 270, 6),
              t = S.io(S.e("b", 1) / 5);
            S.at(
              300,
              470,
              () => {
                S.rr(-150, -135, 300, 270, 28);
                S.fill("#EEF6FF", P.ink, 6);
                const N = [
                  [-90, -70],
                  [-95, 40],
                  [0, -10],
                  [90, -60],
                  [95, 55],
                ];
                [
                  [0, 1],
                  [0, 2],
                  [1, 2],
                  [2, 3],
                  [2, 4],
                  [3, 4],
                ].forEach(([a, b]) => S.link(S.sC(...N[a], 24, 5), S.sC(...N[b], 24, 5), { w: 6 }));
                N.forEach((n) => S.circ(...n, 24, P.sky, P.ink, 5));
              },
              { k: S.back(S.q(1, 0.5, 0.5)) },
            );
            S.lab("the graph we see", 300, 650, { size: 36, col: P.mg, q: S.q(1, 0.4, 1) });
            S.link({ ...B, rad: 28 }, { ...M, rad: 28 }, { arrow: 1, w: 12, col: P.orange, q: S.q("a", 0.6, 1) });
            S.pill("most likely?", 700, 400, { size: 40, fill: P.ink, q: S.q("a", 0.5, 1.6) });
            S.at(
              1110,
              470,
              () => {
                S.rr(-165, -135, 330, 270, 28);
                S.fill("#FFF3E0", P.ink, 6);
                const end = [
                    [1, 0],
                    [1, 0],
                    [1, 1],
                    [0, 1],
                    [0, 1],
                  ],
                  st = [
                    [0.4, 0.5],
                    [0.6, 0.3],
                    [0.3, 0.6],
                    [0.5, 0.4],
                    [0.6, 0.5],
                  ];
                end.forEach((r, i) =>
                  r.forEach((v, j) => {
                    const z = S.lerp(st[i][j], v, t);
                    S.circ(
                      -112 + i * 56,
                      -55 + j * 100,
                      8 + z * 17,
                      z > 0.05 ? [P.orange, P.blue][j] : "#E7E0F0",
                      P.ink,
                      4,
                    );
                  }),
                );
              },
              { k: S.back(S.q("a", 0.5, 1.4)) },
            );
            S.lab("the hidden groups", 1110, 650, { size: 36, col: P.mg, q: S.q("a", 0.4, 1.8) });
          },
        },
        {
          name: "The goal in symbols",
          bg: "blue",
          t: "The goal, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["w1", "log-likelihood", "the logarithm of the chance of seeing this graph"],
            ["w2", "gradient ascent", "walking uphill in small steps, to make a number larger"],
          ],
          say: [
            "[w1]In symbols, there are two parts. [a]For all pairs with an edge, the chance of a link should be high. [b]For all pairs without an edge, the product should be small, so we subtract it. We make the whole thing as large as possible, [w2]by walking uphill.",
            "[c]One trick makes it fast. Most pairs have no edge, and that would be a huge sum. But it is the sum over everybody, minus the few neighbors, minus yourself. The sum over everybody we compute once, and keep up to date.",
          ],
          draw(S) {
            const { P } = S;
            S.read("l", {
              x: 790,
              y: 430,
              z: 100,
              a: 125,
              b: 1470,
              ly: 645,
              cols: { 1: P.mp, 3: P.mb, 4: P.mb, 5: P.mo, 6: P.mo },
              st: [
                ["a", [3, 4], "linked: a high chance", P.blue],
                ["b", [5, 6], "not linked: share little", P.orange],
                ["c", null, "everybody − neighbors − myself", P.ink],
              ],
            });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Real groups overlap, so give everyone a strength for each group",
            "The more two people share, the more likely a link",
            "Then find the strengths that best explain the graph",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Real groups overlap, so give everyone a strength for each group. [b]The more two people share, the more likely they are linked. [c]Then find the strengths that best explain the graph that you see.",
          ],
        },
      ],
    };
  })(),
);
