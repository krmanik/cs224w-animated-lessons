# Voices

The player can hold several voices. Pick one under **Settings, Voice**. A voice is a folder in `site/audio` with one sound file per lesson and a `timings.js` that says when each line starts and ends.

The script reads the text from `site/narration`, so run `npm run build` first if you changed a lesson.

## Qwen TTS

Use the Python where Qwen TTS already works. It needs `qwen-tts`, `torch`, `numpy` and `soundfile`.

1. Open `voice/make_voice.py`. The first lines hold everything you may want to change: `MODEL`, `SPEAKER`, `SPEAKER_DOT` (the guide who asks questions), `LANGUAGE`, `STYLE`, `DEVICE` and `BATCH`.
2. Try one lesson:

   ```sh
   python voice/make_voice.py --engine qwen --lessons 1.1
   ```

3. Reload `site/index.html` and pick **Qwen TTS** in the settings.
4. Voice all of them:

   ```sh
   python voice/make_voice.py --engine qwen
   ```

   You can stop at any time and run it again. It carries on where it stopped, and it only voices lines that changed.

- **NVIDIA GPU:** the setup that Qwen's own examples use. `flash-attn` is used if you have it.
- **Mac or processor only:** the script tries it, but it will be much slower.
- **Out of memory:** set `BATCH = 1`, or use the smaller `Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice`, which ignores `STYLE`.
- **Your own cloned voice:** set `MODEL` to `Qwen/Qwen3-TTS-12Hz-1.7B-Base` and fill in `CLONE_AUDIO` and `CLONE_TEXT`.

This part has only run with a stand-in for the model, so try one lesson before you start all 60.

## Kokoro

The included voice was made this way. It needs `kokoro-onnx`, `numpy` and `soundfile`, and the files `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the kokoro-onnx releases on GitHub.

```sh
python voice/make_voice.py --kokoro path/to/model/folder --lessons 4.1
```

## Your own recordings

Read the text in `site/narration/1.1.json`. Each entry in `segments` is one line. `speakers` says who talks: 0 is the teacher, 1 is Dot.

- **Best:** one file per line, `voice/my_audio/1.1/01.wav`, `02.wav` and so on. The pictures then follow the voice exactly.
- **Quicker:** one file per lesson, `voice/my_audio/1.1.wav`. The script finds the pauses and estimates the rest.

```sh
python voice/make_voice.py --engine files --lessons 1.1
```

Then pick **My audio** in the settings.

## Useful options

| Option                    | What it does                                |
| ------------------------- | ------------------------------------------- |
| `--lessons 1.1 3 5.1-6.2` | one lesson, a whole lecture, or a range     |
| `--redo`                  | voices lines again even if they are done    |
| `--name`, `--label`       | the folder and the menu name of a new voice |

If a word is said wrongly, add it to `voice/pronounce.json` and run the script again. The captions keep the normal spelling.

If you commit a new voice, commit its whole folder together with `site/audio/voices.js`. The `parts` folders are work files, and `.gitignore` leaves them out.
