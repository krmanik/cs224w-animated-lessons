# CS224W animated lessons

**60 short, narrated animations that explain machine learning with graphs, one for each video of Stanford's CS224W.**

The original lectures run 22 hours and 23 minutes. These lessons run 3 hours and 10 minutes. Each one takes a single video, keeps its main ideas, and draws them step by step for someone who knows basic math.

**Watch online:** [krmanik.github.io/cs224w-animated-lessons](https://krmanik.github.io/cs224w-animated-lessons/).

![PageRank scores moving between three pages until they settle](docs/images/pagerank.gif)

- **Pictures first.** Graphs, tables and charts move with the voice, so you see an idea while you hear it.
- **Every symbol explained.** Formulas appear one part at a time, with a small example worked out by hand.
- **New words stand out.** When the voice introduces a concept, its name appears on a small chip at the bottom of the picture.
- **A real player.** Full screen, speed, captions, a list of the new words and symbols, scene marks, keyboard shortcuts and a phone layout. It remembers where you stopped.
- **Works offline.** No server, no account and no tracking. Open one file and press play.
- **Any voice.** A Kokoro voice is included. A script can voice everything again with Qwen TTS, with a speech server on your own computer, or with your own recordings.

![Six moments from the lessons: a formula, one layer by hand, attention, boxes, a Kronecker graph and nested communities](docs/images/lessons.png)

> This is an unofficial study aid. It isn't made, checked or endorsed by Stanford or by the course staff. See [Credits](#credits).

## Watch

1. Get the project: press **Code**, then **Download ZIP**, and unzip it. Or use `git clone`.
2. Open `site/index.html` in your browser.

That's all. There is nothing to install or build. The [list of lessons](docs/lessons.md) has every title, its length and its original video.

| Key            | What it does            | Key | What it does                 |
| -------------- | ----------------------- | --- | ---------------------------- |
| Space          | play or pause           | F   | full screen                  |
| ← →            | 10 seconds back or on   | E   | fill the page                |
| Shift with ← → | one sentence back or on | B   | hide or show the lesson list |
| N, P           | next or previous lesson | C   | captions                     |
| M              | mute                    | S   | words and symbols            |

**Put it online:** the `dist` folder is a plain static website, so any web host can serve it. The GitHub Actions workflow builds and packs the site, then deploys `dist` to GitHub Pages whenever you push to `main`. In your repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Build

You only need this to change something. It takes [Node.js](https://nodejs.org) 22.22.2 or later, 24.15 or later, or 26.

```sh
npm install
npm run build
npm test
```

| Command                       | What it does                                                                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `npm run build`               | turns `lessons/` into the files the player loads, in `site/`                                                                   |
| `npm test`                    | plays four lessons in a simulated page and tries the controls                                                                  |
| `npm run test:layout`         | walks through all 60 lessons and looks for covered words (about a minute). Add ids for fewer: `npm run test:layout -- 4.1 7.2` |
| `npm run test:motion`         | looks for flicker, jumps and lines that miss, 30 pictures a second, in 1.1 and 4.1 (slow)                                      |
| `python tests/math/verify.py` | works out 164 numbers from the lessons again. Needs `numpy`                                                                    |
| `npm run pack`                | puts a copy that plays on its own in `dist/`, ready to zip and share                                                           |

On some systems Python is called `python3`.

## Add or change a lesson

A lesson is one file. It holds the spoken text, the formulas and the drawing code:

```js
{
  name: "Count the neighbors",
  bg: "paper",
  t: "Count the *neighbors*",
  say: ["Here is a small graph. [n]Node B has three neighbors."],
  draw(S) {
    S.net({ A: [300, 350], B: [600, 500], C: [300, 700], D: [900, 500] }, "A-B C-B B-D");
    S.pill("degree 3", 600, 390, { q: S.q("n") }); // appears when the voice reaches [n]
  },
}
```

[Adding a lesson](docs/adding-a-lesson.md) has a complete one to copy, the building blocks, and how to look at your pictures without a browser.

## Change the voice

```sh
python voice/make_voice.py --lessons 1.1
```

This voices one lesson with Qwen TTS, then lists the new voice in the player's settings. [Voices](docs/voices.md) covers the setup, your own TTS server, Kokoro, cloned voices and your own recordings.

## Project layout

```
lessons/            the lessons themselves, one folder per lecture
  course.json       lecture names, lesson titles and links to the original videos
site/               the website: open index.html to watch
  assets/           player.js and player.css, studio.js (animation engine), kit.js (building blocks), fonts
  lessons/          built by npm run build
  narration/        built by npm run build, read by the voice script
  audio/            one folder per voice: sound files and their timings
voice/              the voice script and its pronunciation list
scripts/            build and pack
tests/              checks for the player, the layout, the motion and the math
tools/              save pictures of any moment of a lesson
docs/               guides, licenses and the pictures on this page
```

`site/lessons`, `site/narration` and `site/course.js` are generated, but they are kept in the repository so that anyone can watch without building.

## How it works

Each picture depends only on the time. The player asks the engine to draw the lesson at 83.4 seconds, and it always gets the same picture. That is why pausing, seeking and changing the speed just work, and why the tests can compare pictures.

1. `npm run build` reads the lesson, takes the cues out of the spoken text, and turns formulas into outlines with MathJax.
2. `make_voice.py` voices each line on its own and writes down when it starts and ends.
3. In the browser, `studio.js` joins the two. A cue such as `[n]` lands at the right moment in any voice, and Dot, the guide, picks a spot away from the words.

[How it works](docs/how-it-works.md) goes deeper.

## Known limits

- The player is tested in a simulated page, not in real browsers or on real phones.
- The Qwen part of the voice script is written against the `qwen-tts` 0.1.1 package. It has only run with a stand-in for the model. The part for your own TTS server was tested with a small stand-in server.
- The lessons follow the slides, so things that were only said aloud in the videos may be missing.
- The lessons are short on purpose. They don't replace the lectures, the proofs or the assignments.
- The math checks cover the numbers in the worked examples, not every sentence.

Found a mistake? Please open an issue with the lesson number and the time.

## Credits

- **The course:** [CS224W, Machine Learning with Graphs](https://web.stanford.edu/class/cs224w/), taught by Jure Leskovec at Stanford. The [original videos](https://www.youtube.com/playlist?list=PLoROMvodv4rPLKxIpqhjhPgdQy7imNkDn) are on YouTube, and every lesson links to its own. The lessons are summaries in new words with new drawings. No slides or video from the course are included.
- **Fonts:** Fredoka and Nunito, under the SIL Open Font License.
- **Formulas:** outlines made with MathJax, Apache License 2.0.
- **Included voice:** computer-made with Kokoro-82M, Apache License 2.0.

Details are in [third-party notices](docs/third-party-notices.md).

## License

No license has been chosen yet for the code and the lessons, so please ask before you reuse them. The third-party parts above keep their own licenses.
