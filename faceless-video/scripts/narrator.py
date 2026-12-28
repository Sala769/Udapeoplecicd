"""The channel's narrator: Supertonic 3, speaker 6, a low and gravelly American voice.

Each sentence is recorded a few times and the clearest take is kept.
Installed by scripts/setup_voice.sh.
"""
import re

import numpy as np

from tts import RATE, ROOT, ffmpeg, kokoro_speech

SPEAKER, STEPS = 6, 8
TAKES = 3          # the model varies and sometimes swallows a word, so choose from a few
SPEED, PUNCH = 0.95, 0.85  # PUNCH is for sentences of up to five words
STOP = 0.7         # seconds of silence after a sentence; the model pauses at commas itself
MIN_SENTENCE = 3   # shorter sentences are spoken together with a neighbour
TONE = ("highpass=f=45,equalizer=f=140:t=q:w=1:g=1.5,equalizer=f=2600:t=q:w=1:g=1.5,"
        "highshelf=f=8000:g=-1,acompressor=threshold=-24dB:ratio=3:attack=8:release=160")
SETTINGS = [SPEAKER, STEPS, TAKES, SPEED, PUNCH, STOP, MIN_SENTENCE, TONE]

_model = None


def model():
    global _model
    if _model is None:
        path = ROOT / "models/supertonic"
        if not (path / "voice.bin").exists():
            raise SystemExit("The narrator is not installed: run scripts/setup_voice.sh")
        import sherpa_onnx as so
        _model = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(
            num_threads=4,
            supertonic=so.OfflineTtsSupertonicModelConfig(
                duration_predictor=str(path / "duration_predictor.int8.onnx"),
                text_encoder=str(path / "text_encoder.int8.onnx"),
                vector_estimator=str(path / "vector_estimator.int8.onnx"),
                vocoder=str(path / "vocoder.int8.onnx"),
                tts_json=str(path / "tts.json"),
                unicode_indexer=str(path / "unicode_indexer.bin"),
                voice_style=str(path / "voice.bin")))))
    return _model


def split_sentences(text):
    out = []
    for part in re.split(r"(?<=[.?!])\s+", " ".join(text.split())):
        if out and min(len(part.split()), len(out[-1].split())) < MIN_SENTENCE:
            out[-1] += " " + part
        else:
            out.append(part)
    return out


def say(text, speed):
    """One sentence, trimmed to the speech with soft edges."""
    voice = model()
    import sherpa_onnx as so
    config = so.GenerationConfig()
    config.sid, config.speed, config.num_steps, config.extra = SPEAKER, speed, STEPS, {"lang": "en"}
    audio = voice.generate(text, config)
    rate, samples = audio.sample_rate, np.array(audio.samples, dtype=np.float32)
    level = np.abs(samples)
    loud = np.flatnonzero(level > 0.012 * level.max())
    samples = samples[max(0, loud[0] - int(0.03 * rate)):loud[-1] + int(0.12 * rate)].copy()
    fade = np.linspace(0, 1, int(0.02 * rate), dtype=np.float32)
    samples[:len(fade)] *= fade
    samples[-len(fade):] *= fade[::-1]
    return samples, rate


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


def best_take(sentence):
    """(samples, rate, [(word, start, end)]). Supertonic reports no word timings, so they are
    read off a Kokoro reading of the same sentence, which also shows which take is clearest."""
    guide, guide_rate, timed = kokoro_speech(sentence, "am_onyx", 0.9)
    times = [t for _, start, end in timed for t in (start, end)]
    speed = PUNCH if len(sentence.split()) <= 5 else SPEED
    takes = []
    for _ in range(TAKES):
        samples, rate = say(sentence, speed)
        moved, distance = follow(times, (guide, guide_rate), (samples, rate))
        takes.append((distance, samples, moved))
    _, samples, moved = min(takes, key=lambda take: take[0])
    return samples, rate, [(word, float(moved[2 * i]), float(moved[2 * i + 1]))
                           for i, (word, _, _) in enumerate(timed)]


def speak(text, tmp):
    """(pcm, [(word, start, end)]) for one scene."""
    import soundfile
    parts, words, at = [], [], 0.0
    for sentence in split_sentences(text):
        samples, rate, timed = best_take(sentence)
        words += [(word, at + start, at + end) for word, start, end in timed]
        parts += [samples, np.zeros(int(STOP * rate), dtype=np.float32)]
        at += (len(samples) + len(parts[-1])) / rate
    wav = tmp / "scene.wav"
    soundfile.write(wav, np.concatenate(parts), rate, subtype="FLOAT")
    pcm = ffmpeg(["-i", str(wav), "-af", TONE, "-f", "s16le", "-ac", "1", "-ar", str(RATE), "-"])
    return pcm, words
