import { createContext, useContext } from "react";
import { Easing, interpolate, interpolateColors, random, spring, useCurrentFrame, useVideoConfig } from "remotion";

/** Building blocks of the illustrated "paper diorama" format: motion, camera, paper and lettering. */
export const VW = 1920;
export const VH = 1080;

const io = Easing.inOut(Easing.cubic);
export const R = (f: number, from: number, len: number, ease = io) =>
  interpolate(f, [from, from + Math.max(1, len)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
export const S = (f: number, from: number, damping = 13) =>
  f <= from ? 0 : spring({ frame: f - from, fps: 30, config: { damping, mass: 0.8 } });
/** Keyframes. A cue that lands before the frame ahead of it (the voice ran fast) waits its turn. */
export const kf = (f: number, at: number[], v: number[]) =>
  interpolate(f, at.reduce<number[]>((a, t) => [...a, a.length ? Math.max(t, a[a.length - 1] + 1) : t], []), v, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: io });
export const osc = (f: number, period: number, amp = 1, phase = 0) =>
  Math.sin((f / period + phase) * Math.PI * 2) * amp;
export const mix = (a: string, b: string, t: number) => interpolateColors(t, [0, 1], [a, b]);
export const dark = (c: string, t = 0.2) => mix(c, "#1a1030", t);
export const light = (c: string, t = 0.25) => mix(c, "#fff6e0", t);
export const rnd = (seed: string | number, lo = 0, hi = 1) => lo + random(String(seed)) * (hi - lo);
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export const at = (x: number, y: number, s = 1, r = 0) =>
  `translate(${x} ${y}) rotate(${r}) scale(${s})`;

/* ---------- world look ---------- */
export type Look = {
  name: string;
  head: string;
  body: string;
  hand: string;
  ink: string;
  paper: string;
  accent: string;
  accent2: string;
  bad: string;
  wipe: "wave" | "snow" | "dots" | "leaf" | "iris" | "dive";
};
export const LookCtx = createContext<Look>(null as unknown as Look);
export const useLook = () => useContext(LookCtx);

/* ---------- camera ---------- */
const Cam = createContext({ x: 0, y: 0, z: 1, inv: "" });
export const Stage: React.FC<{
  x?: number;
  y?: number;
  z?: number;
  children: React.ReactNode;
}> = ({ x = 0, y = 0, z = 1, children }) => {
  // Always centred on (960, 540). A tall film sees x 420 to 1500 and y -420 to 1500.
  const { width, height } = useVideoConfig();
  return (
    <Cam.Provider value={{ x, y, z, inv: "" }}>
      <svg width={width} height={height} viewBox={`${(VW - width) / 2} ${(VH - height) / 2} ${width} ${height}`} style={{ position: "absolute" }}>
        {children}
      </svg>
    </Cam.Provider>
  );
};
/** d: 0 = infinitely far (never moves), 1 = the subject, above 1 = in front of it. */
export const L: React.FC<{ d?: number; o?: number; children: React.ReactNode }> = ({
  d = 1,
  o,
  children,
}) => {
  const c = useContext(Cam);
  const z = 1 + (c.z - 1) * d;
  return (
    <g
      opacity={o}
      transform={`translate(960 540) scale(${z}) translate(${-960 - c.x * d} ${-540 - c.y * d})`}
    >
      <Cam.Provider value={{ ...c, inv: `translate(${960 + c.x * d} ${540 + c.y * d}) scale(${1 / z}) translate(-960 -540)` }}>{children}</Cam.Provider>
    </g>
  );
};

/* ---------- paper ---------- */
/** A sheet of cut paper: stacked soft shadow, body, lit edge. */
export const Paper: React.FC<{
  d: string;
  fill: string;
  lift?: number;
  dir?: number;
  edge?: number;
}> = ({ d, fill, lift = 12, dir = -1, edge = 0.35 }) => (
  <>
    {[1, 0.62, 0.3].map((k) => (
      <path key={k} d={d} fill="#1a1030" opacity={0.075} transform={`translate(${lift * k * 0.5} ${lift * k * dir})`} />
    ))}
    <path d={d} fill={fill} stroke={light(fill, 0.45)} strokeWidth={2.5} strokeOpacity={edge} />
  </>
);
export const rr = (x: number, y: number, w: number, h: number, r = 12) =>
  `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${-(w - 2 * r)}q${-r} 0 ${-r} ${-r}v${-(h - 2 * r)}q0 ${-r} ${r} ${-r}z`;
export const Shadow: React.FC<{ x?: number; y?: number; rx: number; ry?: number; o?: number }> = ({
  x = 0,
  y = 0,
  rx,
  ry,
  o = 0.16,
}) => (
  <>
    <ellipse cx={x} cy={y} rx={rx} ry={ry ?? rx * 0.13} fill="#1a1030" opacity={o} />
    <ellipse cx={x} cy={y} rx={rx * 0.7} ry={(ry ?? rx * 0.13) * 0.7} fill="#1a1030" opacity={o} />
  </>
);
/** Appear with a springy pop, growing from the local origin. */
export const Pop: React.FC<{
  t: number;
  x?: number;
  y?: number;
  s?: number;
  r?: number;
  spin?: number;
  out?: number;
  children: React.ReactNode;
}> = ({ t, x = 0, y = 0, s = 1, r = 0, spin = 0, out, children }) => {
  const f = useCurrentFrame();
  const e = S(f, t) * (out === undefined ? 1 : 1 - R(f, out, 8));
  if (e <= 0.001) return null;
  return <g transform={at(x, y, s * e, r + (1 - e) * spin)}>{children}</g>;
};

/* ---------- lettering ---------- */
const lines = (text: string, max: number) => {
  const out = [""];
  for (const w of text.split(" ")) {
    const last = out[out.length - 1];
    if (last && (last + " " + w).length > max) out.push(w);
    else out[out.length - 1] = last ? `${last} ${w}` : w;
  }
  return out;
};
/** Plain wrapped text, centred on x,y. */
export const T: React.FC<{
  x?: number;
  y?: number;
  size?: number;
  fill?: string;
  max?: number;
  font?: "head" | "body" | "hand";
  weight?: number;
  anchor?: "start" | "middle" | "end";
  o?: number;
  children: string | number;
}> = ({ x = 0, y = 0, size = 40, fill, max = 60, font = "body", weight, anchor = "middle", o, children }) => {
  const k = useLook();
  const ls = lines(String(children), max);
  return (
    <text textAnchor={anchor} fontSize={size} fontFamily={k[font]} fontWeight={weight ?? (font === "body" ? 800 : 700)} fill={fill ?? k.ink} opacity={o}>
      {ls.map((l, i) => (
        <tspan key={i} x={x} y={y + (i - (ls.length - 1) / 2) * size * 1.12} dominantBaseline="central">
          {l}
        </tspan>
      ))}
    </text>
  );
};
/** Headline: letters cut from paper that drop in one after another. Stays put on screen while the camera moves. */
export const Big: React.FC<{
  x?: number;
  y?: number;
  t?: number;
  out?: number;
  size?: number;
  fill?: string;
  back?: string;
  max?: number;
  world?: boolean;
  children: string;
}> = ({ x = 960, y = 120, t = 4, out, size = 92, fill, back, max = 34, world, children }) => {
  const f = useCurrentFrame();
  const k = useLook();
  const { inv } = useContext(Cam);
  const ls = lines(children, max);
  if (f < t) return null;
  const gone = out === undefined ? 0 : R(f, out, 10);
  if (gone >= 1) return null;
  const col = fill ?? k.paper;
  const bk = back ?? dark(k.ink, 0.2);
  let n = 0;
  return (
    <g opacity={1 - gone} transform={`${world ? "" : inv} translate(0 ${-gone * 40})`} fontFamily={k.head} fontWeight={900} fontSize={size}>
      {ls.map((l, i) => {
        const words = l.split(" ");
        const e = S(f, t + i * 5 + n * 1.5, 12);
        n += words.length;
        const yy = y + (i - (ls.length - 1) / 2) * size * 1.08 + (1 - e) * 60;
        const p = { x, y: yy, textAnchor: "middle" as const, dominantBaseline: "central" as const };
        return (
          <g key={i} opacity={Math.min(1, e * 1.4)} transform={`rotate(${(1 - e) * (i % 2 ? 4 : -4)} ${x} ${yy})`}>
            <text {...p} fill={bk} stroke={bk} strokeWidth={size * 0.13} strokeLinejoin="round" opacity={0.22} transform={`translate(${size * 0.05} ${size * 0.13})`}>{l}</text>
            <text {...p} fill={bk} stroke={bk} strokeWidth={size * 0.13} strokeLinejoin="round">{l}</text>
            <text {...p} fill={col}>{l}</text>
          </g>
        );
      })}
    </g>
  );
};
/** A paper label. `string` hangs it from above like a swing tag. */
export const Tag: React.FC<{
  t?: number;
  x: number;
  y: number;
  size?: number;
  fill?: string;
  ink?: string;
  r?: number;
  max?: number;
  string?: number;
  out?: number;
  font?: "head" | "body" | "hand";
  sub?: string;
  children: string;
}> = ({ t = 0, x, y, size = 40, fill, ink, r = -2, max = 22, string, out, font = "body", sub, children }) => {
  const f = useCurrentFrame();
  const k = useLook();
  const ls = lines(children, max);
  const w = Math.max(...ls.map((l) => l.length), sub ? sub.length * 0.66 : 0) * size * (font === "hand" ? 0.46 : 0.6) + size * 1.3;
  const h = ls.length * size * 1.12 + size * 0.75 + (sub ? size * 0.85 : 0);
  const e = S(f, t, 11) * (out === undefined ? 1 : 1 - R(f, out, 8));
  if (e <= 0.001) return null;
  const bg = fill ?? k.paper;
  const sway = string ? osc(f, 90, 2.2, x / 700) + (1 - e) * 14 : 0;
  return (
    <g transform={string ? `translate(${x} ${y - string}) rotate(${r + sway}) translate(0 ${string})` : at(x, y, e, r + (1 - e) * -14)} opacity={string ? Math.min(1, e * 1.5) : 1}>
      {string ? <line x1={0} x2={0} y1={-string - 40} y2={-h / 2 + 12} stroke={k.ink} strokeWidth={4} opacity={0.7} /> : null}
      <Paper d={rr(-w / 2, -h / 2, w, h, size * 0.32)} fill={bg} lift={12} dir={1} />
      {string ? <circle cy={-h / 2 + 13} r={6} fill={k.ink} opacity={0.75} /> : null}
      <T y={sub ? -size * 0.4 : size * 0.04} size={size} max={max} font={font} fill={ink ?? k.ink}>{children}</T>
      {sub ? <T y={h / 2 - size * 0.72} size={size * 0.62} fill={ink ?? k.ink} o={0.75}>{sub}</T> : null}
    </g>
  );
};
export const Count: React.FC<{
  t: number;
  len?: number;
  from?: number;
  to: number;
  x: number;
  y: number;
  size?: number;
  fill?: string;
  pre?: string;
  post?: string;
}> = ({ t, len = 40, from = 0, to, x, y, size = 120, fill, pre = "", post = "" }) => {
  const f = useCurrentFrame();
  if (f < t) return null;
  const v = from + (to - from) * R(f, t, len, Easing.out(Easing.cubic));
  return (
    <Big x={x} y={y} t={t} size={size} fill={fill} max={99}>
      {`${pre}${Math.round(v).toLocaleString("en-US")}${post}`}
    </Big>
  );
};
/** A hand-drawn line that draws itself. */
export const Draw: React.FC<{
  d: string;
  t: number;
  len?: number;
  stroke?: string;
  w?: number;
  dash?: boolean;
}> = ({ d, t, len = 24, stroke, w = 9 }) => {
  const f = useCurrentFrame();
  const k = useLook();
  const e = R(f, t, len);
  if (e <= 0) return null;
  return <path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - e} fill="none" stroke={stroke ?? k.accent} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
};
export const Check: React.FC<{ x: number; y: number; t: number; s?: number; no?: boolean }> = ({ x, y, t, s = 1, no }) => {
  const k = useLook();
  return (
    <Pop t={t} x={x} y={y} s={s} spin={-60}>
      <Paper d="M0 -44a44 44 0 1 1 -.1 0z" fill={no ? k.bad : "#3FA66B"} lift={8} dir={1} />
      <Draw d={no ? "M-16 -16L16 16M16 -16L-16 16" : "M-20 2L-5 18L22 -16"} t={t + 5} len={9} stroke="#fff" w={11} />
    </Pop>
  );
};
