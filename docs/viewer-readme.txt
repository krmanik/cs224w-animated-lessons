CS224W QUICK LESSONS
====================
Unzip the whole folder, then double-click index.html. Nothing to install.
A voice is already included (Kokoro), so the lessons play straight away.

Space = play or pause, arrows = 10 seconds back or on, shift and arrows = one sentence,
F = full screen, E = fill the page, B = hide or show the lesson list, C = captions,
S = words and symbols, M = mute, N and P = next and previous lesson.
It also works on a phone: hold it sideways for the biggest picture.


VOICE IT WITH YOUR QWEN TTS
---------------------------
Use the same Python where Qwen TTS already works for you.
It needs the packages qwen-tts, torch, numpy and soundfile (qwen-tts brings the rest).

1. Open make_voice.py. The first lines hold everything you may want to change:
   MODEL (name or the folder you downloaded), SPEAKER, SPEAKER_DOT (the cartoon guide
   who asks questions), LANGUAGE, STYLE, DEVICE, BATCH.
2. Try one lesson:      python make_voice.py --lessons 1.1
3. Open index.html again and pick "Qwen TTS" in the Voice menu.
4. Voice all of them:   python make_voice.py
   You can stop at any time and run it again. It carries on where it stopped.

What each option needs
- NVIDIA GPU: the setup Qwen's own examples use. flash-attn is used if you have it.
- Mac (mps) or processor only: the script will try it, but Qwen's guide shows no
  example for these, and it will be much slower.
- Out of memory: set BATCH = 1, or MODEL = "Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice"
  (the small model ignores STYLE).
- Your own cloned voice: set MODEL to "Qwen/Qwen3-TTS-12Hz-1.7B-Base" and fill in
  CLONE_AUDIO and CLONE_TEXT.

This script was tested with Kokoro and with a stand-in for Qwen TTS, not with the
real Qwen model, because the machine that built it could not download that model.


VOICE IT WITH YOUR OWN TTS SERVER
---------------------------------
If a server on your computer already makes speech, the script can send it every line.
This needs only numpy and soundfile.

1. Start your server. The script expects it at http://127.0.0.1:8000/tts
   (another address: add --server http://127.0.0.1:9000/speak).
2. Try one lesson:      python make_voice.py --engine server --lessons 1.1
3. Open index.html again and pick "My TTS server" in the Voice menu.
4. Voice all of them:   python make_voice.py --engine server
   You can stop at any time, also the server. The same command carries on.

It sends JSON with "text" and "take" (a new take asks for a new reading), and expects
a wav back. To choose the voice, set TEACHER_AUDIO and TEACHER_TEXT in make_voice.py.
For a second voice for Dot, set DOT_AUDIO and DOT_TEXT. Without them, both use the
voice of the server. This part was tested with a stand-in server, not with a real model.


AUDIO YOU MADE ANOTHER WAY
--------------------------
Read the text in narration/1.1.json. Each entry in "segments" is one point.
"speakers" says who is talking: 0 is the teacher, 1 is Dot, the cartoon guide.
- Best: one file per point, my_audio/1.1/01.wav, 02.wav, and so on. Reveals are exact.
- Or one file per lesson, my_audio/1.1.wav. Reveal times are then estimated from pauses.
Then run:   python make_voice.py --engine files
and pick "My audio" in the Voice menu.

If a word is said wrongly, add it to pronounce.json and run the script again.


WHERE THE CONTENT COMES FROM
----------------------------
The lessons are short summaries written from the official CS224W slides by Jure
Leskovec (Stanford), with new wording and new diagrams. Every lesson links to its
original video. They are study notes, not a Stanford product.
Voice: Kokoro-82M (Apache 2.0). Formulas drawn with MathJax (Apache 2.0). Fonts: Fredoka and Nunito (OFL).
The characters and drawings were made for these lessons.
