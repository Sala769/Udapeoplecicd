import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import type { SceneP } from "./Film";
import { R, at, mix, range, rnd } from "./lib";

const Punch: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ transform: on ? `scale(${1.07 - 0.07 * R(f, 0, 9)})` : undefined }}>{children}</AbsoluteFill>;
};
/** Hard cuts inside a scene. Each shot gets the cues counted from its own first frame. */
export const Cuts: React.FC<SceneP & { shots: [number, React.FC<SceneP>][] }> = ({ c, dur, shots }) => (
  <>
    {shots.map(([from, View], i) => {
      const end = shots[i + 1]?.[0] ?? dur + 20;
      return end > from ? <Sequence key={i} from={from} durationInFrames={end - from}><AbsoluteFill><Punch on={i > 0}><View c={c.map((t) => t - from)} dur={end - from} /></Punch></AbsoluteFill></Sequence> : null;
    })}
  </>
);
/** Pieces bursting outward from (x,y); q runs 0 to 1. */
export const Burst: React.FC<{ x: number; y: number; q: number; c?: string; n?: number; s?: number }> = ({ x, y, q, c = "#FFFFFF", n = 22, s = 1 }) => q <= 0 || q >= 1 ? null : (
  <g transform={at(x, y, s)} opacity={1 - q * q}>{range(n).map((i) => { const a = rnd("ba" + i, -Math.PI, 0.2), v = rnd("bv" + i, 120, 430) * (1 - (1 - q) ** 2); return <path key={i} d="M-20 12L-8 -20L18 -10L14 16Z" fill={mix(c, "#9DB4E0", rnd("bc" + i, 0, 0.6))} transform={at(Math.cos(a) * v, Math.sin(a) * v + q * q * 330, rnd("bs" + i, 0.5, 1.5) * (1 - q * 0.5), q * 400 * (i % 2 ? 1 : -1))} />; })}</g>
);
/** Four-pointed glints that come and go, for gold and glass. */
export const Glints: React.FC<{ at: [number, number][]; s?: number; c?: string; t?: number }> = ({ at: pts, s = 1, c = "#FFF6CF", t = 0 }) => {
  const f = useCurrentFrame();
  return f < t ? null : <g fill={c}>{pts.map(([x, y], i) => { const q = Math.max(0, Math.sin(((f - t) / 34 + i * 0.37) * Math.PI)); return <path key={i} d="M0 -34L7 -7L34 0L7 7L0 34L-7 7L-34 0L-7 -7Z" transform={at(x, y, s * q, 20 * q)} opacity={q} />; })}</g>;
};
