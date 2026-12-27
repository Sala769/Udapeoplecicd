#!/usr/bin/env bash
# One command: script -> voice -> video.
#   scripts/render.sh            real voice
#   scripts/render.sh <slug>     content/shorts/<slug>.json -> out/shorts/<slug>/
#   scripts/render.sh --draft    silent preview with estimated timings (works offline)
# BROWSER_EXECUTABLE=/path/to/chrome-headless-shell  skips Remotion's browser download.
set -euo pipefail
cd "$(dirname "$0")/.."

[ -d node_modules ] || npm ci
[ -x .venv/bin/python ] || { python3 -m venv .venv && .venv/bin/pip install -q -r requirements.txt; }

.venv/bin/python scripts/tts.py "$@"
slug="" dir=out
for arg in "$@"; do [[ "$arg" == --* ]] || slug="$arg"; done
[ -z "$slug" ] || dir="out/shorts/$slug"
slug=${slug:-$(node -p 'require("./content/script.json").slug')}
props="{\"short\":\"$slug\"}"
[[ " $* " == *" --draft "* ]] && slug="$slug-draft"

npx remotion render BookShort "$dir/$slug.raw.mp4" --props="$props" \
  ${BROWSER_EXECUTABLE:+--browser-executable="$BROWSER_EXECUTABLE"}

# Level the audio to about -14 LUFS, the usual target for Shorts and Reels.
if [[ "$slug" == *-draft ]]; then
  mv "$dir/$slug.raw.mp4" "$dir/$slug.mp4"
else
  ffmpeg -v error -y -i "$dir/$slug.raw.mp4" -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 \
    -ar 48000 -c:a aac -b:a 192k -movflags +faststart "$dir/$slug.mp4"
  rm "$dir/$slug.raw.mp4"
fi
echo "Wrote $dir/$slug.mp4"
