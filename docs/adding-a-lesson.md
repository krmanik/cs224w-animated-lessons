# Adding a lesson

1. Make a file such as `lessons/20-extra/20.1-friends-of-friends.js`. The name starts with the lesson's id. The rest is for people.
2. List the lesson in `lessons/course.json`: `id`, `title`, `yt` (the YouTube id of the original video), `orig` and `os` (its length as text and in seconds) and `src` (what you based it on). A new lecture also needs a name at the end of `lectures`.
3. Build it and look at it:

   ```sh
   npm run build
   node tools/frames.mjs out.png 3 20.1
   npm run test:layout -- 20.1
   ```

   Without a voice the timing is guessed from the length of the text, so you can check the pictures first.

4. [Voice it](voices.md). The player only plays lessons that have sound.

To change a lesson, edit its file, build, and voice it again. The script only voices the lines that changed.

## A complete lesson

```js
LESSON({
  id: "20.1",
  // formulas, by name. \\t1{...} to \\t9{...} name the parts, so each can be colored or pointed at
  tex: { d: "\\t1{d_v}\\;=\\;\\t2{|N(v)|}" },
  symbols: [{ tex: "d_v", col: "#E0480E", say: "d of v", mean: "how many neighbors node v has" }],
  scenes: [
    {
      name: "Count the neighbors",
      bg: "paper",
      t: "Count the *neighbors*",
      chips: [["n", "degree", "how many neighbors a node has"]],
      say: [
        "Here is a small graph. [n]Node B has three neighbors.",
        "Dot: So its degree is three?",
        "Yes. We write {d_v|d of v} for that number.",
      ],
      draw(S) {
        const nodes = { A: [300, 350], B: [600, 500], C: [300, 700], D: [900, 500] };
        S.net(nodes, "A-B C-B B-D", { col: (n) => (n === "B" ? S.P.orange : S.P.sky) });
        S.pill("degree 3", 600, 390, { q: S.q("n") }); // S.q("n") goes from 0 to 1 when the voice reaches [n]
      },
    },
    {
      name: "In symbols",
      bg: "blue",
      t: "In *symbols*",
      card: [90, 205, 1420, 610],
      say: ["The degree of a node is the size of its neighborhood."],
      draw(S) {
        S.eq("d", 800, 480, 190, { cols: { 1: S.P.mo, 2: S.P.mb } });
      },
    },
  ],
});
```

## The text

- `[n]` marks a cue. Use each name once in a scene.
- `{d_v|d of v}` shows the first part in the caption and says the second.
- A line that starts with `Dot: ` is spoken by the guide.

Write out letters that a voice may swallow. "Node B" works well, a lone "a" doesn't.

## The scene

The picture is always 1600 wide and 900 high, whatever the screen.

| Field     | What it does                                                               |
| --------- | -------------------------------------------------------------------------- |
| `name`    | the scene's name on the progress bar                                       |
| `bg`      | `paper`, `yellow`, `blue`, `pink`, `lilac` or `orange`                     |
| `t`       | the headline. Words between stars are highlighted                          |
| `card`    | a white card: `[x, y, width, height]`                                      |
| `dot`     | where Dot stands: `[x, y, size]`, or `null` for no Dot                     |
| `open`    | an opening scene with a big title: `{ n, t, sub, size }`                   |
| `recap`   | a closing scene: up to four things to remember, at the cues `[a]` to `[d]` |
| `chips`   | the names of new concepts: `[[cue, name, short meaning], ...]`             |
| `draw(S)` | everything else                                                            |

Each chip appears in a row at the bottom of the picture when the voice reaches its cue (a name such as `"n"`, or the number of the spoken line), and it stays for the rest of the scene. The meaning goes into the word list beside the player. Name each concept once in a lesson.

## Building blocks

| Block                             | What it draws                                 |
| --------------------------------- | --------------------------------------------- |
| `S.net(nodes, edges, options)`    | a graph. `"A-B"` is an edge, `"A>B"` an arrow |
| `S.eq(name, x, y, size, options)` | a formula from `tex`, part by part            |
| `S.mat`, `S.vec`                  | a table and a list of numbers                 |
| `S.bars`, `S.plane`               | a bar chart, and axes for points and curves   |
| `S.block`, `S.mach`               | a box, and a box with a turning gear          |
| `S.pill`, `S.txt`, `S.para`       | a label, a word, a paragraph                  |
| `S.ico`                           | a small picture such as a house               |

They live in `site/assets/kit.js` and `site/assets/studio.js`, and the 60 lessons are the best examples. For movement, use `S.q(cue)` as the `q` of a block, so that it grows in when the voice reaches the cue. Avoid anything random: the same second must always give the same picture.

## Looking at pictures

```sh
node tools/frames.mjs out.png 3 4.1 2,3       # scenes 2 and 3, three pictures in a row
node tools/sheet.mjs out.png 4.1 4.2          # every scene of two lessons, two moments each
node tools/strip.mjs out.png 4.1 12.5         # pictures right around second 12.5
node tools/readme-images.mjs                  # the pictures in the README
```
