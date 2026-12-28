import { useCurrentFrame } from "remotion";
import { Paper, Shadow, dark, light, osc, range } from "./lib";

/** Fortuna, the elephant that was worth a thousand coins. She faces right; `flip` turns her.
 * `trunk` is where it points: 0 hangs down, 90 straight ahead, 170 up. `curl` bends it, `hold` sits in its tip. */
const SKIN = "#A79DC4", FAR = "#8C82AC", PINK = "#E3A9B8";
type Mood = "happy" | "calm" | "sleepy" | "sad" | "smug";
export const trunkTip = (trunk: number, curl: number, n = 9, len = 33): [number, number, number][] => {
  let x = 0, y = 0;
  const out: [number, number, number][] = [[0, 0, trunk * 0.35]];
  for (let i = 1; i <= n; i++) {
    const a = trunk * Math.min(1, 0.35 + i * 0.13) + curl * Math.max(0, i - 3);
    x += Math.sin((a * Math.PI) / 180) * len;
    y += Math.cos((a * Math.PI) / 180) * len;
    out.push([x, y, a]);
  }
  return out;
};
export const Elephant: React.FC<{ x: number; y: number; s?: number; flip?: boolean; walk?: number; trunk?: number; curl?: number; mood?: Mood; look?: number; lean?: number; hold?: React.ReactNode; cloth?: boolean; bald?: boolean; old?: boolean; back?: React.ReactNode; shadow?: boolean }> = ({ x, y, s = 1, flip, walk = 0, trunk = 14, curl = 6, mood = "calm", look = 0, lean = 0, hold, cloth = true, old, back, shadow = true }) => {
  const f = useCurrentFrame();
  const w = walk ? Math.sin((f / 30) * walk * Math.PI * 2) : 0;
  const leg = (lx: number, d: number, c: string) => <g key={lx} transform={`translate(${lx} -170) rotate(${d * w * 15})`}><Paper d="M-44 -30H44L42 160Q42 170 32 170H-36Q-46 170 -46 160Z" fill={c} lift={4} dir={1} />{range(3).map((i) => <path key={i} d={`M${-28 + i * 26} 168a12 13 0 0 1 24 0z`} fill="#F3E6E0" />)}</g>;
  const p = trunkTip(trunk + osc(f, 74, 3), curl);
  const side = (k: number) => p.map(([px, py, a], i) => { const h = (39 - i * 2.6) * k, r = (a * Math.PI) / 180; return [px + Math.cos(r) * h, py - Math.sin(r) * h]; });
  const poly = [...side(1), ...side(-1).reverse()].map(([a, b], i) => `${i ? "L" : "M"}${a.toFixed(1)} ${b.toFixed(1)}`).join("") + "Z";
  const tip = p[p.length - 1];
  const shut = mood === "sleepy" || (f + 11) % 113 < 5;
  const ear = osc(f, 58, 5) + (mood === "happy" ? osc(f, 17, 4) : 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {shadow ? <Shadow rx={300} ry={20} o={0.18} /> : null}
      <g transform={`rotate(${lean}) translate(0 ${-Math.abs(w) * 8})`}>
        {leg(-96, -1, FAR)}{leg(124, 1, FAR)}
        <g transform={`rotate(${osc(f, 34, 12)} -236 -300)`}><path d="M-232 -304Q-286 -270 -276 -186" stroke={FAR} strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M-288 -190L-276 -140L-262 -190Z" fill={dark(FAR, 0.4)} /></g>
        <Paper d="M-248 -250Q-256 -424 -60 -432Q90 -444 190 -400Q250 -360 240 -240Q230 -140 110 -130H-130Q-244 -136 -248 -250Z" fill={SKIN} lift={12} dir={1} />
        <path d="M-200 -170Q-40 -128 160 -160" stroke={FAR} strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.6} />
        {leg(-168, 1, SKIN)}{leg(56, -1, SKIN)}
        {cloth ? <g><Paper d="M-130 -432Q-20 -446 74 -436Q92 -330 78 -244Q-26 -222 -128 -244Q-150 -340 -130 -432Z" fill="#D2402F" lift={7} dir={1} /><path d="M-118 -266Q-26 -246 70 -266M-120 -410Q-26 -424 68 -414" stroke="#F2C14A" strokeWidth={11} fill="none" />{range(8).map((i) => <path key={i} d={`M${-118 + i * 27} -238v22`} stroke="#F2C14A" strokeWidth={9} strokeLinecap="round" />)}<path d="M-26 -372L-12 -344L20 -340L-4 -318L2 -286L-26 -302L-54 -286L-48 -318L-72 -340L-40 -344Z" fill="#F2C14A" /></g> : null}
        {back ? <g transform="translate(-26 -430)">{back}</g> : null}
        <g transform={`translate(232 -350) rotate(${osc(f, 88, 2) + (trunk > 100 ? -9 : 0)})`}>
          <g transform="translate(62 34)"><Paper d={poly} fill={SKIN} lift={7} dir={1} />{p.slice(2, 9).map(([a, b, d], i) => <path key={i} d={`M${-26 + i * 2} 0H${26 - i * 2}`} transform={`translate(${a} ${b}) rotate(${-d})`} stroke={FAR} strokeWidth={6} strokeLinecap="round" opacity={0.8} />)}<g transform={`translate(${tip[0]} ${tip[1]}) rotate(${-tip[2]})`}><ellipse rx={15} ry={8} fill={PINK} />{hold}</g></g>
          <path d="M40 74Q92 104 128 74Q104 60 62 44Z" fill="#FFF6E6" />
          <Paper d="M-90 -40Q-86 -134 20 -136Q124 -130 126 -30Q124 70 40 92Q-70 96 -90 -40Z" fill={SKIN} lift={10} dir={1} />
          <circle cx={52} cy={34} r={19} fill={PINK} opacity={0.65} />
          {shut ? <path d="M36 -26Q60 -6 86 -26" stroke="#33264F" strokeWidth={8} fill="none" strokeLinecap="round" /> : <><circle cx={62} cy={-28} r={27} fill="#fff" /><circle cx={64 + look * 10} cy={-26 + (mood === "sad" ? 6 : 0)} r={14} fill="#33264F" /><circle cx={69 + look * 10} cy={-32} r={5} fill="#fff" />{mood === "smug" || mood === "sad" ? <path d="M32 -46Q60 -60 92 -40L92 -26Q62 -40 34 -28Z" fill={dark(SKIN, 0.12)} /> : null}</>}
          <path d="M36 -46l-16 -10M44 -56l-10 -16M58 -61l-3 -18" stroke="#33264F" strokeWidth={6} strokeLinecap="round" />
          <path d={mood === "sad" ? "M22 76Q42 58 64 70" : "M14 62Q36 88 66 76"} stroke={dark(SKIN, 0.45)} strokeWidth={7} fill="none" strokeLinecap="round" />
          {old ? <path d="M18 2q12 8 24 4M82 6q12 2 20 -4M-10 -110q20 -12 40 -10" stroke={FAR} strokeWidth={5} fill="none" strokeLinecap="round" /> : null}
          <g transform={`rotate(${ear} -20 -60)`}><Paper d="M-10 -96Q-60 -190 -170 -150Q-226 -40 -150 66Q-96 118 -44 60Q-6 10 -10 -96Z" fill={light(SKIN, 0.06)} lift={11} dir={1} /><path d="M-34 -88Q-76 -146 -150 -114Q-186 -36 -132 38Q-92 74 -58 34Q-30 -12 -34 -88Z" fill={PINK} opacity={0.75} /></g>
          <g transform="translate(10 -136) rotate(12)">{range(5).map((i) => <circle key={i} cx={Math.sin(i * 1.257) * 22} cy={-Math.cos(i * 1.257) * 22} r={17} fill="#F2C14A" />)}<circle r={13} fill="#D2402F" /></g>
        </g>
      </g>
    </g>
  );
};
