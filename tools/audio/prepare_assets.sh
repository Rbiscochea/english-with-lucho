#!/usr/bin/env bash
# Downloads the Kokoro voice model (published on npm, Apache-2.0) and builds the voice file.
# Needs: node/npm, python3 with numpy.
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p build && cd build
npm pack kokoro-q8-shards kokoro-local-runtime
mkdir -p shards runtime
tar xzf kokoro-q8-shards-*.tgz -C shards
tar xzf kokoro-local-runtime-*.tgz -C runtime
cat shards/package/kokoro-q8.part{0,1,2,3,4,5}.bin > kokoro-q8.onnx
python3 ../make_voices.py runtime/package/voices voices.npz bf_emma
echo "Ready: build/kokoro-q8.onnx and build/voices.npz"
