# Voices

The player can hold several voices. Pick one under **Settings, Voice**. A voice is a folder in `site/audio` with one sound file per lesson and a `timings.js` that says when each line starts and ends.

The script reads the text from `site/narration`, so run `npm run build` first if you changed a lesson.

## Qwen TTS

Use the Python where Qwen TTS already works. It needs `qwen-tts`, `torch`, `numpy` and `soundfile`.

1. Open `voice/make_voice.py`. The first lines hold everything you may want to change: `MODEL`, `SPEAKER`, `SPEAKER_DOT` (the guide who asks questions), `LANGUAGE`, `STYLE`, `DEVICE` and `BATCH`.
2. Try one lesson:

   ```sh
   python voice/make_voice.py --lessons 1.1
   ```

3. Reload `site/index.html` and pick **Qwen TTS** in the settings.
4. Voice all of them:

   ```sh
   python voice/make_voice.py
   ```

   You can stop at any time and run it again. It carries on where it stopped, and it only voices lines that changed.

- **NVIDIA GPU:** the setup that Qwen's own examples use. `flash-attn` is used if you have it.
- **Mac or processor only:** the script tries it, but it will be much slower.
- **Out of memory:** set `BATCH = 1`, or use the smaller `Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice`, which ignores `STYLE`.
- **Your own cloned voice:** set `MODEL` to `Qwen/Qwen3-TTS-12Hz-1.7B-Base` and fill in `CLONE_AUDIO` and `CLONE_TEXT`.

This part has only run with a stand-in for the model, so try one lesson before you start all 60.

## Your own TTS server

If a server on your computer already makes speech, the script can send it one line at a time. It needs only `numpy` and `soundfile`, not the model.

1. Start your server.
2. Try one lesson:

   ```sh
   python voice/make_voice.py --engine server --lessons 1.1
   ```

3. Reload `site/index.html` and pick **My TTS server** in the settings. Then leave out `--lessons` to voice all of them.

The script sends `POST http://127.0.0.1:8000/tts` with JSON and expects a wav file back:

| Field                   | What it holds                                                                                  |
| ----------------------- | ---------------------------------------------------------------------------------------------- |
| `text`                  | the line to say                                                                                |
| `take`                  | a number. A new one asks for a new reading, for servers that remember what they have made      |
| `ref_audio`, `ref_text` | the clip of the voice to copy, and what is said in it. Only sent if you set them in the script |

- **Another address:** add `--server http://127.0.0.1:9000/speak`, or change `SERVER` in the script.
- **Two voices:** a cloned voice has no second speaker, so Dot sounds like the teacher. For a voice of its own, set `DOT_AUDIO` to a second clip and `DOT_TEXT` to its words. The path is read by the server, so it must exist on the computer where the server runs.
- **Stopping:** every finished line is kept. If the server goes away, the script waits about five minutes. After that, start the server and run the same command again.
- **Missing words:** the script compares the length of the sound with the length of the text. If a line comes back too short or too long, it asks once more, and then goes sentence by sentence.

This part was tested with a small stand-in server, not with a real model behind it.

## Kokoro

The included voice was made this way. It needs `kokoro-onnx`, `numpy` and `soundfile`, and the files `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the kokoro-onnx releases on GitHub.

```sh
python voice/make_voice.py --engine kokoro --kokoro path/to/model/folder --lessons 4.1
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
