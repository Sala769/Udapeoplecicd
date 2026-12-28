#!/usr/bin/env bash
# One-time setup for the offline voices: about 6 GB of packages and 5 GB of model files.
# Qwen3-TTS speaks as Ezra; Kokoro gives his word timings and is a voice of its own.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -x .venv/bin/python ] || python3 -m venv .venv
.venv/bin/pip install -q -r requirements.txt -r requirements-voice.txt
mkdir -p models/kokoro
base=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1
for f in kokoro-v1.0.onnx voices-v1.0.bin; do
  [ -f "models/kokoro/$f" ] || { curl -fL --retry 5 -o "models/kokoro/$f.part" "$base/$f" && mv "models/kokoro/$f.part" "models/kokoro/$f"; }
done
# Pinned, so that the voice cannot change under us.
base=https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base/resolve/fd4b254389122332181a7c3db7f27e918eec64e3
for f in config.json generation_config.json preprocessor_config.json tokenizer_config.json vocab.json merges.txt model.safetensors \
  speech_tokenizer/config.json speech_tokenizer/configuration.json speech_tokenizer/preprocessor_config.json speech_tokenizer/model.safetensors; do
  [ -f "models/ezra/$f" ] && continue
  mkdir -p "models/ezra/$(dirname "$f")"
  curl -fL --retry 5 -o "models/ezra/$f.part" "$base/$f" && mv "models/ezra/$f.part" "models/ezra/$f"
done
