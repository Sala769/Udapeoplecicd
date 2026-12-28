import { useId } from "react";
import { useCurrentFrame } from "remotion";
import { VH, VW, dark, mix, osc, range, rnd } from "./lib";

/**
 * Light and depth, shared by every film from Ezra's introduction on: one clear light in each
 * scene, haze between the layers, something moving in the air, and dark shapes close to the camera.
 * Gradients only, no blur filters, so a render stays fast.
 */

/** A soft pool of light. */
export const Glow: React.FC<{ x: number; y: number; r: number; c?: string; o?: number; flicker?: boolean }> = ({ x, y, r, c = "#FFC46B", o = 0.6, flicker }) => {
  const f = useCurrentFrame();
  const id = useId();
  const k = flicker ? 1 + osc(f, 13, 0.02) + osc(f, 31, 0.03) : 1;
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.35" stopColor={c} stopOpacity={o * 0.45} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient>
      <circle cx={x} cy={y} r={r * k} fill={`url(#${id})`} />
    </g>
  );
};
/** A widening beam from (x,y), as from a lighthouse or a window. */
export const Beam: React.FC<{ x: number; y: number; a: number; len?: number; w?: number; c?: string; o?: number }> = ({ x, y, a, len = 1700, w = 150, c = "#FFE3A0", o = 0.5 }) => {
  const id = useId();
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} style={{ mixBlendMode: "screen" }}>
      <linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient>
      <path d={`M0 -14L${len} ${-w}V${w}L0 14Z`} fill={`url(#${id})`} /><path d={`M0 -8L${len} ${-w * 0.45}V${w * 0.45}L0 8Z`} fill={`url(#${id})`} opacity={0.6} />
    </g>
  );
};
/** Mist lying in front of a layer; put one between depth layers. `y` is where it is thickest. */
export const Haze: React.FC<{ y: number; h?: number; c: string; o?: number }> = ({ y, h = 420, c, o = 0.55 }) => {
  const id = useId();
  return (
    <>
      <linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={c} stopOpacity={0} /><stop offset="0.6" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient>
      <rect x={-400} y={y - h * 0.6} width={VW + 800} height={h} fill={`url(#${id})`} />
    </>
  );
};
/** Colours a whole scene: night over the characters, warmth from a fire. Put it last, before the lights. */
export const Grade: React.FC<{ c: string; o?: number; blend?: "multiply" | "screen" | "overlay" | "soft-light" }> = ({ c, o = 0.4, blend = "multiply" }) => (
  <rect x={-600} y={-600} width={VW + 1200} height={VH + 1200} fill={c} opacity={o} style={{ mixBlendMode: blend }} />
);
/** Sparks or dust that glow as they rise. */
export const Embers: React.FC<{ n?: number; c?: string; x?: number; w?: number; y?: number; h?: number; v?: number; s?: number }> = ({ n = 26, c = "#FFC46B", x = 0, w = VW, y = 0, h = VH, v = 1.2, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g style={{ mixBlendMode: "screen" }}>
      {range(n).map((i) => {
        const q = (rnd(`eq${i}`) + (f * v * rnd(`ev${i}`, 0.5, 1.4)) / h) % 1;
        const r = rnd(`er${i}`, 2, 5) * s;
        return <g key={i} transform={`translate(${x + rnd(`ex${i}`) * w + osc(f, 90, 26, i / 5)} ${y + h - q * h})`} opacity={Math.sin(q * Math.PI) * (0.65 + osc(f, 23 + i, 0.35))}><circle r={r * 4} fill={c} opacity={0.18} /><circle r={r} fill={c} /></g>;
      })}
    </g>
  );
};
/** Slanted rain in two depths. `v` is how hard it falls. */
export const Rain: React.FC<{ v?: number; o?: number; slant?: number }> = ({ v = 1, o = 0.5, slant = 0.32 }) => {
  const f = useCurrentFrame();
  return (
    <>
      {[0, 1].map((k) => (
        <g key={k} stroke="#CFE0F4" strokeWidth={k ? 5 : 2.5} strokeLinecap="round" opacity={o * (k ? 0.7 : 1)}>
          {range(k ? 34 : 90).map((i) => {
            const sp = (k ? 74 : 46) * v * rnd(`rs${k}${i}`, 0.85, 1.2);
            const y = ((rnd(`ry${k}${i}`, 0, 1300) + f * sp) % 1300) - 120;
            const x = rnd(`rx${k}${i}`, 0, VW + 500) - y * slant;
            const len = k ? 120 : 64;
            return <path key={i} d={`M${x} ${y}l${-len * slant} ${len}`} />;
          })}
        </g>
      ))}
    </>
  );
};
/** Whole-screen flash at frame `at`, twice, like lightning. */
export const flash = (f: number, at: number) => (f < at ? 0 : f < at + 3 ? 1 : f < at + 5 ? 0.15 : f < at + 8 ? 0.8 : Math.max(0, 0.8 - (f - at - 8) / 9));
/** Camera shake after a hit at frame `at`. */
export const shake = (f: number, at: number, amp = 18) => (f < at ? 0 : Math.sin((f - at) * 1.9) * amp * Math.exp(-(f - at) / 9));
/** Bank of cloud with a lit top edge, made of overlapping puffs. */
export const CloudBank: React.FC<{ y: number; c: string; lit?: string; seed: string; n?: number; r?: number; v?: number; flip?: boolean }> = ({ y, c, lit, seed, n = 16, r = 150, v = 0.3, flip }) => {
  const f = useCurrentFrame();
  const puffs = range(n).map((i) => [((i * 2500) / n + f * v + rnd(seed + i, -40, 40)) % 2500 - 290, y + rnd(seed + "y" + i, -46, 46), r * rnd(seed + "r" + i, 0.65, 1.25)] as const);
  const sg = flip ? 1 : -1;
  return (
    <g>
      {lit ? puffs.map(([x, yy, q], i) => <circle key={i} cx={x} cy={yy + sg * 9} r={q} fill={lit} />) : null}
      {puffs.map(([x, yy, q], i) => <circle key={i} cx={x} cy={yy} r={q} fill={mix(c, dark(c, 0.25), rnd(seed + "k" + i, 0, 0.6))} />)}
      <rect x={-600} y={flip ? y - 900 : y} width={VW + 1200} height={900} fill={c} />
    </g>
  );
};
