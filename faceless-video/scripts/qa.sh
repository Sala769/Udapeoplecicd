#!/usr/bin/env bash
# Pull one frame every N seconds (default 5) for a visual check.  scripts/qa.sh out/video.mp4 [N]
set -euo pipefail
dir="$(dirname "$1")/frames"
rm -rf "$dir" && mkdir -p "$dir"
ffmpeg -v error -i "$1" -vf "fps=1/${2:-5}:round=up" "$dir/frame_%02d.png"
ffmpeg -v error -pattern_type glob -i "$dir/frame_*.png" -vf "scale=360:-1,tile=5x3:padding=8:color=red" -frames:v 1 "$dir/sheet.png"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate:format=duration -of default=nw=1 "$1"
echo "Frames in $dir"
