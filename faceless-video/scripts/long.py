#!/usr/bin/env python3
"""content/books/<slug>.yaml -> voice, timings and text files for the long (16:9) format.

    .venv/bin/python scripts/long.py <slug> [--draft]
"""
import asyncio
import hashlib
import json
import os
import re
import sys
import tempfile
from pathlib import Path

import numpy as np
import yaml

import music
import narrator
import tts
from tts import RATE, ROOT, align, chunk_words, decode, ffmpeg, norm, srt_time

GAP, CHAPTER_GAP, REMIND_GAP, TAIL = 0.45, 0.9, 1.2, 2.5
PAUSE = 0.5  # silence after a directed line that does not say how long
SERIES, CARD = "The Ten-Minute Money Shelf", 3.2
# Drawn (cinema) books: loudness of the sound effects.
SFX_GAIN = 0.5
LIST_KEYS = ("cues", "items", "actors", "series", "events", "steps", "rows")


async def speak(text, book, tmp):
    """One scene of narration, cached so that edits only re-voice what changed."""
    engine = "draft" if "--draft" in sys.argv else os.environ.get("TTS_ENGINE") or "narrator"
    fn = {"narrator": tts.narrator, "edge-tts": tts.edge, "elevenlabs": tts.eleven, "kokoro": tts.kokoro, "draft": tts.draft}[engine]
    # The narrator is the same for every book, so a book's own voice and speed only apply to other engines.
    look = narrator.SETTINGS if engine == "narrator" else [book.get("voice"), book.get("speed")]
    key = hashlib.sha1(json.dumps([engine, text, *look]).encode()).hexdigest()
    cache = ROOT / "models/cache"
    cache.mkdir(parents=True, exist_ok=True)
    pcm_file, words_file = cache / f"{key}.pcm", cache / f"{key}.json"
    if pcm_file.exists() and words_file.exists():
        return pcm_file.read_bytes(), json.loads(words_file.read_text())
    settings = {"kokoroVoice": book.get("voice", "am_michael"), "kokoroRate": book.get("speed", "+0%"),
                "voice": book.get("edgeVoice", "en-US-AndrewNeural"), "rate": book.get("speed", "+0%")}
    pcm, words = await fn(text, settings, tmp)
    pcm_file.write_bytes(pcm)
    words_file.write_text(json.dumps(words))
    return pcm, words


def spoken(scene):
    """The narration of a scene as plain text."""
    say = scene["say"]
    return " ".join((say if isinstance(say, str) else " ".join(part["line"] for part in say)).split())


def line_key(line, feel):
    return hashlib.sha1(json.dumps(["line", line, feel, *narrator.SETTINGS]).encode()).hexdigest()


def perform(book, slug):
    """Record every directed line of the film: `say` as a list of {line, feel, pause}.
    Returns {scene number: (pcm, words)}. Lines are kept in content/recordings/<slug>, because the
    voice never reads a line the same way twice; delete a line's two files to have it read again."""
    kept = ROOT / "content/recordings" / slug
    kept.mkdir(parents=True, exist_ok=True)
    directed = {n: [(" ".join(p["line"].split()), p.get("feel", "calm"), float(p.get("pause", PAUSE))) for p in scene["say"]]
                for n, scene in enumerate(book["scenes"]) if isinstance(scene["say"], list)}

    def files(line, feel):
        key = line_key(line, feel)
        return kept / f"{key}.flac", kept / f"{key}.json"
    todo = [pair for pair in dict.fromkeys((line, feel) for part in directed.values() for line, feel, _ in part)
            if not files(*pair)[1].exists()]
    # A few lines at a time, saved as they come: a stopped recording carries on where it was.
    todo.sort(key=lambda pair: len(pair[0]))
    groups = [todo[i:i + narrator.BATCH] for i in range(0, len(todo), narrator.BATCH)]
    for pair, (samples, rate, words) in ((p, r) for g in groups for p, r in zip(g, narrator.speak_lines(g))):
        sound, times = files(*pair)
        ffmpeg(["-f", "f32le", "-ac", "1", "-ar", str(rate), "-i", "-", "-sample_fmt", "s16", str(sound)],
               np.asarray(samples, "<f4").tobytes())
        times.write_text(json.dumps({"line": pair[0], "feel": pair[1],
                                     "words": [[w, round(float(a), 3), round(float(b), 3)] for w, a, b in words]}))
    out = {}
    for n, lines in directed.items():
        pcm, words = bytearray(), []
        for i, (line, feel, pause) in enumerate(lines):
            sound, times = files(line, feel)
            at = len(pcm) / 2 / RATE
            words += [(w, at + a, at + b) for w, a, b in json.loads(times.read_text())["words"]]
            pcm += decode(sound)
            if i < len(lines) - 1:
                pcm += b"\0" * (int(pause * RATE) * 2)
        out[n] = bytes(pcm), words
    return out


def reveal_times(scene, tokens, spans):
    """When each on-screen item appears: at its cue word ("at"), otherwise spread
    over the sentences of the narration."""
    key = next((k for k in LIST_KEYS if isinstance(scene.get(k), list)), None)
    items = scene[key] if key else []
    starts = [spans[0][0]] + [spans[i + 1][0] for i, t in enumerate(tokens[:-1]) if t[-1] in ".?!:;"]
    end = spans[-1][1]
    out, cursor = [], 0
    for i, item in enumerate(items):
        cue = item.get("at") if isinstance(item, dict) else item.split(":")[0] if key == "cues" else None
        hit = None
        if cue:
            hit = next((j for j in range(cursor, len(tokens)) if norm(tokens[j]) == norm(str(cue))), None)
            if hit is None:
                sys.exit(f"cue '{cue}' not found in: {spoken(scene)[:80]}")
        if hit is not None:
            out.append(spans[hit][0])
            cursor = hit + 1
        elif len(starts) >= len(items):
            out.append(starts[i * len(starts) // len(items)])
        else:
            out.append(spans[0][0] + (end - spans[0][0]) * i / len(items))
    return out


def clock(t):
    t = int(t)
    return f"{t // 60}:{t % 60:02}"


async def main():
    slug = sys.argv[1]
    book = yaml.safe_load((ROOT / f"content/books/{slug}.yaml").read_text())
    public, out = ROOT / "public" / slug, ROOT / "out" / slug
    public.mkdir(parents=True, exist_ok=True)
    out.mkdir(parents=True, exist_ok=True)

    audio, words, scenes, chapters, problems, effects, beds = bytearray(), [], [], [], [], [], []
    # The series card and chime follow the opening hook, or its short "like and subscribe"
    # reminder: a `remind` scene in the card format, a `cta` scene in the drawn films.
    card_after = next((i for i, scene in enumerate(book["scenes"])
                       if scene.get("type") == "remind" or scene.get("id") == "cta"), 0)
    # `opening: {at: start}` plays the channel's opening before the hook, `{at: reminder}` plays it after
    # the reminder in place of the series card. `line` is the text under the channel's name, and
    # `short: true` plays it in 4.2 seconds instead of 7.6.
    opening = book.get("opening")

    def play_opening():
        nonlocal audio
        at = len(audio) / 2 / RATE
        short = bool(opening.get("short"))
        length = music.OPENING_SHORT if short else music.OPENING
        audio += b"\0" * (int(length * RATE) * 2)  # the theme plays with the sounds, not with the voice
        scenes.append({"start": round(at, 3), "end": round(len(audio) / 2 / RATE, 3), "reveals": [],
                       "props": {"type": "opening", **{k: v for k, v in opening.items() if k in ("line", "short")}}})
        if short:
            effects.extend([(at, "signature-short"), (at + 0.1, "match"), (at + 0.53, "sparkle"), (at + 0.95, "whoosh"),
                            (at + 1.3, "wave")])
            beds.append((at + 1, at + length, "sea"))
            return
        effects.extend([(at, "signature"), (at + 0.2, "match"), (at + 1.0, "sparkle"), (at + 1.75, "whoosh"), (at + 2.3, "wave"),
                        (at + 2.9, "paper"), (at + 5.3, "hoot")])
        beds.extend([(at + 1.8, at + music.OPENING, "sea")])

    if opening and opening["at"] == "start":
        play_opening()
    performed = {} if "--draft" in sys.argv else perform(book, slug)
    with tempfile.TemporaryDirectory() as tmp:
        for n, scene in enumerate(book["scenes"]):
            text = spoken(scene)
            if "$" in text:
                problems.append(f"scene {n}: write 'dollars', not '$' (the voice misreads it)")
            pcm, timed = performed[n] if n in performed else await speak(text, book, Path(tmp))
            tokens = text.split()
            # "lead": seconds of picture and sound before the first word; "open": the sound it starts with.
            lead = float(scene.get("lead", 0))
            pcm = b"\0" * (int(lead * RATE) * 2) + pcm
            spans = [(a + lead, b + lead) for a, b in align(tokens, timed)]
            nxt = book["scenes"][n + 1] if n + 1 < len(book["scenes"]) else None
            tail = TAIL if nxt is None else CHAPTER_GAP if "chapter" in nxt else REMIND_GAP if scene.get("type") == "remind" else GAP
            tail = scene.get("hold", tail)
            length = int((spans[-1][1] + tail) * RATE) * 2
            offset = len(audio) / 2 / RATE
            audio += pcm[:length].ljust(length, b"\0")
            if "chapter" in scene:
                chapters.append({"at": round(offset, 3), "name": scene["chapter"]})
            words += [{"word": t, "start": round(offset + a, 3), "end": round(offset + b, 3), "scene": n}
                      for t, (a, b) in zip(tokens, spans)]
            props = {k: v for k, v in scene.items() if k not in ("say", "chapter", "bed", "hold")}
            reveals = [round(offset + t, 3) for t in reveal_times(scene, tokens, spans)]
            scenes.append({"start": round(offset, 3), "end": round(len(audio) / 2 / RATE, 3),
                           "reveals": reveals, "props": props})
            if "open" in scene:
                effects += [(scenes[-1]["start"] + 0.2, kind) for kind in scene["open"].split("+")]
            for cue, t in zip(scene.get("cues", []), reveals):
                # "word:thunder" or, for two sounds at once, "word:thunder+wave"
                effects += [(t - 0.1, kind) for kind in (cue.split(":")[1] if ":" in cue else "pop").split("+")]
            beds += [(scenes[-1]["start"], scenes[-1]["end"], kind) for kind in scene.get("bed", [])]
            if n == card_after and opening and opening["at"] == "reminder":
                play_opening()
            elif n == card_after:
                at = len(audio) / 2 / RATE
                audio += music.chime(book["theme"], CARD, RATE)
                scenes.append({"start": round(at, 3), "end": round(len(audio) / 2 / RATE, 3), "reveals": [],
                               "props": {"type": "series", "title": SERIES, "shelf": book["shelf"]}})
            print(f"\r  voiced {n + 1}/{len(book['scenes'])}", end="", flush=True)
    print()

    duration = len(audio) / 2 / RATE
    # Level the voice without the opening's long silence, which would make the levelling drift.
    raw = ["-f", "s16le", "-ac", "1", "-ar", str(RATE)]
    gap = next((slice(*(int(s[k] * RATE) * 2 for k in ("start", "end")))
                for s in scenes if s["props"].get("type") == "opening"), slice(0, 0))
    level = ffmpeg([*raw, "-i", "-", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", *raw, "-"],
                   bytes(audio[:gap.start] + audio[gap.stop:]))
    level = level[:gap.start] + bytes(audio[gap]) + level[gap.start:]
    # The levelling lifts the series card's chime well above the voice, so bring it back down.
    sound = np.frombuffer(level, "<i2").copy()
    for card in (s for s in scenes if s["props"].get("type") == "series"):
        part = slice(int(card["start"] * RATE), int(card["end"] * RATE))
        sound[part] = sound[part] * 0.45
    ffmpeg([*raw, "-i", "-", "-b:a", "160k", str(public / "voice.mp3")], sound.tobytes())
    if book.get("format") == "cinema":
        effects += [(s["start"] - 0.05, "whoosh") for s in scenes[1:]]
        music.write_effects(effects, duration, public / "sfx.mp3", SFX_GAIN, beds,
                            [(w["start"], w["end"]) for w in words])
    # Your own track wins: save it as public/<slug>/custom-music.mp3.
    track = "custom-music.mp3"
    if not (public / track).exists():
        track = "music.mp3"
        music.write_music(book["theme"], duration, public / track)
    chunks = chunk_words(words, max_words=8, max_chars=44)
    (public / "data.json").write_text(json.dumps({
        "slug": slug, "format": book.get("format", "cards"), "thumb": book.get("thumb"), "shelf": book["shelf"], "theme": book["theme"], "book": book["book"], "author": book["author"],
        "duration": round(duration, 3), "music": track,
        "chapters": chapters, "scenes": scenes, "words": words, "chunks": chunks}))

    (out / "captions.srt").write_text("".join(
        f"{i}\n{srt_time(c['start'])} --> {srt_time(c['end'])}\n"
        f"{' '.join(words[j]['word'] for j in c['words'])}\n\n" for i, c in enumerate(chunks, 1)))
    up = book["upload"]
    stamps = "\n".join(f"{clock(c['at'])} {c['name']}" for c in chapters)
    intro = book.get("kind") == "intro"  # about the channel, not about a book
    about = "" if intro else (
        f"Part of {SERIES}.\n\nCHAPTERS\n{stamps}\n\n"
        f"Book: {book['book']} by {book['author']}. All credit to the author. This is an independent "
        f"summary in our own words, not affiliated with or endorsed by the author or publisher.\n")
    (out / "upload.txt").write_text(
        f"TITLE\n{up['title']}\n\nDESCRIPTION\n{up['description'].strip()}\n\n{about}"
        f"Educational content, not financial advice. The narration uses a synthetic voice.\n\n"
        f"HASHTAGS\n{' '.join(up['hashtags'])}\n")
    md = [f"# {book['book']} by {book['author']}"]
    for scene in book["scenes"]:
        if "chapter" in scene:
            md.append(f"## {scene['chapter']}")
        md.append(spoken(scene))
    (out / "script.md").write_text("\n\n".join(md) + "\n")

    count = sum(len(spoken(s).split()) for s in book["scenes"])
    print(f"{slug}: {clock(duration)} ({duration:.0f}s), {count} words, {len(scenes)} scenes, "
          f"longest scene {max(s['end'] - s['start'] for s in scenes):.0f}s")
    for p in problems:
        print("  WARNING:", p)


if __name__ == "__main__":
    asyncio.run(main())
