#!/usr/bin/env bash
# One-time setup for the offline voice: packages plus ~340 MB of model files.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -x .venv/bin/python ] || python3 -m venv .venv
.venv/bin/pip install -q -r requirements.txt -r requirements-kokoro.txt
mkdir -p models/kokoro
base=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1
for f in kokoro-v1.0.onnx voices-v1.0.bin; do
  [ -f "models/kokoro/$f" ] || { curl -fL -o "models/kokoro/$f.part" "$base/$f" && mv "models/kokoro/$f.part" "models/kokoro/$f"; }
done
