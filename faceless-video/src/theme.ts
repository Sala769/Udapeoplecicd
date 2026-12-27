import { loadFont } from "@remotion/google-fonts/Inter";
import { interpolate, spring } from "remotion";
import script from "../content/script.json";
import { FPS } from "./types";

export const { fontFamily } = loadFont("normal", {
  weights: ["500", "700", "900"],
  subsets: ["latin"],
});

export const C = {
  bg: "#0E1116",
  panel: "#1B212B",
  line: "#3A4352",
  muted: "#9AA5B5",
  white: "#FFFFFF",
  accent: script.accent,
};

// Safe zone for Shorts/Reels: clear of the top 10%, bottom 20% and right-hand buttons.
export const SAFE = { left: 70, width: 860 };
export const ZONE = {
  head: { top: 200, height: 310 },
  visual: { top: 540, height: 690 },
  caption: { top: 1270, height: 240 },
};

/** 0 -> 1 spring starting at frame `from`. */
export const pop = (frame: number, from: number, damping = 14) =>
  spring({ frame: frame - from, fps: FPS, config: { damping, mass: 0.7 } });

/** Clamped linear ramp from 0 to 1. */
export const ramp = (frame: number, from: number, length: number) =>
  interpolate(frame, [from, from + length], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
