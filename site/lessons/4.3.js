(window.BUILD=window.BUILD||{})["4.3"]={"say":["You just bought a cup. What should the shop show you next?","PageRank tells us what is popular with everyone. But we want what is close to this cup. One small change is enough.","Draw the shop as a graph. Things on top, people below, and an edge for every purchase. Our cup is Q.","Two people bought the cup. Both of them also bought the music. So the music feels very close to the cup. The film is further away, and the book is even further.","We need a score that sees this. It should like short ways, and it should like many ways.","Remember the random surfer, who sometimes jumps. The trick is to change where the surfer may land.","In normal PageRank, on any node at all. That measures who is important overall.","In personalized PageRank, only on a chosen set of nodes, called *S*. That measures who is close to the set.","And if the set is one single node, the surfer always jumps back to it. This is called a random walk with restarts.","The nicest part: you do not need any big matrix. Just walk, and count.","Start at the cup. Hop to a random person who bought it. Then hop to a random thing that this person bought. Add one to its count.","Half of the time, go back to the cup, and start again. Otherwise, walk on from where you are.","After thousands of hops, look at the counts. The cup and the music are far ahead. The film gets about six percent, and the book about one. So we recommend the music.","Why does this one score work so well? It counts many ways, not only the shortest. It counts direct ways and roundabout ways. And it splits the score at busy nodes, so a node that links to everything does not win by itself.","Pinterest used this kind of walk to recommend pins to its users.","Three things to remember. PageRank jumps anywhere, so it finds what is important. Jump only to a chosen set, or to one node, and it finds what is close. In practice, just walk, restart often, and count the visits."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.3966],["b",1,0.4261]],"g1":1},{"g0":2,"cues":[["w1",2,0.26],["a",2,0.87],["b",3,0],["c",3,0.3937],["w2",4,0],["d",4,0.3636]],"g1":4},{"g0":5,"cues":[["a",6,0],["b",7,0],["w1",7,0.2476],["c",8,0],["w2",8,0.6228]],"g1":8},{"g0":9,"cues":[["a",10,0],["b",11,0],["c",12,0],["d",12,0.8424]],"g1":12},{"g0":13,"cues":[["a",13,0.1712],["b",13,0.3694],["c",13,0.5631],["d",14,0]],"g1":14},{"g0":15,"cues":[["a",15,0.1221],["b",15,0.385],["c",15,0.7183]],"g1":15}],"glyphs":["M399 -80Q399 -47 400 -30T402 -11V-7L387 -11Q341 -22 303 -22Q208 -22 138 35T51 201Q50 209 50 244Q50 346 98 438T227 601Q351 704 476 704Q514 704 524 703Q621 689 680 617T740 435Q740 255 592 107Q529 47 461 16L444 8V3Q444 2 449 -24T470 -66T516 -82Q551 -82 583 -60T625 -3Q631 11 638 11Q647 11 649 2Q649 -6 639 -34T611 -100T557 -165T481 -194Q399 -194 399 -87V-80ZM636 468Q636 523 621 564T580 625T530 655T477 665Q429 665 379 640Q277 591 215 464T153 216Q153 110 207 59Q231 38 236 38V46Q236 86 269 120T347 155Q372 155 390 144T417 114T429 82T435 55L448 64Q512 108 557 185T619 334T636 468ZM314 18Q362 18 404 39L403 49Q399 104 366 115Q354 117 347 117Q344 117 341 117T337 118Q317 118 296 98T274 52Q274 18 314 18Z","M308 24Q367 24 416 76T466 197Q466 260 414 284Q308 311 278 321T236 341Q176 383 176 462Q176 523 208 573T273 648Q302 673 343 688T407 704H418H425Q521 704 564 640Q565 640 577 653T603 682T623 704Q624 704 627 704T632 705Q645 705 645 698T617 577T585 459T569 456Q549 456 549 465Q549 471 550 475Q550 478 551 494T553 520Q553 554 544 579T526 616T501 641Q465 662 419 662Q362 662 313 616T263 510Q263 480 278 458T319 427Q323 425 389 408T456 390Q490 379 522 342T554 242Q554 216 546 186Q541 164 528 137T492 78T426 18T332 -20Q320 -22 298 -22Q199 -22 144 33L134 44L106 13Q83 -14 78 -18T65 -22Q52 -22 52 -14Q52 -11 110 221Q112 227 130 227H143Q149 221 149 216Q149 214 148 207T144 186T142 153Q144 114 160 87T203 47T255 29T308 24Z","M34 156Q34 270 120 356T309 442Q379 442 421 402T478 304Q484 275 485 237V208Q534 282 560 374Q564 388 566 390T582 393Q603 393 603 385Q603 376 594 346T558 261T497 161L486 147L487 123Q489 67 495 47T514 26Q528 28 540 37T557 60Q559 67 562 68T577 70Q597 70 597 62Q597 56 591 43Q579 19 556 5T512 -10H505Q438 -10 414 62L411 69L400 61Q390 53 370 41T325 18T267 -2T203 -11Q124 -11 79 39T34 156ZM208 26Q257 26 306 47T379 90L403 112Q401 255 396 290Q382 405 304 405Q235 405 183 332Q156 292 139 224T121 120Q121 71 146 49T208 26Z"],"math":{"$0":{"w":0.791,"h":0.704,"d":0.194,"p":[[0,1,1,0,0,0,0,0,740]],"b":{"0":[50,-194,740,704],"all":[50,-194,740,704]}},"$1":{"w":0.645,"h":0.705,"d":0.022,"p":[[1,1,1,0,0,0,0,0,645]],"b":{"0":[52,-22,645,705],"all":[52,-22,645,705]}},"$2":{"w":0.64,"h":0.442,"d":0.011,"p":[[2,1,1,0,0,0,0,0,603]],"b":{"0":[34,-11,603,442],"all":[34,-11,603,442]}}},"symbols":[{"m":"$0","say":"Q","mean":"the query: the item we start from","col":"#E0480E"},{"m":"$1","say":"S","mean":"the set of nodes the surfer may jump back to","col":"#7A45E6"},{"m":"$2","say":"alpha","mean":"the chance of going back to the start after a visit","col":"#2456F5"}],"words":[{"word":"recommendation","mean":"showing people things they may like"},{"word":"bipartite graph","mean":"two sets of nodes, and edges only between the sets"},{"word":"proximity","mean":"how close two nodes are, counting all the ways between them"},{"word":"personalized PageRank","mean":"PageRank with jumps only to a chosen set of nodes"},{"word":"teleport set S","mean":"the nodes where the surfer may land after a jump"},{"word":"random walk with restarts","mean":"always jump back to one single node"}]};
LESSON(
  (() => {
    const G = {
        Q: [250, 350, "cup"],
        P: [520, 350, "music"],
        R: [790, 350, "film"],
        T: [1060, 350, "book"],
        u1: [300, 650, "ana", "face"],
        u2: [500, 650, "ben", "face"],
        u3: [720, 650, "cal", "face"],
        u4: [960, 650, "dia", "face"],
      },
      E = "Q-u1 Q-u2 P-u1 P-u2 P-u3 R-u3 R-u4 T-u4",
      C = { Q: "#FF6B35", P: "#FFC933", R: "#A5DAFF", T: "#B69CFF" };
    // a real random walk with restarts, half of the time back to Q. The picture shows exactly these visits.
    const NB = {};
    E.split(" ").forEach((e) => {
      const [a, b] = e.split("-");
      (NB[a] ??= []).push(b);
      (NB[b] ??= []).push(a);
    });
    const rnd = ((s) => () => {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    })(58);
    const TR = [],
      CN = [{ Q: 0, P: 0, R: 0, T: 0 }];
    {
      let at = "Q";
      for (let i = 0; i < 4000; i++) {
        const u = NB[at][Math.floor(rnd() * NB[at].length)],
          b = NB[u][Math.floor(rnd() * NB[u].length)];
        TR.push([at, u, b]);
        CN.push({ ...CN[i], [b]: CN[i][b] + 1 });
        at = rnd() < 0.5 ? "Q" : b;
      }
    }
    return {
      id: "4.3",
      symbols: [
        { tex: "Q", col: "#E0480E", say: "Q", mean: "the query: the item we start from" },
        { tex: "S", col: "#7A45E6", say: "S", mean: "the set of nodes the surfer may jump back to" },
        { tex: "\\alpha", col: "#2456F5", say: "alpha", mean: "the chance of going back to the start after a visit" },
      ],
      tex: {},
      scenes: [
        {
          name: "What else will you like?",
          bg: "blue",
          open: {
            n: "4.3",
            t: "Walks that|*restart*",
            sub: "One small change turns PageRank into a recommender",
            size: 118,
          },
          dot: [890, 745, 0.68],
          chips: [["a", "recommendation", "showing people things they may like"]],
          say: [
            "You just bought a cup. [a]What should the shop show you next?",
            "PageRank tells us what is popular with everyone. [b]But we want what is close to this cup. One small change is enough.",
          ],
          draw(S) {
            const { P } = S;
            const c = S.sC(1250, 300, 110, 6);
            ["music", "film", "book"].forEach((k, i) => {
              const b = S.sC(1070 + i * 180, 620, 72, 6);
              S.link(c, b, { dash: [3, 20], w: 9, col: P.cream, q: S.q("a", 0.5, 0.3 + i * 0.25) });
              S.circ(
                1070 + i * 180,
                620,
                72 * S.back(S.q("a", 0.5, 0.5 + i * 0.25)),
                [P.yellow, P.pink, P.lilac][i],
                P.ink,
                6,
              );
              S.ico(k, 1070 + i * 180, 620, 44, { q: S.q("a", 0.5, 0.6 + i * 0.25) });
            });
            S.circ(1250, 300, 110 * S.back(S.q(1, 0.5, 0.6)), P.cream, P.ink, 6);
            S.ico("cup", 1250, 300, 68, { q: S.q(1, 0.5, 0.7) });
          },
        },
        {
          name: "People and things",
          bg: "paper",
          t: [
            [1, "Who bought *what?*"],
            ["c", "Which is *closest?*"],
          ],
          dot: [1370, 620, 1],
          chips: [
            ["w1", "bipartite graph", "two sets of nodes, and edges only between the sets"],
            ["w2", "proximity", "how close two nodes are, counting all the ways between them"],
          ],
          say: [
            "Draw the shop as a graph. [w1]Things on top, people below, and an edge for every purchase. [a]Our cup is Q.",
            "[b]Two people bought the cup. Both of them also bought the music. [c]So the music feels very close to the cup. The film is further away, and the book is even further.",
            "[w2]We need a score that sees this. [d]It should like short ways, and it should like many ways.",
          ],
          draw(S) {
            const { P } = S;
            S.net(G, E, {
              r: 62,
              rr: { u1: 70, u2: 70, u3: 70, u4: 70 },
              col: C,
              ring: { Q: [P.ink, S.win("a", null)], P: [P.orange, S.win("c", null)] },
              hl: { "Q-u1": S.win("b", 3), "Q-u2": S.win("b", 3), "P-u1": S.win("b", 3), "P-u2": S.win("b", 3) },
              dim: { T: S.win("c", 3) * 0.7, R: S.win("c", 3) * 0.3 },
              tag: { Q: ["Q", S.q("a", 0.5, 0.2), P.ink, -86, 0, 40] },
            });
            S.pill("short ways", 1370, 280, { size: 44, fill: P.blue, q: S.q("d", 0.5, 0.4) });
            S.pill("many ways", 1370, 375, { size: 44, q: S.q("d", 0.5, 1.8) });
          },
        },
        {
          name: "Where does the surfer jump?",
          bg: "yellow",
          t: "Where may the surfer *jump?*",
          dot: [800, 790, 0.5],
          chips: [
            ["b", "personalized PageRank", "PageRank with jumps only to a chosen set of nodes"],
            ["w1", "teleport set S", "the nodes where the surfer may land after a jump"],
            ["w2", "random walk with restarts", "always jump back to one single node"],
          ],
          say: [
            "Remember the random surfer, who sometimes jumps. The trick is to change where the surfer may land.",
            "[a]In normal PageRank, on any node at all. That measures who is important overall.",
            "[b]In personalized PageRank, [w1]only on a chosen set of nodes, called {*S*|S}. That measures who is close to the set.",
            "[c]And if the set is one single node, the surfer always jumps back to it. [w2]This is called a random walk with restarts.",
          ],
          draw(S) {
            const { P } = S;
            const N = [
                [-120, -75],
                [0, -105],
                [120, -70],
                [-80, 30],
                [70, 35],
                [-10, 110],
                [135, 95],
              ],
              D = [
                [0, 1],
                [1, 2],
                [0, 3],
                [1, 3],
                [2, 4],
                [3, 5],
                [4, 5],
                [4, 6],
              ],
              g = (set, col) => {
                const s = N.map((p) => S.sC(...p, 32, 5));
                D.forEach(([a, b]) => S.link(s[a], s[b], { w: 6 }));
                N.forEach((p, i) => {
                  const k = set.includes(i) ? 0.5 + 0.5 * Math.sin(S.t * 2.2 - i * 0.9) : 0;
                  if (k) S.circ(...p, 32 + 9 * k, P.ink);
                  S.circ(...p, 32, set.includes(i) ? col : "#EFEAF6", P.ink, 5);
                });
              };
            S.side(
              [
                ["a", "PageRank", "jump anywhere", P.white, () => g([0, 1, 2, 3, 4, 5, 6], P.yellow)],
                ["b", "personalized", "jump into a set S", P.white, () => g([0, 1, 3], P.lilac)],
                ["c", "with restarts", "always back to one node", P.white, () => g([3], P.orange)],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Just walk and count",
          bg: "lilac",
          t: "Just *walk and count*",
          card: [
            [90, 205, 870, 610],
            [985, 205, 525, 610],
          ],
          dot: [0, 0, 1, { q: 0 }],
          say: [
            "The nicest part: you do not need any big matrix. Just walk, and count.",
            "[a]Start at the cup. Hop to a random person who bought it. Then hop to a random thing that this person bought. Add one to its count.",
            "[b]Half of the time, go back to the cup, and start again. Otherwise, walk on from where you are.",
            "[c]After thousands of hops, look at the counts. The cup and the music are far ahead. The film gets about six percent, and the book about one. [d]So we recommend the music.",
          ],
          draw(S) {
            const { P } = S,
              u = Math.max(0, S.e("a", 0.5)),
              tb = S.time("b") - S.time("a") - 0.5,
              x = u <= tb ? u / 2.6 : tb / 2.6 + (u - tb) / 2.2 + Math.pow(Math.max(0, u - tb - 3), 2) * 0.05,
              stop = Math.ceil(tb / 2.6 + (S.time("c") - S.time("b") + 0.6) / 2.2 + 4),
              f = Math.min(stop - 0.001, x),
              i = Math.floor(f),
              p = f - i,
              [a, m, b] = TR[i],
              g = (k) => [G[k][0] * 0.76 + 30, G[k][1] * 0.92 + 42];
            const cnt = Math.min(4000, S.on("c") ? f + Math.pow(Math.max(0, S.e("c", 0.2)), 2.3) * 160 : f),
              ci = Math.floor(cnt),
              V = (k) => S.lerp(CN[ci][k], CN[Math.min(4000, ci + 1)][k], cnt - ci) / Math.max(1, cnt),
              leg = p < 0.5 ? 0 : 1,
              q = S.io(S.cl((leg ? p - 0.5 : p) * 2.6)),
              A = g(leg ? m : a),
              B = g(leg ? b : m);
            const N = {};
            for (const k in G) N[k] = [...g(k), G[k][2], G[k][3]];
            const w = S.on("a", 0.5) ? 0.9 : 0,
              el = leg ? b + "-" + m : a + "-" + m;
            S.net(N, E, { r: 56, rr: { u1: 62, u2: 62, u3: 62, u4: 62 }, col: C, hl: { [el]: w } });
            if (w) {
              const px = S.lerp(A[0], B[0], q),
                py = S.lerp(A[1], B[1], q);
              S.circ(px, py - (leg ? S.lerp(62, 56, q) : S.lerp(56, 62, q)), 22, P.orange, P.ink, 6);
            }
            S.fade(S.q(1, 0.5, 0.6), () => {
              ["Q", "P", "R", "T"].forEach((k, j) => {
                const X = 1065 + j * 122;
                S.bar(X, 665, 90, 500, V(k), { fill: C[k], val: Math.round(V(k) * 100) + "%" });
                S.ico(G[k][2], X, 720, 34);
              });
              S.poly(
                [
                  [1005, 667],
                  [1490, 667],
                ],
                { w: 6 },
              );
            });
            S.pill(Math.round(cnt).toLocaleString("en-US") + " visits", 1247, 265, {
              size: 38,
              fill: P.ink,
              q: S.q("a", 0.5, 0.6),
            });
            S.pill("back to the cup", 520, 752, { size: 34, q: S.win("b", "c", 0.4, 0.4) });
            S.pill("recommend this", 1187, 330, { size: 34, q: S.q("d", 0.5, 0.3) });
          },
        },
        {
          name: "Why it works",
          bg: "pink",
          t: "Why this score is *so good*",
          card: [90, 205, 1420, 610],
          dot: [1395, 700, 0.7],
          say: [
            "Why does this one score work so well? [a]It counts many ways, not only the shortest. [b]It counts direct ways and roundabout ways. [c]And it splits the score at busy nodes, so a node that links to everything does not win by itself.",
            "[d]Pinterest used this kind of walk to recommend pins to its users.",
          ],
          draw(S) {
            const { P } = S,
              a = S.win("a", "b"),
              b = S.win("b", "c"),
              c = S.win("c", "d");
            S.net(
              {
                Q: [230, 500, "Q"],
                a: [480, 330, ""],
                b: [480, 500, ""],
                c: [480, 670, ""],
                P: [740, 420, "P"],
                h: [740, 670, ""],
                x: [960, 560, ""],
                y: [990, 690, ""],
                z: [930, 750, ""],
              },
              "Q-a Q-b a-P b-P Q-c c-h h-P h-x h-y h-z",
              {
                r: 54,
                rr: { x: 34, y: 34, z: 34 },
                col: { Q: P.orange, P: P.yellow, h: S.mix(P.sky, P.lilac, c) },
                hl: {
                  "Q-a": a,
                  "a-P": a,
                  "Q-b": a,
                  "b-P": a,
                  "Q-c": b,
                  "c-h": b,
                  "h-P": b,
                  "h-x": c,
                  "h-y": c,
                  "h-z": c,
                },
                hc: { "Q-c": P.blue, "c-h": P.blue, "h-P": P.blue, "h-x": P.ml, "h-y": P.ml, "h-z": P.ml },
                pk: [
                  ["Q-a", "a", 0.3],
                  ["a-P", "a", 1.3],
                  ["Q-b", "a", 0.6],
                  ["b-P", "a", 1.6],
                  ["Q-c", "b", 0.2],
                  ["c-h", "b", 1.1],
                  ["h-P", "b", 2],
                ],
              },
            );
            S.list(
              [
                ["a", "many ways", P.orange],
                ["b", "roundabout ways too", P.blue],
                ["c", "busy nodes share", P.ml],
              ],
              1230,
              290,
              { dy: 88, size: 38 },
            );
            S.ico("pin", 1230, 590, 60, { q: S.q("d", 0.5, 0.2) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "PageRank jumps anywhere: it finds what is important",
            "Jump only to a set, or one node: it finds what is close",
            "In practice, just walk, restart often, and count the visits",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]PageRank jumps anywhere, so it finds what is important. [b]Jump only to a chosen set, or to one node, and it finds what is close. [c]In practice, just walk, restart often, and count the visits.",
          ],
        },
      ],
    };
  })(),
);
