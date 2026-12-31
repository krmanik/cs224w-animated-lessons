LESSON(
  (() => {
    return {
      id: "14.1",
      tex: {},
      symbols: [
        { tex: "P(k)", col: "#E0480E", say: "P of k", mean: "the share of nodes with k links" },
        {
          tex: "C",
          col: "#7A45E6",
          say: "C",
          mean: "the clustering coefficient: how many of my friends know each other",
        },
        { tex: "h", col: "#2456F5", say: "h", mean: "the average number of steps between two nodes" },
      ],
      scenes: [
        {
          name: "Making graphs",
          bg: "orange",
          open: { n: "14.1", t: "How to|*make a graph*", sub: "And how to tell if it looks real", size: 126 },
          dot: [985, 720, 0.8],
          chips: [["a", "graph generation model", "a recipe that makes new graphs"]],
          say: [
            "Until now, somebody gave us a graph. Today we ask: where do graphs come from? [a]Can we write a recipe that makes new ones, that look just like real ones?",
          ],
          draw(S) {
            const { P } = S,
              n = 11,
              t = S.e("a", 0.3) / 0.35,
              N = [
                [1280, 430],
                [1150, 300],
                [1400, 290],
                [1130, 540],
                [1440, 520],
                [1290, 620],
                [1280, 240],
                [1040, 420],
                [1480, 400],
                [1180, 680],
                [1400, 660],
              ],
              E = [
                [1, 0],
                [2, 0],
                [3, 0],
                [4, 0],
                [5, 0],
                [6, 1],
                [6, 2],
                [7, 1],
                [7, 3],
                [8, 2],
                [8, 4],
                [9, 3],
                [9, 5],
                [10, 4],
                [10, 5],
              ],
              q = (i) => S.cl((S.on("a") ? t : 0) - i + 2);
            E.forEach(([a, b], i) =>
              S.link(S.sC(...N[a], 42, 6), S.sC(...N[b], 42, 6), {
                w: 8,
                col: P.cream,
                q: a < 2 ? S.q(1, 0.4, 0.9) : S.cl((q(a) - 0.4) * 1.8),
                id: "e" + i,
              }),
            );
            N.forEach((p, i) =>
              S.circ(
                ...p,
                42 * S.back(i < 2 ? S.q(1, 0.4, 0.5 + i * 0.2) : q(i)),
                [P.yellow, P.pink, P.sky, P.lilac][i % 4],
                P.ink,
                6,
              ),
            );
          },
        },
        {
          name: "Why make graphs?",
          bg: "yellow",
          t: "Why *make* graphs?",
          dot: [800, 790, 0.5],
          say: [
            "Why would you want that? [a]To understand: a good recipe explains how a network grows. [b]To predict: what will it look like next year? [c]To simulate: test your ideas on many made up networks. [d]And to spot something odd: a graph that no recipe would make deserves a second look.",
          ],
          draw(S) {
            const { P } = S;
            S.side(
              [
                ["a", "understand", "", P.white, () => S.ico("chip", 0, 0, 74)],
                ["b", "predict", "", P.white, () => S.ico("clock", 0, 0, 74)],
                ["c", "simulate", "", P.white, () => S.ico("dice", 0, 0, 74)],
                [
                  "d",
                  "spot the odd",
                  "",
                  P.white,
                  () => {
                    [
                      [-70, -50],
                      [0, -50],
                      [70, -50],
                      [-70, 40],
                      [70, 40],
                    ].forEach((p) => S.circ(...p, 26, P.sky, P.ink, 5));
                    S.circ(0, 40, 30, P.orange, P.ink, 5);
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 235, h: 440, ts: 40 },
            );
          },
        },
        {
          name: "What does real look like?",
          bg: "paper",
          t: [[1, "Four things to *measure*"]],
          dot: [1410, 700, 0.75],
          chips: [
            ["a", "degree distribution", "the share of nodes that have k links"],
            ["b", "clustering coefficient", "the share of a node's friend pairs that are linked"],
            ["w1", "breadth-first search", "spread outward from a node, neighbor by neighbor"],
            ["w2", "diameter", "the longest of all shortest ways"],
          ],
          say: [
            "First, we need to know what real graphs look like. We measure four things. Here they are, on a tiny graph.",
            "[a]One: the degrees. How many nodes have one link, two links, three links? [b]Two: the clustering. How many of my friends know each other? For the node in the middle, one pair out of three. That is one third.",
            "[c]Three: the pieces. Can you reach everyone? How big is the biggest piece? To find out, start at one node, and spread outward, neighbor by neighbor. [w1]That is a breadth first search. [d]Four: the distance. How many steps from one node to another, on average? Here, it is one point three three. The longest distance of all [w2]is called the diameter.",
          ],
          draw(S) {
            const { P } = S,
              N = { a: [250, 330, ""], b: [250, 650, ""], c: [470, 490, ""], d: [720, 490, ""] };
            const b = S.win("b", "c"),
              c = S.win("c", "d"),
              d = S.win("d", null);
            S.net(N, "a-b a-c b-c c-d", {
              r: 62,
              col: (k) => S.mix(S.mix(k === "c" ? P.orange : P.yellow, P.yellow, 0), P.sky, c),
              txt: {
                a: [
                  [1, ""],
                  ["a", "2"],
                  ["b", ""],
                ],
                b: [
                  [1, ""],
                  ["a", "2"],
                  ["b", ""],
                ],
                c: [
                  [1, ""],
                  ["a", "3"],
                  ["b", "1/3"],
                  ["c", ""],
                ],
                d: [
                  [1, ""],
                  ["a", "1"],
                  ["b", ""],
                ],
              },
              size: 46,
              hl: { "a-b": b, "c-d": d, "a-c": d },
              hc: { "a-b": P.orange, "c-d": P.blue, "a-c": P.blue },
              pk: [
                ["d-c", "d", 0.8, undefined, P.blue],
                ["c-a", "d", 1.8, undefined, P.blue],
              ],
            });
            S.list(
              [
                ["a", "degrees", P.ink, 0.4],
                ["b", "clustering", P.orange, 0.4],
                ["c", "the biggest piece", P.blue, 0.4],
                ["d", "distance", P.ml, 0.4],
              ],
              1150,
              290,
              { dy: 105, size: 44 },
            );
          },
        },
        {
          name: "A real one: MSN Messenger",
          bg: "blue",
          t: "A real one: *MSN Messenger*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "hub", "a node with very many links"],
            ["c", "giant component", "one piece that holds most of the nodes"],
          ],
          say: [
            "Now a real network. In one month, one hundred eighty million people chatted on MSN Messenger. They made one point three billion links.",
            "[a]The degrees are very uneven. The average is about fourteen, but most people have only a few contacts, [w1]and a few have a lot. [b]The clustering is zero point one one. That is high for such a huge network.",
            "[c]Ninety nine percent of the people are in one single piece. [d]And any two of them are only about six point six steps apart.",
          ],
          draw(S) {
            const { P } = S;
            const pl = S.plane(170, 300, 520, 390, { q: S.q(1, 0.5, 2) });
            S.poly(
              [...Array(50).keys()].map((i) => {
                const u = i / 49;
                return pl(0.02 + u * 0.93, 0.94 * Math.exp(-u * 7) + 0.03);
              }),
              { col: P.orange, w: 13, q: S.q("a", 1, 0.4) },
            );
            S.lab("number of contacts", 430, 735, { size: 34, col: P.mg, q: S.q("a", 0.4, 0.6) });
            S.lab("people", 255, 275, { size: 34, col: P.mg, q: S.q("a", 0.4, 0.6) });
            S.list(
              [
                ["a", "average degree 14.4", P.orange, 1.6],
                ["b", "clustering 0.11", P.ml, 0.6],
                ["c", "biggest piece 99%", P.blue, 0.6],
                ["d", "6.6 steps apart", P.ink, 0.8],
              ],
              1090,
              290,
              { dy: 100, size: 44 },
            );
          },
        },
        {
          name: "Small world",
          bg: "pink",
          t: "It is a *small world*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [["w1", "small world", "a huge network where everybody is only a few steps apart"]],
          say: [
            "[w1]Six steps, in a network with a hundred and eighty million people! [a]Start from one person. In the first step, you reach ten people. In the second, about eighty more. [b]After five steps, it is over three million. After seven, more than half of everybody.",
            "So what is typical, and what is special? To know that, we need a recipe to compare with. That is the next lesson.",
          ],
          draw(S) {
            const { P } = S;
            const V = [
                ["1", 10, "10"],
                ["2", 78, "78"],
                ["5", 3299252, "3.3 M"],
                ["6", 28395849, "28 M"],
                ["7", 79059497, "79 M"],
                ["8", 52995778, "53 M"],
                ["9", 10321008, "10 M"],
              ],
              M = 79059497;
            S.poly(
              [
                [170, 680],
                [1190, 680],
              ],
              { w: 6, q: S.q(1, 0.5, 0.5) },
            );
            V.forEach(([k, v, l], i) => {
              const q = i < 2 ? S.q("a", 0.6, 2 + i * 3) : S.q("b", 0.6, 0.6 + (i - 2) * 0.6),
                h = Math.max(8, (340 * v) / M);
              if (q > 0)
                S.bar(240 + i * 145, 680, 96, 340, (h / 340) * q, {
                  fill: [P.yellow, P.yellow, P.orange, P.orange, P.mp, P.orange, P.orange][i],
                  val: l,
                  label: k,
                });
            });
            S.lab("steps away", 690, 765, { size: 36, col: P.mg, q: S.q("a", 0.4, 0.6) });
            S.lab("new people reached", 420, 265, { size: 36, col: P.mg, q: S.q("a", 0.4, 0.6) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "A good recipe explains a network and can make new ones",
            "Measure four things: degrees, clustering, the biggest piece, the distance",
            "Real networks: uneven degrees, high clustering, short distances",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]A good recipe explains a network, and can make new ones. [b]We measure four things: the degrees, the clustering, the biggest piece, and the distance. [c]Real networks have uneven degrees, high clustering, and short distances.",
          ],
        },
      ],
    };
  })(),
);
