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
    "harbor": (45, [(0, 7, 12, 15), (-4, 3, 8, 12), (3, 7, 10, 15), (-2, 5, 10, 14)], 7.0, 0.875),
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


OPENING = 7.6  # seconds of the channel's opening, drawn in src/cinema/opening.tsx


OPENING_SHORT = 4.2
# When the big moments of the full opening fall in the short one.
SHORT_TIMES = (0, 1.0, 2.07, 4.0, OPENING), (0, 0.53, 1.2, 2.13, OPENING_SHORT)


def signature(seconds):
    """The channel's theme, the same in every video. A hush while the match is
    struck, a rising figure as the lantern lights (1.0 s), a lift out over the bay (2.1 s) and the
    full chord as the name lights up (4.0 s). The short opening plays the same tune faster."""
    def when(t):
        return float(np.interp(t, *SHORT_TIMES)) if seconds < OPENING else t
    out, notes = np.zeros(int(seconds * SR)), np.zeros(int(seconds * SR))
    for at, length, chord, gain in ((0.0, 2.9, (45, 52), 0.05), (2.0, 2.5, (41, 53, 57, 60, 64), 0.05),
                                    (3.95, OPENING - 3.95, (36, 48, 55, 60, 64, 67), 0.065)):
        at, length = when(at), when(at + length) - when(at)
        t = np.arange(int(length * SR)) / SR
        swell = np.minimum(t / 0.7, 1) ** 1.5 * np.minimum((length - t) / (1.8 if at > 3 else min(0.8, length / 2)), 1)
        for note in chord:
            for detune in (0.997, 1.0, 1.003):  # three slightly different strings per note
                add(out, at, tone(hz(note) * detune, length, [(1, 1), (2, 0.45), (3, 0.25), (4, 0.12)]) * swell, gain / 3)
    for at, note, gain in ((1.0, 69, 0.10), (1.27, 72, 0.11), (1.54, 76, 0.12), (2.08, 77, 0.15), (2.45, 76, 0.12),
                           (2.72, 72, 0.12), (3.1, 74, 0.13), (3.55, 71, 0.12), (4.0, 72, 0.17), (4.0, 79, 0.11),
                           (4.45, 76, 0.12), (4.75, 79, 0.13), (5.05, 84, 0.15)):
        add(notes, when(at), bell(hz(note), 2.6, 0.9), gain)
    out += echo(notes, 0.27, 0.35, 3)
    t = np.arange(int(1.2 * SR)) / SR
    for at, gain in ((2.02, 0.3), (3.98, 0.42)):  # a soft low drum
        add(out, when(at), np.sin(2 * np.pi * (48 * t + 5 * (1 - np.exp(-t / 0.05)))) * np.exp(-t / 0.3), gain)
    out *= np.minimum((len(out) - np.arange(len(out))) / (0.5 * SR), 1)
    return np.tanh(out)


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

    if kind == "signature":
        return signature(OPENING)
    if kind == "signature-short":
        return signature(OPENING_SHORT)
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
    if kind == "thunder":
        n = int(5.0 * SR)
        t = np.arange(n) / SR
        crack = noise(5.0, 400, 7000, lambda q: np.exp(-q * 5 / 0.09) + 0.5 * np.exp(-np.abs(q * 5 - 0.16) / 0.05) + 0.3 * np.exp(-np.abs(q * 5 - 0.34) / 0.08))
        rolls = sum(g * np.exp(-((t - at) / w) ** 2) for at, w, g in ((0.12, 0.25, 1), (0.8, 0.45, 0.75), (1.7, 0.6, 0.55), (2.9, 0.9, 0.35)))
        rumble = noise(5.0, 35, 170, lambda q: rolls * np.minimum((1 - q) / 0.2, 1))
        return 0.95 * np.tanh(0.9 * crack + 2.2 * rumble / np.abs(rumble).max())
    if kind == "wave":
        rise = lambda q: np.clip(q / 0.3, 0, 1) ** 2 * np.exp(-np.maximum(q - 0.3, 0) * 5)  # noqa: E731
        return 0.75 * noise(3.0, 250, 4200, rise) + 0.55 * noise(3.0, 50, 260, rise)
    if kind == "creak":
        n = int(0.9 * SR)
        t = np.arange(n) / SR
        slip = (np.cumsum(34 + 42 * np.sin(np.pi * t / 0.9) + 5 * np.sin(31 * t)) / SR) % 1
        ring = sum(np.sin(2 * np.pi * f * slip / 60) * np.exp(-slip * d) for f, d in ((420, 7), (780, 9), (1330, 12)))
        return 0.22 * ring * np.sin(np.pi * t / 0.9)
    if kind == "gull":
        out = np.zeros(int(1.7 * SR))
        for i, (at, long) in enumerate(((0, 0.42), (0.5, 0.3), (0.86, 0.26), (1.18, 0.24))):
            t = np.arange(int(long * SR)) / SR / long
            phase = 2 * np.pi * np.cumsum(1150 + 750 * np.sin(np.pi * np.minimum(t * 1.25, 1)) - 60 * i) * long / len(t)
            add(out, at, (np.sin(phase) + 0.5 * np.sin(2 * phase) + 0.25 * np.sin(3 * phase)) * np.sin(np.pi * t) ** 0.7, 0.11)
        return out
    if kind == "hoot":
        out = np.zeros(int(1.5 * SR))
        for at, long in ((0, 0.28), (0.42, 0.16), (0.64, 0.5)):
            t = np.arange(int(long * SR)) / SR
            f = 392 * (1 + 0.05 * np.sin(np.pi * t / long))
            tone_ = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.18 * np.sin(4 * np.pi * np.cumsum(f) / SR)
            add(out, at, tone_ * np.sin(np.pi * t / long) ** 0.6, 0.34)
        return out
    if kind == "match":
        return 0.45 * noise(1.3, 1500, 9000, lambda q: np.minimum(q / 0.02, 1) * (np.exp(-q * 16) + 0.28 * np.exp(-((q - 0.22) / 0.12) ** 2) + 0.05 * (1 - q)))
    if kind == "knock":
        out = np.zeros(int(0.9 * SR))
        for i in range(3):
            add(out, i * 0.23, swept(0.16, 330, 170, 0.03) + 0.35 * noise(0.16, 500, 2400, lambda q: np.exp(-q * 22)), 0.8)
        return out
    if kind == "bell":
        t = np.arange(int(2.6 * SR)) / SR
        return 0.2 * sum(g * np.sin(2 * np.pi * 740 * k * t) * np.exp(-t / d) for k, g, d in ((1, 1, 0.9), (2.01, 0.6, 0.6), (2.74, 0.5, 0.4), (5.4, 0.25, 0.15))) * np.minimum(t / 0.002, 1)
    if kind == "break":
        out = 0.6 * noise(1.4, 300, 5000, lambda q: np.exp(-q * 7) * (rng.random(len(q)) < 0.6)) + np.pad(1.1 * swept(0.5, 130, 40, 0.16), (0, int(1.4 * SR) - int(0.5 * SR)))
        for at in (0.12, 0.22, 0.41, 0.63):
            add(out, at, noise(0.12, 700, 4000, lambda q: np.exp(-q * 12)), 0.45)
        return out
    if kind == "wind":  # one gust
        return 0.6 * noise(2.6, 220, 1100, lambda q: np.sin(np.pi * q) ** 2)
    if kind == "steps":
        out = np.zeros(int(1.9 * SR))
        for i in range(4):
            add(out, i * 0.45, swept(0.16, 120, 60, 0.04) + 0.3 * noise(0.16, 600, 3000, lambda q: np.exp(-q * 14)), 0.5)
        return out
    if kind == "snowsteps":
        out = np.zeros(int(2.0 * SR))
        for i in range(5):
            step = noise(0.24, 700, 4500, lambda q: np.sin(np.pi * np.minimum(q * 1.6, 1)) * np.exp(-q * 3) * (0.4 + 0.6 * (np.sin(q * 75 + i) > -0.1)))
            add(out, i * 0.36, step, 0.34 + 0.06 * (i % 2))
        return out
    if kind == "rumble":  # an avalanche coming down
        swell = lambda q: np.minimum(q / 0.45, 1) ** 1.5 * np.minimum((1 - q) / 0.35, 1)  # noqa: E731
        t = np.arange(int(4.0 * SR)) / SR
        return 1.1 * noise(4.0, 35, 190, swell) * (0.8 + 0.2 * np.sin(2 * np.pi * 7 * t)) + 0.5 * noise(4.0, 400, 5000, lambda q: swell(q) ** 2)
    if kind == "scratch":  # pencil on paper
        return 0.3 * noise(1.5, 2200, 8500, lambda q: np.abs(np.sin(q * 34)) ** 1.5 * (0.6 + 0.4 * np.sin(q * 11)) * np.minimum(np.minimum(q, 1 - q) / 0.04, 1))
    if kind == "hammer":  # on an anvil
        t = np.arange(int(1.0 * SR)) / SR
        return 0.22 * sum(g * np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, g, d in ((1250, 1, 0.22), (2140, 0.8, 0.16), (3370, 0.6, 0.1), (5180, 0.4, 0.05))) * np.minimum(t / 0.001, 1)
    if kind == "smash":  # ice or packed snow breaking
        out = 0.7 * noise(0.9, 500, 6500, lambda q: np.exp(-q * 9)) + np.pad(0.9 * swept(0.4, 120, 45, 0.12), (0, int(0.9 * SR) - int(0.4 * SR)))
        for i in range(7):
            add(out, 0.05 + i * 0.06, bell(rng.uniform(2200, 5200), 0.25, 0.05), 0.09)
        return out
    if kind == "hooves":  # a horse at a walk
        out = np.zeros(int(1.5 * SR))
        for i, at in enumerate((0, 0.17, 0.62, 0.79)):
            add(out, at, swept(0.12, 620 - 90 * (i % 2), 300, 0.022) + 0.3 * noise(0.12, 900, 3000, lambda q: np.exp(-q * 26)), 0.55)
        return out
    if kind == "broom":  # one long stroke of a broom
        return 0.4 * noise(0.75, 1300, 6500, lambda q: np.sin(np.pi * q) ** 1.5 * (0.75 + 0.25 * np.sin(q * 70)))
    if kind == "crack":  # ice splitting
        out = 0.5 * noise(1.5, 700, 7000, lambda q: np.exp(-q * 30) + 0.6 * np.exp(-np.abs(q - 0.13) * 70) + 0.4 * np.exp(-np.abs(q - 0.3) * 60))
        return out + np.pad(0.5 * swept(0.9, 900, 90, 0.2), (0, int(1.5 * SR) - int(0.9 * SR)))
    if kind == "trumpet":  # an elephant
        t = np.arange(int(1.2 * SR)) / SR
        f = 390 + 260 * np.sin(np.pi * np.minimum(t / 0.95, 1)) ** 0.7 + 14 * np.sin(2 * np.pi * 27 * t)
        phase = 2 * np.pi * np.cumsum(f) / SR
        brass = sum(np.sin(k * phase) / k ** 0.7 for k in range(1, 9))
        return 0.13 * np.tanh(brass) * np.minimum(t / 0.05, 1) * np.clip((1.15 - t) / 0.35, 0, 1) * (0.85 + 0.15 * np.sin(2 * np.pi * 27 * t))
    if kind == "horn":
        t = np.arange(int(1.0 * SR)) / SR
        return 0.16 * sum(np.sin(2 * np.pi * f * t) for f in (311, 370, 466)) * np.minimum(t / 0.08, 1) * np.minimum((1.0 - t) / 0.3, 1)
    return 0.6 * swept(0.14, 420, 900, 0.045)  # pop


# Background sound of a place: (low Hz, high Hz, level, seconds of its slow swell, how deep the swell is)
BEDS = {
    "sea": [(120, 900, 0.045, 6.5, 0.6), (900, 5000, 0.016, 5.1, 0.8)],
    "wind": [(180, 520, 0.05, 4.3, 0.7), (500, 1300, 0.02, 2.9, 0.9)],
    "rain": [(1500, 9500, 0.05, 11, 0.15)],
    "storm": [(1500, 9500, 0.06, 9, 0.2), (170, 560, 0.095, 3.1, 0.7), (40, 130, 0.09, 5.3, 0.6), (500, 1500, 0.035, 2.3, 0.9)],
    "room": [(90, 400, 0.008, 7, 0.3)],
    "fire": [(200, 900, 0.012, 1.7, 0.5)],
    "night": [(3800, 4700, 0.007, 0.9, 0.9), (150, 700, 0.012, 8, 0.6)],
    "tension": [],
    "birds": [(200, 900, 0.008, 6, 0.5)],
}


def bed(kind, seconds, seed):
    """`seconds` of stereo background sound."""
    if kind not in BEDS:
        raise SystemExit(f"unknown background sound '{kind}', choose from {', '.join(BEDS)}")
    rng = np.random.default_rng(seed)
    n = int(seconds * SR)
    t = np.arange(n) / SR
    out = np.zeros((2, n))
    freq = np.fft.rfftfreq(n, 1 / SR)
    for lo, hi, level, period, depth in BEDS[kind]:
        band = np.exp(-((np.log(np.maximum(freq, 1) / np.sqrt(lo * hi)) / np.log(hi / lo)) ** 2) * 2)
        for side in (0, 1):
            x = np.fft.irfft(np.fft.rfft(rng.standard_normal(n)) * band, n)
            swell = 0.5 + 0.35 * np.sin(2 * np.pi * t / period + side * 0.7) + 0.15 * np.sin(2 * np.pi * t / (period * 0.37) + seed)
            out[side] += x / np.sqrt(np.mean(x**2)) * level * (1 - depth + depth * swell)
    if kind == "fire":
        for _ in range(int(seconds * 7)):
            k = int(rng.random() * (n - 900))
            pop = rng.standard_normal(700) * np.exp(-np.arange(700) / rng.uniform(25, 130)) * rng.uniform(0.02, 0.16)
            out[:, k : k + 700] += pop * rng.uniform(0.4, 1, (2, 1))
    if kind == "birds":
        for start in np.arange(0.3, seconds - 1.0, 0.55):
            if rng.random() < 0.7:
                pitch, side = rng.uniform(2600, 4300), rng.uniform(0.2, 1)
                for k in range(rng.integers(2, 5)):
                    t = np.arange(int(0.09 * SR)) / SR / 0.09
                    chirp = np.sin(2 * np.pi * np.cumsum(pitch * (1 + 0.22 * np.sin(np.pi * t))) / SR) * np.sin(np.pi * t)
                    for ch, level in enumerate((side, 1.2 - side)):
                        add(out[ch], start + k * 0.12, chirp, 0.045 * level)
    if kind == "tension":
        out += 0.075 * (np.sin(2 * np.pi * 55 * t) + 0.6 * np.sin(2 * np.pi * 58.3 * t) + 0.3 * np.sin(2 * np.pi * 110.4 * t)) * np.minimum(t / 2, 1)
        for beat in np.arange(0.2, seconds - 0.5, 0.86):
            hit = np.arange(int(0.42 * SR)) / SR
            add(out[0], beat, np.sin(2 * np.pi * (48 * hit + 4 * (1 - np.exp(-hit / 0.03)))) * np.exp(-hit / 0.12), 0.32)
            add(out[1], beat, np.sin(2 * np.pi * (48 * hit + 4 * (1 - np.exp(-hit / 0.03)))) * np.exp(-hit / 0.12), 0.32)
    return out


DUCK = 0.32  # how far long sounds drop while someone speaks


def write_effects(events, duration, path, gain, beds=(), speech=()):
    """events: (seconds, sound). beds: (start, end, background sound), faded where scenes meet.
    speech: (start, end) of the spoken words. Long sounds and beds sink under them, so thunder
    can be loud and the words still clear; short hits stay as they are."""
    track, long = np.zeros(int(duration * SR)), np.zeros(int(duration * SR))
    made = {}
    for when, kind in events:
        made.setdefault(kind, effect(kind))
        add(long if len(made[kind]) > 1.6 * SR else track, max(0.0, when), made[kind], gain * (0.45 if kind == "whoosh" else 1.0))
    both = np.stack([long, long])
    for i, (start, end, kind) in enumerate(beds):
        start, end = max(0.0, start - 0.5), min(duration, end + 0.5)
        x = bed(kind, end - start, i)
        t = np.arange(x.shape[1]) / SR
        x *= np.sin(np.clip(np.minimum(t, t[-1] - t) / 1.0, 0, 1) * np.pi / 2)
        k = int(start * SR)
        m = min(x.shape[1], both.shape[1] - k)
        both[:, k : k + m] += x[:, :m]
    talking = np.zeros(int(duration * 100) + 1)
    for start, end in speech:
        talking[int(max(0, start - 0.15) * 100) : int((end + 0.35) * 100)] = 1
    talking = np.convolve(talking, np.ones(25) / 25, "same")
    both = both * (1 - (1 - DUCK) * np.interp(np.arange(both.shape[1]) / SR, np.arange(len(talking)) / 100, talking)) + track
    pcm = (np.clip(both.T, -1, 1) * 32767).astype("<i2").tobytes()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ac", "2", "-ar", str(SR),
                    "-i", "-", "-b:a", "192k", str(path)], input=pcm, check=True)
