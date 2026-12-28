#!/usr/bin/env python3
"""Check a drawn book before voicing it: every cue word must appear, in order, in its scene."""
import sys

import yaml

from long import spoken
from tts import ROOT, norm

bad = 0
for slug in sys.argv[1:]:
    book = yaml.safe_load((ROOT / f"content/books/{slug}.yaml").read_text())
    total = 0
    for scene in book["scenes"]:
        tokens, at = [norm(t) for t in spoken(scene).split()], 0
        total += len(tokens)
        for cue in scene.get("cues", []):
            word = norm(cue.split(":")[0])
            if word in tokens[at:]:
                at = tokens.index(word, at) + 1
            else:
                print(f"{slug}/{scene['id']}: '{cue}' not found in order")
                bad += 1
    print(f"{slug}: {len(book['scenes'])} scenes, {total} words")
sys.exit(bool(bad))
