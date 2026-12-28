import { useCurrentFrame } from "remotion";
import { S, Shadow, at, dark, light, osc, range, rnd } from "./lib";

/** A jointed paper puppet. Feet at (0,0), about 410 units tall. */
export type Outfit = {
  skin?: string;
  hair?: string;
  style?: "short" | "part" | "curly" | "bun" | "long" | "bald" | "cap" | "bob" | "beanie" | "pony" | "messy" | "hat" | "cowboy";
  top?: string;
  wear?: "tee" | "shirt" | "suit" | "sweater" | "dress" | "aloha" | "coat" | "apron" | "hoodie" | "vest";
  legs?: string;
  shoes?: string;
  tie?: string;
  extra?: string;
  glasses?: boolean;
  beard?: boolean;
  stache?: boolean;
  scarf?: string;
  kid?: boolean;
  old?: boolean;
};
export type Pose = {
  l?: [number, number]; // left arm: shoulder, elbow (degrees, 0 = hanging, + = outward and up)
  r?: [number, number];
  walk?: number; // strides per second
  sit?: boolean;
  lean?: number;
};
export type Mood = "happy" | "calm" | "sad" | "worry" | "wow" | "angry" | "smug" | "sleep";

const seg = (x: number, y: number, a: number, len: number) => {
  const r = (a * Math.PI) / 180;
  return [x + Math.sin(r) * len, y + Math.cos(r) * len] as const;
};
const Limb: React.FC<{ p: (readonly [number, number])[]; w: number; c: string }> = ({ p, w, c }) => {
  const d = "M" + p.map(([x, y]) => `${x} ${y}`).join("L");
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={dark(c, 0.32)} strokeWidth={w + 3} transform="translate(2 2)" opacity={0.5} />
      <path d={d} stroke={c} strokeWidth={w} />
      <path d={d} stroke={dark(c, 0.25)} strokeWidth={w * 0.32} opacity={0.35} transform={`translate(${w * 0.26} 1)`} />
      <path d={d} stroke={light(c, 0.4)} strokeWidth={w * 0.14} opacity={0.4} transform={`translate(${-w * 0.27} -1)`} />
    </g>
  );
};

export const Person: React.FC<{
  x?: number;
  y?: number;
  s?: number;
  flip?: boolean;
  o?: Outfit;
  pose?: Pose;
  mood?: Mood;
  look?: number;
  talk?: boolean;
  t?: number; // pop in at
  holdL?: React.ReactNode;
  holdR?: React.ReactNode;
  id?: string;
}> = ({ x = 0, y = 0, s = 1, flip, o = {}, pose = {}, mood = "calm", look = 0.4, talk, t, holdL, holdR, id = "p" }) => {
  const f = useCurrentFrame();
  const skin = o.skin ?? "#E8B48C";
  const top = o.top ?? "#3E7CB1";
  const legs = o.legs ?? "#3A4666";
  const hair = o.old ? "#D9D6D0" : (o.hair ?? "#3B2418");
  const shoes = o.shoes ?? "#33241E";
  const seed = rnd(id + x, 0, 60);
  const walk = pose.walk ? Math.sin((f / 30) * pose.walk * Math.PI * 2 + seed) : 0;
  const walk2 = pose.walk ? Math.cos((f / 30) * pose.walk * Math.PI * 2 + seed) : 0;
  const breathe = osc(f + seed, 95, 1.6);
  const bob = pose.walk ? -Math.abs(walk) * 7 : breathe * 0.5;
  const la = pose.l ?? [10, 12];
  const ra = pose.r ?? [10, 12];
  const idle = osc(f + seed, 70, 2);
  const hipY = pose.sit ? -95 : -168;
  // Legs
  const leg = (side: 1 | -1) => {
    const hx = side * 19;
    if (pose.sit) {
      const k = [hx + side * 6, hipY + 12] as const;
      const kn = [k[0] + side * 12, k[1] + 24] as const;
      return [k, kn, [kn[0], -10] as const];
    }
    const a = side * walk * 26;
    const kn = seg(hx, hipY + 6, a + side * 2, 82);
    const back = pose.walk ? Math.max(0, side * walk2) * 42 : 0;
    return [[hx, hipY + 6] as const, kn, seg(kn[0], kn[1], a - back, 76)];
  };
  const shoulderY = hipY - 124 + breathe;
  const arm = (side: 1 | -1) => {
    const [a, b] = side < 0 ? la : ra;
    const sw = pose.walk ? -side * walk * 22 : idle;
    const e = seg(side * 47, shoulderY + 12, side * a + sw, 62);
    return [[side * 47, shoulderY + 12] as const, e, seg(e[0], e[1], side * (a + b) + sw, 58)];
  };
  const L1 = leg(-1), L2 = leg(1), A1 = arm(-1), A2 = arm(1);
  const sleeve = o.wear === "tee" || o.wear === "aloha" ? 0.55 : 1;
  const blink = (f + Math.floor(seed * 7)) % 104 < 5 || mood === "sleep" ? 0.1 : 1;
  const wBody = 52;
  const hy = shoulderY - 62; // head centre
  const lx = look * 9;
  const dress = o.wear === "dress";
  const torso = `M${-wBody + 6} ${shoulderY + 8}Q${-wBody + 14} ${shoulderY - 14} -14 ${shoulderY - 18}L14 ${shoulderY - 18}Q${wBody - 14} ${shoulderY - 14} ${wBody - 6} ${shoulderY + 8}L${dress ? 66 : 42} ${hipY + (dress ? 58 : 16)}Q0 ${hipY + (dress ? 70 : 26)} ${dress ? -66 : -42} ${hipY + (dress ? 58 : 16)}Z`;
  const armG = (A: (readonly [number, number])[], held?: React.ReactNode, side = 1) => {
    const c = o.wear === "vest" ? light(top, 0.55) : top;
    const cut = [A[1][0] * sleeve + A[0][0] * (1 - sleeve), A[1][1] * sleeve + A[0][1] * (1 - sleeve)] as const;
    return (
      <g>
        {held ? <g transform={`translate(${A[2][0]} ${A[2][1]})`}>{held}</g> : null}
        {sleeve < 1 ? <Limb p={A} w={21} c={skin} /> : null}
        <Limb p={sleeve < 1 ? [A[0], cut] : A} w={sleeve < 1 ? 32 : 28} c={c} />
        <circle cx={A[2][0] + side} cy={A[2][1] + 3} r={14} fill={skin} />
        <path d={`M${A[2][0] - 6} ${A[2][1] + 8}q6 6 13 0`} stroke={dark(skin, 0.25)} strokeWidth={2.5} fill="none" opacity={0.5} />
      </g>
    );
  };
  const face = (
    <g transform={`translate(${lx * 0.4} ${hy})`}>
      {/* neck and ears */}
      <rect x={-13} y={34} width={26} height={30} rx={10} fill={dark(skin, 0.14)} />
      {o.style === "long" ? <path d="M-52 -14Q-66 56 -50 96Q-30 100 -30 40ZM52 -14Q66 56 50 96Q30 100 30 40Z" fill={dark(hair, 0.15)} /> : null}
      <circle cx={-49 + lx * 0.6} cy={4} r={12} fill={dark(skin, 0.08)} />
      <circle cx={49 + lx * 0.6} cy={4} r={12} fill={dark(skin, 0.08)} />
      <path d="M-48 -8Q-48 -54 0 -54Q48 -54 48 -8Q48 24 28 40Q12 52 0 52Q-12 52 -28 40Q-48 24 -48 -8Z" fill={skin} />
      <path d="M48 -8Q48 24 28 40Q12 52 0 52Q20 36 24 4Q26 -30 14 -53Q48 -46 48 -8Z" fill={dark(skin, 0.2)} opacity={0.25} />
      <g transform={`translate(${lx} 0)`}>
        <circle cx={-27} cy={18} r={9} fill="#E8604C" opacity={0.22} />
        <circle cx={27} cy={18} r={9} fill="#E8604C" opacity={0.22} />
        {o.old ? <path d="M-33 14q-4 5 0 9M33 14q4 5 0 9M-12 -28q12 -5 24 0" stroke={dark(skin, 0.3)} strokeWidth={2.5} fill="none" opacity={0.5} /> : null}
        {[-18, 18].map((ex) => (
          <g key={ex} transform={`translate(${ex} 0) scale(1 ${blink})`}>
            <ellipse rx={mood === "wow" ? 9 : 6.6} ry={mood === "wow" ? 10.5 : 8} fill="#231a2b" />
            <circle cx={2.4} cy={-3} r={2.4} fill="#fff" />
          </g>
        ))}
        {[-1, 1].map((side) => {
          const [a, b] = { happy: [-19, -21], calm: [-18, -18], sad: [-24, -14], worry: [-26, -16], wow: [-28, -28], angry: [-11, -21], smug: side < 0 ? [-20, -18] : [-25, -23], sleep: [-15, -15] }[mood];
          return <path key={side} d={`M${side * 9} ${a}Q${side * 18} ${Math.min(a, b) - 4} ${side * 28} ${b}`} stroke={o.old ? "#b9b4ab" : dark(hair, 0.2)} strokeWidth={5} strokeLinecap="round" fill="none" />;
        })}
        <path d="M1 6q7 9 -2 11" stroke={dark(skin, 0.35)} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        {o.beard ? <path d="M-46 4Q-44 30 -24 48Q0 66 24 48Q44 30 46 4Q34 22 14 20Q0 16 -14 20Q-34 22 -46 4Z" fill={hair} /> : null}
        {o.stache ? <path d="M0 20Q-14 14 -24 27Q-10 30 0 25Q10 30 24 27Q14 14 0 20Z" fill={hair} /> : null}
        {talk && Math.sin(f * 0.9 + seed) + Math.sin(f * 0.43) > -0.3 ? (
          <ellipse cx={0} cy={31} rx={9} ry={4 + 4 * Math.abs(Math.sin(f * 0.55 + seed))} fill="#6b1f2a" />
        ) : mood === "wow" ? (
          <ellipse cx={0} cy={32} rx={8} ry={10} fill="#6b1f2a" />
        ) : mood === "happy" ? (
          <path d="M-14 27Q0 45 14 27Z" fill="#7a2430" stroke="#7a2430" strokeWidth={3} strokeLinejoin="round" />
        ) : (
          <path d={{ calm: "M-10 31Q0 36 10 31", sad: "M-11 36Q0 27 11 36", worry: "M-11 34q6 -6 11 0q6 5 11 -1", angry: "M-10 35Q0 29 10 34", smug: "M-9 32Q4 38 14 27", sleep: "M-6 33h12" }[mood]} stroke="#6b1f2a" strokeWidth={4} fill="none" strokeLinecap="round" />
        )}
        {o.glasses ? (
          <g fill="#ffffff" fillOpacity={0.18} stroke="#2b2230" strokeWidth={4}>
            <rect x={-33} y={-13} width={28} height={25} rx={9} />
            <rect x={5} y={-13} width={28} height={25} rx={9} />
            <path d="M-5 -3h10" />
          </g>
        ) : null}
      </g>
      <Hair style={o.style ?? "short"} c={hair} accent={o.extra ?? top} lx={lx} />
    </g>
  );
  const e = t === undefined ? 1 : S(f, t, 12);
  if (e <= 0.001) return null;
  const k = (o.kid ? 0.68 : 1) * s * e;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -k : k} ${k}) rotate(${pose.lean ?? 0})`}>
      <Shadow rx={62} o={0.13} />
      <g transform={`translate(0 ${bob}) ${o.kid ? "" : ""}`}>
        <Limb p={L1} w={dress ? 18 : 33} c={dress ? skin : dark(legs, 0.1)} />
        <Limb p={L2} w={dress ? 18 : 33} c={dress ? skin : legs} />
        {[L1, L2].map((q, i) => (
          <path key={i} d="M-17 8Q-17 -9 0 -9Q24 -7 28 8Q28 12 22 12H-13Q-17 12 -17 8Z" fill={shoes} transform={`translate(${q[2][0]} ${q[2][1] - 4})`} />
        ))}
        {armG(A1, holdL, -1)}
        <path d={torso} fill={top} stroke={light(top, 0.4)} strokeWidth={2} strokeOpacity={0.4} />
        <path d={`M${wBody - 6} ${shoulderY + 8}L${dress ? 66 : 42} ${hipY + (dress ? 58 : 16)}Q20 ${hipY + (dress ? 66 : 22)} 8 ${hipY + (dress ? 67 : 23)}Q30 ${shoulderY + 60} 22 ${shoulderY - 16}Z`} fill={dark(top, 0.3)} opacity={0.3} />
        <Clothes o={o} sy={shoulderY} hy={hipY} top={top} />
        {armG(A2, holdR, 1)}
        <g transform={o.kid ? `translate(0 ${(shoulderY - 20) * -0.24}) scale(1.24)` : undefined}>{face}</g>
        {o.scarf ? (
          <g fill={o.scarf}>
            <path d={`M-32 ${shoulderY - 20}Q0 ${shoulderY + 6} 32 ${shoulderY - 20}L34 ${shoulderY - 2}Q0 ${shoulderY + 22} -34 ${shoulderY - 2}Z`} />
            <path d={`M12 ${shoulderY}L34 ${shoulderY + 4}L${40 + osc(f, 40, 6)} ${shoulderY + 74}L${16 + osc(f, 40, 6)} ${shoulderY + 76}Z`} fill={dark(o.scarf, 0.15)} />
          </g>
        ) : null}
      </g>
    </g>
  );
};

const Clothes: React.FC<{ o: Outfit; sy: number; hy: number; top: string }> = ({ o, sy, hy, top }) => {
  const c = o.extra ?? "#fff7e6";
  switch (o.wear) {
    case "shirt":
    case "suit":
    case "vest":
      return (
        <>
          <path d={`M-16 ${sy - 18}L0 ${sy + (o.wear === "shirt" ? 8 : 66)}L16 ${sy - 18}Z`} fill={o.wear === "shirt" ? light(top, 0.5) : "#fffaf0"} />
          {o.tie ? <path d={`M-6 ${sy - 10}L6 ${sy - 10}L3 ${sy}L9 ${sy + 58}L0 ${sy + 70}L-9 ${sy + 58}L-3 ${sy}Z`} fill={o.tie} /> : null}
          {o.wear !== "shirt" ? <path d={`M-16 ${sy - 18}L-32 ${sy + 16}L-18 ${sy + 24}L-2 ${sy + 70}M16 ${sy - 18}L32 ${sy + 16}L18 ${sy + 24}L2 ${sy + 70}`} fill="none" stroke={dark(top, 0.4)} strokeWidth={4} /> : <path d={`M0 ${sy + 14}V${hy + 16}`} stroke={dark(top, 0.3)} strokeWidth={2.5} strokeDasharray="3 17" strokeLinecap="round" />}
          <rect x={16} y={sy + 34} width={18} height={4} fill={dark(top, 0.35)} />
        </>
      );
    case "sweater":
      return <g fill="none" stroke={c} strokeWidth={7} opacity={0.75}><path d={`M-43 ${sy + 46}l10 -9 11 9 11 -9 11 9 11 -9 11 9 11 -9 10 9`} /><path d={`M-41 ${sy + 66}H41`} strokeWidth={4} /></g>;
    case "aloha":
      return <g fill={c} opacity={0.9}>{[[-26, 22], [14, 10], [-6, 56], [27, 48], [-30, 88], [8, 98], [30, 92]].map(([a, b], i) => <g key={i} transform={at(a, sy + b, 1, i * 25)}>{range(5).map((n) => <ellipse key={n} cy={-6} rx={3.4} ry={6} transform={`rotate(${n * 72})`} />)}<circle r={2.6} fill="#F2B632" /></g>)}<path d={`M-14 ${sy - 18}L0 ${sy + 6}L14 ${sy - 18}`} fill={dark(top, 0.25)} /></g>;
    case "apron":
      return <><path d={`M-26 ${sy + 20}H26L38 ${hy + 34}Q0 ${hy + 46} -38 ${hy + 34}Z`} fill={c} /><path d={`M-26 ${sy + 20}L-18 ${sy - 16}M26 ${sy + 20}L18 ${sy - 16}`} stroke={c} strokeWidth={6} /><rect x={-16} y={sy + 72} width={32} height={22} rx={4} fill={dark(c, 0.14)} /></>;
    case "hoodie":
      return <><path d={`M-30 ${sy - 16}Q0 ${sy + 24} 30 ${sy - 16}`} fill="none" stroke={dark(top, 0.3)} strokeWidth={9} /><path d={`M-22 ${sy + 78}H22L30 ${sy + 112}H-30Z`} fill={dark(top, 0.18)} /></>;
    case "coat":
      return <><path d={`M0 ${sy - 10}V${hy + 22}`} stroke={dark(top, 0.4)} strokeWidth={4} />{range(4).map((i) => <circle key={i} cx={-9} cy={sy + 18 + i * 28} r={4.5} fill={c} />)}</>;
    default:
      return <path d={`M-15 ${sy - 18}Q0 ${sy - 2} 15 ${sy - 18}`} fill="none" stroke={dark(top, 0.3)} strokeWidth={5} />;
  }
};

const Hair: React.FC<{ style: string; c: string; accent: string; lx: number }> = ({ style, c, accent, lx }) => {
  const hi = <path d="M-34 -40Q-14 -58 12 -54" stroke={light(c, 0.35)} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.45} />;
  switch (style) {
    case "bald":
      return <path d="M-51 -2Q-56 -26 -44 -34Q-42 -14 -44 8ZM51 -2Q56 -26 44 -34Q42 -14 44 8Z" fill={c} />;
    case "curly":
      return <g fill={c}>{range(13).map((i) => { const a = Math.PI * (1.02 + (i / 12) * 0.96); return <circle key={i} cx={Math.cos(a) * 46} cy={-8 + Math.sin(a) * 46} r={17} />; })}<path d="M-44 -20Q0 -70 44 -20Q20 -36 0 -34Q-20 -36 -44 -20Z" />{hi}</g>;
    case "bun":
      return <g fill={c}><circle cy={-68} r={21} /><path d="M-52 4Q-58 -60 0 -62Q58 -60 52 4Q44 -26 14 -36Q-28 -34 -52 4Z" />{hi}</g>;
    case "bob":
      return <g fill={c}><path d="M-56 34Q-64 -62 0 -63Q64 -62 56 34Q46 40 40 28Q48 -20 20 -34Q-22 -32 -40 -8Q-40 16 -40 30Q-48 40 -56 34Z" />{hi}</g>;
    case "long":
    case "pony":
      return <g fill={c}><path d="M-54 14Q-62 -60 0 -63Q62 -60 54 14Q46 -22 12 -38Q-26 -30 -54 14Z" />{style === "pony" ? <path d="M40 -46Q86 -40 74 34Q66 52 60 30Q66 -8 38 -28Z" /> : null}{hi}</g>;
    case "part":
      return <g fill={c}><path d="M-52 -2Q-58 -58 -6 -63Q54 -64 52 -2Q46 -24 34 -32Q6 -28 -26 -42Q-42 -26 -52 -2Z" />{hi}</g>;
    case "messy":
      return <g fill={c}><path d="M-52 -2L-60 -26L-48 -28L-52 -52L-32 -48L-28 -70L-8 -56L8 -74L18 -55L40 -64L40 -44L58 -38L48 -24L52 -2Q42 -26 24 -32L12 -24L2 -36L-14 -24L-24 -36Q-44 -26 -52 -2Z" />{hi}</g>;
    case "cap":
      return <g><path d="M-51 4Q-54 -20 -46 -28H46Q54 -20 51 4L44 -18H-44Z" fill={c} /><path d="M-52 -20Q-54 -66 0 -66Q54 -66 52 -20Q0 -34 -52 -20Z" fill={accent} /><path d={`M${-30 + lx * 3} -26Q${10 + lx * 4} -44 ${62 + lx * 2} -20Q${30 + lx * 2} -8 ${-30 + lx * 3} -26Z`} fill={dark(accent, 0.2)} /></g>;
    case "beanie":
      return <g><path d="M-51 6Q-54 -20 -46 -28H46Q54 -20 51 6L44 -14H-44Z" fill={c} /><path d="M-50 -20Q-52 -72 0 -74Q52 -72 50 -20Z" fill={accent} /><rect x={-54} y={-32} width={108} height={22} rx={10} fill={light(accent, 0.35)} /><circle cy={-80} r={14} fill={light(accent, 0.6)} /></g>;
    case "hat":
    case "cowboy":
      return <g><path d="M-51 4Q-54 -14 -46 -22H46Q54 -14 51 4L44 -12H-44Z" fill={c} /><path d={style === "cowboy" ? "M-92 -34Q-60 -16 0 -18Q60 -16 92 -34Q70 -4 0 -6Q-70 -4 -92 -34Z" : "M-70 -20Q0 -36 70 -20Q0 0 -70 -20Z"} fill={dark(accent, 0.12)} /><path d={style === "cowboy" ? "M-44 -18Q-46 -84 -22 -84Q0 -68 22 -84Q46 -84 44 -18Q0 -8 -44 -18Z" : "M-42 -22Q-42 -76 -18 -76Q0 -68 18 -76Q42 -76 42 -22Q0 -14 -42 -22Z"} fill={accent} /><path d="M-43 -36Q0 -24 43 -36V-22Q0 -12 -43 -22Z" fill={dark(accent, 0.5)} /></g>;
    default:
      return <g fill={c}><path d="M-52 2Q-58 -30 -46 -46Q-24 -68 8 -64Q50 -60 52 2Q46 -22 38 -30Q14 -22 -10 -34Q-34 -34 -52 2Z" />{hi}</g>;
  }
};
