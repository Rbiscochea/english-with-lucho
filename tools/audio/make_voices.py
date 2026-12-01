"""Packs Kokoro voice tensors (.bin, float32) into the .npz file kokoro-onnx expects.

Usage: python3 make_voices.py <voices dir> <out.npz> <voice> [<voice> ...]
"""
import sys
import numpy as np

src, out, names = sys.argv[1], sys.argv[2], sys.argv[3:]
np.savez(out, **{n: np.fromfile(f"{src}/{n}.bin", dtype=np.float32).reshape(-1, 1, 256) for n in names})
