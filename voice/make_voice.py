#!/usr/bin/env python3
"""Voice the lessons with a local model, then open index.html.

  python make_voice.py --lessons 1.1            one lesson, to try it
  python make_voice.py                          every lesson (safe to stop and run again)
  python make_voice.py --engine server          send each line to your own TTS server
  python make_voice.py --engine files           use audio you made yourself (see the guide)

Each point of a lesson is voiced on its own, so the reveals are timed to the real
length of whatever voice you use. Finished points are kept in audio/<NAME>/parts.
In the source folder, run it as python voice/make_voice.py. It then writes to site/audio.
"""

# ---------- change these to suit your Qwen TTS setup ----------
NAME = "qwen"  # folder under audio/, one per voice
LABEL = "Qwen TTS"  # what the player's Voice menu shows
MODEL = "Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice"  # or the path of the folder you downloaded
SPEAKER = "Ryan"  # Ryan and Aiden are Qwen's native English speakers
SPEAKER_DOT = "Aiden"  # the voice of Dot, the cartoon guide who asks questions; same as SPEAKER for one voice
LANGUAGE = "English"
STYLE = "Clear, friendly lecturer, steady pace."  # used by the 1.7B CustomVoice model; "" for none
DEVICE = "auto"  # auto, cuda:0, mps or cpu
BATCH = 4  # points voiced at once; use 1 if you run out of memory
# To use your own cloned voice, set MODEL to a "-Base" model and fill these in:
CLONE_AUDIO = ""  # a short clean recording, e.g. "me.wav"
CLONE_TEXT = ""  # exactly what is said in it

# ---------- for --engine server: a TTS server that is already running ----------
# It gets one line at a time: POST {"text", "take", and "ref_audio" and "ref_text" if you set them}. It answers with a wav.
SERVER = "http://127.0.0.1:8000/tts"
# The voice to copy: a path on the computer where the server runs, and exactly what is said in it.
# Leave both empty to use the voice that the server uses by itself.
TEACHER_AUDIO = ""
TEACHER_TEXT = ""
# A second voice for Dot, the cartoon guide who asks questions. Empty: Dot speaks with the voice of the teacher.
DOT_AUDIO = ""
DOT_TEXT = ""
SERVER_TIMEOUT = 900  # seconds to wait for one line
# ---------------------------------------------------------------
import argparse, io, json, re, sys, time, urllib.error, urllib.request
from pathlib import Path
import numpy as np
import soundfile as sf

HERE = Path(__file__).resolve().parent
# next to the lessons in a packed copy, or in voice/ beside site/ in the source
ROOT = HERE if (HERE / "narration").is_dir() else HERE.parent / "site"
GAP, SLIDE_GAP, TAIL = 0.35, 1.8, 1.4  # seconds of silence after a point, a slide, a lesson


def speakable(text, table):
    for k, v in table.items():
        text = re.sub(r"(?<![\w-])" + re.escape(k) + r"(?![\w])", v, text)
    return text


def qwen():
    import torch
    from qwen_tts import Qwen3TTSModel

    dev = DEVICE
    if dev == "auto":
        dev = "cuda:0" if torch.cuda.is_available() else "mps" if torch.backends.mps.is_available() else "cpu"
    kw = {"device_map": dev, "dtype": torch.bfloat16 if dev.startswith("cuda") else torch.float32}
    if dev.startswith("cuda"):
        try:
            import flash_attn  # noqa: F401  optional, saves GPU memory

            kw["attn_implementation"] = "flash_attention_2"
        except ImportError:
            pass
    print(f"Loading {MODEL} on {dev}")
    m = Qwen3TTSModel.from_pretrained(MODEL, **kw)
    if CLONE_AUDIO:
        p = m.create_voice_clone_prompt(ref_audio=CLONE_AUDIO, ref_text=CLONE_TEXT)
        return lambda t, who: m.generate_voice_clone(text=t, language=[LANGUAGE] * len(t), voice_clone_prompt=p)
    return lambda t, who: m.generate_custom_voice(
        text=t,
        language=[LANGUAGE] * len(t),
        speaker=[SPEAKER_DOT if w else SPEAKER for w in who],
        instruct=[STYLE] * len(t),
    )


def letter_a(t):
    """Kokoro reads the name A as the small word "a". Spelling it "Eigh" makes it say the letter."""
    t = re.sub(r"(?<=[a-z,:] )A\b", "Eigh", t)
    return re.sub(
        r"\b[Aa](?= (?:and|or|to|is|of|has|gets|goes|sends|then|with|plus|minus|times|equals|joins|sees|wins|does|knows|gives|asks|now|here|itself)\b)",
        "Eigh",
        t,
    )


def kokoro():
    from kokoro_onnx import Kokoro

    k = Kokoro(str(ARGS.kokoro / "kokoro-v1.0.onnx"), str(ARGS.kokoro / "voices-v1.0.bin"))

    def go(texts, who):
        out = [k.create(t, voice="am_puck" if w else "af_heart", speed=1.0, lang="en-us") for t, w in zip(texts, who)]
        return [o[0] for o in out], out[0][1]

    return go


def odd_length(x, sr, text, known):
    """
    Speech runs at about 15 letters a second, and one voice keeps its pace. Much faster than its other lines means
    that a part is missing, and much slower that it rambles. known: the pace of the lines that were fine.
    """
    pace = len(text) / max(0.1, len(trim(x, sr)) / sr)
    usual = sorted(known)[len(known) // 2] if len(known) > 4 else 0
    if len(text) > 40 and pace > (usual * 1.35 or 28):
        return "too short"
    if pace < (usual or 15) / 3 and len(text) / max(0.1, pace) > 6:
        return "too long"
    if len(text) > 40:
        known.append(pace)
    return ""


def server_voice(who):
    """The reference clip and its text for this speaker. Empty means: whatever the server uses by itself."""
    if who and DOT_AUDIO:
        return DOT_AUDIO, DOT_TEXT
    return TEACHER_AUDIO, TEACHER_TEXT


def server():
    """One line at a time to a server that is already running. It may be slow, and it may be restarted in between."""
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))  # a local server needs no proxy
    first_take = int(time.time()) if ARGS.redo else 0  # a server that remembers lines needs a new number to read again

    def ask(text, who, take):
        body = {"text": text, "take": take}
        audio, said = server_voice(who)
        if audio:
            body.update(ref_audio=audio, ref_text=said)
        data = json.dumps(body, ensure_ascii=False).encode("utf-8")
        for attempt in range(1, 31):
            request = urllib.request.Request(ARGS.server, data=data, headers={"Content-Type": "application/json"})
            try:
                with opener.open(request, timeout=SERVER_TIMEOUT) as answer:
                    wav = answer.read()
                x, sr = sf.read(io.BytesIO(wav), dtype="float32")
                if not len(x):
                    raise ValueError("the sound is empty")
                return (x.mean(axis=1) if x.ndim > 1 else x), sr
            except urllib.error.HTTPError as e:
                why = e.read().decode("utf-8", "replace")[:300]
                if e.code < 500 or attempt >= 3:  # asking again would not help
                    sys.exit(f"The server refused a line ({e.code}): {why}\nThe line was: {text[:80]}")
                print(f"  the server had a problem ({why[:100]}), trying again", flush=True)
                time.sleep(2)
            except (OSError, ValueError, RuntimeError) as e:  # not running, restarted, cut off, or not a wav
                if attempt == 1:
                    print(f"  no answer from {ARGS.server} ({e}). Trying again for about five minutes", flush=True)
                time.sleep(10)
        sys.exit(f"No answer from {ARGS.server}. Start the server and run the same command: it carries on from here.")

    paces = {}

    def line(text, who):
        known = paces.setdefault(server_voice(who)[0], [])
        for take in (first_take, first_take + 1):
            x, sr = ask(text, who, take)
            odd = odd_length(x, sr, text, known)
            if not odd:
                return x, sr
        # Some servers split a long line and send only the first piece. Sentence by sentence, nothing can get lost.
        print(f"  {odd}, so this line goes sentence by sentence: {text[:60]}", flush=True)
        parts = []
        for one in re.split(r"(?<=[.!?:])\s+", text):
            for take in (first_take, first_take + 1, first_take + 2):
                x, sr = ask(one, who, take)
                if not odd_length(x, sr, one, known):
                    break
            else:
                print(f"    please listen to this one: {one[:80]}", flush=True)
            parts += [trim(x, sr), np.zeros(int(sr * 0.25), dtype=np.float32)]
        return np.concatenate(parts[:-1]), sr

    def go(texts, who):
        out = [line(t, w) for t, w in zip(texts, who)]
        return [o[0] for o in out], out[0][1]

    return go


def trim(x, sr):
    x = np.asarray(x, dtype=np.float32).squeeze()
    if x.ndim > 1:
        x = x.mean(axis=-1 if x.shape[-1] < x.shape[0] else 0)
    loud = np.flatnonzero(np.abs(x) > 0.008)
    if not len(loud):
        return x[: int(sr * 0.2)]
    pad = int(sr * 0.05)
    return x[max(0, loud[0] - pad) : loud[-1] + pad]


def slide_starts(lid):
    return set(json.loads((ROOT / "narration" / f"{lid}.json").read_text(encoding="utf-8"))["slide_starts"])


def own_audio(folder, lid, segs):
    """Audio made elsewhere: <folder>/<lesson>/01.wav, 02.wav ... or one <folder>/<lesson>.wav."""
    d = folder / lid
    if d.is_dir():
        got = {
            int(p.stem): p
            for p in d.iterdir()
            if p.stem.isdigit() and p.suffix.lower() in (".wav", ".mp3", ".flac", ".ogg")
        }
        miss = [i for i in range(1, len(segs) + 1) if i not in got]
        if miss:
            print(f"  {lid}: skipped, missing point {miss[0]:02d}")
            return None
        return [sf.read(got[i + 1], dtype="float32") for i in range(len(segs))]
    for ext in (".wav", ".mp3", ".flac", ".ogg"):
        if (folder / (lid + ext)).exists():
            return sf.read(folder / (lid + ext), dtype="float32")
    return None


def whole_file_times(x, sr, segs):
    """One file for the lesson: share time by text length, then move each cut to the nearest pause."""
    if x.ndim > 1:
        x = x.mean(axis=1)
    hop = int(sr * 0.02)
    e = np.array([np.sqrt(np.mean(x[i : i + hop] ** 2)) for i in range(0, max(1, len(x) - hop), hop)])
    quiet = e < max(0.004, np.percentile(e, 90) * 0.08)
    mids, i = [], 0
    while i < len(quiet):
        if quiet[i]:
            j = i
            while j < len(quiet) and quiet[j]:
                j += 1
            if (j - i) * 0.02 > 0.18:
                mids.append(j * 0.02 - 0.05)
            i = j
        i += 1
    w = np.array([len(s) + 12 for s in segs], float)
    est = np.concatenate([[0], np.cumsum(w)[:-1] / w.sum() * len(x) / sr])
    out = [0.0]
    for t in est[1:]:
        c = [m for m in mids if abs(m - t) < 3 and m > out[-1] + 0.4]
        out.append(min(c, key=lambda m: abs(m - t)) if c else max(t, out[-1] + 0.4))
    return x, out


def save(outdir, lid, x, sr):
    try:
        name = lid + ".mp3"
        sf.write(
            outdir / name, x, sr, format="MP3", subtype="MPEG_LAYER_III", bitrate_mode="CONSTANT", compression_level=0.8
        )
    except Exception:
        try:  # a soundfile that knows MP3, but not these settings
            sf.write(outdir / name, x, sr, format="MP3")
        except Exception:  # an older one without MP3: the wav is about ten times bigger, but plays the same
            (outdir / name).unlink(missing_ok=True)
            name = lid + ".wav"
            sf.write(outdir / name, x, sr)
    return name


def register(name, label, new):
    """Merge finished lessons into timings.js and list the voice for the player."""
    f = ROOT / "audio" / name / "timings.js"
    cur = {"name": label, "lessons": {}}
    if f.exists():
        cur = json.loads(re.search(r"VOICE\([^,]+,(.*)\);", f.read_text(encoding="utf-8"), re.S).group(1))
    cur["name"] = label
    cur["lessons"].update(new)
    f.write_text(f"VOICE({json.dumps(name)},{json.dumps(cur, ensure_ascii=False)});\n", encoding="utf-8")
    vf = ROOT / "audio" / "voices.js"
    v = json.loads(re.search(r"\[.*\]", vf.read_text(encoding="utf-8")).group(0)) if vf.exists() else []
    v = [name] + [q for q in v if q != name] if name not in v else v
    vf.write_text(f"window.VOICES={json.dumps(v)};\n", encoding="utf-8")


def pick(ids, want):
    if not want:
        return ids
    out = []
    for w in want:
        if "-" in w:
            a, b = w.split("-")
            out += ids[ids.index(a) : ids.index(b) + 1]
        else:
            out += [i for i in ids if i == w or i.split(".")[0] == w]
    return out


def main():
    global ARGS
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", choices=["qwen", "server", "files", "kokoro"], default="qwen")
    ap.add_argument("--lessons", nargs="*", help="for example 1.1 or 3 or 2.1-4.4")
    ap.add_argument("--name", default=None)
    ap.add_argument("--label", default=None)
    ap.add_argument("--from", dest="src", type=Path, default=HERE / "my_audio")
    ap.add_argument("--server", default=SERVER, help="address of your TTS server, for --engine server")
    ap.add_argument("--redo", action="store_true", help="voice again even if it was done before")
    ap.add_argument("--kokoro", type=Path, default=Path("."), help="folder with the two Kokoro model files")
    ARGS = ap.parse_args()
    name = ARGS.name or {"qwen": NAME, "server": "server", "files": "mine", "kokoro": "kokoro"}[ARGS.engine]
    label = (
        ARGS.label
        or {"qwen": LABEL, "server": "My TTS server", "files": "My audio", "kokoro": "Kokoro"}[ARGS.engine]
    )
    batch = 1 if ARGS.engine == "server" else BATCH  # one at a time, so that a stop never costs more than one line
    key = lambda s: [int(q) for q in s.split(".")]
    ids = pick(sorted((p.stem for p in (ROOT / "narration").glob("*.json")), key=key), ARGS.lessons)
    table = {k: v for k, v in json.loads((HERE / "pronounce.json").read_text(encoding="utf-8")).items() if k[0] != "_"}
    outdir = ROOT / "audio" / name
    outdir.mkdir(parents=True, exist_ok=True)
    speak, t0 = None, time.time()
    for n, lid in enumerate(ids, 1):
        script = json.loads((ROOT / "narration" / f"{lid}.json").read_text(encoding="utf-8"))
        segs, who = script["segments"], script["speakers"]
        if ARGS.engine == "files":
            got = own_audio(ARGS.src, lid, segs)
            if got is None:
                continue
            if isinstance(got, tuple):
                x, times = whole_file_times(got[0], got[1], segs)
                f = save(outdir, lid, x, got[1])
                register(
                    name, label, {lid: {"f": f, "d": round(len(x) / got[1], 2), "t": [round(t, 2) for t in times]}}
                )
                print(f"[{n}/{len(ids)}] {lid} ready, reveal times estimated from pauses")
                continue
            srs = {g[1] for g in got}
            if len(srs) > 1:
                sys.exit(f"{lid}: the files have different sample rates {srs}")
            parts, sr = [g[0] for g in got], srs.pop()
        else:
            pd = outdir / "parts" / lid
            pd.mkdir(parents=True, exist_ok=True)
            files = [pd / f"{i + 1:02d}.wav" for i in range(len(segs))]
            said = [speakable(letter_a(s) if ARGS.engine == "kokoro" else s, table) for s in segs]
            key = [f"{w}:{s}" for w, s in zip(who, said)]
            if ARGS.engine == "server":  # another reference clip means another voice, so voice those lines again
                key = [f"{server_voice(w)[0]}:{k}" for w, k in zip(who, key)]
            mark = pd / "text.json"
            old = json.loads(mark.read_text(encoding="utf-8")) if mark.exists() else []
            todo = [
                i for i in range(len(segs)) if ARGS.redo or not files[i].exists() or i >= len(old) or old[i] != key[i]
            ]
            if todo and speak is None:
                speak = {"qwen": qwen, "server": server, "kokoro": kokoro}[ARGS.engine]()
            for b in range(0, len(todo), batch):
                idx = todo[b : b + batch]
                wavs, sr = speak([said[i] for i in idx], [who[i] for i in idx])
                for i, w in zip(idx, wavs):
                    sf.write(files[i], np.asarray(w).squeeze(), sr)
                old = [
                    (
                        key[i]
                        if files[i].exists() and (i in todo[: b + batch] or (i < len(old) and old[i] == key[i]))
                        else ""
                    )
                    for i in range(len(segs))
                ]
                mark.write_text(json.dumps(old, ensure_ascii=False), encoding="utf-8")
            parts = []
            for f in files:
                x, sr = sf.read(f, dtype="float32")
                parts.append(x)
        starts, t, times, ends, buf = slide_starts(lid), 0.0, [], [], []
        for i, x in enumerate(parts):
            x = trim(x, sr)
            x = x * (0.08 / max(1e-3, float(np.sqrt(np.mean(x**2)))))  # same loudness for every point and speaker
            gap = TAIL if i == len(parts) - 1 else SLIDE_GAP if i + 1 in starts else GAP
            times.append(round(t, 2))
            ends.append(round(t + len(x) / sr, 2))
            buf += [x, np.zeros(int(sr * gap), dtype=np.float32)]
            t += len(x) / sr + int(sr * gap) / sr
        x = np.concatenate(buf)
        x *= 0.89 / max(0.05, float(np.abs(x).max()))
        f = save(outdir, lid, x, sr)
        register(name, label, {lid: {"f": f, "d": round(len(x) / sr, 2), "t": times, "e": ends}})
        print(
            f"[{n}/{len(ids)}] {lid} ready, {t / 60:.1f} min of audio ({(time.time() - t0) / 60:.1f} min so far)",
            flush=True,
        )
    print("Done. Open index.html and pick the voice in the Voice menu.")


if __name__ == "__main__":
    main()
