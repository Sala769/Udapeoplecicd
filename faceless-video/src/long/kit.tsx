import { interpolate, spring } from "remotion";
import { Theme } from "./themes";

export const W = 1680; // drawing area of every scene
export const H = 650;

/* eslint-disable @typescript-eslint/no-explicit-any */
export type SceneProps = {
  p: any; // the scene's fields from the book file
  f: number; // frames since the scene began
  at: number[]; // frame at which each item appears
  T: Theme;
  dur: number; // scene length in frames
};

export const pop = (f: number, from: number, damping = 14) =>
  spring({ frame: f - from, fps: 30, config: { damping, mass: 0.7 } });

export const ramp = (f: number, from: number, len: number) =>
  interpolate(f, [from, from + Math.max(1, len)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const fmt = (n: number, decimals = 0) =>
  n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

export const wrap = (text: string, max: number) => {
  const lines: string[] = [""];
  for (const word of String(text).split(" ")) {
    const last = lines[lines.length - 1];
    if (last && (last + " " + word).length > max) lines.push(word);
    else lines[lines.length - 1] = last ? `${last} ${word}` : word;
  }
  return lines;
};

/** Centred, wrapped SVG text. `y` is the middle of the block. */
export const Text: React.FC<{
  x: number;
  y: number;
  size?: number;
  color: string;
  max?: number;
  weight?: number;
  font?: string;
  anchor?: "start" | "middle" | "end";
  opacity?: number;
  children: string | number;
}> = ({
  x,
  y,
  size = 36,
  color,
  max = 40,
  weight = 700,
  font,
  anchor = "middle",
  opacity,
  children,
}) => {
  const lines = wrap(String(children), max);
  const step = size * 1.2;
  return (
    <text
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      fill={color}
      fontFamily={font}
      opacity={opacity}
    >
      {lines.map((l, i) => (
        <tspan
          key={i}
          x={x}
          y={y + (i - (lines.length - 1) / 2) * step}
          dominantBaseline="central"
        >
          {l}
        </tspan>
      ))}
    </text>
  );
};

/** Themed card, centred on (0,0). */
export const Card: React.FC<{
  T: Theme;
  w: number;
  h: number;
  fill?: string;
  edge?: string;
}> = ({ T, w, h, fill, edge }) => (
  <>
    {T.name === "ledger" || T.name === "desert" ? (
      <rect
        x={-w / 2 + 10}
        y={-h / 2 + 10}
        width={w}
        height={h}
        rx={T.radius}
        fill={T.ink}
        opacity={0.18}
      />
    ) : null}
    <rect
      x={-w / 2}
      y={-h / 2}
      width={w}
      height={h}
      rx={T.radius}
      fill={fill ?? T.surface}
      stroke={edge ?? (T.name === "blueprint" ? T.accent : T.ink)}
      strokeWidth={T.stroke}
    />
  </>
);
