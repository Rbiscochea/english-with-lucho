#!/usr/bin/env bash
# Makes the slow set: stretches every clip to 80% speed without changing the pitch.
# Usage: ./slow.sh build/wav build/wav_slow
set -euo pipefail
src="${1:-build/wav}"; dst="${2:-build/wav_slow}"
mkdir -p "$dst"
ls "$src"/*.wav | xargs -P4 -I{} sh -c 'ffmpeg -loglevel error -y -i "{}" -filter:a atempo=0.8 "'"$dst"'/$(basename {})"'
