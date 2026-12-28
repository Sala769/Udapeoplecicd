#!/usr/bin/env python3
"""Bake the paper grain and vignette laid over every drawn film: public/paper.png."""
import subprocess
from pathlib import Path

import numpy as np

W, H = 1920, 1080
rng = np.random.default_rng(3)


def smooth(n):
    small = rng.standard_normal((H // n + 2, W // n + 2))
    y, x = np.linspace(0, small.shape[0] - 1.01, H), np.linspace(0, small.shape[1] - 1.01, W)
    yi, xi = y.astype(int), x.astype(int)
    fy, fx = (y - yi)[:, None], (x - xi)[None]
    a = small[yi][:, xi] * (1 - fx) + small[yi][:, xi + 1] * fx
    b = small[yi + 1][:, xi] * (1 - fx) + small[yi + 1][:, xi + 1] * fx
    return a * (1 - fy) + b * fy


fibre = 0.55 * rng.standard_normal((H, W)) + 0.5 * smooth(3) + 0.35 * smooth(11)
yy, xx = np.mgrid[0:H, 0:W]
r = np.hypot((xx - W / 2) / (W / 2), (yy - H / 2) / (H / 2))
alpha = np.clip(9 + fibre * 7, 0, 40) + 95 * np.clip((r - 0.78) / 0.75, 0, 1) ** 1.7
rgba = np.zeros((H, W, 4), np.uint8)
rgba[..., :3] = (38, 20, 48)
rgba[..., 3] = np.clip(alpha, 0, 255).astype(np.uint8)
out = Path(__file__).resolve().parent.parent / "public/paper.png"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{W}x{H}",
                "-i", "-", str(out)], input=rgba.tobytes(), check=True)
