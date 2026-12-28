import { useCurrentFrame } from "remotion";
import type { SceneP } from "../Film";
import { Star } from "../cast";
import { Big, Check, Count, Draw, L, Paper, Pop, R, S, Shadow, Stage, T, Tag, at, kf, mix, osc, range, rnd, rr, useLook } from "../lib";
import { Mood, Outfit, Person, Pose } from "../people";
import { Bag, City, Clock, Clouds, Coin, Drift, Paperwork, Room, Shop, Sky, Stars, Sun, Tree, Window } from "../props";

/** The shopping street of One Up On Wall Street, where every shop is one of Lynch's six kinds of company. */
const FEEL = { happy: "happy", calm: "calm", worry: "worry", wow: "wow", sad: "sad", smug: "smug", angry: "grit", sleep: "calm" } as const;
const Ezra: React.FC<{ x: number; y: number; s: number; mood: Mood; look?: number; pose?: Pose; talk?: boolean; holdL?: React.ReactNode; holdR?: React.ReactNode }> = ({ mood, s, ...p }) => <Star who="young" {...p} s={s * 0.94} feel={FEEL[mood]} />;
type C3 = [string, string, string];
const EVE: C3 = ["#33306E", "#B0588A", "#FFB37A"];
const DAY: C3 = ["#3A8FD8", "#9ADCF0", "#FFF0B8"];
const NIGHT: C3 = ["#0E1436", "#23356B", "#4E6E9C"];
const lynch: Outfit = { skin: "#EBC0A0", hair: "#EDEBE6", style: "part", top: "#35506E", wear: "suit", tie: "#FF4F81", legs: "#2A2F4A", glasses: true };
export const suit = (i: number): Outfit => ({ skin: ["#E8B48C", "#8A5A3C", "#F0C4A0", "#C98B62"][i % 4], hair: ["#3B2418", "#1E1412", "#8c8794", "#5a3524"][i % 4], style: (["part", "short", "bald", "bun"] as const)[i % 4], top: ["#3D3A5C", "#4A4468", "#2F3352", "#574A6E"][i % 4], wear: "suit", tie: "#8FD0E8", legs: "#262238" });
export const shopper = (i: number): Outfit => ({ skin: ["#E8B48C", "#8A5A3C", "#F0C4A0", "#B97B52", "#D9A27A"][i % 5], hair: ["#7a3e22", "#1E1412", "#C9763A", "#2B1C18", "#5a3524"][i % 5], style: (["bob", "curly", "cap", "long", "messy"] as const)[i % 5], top: ["#12B5B0", "#FF4F81", "#7F5AD0", "#F28C3B", "#5BC46B"][i % 5], wear: (["tee", "sweater", "hoodie", "shirt", "vest"] as const)[i % 5], legs: ["#3B4F9A", "#5A3A6E", "#2F6F73", "#4A3A4A", "#8A5A3C"][i % 5], extra: "#FFC83D" });
const Sack: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-16 0Q0 -26 16 0" stroke="#2A1548" strokeWidth={5} fill="none" /><Paper d="M-28 0H28L32 62H-32Z" fill="#FF4F81" lift={4} /><path d="M0 18L5 30L18 30L8 38L12 50L0 43L-12 50L-8 38L-18 30L-5 30Z" fill="#FFF6E3" /></g>;
/** Comic halftone glow. */
const Dots: React.FC<{ c?: string; o?: number; cx?: number; cy?: number }> = ({ c = "#FFF6E3", o = 0.16, cx = 960, cy = 420 }) => <g fill={c} opacity={o}>{range(24 * 14).map((i) => { const x = (i % 24) * 84 + (Math.floor(i / 24) % 2) * 42, y = Math.floor(i / 24) * 62; const d = Math.hypot(x - cx, (y - cy) * 1.4); const r = Math.max(0, 25 - d / 42); return r > 1 ? <circle key={i} cx={x} cy={y} r={r} /> : null; })}</g>;
export const Street: React.FC<{ sky?: C3; ground?: number; night?: boolean; sun?: [number, number]; lamps?: boolean; children?: React.ReactNode }> = ({ sky = EVE, ground = 850, night, sun = [1400, 330], lamps = true, children }) => {
  const f = useCurrentFrame();
  return <>
    <L d={0}><Sky c={sky} />{night ? <Stars /> : null}<Dots c={sky[2]} o={0.2} cx={sun[0]} cy={sun[1]} /></L>
    <L d={0.08}><Sun x={sun[0]} y={sun[1]} r={night ? 80 : 130} c={night ? "#FFF1C9" : "#FFE07A"} moon={night} /></L>
    <L d={0.14}><Clouds c={mix("#FFF6E3", sky[1], night ? 0.6 : 0.25)} y={160} n={4} /></L>
    <L d={0.24}><City y={ground - 60} c={mix(sky[0], sky[1], 0.45)} seed="oa" h={470} lit={night ? 0.55 : 0.25} /></L>
    <L d={0.45}><City y={ground - 30} c={mix(sky[0], sky[1], 0.15)} seed="ob" h={270} lit={night ? 0.5 : 0.3} w={150} /></L>
    {children ? <L d={0.92}>{children}</L> : null}
    <L><Paper d={`M-400 ${ground}H2320V1400H-400Z`} fill={mix("#E9B8A0", sky[1], 0.35)} lift={12} />{range(20).map((i) => <path key={i} d={`M${-360 + i * 140} ${ground}l${(i - 8) * 26} 400`} stroke="#2A1548" strokeWidth={3} opacity={0.14} />)}<path d={`M-400 ${ground + 70}H2320`} stroke="#2A1548" strokeWidth={3} opacity={0.14} />
      {lamps ? [90, 1830].map((x) => <g key={x} transform={`translate(${x} ${ground + 20})`}><circle cy={-430} r={120 + osc(f, 90, 6)} fill="#FFE9A8" opacity={night ? 0.2 : 0.1} /><rect x={-7} y={-400} width={14} height={400} fill="#2A1548" /><rect x={-24} y={-14} width={48} height={16} rx={5} fill="#2A1548" /><Paper d="M-34 -400L-24 -470H24L34 -400Z" fill="#FFE9A8" lift={4} /><path d="M-40 -470H40L0 -505Z" fill="#2A1548" /></g>) : null}</L>
  </>;
};
const Confetti: React.FC<{ t: number }> = ({ t }) => { const f = useCurrentFrame(); return f < t ? null : <g>{range(70).map((i) => { const q = (f - t) / 30; const a = rnd("ca" + i, -2.7, -0.4), v = rnd("cv" + i, 500, 1300); return <rect key={i} x={-7} y={-11} width={14} height={22} rx={3} fill={["#FF4F81", "#FFC83D", "#12B5B0", "#7F5AD0", "#FFF6E3"][i % 5]} transform={at(960 + Math.cos(a) * v * q, 780 + Math.sin(a) * v * q + 620 * q * q, 1, f * 9 + i * 40)} />; })}</g>; };
const KINDS: [string, string, string, string][] = [["OLD & CO", "Slow grower", "#8C7A6B", "#C9B79C"], ["BIG MART", "Stalwart", "#3B6FB0", "#FFC83D"], ["ZOOM!", "Fast grower", "#E8486F", "#12B5B0"], ["AUTO", "Cyclical", "#E08A2F", "#7F5AD0"], ["CLOSED", "Turnaround", "#5A5568", "#8C98B8"], ["ATTIC", "Asset play", "#4E8B57", "#F2B632"]];
const Goods: React.FC<{ i: number }> = ({ i }) => i === 0 ? <g><Clock x={-40} y={-80} s={0.6} v={0.5} /><rect x={30} y={-70} width={60} height={70} fill="#8C7A6B" /></g> : i === 1 ? <g>{range(9).map((k) => <rect key={k} x={-100 + (k % 5) * 40} y={-40 - Math.floor(k / 5) * 46} width={32} height={40} rx={4} fill={["#FF4F81", "#12B5B0", "#FFC83D"][k % 3]} />)}</g> : i === 2 ? <g><path d="M-10 -20L30 -130L20 -76H56L4 -6L18 -56H-20Z" fill="#FF4F81" /></g> : i === 3 ? <Car2 /> : i === 4 ? <g><path d="M-110 -40L110 -90M-110 -90L110 -30M-110 -130L110 -130" stroke="#8a6a4a" strokeWidth={22} /></g> : <g><Bag x={0} y={-4} s={0.8} /></g>;
const Car2: React.FC = () => <g transform="translate(0 -4) scale(.5)"><path d="M-190 -36Q-196 -86 -150 -92L-104 -98Q-70 -156 -20 -158H40Q86 -156 116 -98L166 -88Q196 -80 192 -36Z" fill="#FF4F81" /><circle cx={-110} cy={-32} r={34} fill="#2a2432" /><circle cx={110} cy={-32} r={34} fill="#2a2432" /></g>;
export const Kind: React.FC<{ i: number; x: number; y: number; s?: number; lit?: number; neon?: boolean }> = ({ i, x, y, s = 1, lit = 1, neon }) => <Shop x={x} y={y} s={s} name={KINDS[i][0]} wall={KINDS[i][2]} awn={KINDS[i][3]} lit={i === 4 ? 0 : lit} neon={neon ? KINDS[i][3] : undefined}><Goods i={i} /></Shop>;

export const WhoScene: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = R(f, c[2] - 20, 70);
  return <Stage z={kf(f, [0, dur], [1, 1.1])} y={kf(f, [0, c[2], dur], [20, 10, -20])}>
    <Street sky={DAY} sun={[360, 230]} lamps={false} />
    <L><g transform="translate(1180 860)"><Paper d={`M-170 0V${-120 - g * 440}H170V0Z`} fill="#FF4F81" lift={16} />{range(Math.floor((100 + g * 440) / 62)).map((r) => range(5).map((k) => <rect key={`${r}${k}`} x={-140 + k * 60} y={-60 - r * 62} width={38} height={40} rx={4} fill={(r + k) % 3 ? "#FFE9A8" : "#FFC83D"} />))}<Paper d={rr(-190, -150 - g * 440, 380, 44, 8)} fill="#2A1548" /><T y={-128 - g * 440} size={26} fill="#FFE9A8">MAGELLAN FUND</T></g>
      <Person x={560} y={930} s={1.35} o={lynch} mood="happy" look={0.9} talk={f < c[1]} pose={{ r: [f > c[1] ? 95 : 40, 20], l: [14, 16] }} />
      <Tag t={c[0]} x={600} y={250} size={54} font="head" fill="#FFC83D">{f > c[2] - 40 ? "1990" : "1977"}</Tag>
      {f > c[1] && f < c[2] - 6 ? <Tag t={c[1]} x={1580} y={660} size={56} sub="under management">$18 million</Tag> : null}{f > c[2] - 6 ? <Tag t={c[2] - 6} x={1540} y={400} size={62} font="head" fill="#12B5B0" ink="#fff" sub="when he left">$14 billion</Tag> : null}
      {f > c[3] ? <><Count t={c[3]} to={29} post="% a year" x={960} y={125} size={120} fill="#FFE07A" /><Confetti t={c[3]} /></> : null}
    </L>
  </Stage>;
};
export const EdgeScene: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const you = f > c[3] - 16;
  return <Stage z={kf(f, [0, c[3] - 16, c[3] + 10, dur], [1, 1.08, 1.02, 1.1])}>
    {!you ? <><Room wall="#4A4468" floor="#2F2848" y={840}><Window x={960} y={290} w={620} h={300} sky="#B0307A"><City y={300} c="#3A1F6B" seed="ew" h={220} w={80} /></Window></Room>
      <L>{range(5).map((i) => <Person key={i} x={400 + i * 280} y={860} s={1.15} o={suit(i)} mood={i === 2 && f < c[1] ? "worry" : f > c[2] ? "sleep" : "calm"} look={i < 2 ? 0.8 : -0.8} pose={{ l: [30, 100], r: [30, 100] }} id={"s" + i} />)}<Paper d="M180 760Q960 690 1740 760L1820 900Q960 820 100 900Z" fill="#8A5236" lift={18} /><Paper d="M100 900Q960 820 1820 900V960Q960 880 100 960Z" fill="#6B3F2C" />{range(5).map((i) => <Paperwork key={i} x={420 + i * 270} y={800} s={0.28} r={rnd("pp" + i, -20, 20)} title="Memo" rows={["Wait", "Agree"]} />)}
        <Tag t={c[1]} x={420} y={300} size={44} r={-4}>What will the boss say?</Tag><Tag t={c[2]} x={1480} y={280} size={48} r={3} fill="#FFC83D">Meet again in March?</Tag></L></>
      : <><Street sky={DAY} sun={[960, 230]}><Kind i={1} x={420} y={850} s={0.95} /><Shop x={1500} y={850} name="CLINIC" wall="#F6EFE4" awn="#12B5B0"><path d="M-16 -120H16V-88H48V-56H16V-24H-16V-56H-48V-88H-16Z" fill="#FF4F81" /></Shop></Street>
        <L><Person x={620} y={940} s={1.25} o={{ skin: "#8A5A3C", hair: "#1E1412", style: "bun", top: "#12B5B0", wear: "tee", legs: "#12B5B0" }} mood="happy" look={0.8} pose={{ r: [60, 50], l: [14, 16] }} holdR={<path d="M-16 16H0V0H16V16H32V32H16V48H0V32H-16Z" fill="#FF4F81" />} /><Ezra x={960} y={945} s={1.25}  mood={f > c[4] ? "wow" : "happy"} look={0} pose={f > c[4] ? { l: [150, 10], r: [150, 10] } : { l: [15, 100], r: [15, 100] }} /><Person x={1300} y={940} s={1.25} o={{ skin: "#E8B48C", hair: "#C9763A", style: "cap", extra: "#3B4F9A", top: "#3B6FB0", wear: "vest", legs: "#2F3352", beard: true }} mood="happy" look={-0.8} pose={{ l: [60, 50], r: [14, 16] }} holdL={<path d="M-8 40V-20Q-24 -30 -18 -52L-4 -38H4L18 -52Q24 -30 8 -20V40Z" fill="#8C98B8" />} />
          <Tag t={c[3]} x={620} y={420} size={42} r={-3} string={200}>A nurse knows</Tag><Tag t={c[3] + 50} x={1300} y={420} size={42} r={3} string={200}>A mechanic knows</Tag><Big t={c[4]} size={96}>Free to notice, free to wait</Big></L></>}
  </Stage>;
};
export const TightsScene: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return <Stage z={kf(f, [0, c[2], dur], [1, 1.1, 1.16])} x={kf(f, [0, c[2], dur], [-80, 60, 100])}>
    <Room wall="#8EE0D2" floor="#F2E3D0" y={840} stripe={false}>{range(3).map((r) => <g key={r}><rect x={40} y={290 + r * 180} width={1000} height={22} fill="#2A8C8A" />{range(17).map((i) => { const h = rnd(`g${r}${i}`, 60, 125); return <rect key={i} x={54 + i * 58} y={290 + r * 180 - h} width={48} height={h} rx={i % 3 ? 5 : 18} fill={["#FF4F81", "#FFC83D", "#7F5AD0", "#FFF6E3", "#F28C3B"][(i + r * 2) % 5]} />; })}</g>)}</Room>
    <L><Person x={820} y={920} s={1.2} o={{ skin: "#F0C4A0", hair: "#8a4a2a", style: "bob", top: "#FF4F81", wear: "dress" }} mood={f > c[2] ? "wow" : "happy"} look={1} pose={{ r: [70, 30], l: [14, 20] }} /><g transform="translate(560 925)"><path d="M-130 -170H120L90 -60H-100Z" fill="none" stroke="#8C98B8" strokeWidth={9} />{range(5).map((i) => <path key={i} d={`M${-88 + i * 42} -168l6 106`} stroke="#8C98B8" strokeWidth={5} />)}<path d="M120 -170L160 -210M-90 -56L80 -20" stroke="#8C98B8" strokeWidth={9} /><circle cx={-70} cy={-6} r={17} fill="#2A1548" /><circle cx={70} cy={-6} r={17} fill="#2A1548" />{["#FFC83D", "#5BC46B", "#F28C3B"].map((q, i) => <circle key={q} cx={-60 + i * 56} cy={-176} r={34} fill={q} />)}</g>
      <Paper d={rr(1180, 700, 620, 240, 14)} fill="#7F5AD0" lift={16} /><Paper d={rr(1160, 680, 660, 36, 10)} fill="#2A1548" /><T x={1400} y={820} size={48} font="head" fill="#FFF6E3">CHECKOUT</T>
      {/* egg stand */}
      <g transform="translate(1270 680)"><rect x={-9} y={-330} width={18} height={330} fill="#8C98B8" />{range(3).map((r) => <g key={r}><Paper d={`M-120 ${-40 - r * 110}H120L100 ${-20 - r * 110}H-100Z`} fill="#FF4F81" lift={5} />{range(4).map((i) => <g key={i} transform={at(-84 + i * 56, -72 - r * 110, S(f, c[2] - 20 + (r * 4 + i) * 2))}><path d="M0 -38Q24 -10 22 10Q18 32 0 32Q-18 32 -22 10Q-24 -10 0 -38Z" fill={["#FFF6E3", "#FFC83D", "#8EE0D2", "#FFB0C8"][(i + r) % 4]} /><path d="M-22 4H22" stroke="#2A1548" strokeWidth={3} opacity={0.4} /></g>)}</g>)}</g>
      <Person x={1610} y={930} s={1.2} t={c[3] - 14} o={lynch} mood="happy" flip look={0.8} pose={{ r: [50, 60], l: [30, 90] }} holdL={<g transform="translate(-4 -20)"><Paper d={rr(-40, -56, 80, 104, 6)} fill="#FFFBF0" lift={5} />{range(5).map((i) => <rect key={i} x={-28} y={-40 + i * 17} width={i % 2 ? 40 : 54} height={6} fill="#8C98B8" />)}</g>} />
      <Tag t={c[0]} x={820} y={330} size={44} r={-3}>Carolyn Lynch</Tag><Big t={c[3]} size={84}>The start of the research</Big>
    </L>
  </Stage>;
};
export const TenbaggerScene: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const v = [1, 1, 1, 1, 1, 1, 0.5, 0.5, 2, 10];
  return <Stage z={kf(f, [0, c[3], dur], [1.04, 1, 1.05])} y={kf(f, [0, c[3], dur], [20, 0, -10])}>
    <Street sky={NIGHT} night sun={[330, 210]} lamps={false} ground={870} />
    <L>{v.map((q, i) => { const t = i < 6 ? c[1] : i < 8 ? c[2] : c[3] - (i === 8 ? 26 : 0); const h = 60 + (q > 1 ? (q - 1) * 52 : q < 1 ? -26 : 0) * R(f, t, i === 9 ? 46 : 20); const x = 250 + i * 158; return <g key={i} transform={`translate(${x} 880) scale(${S(f, c[0] + i * 3)})`}><Shadow rx={66} /><Paper d={rr(-56, -h, 112, h, 10)} fill={i === 9 ? "#FF4F81" : i === 8 ? "#12B5B0" : i > 5 ? "#6A5A8A" : "#A79AC8"} lift={10} /><g transform={`translate(0 ${-h})`}><path d="M-24 0Q0 -40 24 0" stroke="#FFF6E3" strokeWidth={7} fill="none" /></g><T y={-h / 2} size={i === 9 ? 46 : 30} fill="#fff" font={i === 9 ? "head" : "body"}>{f > t ? (q === 0.5 ? "half" : `${q}x`) : "$1k"}</T></g>; })}
      <Big t={c[0]} size={110} out={c[3] - 4}>The tenbagger</Big>{f > c[3] + 40 ? <Big t={c[3] + 40} size={96} x={820}>$10,000 becomes $19,000</Big> : null}
      {f > c[3] ? range(12).map((i) => <Pop key={i} t={c[3] + i * 3} x={1672 + rnd("tb" + i, -130, 130)} y={330 + rnd("tc" + i, -120, 90) + osc(f, 60, 10, i / 9)}><Coin s={0.7} spin={f / 9 + i} /></Pop>) : null}
      <Ezra x={125} y={950} s={0.8}  mood={f > c[3] ? "wow" : f > c[2] ? "worry" : "calm"} look={1} />
    </L>
  </Stage>;
};
export const StreetScene: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const pos = range(6).map((i) => i * 430);
  return <Stage x={kf(f, [0, c[0], ...c.slice(1), c[5] + 40, dur], [-430, -430, -60, 370, 800, 1230, 1500, 640, 640])} z={kf(f, [0, c[5] + 20, dur], [1.12, 1.12, 0.92])}>
    <L d={0}><Sky c={EVE} /><Dots c="#FFB05A" o={0.2} /></L><L d={0.05}><Sun x={960} y={330} r={170} c="#FFE07A" /></L><L d={0.1}><City y={760} c="#7A2A78" seed="oa" h={420} lit={0.3} /></L><L d={0.2}><City y={810} c="#521F68" seed="ob" h={250} w={150} lit={0.35} /></L>
    <L><Paper d="M-1200 850H4200V1500H-1200Z" fill="#D98AA0" /><path d="M-1200 930H4200" stroke="#2A1548" strokeWidth={3} opacity={0.2} />
      {pos.map((x, i) => <g key={i}><Kind i={i} x={530 + x} y={856} s={1.08} /><Tag t={c[i]} x={530 + x} y={300} size={46} fill={KINDS[i][3]} r={i % 2 ? 2 : -2} string={150}>{KINDS[i][1]}</Tag></g>)}
      <Ezra x={kf(f, [0, ...c, dur], [180, 380, 760, 1190, 1620, 2050, 2470, 2500])} y={955} s={1.05}  mood="happy" look={1} pose={{ walk: 1.3, l: [14, 10] }} holdR={<Sack s={0.9} />} />
    </L>
  </Stage>;
};
export const FastScene: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const spots: [number, number, number][] = [[960, 640, 0], [560, 560, 1], [1360, 560, 1], [420, 780, 2], [1500, 780, 2], [760, 460, 2], [1160, 460, 2], ...range(12).map((i) => [300 + (i % 6) * 265 + rnd("sp" + i, -20, 20), 420 + Math.floor(i / 6) * 440 + rnd("sq" + i, -14, 14), 3] as [number, number, number])];
  return <Stage z={kf(f, [0, c[1], c[3], dur], [1.9, 1.35, 1, 1])} y={kf(f, [0, c[1], c[3]], [110, 40, 0])}>
    <L d={0.3}><rect x={-300} y={-300} width={2600} height={1800} fill="#12908C" /></L>
    <L><Paper d="M120 330Q300 180 620 240Q960 150 1300 230Q1660 170 1810 380Q1880 640 1760 880Q1500 1010 1100 950Q700 1040 380 950Q90 900 90 640Z" fill="#8FD08A" lift={26} /><path d="M160 700Q600 560 960 660T1780 560M700 260Q760 600 640 960M1260 240Q1180 600 1300 950" stroke="#F6EFD8" strokeWidth={26} fill="none" strokeLinecap="round" />{range(26).map((i) => <Tree key={i} x={rnd("tr" + i, 180, 1740)} y={rnd("ts" + i, 330, 920)} s={0.2} c="#3F8B57" />)}
      {spots.slice().sort((a, b) => a[1] - b[1]).map(([x, y, k], i) => <Pop key={i} t={k ? c[k] + rnd("dl" + i, 0, 16) : 0} x={x} y={y}><Kind i={2} x={0} y={0} s={0.4} /></Pop>)}
      <Tag t={c[0]} x={960} y={760} size={26} font="hand" out={c[1]}>One small shop...</Tag><Big t={c[1]} size={86} out={c[4] - 6}>+20% a year or more</Big><Big t={c[4]} size={88}>Where can it still grow?</Big>
    </L><L d={1.5}><Clouds y={260} n={3} o={0.85} /></L>
  </Stage>;
};
export const StoryScene: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const d = (s: string, t: number, col: string, w = 14) => <Draw d={s} t={t} len={30} stroke={col} w={w} />;
  return <Stage z={kf(f, [0, dur], [1, 1.1])} x={kf(f, [0, dur], [-30, 30])}>
    <Room wall="#FFC83D" floor="#C9763A" y={860}>{range(9).map((i) => <g key={i} transform={at(120 + i * 210, 90, 1, i % 2 ? 4 : -4)}><path d="M-60 -20h120l-60 90z" fill={["#FF4F81", "#12B5B0", "#7F5AD0"][i % 3]} /></g>)}</Room>
    <L><Paper d={rr(660, 190, 860, 600, 12)} fill="#FFFDF4" lift={22} /><path d="M700 790L620 940M1480 790L1560 940" stroke="#8A5236" strokeWidth={24} strokeLinecap="round" />
      {d("M760 700V470L880 370L1000 470V700Z M840 700V590H920V700", c[1], "#FF4F81")}{d("M1040 700H1460", c[1] + 14, "#5BC46B")}{d("M1080 690L1180 600L1260 640L1430 420M1370 420H1432V486", c[1] + 26, "#12B5B0")}{d("M1240 290a46 46 0 1 1 -1 0M1240 262v-26M1310 336h26M1170 336h-26M1290 286l20 -20M1190 286l-20 -20", c[2] - 20, "#F28C3B", 10)}
      {d("M790 280q20 -30 40 0t40 0t40 0", c[2], "#7F5AD0")}
      <Ezra x={420} y={925} s={1.35}  mood="happy" talk look={0.9} pose={{ r: [100 + osc(f, 26, 14), 10], l: [15, 16] }} holdR={<g transform="rotate(60)"><rect x={-9} y={-52} width={18} height={62} rx={4} fill="#FF4F81" /><path d="M-9 -52L0 -76L9 -52Z" fill="#FF4F81" /></g>} />
      <Person x={1680} y={930} s={1.3} o={{ skin: "#E8B48C", hair: "#C9763A", style: "messy", top: "#12B5B0", wear: "tee", legs: "#7F5AD0", kid: true }} mood={f > c[2] ? "happy" : "calm"} look={-0.9} />
      <g transform="translate(1740 260)"><Clock x={0} y={0} s={0.9} v={12} c="#FF4F81" /><T y={122} size={40}>2 minutes</T></g>
      <Big t={c[2]} size={86} y={105}>Can you draw it in crayon?</Big>
    </L>
  </Stage>;
};
export const HomeworkScene: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const items = ["Price against profits", "How much debt?", "Is growth real?", "Does it matter to sales?"];
  return <Stage z={kf(f, [0, c[4], dur], [1, 1.05, 1.1])}>
    <Room wall="#3A2A6A" floor="#2A1548" y={860}><Window x={1540} y={320} w={330} h={360} sky="#120A2E"><Stars n={24} h={360} /><City y={360} c="#3A1F6B" seed="hw" h={160} w={70} lit={0.6} /></Window></Room>
    <L><path d="M1080 700L760 300H1420Z" fill="#FFE9A8" opacity={0.08} /><Ezra x={1210} y={900} s={1.3}  mood={f > c[4] ? "worry" : "calm"} look={-0.8} pose={{ l: [50, 60], r: [30, 80] }} /><Paper d={rr(260, 780, 1400, 44, 10)} fill="#8A5236" lift={14} dir={1} /><path d="M330 824V1100M1590 824V1100" stroke="#6B3F2C" strokeWidth={40} />
      <g transform="translate(1440 780)"><path d="M0 0V-90L-70 -170" stroke="#FFC83D" strokeWidth={12} fill="none" strokeLinecap="round" /><Paper d="M-130 -170L-50 -220L-20 -150L-84 -108Z" fill="#FFC83D" /><path d="M-116 -146L-420 0H-60L-66 -110Z" fill="#FFE9A8" opacity={0.25} /></g>
      <g transform="translate(600 500)"><Paper d={rr(-330, -270, 660, 540, 14)} fill="#FFFBF0" lift={18} dir={1} />{items.map((n, i) => <g key={n} transform={`translate(0 ${-190 + i * 122})`} opacity={0.35 + 0.65 * R(f, c[i], 8)}><T x={-210} size={40} anchor="start">{n}</T><rect x={-290} y={-26} width={52} height={52} rx={10} fill="none" stroke="#2A1548" strokeWidth={6} /><Draw d="M-280 0L-266 16L-234 -24" t={c[i] + 4} len={8} stroke="#FF4F81" w={12} /></g>)}</g>
      <Bag x={1290} y={780} s={0.7} />{f > c[4] ? <Tag t={c[4]} x={1560} y={600} size={42} fill="#FF4F81" ink="#fff" r={5} max={14}>Great shop, bad price</Tag> : null}
    </L><L d={1.4}><Drift c={["#FFE9A8"]} n={18} /></L>
  </Stage>;
};
export const BoringScene: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const second = f > c[2] - 20;
  return <Stage z={kf(f, [0, dur], [1.02, 1.1])} x={kf(f, [0, c[2] - 20, c[2] + 14, dur], [-330, -300, 330, 350])}>
    <Street sky={NIGHT} night sun={[960, 200]} lamps={false} />
    <L><Shop x={280} y={860} s={1.1} name="WASTE CO" wall="#6A7899" awn="#8C98B8"><g transform="translate(0 -8)"><path d="M-40 0L-50 -80H50L40 0Z" fill="#4E8B57" /><rect x={-58} y={-94} width={116} height={14} rx={5} fill="#3A6A44" /></g></Shop><Shop x={760} y={860} s={1.1} name="FUNERALS" wall="#4A4468" awn="#6A5A8A"><path d="M-40 0V-90Q-40 -130 0 -130Q40 -130 40 -90V0Z" fill="#A79AC8" /></Shop>
      <Shop x={1620} y={860} s={1.35} name="HOT HOT" wall="#E03A3A" awn="#FFC83D" neon="#FFE07A"><path d="M0 -4Q-60 -10 -46 -70Q-30 -60 -26 -40Q-24 -100 14 -140Q12 -100 40 -76Q64 -20 0 -4Z" fill="#F28C3B" /></Shop>{range(5).map((i) => <path key={i} d={`M${1420 + i * 100} 268q${-30 + osc(f, 9 + i, 14)} -60 ${10 + osc(f, 12 + i, 12)} -130q50 70 20 130z`} fill={i % 2 ? "#FFC83D" : "#F28C3B"} />)}
      <Ezra x={530} y={945} s={1.12}  mood={f > c[1] ? "happy" : "calm"} look={-0.5} pose={{ l: [30, 110], r: [14, 16] }} />
      {second ? <><Person x={1160} y={945} s={1.12} o={shopper(1)} mood="wow" look={0.9} pose={{ r: [100, 20] }} /><Person x={1010} y={950} s={1.12} o={{ ...suit(0), top: "#5BC46B", tie: undefined, style: "messy" }} mood="smug" look={0.9} talk={f > c[4]} pose={{ r: [60, 100], l: [12, 12] }} /></> : null}
      <Tag t={c[0]} x={500} y={210} size={60} font="head" fill="#8C98B8" r={-3} out={c[2] - 24}>Zzz... profits</Tag><Tag t={c[2]} x={1620} y={110} size={44} fill="#FFC83D" r={3}>Hottest stock in town!</Tag><Tag t={c[3]} x={1140} y={290} size={42} r={-4}>The next big thing!</Tag><Tag t={c[4]} x={1050} y={418} size={42} font="hand" r={3}>psst... my cousin says</Tag>
      {f > c[4] + 24 ? <Check x={1480} y={560} t={c[4] + 24} s={1.8} no /> : null}
    </L>
  </Stage>;
};
export const RingScene: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const k = useLook();
  return <Stage z={kf(f, [0, c[1], dur], [1.12, 1, 1.08])}>
    <L d={0}><rect width={1920} height={1080} fill="#1B0F38" /></L><L d={0.3}>{range(4).map((r) => range(24).map((i) => <circle key={`${r}${i}`} cx={i * 86 + (r % 2) * 40} cy={330 + r * 74 + osc(f, 26, 5, (i + r) / 5)} r={34} fill={mix("#3A1F6B", "#5A2F7A", rnd(`a${r}${i}`))} />))}{[300, 960, 1620].map((x, i) => <path key={x} d={`M${x} -40L${x - 260 + osc(f, 140, 60, i / 3)} 1000H${x + 260 + osc(f, 140, 60, i / 3)}Z`} fill="#FFE9A8" opacity={0.1} />)}</L>
    <L><Paper d="M120 850L300 740H1620L1800 850V1200H120Z" fill="#F2E3E8" /><path d="M120 850H1800V930H120Z" fill="#7F5AD0" />{[0, 1, 2].map((i) => <path key={i} d={`M180 ${560 + i * 74}H1740`} stroke={["#FF4F81", "#FFF6E3", "#12B5B0"][i]} strokeWidth={13} />)}<Paper d={rr(150, 500, 50, 350, 14)} fill="#E03A3A" /><Paper d={rr(1720, 500, 50, 350, 14)} fill="#3B6FB0" />
      <Pop t={c[0]} x={560} y={870}><Person x={0} y={0} s={1.35} o={{ ...lynch, wear: "tee", top: "#E03A3A", legs: "#E03A3A", tie: undefined }} mood="happy" look={0.9} pose={{ r: [70 + osc(f, 24, 16), 70], l: [50, 90] }} holdR={<circle r={30} fill="#E03A3A" />} holdL={<circle r={30} fill="#E03A3A" />} /></Pop>
      <Pop t={c[1]} x={1330} y={870}><g transform={`translate(0 ${osc(f, 40, 7)})`}><Shadow rx={150} /><Paper d={rr(-140, -430, 280, 420, 30)} fill="#3B6FB0" lift={16} />{range(16).map((i) => <rect key={i} x={-112 + (i % 4) * 60} y={-396 + Math.floor(i / 4) * 44} width={44} height={32} rx={5} fill={["#FFC83D", "#8EE0D2", "#FFB0C8", "#FFF6E3"][(i * 3) % 4]} />)}<circle cx={-40} cy={-170} r={13} fill="#1B0F38" /><circle cx={40} cy={-170} r={13} fill="#1B0F38" /><path d="M-40 -130Q0 -98 40 -130" stroke="#1B0F38" strokeWidth={9} fill="none" strokeLinecap="round" /><circle cx={-176} cy={-200 + osc(f, 22, 18)} r={40} fill="#12B5B0" /><circle cx={176} cy={-200 - osc(f, 22, 18)} r={40} fill="#12B5B0" /></g></Pop>
      <Tag t={c[0]} x={500} y={230} size={50} font="head" fill="#E03A3A" ink="#fff" sub="a survivor" out={c[c.length - 1] - 6}>Peter Lynch</Tag><Tag t={c[1]} x={1400} y={230} size={50} font="head" fill="#3B6FB0" ink="#fff" r={3} sub="owns the whole street" out={c[c.length - 1] - 6}>Index fund</Tag>
      {f > c[2] ? <g fontFamily={k.head}>{range(10).map((i) => <Pop key={i} t={c[2] + i * 3} x={690 + i * 60} y={690}><g transform={i < 8 ? "rotate(82) translate(60 0)" : undefined}><Person x={0} y={60} s={0.3} o={suit(i)} mood={i < 8 ? "sad" : "happy"} /></g></Pop>)}</g> : null}
      <Big t={c[4]} size={84}>Familiar is not understood</Big>
    </L>
  </Stage>;
};
export const BothScene: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const up = R(f, c[0] - 20, 40);
  return <Stage z={kf(f, [0, dur], [1, 1.09])} x={kf(f, [0, c[1], dur], [-30, 0, 40])}>
    <Street sky={DAY} sun={[1560, 210]} lamps={false} />
    <L><g transform="translate(760 860)"><Paper d={`M-330 0V${-560 * up}H330V0Z`} fill="#3B6FB0" lift={18} />{range(Math.floor(40 * up)).map((i) => <rect key={i} x={-292 + (i % 8) * 75} y={-90 - Math.floor(i / 8) * 96} width={54} height={66} rx={6} fill={["#FFC83D", "#8EE0D2", "#FFB0C8", "#FFF6E3"][(i * 7) % 4]} />)}{up > 0.9 ? <><Paper d={rr(-240, -640, 480, 86, 12)} fill="#2A1548" /><T y={-596} size={48} font="head" fill="#FFE9A8">INDEX FUND</T></> : null}</g>
      <Pop t={c[1]} x={1440} y={866}><Paper d="M-190 0V-20H190V0Z" fill="#8A5236" /><Kind i={2} x={-90} y={-18} s={0.42} /><Kind i={5} x={90} y={-18} s={0.42} /></Pop>
      <Tag t={c[0]} x={320} y={330} size={50} font="head" r={-4} sub="most of your money">The core</Tag><Tag t={c[1]} x={1560} y={540} size={46} r={3} fill="#FF4F81" ink="#fff" sub="small enough to be wrong">Your corner</Tag>
      <Ezra x={1190} y={945} s={1.12}  mood="happy" look={f > c[1] ? 0.9 : -0.9} pose={{ r: [70, 10], l: [16, 20] }} holdR={<g><circle cx={24} r={34} fill="#BFE8F0" opacity={0.6} stroke="#2A1548" strokeWidth={8} /><path d="M-4 14L-24 40" stroke="#2A1548" strokeWidth={11} strokeLinecap="round" /></g>} />
      <Big t={c[2]} size={86}>A lesson, not a disaster</Big>
    </L>
  </Stage>;
};
