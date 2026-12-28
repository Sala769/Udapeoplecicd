"""Ezra's voice: the old lighthouse keeper Ahmed chose, cloned with Qwen3-TTS.

`content/voice/` holds one recording of him per feeling. A line is spoken in the manner of
its feeling's recording, always with the calm recording's voice print, so he stays the same
man. A take that drifts from him or swallows a word is recorded again.
Installed by scripts/setup_voice.sh.
"""
import dataclasses
import json
import re

import numpy as np

from tts import RATE, ROOT, ffmpeg, kokoro_speech

VOICE = ROOT / "content/voice"
LINES = json.loads((VOICE / "lines.json").read_text())
FEELINGS = tuple(LINES)    # calm, excited, tense, warm, wry, sad
BATCH = 6          # lines recorded together; more needs over 15 GB of memory
TAKES = 4          # at most this many tries for a line
ALIKE, SHORT_ALIKE = 0.4, 0.3   # voice print match a take must reach; under two seconds it is less exact
UNCLEAR = 2.3      # distance from a clear reading of the line that a take must stay under
STOP = 0.7         # seconds of silence between sentences of undirected text
MIN_SENTENCE = 3   # shorter sentences are spoken together with a neighbour
LEVEL = 0.06       # loudness (RMS) that lines are brought most of the way towards
# The clone tends to hurry. A line is slowed until it lasts this many times as long as the clear
# reading of it, but never below MIN_TEMPO, where stretching starts to be heard.
PACE = {"calm": 1.05, "excited": 0.95, "tense": 1.0, "warm": 1.05, "wry": 1.05, "sad": 1.15}
MIN_TEMPO = 0.8
TONE = "highpass=f=45,acompressor=threshold=-22dB:ratio=3:attack=10:release=180"
SETTINGS = ["ezra-1", ALIKE, SHORT_ALIKE, UNCLEAR, STOP, MIN_SENTENCE, LEVEL, PACE, MIN_TEMPO, TONE]

_model = None


def model():
    """(model, a clone prompt per feeling)"""
    global _model
    if _model is None:
        path = ROOT / "models/ezra"
        if not (path / "speech_tokenizer/model.safetensors").exists():
            raise SystemExit("Ezra's voice is not installed: run scripts/setup_voice.sh")
        import torch
        from qwen_tts import Qwen3TTSModel
        qwen = Qwen3TTSModel.from_pretrained(str(path), device_map="cpu", dtype=torch.bfloat16)
        prompts = {f: qwen.create_voice_clone_prompt(str(VOICE / f"{f}.flac"), text)[0] for f, text in LINES.items()}
        voice_print = prompts["calm"].ref_spk_embedding
        _model = qwen, {f: dataclasses.replace(p, ref_spk_embedding=voice_print) for f, p in prompts.items()}
    return _model


def likeness(samples, rate):
    """How much a take sounds like Ezra: about 0.8 at best, below 0.4 for other old men.
    Voice prints are compared after removing what all old male voices share."""
    prints = np.load(VOICE / "prints.npz")
    mine = model()[0].model.extract_speaker_embedding(audio=samples, sr=rate).float().numpy() - prints["others"]
    his = prints["ezra"] - prints["others"]
    return float(mine @ his / np.linalg.norm(mine) / np.linalg.norm(his))


def trim(samples, rate):
    """Cut to the speech, with soft edges."""
    level = np.abs(samples)
    loud = np.flatnonzero(level > 0.012 * level.max())
    samples = samples[max(0, loud[0] - int(0.03 * rate)):loud[-1] + int(0.12 * rate)].copy()
    fade = np.linspace(0, 1, int(0.02 * rate), dtype=np.float32)
    samples[:len(fade)] *= fade
    samples[-len(fade):] *= fade[::-1]
    return samples


def split_sentences(text):
    out = []
    for part in re.split(r"(?<=[.?!])\s+", " ".join(text.split())):
        if out and min(len(part.split()), len(out[-1].split())) < MIN_SENTENCE:
            out[-1] += " " + part
        else:
            out.append(part)
    return out


HOP = 0.01  # seconds between the frames compared below


def features(samples, rate):
    """Mel cepstra without the loudness term, evened out so two different voices compare."""
    size, hop = 1024, HOP * rate
    count = max(1, int(len(samples) / hop))
    padded = np.pad(samples, (size // 2, size))
    frames = np.stack([padded[int(i * hop):int(i * hop) + size] for i in range(count)])
    power = np.abs(np.fft.rfft(frames * np.hanning(size))) ** 2
    mel = 2595 * np.log10(1 + np.fft.rfftfreq(size, 1 / rate) / 700)
    centres = np.linspace(mel[1], 2595 * np.log10(1 + 7000 / 700), 34)
    bank = np.maximum(0, 1 - np.abs(mel - centres[:, None]) / (centres[1] - centres[0]))
    energy = np.log(power @ bank.T + 1e-6 * power.max())
    basis = np.cos(np.pi * np.outer(np.arange(14), np.arange(34) + 0.5) / 34)
    cepstra = energy @ basis.T
    return (cepstra - cepstra.mean(0)) / (cepstra.std(0) + 1e-6)


def follow(times, guide, target):
    """Move times in the guide recording to the same sounds in the target (dynamic time
    warping). Also returns how far apart the two are: swallowed words raise it."""
    a, b = features(*guide), features(*target)
    cost = np.sqrt(((a[:, None] - b[None]) ** 2).sum(-1))
    total = np.full((len(a) + 1, len(b) + 1), np.inf)
    total[0, 0] = 0
    for i in range(len(a)):
        for j in range(len(b)):
            total[i + 1, j + 1] = cost[i, j] + min(total[i, j], total[i, j + 1], total[i + 1, j])
    i, j, match = len(a) - 1, len(b) - 1, {}
    while i >= 0 and j >= 0:
        match.setdefault(i, []).append(j)
        i, j = min(((i - 1, j - 1), (i - 1, j), (i, j - 1)), key=lambda p: total[p[0] + 1, p[1] + 1])
    path = [np.mean(match[k]) if k in match else 0.0 for k in range(len(a))]
    return np.interp(times, np.arange(len(a)) * HOP, np.array(path) * HOP), total[-1, -1] / (len(a) + len(b))


def finish(samples, rate, tempo):
    """Pace, tone, and loudness brought most of the way to the same level: a hush stays a little softer."""
    raw = ffmpeg(["-f", "f32le", "-ac", "1", "-ar", str(rate), "-i", "-", "-af", f"atempo={tempo:.4f},{TONE}",
                  "-f", "f32le", "-"],
                 samples.astype("<f4").tobytes())
    samples = np.frombuffer(raw, "<f4")
    loud = np.abs(samples) > 0.1 * np.abs(samples).max()
    samples = samples * (LEVEL / np.sqrt(np.mean(samples[loud] ** 2))) ** 0.7
    return samples * min(1.0, 0.89 / np.abs(samples).max())


def speak_lines(lines, log=None):
    """[(line, feeling)] -> [(samples, rate, [(word, start, end)])], with no silence around the
    speech. The model reports no word timings, so they are read off a Kokoro reading of the same
    line, which also shows when a take has swallowed a word."""
    import torch
    for line, feel in lines:
        if feel not in FEELINGS:
            raise SystemExit(f"feeling '{feel}' is not one of {', '.join(FEELINGS)}: {line}")
    qwen, prompts = model()
    guides = [kokoro_speech(line, "am_onyx", 0.9) for line, _ in lines]
    best = [None] * len(lines)
    todo = sorted(range(len(lines)), key=lambda i: len(lines[i][0]))
    for take in range(TAKES):
        again = []
        for at in range(0, len(todo), BATCH):
            group = todo[at:at + BATCH]
            torch.manual_seed(1000 * take + at)
            longest = max(len(lines[i][0].split()) for i in group)
            clips, rate = qwen.generate_voice_clone(
                text=[lines[i][0] for i in group], language=["English"] * len(group),
                voice_clone_prompt=[prompts[lines[i][1]] for i in group],
                max_new_tokens=60 + 9 * longest, non_streaming_mode=True)
            for i, clip in zip(group, clips):
                samples = trim(np.asarray(clip, dtype=np.float32), rate)
                guide, guide_rate, timed = guides[i]
                moved, distance = follow([t for _, a, b in timed for t in (a, b)], (guide, guide_rate), (samples, rate))
                alike = likeness(samples, rate)
                short = alike - (ALIKE if len(samples) > 2 * rate else SHORT_ALIKE)
                miss = max(0.0, -short) + max(0.0, distance - UNCLEAR)
                if log is not None:
                    log.append((lines[i], take, round(alike, 2), round(float(distance), 2), len(samples) / rate))
                if best[i] is None or miss < best[i][0]:
                    best[i] = miss, samples, moved
                if best[i][0] > 0:
                    again.append(i)
            print(f"\r  Ezra: take {take + 1}, {min(at + BATCH, len(todo))}/{len(todo)} lines", end="", flush=True)
        print()
        todo = again
        if not todo:
            break
    for i in todo:
        print(f"  WARNING: no clean take, please listen: {lines[i][0]}")
    out = []
    for (_, feel), (_, samples, moved), (_, _, timed) in zip(lines, best, guides):
        wanted = PACE[feel] * (timed[-1][2] - timed[0][1])
        tempo = float(np.clip((moved[-1] - moved[0]) / wanted, MIN_TEMPO, 1.0))
        out.append((finish(samples, rate, tempo), rate,
                    [(word, float(moved[2 * k]) / tempo, float(moved[2 * k + 1]) / tempo)
                     for k, (word, _, _) in enumerate(timed)]))
    return out


def speak_line(line, feel="calm"):
    return speak_lines([(line, feel)])[0]


def speak(text, tmp):
    """(pcm, [(word, start, end)]) for one scene of undirected text, told calmly."""
    parts, words, at = [], [], 0.0
    for samples, rate, timed in speak_lines([(s, "calm") for s in split_sentences(text)]):
        words += [(word, at + start, at + end) for word, start, end in timed]
        parts += [samples, np.zeros(int(STOP * rate), dtype=np.float32)]
        at += (len(samples) + len(parts[-1])) / rate
    pcm = ffmpeg(["-f", "f32le", "-ac", "1", "-ar", str(rate), "-i", "-", "-f", "s16le", "-ar", str(RATE), "-"],
                 np.concatenate(parts).astype("<f4").tobytes())
    return pcm, words
