#!/usr/bin/env python3
"""Original calm background music and the series chime, synthesised from scratch,
so there is nothing to license."""
import subprocess

import numpy as np

SR = 48000

# root (MIDI), chords as semitones above the root, seconds per chord, seconds per soft note
MOODS = {
    "night": (50, [(0, 3, 7, 10), (-4, 0, 3, 7), (3, 7, 10, 14), (-2, 2, 5, 9)], 8.0, 2.0),
    "ledger": (48, [(0, 4, 7, 11), (-3, 0, 4, 7), (5, 9, 12, 16), (7, 11, 14, 17)], 7.0, 1.75),
    "grid": (53, [(0, 4, 7, 14), (-5, -1, 2, 9), (-3, 0, 4, 11), (-7, -3, 0, 7)], 6.0, 1.5),
    "trail": (55, [(0, 4, 7, 9), (-7, -3, 0, 4), (-3, 0, 4, 7), (-5, -1, 2, 7)], 8.0, 2.0),
    "blueprint": (52, [(0, 3, 7, 14), (-4, 0, 3, 10), (-9, -5, -2, 2), (-2, 2, 5, 12)], 7.0, 1.75),
    "island": (50, [(0, 4, 7, 11), (5, 9, 12, 16), (2, 5, 9, 12), (7, 11, 14, 17)], 6.0, 0.75),
    "alpine": (52, [(0, 4, 7, 14), (-3, 0, 4, 7), (5, 9, 12, 14), (7, 11, 14, 19)], 6.4, 0.8),
    "mall": (49, [(0, 4, 7, 11), (-3, 0, 4, 9), (2, 5, 9, 12), (7, 11, 14, 17)], 4.8, 0.6),
    "street": (53, [(0, 4, 7, 9), (-3, 0, 4, 7), (5, 9, 12, 16), (-5, -1, 2, 7)], 7.2, 0.9),
    "journey": (48, [(0, 7, 11, 16), (-3, 4, 7, 12), (5, 9, 12, 19), (-5, 2, 7, 11)], 8.0, 1.0),
    "desert": (45, [(0, 3, 7, 12), (1, 5, 8, 12), (-2, 1, 5, 10), (0, 3, 7, 14)], 9.0, 2.25),
}


def hz(note):
    return 440.0 * 2 ** ((note - 69) / 12)


def tone(freq, seconds, partials):
    t = np.arange(int(seconds * SR)) / SR
    return sum(a * np.sin(2 * np.pi * freq * k * t) for k, a in partials)


def bell(freq, seconds, decay):
    wave = tone(freq, seconds, [(1, 1.0), (2, 0.25), (3, 0.08)])
    t = np.arange(len(wave)) / SR
    env = np.minimum(t / 0.02, 1) * np.exp(-t / decay) * np.minimum((seconds - t) / 0.2, 1)
    return wave * env


def add(track, at, wave, gain):
    i = int(at * SR)
    n = max(0, min(len(wave), len(track) - i))
    track[i : i + n] += wave[:n] * gain


def echo(x, delay, gain, repeats=4):
    out = x.copy()
    for k in range(1, repeats + 1):
        d = int(delay * k * SR)
        out[d:] += x[:-d] * gain**k
    return out


def compose(theme, duration):
    root, chords, bar, step = MOODS[theme]
    rng = np.random.default_rng(sum(map(ord, theme)))
    pads = np.zeros((2, int(duration * SR)))
    notes = np.zeros(int(duration * SR))
    for n in range(int(duration / bar) + 1):
        chord = chords[n % len(chords)]
        length = bar + 3.0
        t = np.arange(int(length * SR)) / SR
        env = np.sin(np.clip(t / 3.0, 0, 1) * np.pi / 2) ** 2 * np.sin(np.clip((length - t) / 3.0, 0, 1) * np.pi / 2) ** 2
        for side, detune in enumerate((0.9985, 1.0015)):
            wave = sum(tone(hz(root + s) * detune, length, [(1, 1.0), (2, 0.18)]) for s in chord)
            wave += 0.7 * tone(hz(root + chord[0] - 12), length, [(1, 1.0)])
            add(pads[side], n * bar, wave * env, 0.12)
        for k in range(int(bar / step)):
            if rng.random() < 0.65:
                note = root + 12 + int(rng.choice(chord))
                add(notes, n * bar + k * step, bell(hz(note), 3.0, 0.9), 0.16)
    notes = echo(notes, 0.375, 0.45)
    mix = pads + np.stack([notes, echo(notes, 0.19, 0.5, 1) * 0.85])
    t = np.arange(mix.shape[1]) / SR
    mix *= np.clip(t / 2.0, 0, 1) * np.clip((duration - t) / 4.0, 0, 1)
    return mix * (10 ** (-20 / 20) / np.sqrt(np.mean(mix**2)))  # -20 dBFS RMS


def write_music(theme, duration, path):
    pcm = (np.clip(compose(theme, duration), -1, 1).T * 32767).astype("<i2").tobytes()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ac", "2", "-ar", str(SR),
                    "-i", "-", "-b:a", "160k", str(path)], input=pcm, check=True)


def chime(theme, seconds, rate):
    """Rising bell arpeggio in the book's key, as mono 16-bit PCM."""
    root, chords, _, _ = MOODS[theme]
    out = np.zeros(int(seconds * SR))
    for i, s in enumerate((*chords[0][:3], 12 + chords[0][0])):
        add(out, 0.15 + i * 0.22, bell(hz(root + 12 + s), 2.0, 0.7), 0.13)
    x = np.interp(np.arange(int(seconds * rate)) / rate, np.arange(len(out)) / SR, out)
    return (np.clip(x, -1, 1) * 32767).astype("<i2").tobytes()


def effect(kind):
    """One short sound, synthesised."""
    rng = np.random.default_rng(7)

    def swept(seconds, f0, f1, decay):
        t = np.arange(int(seconds * SR)) / SR
        f = f0 * (f1 / f0) ** (t / seconds)
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / decay) * np.minimum(t / 0.004, 1)

    def noise(seconds, lo, hi, shape):
        n = int(seconds * SR)
        spec = np.fft.rfft(rng.standard_normal(n))
        freq = np.fft.rfftfreq(n, 1 / SR)
        spec *= np.exp(-((np.log(np.maximum(freq, 1) / np.sqrt(lo * hi)) / np.log(hi / lo)) ** 2) * 2)
        x = np.fft.irfft(spec, n)
        return x / np.abs(x).max() * shape(np.linspace(0, 1, n))

    if kind == "whoosh":
        return 0.5 * noise(0.6, 300, 1800, lambda q: np.sin(np.pi * q) ** 2)
    if kind == "coin":
        return 0.35 * sum(np.pad(bell(f, 0.7, 0.18), (int(d * SR), int((0.1 - d) * SR))) for f, d in ((1975, 0), (2637, 0.07)))
    if kind == "thud":
        return swept(0.35, 150, 55, 0.1) + 0.2 * noise(0.35, 100, 700, lambda q: np.exp(-q * 14))
    if kind == "sparkle":
        out = np.zeros(int(1.1 * SR))
        for i, f in enumerate((1319, 1568, 1976, 2637)):
            add(out, i * 0.07, bell(f, 0.8, 0.22), 0.22)
        return out
    if kind == "splash":
        return 0.5 * noise(0.7, 700, 5000, lambda q: np.minimum(q / 0.05, 1) * np.exp(-q * 6))
    if kind == "paper":
        return 0.4 * noise(0.22, 1800, 8000, lambda q: np.sin(np.pi * q) * (0.6 + 0.4 * np.sin(q * 60)))
    if kind == "crunch":
        return 0.45 * noise(0.3, 900, 4000, lambda q: np.exp(-q * 7) * (np.sin(q * 90) > -0.2))
    if kind == "horn":
        t = np.arange(int(1.0 * SR)) / SR
        return 0.16 * sum(np.sin(2 * np.pi * f * t) for f in (311, 370, 466)) * np.minimum(t / 0.08, 1) * np.minimum((1.0 - t) / 0.3, 1)
    return 0.6 * swept(0.14, 420, 900, 0.045)  # pop


def write_effects(events, duration, path, gain):
    track = np.zeros(int(duration * SR))
    made = {}
    for when, kind in events:
        made.setdefault(kind, effect(kind))
        add(track, max(0.0, when), made[kind], gain * (0.45 if kind == "whoosh" else 1.0))
    pcm = (np.clip(track, -1, 1) * 32767).astype("<i2").tobytes()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ac", "1", "-ar", str(SR),
                    "-i", "-", "-b:a", "128k", str(path)], input=pcm, check=True)
