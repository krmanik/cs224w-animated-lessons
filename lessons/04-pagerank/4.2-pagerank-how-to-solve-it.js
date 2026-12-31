LESSON(
  (() => {
    const G = { A: [250, 370, "News", "page"], B: [500, 640, "Blog", "page"], C: [750, 370, "Shop", "page"] },
      E = "A>B A>C B>C C>A",
      BAR = { A: "#3F6BFF", B: "#FFC933", C: "#FF8FB3" },
      K = ["A", "B", "C"];
    const mul = (M, r) => M.map((q) => q.reduce((a, v, i) => a + v * r[i], 0)),
      run = (M, n) => {
        const o = [[1 / 3, 1 / 3, 1 / 3]];
        for (let i = 0; i < n; i++) o.push(mul(M, o[i]));
        return o;
      };
    const M0 = [
        [0, 0, 1],
        [0.5, 0, 0],
        [0.5, 1, 0],
      ],
      MD = [
        [0, 0, 0],
        [0.5, 0, 0],
        [0.5, 1, 0],
      ],
      MT = [
        [0, 0, 0],
        [0.5, 0, 0],
        [0.5, 1, 1],
      ],
      J = [
        [1, 1, 1],
        [1, 1, 1],
        [1, 1, 1],
      ].map((r) => r.map(() => 0.2 / 3)),
      MG = MT.map((r, i) => r.map((v, j) => 0.8 * v + J[i][j]));
    const R0 = run(M0, 14),
      RD = run(MD, 4),
      RT = run(MT, 4),
      RG = run(MG, 30);
    // scores that move from round to round, as numbers in the pages and as bars
    const show = (S, R, step, o = {}) => {
      const i = Math.max(0, Math.min(R.length - 2, Math.floor(step))),
        f = S.io(Math.max(0, Math.min(1, step - i))),
        v = K.map((_, j) => S.lerp(R[i][j], R[i + 1][j], f));
      K.forEach((k, j) =>
        S.bar(1090 + j * 140, o.y || 640, 100, o.h || 400, v[j], {
          fill: BAR[k],
          label: G[k][2],
          val: v[j].toFixed(2),
        }),
      );
      S.poly(
        [
          [1010, (o.y || 640) + 2],
          [1450, (o.y || 640) + 2],
        ],
        { w: 6 },
      );
      return v;
    };
    return {
      id: "4.2",
      tex: {
        G: "\\t1{G}\\;\\t2{=}\\;\\t3{\\beta\\,M}\\;\\t4{+}\\;\\t5{(1-\\beta)}\\,\\t6{\\Big[\\frac{1}{N}\\Big]}",

        e: "\\t1{\\text{change}}\\;\\t2{=}\\;\\mathop{\\t3{\\sum}}\\limits_{\\t3{j}}\\;\\t4{\\big|}\\,\\t5{r_j^{\\,\\text{new}}}\\t4{-}\\t6{r_j^{\\,\\text{old}}}\\t4{\\big|}\\;\\t7{<\\,\\varepsilon}",
        p: "\\t1{r_j}\\,\\t2{=}\\mathop{\\t3{\\sum}}\\limits_{\\t3{i\\rightarrow j}}\\t4{\\beta}\\,\\t5{\\frac{r_i}{d_i}}\\;\\t6{+}\\;\\t7{(1-\\beta)}\\,\\t8{\\frac{1}{N}}",
      },
      symbols: [
        { tex: "r_j", col: "#E0480E", say: "r sub j", mean: "the score of page j" },
        {
          tex: "\\beta",
          col: "#D42A68",
          say: "beta",
          mean: "the chance that the surfer follows a link. Usually 0.8 to 0.9",
        },
        {
          tex: "1-\\beta",
          col: "#2456F5",
          say: "one minus beta",
          mean: "the chance that the surfer jumps to a random page",
        },
        { tex: "N", col: "#2456F5", say: "N", mean: "how many pages there are" },
        { tex: "\\varepsilon", col: "#7A45E6", say: "epsilon", mean: "a tiny number: small enough to stop" },
        { tex: "G", col: "#2A2140", say: "G", mean: "the Google matrix: the links and the jumps in one table" },
        {
          tex: "M",
          col: "#7A45E6",
          say: "M",
          mean: "the table of shares: each column says where a page sends its score",
        },
      ],
      scenes: [
        {
          name: "How to solve it",
          bg: "orange",
          open: { n: "4.2", t: "Solving|*PageRank*", sub: "What goes wrong, and one clever fix", size: 122 },
          dot: [1000, 715, 0.85],
          chips: [["a", "power iteration", "guess the scores, improve them, and repeat until they settle"]],
          say: [
            "In the last lesson, we found the PageRank scores by guessing and improving. [a]That method is called power iteration.",
            "Today: when do we stop? [b]What can go wrong on the real web? And how did Google fix it?",
          ],
          draw(S) {
            const { P } = S;
            ["guess", "improve", "repeat"].forEach((t, i) => {
              const a = -S.PI / 2 + (i * S.PI * 2) / 3,
                x = 1270 + Math.cos(a) * 200,
                y = 430 + Math.sin(a) * 180;
              const n = a + (S.PI * 2) / 3;
              const A = { x, y, w: 230, h: 92, rad: 46 },
                B = { x: 1270 + Math.cos(n) * 200, y: 430 + Math.sin(n) * 180, w: 230, h: 92, rad: 46 };
              S.link(A, B, { arrow: 1, w: 9, bend: -0.25, col: P.cream, q: S.q("a", 0.6, 0.3 + i * 0.4) });
            });
            ["guess", "improve", "repeat"].forEach((t, i) => {
              const a = -S.PI / 2 + (i * S.PI * 2) / 3;
              S.pill(t, 1270 + Math.cos(a) * 200, 430 + Math.sin(a) * 180, {
                size: 50,
                fill: [P.yellow, P.pink, P.lilac][i],
                q: S.q(1, 0.5, 0.8 + i * 0.25),
              });
            });
          },
        },
        {
          name: "When to stop",
          bg: "paper",
          t: [
            [1, "Repeat until *nothing moves*"],
            ["b", "When do we *stop?*"],
          ],
          card: [930, 215, 580, 590],
          dot: [790, 740, 0.62],
          say: [
            "Here is our tiny web again. Every page starts with one third. [a]Each round, the pages pass on their scores. After a while, the numbers barely move.",
            "[b]So we stop when the change is tiny. Even for a huge web, about fifty rounds are usually enough.",
          ],
          draw(S) {
            const st = Math.max(0, S.e("a", 0.6)) / 1.1;
            S.net(G, E, {
              r: 72,
              col: BAR,
              pk:
                st < 9
                  ? E.split(" ").flatMap((e) =>
                      [0, 1, 2, 3, 4, 5, 6].map((i) => [e, "a", 0.6 + i * 1.1, undefined, undefined, 1]),
                    )
                  : [],
            });
            S.fade(S.q(1, 0.5, 0.6), () => show(S, R0, Math.min(13, st), { y: 690, h: 640 }));
            S.pill("round " + Math.min(13, Math.floor(st)), 1230, 275, { size: 38, fill: S.P.ink, q: S.q("a", 0.5) });
          },
        },
        {
          name: "The stop rule",
          bg: "blue",
          t: "The stop rule, *in symbols*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [
            ["b", "L1 norm", "add up the sizes, and ignore the minus signs"],
            ["d", "tolerance ε", "the tiny number that tells us when to stop"],
          ],
          say: [
            "In symbols: [a]take the new score of a page, minus its old score. [b]These bars mean: ignore the minus sign. Only the size counts. [c]Add that up over all the pages. [d]When the total is smaller than a tiny number, called epsilon, stop.",
          ],
          draw(S) {
            const { P } = S;
            S.read("e", {
              x: 800,
              y: 445,
              z: 112,
              a: 125,
              b: 1480,
              ly: 640,
              cols: { 1: P.ink, 3: P.mp, 5: P.mo, 6: P.mb, 7: P.ml },
              st: [
                ["a", [5, 6], "new minus old", P.orange],
                ["b", [4], "only the size counts", P.ink],
                ["c", [3], "over all pages", P.mp],
                ["d", [7], "tiny: stop", P.ml],
              ],
            });
          },
        },
        {
          name: "Trouble 1: dead ends",
          bg: "yellow",
          t: "Trouble 1: a *dead end*",
          card: [90, 205, 1420, 610],
          dot: [870, 725, 0.6],
          chips: [["w1", "dead end", "a page with no links at all. Score leaks away there"]],
          say: [
            "Now the trouble. Suppose Shop has no links at all. [a]It receives score, but never passes any on. [w1]This is a dead end.",
            "[b]Watch the numbers. The total was one. After one round, it is zero point six seven. [c]After two rounds, zero point one seven. [d]And then nothing. All of the score has leaked away.",
          ],
          draw(S) {
            const { P } = S,
              st = S.q("b", 1.2, 0.5) + S.q("c", 1.2, 0.3) + S.q("d", 1.2, 0.3);
            S.net(G, "A>B A>C B>C", {
              r: 72,
              col: BAR,
              x: -10,
              y: 15,
              ring: { C: [P.orange, S.win("a", null)] },
              pk: [
                ["A>B", "b", 0.4],
                ["A>C", "b", 0.4],
                ["B>C", "b", 0.4],
                ["B>C", "c", 0.2],
              ],
            });
            S.pill("no way out", 760, 520, { size: 38, q: S.q("a", 0.5, 0.4) });
            const v = show(S, RD, st, { y: 700, h: 560 });
            S.pill("total " + (v[0] + v[1] + v[2]).toFixed(2), 1230, 290, { size: 44, fill: P.ink, q: S.q("b", 0.5) });
          },
        },
        {
          name: "Trouble 2: spider traps",
          bg: "pink",
          t: "Trouble 2: a *spider trap*",
          card: [90, 205, 1420, 610],
          dot: [890, 730, 0.6],
          chips: [["w1", "spider trap", "a group of pages with no links out of the group. It swallows all the score"]],
          say: [
            "Second trouble. Suppose Shop links only to itself. [a]Score comes in, and goes round and round, but never comes out. [w1]This is called a spider trap.",
            "[b]After one round, Shop has zero point eight three. [c]After two, it has everything. News and Blog have nothing. The scores add up to one, but they tell us nothing about the web.",
          ],
          draw(S) {
            const { P } = S,
              st = S.q("b", 1.2, 0.4) + S.q("c", 1.2, 0.3);
            S.poly(S.curve([800, 325], [815, 425], -1.35), { w: 9, col: P.orange, q: S.q(1, 0.8, 1) });
            S.head(S.curve([800, 325], [832, 422], -1.35), S.q(1, 0.8, 1), P.orange, 9);
            S.net(G, "A>B A>C B>C", {
              r: 72,
              col: BAR,
              x: -30,
              y: 15,
              ring: { C: [P.orange, S.win("a", null)] },
              pk: [
                ["A>B", "b", 0.3],
                ["A>C", "b", 0.3],
                ["B>C", "b", 0.3],
                ["B>C", "c", 0.2],
              ],
            });
            S.pill("round and round", 745, 520, { size: 38, q: S.q("a", 0.5, 0.6) });
            show(S, RT, st, { y: 710, h: 400 });
          },
        },
        {
          name: "The fix: jump!",
          bg: "lilac",
          t: "The fix: now and then, *jump*",
          card: [90, 205, 1420, 610],
          dot: [890, 730, 0.6],
          bub: {},
          chips: [["w1", "teleport", "jump to a random page instead of following a link"]],
          say: [
            "The fix is simple. Our random surfer gets bored. [a]Most of the time, the surfer follows a link. [b]But now and then, the surfer jumps to any page at all, picked at random. [w1]This is called teleporting.",
            "Now a trap cannot hold the surfer forever. And from a dead end, the surfer always jumps.",
            "[c]Here is the trap again, now with jumps. News gets zero point zero seven, Blog zero point zero nine, and Shop zero point eight four. Shop still wins, but every page keeps some score.",
          ],
          draw(S) {
            const { P } = S,
              j = S.q("b", 0.6, 0.3);
            S.poly(S.curve([800, 325], [815, 425], -1.35), { w: 9, q: S.q(1, 0.5, 0.6) });
            S.head(S.curve([800, 325], [832, 422], -1.35), S.q(1, 0.5, 0.6), P.ink, 9);
            const g = (a, b, bend) =>
              S.link(S.sPage(G[a][0] - 30, G[a][1] + 15, 172), S.sPage(G[b][0] - 30, G[b][1] + 15, 172), {
                q: j,
                dash: [3, 20],
                w: 9,
                col: P.orange,
                arrow: 1,
                bend,
              });
            g("C", "A", 0.24);
            g("C", "B", 0.35);
            S.net(G, "A>B A>C B>C", {
              r: 72,
              col: BAR,
              x: -30,
              y: 15,
              pk: [
                ["A>B", "a", 0.6],
                ["B>C", "a", 2],
              ],
            });
            S.show(1, "c", () => {
              S.pill("80%: follow a link", 1220, 400, { size: 42, fill: P.ink, q: S.q("a", 0.5, 0.4) });
              S.pill("20%: jump anywhere", 1220, 510, { size: 42, q: S.q("b", 0.5, 0.6) });
            });
            if (S.on("c"))
              S.fade(S.q("c", 0.6, 0.4), () => show(S, RG, Math.max(0, S.e("c", 1)) * 7, { y: 710, h: 400 }));
          },
        },
        {
          name: "The famous formula",
          bg: "blue",
          t: "The famous *formula*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["b", "damping factor β", "how often the surfer follows a link, usually 0.8 to 0.9"]],
          say: [
            "Here is the famous PageRank formula, as Google published it. It has two parts. [a]The first part is what you know: the shares that arrive over the links. [b]But now they count only beta of the time. Beta is usually between zero point eight and zero point nine.",
            "[c]The second part is the jumps. [d]With chance one minus beta, the surfer jumps, [e]and lands on this page with chance one out of {*N*|N}.",
          ],
          draw(S) {
            const { P } = S;
            S.read("p", {
              x: 795,
              y: 445,
              z: 142,
              a: 125,
              b: 1480,
              cols: { 1: P.mo, 3: P.ml, 4: P.mp, 5: P.mo, 7: P.mb, 8: P.mb },
              st: [
                ["a", [3, 5], "shares from the links", P.orange],
                ["b", [4], "0.8 to 0.9", P.mp],
                ["c", [7, 8], "the jumps", P.blue],
                ["d", [7], "chance of a jump", P.blue],
                ["e", [8], "one of N pages", P.blue],
              ],
            });
          },
        },
        {
          name: "Check one number",
          bg: "yellow",
          t: "Check it *by hand*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          say: [
            "Let us check the score of Blog, with beta equal to zero point eight. [a]Only News links to Blog. News has zero point zero seven, and two links. So the share is about zero point zero three three. [b]Times zero point eight gives zero point zero two seven.",
            "[c]Now the jumps. Zero point two, times one third, is zero point zero six seven. [d]Together, zero point zero nine. That matches.",
            "With beta at zero point eight, the surfer jumps about once every five clicks.",
          ],
          draw(S) {
            const { P } = S;
            const r = (cue, y, t, s, v, c, d) => {
              S.pill(t, 290, y, { size: 42, fill: c, q: S.q(cue === "a" ? 1 : cue, 0.5, cue === "a" ? 1 : d) });
              S.lab(s, 730, y, { size: 64, q: S.q(cue, 0.5, d + 0.6) });
              S.lab(v, 1180, y, { size: 72, col: P.mo, q: S.q(cue === "a" ? "b" : cue, 0.5, cue === "a" ? 1.4 : 2.4) });
            };
            const dy = S.lerp(130, 0, S.q("c", 0.6));
            r("a", 320 + dy, "links", "0.8 × 0.067 ÷ 2 =", "0.027", P.orange, 0.2);
            r("c", 470, "jumps", "0.2 × 1 ÷ 3 =", "0.067", P.blue, 0.2);
            S.rule(180, 565, 1330, 565, { q: S.q("d", 0.5), w: 7 });
            S.lab("Blog", 330, 670, { size: 64, q: S.q("d", 0.5, 0.2) });
            S.pill("0.09", 1180, 670, { size: 76, q: S.q("d", 0.5, 0.8) });
          },
        },
        {
          name: "One matrix for everything",
          bg: "pink",
          t: "One table *for everything*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.62],
          chips: [["m", "Google matrix G", "the links and the jumps, put together in one table"]],
          say: [
            "The links and the jumps fit into one table. It is called the [m]Google matrix, {*G*|G}. [a]Take beta times the old table, {*M*|M}. [b]Then add the jumps. Every entry gets the same small number: one minus beta, divided by {*N*|N}.",
            "[c]Look at the column of News in our trap. A half, times zero point eight, is zero point four. Plus the jump, zero point zero six seven. That gives zero point four six seven.",
            "[d]And a dead end? From there, the surfer always jumps. So its column becomes one third, one third, one third. [e]Now every column adds up to one, and nothing is zero. So power iteration always settles, on one answer.",
          ],
          draw(S) {
            const { P } = S,
              c = S.q("c", 0.7),
              f = (v) => v.toFixed(3),
              T = MG.map((r) => r.map(f)),
              D = MG.map((r) => [f(r[0]), f(r[1]), "0.333"]),
              cu = S.q("d", 0.6, 2.8);
            S.read("G", {
              x: 780,
              y: S.lerp(445, 318, c),
              z: S.lerp(165, 86, c),
              b: 1480,
              cols: { 1: P.ink, 3: P.ml, 5: P.mb, 6: P.mb },
              ly: S.lerp(700, 420, c),
              st: [
                ["a", [3], "the links", P.ml],
                ["b", [5, 6], "the jumps", P.blue],
                ["c", null],
              ],
            });
            if (S.on("c")) {
              const L = ["News", "Blog", "Shop"];
              S.mat(cu > 0.5 ? D : T, 470, 640, 150, 96, {
                at: "c",
                d: 0.3,
                size: 40,
                cl: L,
                rl: L,
                lc: [P.blue, P.yellow, P.pink],
                ls: 30,
                hot: (i, j) => (j === 0 ? S.win(["c", 0.8], "d") : j === 2 ? S.win("d", "e") : 0),
                hcol: (i, j) => (j === 2 ? "#FFB8CC" : P.yellow),
                a: (i, j) => (j === 2 ? Math.abs(cu * 2 - 1) : 1),
              });
              S.show(["c", 1.5], "d", () => {
                S.lab("0.8 × 0.5 = 0.4", 1010, 560, { size: 46, q: S.q("c", 0.5, 3.5) });
                S.lab("0.4 + 0.067 = 0.467", 1010, 650, { size: 46, col: P.mo, q: S.q("c", 0.5, 9) });
              });
              S.show(["d", 0.2], "e", () =>
                S.pill("from a dead end: always jump", 1010, 600, { size: 38, fill: P.pink, q: S.q("d", 0.5, 0.5) }),
              );
              S.pill("every column adds up to 1", 1010, 560, { size: 38, fill: P.ink, q: S.q("e", 0.5, 0.4) });
              S.pill("one clear answer", 1010, 650, { size: 38, fill: P.orange, q: S.q("e", 0.5, 4) });
            }
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Guess, improve, repeat, until the change is tiny",
            "Dead ends leak score away. Spider traps swallow it",
            "The fix: now and then, jump to a random page",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Guess, improve, and repeat, until the change is tiny. [b]Dead ends leak the score away, and spider traps swallow it. [c]The fix is to jump to a random page, now and then. That is the PageRank that Google started with.",
          ],
        },
      ],
    };
  })(),
);
