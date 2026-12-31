(window.BUILD=window.BUILD||{})["18"]={"say":["Inside your body, thousands of proteins work together, all the time. That is a graph! And when a drug touches one protein, the effect travels through this graph. Today: three medical questions, answered with graph neural networks.","Why does this fit so well? First, proteins work in teams. Who touches whom, that is a graph. Second, a disease is rarely one broken part. The proteins of one disease often sit close together, like a neighborhood. Third, drugs work through the network too. They hit a few proteins, and the effect spreads.","Question one. Many older people take more than five drugs at the same time. Each one alone is fine. But together, they can have side effects that nobody expected.","There are more than thirteen million possible pairs. You cannot test all of them on people. So we build a graph: drugs, proteins, which drug hits which protein, and which proteins work together. Known side effects are links between two drugs, one type of link for each side effect. About one thousand types!","Now it is link prediction, just like in the lessons on knowledge graphs. The method is called Decagon. An encoder, a graph neural network with its own weights for each type of link, gives each drug an embedding. A decoder takes two drugs and one side effect, and gives a probability.","For example: how likely is it that these two drugs together damage the muscles? The model learned from data before 2012. Several of its predictions were confirmed by doctors later.","Question two. A patient has fever, a rash, and weak muscles. Which disease is it?","Doctors have a large map of symptoms, where related symptoms are linked. One patient is a handful of nodes on this map: a small part of a graph, a subgraph. The task is to give this subgraph a label, the disease.","That is new for us. We had nodes, edges, and full graphs. A subgraph is in between. And its nodes can even lie far apart.","How do you describe such a group of nodes? The method SubGNN asks three questions. Where is it on the map? Who is around it? And what shape does it have?","For each question, it sends messages from other small pieces of the graph, and the more similar a piece is, the louder its message. The three answers together are the embedding.","Question three. A new disease appears. Making a new drug takes years. But maybe a drug that we already have can help. Which one?","The problem: for a new disease, we have almost no examples. So the network must learn how to learn. It practices on many small tasks, each with only a few examples. Then, when the new task arrives, a few examples are enough. The method is called G-Meta.","And it looks only at the small area around each node. That works, because far away nodes hardly matter.","Scientists did this for Covid nineteen. They used the network of human proteins, and ranked the known drugs by computer. Then they tested nine hundred eighteen of them in the lab. Seventy seven worked, at least a little.","The surprise: seventy six of these seventy seven do not even touch the proteins that the virus attacks. They seem to help through the network! A method that looks at one protein at a time would never have found them. These were tests on cells, not on patients. But they show where to look.","Three things to remember. Proteins, drugs and diseases form one large graph. A side effect is a link between two drugs, and a patient is a subgraph of symptoms. Learning on many small tasks helps when a disease is new."],"who":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"scenes":[{"g0":0,"cues":[["w1",0,0.0783],["a",0,0.3739]],"g1":0},{"g0":1,"cues":[["a",1,0.0888],["b",1,0.3059],["c",1,0.7007]],"g1":1},{"g0":2,"cues":[["w1",2,0.0864],["w2",2,0.6173],["a",3,0],["b",3,0.2997],["c",3,0.6352]],"g1":3},{"g0":4,"cues":[["w1",4,0.258],["a",4,0.364],["b",4,0.7491],["c",5,0]],"g1":5},{"g0":6,"cues":[["a",7,0],["b",7,0.3443],["w1",7,0.566],["c",8,0]],"g1":8},{"g0":9,"cues":[["w1",9,0.281],["a",9,0.5425],["b",9,0.6993],["c",9,0.817]],"g1":10},{"g0":11,"cues":[["a",11,0.5469],["b",12,0.2372],["w1",12,0.5296],["w2",12,0.8893],["c",13,0]],"g1":13},{"g0":14,"cues":[["a",14,0.8182],["b",15,0],["c",15,0.7509]],"g1":15},{"g0":16,"cues":[["a",16,0.1193],["b",16,0.3532],["c",16,0.7385]],"g1":16}],"glyphs":["M36 -148H50Q89 -148 97 -134V-126Q97 -119 97 -107T97 -77T98 -38T98 6T98 55T98 106Q98 140 98 177T98 243T98 296T97 335T97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 61 434T98 436Q115 437 135 438T165 441T176 442H179V416L180 390L188 397Q247 441 326 441Q407 441 464 377T522 216Q522 115 457 52T310 -11Q242 -11 190 33L182 40V-45V-101Q182 -128 184 -134T195 -145Q216 -148 244 -148H260V-194H252L228 -193Q205 -192 178 -192T140 -191Q37 -191 28 -194H20V-148H36ZM424 218Q424 292 390 347T305 402Q234 402 182 337V98Q222 26 294 26Q345 26 384 80T424 218Z","M36 46H50Q89 46 97 60V68Q97 77 97 91T98 122T98 161T98 203Q98 234 98 269T98 328L97 351Q94 370 83 376T38 385H20V408Q20 431 22 431L32 432Q42 433 60 434T96 436Q112 437 131 438T160 441T171 442H174V373Q213 441 271 441H277Q322 441 343 419T364 373Q364 352 351 337T313 322Q288 322 276 338T263 372Q263 381 265 388T270 400T273 405Q271 407 250 401Q234 393 226 386Q179 341 179 207V154Q179 141 179 127T179 101T180 81T180 66V61Q181 59 183 57T188 54T193 51T200 49T207 48T216 47T225 47T235 46T245 46H276V0H267Q249 3 140 3Q37 3 28 0H20V46H36Z","M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z","M27 422Q80 426 109 478T141 600V615H181V431H316V385H181V241Q182 116 182 100T189 68Q203 29 238 29Q282 29 292 100Q293 108 293 146V181H333V146V134Q333 57 291 17Q264 -10 221 -10Q187 -10 162 2T124 33T105 68T98 100Q97 107 97 248V385H18V422H27Z","M28 218Q28 273 48 318T98 391T163 433T229 448Q282 448 320 430T378 380T406 316T415 245Q415 238 408 231H126V216Q126 68 226 36Q246 30 270 30Q312 30 342 62Q359 79 369 104L379 128Q382 131 395 131H398Q415 131 415 121Q415 117 412 108Q393 53 349 21T250 -11Q155 -11 92 58T28 218ZM333 275Q322 403 238 411H236Q228 411 220 410T195 402T166 381T143 340T127 274V267H333V275Z","M69 609Q69 637 87 653T131 669Q154 667 171 652T188 609Q188 579 171 564T129 549Q104 549 87 564T69 609ZM247 0Q232 3 143 3Q132 3 106 3T56 1L34 0H26V46H42Q70 46 91 49Q100 53 102 60T104 102V205V293Q104 345 102 359T88 378Q74 385 41 385H30V408Q30 431 32 431L42 432Q52 433 70 434T106 436Q123 437 142 438T171 441T182 442H185V62Q190 52 197 50T232 46H255V0H247Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z","M295 316Q295 356 268 385T190 414Q154 414 128 401Q98 382 98 349Q97 344 98 336T114 312T157 287Q175 282 201 278T245 269T277 256Q294 248 310 236T342 195T359 133Q359 71 321 31T198 -10H190Q138 -10 94 26L86 19L77 10Q71 4 65 -1L54 -11H46H42Q39 -11 33 -5V74V132Q33 153 35 157T45 162H54Q66 162 70 158T75 146T82 119T101 77Q136 26 198 26Q295 26 295 104Q295 133 277 151Q257 175 194 187T111 210Q75 227 54 256T33 318Q33 357 50 384T93 424T143 442T187 447H198Q238 447 268 432L283 424L292 431Q302 440 314 448H322H326Q329 448 335 442V310L329 304H301Q295 310 295 316Z","M383 58Q327 -10 256 -10H249Q124 -10 105 89Q104 96 103 226Q102 335 102 348T96 369Q86 385 36 385H25V408Q25 431 27 431L38 432Q48 433 67 434T105 436Q122 437 142 438T172 441T184 442H187V261Q188 77 190 64Q193 49 204 40Q224 26 264 26Q290 26 311 35T343 58T363 90T375 120T379 144Q379 145 379 161T380 201T380 248V315Q380 361 370 372T320 385H302V431Q304 431 378 436T457 442H464V264Q464 84 465 81Q468 61 479 55T524 46H542V0Q540 0 467 -5T390 -11H383V58Z","M307 -11Q234 -11 168 55L158 37Q156 34 153 28T147 17T143 10L138 1L118 0H98V298Q98 599 97 603Q94 622 83 628T38 637H20V660Q20 683 22 683L32 684Q42 685 61 686T98 688Q115 689 135 690T165 693T176 694H179V543Q179 391 180 391L183 394Q186 397 192 401T207 411T228 421T254 431T286 439T323 442Q401 442 461 379T522 216Q522 115 458 52T307 -11ZM182 98Q182 97 187 90T196 79T206 67T218 55T233 44T250 35T271 29T295 26Q330 26 363 46T412 113Q424 148 424 212Q424 287 412 323Q385 405 300 405Q270 405 239 390T188 347L182 339V98Z","M329 409Q373 453 429 453Q459 453 472 434T485 396Q485 382 476 371T449 360Q416 360 412 390Q410 404 415 411Q415 412 416 414V415Q388 412 363 393Q355 388 355 386Q355 385 359 381T368 369T379 351T388 325T392 292Q392 230 343 187T222 143Q172 143 123 171Q112 153 112 133Q112 98 138 81Q147 75 155 75T227 73Q311 72 335 67Q396 58 431 26Q470 -13 470 -72Q470 -139 392 -175Q332 -206 250 -206Q167 -206 107 -175Q29 -140 29 -75Q29 -39 50 -15T92 18L103 24Q67 55 67 108Q67 155 96 193Q52 237 52 292Q52 355 102 398T223 442Q274 442 318 416L329 409ZM299 343Q294 371 273 387T221 404Q192 404 171 388T145 343Q142 326 142 292Q142 248 149 227T179 192Q196 182 222 182Q244 182 260 189T283 207T294 227T299 242Q302 258 302 292T299 343ZM403 -75Q403 -50 389 -34T348 -11T299 -2T245 0H218Q151 0 138 -6Q118 -15 107 -34T95 -74Q95 -84 101 -97T122 -127T170 -155T250 -167Q319 -167 361 -139T403 -75Z","M137 305T115 305T78 320T63 359Q63 394 97 421T218 448Q291 448 336 416T396 340Q401 326 401 309T402 194V124Q402 76 407 58T428 40Q443 40 448 56T453 109V145H493V106Q492 66 490 59Q481 29 455 12T400 -6T353 12T329 54V58L327 55Q325 52 322 49T314 40T302 29T287 17T269 6T247 -2T221 -8T190 -11Q130 -11 82 20T34 107Q34 128 41 147T68 188T116 225T194 253T304 268H318V290Q318 324 312 340Q290 411 215 411Q197 411 181 410T156 406T148 403Q170 388 170 359Q170 334 154 320ZM126 106Q126 75 150 51T209 26Q247 26 276 49T315 109Q317 116 318 175Q318 233 317 233Q309 233 296 232T251 223T193 203T147 166T126 106Z","M41 46H55Q94 46 102 60V68Q102 77 102 91T102 124T102 167T103 217T103 272T103 329Q103 366 103 407T103 482T102 542T102 586T102 603Q99 622 88 628T43 637H25V660Q25 683 27 683L37 684Q47 685 66 686T103 688Q120 689 140 690T170 693T181 694H184V367Q244 442 328 442Q451 442 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z"],"math":{"$0":{"w":3.115,"h":0.669,"d":0.194,"p":[[0,1,1,0,0,0,0,0,522],[1,1,1,556,0,0,0,0,364],[2,1,1,948,0,0,0,0,471],[3,1,1,1448,0,0,0,0,333],[4,1,1,1837,0,0,0,0,415],[5,1,1,2281,0,0,0,0,255],[6,1,1,2559,0,0,0,0,542]],"b":{"0":[20,-194,3101,669],"all":[20,-194,3101,669]}},"$1":{"w":4.01,"h":0.694,"d":0.206,"p":[[7,1,1,0,0,0,0,0,359],[8,1,1,394,0,0,0,0,542],[9,1,1,950,0,0,0,0,522],[10,1,1,1506,0,0,0,0,485],[1,1,1,2006,0,0,0,0,364],[11,1,1,2398,0,0,0,0,493],[0,1,1,2898,0,0,0,0,522],[12,1,1,3454,0,0,0,0,542]],"b":{"0":[33,-206,3996,694],"all":[33,-206,3996,694]}}},"symbols":[{"m":"$0","say":"protein","mean":"a tiny machine in our cells. Proteins work together, and that gives a graph","col":"#2456F5"},{"m":"$1","say":"subgraph","mean":"a small part of a large graph, for example the symptoms of one patient","col":"#7A45E6"}],"words":[{"word":"protein–protein network","mean":"a graph of proteins, joined when they work together"},{"word":"polypharmacy","mean":"taking several drugs at the same time"},{"word":"side effect","mean":"an unwanted effect of a drug"},{"word":"Decagon","mean":"a graph network that predicts side effects of drug pairs"},{"word":"encoder","mean":"turns each drug into an embedding"},{"word":"decoder","mean":"turns two embeddings and a side effect into a chance"},{"word":"phenotype","mean":"a symptom, or anything else you can observe in a patient"},{"word":"subgraph","mean":"a handful of nodes on the map"},{"word":"SubGNN","mean":"gives an embedding to a subgraph"},{"word":"position","mean":"where the subgraph lies in the graph"},{"word":"neighborhood","mean":"what surrounds the subgraph"},{"word":"structure","mean":"how the subgraph is connected inside"},{"word":"drug repurposing","mean":"using a known drug for a new disease"},{"word":"meta-learning","mean":"learning how to learn, on many small tasks"},{"word":"few-shot learning","mean":"learning from only a few examples"},{"word":"G-Meta","mean":"meta-learning on small areas of a graph"}]};
LESSON(
  (() => {
    return {
      id: "18",
      tex: {},
      symbols: [
        {
          tex: "\\text{protein}",
          col: "#2456F5",
          say: "protein",
          mean: "a tiny machine in our cells. Proteins work together, and that gives a graph",
        },
        {
          tex: "\\text{subgraph}",
          col: "#7A45E6",
          say: "subgraph",
          mean: "a small part of a large graph, for example the symptoms of one patient",
        },
      ],
      scenes: [
        {
          name: "Networks inside us",
          bg: "pink",
          open: { n: "18", t: "Networks|*inside us*", sub: "Graph neural networks in biology and medicine", size: 140 },
          dot: [985, 720, 0.8],
          chips: [["w1", "protein–protein network", "a graph of proteins, joined when they work together"]],
          say: [
            "Inside your body, [w1]thousands of proteins work together, all the time. That is a graph! [a]And when a drug touches one protein, the effect travels through this graph. Today: three medical questions, answered with graph neural networks.",
          ],
          draw(S) {
            const { P } = S,
              N = {
                a: [1090, 280, ""],
                b: [1260, 230, ""],
                c: [1440, 300, ""],
                d: [1180, 430, ""],
                e: [1350, 440, ""],
                f: [1470, 560, ""],
                g: [1130, 590, ""],
                h: [1300, 620, ""],
              },
              ds = { a: 1, b: 2, c: 3, d: 2, e: 3, f: 4, g: 3, h: 3 };
            S.net(N, "a-b b-c a-d b-e d-e c-e e-f d-g e-h g-h f-h", {
              r: 46,
              rr: { a: 62 },
              col: (k) =>
                k === "a"
                  ? S.mix(P.cream, P.yellow, S.q("a", 0.4))
                  : S.mix(P.cream, P.orange, S.q("a", 0.6, 1.6 + ds[k] * 0.8) * (1 - ds[k] * 0.17)),
            });
            S.ico("pill", 1090, 280, 34, { q: S.q("a", 0.5, 0.4) });
          },
        },
        {
          name: "Why graphs?",
          bg: "yellow",
          t: "Why is biology *full of graphs?*",
          dot: [800, 790, 0.5],
          say: [
            "Why does this fit so well? [a]First, proteins work in teams. Who touches whom, that is a graph. [b]Second, a disease is rarely one broken part. The proteins of one disease often sit close together, like a neighborhood. [c]Third, drugs work through the network too. They hit a few proteins, and the effect spreads.",
          ],
          draw(S) {
            const { P } = S,
              n = [
                [-115, -70],
                [0, -85],
                [-60, 10],
                [60, -5],
                [125, -60],
                [-120, 75],
                [10, 85],
                [120, 75],
              ],
              e = [
                [0, 1],
                [0, 2],
                [1, 2],
                [1, 3],
                [2, 3],
                [3, 4],
                [2, 5],
                [2, 6],
                [3, 6],
                [3, 7],
                [6, 7],
                [1, 4],
              ],
              g = (f) => {
                e.forEach(([a, b]) => S.link(S.sC(...n[a], 22, 5), S.sC(...n[b], 22, 5), { w: 6 }));
                n.forEach((p, i) => S.circ(...p, 22, f(i), P.ink, 5));
              };
            S.side(
              [
                ["a", "proteins", "work in teams", P.white, () => g(() => P.sky)],
                [
                  "b",
                  "diseases",
                  "are neighborhoods",
                  P.white,
                  () => g((i) => ([0, 1, 2, 3].includes(i) ? P.mp : P.sky)),
                ],
                [
                  "c",
                  "drugs",
                  "spread their effect",
                  P.white,
                  () => {
                    g((i) => (i === 3 ? P.orange : [1, 2, 4, 6, 7].includes(i) ? "#FFC2A8" : P.sky));
                    S.ico("pill", 60, -5, 17);
                  },
                ],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Question one: two drugs",
          bg: "lilac",
          t: "1. Are two drugs *safe together?*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "polypharmacy", "taking several drugs at the same time"],
            ["w2", "side effect", "an unwanted effect of a drug"],
          ],
          say: [
            "Question one. [w1]Many older people take more than five drugs at the same time. Each one alone is fine. [w2]But together, they can have side effects that nobody expected.",
            "[a]There are more than thirteen million possible pairs. You cannot test all of them on people. [b]So we build a graph: drugs, proteins, which drug hits which protein, and which proteins work together. [c]Known side effects are links between two drugs, one type of link for each side effect. About one thousand types!",
          ],
          draw(S) {
            const { P } = S,
              D = { x: [330, 320, ""], y: [720, 320, ""], z: [1040, 350, ""] },
              N = { p: [210, 560, ""], q: [370, 690, ""], r: [530, 540, ""], s: [690, 690, ""], t: [850, 560, ""] };
            S.net({ ...D, ...N }, "x-p x-r y-r y-t z-t p-q q-r r-s s-t", {
              r: 44,
              rr: { x: 60, y: 60, z: 60 },
              q: (k) =>
                D[k]
                  ? S.q(1, 0.5, 0.8 + ["x", "y", "z"].indexOf(k) * 0.3)
                  : S.q("b", 0.4, 1 + "pqrst".indexOf(k) * 0.2),
              eq: () => S.q("b", 0.5, 2.6),
              col: (k) => (D[k] ? P.yellow : P.sky),
            });
            ["x", "y", "z"].forEach((k, i) => S.ico("pill", D[k][0], D[k][1], 32, { q: S.q(1, 0.4, 1 + i * 0.3) }));
            S.link(S.sC(...D.x.slice(0, 2), 60, 6), S.sC(...D.y.slice(0, 2), 60, 6), {
              w: 10,
              col: P.mp,
              bend: -0.1,
              q: S.q("c", 0.6, 0.6),
              id: "e1",
            });
            S.link(S.sC(...D.y.slice(0, 2), 60, 6), S.sC(...D.z.slice(0, 2), 60, 6), {
              w: 10,
              col: P.blue,
              q: S.q("c", 0.6, 1.4),
              bend: -0.1,
              id: "e2",
            });
            S.pill("13 million pairs", 1290, 300, { size: 38, fill: P.ink, q: S.q("a", 0.5, 0.8) });
            S.pill("about 1,000 link types", 1275, 520, { size: 38, fill: P.mp, q: S.q("c", 0.5, 4) });
          },
        },
        {
          name: "Predict the side effect",
          bg: "blue",
          t: "Then *predict the link*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["w1", "Decagon", "a graph network that predicts side effects of drug pairs"],
            ["a", "encoder", "turns each drug into an embedding"],
            ["b", "decoder", "turns two embeddings and a side effect into a chance"],
          ],
          say: [
            "Now it is link prediction, just like in the lessons on knowledge graphs. [w1]The method is called Decagon. [a]An encoder, a graph neural network with its own weights for each type of link, gives each drug an embedding. [b]A decoder takes two drugs and one side effect, and gives a probability.",
            "[c]For example: how likely is it that these two drugs together damage the muscles? The model learned from data before 2012. Several of its predictions were confirmed by doctors later.",
          ],
          draw(S) {
            const { P } = S;
            [0, 1].forEach((i) => {
              const y = 370 + i * 200;
              S.circ(200, y, 58 * S.back(S.q(1, 0.4, 0.5 + i * 0.3)), P.yellow, P.ink, 6);
              S.ico("pill", 200, y, 30, { q: S.q(1, 0.4, 0.7 + i * 0.3) });
              S.arrow(
                { x: 200, y, w: 116, h: 116, rad: 58 },
                { x: 490, y: S.lerp(470, y, 0.45), w: 290, h: 200, rad: 24 },
                S.q("a", 0.4, 0.6),
              );
            });
            S.mach("encoder", 490, 470, 290, 210, { q: S.q("a", 0.5, 0.4), size: 46 });
            [0, 1].forEach((i) =>
              S.vec(
                [
                  [0.9, 0.3, 0.6],
                  [0.2, 0.8, 0.5],
                ][i],
                730,
                370 + i * 200,
                { w: 44, h: 44, col: i ? P.blue : P.orange, q: S.q("a", 0.4, 2.6 + i * 0.3) },
              ),
            );
            S.mach("decoder", 970, 470, 290, 210, { q: S.q("b", 0.5, 0.4), size: 46, col: P.sky });
            [0, 1].forEach((i) =>
              S.arrow(
                { x: 730, y: 370 + i * 200, w: 50, h: 138, rad: 14 },
                { x: 970, y: S.lerp(470, 370 + i * 200, 0.45), w: 290, h: 200, rad: 24 },
                S.q("b", 0.4, 0.8),
              ),
            );
            S.pill("muscle damage?", 1312, 420, { size: 36, fill: P.mp, q: S.q("c", 0.4, 2.4) });
            S.arrow(
              { x: 970, y: 520, w: 290, h: 110, rad: 24 },
              { x: 1312, y: 520, w: 230, h: 80, rad: 24 },
              S.q("b", 0.4, 3.4),
            );
            S.pill("risk: 3%", 1312, 520, { size: 46, fill: P.ink, q: S.q("b", 0.4, 3.8) });
            S.lab("invented number", 1312, 590, { size: 28, col: P.mg, q: S.q("b", 0.4, 4.2) });
          },
        },
        {
          name: "Question two: which disease?",
          bg: "paper",
          t: [
            [1, "2. Which *disease* is it?"],
            ["b", "A patient is *a subgraph*"],
          ],
          dot: [1410, 700, 0.75],
          chips: [
            ["a", "phenotype", "a symptom, or anything else you can observe in a patient"],
            ["w1", "subgraph", "a handful of nodes on the map"],
          ],
          say: [
            "Question two. A patient has fever, a rash, and weak muscles. Which disease is it?",
            "[a]Doctors have a large map of symptoms, where related symptoms are linked. [b]One patient is a handful of nodes on this map: [w1]a small part of a graph, a subgraph. The task is to give this subgraph a label, the disease.",
            "[c]That is new for us. We had nodes, edges, and full graphs. A subgraph is in between. And its nodes can even lie far apart.",
          ],
          draw(S) {
            const { P } = S,
              N = {},
              Q = [
                [230, 320],
                [400, 280],
                [570, 340],
                [740, 280],
                [910, 330],
                [1080, 290],
                [260, 480],
                [430, 440],
                [610, 500],
                [780, 440],
                [950, 490],
                [1110, 450],
                [240, 650],
                [410, 610],
                [580, 670],
                [760, 610],
                [930, 660],
                [1090, 620],
              ],
              E = [
                "0-1",
                "1-2",
                "2-3",
                "3-4",
                "4-5",
                "0-6",
                "1-7",
                "2-8",
                "3-9",
                "4-10",
                "5-11",
                "6-7",
                "7-8",
                "8-9",
                "9-10",
                "10-11",
                "6-12",
                "7-13",
                "8-14",
                "9-15",
                "10-16",
                "11-17",
                "12-13",
                "13-14",
                "14-15",
                "15-16",
                "16-17",
                "2-7",
                "9-4",
                "14-9",
              ],
              sub = [7, 8, 13, 10];
            Q.forEach((p, i) => (N[i] = [...p, ""]));
            S.net(N, E.join(" "), {
              r: 32,
              w: 6,
              rr: Object.fromEntries(sub.map((k) => [k, 32 + S.q("b", 0.5, 0.8) * 16])),
              q: (k) => S.q("a", 0.4, 0.5 + k * 0.06),
              eq: () => S.q("a", 0.5, 1.6),
              col: (k) => (sub.includes(+k) ? S.mix(P.sky, P.orange, S.q("b", 0.5, 0.8)) : P.sky),
              ec: (e) => P.ink,
            });
            if (!S.on("a", 2)) {
              const o = 1 - S.q("a", 0.4);
              ["fever", "rash", "weak muscles"].forEach((t, i) =>
                S.pill(t, 640, 350 + i * 120, {
                  size: 52,
                  fill: [P.orange, P.mp, P.blue][i],
                  q: S.q(1, 0.4, 2 + i * 0.9) * o,
                }),
              );
            }
            S.lab("one patient", 760, 755, { size: 42, col: P.mo, q: S.q("b", 0.4, 2) });
          },
        },
        {
          name: "Describe a subgraph",
          bg: "yellow",
          t: "Three things about *a subgraph*",
          dot: [800, 790, 0.5],
          chips: [
            ["w1", "SubGNN", "gives an embedding to a subgraph"],
            ["a", "position", "where the subgraph lies in the graph"],
            ["b", "neighborhood", "what surrounds the subgraph"],
            ["c", "structure", "how the subgraph is connected inside"],
          ],
          say: [
            "How do you describe such a group of nodes? [w1]The method SubGNN asks three questions. [a]Where is it on the map? [b]Who is around it? [c]And what shape does it have?",
            "For each question, it sends messages from other small pieces of the graph, and the more similar a piece is, the louder its message. The three answers together are the embedding.",
          ],
          draw(S) {
            const { P } = S,
              sub = (x, y, k = 1) => {
                const n = [
                  [-40, 20],
                  [40, 25],
                  [0, -40],
                ].map(([a, b]) => [x + a * k, y + b * k]);
                [
                  [0, 1],
                  [1, 2],
                  [0, 2],
                ].forEach(([a, b]) => S.link(S.sC(...n[a], 17 * k, 5), S.sC(...n[b], 17 * k, 5), { w: 6 }));
                n.forEach((p) => S.circ(...p, 17 * k, P.orange, P.ink, 5));
              };
            S.side(
              [
                [
                  "a",
                  "position",
                  "where is it?",
                  P.white,
                  () => {
                    sub(-60, 20);
                    S.poly(
                      [
                        [0, 5],
                        [88, -42],
                      ],
                      { w: 7, dash: [3, 15], col: P.blue },
                    );
                    S.ico("house", 115, -58, 36);
                  },
                ],
                [
                  "b",
                  "neighborhood",
                  "who is around?",
                  P.white,
                  () => {
                    const r = [...Array(7).keys()].map((i) => [
                      Math.cos((i / 7) * 6.283) * 125,
                      Math.sin((i / 7) * 6.283) * 95,
                    ]);
                    r.forEach((p, i) => {
                      S.poly([p, [p[0] * 0.45, p[1] * 0.45]], { w: 5 });
                      S.circ(...p, 16, P.sky, P.ink, 5);
                    });
                    sub(0, 5);
                  },
                ],
                ["c", "structure", "what shape?", P.white, () => sub(0, 10, 1.7)],
              ],
              { x0: 90, x1: 1510, y: 220, h: 490 },
            );
          },
        },
        {
          name: "Question three: new diseases",
          bg: "pink",
          t: "3. A *new disease*, and no data",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          chips: [
            ["a", "drug repurposing", "using a known drug for a new disease"],
            ["b", "meta-learning", "learning how to learn, on many small tasks"],
            ["w1", "few-shot learning", "learning from only a few examples"],
            ["w2", "G-Meta", "meta-learning on small areas of a graph"],
          ],
          say: [
            "Question three. A new disease appears. Making a new drug takes years. [a]But maybe a drug that we already have can help. Which one?",
            "The problem: for a new disease, we have almost no examples. [b]So the network must learn how to learn. It practices on many small tasks, [w1]each with only a few examples. Then, when the new task arrives, a few examples are enough. [w2]The method is called {G-Meta|G Meta}.",
            "[c]And it looks only at the small area around each node. That works, because far away nodes hardly matter.",
          ],
          draw(S) {
            const { P } = S;
            S.pill("new disease", 245, 330, { size: 38, fill: P.mp, q: S.q(1, 0.4, 0.8) });
            S.ico("bug", 220, 470, 70, { q: S.q(1, 0.5, 0.6) });
            [0, 1, 2].forEach((i) => {
              const y = 310 + i * 130,
                q = S.q("b", 0.5, 1.4 + i * 0.8);
              S.at(
                660,
                y,
                () => {
                  S.rr(-190, -52, 380, 104, 20);
                  S.fill(["#FFE9B8", "#DCEBFF", "#E9DDFF"][i], P.ink, 5);
                  S.txt("task " + (i + 1), -105, 2, { size: 36, f: S.F.h });
                  [0, 1, 2, 3].forEach((j) => S.circ(10 + j * 46, 0, 18, [P.orange, P.blue][(j + i) % 2], P.ink, 4));
                },
                { k: S.back(q) },
              );
            });
            S.arrow(
              { x: 660, y: 440, w: 380, h: 364, rad: 20 },
              { x: 1100, y: 440, w: 260, h: 150, rad: 24 },
              S.q("b", 0.5, 5),
            );
            S.mach("quick learner", 1100, 440, 280, 150, { q: S.q("b", 0.5, 5.4), size: 38, gear: 0 });
            S.lab("a few examples are enough", 1100, 555, { size: 32, col: P.mg, q: S.q("b", 0.4, 7.4) });
            S.ico("pill", 220, 630, 56, { q: S.q("a", 0.5, 1.6) });
            S.lab("an old drug?", 220, 725, { size: 34, q: S.q("a", 0.4, 2) });
          },
        },
        {
          name: "It was tested in the lab",
          bg: "blue",
          t: "Tested *in the lab*",
          card: [90, 205, 1420, 610],
          dot: [1405, 712, 0.6],
          say: [
            "Scientists did this for Covid nineteen. They used the network of human proteins, and ranked the known drugs by computer. Then they tested nine hundred eighteen of them in the lab. [a]Seventy seven worked, at least a little.",
            "[b]The surprise: seventy six of these seventy seven do not even touch the proteins that the virus attacks. They seem to help through the network! A method that looks at one protein at a time would never have found them. [c]These were tests on cells, not on patients. But they show where to look.",
          ],
          draw(S) {
            const { P } = S;
            [
              ["918 tested", 1, 1, 0.8, 10, P.sky, 320],
              ["77 worked", "a", (77 / 918) * 1, 0.6, 10, P.yellow, 460],
              ["76 through the network", "b", 76 / 918, 3, 10, P.orange, 600],
            ].forEach(([t, c, f, d, _, col, y]) => {
              const q = S.q(c, 0.8, d),
                Q = S.q(c, 0.4, d - 0.3);
              if (Q > 0) {
                S.rr(180, y - 36, 760 * Q, 72, 14);
                S.fill(P.white, "#D8D2E4", 5);
                if (q > 0) {
                  S.rr(180, y - 36, Math.max(12, 760 * f * S.io(q)), 72, 14);
                  S.fill(col, P.ink, 6);
                }
              }
            });
            S.lab("918 tested", 990, 320, { size: 44, al: "left", q: S.q(1, 0.4, 1.4) });
            S.lab("77 worked", 990, 460, { size: 44, al: "left", q: S.q("a", 0.4, 1) });
            S.lab("76 through the network", 990, 600, { size: 44, al: "left", col: P.mo, q: S.q("b", 0.4, 3.4) });
            S.pill("cells, not patients", 560, 735, { size: 38, fill: P.ink, q: S.q("c", 0.5, 1) });
          },
        },
        {
          name: "Remember",
          bg: "orange",
          recap: [
            "Proteins, drugs and diseases form one large graph",
            "A side effect is a link. A patient is a subgraph",
            "Learning on many small tasks helps when a disease is new",
          ],
          dot: [1340, 560, 1.45],
          say: [
            "Three things to remember. [a]Proteins, drugs and diseases form one large graph. [b]A side effect is a link between two drugs, and a patient is a subgraph of symptoms. [c]Learning on many small tasks helps when a disease is new.",
          ],
        },
      ],
    };
  })(),
);
