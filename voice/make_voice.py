#!/usr/bin/env python3
"""Voice the lessons with a local model, then open index.html.

  python make_voice.py --lessons 1.1            one lesson, to try it
  python make_voice.py                          every lesson (safe to stop and run again)
  python make_voice.py --engine qwen            use optional Qwen TTS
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

# ---------------------------------------------------------------
import argparse, json, re, sys, time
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
    ap.add_argument("--engine", choices=["qwen", "files", "kokoro"], default="kokoro")
    ap.add_argument("--lessons", nargs="*", help="for example 1.1 or 3 or 2.1-4.4")
    ap.add_argument("--name", default=None)
    ap.add_argument("--label", default=None)
    ap.add_argument("--from", dest="src", type=Path, default=HERE / "my_audio")
    ap.add_argument("--redo", action="store_true", help="voice again even if it was done before")
    ap.add_argument("--kokoro", type=Path, default=Path("."), help="folder with the two Kokoro model files")
    ARGS = ap.parse_args()
    name = ARGS.name or {"qwen": NAME, "files": "mine", "kokoro": "kokoro"}[ARGS.engine]
    label = (
        ARGS.label
        or {"qwen": LABEL, "files": "My audio", "kokoro": "Kokoro"}[ARGS.engine]
    )
    batch = BATCH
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
            mark = pd / "text.json"
            old = json.loads(mark.read_text(encoding="utf-8")) if mark.exists() else []
            todo = [
                i for i in range(len(segs)) if ARGS.redo or not files[i].exists() or i >= len(old) or old[i] != key[i]
            ]
            if todo and speak is None:
                speak = {"qwen": qwen, "kokoro": kokoro}[ARGS.engine]()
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
