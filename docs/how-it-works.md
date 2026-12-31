# How it works

```
lessons/04-pagerank/4.1-pagerank.js
        |
        |  npm run build
        v
site/lessons/4.1.js       site/narration/4.1.json
drawing, captions,        the text, line by line
formula outlines                  |
        |                         |  voice/make_voice.py
        |                         v
        |                 site/audio/<voice>/4.1.mp3 and timings.js
        |                         |
        +-----------+-------------+
                    v
      studio.js draws the lesson at time t
```

## A picture is a function of time

`Studio.draw(canvas, width, height, lesson, t)` draws one moment. Nothing is kept from the picture before, and nothing is random. So seeking, speed, pausing and the small previews on the progress bar all use the same call, and a test can draw the same moment twice and compare.

## Cues

A line of text can hold marks such as `[a]`. The build takes them out and keeps each one as a fraction of its line. When the lesson is loaded, the fraction and the measured length of the spoken line give the exact second. A slower voice moves every cue with it.

In a drawing, `S.q("a")` rises smoothly from 0 to 1 when the cue arrives. `S.on("a")` says whether it has arrived. `S.win("a", "b")` is 1 between two cues.

## Formulas

`scripts/lib/tex.mjs` typesets TeX with MathJax during the build and keeps only the outlines and their places. `\t1{...}` to `\t9{...}` name the parts of a formula, so a lesson can color one part, dim the rest, or point at it. The player needs no math library.

## Dot stays out of the way

Before a scene is shown, the engine runs its drawing code on a stand-in canvas that only writes down where the words go. It then plans places for Dot that keep clear of them.

## Concept chips

A scene can list the concepts it introduces in `chips`. `S.chips` in `site/assets/kit.js` draws them in one row at the bottom of the picture, each at its own cue. The build also collects the names and meanings, and the player shows them in the list of words and symbols.

## The checks

| File                        | What it looks for                                                                                                         |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `tests/player.mjs`          | the real player in a simulated page: the caption of every sentence, all controls, full screen, phones, what is remembered |
| `tests/cover.mjs`           | words covered by Dot, by a shape or by other words                                                                        |
| `tests/cards.mjs`           | things too close to the edge of a card, and empty or lopsided cards. These are hints                                      |
| `tests/layout.mjs`          | runs the last two on many lessons                                                                                         |
| `tests/motion.mjs`          | single pictures that jump, lines that miss their target, and seeking that gives another picture. These are hints too      |
| `tests/math/verify.py`      | the numbers in the worked examples                                                                                        |
| `tests/math/small_world.py` | the simulation behind the curve in lesson 14.3                                                                            |

`node tests/player.mjs` followed by lesson ids plays just those. The first two ids must follow each other in the course, because it also tests going on to the next lesson.
