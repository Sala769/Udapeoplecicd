#!/usr/bin/env bash
# One-time setup for the offline voices: packages plus ~430 MB of model files.
# Supertonic is the channel's narrator; Kokoro gives its word timings and is a voice of its own.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -x .venv/bin/python ] || python3 -m venv .venv
.venv/bin/pip install -q -r requirements.txt -r requirements-voice.txt
mkdir -p models/kokoro
base=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1
for f in kokoro-v1.0.onnx voices-v1.0.bin; do
  [ -f "models/kokoro/$f" ] || { curl -fL -o "models/kokoro/$f.part" "$base/$f" && mv "models/kokoro/$f.part" "models/kokoro/$f"; }
done
if [ ! -f models/supertonic/voice.bin ]; then
  name=sherpa-onnx-supertonic-tts-int8-2026-03-06
  curl -fL -o models/supertonic.part "https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/$name.tar.bz2"
  tar xjf models/supertonic.part -C models
  rm models/supertonic.part
  rm -rf models/supertonic
  mv "models/$name" models/supertonic
fi
