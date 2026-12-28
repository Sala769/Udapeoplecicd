#!/usr/bin/env python3
"""content/script.json -> public/voice.mp3, public/words.json and the text deliverables.
With a slug, reads content/shorts/<slug>.json and puts the text in out/shorts/<slug>/.

The default engine is the channel's narrator, a local voice (scripts/setup_voice.sh first).
Set TTS_ENGINE to kokoro, edge-tts or elevenlabs for another one.
--draft makes silent audio with estimated timings, to preview visuals offline.
"""
import asyncio
import base64
import difflib
import json
import os
import re
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RATE = 48000          # audio sample rate
SCENE_GAP = 0.2       # pause after each scene, seconds
END_TAIL = 1.2        # hold on the last scene
MAX_CHARS = 20        # per caption chunk


def norm(text):
    return re.sub(r"[^a-z0-9]", "", text.lower())


def ffmpeg(args, data=None):
    return subprocess.run(["ffmpeg", "-v", "error", "-y", *args], input=data,
                          capture_output=True, check=True).stdout


def decode(path):
    return ffmpeg(["-i", str(path), "-f", "s16le", "-ac", "1", "-ar", str(RATE), "-"])


# ---------------------------------------------------------------- engines
# Each returns (pcm_bytes, [(word, start, end), ...]) for one scene.

async def edge(text, script, tmp):
    import edge_tts
    ca = os.environ.get("SSL_CERT_FILE")
    if ca:  # corporate/sandbox proxies: trust their CA in addition to certifi
        from edge_tts import communicate
        communicate._SSL_CTX.load_verify_locations(ca) if hasattr(communicate, "_SSL_CTX") \
            else communicate.SSL_CTX.load_verify_locations(ca)
    com = edge_tts.Communicate(text, script["voice"], rate=script.get("rate", "+0%"),
                               boundary="WordBoundary",
                               proxy=os.environ.get("HTTPS_PROXY"))
    mp3, words = tmp / "scene.mp3", []
    with mp3.open("wb") as out:
        async for chunk in com.stream():
            if chunk["type"] == "audio":
                out.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start = chunk["offset"] / 1e7  # 100 ns units
                words.append((chunk["text"], start, start + chunk["duration"] / 1e7))
    pcm = decode(mp3)
    if not words:
        words = whisper(mp3)
    return pcm, words


def whisper(path):
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        sys.exit("No word timings returned. Run: .venv/bin/pip install faster-whisper")
    model = WhisperModel(os.environ.get("WHISPER_MODEL", "base.en"), compute_type="int8")
    segments, _ = model.transcribe(str(path), word_timestamps=True)
    return [(w.word.strip(), w.start, w.end) for s in segments for w in s.words]


_kokoro = None
STRESS = "ˈˌː"


def phones(text):
    return [c for c in text if c.isalpha() and c not in STRESS]


def kokoro_speech(text, voice, speed):
    """(samples, rate, words). The model reports when each phoneme is spoken; match
    those against each script word's own phonemes to get word timings."""
    global _kokoro
    if _kokoro is None:
        model = ROOT / "models/kokoro"
        if not (model / "kokoro-v1.0.onnx").exists():
            sys.exit("Offline voice is not installed: run scripts/setup_voice.sh")
        from kokoro_onnx import Kokoro
        _kokoro = Kokoro(str(model / "kokoro-v1.0.onnx"), str(model / "voices-v1.0.bin"))
    samples, rate, timings = _kokoro.create_timed(text, voice=voice, speed=speed, lang="en-us")

    spoken = [(t.phoneme, t) for t in timings if phones(t.phoneme)]
    wanted, owner = [], []
    for i, token in enumerate(text.split()):
        found = phones(_kokoro.tokenizer.phonemize(token, "en-us"))
        wanted += found
        owner += [i] * len(found)
    hits = {}
    matcher = difflib.SequenceMatcher(None, wanted, [p for p, _ in spoken], autojunk=False)
    for a, b, n in matcher.get_matching_blocks():
        for k in range(n):
            hits.setdefault(owner[a + k], []).append(spoken[b + k][1])
    words = [(token, hits[i][0].start, hits[i][-1].end)
             for i, token in enumerate(text.split()) if i in hits]
    return samples, rate, words


async def kokoro(text, script, tmp):
    import soundfile
    speed = 1 + float(script.get("kokoroRate", script.get("rate", "+0%")).rstrip("%")) / 100
    samples, rate, words = kokoro_speech(text, script.get("kokoroVoice", "am_michael"), speed)
    wav = tmp / "scene.wav"
    soundfile.write(wav, samples, rate)
    return decode(wav), words


async def narrator(text, script, tmp):
    import narrator as voice
    return voice.speak(text, tmp)


async def eleven(text, script, tmp):
    voice = os.environ.get("ELEVENLABS_VOICE_ID", "pNInz6obpgDQGcFmaJgB")
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{voice}/with-timestamps",
        data=json.dumps({"text": text, "model_id": "eleven_multilingual_v2",
                         "voice_settings": {"speed": 1.07}}).encode(),
        headers={"xi-api-key": os.environ["ELEVENLABS_API_KEY"],
                 "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=120) as res:
        body = json.load(res)
    mp3 = tmp / "scene.mp3"
    mp3.write_bytes(base64.b64decode(body["audio_base64"]))
    al = body["alignment"]
    chars = "".join(al["characters"])
    words = [(m.group(), al["character_start_times_seconds"][m.start()],
              al["character_end_times_seconds"][m.end() - 1])
             for m in re.finditer(r"\S+", chars)]
    return decode(mp3), words


async def draft(text, script, tmp):
    t, words = 0.1, []
    for token in text.split():
        length = 0.14 + 0.032 * len(norm(token))
        words.append((token, t, t + length))
        t += length + (0.3 if token[-1] in ".:" else 0.15 if token[-1] == "," else 0.02)
    return b"\0\0" * int((t + 0.3) * RATE), words


# ---------------------------------------------------------------- alignment

def align(tokens, timed):
    """Give every script token a start/end, matching character by character so
    engines that split or merge words still line up."""
    heard, owner = "", []
    for i, (word, _, _) in enumerate(timed):
        heard += norm(word)
        owner += [i] * len(norm(word))
    wanted = "".join(norm(t) for t in tokens)
    found = {}
    for a, b, n in difflib.SequenceMatcher(None, wanted, heard, autojunk=False).get_matching_blocks():
        for k in range(n):
            found[a + k] = owner[b + k]
    spans, pos = [], 0
    for token in tokens:
        ids = [found[c] for c in range(pos, pos + len(norm(token))) if c in found]
        spans.append((timed[min(ids)][1], timed[max(ids)][2]) if ids else None)
        pos += len(norm(token))
    for i, span in enumerate(spans):  # fill anything the engine skipped
        if span is None:
            start = spans[i - 1][1] if i else 0.0
            later = next((s[0] for s in spans[i + 1:] if s), start + 0.3)
            spans[i] = (start, max(start + 0.05, min(later, start + 0.4)))
    return spans


def chunk_words(words, max_words=4, max_chars=MAX_CHARS):
    """Group into captions of 2-4 words, never across scenes or sentences."""
    sentences, current = [], []
    for i, w in enumerate(words):
        current.append(i)
        last = i + 1 == len(words) or words[i + 1]["scene"] != w["scene"]
        if last or (w["word"][-1] in ".:?!," and w["word"] != "Mr."):
            sentences.append(current)
            current = []
    chunks = []
    for sentence in sentences:
        groups = [[]]
        for i in sentence:
            size = len(" ".join(words[j]["word"] for j in groups[-1] + [i]))
            if groups[-1] and (len(groups[-1]) == max_words or (size > max_chars and len(groups[-1]) >= 2)):
                groups.append([])
            groups[-1].append(i)
        if len(groups) > 1 and len(groups[-1]) == 1 and len(groups[-2]) > 2:
            groups[-1].insert(0, groups[-2].pop())
        chunks += groups
    out = []
    for n, ids in enumerate(chunks):
        start = words[ids[0]]["start"]
        end = words[ids[-1]]["end"] + 0.35
        if n + 1 < len(chunks):
            end = min(end, words[chunks[n + 1][0]]["start"])
        out.append({"start": round(start, 3), "end": round(end, 3), "words": ids})
    return out


def srt_time(t):
    ms = round(t * 1000)
    return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}"


# ---------------------------------------------------------------- main

async def main():
    slug = next((a for a in sys.argv[1:] if not a.startswith("-")), None)
    source = ROOT / (f"content/shorts/{slug}.json" if slug else "content/script.json")
    out = ROOT / (f"out/shorts/{slug}" if slug else "out")
    script = json.loads(source.read_text())
    engines = {"narrator": narrator, "edge-tts": edge, "elevenlabs": eleven, "kokoro": kokoro, "draft": draft}
    name = "draft" if "--draft" in sys.argv else os.environ.get("TTS_ENGINE") or "narrator"
    if name not in engines:
        sys.exit(f"TTS_ENGINE must be one of: {', '.join(engines)}")
    engine = engines[name]
    print(f"Voice engine: {name}")

    audio, words, scenes = bytearray(), [], []
    with tempfile.TemporaryDirectory() as tmp:
        for n, scene in enumerate(script["scenes"]):
            pcm, timed = await engine(scene["narration"], script, Path(tmp))
            if not timed:
                sys.exit(f"No word timings for scene {scene['id']}")
            tokens = scene["narration"].split()
            spans = align(tokens, timed)
            tail = END_TAIL if n == len(script["scenes"]) - 1 else SCENE_GAP
            length = int((spans[-1][1] + tail) * RATE) * 2  # trims the engine's trailing silence
            clip = pcm[:length].ljust(length, b"\0")
            offset = len(audio) / 2 / RATE
            audio += clip
            words += [{"word": t, "start": round(offset + a, 3), "end": round(offset + b, 3),
                       "scene": scene["id"]} for t, (a, b) in zip(tokens, spans)]

            beats, cursor = [], 0
            for beat in scene["beats"]:
                hit = next((i for i in range(cursor, len(tokens))
                            if norm(tokens[i]) == norm(beat["cue"])), None)
                if hit is None:
                    sys.exit(f"Scene {scene['id']}: cue '{beat['cue']}' is not in the narration")
                beats.append(round(offset if not beats else offset + spans[hit][0], 3))
                cursor = hit + 1
            scenes.append({"id": scene["id"], "start": round(offset, 3),
                           "end": round(len(audio) / 2 / RATE, 3), "beats": beats})

    duration = len(audio) / 2 / RATE
    (ROOT / "public").mkdir(exist_ok=True)
    ffmpeg(["-f", "s16le", "-ac", "1", "-ar", str(RATE), "-i", "-",
            "-b:a", "192k", str(ROOT / "public/voice.mp3")], bytes(audio))
    chunks = chunk_words(words)
    (ROOT / "public/words.json").write_text(json.dumps({
        "engine": name, "duration": round(duration, 3),
        "music": (ROOT / "public/music.mp3").exists(),
        "scenes": scenes, "words": words, "chunks": chunks}, indent=1))

    out.mkdir(parents=True, exist_ok=True)
    (out / "captions.srt").write_text("".join(
        f"{i}\n{srt_time(c['start'])} --> {srt_time(c['end'])}\n"
        f"{' '.join(words[j]['word'] for j in c['words'])}\n\n" for i, c in enumerate(chunks, 1)))
    up = script["upload"]
    (out / "upload.txt").write_text(
        f"TITLE\n{up['title']}\n\nDESCRIPTION\n{up['description']}\n\n"
        f"Book: {script['book']} by {script['author']}\n\nHASHTAGS\n{' '.join(up['hashtags'])}\n")
    ((out if slug else ROOT / "content") / "script.md").write_text(
        f"# {script['book']} by {script['author']}: narration\n\n" + "\n\n".join(
            f"## {s.get('kicker', s['id'].upper())}: {s['headline']}\n\n{s['narration']}"
            for s in script["scenes"]) + "\n")

    print(f"Duration: {duration:.1f}s, {len(words)} words, {len(chunks)} captions")
    for s in scenes:
        marks = s["beats"] + [s["end"]]
        gaps = [round(b - a, 1) for a, b in zip(marks, marks[1:])]
        print(f"  {s['id']:12} {s['end'] - s['start']:5.1f}s  visual changes every {gaps}")
        if max(gaps) > 3.2:
            print(f"  WARNING: {s['id']} holds one visual for {max(gaps)}s; add a beat")
    if len(up["title"]) >= 60:
        print("WARNING: title is 60 characters or more")
    if not 60 <= duration <= 75:
        print(f"WARNING: {duration:.1f}s is outside 60-75s; the narrator speaks about 125 words a minute, so aim for 125 to 150")


if __name__ == "__main__":
    asyncio.run(main())
