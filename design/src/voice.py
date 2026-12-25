"""Record the narration of the lessons with Kokoro (Apache-2.0, runs offline).

    pip install kokoro-onnx soundfile numpy        (ffmpeg and node are needed too)
    python3 design/src/voice.py KOKORO_ONNX VOICES_BIN [17-38]

Reads narration.js, writes assets/lessons/lesson-NN.mp3 and timing.json
(the start and end of every sentence, which the scenes follow).
With a range, only those lessons are recorded and the other times are kept.
"""
import hashlib, json, re, subprocess, sys, tempfile
from pathlib import Path
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer

HERE = Path(__file__).resolve().parent
OUT = HERE.parent.parent / "assets" / "lessons"
VOICE, SPEED, RATE = "af_heart", 0.96, 24000
CLEAN = "highpass=f=70,acompressor=threshold=-20dB:ratio=2:attack=12:release=180,loudnorm=I=-17:TP=-1.5:LRA=9,aresample=24000"
model, tok = Kokoro(sys.argv[1], sys.argv[2]), Tokenizer()
work = Path(tempfile.mkdtemp())


def say(line):
    """A line is [sceneSecond, sentence, how to say it if it differs]."""
    text = (line[2] if len(line) > 2 else line[1]).replace("\u2019", "'").replace("\u201c", "").replace("\u201d", "")
    keep = work / (hashlib.sha1(text.encode()).hexdigest()[:16] + ".npy")
    if keep.exists():
        return np.load(keep)
    ph = tok.phonemize(text, "en-us").replace("\u026a\u0279\u02c8\u00e6ns\u025bl", "\u026a\u0279\u02c8\u0251\u02d0ns\u025bl").replace("p\u02c8\u028a\u0279\u0279i\u0259", "p\u028a\u0279j\u02c8\u0251\u02d0").replace("t\u02c8\u0251\u02d0m\u0259n", "to\u028am\u02c8\u0251\u02d0n")
    if re.search(r"\b(pod|partner|key) A\b", text, re.I):
        ph = re.sub("(p\u02c8\u0251\u02d0d|p\u02c8\u0251\u02d0\u0279tn\u025a|k\u02c8i\u02d0) \u0250(?=[ ,.])", "\\1 \u02c8e\u026a", ph)
    wave, rate = model.create(ph, voice=VOICE, speed=SPEED, lang="en-us", is_phonemes=True)
    assert rate == RATE
    loud = np.where(np.abs(wave) > 0.012)[0]
    wave = wave[max(0, loud[0] - 480):loud[-1] + 1680].astype("float32").copy()
    wave[:192] *= np.linspace(0, 1, 192); wave[-960:] *= np.linspace(1, 0, 960)
    np.save(keep, wave)
    return wave


quiet = lambda s: np.zeros(int(s * RATE), dtype="float32")
lessons = json.loads(subprocess.check_output(["node", "-e", "process.stdout.write(JSON.stringify(require(process.argv[1])))", str(HERE / "narration.js")]))
timing = {}
first, last = map(int, sys.argv[3].split("-")) if len(sys.argv) > 3 else (1, len(lessons))
for n, lesson in enumerate(lessons, 1):
    if not first <= n <= last:
        continue
    track, t, steps = [quiet(.35)], .35, []
    for part in lesson:
        step = {"a": round(t, 2), "s": []}
        for line in part["s"]:
            w = say(line); d = len(w) / RATE
            step["s"].append([round(t, 2), round(t + d, 2)]); track += [w, quiet(.30)]; t += d + .30
        track.append(quiet(.25)); t += .25
        w = say(part["i"]); d = len(w) / RATE
        step["i"] = [round(t, 2), round(t + d, 2)]; track += [w, quiet(.95)]; t += d + .95
        step["b"] = round(t, 2); steps.append(step)
    wav = work / "lesson.wav"; sf.write(wav, np.concatenate(track), RATE)
    mp3 = OUT / f"lesson-{n:02d}.mp3"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav), "-af", CLEAN, "-ac", "1", "-c:a", "libmp3lame", "-b:a", "64k", str(mp3)], check=True)
    timing[n] = {"d": round(t, 2), "st": steps}; print(mp3.name, round(t, 1), "s", flush=True)
old = json.loads((HERE / "timing.json").read_text()) if (HERE / "timing.json").exists() else []
keep = {i: o for i, o in enumerate(old, 1)} | timing
(HERE / "timing.json").write_text(json.dumps([keep.get(i) for i in range(1, max(keep) + 1)], separators=(",", ":")))
