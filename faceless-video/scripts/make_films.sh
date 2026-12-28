#!/usr/bin/env bash
# Voice, render and thumbnail the drawn (cinema) book films.
#   scripts/make_films.sh rich-dad-poor-dad ...
# Needs scripts/setup_voice.sh once. Set BROWSER_EXECUTABLE to skip Remotion's browser download.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -d node_modules ] || npm ci
[ -f public/paper.png ] || .venv/bin/python scripts/paper.py
browser=(${BROWSER_EXECUTABLE:+--browser-executable="$BROWSER_EXECUTABLE"})
for slug in "$@"; do
  .venv/bin/python scripts/check_cues.py "$slug"
  .venv/bin/python scripts/long.py "$slug"
  props="{\"slug\":\"$slug\"}"
  npx remotion render src/film.tsx Film "out/$slug/raw.mp4" --props="$props" --crf=22 --audio-bitrate=192k --concurrency="${CONCURRENCY:-4}" "${browser[@]}" --log=error
  # Even out loudness between books; the picture is copied untouched.
  ffmpeg -v error -y -i "out/$slug/raw.mp4" -c:v copy -af loudnorm=I=-15:TP=-1.5:LRA=11 \
    -ar 48000 -c:a aac -b:a 192k -movflags +faststart "out/$slug/$slug.mp4"
  rm "out/$slug/raw.mp4"
  # A short (`shape: tall`) has no thumbnail of its own.
  grep -q "^shape: tall" "content/books/$slug.yaml" ||
    npx remotion still src/film.tsx Poster "out/$slug/thumbnail.jpg" --props="$props" --scale=0.6667 --image-format=jpeg --jpeg-quality=92 "${browser[@]}" --log=error
  echo "DONE $slug $(du -h "out/$slug/$slug.mp4" | cut -f1)"
done
