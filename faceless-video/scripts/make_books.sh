#!/usr/bin/env bash
# Voice, render and thumbnail long book videos.
#   scripts/make_books.sh                       every book in content/books
#   scripts/make_books.sh random-walk ...       only these
# Needs scripts/setup_kokoro.sh once (or set TTS_ENGINE=edge-tts).
# BROWSER_EXECUTABLE=/path/to/chrome-headless-shell  skips Remotion's browser download.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -d node_modules ] || npm ci

books=("$@")
[ ${#books[@]} -gt 0 ] || books=($(cd content/books && ls *.yaml | sed 's/\.yaml$//'))
browser=(${BROWSER_EXECUTABLE:+--browser-executable="$BROWSER_EXECUTABLE"})

for slug in "${books[@]}"; do
  .venv/bin/python scripts/long.py "$slug"
  props="{\"slug\":\"$slug\"}"
  npx remotion render LongBook "out/$slug/$slug.mp4" --props="$props" --crf=26 --audio-bitrate=128k "${browser[@]}" --log=warn
  # Even out loudness between books; the picture is copied untouched.
  ffmpeg -v error -y -i "out/$slug/$slug.mp4" -c:v copy -af loudnorm=I=-15:TP=-1.5:LRA=11 \
    -ar 48000 -c:a aac -b:a 128k -movflags +faststart "out/$slug/loud.mp4"
  mv "out/$slug/loud.mp4" "out/$slug/$slug.mp4"
  npx remotion still Thumbnail "out/$slug/thumbnail.jpg" --props="$props" --scale=0.6667 --image-format=jpeg "${browser[@]}" --log=warn
  echo "DONE $slug $(du -h "out/$slug/$slug.mp4" | cut -f1)"
done
