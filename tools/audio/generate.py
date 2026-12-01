"""Synthesises every sentence in clips.json with the Kokoro voice (British female, bf_emma).

Resumable: clips that already have a .wav are skipped. Run several shards in parallel:

    for s in 0 1 2 3; do python3 generate.py --shard $s --shards 4 & done; wait

Needs: pip install kokoro-onnx soundfile numpy
"""
import argparse
import json
import os

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

here = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser()
ap.add_argument("--clips", default=os.path.join(here, "clips.json"))
ap.add_argument("--model", default=os.path.join(here, "build", "kokoro-q8.onnx"))
ap.add_argument("--voices", default=os.path.join(here, "build", "voices.npz"))
ap.add_argument("--out", default=os.path.join(here, "build", "wav"))
ap.add_argument("--voice", default="bf_emma")
ap.add_argument("--speed", type=float, default=0.95)
ap.add_argument("--shard", type=int, default=0)
ap.add_argument("--shards", type=int, default=1)
a = ap.parse_args()

os.makedirs(a.out, exist_ok=True)
clips = json.load(open(a.clips, encoding="utf8"))
tts = Kokoro(a.model, a.voices)
done = 0
for i, clip in enumerate(clips):
    path = os.path.join(a.out, f"{i}.wav")
    if i % a.shards != a.shard or os.path.exists(path):
        continue
    audio, sr = tts.create(clip["text"], voice=a.voice, speed=a.speed, lang="en-gb")
    sf.write(path + ".tmp.wav", (np.clip(audio, -1, 1) * 32767).astype(np.int16), sr, subtype="PCM_16")
    os.rename(path + ".tmp.wav", path)
    done += 1
print(f"shard {a.shard}: {done} new clips")
