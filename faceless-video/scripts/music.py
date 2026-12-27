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
