import { useCurrentFrame } from "remotion";
import { Paper, Shadow, osc } from "./lib";

/** Bernard, the village goat. He faces right; `flip` turns him. `turn` from -1 to 1 moves his eyes and head.
 * `chew` works his jaw, `sleep` lays him down, `blind` ties a cloth over his eyes. */
const COAT = "#F6EEDF", SHADE = "#D9CBB4", PATCH = "#B9805A", HORN = "#8A7460";
export const GoatHead: React.FC<{ turn?: number; chew?: boolean; sleep?: boolean; blind?: boolean; bite?: React.ReactNode }> = ({ turn = 0, chew, sleep, blind, bite }) => {
  const f = useCurrentFrame();
  const jaw = chew ? osc(f, 14, 9) : 0, t = turn * 12, blink = !sleep && (f + 20) % 97 < 5;
  return (
    <g>
      <path d="M-30 -74Q-54 -130 -92 -128Q-84 -96 -58 -66ZM30 -74Q54 -130 92 -128Q84 -96 58 -66Z" fill={HORN} /><path d="M-52 -96l14 -8M-64 -110l10 -10M52 -96l-14 -8M64 -110l-10 -10" stroke="#6B5848" strokeWidth={5} strokeLinecap="round" />
      <g transform={`rotate(${osc(f, 63, 5)})`}><Paper d="M-58 -44Q-118 -62 -128 -30Q-104 -6 -58 -16Z" fill={PATCH} lift={4} dir={1} /></g><g transform={`rotate(${-osc(f, 71, 5)})`}><Paper d="M58 -44Q118 -62 128 -30Q104 -6 58 -16Z" fill={COAT} lift={4} dir={1} /></g>
      <Paper d="M0 -86Q66 -86 66 -30Q64 26 44 62Q26 92 0 92Q-26 92 -44 62Q-64 26 -66 -30Q-66 -86 0 -86Z" fill={COAT} lift={6} dir={1} /><path d="M-64 -46Q-60 -86 -6 -86Q-10 -40 -24 0Q-50 4 -62 -14Z" fill={PATCH} opacity={0.85} />
      <path d="M-22 -86Q-10 -112 4 -92Q18 -114 26 -84Q8 -70 -22 -86Z" fill={COAT} />
      <g transform={`translate(${t} 0)`}>
        {sleep || blink ? <path d="M-46 -16Q-30 -2 -14 -16M14 -16Q30 -2 46 -16" stroke="#3B2A33" strokeWidth={7} strokeLinecap="round" fill="none" /> : [-30, 30].map((x) => <g key={x}><circle cx={x} cy={-18} r={21} fill="#fff" /><circle cx={x} cy={-18} r={21} fill="#F2C14A" opacity={0.55} /><rect x={x - 13 + turn * 7} y={-24} width={26} height={12} rx={6} fill="#2B1D2B" /><path d={`M${x - 24} -33Q${x} -46 ${x + 24} -33`} stroke={COAT} strokeWidth={11} strokeLinecap="round" fill="none" /></g>)}
        <g transform={`translate(${jaw * 0.6} ${Math.abs(jaw) * 0.5})`}><path d="M-22 80Q-18 132 2 146Q20 128 22 80Z" fill={SHADE} /><path d="M-6 92L0 134" stroke="#BBAA90" strokeWidth={4} strokeLinecap="round" /><Paper d="M-44 44Q-44 24 0 24Q44 24 44 44Q42 86 0 88Q-42 86 -44 44Z" fill="#FBE0CC" lift={3} dir={1} />{bite}<path d={chew ? "M-20 68Q0 78 20 66" : "M-18 66Q-2 74 18 62"} stroke="#8A5A4A" strokeWidth={6} strokeLinecap="round" fill="none" /></g>
        <ellipse cx={-13} cy={42} rx={6} ry={8} fill="#8A5A4A" /><ellipse cx={13} cy={42} rx={6} ry={8} fill="#8A5A4A" />
      </g>
      {blind ? <g><path d="M-70 -36Q0 -46 70 -36V0Q0 -8 -70 0Z" fill="#D2402F" /><path d="M66 -22L112 -44L104 -14L118 12L66 -8Z" fill="#B8322A" /></g> : null}
    </g>
  );
};
export const Goat: React.FC<{ x: number; y: number; s?: number; flip?: boolean; turn?: number; walk?: number; chew?: boolean; sleep?: boolean; blind?: boolean; bite?: React.ReactNode; shadow?: boolean }> = ({ x, y, s = 1, flip, turn = 0, walk = 0, chew, sleep, blind, bite, shadow = true }) => {
  const f = useCurrentFrame();
  const w = walk ? Math.sin((f / 30) * walk * Math.PI * 2) : 0;
  const leg = (lx: number, d: number, c: string) => <g key={`${lx}${d}`} transform={`translate(${lx} -96) rotate(${d * w * 24})`}><path d="M0 0V80" stroke={c} strokeWidth={24} strokeLinecap="round" /><path d="M-13 78H15L18 98H-15Z" fill="#4A3B45" /></g>;
  const body = "M-128 -148Q-130 -196 -70 -198H64Q116 -196 112 -140Q108 -84 50 -80H-70Q-124 -84 -128 -148Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {shadow ? <Shadow rx={sleep ? 170 : 130} o={0.16} /> : null}
      {sleep ? (
        <g><Paper d={`M-170 0Q-190 ${-112 - osc(f, 80, 5)} -50 ${-120 - osc(f, 80, 7)}Q110 -122 130 -40Q134 0 90 0Z`} fill={COAT} lift={8} dir={1} /><path d="M-120 -86Q-60 -116 -20 -90Q-40 -40 -100 -44Q-130 -60 -120 -86Z" fill={PATCH} opacity={0.85} /><path d="M20 -6H120M-60 -4H10" stroke={SHADE} strokeWidth={24} strokeLinecap="round" /><path d="M-168 -40Q-206 -56 -204 -84Q-172 -84 -156 -62Z" fill={COAT} /><g transform={`translate(134 ${-64 + osc(f, 80, 2)}) rotate(14) scale(.86)`}><GoatHead sleep blind={blind} /></g></g>
      ) : (
        <g transform={`translate(0 ${-Math.abs(w) * 6})`}>{leg(-72, -1, SHADE)}{leg(74, 1, SHADE)}<g transform={`rotate(${osc(f, 18, 9)} -124 -176)`}><path d="M-122 -170Q-164 -196 -152 -232Q-116 -222 -106 -184Z" fill={COAT} /></g><Paper d={body} fill={COAT} lift={8} dir={1} /><path d="M-66 -198H14Q24 -150 -22 -136Q-84 -138 -88 -170Q-86 -194 -66 -198Z" fill={PATCH} opacity={0.85} /><path d="M-100 -90Q-20 -70 60 -84" stroke={SHADE} strokeWidth={13} strokeLinecap="round" fill="none" />{leg(-98, 1, COAT)}{leg(92, -1, COAT)}
          <Paper d="M50 -186Q92 -250 136 -240L150 -186Q128 -130 84 -120Z" fill={COAT} lift={4} dir={1} /><g transform={`translate(${122 + turn * 10} ${-262 + osc(f, 90, 3) + (walk ? w * 4 : 0)}) rotate(${turn * 7})`}><path d="M-46 74Q4 106 54 74" stroke="#D2402F" strokeWidth={18} strokeLinecap="round" fill="none" /><GoatHead turn={turn} chew={chew} blind={blind} bite={bite} /></g><g transform={`translate(84 -152) rotate(${osc(f, walk ? 10 : 50, 12)})`}><path d="M-17 0Q-16 -28 0 -28Q16 -28 17 0L22 8H-22Z" fill="#E9B44C" /><circle cy={12} r={6} fill="#8A5A1E" /></g></g>
      )}
    </g>
  );
};
/** A repeatable random walk: `n` steps, each `len` long, drifting `up` a step. */
export const wander = (n: number, len: number, up = 0, seed = 7): [number, number][] => {
  let a = seed * 9301 + 49297, x = 0, y = 0;
  const next = () => { a = (a * 1103515245 + 12345) % 2147483648; return a / 2147483648; };
  const out: [number, number][] = [[0, 0]];
  for (let i = 0; i < n; i++) { const d = next() * 6.283; x += Math.cos(d) * len; y += Math.sin(d) * len - up; out.push([x, y]); }
  return out;
};
