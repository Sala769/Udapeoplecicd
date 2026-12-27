#!/usr/bin/env bash
# One command: script.json -> voice -> video.
#   scripts/render.sh            real voice
#   scripts/render.sh --draft    silent preview with estimated timings (works offline)
# BROWSER_EXECUTABLE=/path/to/chrome-headless-shell  skips Remotion's browser download.
set -euo pipefail
cd "$(dirname "$0")/.."

[ -d node_modules ] || npm ci
[ -x .venv/bin/python ] || { python3 -m venv .venv && .venv/bin/pip install -q -r requirements.txt; }

.venv/bin/python scripts/tts.py "$@"
slug=$(node -p 'require("./content/script.json").slug')
[[ " $* " == *" --draft "* ]] && slug="$slug-draft"

npx remotion render BookShort "out/$slug.raw.mp4" \
  ${BROWSER_EXECUTABLE:+--browser-executable="$BROWSER_EXECUTABLE"}

# Level the audio to about -14 LUFS, the usual target for Shorts and Reels.
if [[ "$slug" == *-draft ]]; then
  mv "out/$slug.raw.mp4" "out/$slug.mp4"
else
  ffmpeg -v error -y -i "out/$slug.raw.mp4" -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 \
    -ar 48000 -c:a aac -b:a 192k -movflags +faststart "out/$slug.mp4"
  rm "out/$slug.raw.mp4"
fi
echo "Wrote out/$slug.mp4"
