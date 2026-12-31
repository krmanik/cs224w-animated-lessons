(window.BUILD=window.BUILD||{})["7.3"]={"say":["In image recognition, more layers usually help. Some networks have more than a hundred. For graphs, two or three are often enough. Why is that? And what if we do need more?","Every layer lets a node hear one step further. With one layer, it hears its direct neighbors. With two, their neighbors too. With three, in many real networks, it already hears almost everybody. The part of the graph that a node can hear is called its receptive field.","And two nodes hear more and more of the same crowd. In one example graph, two nodes share one neighbor after one layer. After two layers, they share about twenty nodes. After three, almost everybody.","Here is the danger. Give the left group the number one, and the right group the number zero. In each layer, every node takes the average of its neighbors and itself.","After three layers, you can still tell the two groups apart. After twenty layers, everybody holds almost the same number. The groups are gone.","This is called over smoothing. All the nodes heard the same crowd, so they all sound the same.","So be careful with layers. First ask: how far away is the information that I need? The diameter gives a hint. It is the longest of all the shortest ways in the graph. Then use just a few more steps than that, and no more.","Need more power? Make each layer stronger instead. The box inside a layer can be a small network of its own. Or add ordinary layers, before and after. Those look only at the node itself, so they do not smooth anything.","What if you really need many layers? Then add shortcuts, called skip connections. The layer does its usual work, and then we add the old numbers back. So early knowledge, from when the nodes still looked different, is never lost.","Why does it work so well? Look at three layers with shortcuts. At each layer, a signal can go through, or around. Two ways, times two ways, times two ways. That makes eight different paths. Some are deep, and some are shallow.","So you get a mix of eight networks, and training can lean on the ones that work best.","There is another kind of shortcut. Let the last step look at the results of every layer, not only the deepest one. Then each node can use what fits it best: the close view of layer one, or the wide view of layer three. This is called jumping knowledge.","Three things to remember. Each layer lets a node hear one step further. With too many layers, all the nodes sound the same. That is over smoothing. So use few layers, make each one stronger, and add shortcuts if you go deep."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["a",0,0.5116]],"g1":0},{"g0":1,"cues":[["a",1,0.1754],["b",1,0.3507],["c",1,0.4664],["w1",1,0.7276],["d",2,0]],"g1":2},{"g0":3,"cues":[["a",3,0.1212],["b",4,0],["c",4,0.4296],["w1",5,0]],"g1":5},{"g0":6,"cues":[["w1",6,0.3756],["a",6,0.7557],["b",7,0],["c",7,0.5]],"g1":7},{"g0":8,"cues":[["w1",8,0.1616],["a",8,0.3581],["b",8,0.4934],["c",8,0.6594]],"g1":8},{"g0":9,"cues":[["a",9,0.2788],["b",9,0.6903]],"g1":10},{"g0":11,"cues":[["a",11,0.1389],["b",11,0.4563],["c",11,0.869]],"g1":11},{"g0":12,"cues":[["a",12,0.1161],["b",12,0.3214],["c",12,0.6607]],"g1":12}],"glyphs":["M137 683Q138 683 209 688T282 694Q294 694 294 685Q294 674 258 534Q220 386 220 383Q220 381 227 388Q288 442 357 442Q411 442 444 415T478 336Q478 285 440 178T402 50Q403 36 407 31T422 26Q450 26 474 56T513 138Q516 149 519 151T535 153Q555 153 555 145Q555 144 551 130Q535 71 500 33Q466 -10 419 -10H414Q367 -10 346 17T325 74Q325 90 361 192T398 345Q398 404 354 404H349Q266 404 205 306L198 293L164 158Q132 28 127 16Q114 -11 83 -11Q69 -11 59 -2T48 16Q48 30 121 320L195 616Q195 629 188 632T149 637H128Q122 643 122 645T124 664Q129 683 137 683Z","M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z","M117 59Q117 26 142 26Q179 26 205 131Q211 151 215 152Q217 153 225 153H229Q238 153 241 153T246 151T248 144Q247 138 245 128T234 90T214 43T183 6T137 -11Q101 -11 70 11T38 85Q38 97 39 102L104 360Q167 615 167 623Q167 626 166 628T162 632T157 634T149 635T141 636T132 637T122 637Q112 637 109 637T101 638T95 641T94 647Q94 649 96 661Q101 680 107 682T179 688Q194 689 213 690T243 693T254 694Q266 694 266 686Q266 675 193 386T118 83Q118 81 118 75T117 65V59Z","M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z","M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z","M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z","M48 1Q31 1 31 11Q31 13 34 25Q38 41 42 43T65 46Q92 46 125 49Q139 52 144 61Q146 66 215 342T285 622Q285 629 281 629Q273 632 228 634H197Q191 640 191 642T193 659Q197 676 203 680H742Q749 676 749 669Q749 664 736 557T722 447Q720 440 702 440H690Q683 445 683 453Q683 454 686 477T689 530Q689 560 682 579T663 610T626 626T575 633T503 634H480Q398 633 393 631Q388 629 386 623Q385 622 352 492L320 363H375Q378 363 398 363T426 364T448 367T472 374T489 386Q502 398 511 419T524 457T529 475Q532 480 548 480H560Q567 475 567 470Q567 467 536 339T502 207Q500 200 482 200H470Q463 206 463 212Q463 215 468 234T473 274Q473 303 453 310T364 317H309L277 190Q245 66 245 60Q245 46 334 46H359Q365 40 365 39T363 19Q359 6 353 0H336Q295 2 185 2Q120 2 86 2T48 1Z","M152 251Q152 646 388 850H416Q422 844 422 841Q422 837 403 816T357 753T302 649T255 482T236 250Q236 124 255 19T301 -147T356 -251T403 -315T422 -340Q422 -343 416 -349H388Q359 -325 332 -296T271 -213T212 -97T170 56T152 251Z","M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z","M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z","M305 251Q305 -145 69 -349H56Q43 -349 39 -347T35 -338Q37 -333 60 -307T108 -239T160 -136T204 27T221 250T204 473T160 636T108 740T60 807T35 839Q35 850 50 850H56H69Q197 743 256 566Q305 425 305 251Z","M56 237T56 250T70 270H369V420L370 570Q380 583 389 583Q402 583 409 568V270H707Q722 262 722 250T707 230H409V-68Q401 -82 391 -82H389H387Q375 -82 369 -68V230H70Q56 237 56 250Z","M78 250Q78 274 95 292T138 310Q162 310 180 294T199 251Q199 226 182 208T139 190T96 207T78 250Z"],"math":{"s":{"w":11.4,"h":1.061,"d":0.349,"p":[[0,1,1,0,0,1,0,0,555],[1,0.707,0.707,609,530,1,0,0,333],[2,0.707,0.707,884,530,1,0,0,266],[3,0.707,0.707,1095,530,1,0,0,294],[4,0.707,0.707,609,-140,1,0,0,467],[5,1,1,1976,0,2,0,0,722],[6,1,1,3309,0,3,0,0,749],[7,1,1,4058,0,3,0,0,422],[0,1,1,4516,0,3,0,0,555],[1,0.707,0.707,5125,530,3,0,0,333],[2,0.707,0.707,5400,530,3,0,0,266],[8,0.707,0.707,5611,530,3,0,0,694],[9,0.707,0.707,6161,530,3,0,0,427],[3,0.707,0.707,6515,530,3,0,0,294],[4,0.707,0.707,5125,-140,3,0,0,467],[10,1,1,6840,0,3,0,0,305],[11,1,1,7798,0,4,0,0,722],[0,1,1,9076,0,5,0,0,555],[1,0.707,0.707,9685,530,5,0,0,333],[2,0.707,0.707,9960,530,5,0,0,266],[8,0.707,0.707,10171,530,5,0,0,694],[9,0.707,0.707,10721,530,5,0,0,427],[3,0.707,0.707,11075,530,5,0,0,294],[4,0.707,0.707,9685,-140,5,0,0,467]],"b":{"1":[48,-147,1303,1061],"2":[2032,133,2698,367],"3":[3340,-349,7145,1061],"4":[7854,-82,8520,583],"5":[9124,-147,11283,1061],"all":[48,-349,11283,1061]}},"$0":{"w":1.42,"h":1.061,"d":0.147,"p":[[0,1,1,0,0,0,0,0,555],[1,0.707,0.707,609,530,0,0,0,333],[2,0.707,0.707,884,530,0,0,0,266],[3,0.707,0.707,1095,530,0,0,0,294],[4,0.707,0.707,609,-140,0,0,0,467]],"b":{"0":[48,-147,1303,1061],"all":[48,-147,1303,1061]}},"$1":{"w":1.805,"h":0.75,"d":0.25,"p":[[6,1,1,0,0,0,0,0,749],[1,1,1,749,0,0,0,0,333],[12,1,1,1138,0,0,0,0,199],[3,1,1,1416,0,0,0,0,294]],"b":{"0":[31,-250,1710,750],"all":[31,-250,1710,750]}}},"symbols":[{"m":"$0","say":"h of v, at layer l","mean":"the numbers that node v holds after layer l","col":"#E0480E"},{"m":"$1","say":"F","mean":"everything that one layer does: message, aggregation and bend","col":"#7A45E6"}],"words":[{"word":"receptive field","mean":"all the nodes that can reach a node through the layers"},{"word":"over-smoothing","mean":"after too many layers, all nodes hold almost the same numbers"},{"word":"diameter","mean":"the longest of all shortest ways between two nodes"},{"word":"pre- and post-processing layers","mean":"ordinary layers before and after the graph layers"},{"word":"skip connection","mean":"a shortcut that adds the old numbers to the new ones"},{"word":"jumping knowledge","mean":"the last step looks at the results of all layers"}]};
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
