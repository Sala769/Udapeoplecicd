import { useCurrentFrame } from "remotion";
import { Paper, Shadow, dark, light, osc, range, rnd } from "./lib";

/**
 * The channel's main character, Ezra, and the people around him, in the same cut-paper style as the films.
 * Feet at (0,0), about 430 units tall. `ezra` is the storyteller, `young` is him in his stories (28 to 40),
 * `boy` is him at ten. `nell` is his grandmother, `keeper` the lighthouse keeper, `otto` the owl.
 * The colours in EZ and OT are fixed for every video: tint a scene with Grade, never the character.
 */
export type Who = "ezra" | "young" | "boy" | "nell" | "keeper" | "otto" | "rufus" | "penny";
export type Feel = "happy" | "calm" | "worry" | "wow" | "sad" | "smug" | "grit" | "joy";
export type Stance = {
  l?: [number, number]; // left arm: shoulder, elbow (degrees, 0 = hanging, + = outward and up)
  r?: [number, number];
  walk?: number; // strides per second
  lean?: number;
};
export type P2 = readonly [number, number];

export const seg = (x: number, y: number, a: number, len: number): P2 => {
  const r = (a * Math.PI) / 180;
  return [x + Math.sin(r) * len, y + Math.cos(r) * len];
};
export const Tube: React.FC<{ p: P2[]; w: number; c: string }> = ({ p, w, c }) => {
  const d = `M${p[0].join(" ")}Q${p[1].join(" ")} ${p[2].join(" ")}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={dark(c, 0.4)} strokeWidth={w + 4} transform="translate(2 3)" opacity={0.45} />
      <path d={d} stroke={c} strokeWidth={w} />
      <path d={d} stroke={dark(c, 0.3)} strokeWidth={w * 0.34} opacity={0.35} transform={`translate(${w * 0.27} 1)`} />
      <path d={d} stroke={light(c, 0.45)} strokeWidth={w * 0.12} opacity={0.5} transform={`translate(${-w * 0.3} -1)`} />
    </g>
  );
};

/* ---------- faces ---------- */
/** [upper lid, lower lid, inner brow, outer brow, eye scale]; lids run from 0 (open) to 1 (shut). */
const FEEL: Record<Feel, [number, number, number, number, number]> = {
  happy: [0.04, 0.16, -8, -3, 1],
  calm: [0.13, 0.05, -6, 0, 1],
  worry: [0.12, 0, -12, 8, 1.04],
  wow: [0, 0, -7, -4, 1.2],
  sad: [0.38, 0, -10, 12, 1],
  smug: [0.46, 0.1, 6, -6, 1],
  grit: [0.3, 0.14, 12, -8, 1],
  joy: [1, 0, -8, -6, 1],
};
export const Eye: React.FC<{ x: number; y: number; side: 1 | -1; feel: Feel; look: number; skin: string; iris: string; r?: number; brow: string; bw?: number; seed: number }> = ({ x, y, side, feel, look, skin, iris, r = 17, brow, bw = 8, seed }) => {
  const f = useCurrentFrame();
  const [up, low, bi, bo, k] = FEEL[feel];
  const rx = r * k, ry = r * 1.2 * k;
  const blink = feel !== "joy" && (f + seed) % 97 < 5 ? 0.92 : up;
  const cap = (q: number, sgn: 1 | -1) => {
    const yy = sgn * (ry - q * 2 * ry);
    const xx = (rx + 2) * Math.sqrt(Math.max(0, 1 - (yy / (ry + 2)) ** 2));
    return `M${-xx} ${yy}A${rx + 2} ${ry + 2} 0 ${q > 0.5 ? 1 : 0} ${sgn < 0 ? 1 : 0} ${xx} ${yy}Z`;
  };
  const ly = -ry + blink * 2 * ry;
  const lx = rx * Math.sqrt(Math.max(0, 1 - (ly / ry) ** 2));
  const b = r * 1.08;
  return (
    <g transform={`translate(${x} ${y})`}>
      {feel === "joy" ? (
        <path d={`M${-rx} 6Q0 ${-ry * 1.1} ${rx} 6`} stroke="#231a2b" strokeWidth={7} strokeLinecap="round" fill="none" />
      ) : (
        <>
          <ellipse cy={2} rx={rx + 2} ry={ry + 2} fill={dark(skin, 0.35)} opacity={0.5} />
          <ellipse rx={rx} ry={ry} fill="#FFFDF6" />
          <g transform={`translate(${look * rx * 0.36} ${feel === "sad" ? 4 : 0})`}>
            <circle r={rx * 0.66} fill={iris} />
            <circle r={rx * 0.42} fill="#1c1424" />
            <circle cx={rx * 0.24} cy={-rx * 0.28} r={rx * 0.2} fill="#fff" />
          </g>
          {blink > 0 ? <path d={cap(blink, -1)} fill={dark(skin, 0.1)} /> : null}
          {low > 0 ? <path d={cap(low, 1)} fill={skin} /> : null}
          <path d={blink > 0.02 ? `M${-lx - 1} ${ly}H${lx + 1}` : `M${-rx} -6Q${-rx * 0.6} ${-ry} 0 ${-ry}Q${rx * 0.6} ${-ry} ${rx} -6`} stroke="#231a2b" strokeWidth={4.5} strokeLinecap="round" fill="none" />
        </>
      )}
      {bw ? <path d={`M${-side * b} ${-ry - 13 + bi}Q0 ${-ry - 25 + (bi + bo) / 2} ${side * b} ${-ry - 13 + bo}`} stroke={brow} strokeWidth={bw} strokeLinecap="round" fill="none" /> : null}
    </g>
  );
};
export const Mouth: React.FC<{ y: number; feel: Feel; talk?: boolean; s?: number; seed: number }> = ({ y, feel, talk, s = 1, seed }) => {
  const f = useCurrentFrame();
  const open = talk ? Math.max(0.15, Math.abs(Math.sin(f * 0.5 + seed)) * (0.6 + 0.4 * Math.sin(f * 0.23))) : 0;
  const line = (d: string) => <path d={d} stroke="#5c1a26" strokeWidth={5.5} strokeLinecap="round" fill="none" />;
  return (
    <g transform={`translate(0 ${y}) scale(${s})`}>
      {talk ? (
        <><ellipse rx={15} ry={4 + 13 * open} fill="#5c1a26" /><ellipse cy={5 * open + 2} rx={8} ry={5 * open} fill="#E0705F" /></>
      ) : feel === "happy" || feel === "joy" ? (
        <><path d="M-26 -8Q0 -2 26 -8Q22 22 0 22Q-22 22 -26 -8Z" fill="#5c1a26" /><path d="M-21 -5Q0 0 21 -5L19 3Q0 7 -19 3Z" fill="#FFFDF6" /><path d="M-13 16Q0 6 13 16Q6 22 0 22Q-6 22 -13 16Z" fill="#E0705F" /></>
      ) : feel === "wow" ? (
        <ellipse rx={12} ry={16} cy={4} fill="#5c1a26" />
      ) : feel === "grit" ? (
        <><path d="M-20 -7H20Q24 5 18 11H-18Q-24 5 -20 -7Z" fill="#FFFDF6" stroke="#5c1a26" strokeWidth={4.5} strokeLinejoin="round" /><path d="M-10 -7V11M0 -7V11M10 -7V11M-20 2H20" stroke="#5c1a26" strokeWidth={2.5} /></>
      ) : (
        line({ calm: "M-15 0Q0 9 15 0", worry: "M-18 5Q-9 -7 0 3Q9 12 18 0", sad: "M-16 9Q0 -8 16 9", smug: "M-12 5Q8 11 22 -7" }[feel])
      )}
    </g>
  );
};
export const Skull: React.FC<{ skin: string }> = ({ skin }) => (
  <>
    <circle cx={-76} cy={6} r={16} fill={dark(skin, 0.1)} /><circle cx={76} cy={6} r={16} fill={dark(skin, 0.2)} />
    <Paper d="M-76 -12Q-78 -88 0 -88Q78 -88 76 -12Q74 44 42 66Q20 80 0 80Q-20 80 -42 66Q-74 44 -76 -12Z" fill={skin} lift={5} dir={1} />
    <path d="M76 -12Q74 44 42 66Q20 80 0 80Q46 56 52 6Q56 -46 38 -78Q78 -64 76 -12Z" fill={dark(skin, 0.3)} opacity={0.24} />
  </>
);
export const Cheeks: React.FC<{ y?: number; x?: number }> = ({ y = 30, x = 46 }) => <g fill="#E8604C" opacity={0.25}><circle cx={-x} cy={y} r={14} /><circle cx={x} cy={y} r={14} /></g>;

type HeadP = { feel: Feel; look: number; talk?: boolean; seed: number };
export const EZ = { skin: "#C98B62", iris: "#4F8FA8", coat: "#27385F", scarf: "#D2402F", brass: "#E9B44C" };
const Hat: React.FC = () => (
  <g transform="translate(0 -20) rotate(-5)">
    <Paper d="M-128 -58Q-70 -92 0 -90Q74 -92 130 -54Q74 -34 0 -36Q-74 -34 -128 -58Z" fill={dark(EZ.coat, 0.18)} lift={8} dir={1} />
    <Paper d="M-66 -68Q-74 -150 -34 -156Q-6 -140 26 -158Q74 -152 68 -66Q0 -48 -66 -68Z" fill={EZ.coat} lift={5} dir={1} />
    <path d="M-68 -92Q0 -70 69 -90L68 -66Q0 -48 -66 -68Z" fill={EZ.scarf} />
    <path d="M40 -104L78 -168Q86 -138 54 -80Z" fill="#F4E6C8" /><path d="M46 -90L76 -156" stroke="#c9b48a" strokeWidth={3} />
  </g>
);
const EzraHead: React.FC<HeadP & { young?: boolean; smooth?: boolean }> = ({ feel, look, talk, seed, young, smooth }) => {
  const f = useCurrentFrame();
  const lx = look * 10;
  const hair = young ? "#2A2230" : "#EFECE6";
  const sway = osc(f + seed, 80, 1.2);
  return (
    <g>
      {!young ? <path d="M-84 -50Q-108 10 -84 56L-60 40V-50ZM84 -50Q108 10 84 56L60 40V-50Z" fill="#D8D3CB" /> : null}
      <Skull skin={EZ.skin} />
      <g transform={`translate(${lx} 0)`}>
        <Cheeks y={32} x={48} />
        {!young ? <path d="M-62 12l-10 -5M-62 19l-11 2M62 12l10 -5M62 19l11 2" stroke={dark(EZ.skin, 0.35)} strokeWidth={3.5} strokeLinecap="round" /> : null}
        <Eye x={-29} y={young ? -4 : 4} side={-1} feel={feel} look={look} skin={EZ.skin} iris={EZ.iris} brow={young ? hair : "#FFFDF8"} bw={young ? 10 : 15} seed={seed} />
        <Eye x={29} y={young ? -4 : 4} side={1} feel={feel} look={look} skin={EZ.skin} iris={EZ.iris} brow={young ? hair : "#FFFDF8"} bw={young ? 10 : 15} seed={seed} />
        {young && !smooth ? <><path d="M-78 -8Q-80 52 -44 74Q-18 92 0 92Q18 92 44 74Q80 52 78 -8Q70 26 48 30Q24 24 0 30Q-24 24 -48 30Q-70 26 -78 -8Z" fill={hair} transform={`translate(${-lx} 0)`} /><path d="M0 37Q22 32 27 47Q22 66 0 66Q-22 66 -27 47Q-22 32 0 37Z" fill={EZ.skin} /></> : null}
        {young ? <Mouth y={51} s={0.8} feel={feel} talk={talk} seed={seed} /> : null}
      </g>
      {!young ? (
        <g transform={`rotate(${sway})`}>
          <Paper d="M-79 0Q-92 74 -58 120Q-34 158 4 176Q36 156 58 122Q92 74 79 0Q66 40 34 34Q0 26 -34 34Q-66 40 -79 0Z" fill="#E6E2DA" lift={6} dir={1} />
          <path d="M79 0Q92 74 58 122Q36 156 4 176Q34 120 32 34Q66 40 79 0Z" fill="#6a5a8a" opacity={0.18} />
          <g fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.9}><path d="M-64 46Q-62 88 -36 118M-38 62Q-34 106 -8 142M50 50Q48 88 30 116M12 74Q12 112 2 146" /></g>
          <g transform={`translate(${lx * 0.6} 50)`}><Mouth y={6} feel={feel === "calm" ? "happy" : feel} talk={talk} s={0.85} seed={seed} /></g>
          <Paper d="M0 26Q-26 14 -58 44Q-70 58 -84 52Q-62 78 -26 62Q-8 54 0 42Q8 54 26 62Q62 78 84 52Q70 58 58 44Q26 14 0 26Z" fill="#FFFDF8" lift={5} dir={1} />
        </g>
      ) : null}
      <path d={`M${lx * 1.4 - 4} 4Q${lx * 1.4 + 22} 28 ${lx * 1.4 + 3} 32Q${lx * 1.4 - 15} 34 ${lx * 1.4 - 13} 22Z`} fill={dark(EZ.skin, 0.14)} />
      {young ? (
        <>
          <Paper d="M-82 -2Q-98 -52 -76 -74Q-78 -100 -46 -96Q-34 -124 0 -108Q28 -130 48 -102Q84 -104 80 -68Q100 -46 82 0Q78 -36 58 -48Q42 -30 22 -50Q4 -30 -18 -50Q-34 -34 -56 -46Q-76 -34 -82 -2Z" fill={hair} lift={6} dir={1} />
          <path d="M-56 -78Q-34 -98 -8 -92M10 -96Q30 -104 46 -88" stroke="#5d5068" strokeWidth={7} strokeLinecap="round" fill="none" />
        </>
      ) : <Hat />}
    </g>
  );
};

/** Ezra's grandmother: the same eyes, silver hair in a bun. */
const NellHead: React.FC<HeadP> = ({ feel, look, talk, seed }) => {
  const lx = look * 10, hair = "#CFCBD6";
  return (
    <g>
      <Paper d="M-34 -96a34 34 0 1 1 68 0a34 34 0 1 1 -68 0z" fill={hair} lift={5} dir={1} />
      <Skull skin={EZ.skin} />
      <g transform={`translate(${lx} 0)`}>
        <Cheeks y={30} x={46} />
        <path d="M-60 10l-9 -5M-60 17l-10 2M60 10l9 -5M60 17l10 2M-34 40q-6 8 0 16M34 40q6 8 0 16" stroke={dark(EZ.skin, 0.35)} strokeWidth={3.5} strokeLinecap="round" fill="none" />
        <Eye x={-29} y={-2} side={-1} feel={feel} look={look} skin={EZ.skin} iris={EZ.iris} brow={hair} bw={8} seed={seed} />
        <Eye x={29} y={-2} side={1} feel={feel} look={look} skin={EZ.skin} iris={EZ.iris} brow={hair} bw={8} seed={seed} />
        <g fill="#fff" fillOpacity={0.14} stroke={EZ.brass} strokeWidth={4.5}><circle cx={-29} r={27} /><circle cx={29} r={27} /></g>
        <path d="M-5 14Q14 28 0 32" stroke={dark(EZ.skin, 0.35)} strokeWidth={5} strokeLinecap="round" fill="none" />
        <Mouth y={51} feel={feel} talk={talk} s={0.85} seed={seed} />
      </g>
      <Paper d="M-82 10Q-96 -92 0 -98Q96 -92 82 10Q74 -34 34 -52Q0 -66 -34 -52Q-74 -34 -82 10Z" fill={hair} lift={5} dir={1} />
      <path d="M-60 -58Q-34 -84 0 -84M20 -82Q48 -76 62 -54" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7} />
    </g>
  );
};
const KE = { skin: "#8E5A3C", hair: "#8D8791", coat: "#2F5A4C", cap: "#D9A441" };
const KeeperHead: React.FC<HeadP> = ({ feel, look, talk, seed }) => {
  const lx = look * 10;
  return (
    <g>
      <Skull skin={KE.skin} />
      <g transform={`translate(${lx} 0)`}>
        <Cheeks y={26} x={48} />
        <Eye x={-29} y={-2} side={-1} feel={feel} look={look} skin={KE.skin} iris="#4A2C1E" brow={KE.hair} bw={13} seed={seed} />
        <Eye x={29} y={-2} side={1} feel={feel} look={look} skin={KE.skin} iris="#4A2C1E" brow={KE.hair} bw={13} seed={seed} />
      </g>
      <Paper d="M-79 -6Q-96 76 -56 104Q-28 122 0 122Q28 122 56 104Q96 76 79 -6Q68 34 40 30Q0 18 -40 30Q-68 34 -79 -6Z" fill={KE.hair} lift={6} dir={1} />
      <g transform={`translate(${lx * 0.7} 54)`}><Mouth y={4} feel={feel} talk={talk} s={0.85} seed={seed} /></g>
      <path d={`M${lx * 1.3 - 8} 6Q${lx * 1.3 + 26} 28 ${lx * 1.3 + 2} 34Q${lx * 1.3 - 20} 34 ${lx * 1.3 - 14} 20Z`} fill={dark(KE.skin, 0.16)} />
      <Paper d="M-82 -38Q-88 -128 0 -132Q88 -128 82 -38Z" fill={KE.cap} lift={5} dir={1} /><Paper d={"M-90 -62H90Q96 -36 88 -28H-88Q-96 -36 -90 -62Z"} fill={light(KE.cap, 0.25)} lift={4} dir={1} />
      <g stroke={dark(KE.cap, 0.25)} strokeWidth={4} opacity={0.5}>{range(9).map((i) => <path key={i} d={`M${-72 + i * 18} -58V-34`} />)}</g>
    </g>
  );
};

const PE = { skin: "#A8683F", iris: "#4A2C1E", hair: "#3A1D22", coat: "#F6B92C", boot: "#168A86", book: "#D83A4A", copper: "#D98046" };
const PennyHead: React.FC<HeadP> = ({ feel, look, talk, seed }) => {
  const f = useCurrentFrame();
  const lx = look * 10;
  const curl = (x: number, y: number, r: number, i: number) => (
    <g key={i} transform={`translate(${x + osc(f + i * 9, 85, 1.4)} ${y + osc(f + i * 7, 70, 1.4)})`}>
      <circle cx={2} cy={4} r={r} fill={dark(PE.hair, 0.35)} opacity={0.5} /><circle r={r} fill={i % 3 ? PE.hair : light(PE.hair, 0.09)} />
      <path d={`M${-r * 0.5} ${-r * 0.1}Q${-r * 0.4} ${-r * 0.65} ${r * 0.2} ${-r * 0.55}`} stroke="#8a4a42" strokeWidth={4.5} strokeLinecap="round" fill="none" opacity={0.75} />
    </g>
  );
  return (
    <g>
      {range(17).map((i) => { const a = Math.PI * (0.86 + (i / 16) * 1.28); return curl(Math.cos(a) * 98, -20 + Math.sin(a) * 92, 37, i); })}
      {[[-92, 44], [92, 44], [-78, 74], [78, 74]].map(([x, y], i) => curl(x, y, 29, i + 20))}
      <Skull skin={PE.skin} />
      <g transform={`translate(${lx} 0)`}>
        <Cheeks />
        <g fill={dark(PE.skin, 0.35)} opacity={0.6}>{[[-50, 20], [-40, 27], [-32, 19], [32, 19], [40, 27], [50, 20]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={2.8} />)}</g>
        <Eye x={-30} y={-6} side={-1} feel={feel} look={look} skin={PE.skin} iris={PE.iris} brow={PE.hair} r={19} seed={seed} />
        <Eye x={30} y={-6} side={1} feel={feel} look={look} skin={PE.skin} iris={PE.iris} brow={PE.hair} r={19} seed={seed} />
        {feel !== "joy" ? <path d="M-50 -16l-10 -7M-48 -23l-7 -9M50 -16l10 -7M48 -23l7 -9" stroke="#231a2b" strokeWidth={4} strokeLinecap="round" /> : null}
        <path d="M-7 23Q0 30 8 22" stroke={dark(PE.skin, 0.45)} strokeWidth={5} strokeLinecap="round" fill="none" />
        <Mouth y={49} feel={feel} talk={talk} seed={seed} />
      </g>
      {[[-60, -82, 25], [-24, -98, 29], [14, -100, 29], [50, -88, 26], [78, -58, 20], [-82, -54, 20]].map(([x, y, r], i) => curl(x, y, r, i + 30))}
      <g transform="translate(64 -84) rotate(12)"><Paper d="M-25 0a25 25 0 1 1 50 0a25 25 0 1 1 -50 0z" fill={PE.copper} lift={5} dir={1} /><circle r={18} fill="none" stroke={dark(PE.copper, 0.3)} strokeWidth={3} /><path d="M-6 -8L2 -12V11M-6 11H9" stroke={dark(PE.copper, 0.5)} strokeWidth={4.5} fill="none" strokeLinecap="round" /></g>
    </g>
  );
};

const FE = { fur: "#E8702A", cream: "#FFF0D6", coat: "#1F6B57", vest: "#F0C24B", ink: "#2F2233", iris: "#3E8C4E" };
const RufusHead: React.FC<HeadP> = ({ feel, look, talk, seed }) => {
  const f = useCurrentFrame();
  const lx = look * 11;
  const droop = feel === "sad" || feel === "worry" ? 26 : feel === "wow" ? -6 : 0;
  const tw = (f + seed) % 130 < 8 ? 5 : 0;
  return (
    <g>
      {([-1, 1] as const).map((side) => (
        <g key={side} transform={`translate(${side * 52} -58) rotate(${side * (droop + (side > 0 ? tw : 0))}) scale(${side} 1)`}>
          <Paper d="M-34 14Q-22 -62 36 -104Q62 -44 40 30Z" fill={FE.fur} lift={5} dir={1} /><path d="M8 -84Q22 -98 36 -104Q50 -72 49 -44Q30 -70 8 -84Z" fill={FE.ink} /><path d="M-10 8Q-4 -36 26 -66Q38 -26 26 12Z" fill="#7d3420" />
        </g>
      ))}
      <Paper d="M0 -84Q60 -88 82 -34Q90 -6 118 30Q88 30 84 40Q92 48 96 60Q60 62 34 78Q14 92 0 92Q-14 92 -34 78Q-60 62 -96 60Q-92 48 -84 40Q-88 30 -118 30Q-90 -6 -82 -34Q-60 -88 0 -84Z" fill={FE.fur} lift={6} dir={1} />
      <path d="M118 30Q90 -6 82 -34Q66 -74 34 -82Q62 -30 40 30Q34 60 34 78Q60 62 96 60Q92 48 84 40Q88 30 118 30Z" fill={dark(FE.fur, 0.35)} opacity={0.22} />
      <path d="M-104 28Q-66 10 -40 26Q-14 36 0 8Q14 36 40 26Q66 10 104 28Q88 32 84 40Q92 48 94 60Q58 62 34 78Q14 92 0 92Q-14 92 -34 78Q-58 62 -94 60Q-92 48 -84 40Q-88 32 -104 28Z" fill={FE.cream} />
      <path d="M-14 -84Q-8 -56 0 -48Q8 -56 14 -84Z" fill={FE.cream} opacity={0.85} />
      <g transform={`translate(${lx} 0)`}>
        <Eye x={-32} y={-12} side={-1} feel={feel} look={look} skin={FE.fur} iris={FE.iris} brow={FE.ink} r={17} seed={seed} />
        <Eye x={32} y={-12} side={1} feel={feel} look={look} skin={FE.fur} iris={FE.iris} brow={FE.ink} r={17} seed={seed} />
        <ellipse cx={lx * 0.5} cy={34} rx={32} ry={20} fill="#FFF8E8" />
        <path d={`M${lx * 0.5 - 17} 20Q${lx * 0.5} 10 ${lx * 0.5 + 17} 20Q${lx * 0.5 + 12} 37 ${lx * 0.5} 38Q${lx * 0.5 - 12} 37 ${lx * 0.5 - 17} 20Z`} fill={FE.ink} /><ellipse cx={lx * 0.5 - 5} cy={20} rx={6} ry={3} fill="#fff" opacity={0.6} />
        <Mouth y={57} feel={feel} talk={talk} s={0.85} seed={seed} />
      </g>
    </g>
  );
};

/* ---------- signature props ---------- */
/** Ezra's lantern, hanging from (0,0). `lit` 0 to 1. */
export const Lantern: React.FC<{ lit?: number; s?: number; broken?: boolean }> = ({ lit = 1, s = 1, broken }) => {
  const f = useCurrentFrame();
  const g = lit * (1 + osc(f, 17, 0.03) + osc(f, 41, 0.04));
  return (
    <g transform={`scale(${s}) rotate(${osc(f, 90, 3)})`}>
      {[118, 84].map((r) => <circle key={r} cy={62} r={r * g} fill="#FFD36B" opacity={0.13 * lit} style={{ mixBlendMode: "screen" }} />)}
      <path d="M-24 32Q-26 0 0 0Q26 0 24 32" stroke="#8a5a2a" strokeWidth={6} fill="none" />
      <Paper d="M-22 26H22L32 40H-32Z" fill="#B8762F" lift={4} dir={1} />
      <rect x={-27} y={40} width={54} height={54} rx={4} fill={lit > 0.3 ? "#FFE9A0" : "#5a6a80"} />
      {lit > 0.05 ? <path d={`M0 ${50 - 8 * g}Q19 70 0 90Q-19 70 0 ${50 - 8 * g}Z`} fill="#F2862E" /> : null}
      <path d="M-27 40V94M0 40V46M27 40V94M-27 67H-20M27 67H20" stroke="#8a5a2a" strokeWidth={6} />
      {broken ? <path d="M-24 46L-8 60L-14 72L4 86M-8 60L10 52M-14 72L-25 78" stroke="#E8F0F8" strokeWidth={3} fill="none" /> : null}
      <Paper d="M-34 94H34L28 108H-28Z" fill="#B8762F" lift={4} dir={1} />
    </g>
  );
};
export const Notebook: React.FC<{ s?: number; r?: number }> = ({ s = 1, r = -8 }) => (
  <g transform={`rotate(${r}) scale(${s})`}>
    <path d="M-34 -46H40V52H-34Z" fill="#FFF8E8" /><Paper d="M-40 -50H34V48H-40Z" fill={PE.book} lift={5} dir={1} /><rect x={-40} y={-50} width={12} height={98} fill="#1a1030" opacity={0.2} /><rect x={18} y={-50} width={7} height={98} fill="#FFD36B" /><circle cx={-6} cy={-6} r={14} fill={PE.copper} /><path d="M-10 -10L-5 -13V3M-10 3H1" stroke={dark(PE.copper, 0.5)} strokeWidth={3.5} fill="none" strokeLinecap="round" />
  </g>
);
export const Bulb: React.FC<{ on?: number; s?: number }> = ({ on = 1, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`scale(${s})`}>
      {on > 0 ? <>{[120, 84].map((r) => <circle key={r} cy={-44} r={r * (1 + osc(f, 50, 0.05))} fill="#FFE27A" opacity={0.18 * on} style={{ mixBlendMode: "screen" }} />)}<g stroke="#FFE27A" strokeWidth={8} strokeLinecap="round" opacity={on}>{range(7).map((i) => <path key={i} d="M0 -58V-80" transform={`translate(0 -44) rotate(${-105 + i * 35 + osc(f, 60, 4)})`} />)}</g></> : null}
      <Paper d="M-16 -8Q-16 -20 -28 -32Q-40 -46 -34 -64Q-26 -86 0 -86Q26 -86 34 -64Q40 -46 28 -32Q16 -20 16 -8Z" fill={on > 0.4 ? "#FFE27A" : "#B9C2CF"} lift={5} dir={1} />
      <path d="M-8 -12L-12 -42L0 -32L12 -42L8 -12" stroke={on > 0.4 ? "#E8892E" : "#77808f"} strokeWidth={4.5} fill="none" strokeLinejoin="round" /><path d="M-20 -66Q-14 -76 -2 -77" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.8} />
      <rect x={-16} y={-8} width={32} height={18} rx={4} fill="#6a7284" /><path d="M-16 1H16" stroke="#4a5162" strokeWidth={3} />
    </g>
  );
};
export const LuckyCoin: React.FC<{ s?: number; spin?: number; tail?: boolean }> = ({ s = 1, spin = 0, tail }) => {
  const k = Math.cos(spin);
  const c = "#F2B632";
  return <g transform={`scale(${s * Math.max(0.12, Math.abs(k))} ${s})`}><circle cx={3} cy={4} r={34} fill={dark(c, 0.4)} /><circle r={34} fill={c} /><circle r={27} fill="none" stroke={dark(c, 0.25)} strokeWidth={3.5} />{tail ? <T1 /> : <path d="M-15 -14L-9 -2Q0 -7 9 -2L15 -14Q22 2 12 10L0 19L-12 10Q-22 2 -15 -14Z" fill={dark(c, 0.45)} />}<path d="M-22 -17Q-12 -30 4 -30" stroke="#FFF3C4" strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
};
const T1: React.FC = () => <path d="M-13 -12H13M0 -12V14" stroke={dark("#F2B632", 0.5)} strokeWidth={7} strokeLinecap="round" />;

/* ---------- Otto, one egg of an owl ---------- */
const OT = { body: "#7C52D9", deep: "#5A36AE", belly: "#F6DDB0", red: "#EC3F5C", beak: "#F5A12B", bag: "#15858A" };
type FigP = { x?: number; y?: number; s?: number; flip?: boolean; feel?: Feel; look?: number; talk?: boolean; pose?: Stance; lit?: number; holdL?: React.ReactNode; holdR?: React.ReactNode; bare?: boolean };
const Otto: React.FC<FigP & { seed: number }> = ({ feel = "calm", look = 0.4, talk, pose = {}, lit = 0, holdL, holdR, seed, bare }) => {
  const f = useCurrentFrame();
  const w = pose.walk ? Math.sin((f / 30) * pose.walk * Math.PI * 2) : 0;
  const lx = look * 9;
  const [up, low, bi, bo, k] = FEEL[feel];
  const beak = talk ? Math.abs(Math.sin(f * 0.5 + seed)) * 13 : feel === "wow" ? 13 : feel === "happy" || feel === "joy" ? 8 : 0;
  const lid = feel !== "joy" && (f + seed) % 97 < 5 ? 0.92 : up;
  const wing = (side: 1 | -1) => {
    const [a, b] = (side < 0 ? pose.l : pose.r) ?? [12, 8];
    const an = a + b * 0.5 + osc(f + seed, 70, 2) + (pose.walk ? side * w * 10 : 0);
    const tip = seg(0, 0, an, 132);
    const held = side < 0 ? holdL : holdR;
    return (
      <g transform={`translate(${side * 104} -214)`}>
        <g transform={`scale(${side} 1)`}>
          {held ? <g transform={`translate(${tip[0]} ${tip[1]}) scale(${side} 1)`}>{held}</g> : null}
          <g transform={`rotate(${-an})`}><Paper d="M-24 -14Q6 -34 32 -4Q50 50 34 92Q32 118 14 142Q10 128 2 122Q-2 134 -14 136Q-14 120 -20 110Q-38 50 -24 -14Z" fill={OT.deep} lift={6} dir={1} /><path d="M-8 40q10 14 22 2M-10 70q12 14 24 2M-6 98q8 10 18 2" stroke={light(OT.deep, 0.3)} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} /></g>
        </g>
      </g>
    );
  };
  const eye = (side: 1 | -1) => {
    const r = 46, p = 25 * (k > 1.1 ? 0.8 : 1);
    const ly = -r + lid * 2 * r, xx = r * Math.sqrt(Math.max(0, 1 - (ly / r) ** 2));
    const lowY = r - low * 2 * r, lw = r * Math.sqrt(Math.max(0, 1 - (lowY / r) ** 2));
    return (
      <g transform={`translate(${side * 54} -292)`}>
        <circle cy={4} r={60} fill={dark(OT.body, 0.4)} opacity={0.4} /><circle r={58} fill={OT.red} /><circle r={r} fill="#FFFDF6" />
        {feel === "joy" ? <path d="M-28 10Q0 -34 28 10" stroke="#231a2b" strokeWidth={11} strokeLinecap="round" fill="none" /> : (
          <>
            <g transform={`translate(${look * 15 - side * 5} ${feel === "sad" ? 8 : 0})`}><circle r={p} fill="#231a2b" /><circle cx={8} cy={-9} r={8} fill="#fff" /><circle cx={-8} cy={9} r={4} fill="#fff" opacity={0.7} /></g>
            {lid > 0 ? <path d={`M${-xx} ${ly}A${r} ${r} 0 ${lid > 0.5 ? 1 : 0} 1 ${xx} ${ly}Z`} fill={light(OT.body, 0.12)} stroke={OT.deep} strokeWidth={4} /> : null}
            {low > 0 ? <path d={`M${-lw} ${lowY}A${r} ${r} 0 0 0 ${lw} ${lowY}Z`} fill={light(OT.body, 0.12)} /> : null}
          </>
        )}
        <circle r={52} fill="none" stroke={OT.red} strokeWidth={13} /><path d="M-38 -36Q-28 -48 -12 -52" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.65} />
        <path d={`M${-side * 34} ${-70 + bi}Q0 ${-84 + (bi + bo) / 2} ${side * 40} ${-72 + bo}`} stroke={OT.deep} strokeWidth={13} strokeLinecap="round" fill="none" />
      </g>
    );
  };
  return (
    <g>
      {([-1, 1] as const).map((s) => <g key={s} transform={`translate(${s * 42} ${-Math.max(0, s * w) * 16})`}><path d="M-34 0Q-34 -14 -20 -16Q-12 -26 0 -26Q12 -26 20 -16Q34 -14 34 0Q26 6 20 0Q10 8 0 0Q-10 8 -20 0Q-28 6 -34 0Z" fill={OT.beak} /><path d="M-10 -8V0M10 -8V0" stroke={dark(OT.beak, 0.35)} strokeWidth={3.5} strokeLinecap="round" /></g>)}
      <g transform={`rotate(${w * 3})`}>
        <Paper d="M-122 -396Q-84 -384 -54 -366Q0 -382 54 -366Q84 -384 122 -396Q126 -352 112 -318Q136 -250 134 -170Q130 -14 0 -14Q-130 -14 -134 -170Q-136 -250 -112 -318Q-126 -352 -122 -396Z" fill={OT.body} lift={8} dir={1} />
        <path d="M122 -396Q126 -352 112 -318Q136 -250 134 -170Q130 -14 0 -14Q82 -40 92 -160Q96 -260 70 -372Q94 -386 122 -396Z" fill={OT.deep} opacity={0.4} />
        <Paper d="M-84 -210Q0 -236 84 -210Q98 -40 0 -32Q-98 -40 -84 -210Z" fill={OT.belly} lift={4} dir={1} />
        <g stroke={dark(OT.belly, 0.22)} strokeWidth={5.5} fill="none" strokeLinecap="round">{range(3).map((r) => range(4 - r).map((i) => <path key={`${r}${i}`} d="M-13 0Q0 16 13 0" transform={`translate(${(i - (3 - r) / 2) * 40} ${-158 + r * 36})`} />))}</g>
        {!bare ? <><path d="M-118 -218Q0 -130 118 -84" stroke={dark(OT.bag, 0.25)} strokeWidth={15} fill="none" /><g transform="translate(98 -62) rotate(-8)"><path d="M-22 -34H30V-56H-22Z" fill="#FFF8E8" /><Paper d="M-40 -40H42V26Q42 36 32 36H-30Q-40 36 -40 26Z" fill={OT.bag} lift={6} dir={1} /><path d="M-40 -40H42V-8Q0 14 -40 -8Z" fill={dark(OT.bag, 0.2)} /><circle cx={1} cy={0} r={7} fill="#F2C14E" /></g></> : null}
        {eye(-1)}{eye(1)}
        <path d="M-8 -296H8" stroke={OT.red} strokeWidth={13} />
        <g transform={`translate(${lx * 0.6} -246)`}><path d={`M-14 4L0 ${22 + beak}L14 4Z`} fill={dark(OT.beak, 0.35)} /><Paper d="M-21 -14Q0 -28 21 -14Q14 10 0 24Q-14 10 -21 -14Z" fill={OT.beak} lift={4} dir={1} /></g>
        {wing(-1)}{wing(1)}
        {lit > 0 ? <g transform={`translate(0 ${-410 + osc(f, 60, 5)}) scale(${lit})`}><Bulb s={0.95} /></g> : null}
      </g>
    </g>
  );
};

/* ---------- the three who share a skeleton ---------- */
const Body: React.FC<{ who: Who; sy: number; hy: number }> = ({ who, sy, hy }) => {
  const f = useCurrentFrame();
  const shade = (d: string, c: string) => <path d={d} fill={dark(c, 0.4)} opacity={0.28} />;
  if (who === "ezra") {
    const sw = osc(f, 90, 4);
    return (
      <>
        <Paper d={`M-58 ${sy + 6}Q-40 ${sy - 22} 0 ${sy - 22}Q40 ${sy - 22} 58 ${sy + 6}L${84 + sw} ${hy + 70}Q0 ${hy + 88} ${-84 + sw} ${hy + 70}Z`} fill={EZ.coat} lift={6} dir={1} />
        {shade(`M58 ${sy + 6}L${84 + sw} ${hy + 70}Q50 ${hy + 80} 16 ${hy + 81}Q42 ${sy + 60} 28 ${sy - 18}Z`, EZ.coat)}
        <path d={`M0 ${sy}L${sw * 0.6} ${hy + 80}`} stroke={dark(EZ.coat, 0.45)} strokeWidth={5} />
        {range(3).map((i) => <g key={i} fill={EZ.brass}><circle cx={-18} cy={sy + 44 + i * 36} r={7} /><circle cx={18} cy={sy + 44 + i * 36} r={7} /></g>)}
        <path d={`M-62 ${hy + 14}h34v10h-36zM28 ${hy + 14}h34l2 10h-36z`} fill={dark(EZ.coat, 0.35)} />
      </>
    );
  }
  if (who === "nell")
    return (
      <>
        <Paper d={`M-52 ${sy + 6}Q-38 ${sy - 22} 0 ${sy - 22}Q38 ${sy - 22} 52 ${sy + 6}L88 ${hy + 84}Q0 ${hy + 102} -88 ${hy + 84}Z`} fill="#6E3F6B" lift={6} dir={1} />{shade(`M52 ${sy + 6}L88 ${hy + 84}Q50 ${hy + 94} 18 ${hy + 95}Q42 ${sy + 60} 26 ${sy - 18}Z`, "#6E3F6B")}
        <path d={`M-34 ${sy + 54}H34L48 ${hy + 74}Q0 ${hy + 84} -48 ${hy + 74}Z`} fill="#F3E3C2" />
        <Paper d={`M-64 ${sy + 30}Q-56 ${sy - 24} 0 ${sy - 26}Q56 ${sy - 24} 64 ${sy + 30}L4 ${sy + 78}Z`} fill={EZ.brass} lift={5} dir={1} /><path d={`M-52 ${sy + 24}L2 ${sy + 64}L52 ${sy + 24}`} stroke={dark(EZ.brass, 0.3)} strokeWidth={5} strokeDasharray="4 9" fill="none" />
      </>
    );
  const torso = `M-54 ${sy + 6}Q-38 ${sy - 22} 0 ${sy - 22}Q38 ${sy - 22} 54 ${sy + 6}L46 ${hy + 16}Q0 ${hy + 28} -46 ${hy + 16}Z`;
  const side = `M54 ${sy + 6}L46 ${hy + 16}Q28 ${hy + 24} 10 ${hy + 24}Q32 ${sy + 60} 24 ${sy - 18}Z`;
  if (who === "keeper")
    return (
      <>
        <Paper d={torso} fill={KE.coat} lift={6} dir={1} />{shade(side, KE.coat)}
        <g stroke={light(KE.coat, 0.3)} strokeWidth={5} fill="none" opacity={0.6}>{[34, 60, 86].map((q) => <path key={q} d={`M-46 ${sy + q}l11 -8 12 8 11 -8 12 8 12 -8 11 8 12 -8 11 8`} />)}</g>
      </>
    );
  if (who === "young" || who === "boy")
    return (
      <>
        <Paper d={torso} fill="#F3E3C2" lift={6} dir={1} /><path d={`M-54 ${sy + 6}Q-44 ${sy - 14} -24 ${sy - 20}L-10 ${sy + 46}V${hy + 24}Q-30 ${hy + 22} -46 ${hy + 16}ZM54 ${sy + 6}Q44 ${sy - 14} 24 ${sy - 20}L10 ${sy + 46}V${hy + 24}Q30 ${hy + 22} 46 ${hy + 16}Z`} fill={EZ.coat} />{shade(side, EZ.coat)}
        {[0, 1].map((i) => <circle key={i} cx={-19} cy={sy + 64 + i * 26} r={5.5} fill={EZ.brass} />)}
      </>
    );
  if (who === "rufus")
    return (
      <>
        <Paper d={torso} fill={FE.vest} lift={6} dir={1} /><path d={`M-20 ${sy - 20}L0 ${sy + 40}L20 ${sy - 20}Z`} fill="#FFFDF6" />
        <path d={`M-54 ${sy + 6}Q-42 ${sy - 18} -20 ${sy - 21}L-30 ${sy + 22}L-14 ${sy + 60}L-26 ${hy + 34}Q-46 ${hy + 34} -58 ${hy + 24}ZM54 ${sy + 6}Q42 ${sy - 18} 20 ${sy - 21}L30 ${sy + 22}L14 ${sy + 60}L26 ${hy + 34}Q46 ${hy + 34} 58 ${hy + 24}Z`} fill={FE.coat} />{shade(side, FE.coat)}
        <path d={`M-20 ${sy - 21}L-30 ${sy + 22}L-14 ${sy + 60}M20 ${sy - 21}L30 ${sy + 22}L14 ${sy + 60}`} stroke={light(FE.coat, 0.3)} strokeWidth={4} fill="none" />
        {[0, 1, 2].map((i) => <circle key={i} cy={sy + 62 + i * 20} r={4.5} fill={dark(FE.vest, 0.45)} />)}
      </>
    );
  return (
    <>
      <Paper d={`M-54 ${sy + 6}Q-38 ${sy - 22} 0 ${sy - 22}Q38 ${sy - 22} 54 ${sy + 6}L74 ${hy + 40}Q0 ${hy + 58} -74 ${hy + 40}Z`} fill={PE.coat} lift={6} dir={1} />
      {shade(`M54 ${sy + 6}L74 ${hy + 40}Q46 ${hy + 48} 14 ${hy + 50}Q42 ${sy + 60} 26 ${sy - 18}Z`, "#D9782A")}
      <path d={`M0 ${sy - 8}V${hy + 50}`} stroke={dark(PE.coat, 0.3)} strokeWidth={4.5} />
      {range(3).map((i) => <g key={i}><rect x={-15} y={sy + 28 + i * 34} width={30} height={9} rx={4} fill={dark(PE.copper, 0.25)} /></g>)}
      <path d={`M-58 ${hy + 4}h32v8h-34zM26 ${hy + 4}h32l2 8h-34z`} fill={dark(PE.coat, 0.28)} />
      <path d={`M-67 ${hy + 28}Q0 ${hy + 45} 67 ${hy + 28}`} stroke="#fff" strokeWidth={5} opacity={0.6} fill="none" />
    </>
  );
};
const Scarf: React.FC<{ sy: number; wind?: number }> = ({ sy, wind = 0 }) => {
  const f = useCurrentFrame();
  const a = osc(f, 46, 7), b = osc(f, 46, 9, 0.2);
  return (
    <g>
      <path d={wind ? `M-30 ${sy - 4}Q-90 ${sy - 24 + a} -120 ${sy + 4 + b}T-196 ${sy - 14 + a}L-190 ${sy + 20 + a}Q-150 ${sy + 40 + b} -118 ${sy + 36 + b}T-24 ${sy + 22}Z` : `M-34 ${sy}L-6 ${sy + 6}L${-14 + a} ${sy + 92}L${-46 + a} ${sy + 88}Z`} fill={dark(EZ.scarf, 0.18)} />
      <Paper d={`M-46 ${sy - 26}Q0 ${sy + 2} 46 ${sy - 26}L50 ${sy + 2}Q0 ${sy + 34} -50 ${sy + 2}Z`} fill={EZ.scarf} lift={4} dir={1} /><path d={`M-40 ${sy - 8}Q0 ${sy + 18} 40 ${sy - 8}`} stroke={dark(EZ.scarf, 0.3)} strokeWidth={4} fill="none" opacity={0.6} />
    </g>
  );
};
const PARTS = {
  ezra: { leg: "#4A3B45", shoe: "#5B3A28", arm: EZ.coat, hand: EZ.skin, lw: 34 },
  young: { leg: "#7A5A44", shoe: "#5B3A28", arm: "#F3E3C2", hand: EZ.skin, lw: 34 },
  boy: { leg: "#7A5A44", shoe: "#5B3A28", arm: "#F3E3C2", hand: EZ.skin, lw: 34 },
  nell: { leg: "#4A3B45", shoe: "#3B2A33", arm: "#6E3F6B", hand: EZ.skin, lw: 28 },
  keeper: { leg: "#3D3A4A", shoe: "#2F2630", arm: KE.coat, hand: KE.skin, lw: 36 },
  rufus: { leg: "#3B3148", shoe: FE.ink, arm: FE.coat, hand: FE.ink, lw: 30 },
  penny: { leg: "#4B2E55", shoe: PE.boot, arm: PE.coat, hand: PE.skin, lw: 28 },
};

export const Star: React.FC<FigP & { who: Who; wind?: number; shadow?: boolean }> = (p) => {
  const { who, x = 0, y = 0, s = 1, flip, feel = "calm", look = 0.4, talk, pose = {}, holdL, holdR, wind, shadow = true } = p;
  const f = useCurrentFrame();
  const seed = Math.floor(rnd(who + x, 0, 60));
  const k = who === "boy" ? s * 0.64 : s;
  const place = `translate(${x} ${y}) scale(${flip ? -k : k} ${k})`;
  if (who === "otto") return <g transform={place}>{shadow ? <Shadow rx={120} o={0.14} /> : null}<g transform={`rotate(${pose.lean ?? 0})`}><Otto {...p} feel={feel} look={look} seed={seed} /></g></g>;
  const q = PARTS[who];
  const ph = (f / 30) * (pose.walk ?? 0) * Math.PI * 2 + seed;
  const w = pose.walk ? Math.sin(ph) : 0, w2 = pose.walk ? Math.cos(ph) : 0;
  const breathe = osc(f + seed, 95, 1.8);
  const hy = -112, sy = -236 + breathe;
  const leg = (sd: 1 | -1): P2[] => {
    const a = sd * w * 30, back = Math.max(0, sd * w2) * 44;
    const kn = seg(sd * 22, hy + 6, a + sd * 2, 52);
    return [[sd * 22, hy + 6], kn, seg(kn[0], kn[1], a - back, 46)];
  };
  const arm = (sd: 1 | -1): P2[] => {
    const [a, b] = (sd < 0 ? pose.l : pose.r) ?? [16, 6];
    const sw = pose.walk ? -sd * w * 24 : osc(f + seed, 70, 2);
    const e = seg(sd * 46, sy + 14, sd * a + sw, 60);
    return [[sd * 46, sy + 14], e, seg(e[0], e[1], sd * (a + b) + sw, 54)];
  };
  const drawArm = (A: P2[], held: React.ReactNode, sd: 1 | -1) => (
    <g>
      {held ? <g transform={`translate(${A[2][0]} ${A[2][1]})`}>{held}</g> : null}
      <Tube p={A} w={32} c={q.arm} />
      <g transform={`translate(${A[2][0]} ${A[2][1]}) scale(${sd} 1)`}><circle r={17} fill={dark(q.hand, 0.25)} cx={2} cy={3} opacity={0.5} /><circle r={16.5} fill={q.hand} /><path d="M-13 -5Q-22 -14 -14 -20Q-5 -20 -5 -10Z" fill={q.hand} /></g>
    </g>
  );
  const H = { feel, look, talk, seed };
  return (
    <g transform={place}>
      {shadow ? <Shadow rx={78} o={0.14} /> : null}
      <g transform={`rotate(${pose.lean ?? 0}) translate(0 ${pose.walk ? -Math.abs(w) * 7 : 0})`}>
        {who === "rufus" ? (
          <g transform={`translate(-26 ${hy + 8}) rotate(${osc(f, 75, 6) + (feel === "sad" || feel === "worry" ? -18 : 0)})`}>
            <Paper d="M8 -8Q-70 40 -122 -8Q-176 -64 -138 -152Q-100 -128 -92 -86Q-78 -44 6 -34Z" fill={FE.fur} lift={6} dir={1} /><path d="M-138 -152Q-100 -128 -93 -92Q-108 -100 -118 -92Q-132 -104 -154 -92Q-154 -124 -138 -152Z" fill={FE.cream} /><path d="M8 -8Q-70 40 -122 -8Q-140 -26 -148 -50Q-90 10 6 -18Z" fill={dark(FE.fur, 0.35)} opacity={0.3} />
          </g>
        ) : null}
        {([-1, 1] as const).map((sd) => { const A = leg(sd); return (
          <g key={sd}>
            <Tube p={A} w={q.lw} c={sd < 0 ? dark(q.leg, 0.12) : q.leg} />
            {who === "penny" ? <Tube p={[seg(A[1][0], A[1][1], 0, 8), A[2], A[2]]} w={36} c={q.shoe} /> : null}
            <g transform={`translate(${A[2][0]} ${A[2][1] - 4})`}><path d="M-22 12Q-24 -12 0 -13Q30 -11 38 8Q39 17 30 17H-15Q-22 17 -22 12Z" fill={q.shoe} /><path d="M-21 11H37" stroke={light(q.shoe, 0.4)} strokeWidth={4} opacity={0.6} /></g>
          </g>
        ); })}
        {drawArm(arm(-1), holdL, -1)}
        <rect x={-18} y={sy - 40} width={36} height={40} fill={who === "rufus" ? FE.cream : dark(q.hand, 0.2)} />
        <Body who={who} sy={sy} hy={hy} />
        {who === "penny" ? <Paper d={`M-56 ${sy - 14}Q-60 ${sy - 44} 0 ${sy - 40}Q60 ${sy - 44} 56 ${sy - 14}Q34 ${sy + 22} 0 ${sy + 20}Q-34 ${sy + 22} -56 ${sy - 14}Z`} fill={dark(PE.coat, 0.1)} lift={4} dir={1} /> : null}
        {who === "ezra" || who === "young" || who === "boy" ? <Scarf sy={sy} wind={wind} /> : null}
        {who === "ezra" ? drawArm(arm(1), holdR, 1) : null}
        <g transform={`translate(${look * 3} ${sy - 92}) rotate(${osc(f + seed, 120, 1.5)})${who === "boy" ? " translate(0 -14) scale(1.22)" : ""}`}>
          {who === "rufus" ? <RufusHead {...H} /> : who === "penny" ? <PennyHead {...H} /> : who === "nell" ? <NellHead {...H} /> : who === "keeper" ? <KeeperHead {...H} /> : <EzraHead {...H} young={who !== "ezra"} smooth={who === "boy"} />}
        </g>
        {who === "rufus" ? <g transform={`translate(0 ${sy - 2})`}><path d="M0 0L-30 -15V15ZM0 0L30 -15V15Z" fill="#C8324A" stroke={dark("#C8324A", 0.3)} strokeWidth={3} strokeLinejoin="round" /><circle r={8} fill="#a32238" /></g> : null}
        {who !== "ezra" ? drawArm(arm(1), holdR, 1) : null}
      </g>
    </g>
  );
};
