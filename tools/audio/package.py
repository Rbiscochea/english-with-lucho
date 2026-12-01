"""Joins the clips into small mp3 "sprites" and writes the index the app reads.

Each sprite holds 25 clips separated by silence. index.json maps a normalised sentence
(see ttsKey in js/app.js) to [sprite file, start second, duration].

Usage: python3 package.py <wav dir> <out dir>      e.g.  python3 package.py build/wav ../../audio
Needs: numpy, soundfile and ffmpeg.
"""
import json
import os
import subprocess
import sys

import numpy as np
import soundfile as sf

SR, PER_SPRITE = 24000, 25
here = os.path.dirname(os.path.abspath(__file__))
wav_dir, out = sys.argv[1], sys.argv[2]
clips = json.load(open(os.path.join(here, "clips.json"), encoding="utf8"))
os.makedirs(out, exist_ok=True)
for f in os.listdir(out):
    if f.endswith(".mp3") or f == "index.json":
        os.remove(os.path.join(out, f))

silence = np.zeros(int(0.3 * SR), dtype=np.float32)


def load(i):
    a, sr = sf.read(os.path.join(wav_dir, f"{i}.wav"), dtype="float32")
    assert sr == SR
    loud = np.where(np.abs(a) > 0.01)[0]
    if len(loud):
        a = a[max(0, loud[0] - int(0.03 * SR)): loud[-1] + int(0.06 * SR)]
    peak = np.abs(a).max()
    return a * (0.9 / peak) if peak > 0 else a


present = [i for i in range(len(clips)) if os.path.exists(os.path.join(wav_dir, f"{i}.wav"))]
index = {}
for n, start in enumerate(range(0, len(present), PER_SPRITE)):
    name, parts, pos = f"s{n:02d}.mp3", [silence], len(silence)
    for i in present[start:start + PER_SPRITE]:
        a = load(i)
        index[clips[i]["key"]] = [name, round(pos / SR, 3), round(len(a) / SR, 3)]
        parts += [a, silence]
        pos += len(a) + len(silence)
    tmp = os.path.join(out, "_chunk.wav")
    sf.write(tmp, np.concatenate(parts), SR, subtype="PCM_16")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-ac", "1", "-ar", str(SR), "-b:a", "40k", os.path.join(out, name)], check=True)
    os.remove(tmp)
json.dump(index, open(os.path.join(out, "index.json"), "w"), separators=(",", ":"))
print(len(index), "clips")
