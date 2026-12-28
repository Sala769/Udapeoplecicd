import { useCurrentFrame } from "remotion";
import type { SceneP } from "../Film";
import { Lantern, Star } from "../cast";
import { Burst, Glints } from "../cuts";
import { Boat, Lamp, Quay, Water } from "../harbor";
import { L, Paper, Pop, R, S, Stage, T, Tag, dark, kf, mix, osc, range, rnd, rr } from "../lib";
import { CloudBank, Embers, Glow, Grade, Rain, shake } from "../light";
import { Bag, Coin, Drift, Hill, House, Room, Sky, Stars } from "../props";
import { Folk } from "../villagers";
import { DAY, FLEET, Sailer } from "./commonsense-bay";
import { STORM, SUN } from "./intelligent-bay";
import { BRASS, Bay, NIGHT, RED } from "./psychology-bay";

/** The story half of The Simple Path to Wealth: the Duke, his golden bell, old Tam's beans and the jar called No. */
const VELVET = "#8E2F5E";
/** The Duke's bell on its wall bracket. The origin is where it hangs. */
export const WallBell: React.FC<{ x: number; y: number; s?: number; ring?: boolean; off?: boolean }> = ({ x, y, s = 1, ring, off }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {ring ? <Glow x={0} y={90} r={260} c="#FFE27A" o={0.7} /> : null}
      <path d="M-120 -30Q-60 -90 0 -40V0M-120 -90V40" stroke="#4A3245" strokeWidth={15} fill="none" strokeLinecap="round" /><circle cx={-96} cy={-52} r={13} fill="none" stroke="#4A3245" strokeWidth={9} />
      <g transform={`rotate(${ring ? osc(f, 8, 30) : osc(f, 80, 2)})`}><circle cy={8} r={13} fill="none" stroke="#A8742A" strokeWidth={8} /><circle cx={ring ? osc(f, 8, 34, 0.3) : 0} cy={150} r={20} fill="#8A5A1E" /><Paper d="M-20 22Q0 6 20 22Q58 44 62 104Q66 128 92 144H-92Q-66 128 -62 104Q-58 44 -20 22Z" fill={off ? "#B9A074" : "#F2BE3E"} lift={8} dir={1} /><path d="M-40 60Q-48 86 -46 118" stroke="#FFF1B8" strokeWidth={12} strokeLinecap="round" fill="none" /><path d="M-70 122H70" stroke="#C98B30" strokeWidth={9} /></g>
      {ring ? <g stroke="#FFE27A" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.6 + osc(f, 8, 0.4)}><path d="M-132 90Q-160 130 -140 180M132 90Q160 130 140 180M-172 70Q-212 130 -182 200M172 70Q212 130 182 200" /></g> : null}
    </g>
  );
};
/** One of Ezra's eleven hats, standing on its brim. */
const HATC = ["#5B2E70", "#B8452F", "#2E6F86", "#E0A83E", "#3E7A5A", "#2B2F5E", "#C8637A", "#8A5433", "#F1E8D6", "#7C52D9", "#A5432F"];
export const Hat: React.FC<{ i: number; x?: number; y?: number; s?: number; r?: number }> = ({ i, x = 0, y = 0, s = 1, r = 0 }) => {
  const c = HATC[i % 11], b = dark(c, 0.3);
  const k = i % 5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {k === 0 ? <Paper d="M-52 0L-60 -120Q0 -134 60 -120L52 0Z" fill={c} lift={6} dir={1} /> : k === 1 ? <Paper d="M-58 0Q-66 -86 0 -88Q66 -86 58 0Z" fill={c} lift={6} dir={1} /> : k === 2 ? <Paper d="M-60 0Q-70 -80 -20 -84Q0 -66 24 -84Q70 -78 60 0Z" fill={c} lift={6} dir={1} /> : k === 3 ? <Paper d="M-70 0Q-96 -70 -20 -82Q90 -86 74 0Z" fill={c} lift={6} dir={1} /> : <Paper d="M-54 0L-14 -130Q4 -146 18 -126L54 0Z" fill={c} lift={6} dir={1} />}
      <Paper d={k === 3 ? "M-78 6Q0 -20 80 4Q74 26 0 18Q-60 20 -78 6Z" : "M-104 2Q0 -22 104 2Q92 22 0 18Q-92 22 -104 2Z"} fill={c} lift={4} dir={1} /><path d="M-57 -12Q0 -26 57 -12V-30Q0 -44 -57 -30Z" fill={i % 2 ? SUN : "#FFF3DC"} />
      {i % 3 === 0 ? <path d="M44 -26Q96 -70 80 -140Q44 -110 40 -34Z" fill={i % 2 ? RED : "#4FA3B8"} stroke={b} strokeWidth={3} /> : null}
    </g>
  );
};
export const VelvetChair: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={220} ry={20} fill="#1a1030" opacity={0.2} />
    <Paper d="M-170 -90Q-210 -420 -110 -450Q0 -510 110 -450Q210 -420 170 -90Z" fill={VELVET} lift={12} dir={1} /><path d="M-170 -90Q-210 -420 -110 -450Q0 -510 110 -450Q210 -420 170 -90" stroke={BRASS} strokeWidth={13} fill="none" /><g fill={BRASS}>{[[-70, -360], [0, -380], [70, -360], [-90, -270], [0, -280], [90, -270]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r={9} />)}</g>
    <Paper d={rr(-180, -170, 360, 100, 30)} fill="#A83E72" lift={8} dir={1} />{children}{([-1, 1] as const).map((d) => <g key={d}><Paper d={rr(d * 190 - 34, -230, 68, 180, 30)} fill={VELVET} lift={8} dir={1} /><path d={`M${d * 170} -52Q${d * 196} -28 ${d * 172} 0`} stroke={BRASS} strokeWidth={20} strokeLinecap="round" fill="none" /></g>)}<Paper d={rr(-184, -84, 368, 40, 12)} fill={BRASS} lift={5} dir={1} />
  </g>
);
/** The black pot, with beans in it. */
export const Pot: React.FC<{ x: number; y: number; s?: number; fire?: boolean }> = ({ x, y, s = 1, fire = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {fire ? <><Glow x={0} y={-20} r={420} o={0.8} flicker /><path d="M-96 6L70 -20M96 6L-70 -20" stroke="#5A3A2A" strokeWidth={26} strokeLinecap="round" />{range(5).map((i) => <path key={i} d={`M${-64 + i * 32 - 20} 0Q${-64 + i * 32 - 26} ${-46 - Math.abs(osc(f, 13 + i * 2, 26, i / 4))} ${-64 + i * 32} ${-74 - Math.abs(osc(f, 11 + i * 2, 34, i / 5))}Q${-64 + i * 32 + 26} -40 ${-64 + i * 32 + 20} 0Z`} fill={["#F2873A", "#FFC46B", "#F26A2A", "#FFC46B", "#F2873A"][i]} />)}</> : null}
      <ellipse cy={-206} rx={128} ry={34} fill="#1E1C2E" /><ellipse cy={-204} rx={108} ry={24} fill="#8A3E28" />{range(11).map((i) => <ellipse key={i} cx={-84 + i * 17} cy={-206 + osc(f + i * 7, 26, 5) + (i % 3) * 6 - 6} rx={14} ry={9} fill={i % 2 ? "#C8653D" : "#A84B2C"} transform={`rotate(${(i * 37) % 60 - 30} ${-84 + i * 17} -206)`} />)}
      <Paper d="M-128 -204Q0 -160 128 -204Q150 -60 60 -40H-60Q-150 -60 -128 -204Z" fill="#33324A" lift={9} dir={1} /><path d="M-96 -160Q-104 -100 -70 -70" stroke="#7E80A6" strokeWidth={11} strokeLinecap="round" fill="none" />
      {range(3).map((i) => { const q = (f / 70 + i / 3) % 1; return <path key={i} d="M0 0q22 -24 0 -48q-22 -24 0 -48" transform={`translate(${-50 + i * 50} ${-236 - q * 90})`} stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={(1 - q) * 0.45} />; })}
    </g>
  );
};
/** The jar in the window. `n` coins, and the word on it from `w` 0 to 1. */
export const NoJar: React.FC<{ x: number; y: number; s?: number; n?: number; w?: number }> = ({ x, y, s = 1, n = 0, w = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={150} ry={16} fill="#1a1030" opacity={0.2} /><path d="M-130 0Q-146 0 -146 -20V-250Q-146 -300 -100 -310H100Q146 -300 146 -250V-20Q146 0 130 0Z" fill="#CFEAF2" opacity={0.55} />
    {range(n).map((i) => <Coin key={i} x={-104 + (i % 6) * 42 + (Math.floor(i / 6) % 2) * 10} y={-32 - Math.floor(i / 6) * 34 + rnd("nj" + i, -5, 5)} s={0.62} />)}
    <path d="M-130 0Q-146 0 -146 -20V-250Q-146 -300 -100 -310H100Q146 -300 146 -250V-20Q146 0 130 0Z" fill="none" stroke="#fff" strokeWidth={8} opacity={0.75} /><path d="M-116 -260V-60" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.6} /><Paper d={rr(-116, -354, 232, 48, 14)} fill="#B98046" lift={6} dir={1} />
    <Paper d={rr(-92, -224, 184, 128, 10)} fill="#FFF9EA" lift={5} dir={1} /><clipPath id={`nj${Math.round(x)}`}><rect x={-92} y={-224} width={184 * w} height={128} /></clipPath><g clipPath={`url(#nj${Math.round(x)})`}><T y={-156} size={112} font="hand" fill={RED}>No</T></g></g>
);
/** Grandmother Nell, drawn in stars above the bay. */
export const StarNell: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><Glow x={0} y={-330} r={380} c="#BFD4FF" o={0.45} /><g opacity={0.45}><Star who="nell" s={1.5} feel="happy" shadow={false} pose={{ l: [20, 14], r: [110, 20] }} /><g transform="translate(170 -400)"><Lantern s={0.9} lit={1} /></g></g>{range(26).map((i) => <circle key={i} cx={rnd("nx" + i, -190, 210)} cy={rnd("ny" + i, -640, 10)} r={rnd("nr" + i, 2, 6)} fill="#fff" opacity={0.9} />)}</g>
);
const Moonlit: React.FC<{ lamps?: number; light?: number; children?: React.ReactNode }> = ({ lamps = 1, light = 0, children }) => (
  <><Bay sky={NIGHT} night town={0.75} lit={0.3 + lamps * 0.6} sun={[1500, 190]} quay={900} light={light} /><L d={0.8}>{range(6).map((i) => <Lamp key={i} x={120 + i * 340} y={905} s={0.72} lit={lamps > (i + 0.5) / 6 ? 1 : 0} />)}</L><L>{children}</L></>
);

/* ================= 1. the golden bell ================= */
export const BellClose: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const run = R(f, c[1] - 12, dur - c[1] + 14, (x) => x * x);
  return (
    <Stage z={kf(f, [0, c[1] - 14, dur], [1.5, 1.24, 1.0])} x={kf(f, [0, c[1] - 14, dur], [-10, 0, 60]) + shake(f, c[0], 7)} y={kf(f, [0, c[1] - 14, dur], [-230, -170, 0])}>
      <Room wall="#54427E" floor="#6B4434" y={860} /><L><WallBell x={1120} y={230} s={1.7} ring={f > c[0] - 14} />
        <Star who="young" x={700 + run * 1600} y={1010 - Math.abs(osc(f, 10, run > 0 ? 18 : 0))} s={1.3} feel={f > c[1] - 14 ? "wow" : "calm"} look={0.9} pose={f > c[1] - 14 ? { l: [96, -50], r: [110, 30], walk: 3.4, lean: 14 } : { l: [18, 10], r: [18, 10] }} />
        {f > c[1] - 12 ? <g transform={`translate(${640 + run * 700} ${470 - Math.sin(run * 3.1) * 160}) rotate(${run * -260})`}><Hat i={0} s={0.9} /></g> : null}</L><L d={0}><Embers n={10} /></L>
    </Stage>
  );
};
export const Interrupted: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const panel = (i: number, t: number, col: string, label: string, art: React.ReactNode) => { const e = S(f, t - 8, 12); return e <= 0 ? null : <g key={i} transform={`translate(${340 + i * 620} ${540 + (1 - Math.min(1, e)) * 900}) rotate(${[-1.6, 1, -1][i] + (f > t && f < t + 16 ? osc(f, 4, 1.4) : 0)})`}><Paper d={rr(-296, -440, 592, 850, 22)} fill="#FFF6E0" lift={16} dir={1} /><clipPath id={`in${i}`}><rect x={-272} y={-416} width={544} height={700} rx={12} /></clipPath><g clipPath={`url(#in${i})`}><rect x={-272} y={-416} width={544} height={700} fill={col} />{art}<WallBell x={150} y={-346} s={0.72} ring={f > t - 4} /></g><T y={344} size={70} font="hand" fill="#33264F">{label}</T></g>; };
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.05])}>
      <L d={0}><rect x={-300} y={-300} width={2600} height={1800} fill="#3A2F62" /></L><L>
        {panel(0, c[2], "#D98A5A", "At supper!", <><path d="M-272 170H272V300H-272Z" fill="#7A4F42" /><Star who="young" x={-60} y={240} s={1.15} feel="wow" look={0.7} pose={{ l: [110, 40], r: [100, 60] }} /><Paper d="M-250 90H200L220 130H-270Z" fill="#FFFDF6" lift={8} dir={1} /><path d="M-240 130H190V300H-240Z" fill="#E8D8C4" /><ellipse cx={-30} cy={98} rx={90} ry={16} fill="#C9D3E6" /><path d="M-90 92Q-80 30 -10 34Q50 40 36 92Z" fill="#B5652E" /><path d="M36 60l40 -20" stroke="#FFF6E0" strokeWidth={14} strokeLinecap="round" /></>)}
        {panel(1, c[3], "#6FB3C4", "In my bath!", <><path d="M-272 180H272V300H-272Z" fill="#4E7E92" /><Star who="young" x={-20} y={330} s={1.25} feel="wow" look={0.7} pose={{ l: [130, 20], r: [130, 20] }} shadow={false} /><Paper d="M-86 -166Q-90 -238 -20 -240Q56 -238 48 -166Z" fill="#F2A6A0" lift={5} dir={1} /><Paper d="M-250 60H230Q240 260 120 262H-140Q-260 260 -250 60Z" fill="#FFFDF6" lift={12} dir={1} />{range(15).map((k) => <circle key={k} cx={-226 + k * 32} cy={56 + (k % 2) * 12 + osc(f + k * 5, 30, 5)} r={30 + (k % 3) * 8} fill="#fff" stroke="#CFE6EE" strokeWidth={3} />)}</>)}
        {panel(2, c[4], "#23356B", "In the middle of the night!", <><circle cx={-180} cy={-320} r={52} fill="#F6EBCB" /><path d="M-272 190H272V300H-272Z" fill="#33264F" /><Paper d={rr(-256, -40, 60, 300, 12)} fill="#7B4A34" lift={8} dir={1} /><Star who="young" x={-40} y={300} s={1.15} feel="wow" look={0.7} pose={{ l: [100, 70], r: [100, 70] }} shadow={false} /><path d="M-112 -128Q-60 -200 10 -140L100 -70Q60 -90 20 -120Z" fill="#7C52D9" /><circle cx={104} cy={-66} r={17} fill="#fff" /><Paper d="M-220 80Q0 20 250 90V280H-220Z" fill={RED} lift={10} dir={1} /><path d="M-220 86Q0 26 250 96V130Q0 62 -220 122Z" fill="#FFF6E0" /></>)}
      </L>
    </Stage>
  );
};
export const Palace: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Paper d="M-420 0V-260H420V0Z" fill="#8E7BB0" lift={12} dir={1} />{[-420, -180, 180, 420].map((tx, i) => <g key={tx}><Paper d={`M${tx - 70} 0V${i % 3 ? -480 : -380}H${tx + 70}V0Z`} fill="#A08DC2" lift={9} dir={1} /><Paper d={`M${tx - 92} ${i % 3 ? -480 : -380}L${tx} ${i % 3 ? -660 : -540}L${tx + 92} ${i % 3 ? -480 : -380}Z`} fill="#8C2743" lift={7} dir={1} /><rect x={tx - 20} y={i % 3 ? -420 : -320} width={40} height={66} rx={20} fill={lit ? "#FFD98A" : "#4A3E6A"} /></g>)}<path d="M-70 0V-120Q0 -200 70 -120V0Z" fill="#4A2F42" />{range(4).map((i) => <rect key={i} x={[-330, -300, 250, 290][i]} y={-190} width={36} height={60} rx={18} fill={i % 2 ? "#FFD98A" : "none"} />)}</g>;
export const DukeIntro: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const pay = R(f, c[6] - 10, 34);
  return (
    <Stage z={kf(f, [0, c[6] - 20, dur], [1.16, 1.06, 1.0])} x={kf(f, [0, c[6] - 20, dur], [180, 80, 0])}>
      <Room wall="#7A2F4E" floor="#5A3A42" y={870}>{[960, 1660].map((x) => <g key={x}><Paper d={`M${x - 110} 120H${x + 110}V520L${x} 440L${x - 110} 520Z`} fill={BRASS} lift={8} dir={1} /><T x={x} y={260} size={150} font="head" fill="#8C2743">D</T></g>)}</Room>
      <L><Glow x={1240} y={420} r={800} o={0.6} /><Paper d="M880 1000L960 900H1560L1640 1000Z" fill="#8C2743" lift={9} dir={1} /><VelvetChair x={1260} y={940} s={1.18} /><Folk who="duke" x={1260} y={930} s={1.7} feel="smug" look={-0.6} talk pose={{ l: [30, 100], r: [100 + osc(f, 10, 8), 30] }} holdR={<g transform="translate(6 10) scale(.42)"><WallBellOnly /></g>} />
        <Star who="young" x={420} y={1020} s={1.4} feel={pay > 0.6 ? "joy" : "calm"} look={0.8} pose={{ l: [24, 16], r: [84, 20] }} holdL={<Ledger />} />{pay > 0 ? <g transform={`translate(${1150 - pay * 560} ${760 - Math.sin(pay * 3.14) * 220})`}><Bag s={1.3} /></g> : null}{pay > 0.7 ? range(3).map((i) => <Pop key={i} t={c[6] + 14 + i * 7} x={620 + i * 110} y={1010 + (i % 2) * 14}><Bag s={1} /></Pop>) : null}
        <Tag t={c[5]} x={640} y={210} size={76} font="head" fill={SUN}>The Duke</Tag></L>
    </Stage>
  );
};
const WallBellOnly: React.FC = () => { const f = useCurrentFrame(); return <g transform={`rotate(${osc(f, 9, 22)})`}><rect x={-12} y={-90} width={24} height={110} rx={10} fill="#4A3245" /><circle cx={osc(f, 9, 28, 0.3)} cy={150} r={20} fill="#8A5A1E" /><Paper d="M-20 22Q0 6 20 22Q58 44 62 104Q66 128 92 144H-92Q-66 128 -62 104Q-58 44 -20 22Z" fill="#F2BE3E" lift={6} dir={1} /></g>; };
const Ledger: React.FC = () => <g transform="translate(-10 -30) rotate(-8)"><Paper d={rr(-52, -66, 104, 132, 8)} fill="#3E7A5A" lift={5} dir={1} /><path d="M-34 -36H34M-34 -14H34M-34 8H14" stroke="#FFF3DC" strokeWidth={7} strokeLinecap="round" /></g>;
export const Riches: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, c[8] - 10, dur], [1.0, 1.02, 1.1])}>
      <L d={0}><Sky c={["#3A6FB8", "#9AC8E8", "#FFE2B0"]} /></L><L d={0.1}><Glow x={420} y={260} r={700} o={0.6} /></L><L d={0.4}><Hill y={760} amp={50} c="#8FC09A" seed="rc" trees="round" tc="#6FA87C" ts={0.4} /></L>
      <L><Paper d="M-300 1300V900Q200 640 620 720Q1100 860 2300 900V1300Z" fill="#6FA864" lift={12} />
        <Pop t={c[7] - 6} x={500} y={760}><House x={0} y={0} s={1.7} wall="#F3E3C2" roof="#5B2E70" door={RED} lit={1} grand /></Pop>
        <Pop t={c[8] - 6} x={1080} y={1000}><VelvetChair x={0} y={0} s={0.92} /></Pop>{f > c[8] - 6 ? <Star who="young" x={1080} y={960} s={1.15} feel="smug" look={0.6} shadow={false} pose={{ l: [40, 60], r: [40, 60] }} /> : null}
        {f > c[9] - 10 ? <g><Pop t={c[9] - 10} x={1580} y={1000}><Paper d="M-14 0V-620H14V0Z" fill="#7B4A34" lift={6} dir={1} /><Paper d="M-90 0H90L70 -26H-70Z" fill="#7B4A34" lift={5} dir={1} />{range(5).map((i) => <path key={i} d={`M0 ${-130 - i * 112}L${i % 2 ? 150 : -150} ${-170 - i * 112}`} stroke="#7B4A34" strokeWidth={12} strokeLinecap="round" />)}</Pop>{range(10).map((i) => <Pop key={i} t={c[9] - 6 + i * 3} x={1580 + (i % 2 ? 150 : -150) + (i > 4 ? (i % 2 ? -20 : 20) : 0)} y={i < 5 ? 830 - i * 112 : 850 - (i - 5) * 112 + 40 * ((i + 1) % 2)} r={i % 2 ? 6 : -6}><Hat i={i} s={0.66} /></Pop>)}<Pop t={c[9] + 30} x={1084} y={548} r={-6}><Hat i={10} s={0.95} /></Pop></g> : null}
        <Tag t={c[9]} x={1560} y={170} size={64} font="head" fill={SUN}>Eleven hats</Tag></L><Drift kind="petal" c={["#FFB7C5", "#fff"]} n={16} />
    </Stage>
  );
};
export const NoDay: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.16])} x={kf(f, [0, dur], [-40, 60])}>
      <Room wall="#3E3560" floor="#4A3240" y={870} /><L><Glow x={1380} y={420} r={700} o={0.35} /><g transform="translate(560 440) rotate(-1)"><Paper d={rr(-420, -330, 840, 660, 18)} fill="#FFF9EA" lift={16} dir={1} /><Paper d={rr(-420, -330, 840, 110, 18)} fill="#8C2743" lift={4} dir={1} /><T y={-272} size={64} font="head" fill="#FFF3DC">My month</T>{range(28).map((i) => { const x = -354 + (i % 7) * 118, y = -140 + Math.floor(i / 7) * 118, t = 4 + i * 1.6; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-50} y={-50} width={100} height={100} rx={10} fill="#EFE2C6" />{f > t ? <g transform={`scale(${S(f, t, 12) * 0.3}) translate(0 -80)`}><path d="M-20 22Q0 6 20 22Q58 44 62 104Q66 128 92 144H-92Q-66 128 -62 104Q-58 44 -20 22Z" fill="#E0A32E" /><circle cy={156} r={20} fill="#8A5A1E" /></g> : null}</g>; })}</g>
        <VelvetChair x={1400} y={990} s={1.1} /><Star who="young" x={1400} y={960} s={1.35} feel="sad" look={-0.7} shadow={false} pose={{ l: [40, 60], r: [40, 60] }} /><g transform={`translate(1396 ${446 + osc(f, 90, 2)}) rotate(-7)`}><Hat i={10} s={1.1} /></g><Tag t={c[10] - 4} x={1400} y={210} size={62} font="head" fill={RED} ink="#fff">Mine: 0 days</Tag></L><L d={0}><Grade c="#1B1238" o={0.16} /></L>
    </Stage>
  );
};

/* ================= 2. lamp night ================= */
export const LampNight: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.14, 1.0])} y={kf(f, [0, dur], [80, 0])}>
      <Moonlit lamps={R(f, c[0] - 26, 70)}>
        <StarNell x={860} y={760} s={0.92} o={R(f, c[0] + 34, 30)} />
        {(["baker", "smith", "inn"] as const).map((w, i) => <Folk key={w} who={w} x={[300, 1290, 1560][i]} y={1020} s={1.15} feel="joy" look={i ? -0.6 : 0.6} pose={{ l: [30, 20], r: [100 + osc(f + i * 9, 40, 8), 16] }} holdR={<g transform="translate(0 30) scale(.7)"><Lantern s={1} lit={R(f, c[0] - 10 + i * 10, 10)} /></g>} />)}
      </Moonlit><L d={0}><Embers n={24} /></L><Drift kind="fly" c={["#FFE08A"]} n={18} />
    </Stage>
  );
};
const Flame: React.FC<{ s?: number }> = ({ s = 1 }) => { const f = useCurrentFrame(); return <g transform={`scale(${s})`}><path d="M0 60V-10" stroke="#E8D0A0" strokeWidth={9} strokeLinecap="round" /><Glow x={0} y={-30} r={170} o={0.8} flicker /><path d={`M0 0Q-24 -22 ${osc(f, 11, 5)} -66Q24 -22 0 0Z`} fill="#FFC46B" /><path d={`M0 -4Q-11 -16 ${osc(f, 9, 3)} -38Q11 -16 0 -4Z`} fill="#FFF3C8" /></g>; };
export const MatchBell: React.FC<SceneP & { m?: number; b?: number }> = ({ c, dur, m = 1, b = 2 }) => {
  const f = useCurrentFrame();
  const ring = f > c[b] - 4;
  return (
    <Stage z={kf(f, [0, c[b] - 8, c[b] + 6, dur], [1.08, 1.3, 1.12, 1.16])} x={kf(f, [0, c[b] - 8, c[b] + 6, dur], [0, -150, 90, 110]) + shake(f, c[b], 9)} y={kf(f, [0, c[b] - 8, c[b] + 6, dur], [0, 60, 0, 0])}>
      <Moonlit lamps={1}><g transform="translate(560 700)"><path d="M0 -130V310" stroke="#262844" strokeWidth={18} strokeLinecap="round" transform="translate(-90 -60)" /><path d="M-90 -190H10" stroke="#262844" strokeWidth={14} strokeLinecap="round" /><g transform="translate(0 -186)"><Lantern s={1.7} lit={0} /></g></g>
        <Star who="young" x={940} y={1030} s={1.6} feel={ring ? "worry" : "happy"} look={ring ? 0.9 : -0.8} pose={{ l: [92, 14], r: ring ? [40, 60] : [20, 12] }} holdL={f > c[m] - 12 ? <g transform="translate(-10 -20)"><Flame s={ring ? 0.7 : 1} /></g> : null} />
        <Paper d="M1420 1010V330H2300V1010Z" fill="#5B4A7E" lift={12} /><WallBell x={1640} y={440} s={1.35} ring={ring} /></Moonlit><L d={0}><Grade c="#1B1238" o={ring ? 0.14 : 0} /></L>
    </Stage>
  );
};
const Slipper: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><Paper d="M-60 0Q-66 -40 -30 -40Q30 -44 62 -18Q74 2 50 4H-50Z" fill="#E8879A" lift={5} dir={1} /><ellipse cx={-26} cy={-32} rx={30} ry={11} fill="#8C2743" /><circle cx={38} cy={-30} r={17} fill="#fff" /></g>;
export const Slippers: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.16])} x={kf(f, [0, dur], [-30, 50])}>
      <Room wall="#7A2F4E" floor="#5A3A42" y={870}><g>{[300, 1620].map((x) => <Paper key={x} d={`M${x - 100} 120H${x + 100}V480L${x} 410L${x - 100} 480Z`} fill={BRASS} lift={8} dir={1} />)}</g></Room>
      <L><Glow x={960} y={460} r={900} o={0.55} /><VelvetChair x={1330} y={990} s={1.05} /><Slipper x={1270} y={818} s={0.9} /><Slipper x={1400} y={822} s={0.9} flip />
        <Folk who="duke" x={860} y={1000} s={1.8} feel="sad" look={-0.6} talk pose={{ l: [110 + osc(f, 14, 8), 30], r: [110 + osc(f, 14, 8, 0.4), 30] }} />
        <Star who="young" x={330} y={1020} s={1.2} feel="worry" look={0.8} pose={{ l: [20, 14], r: [40, 80], lean: 4 }} /><Tag t={c[3] - 4} x={480} y={230} size={58} font="hand" r={-4}>My slippers!</Tag>
        {f > c[3] + 20 ? <Pop t={c[3] + 20} x={1610} y={720}><path d="M0 0Q-60 60 -140 90M-140 90l34 -30M-140 90l42 14" stroke="#FFF3DC" strokeWidth={13} fill="none" strokeLinecap="round" /><Tag x={60} y={-46} size={50} font="hand" r={5} fill="#FFF3DC">Right there</Tag></Pop> : null}</L>
    </Stage>
  );
};
export const TooMany: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const run = R(f, c[6] - 8, dur - c[6] + 8, (x) => x * x), bills = [["The house", 90], ["The chair", 40], ["The hats", 66]] as const;
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.1])}>
      <Moonlit lamps={1}>{f > c[4] - 6 ? <Pop t={c[4] - 6} x={620} y={210}><Paper d="M-190 -120H190Q230 -120 230 -80V60Q230 100 190 100H60L30 170L-20 100H-190Q-230 100 -230 60V-80Q-230 -120 -190 -120Z" fill="#FFF9EA" lift={12} dir={1} /><T y={-6} size={130} font="head" fill={f > c[5] - 50 ? "#C9BBA0" : RED}>No!</T>{f > c[5] - 50 ? <path d="M-150 30L150 -50" stroke={RED} strokeWidth={16} strokeLinecap="round" /> : null}</Pop> : null}
        <Star who="young" x={620 + run * 1700} y={1030 - Math.abs(osc(f, 10, run > 0 ? 16 : 0))} s={1.45} feel={run > 0 ? "worry" : "sad"} look={0.8} pose={run > 0 ? { l: [90, -50], r: [96, 30], walk: 3.4, lean: 13 } : { l: [30, 40], r: [30, 40] }} />
        {bills.map(([n, a], i) => { const t = c[5] - 48 + i * 20, y = kf(f, [t, t + 12], [-300, 330 + i * 190]); return f < t ? null : <g key={n} transform={`translate(${1240 + i * 40} ${y}) rotate(${[-4, 3, -2][i]})`}><Paper d={rr(-300, -82, 600, 164, 14)} fill="#FFF9EA" lift={12} dir={1} /><T x={-260} size={64} font="head" anchor="start" fill="#33264F">{n}</T><T x={180} size={70} font="head" fill={RED}>{a}</T><Coin x={256} s={0.6} /></g>; })}</Moonlit>
    </Stage>
  );
};
export const TamPot: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const inn = R(f, 0, 50);
  return (
    <Stage z={kf(f, [0, c[9] - 20, dur], [1.0, 1.1, 1.22])} x={kf(f, [0, c[9] - 20, dur], [0, 60, 150])} y={kf(f, [0, dur], [0, 40])}>
      <Moonlit lamps={0.6}><Net x={1700} y={960} /><Pot x={1130} y={1010} s={1.05} /><g transform={`translate(${1130 + osc(f, 50, 40)} 770) rotate(${osc(f, 50, 9)})`}><path d="M0 30L96 -130" stroke="#8A5433" strokeWidth={15} strokeLinecap="round" /></g><Folk who="tam" x={1410} y={1010} s={1.45} feel={f > c[9] - 30 ? "joy" : "happy"} look={f > c[8] && f < c[9] - 40 ? 0.9 : -0.8} talk={f > c[9] - 44} pose={{ l: [88 + osc(f, 50, 8), 16], r: [30, 40] }} />
        <Star who="young" x={-150 + inn * 670} y={1030 - Math.abs(osc(f, 11, inn < 1 ? 14 : 0))} s={1.35} feel="worry" look={0.9} pose={inn < 1 ? { l: [90, -50], r: [96, 30], walk: 3.2, lean: 12 } : { l: [30, 60], r: [40, 50] }} />
        <Tag t={c[7]} x={1080} y={430} size={54} font="head" out={c[9] - 24}>Old Tam</Tag><Tag t={c[9] - 6} x={1080} y={300} size={62} font="hand" fill="#FFF3DC" r={-3}>Nobody owns my evening.</Tag></Moonlit><L d={0}><Embers n={26} /></L>
    </Stage>
  );
};
const Net: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`} stroke="#A98A66" strokeWidth={6} fill="none"><path d="M-130 60Q-150 -160 -20 -330L10 -330Q150 -160 140 60Z" fill="#6B5470" fillOpacity={0.4} />{range(6).map((i) => <path key={i} d={`M${-124 + i * 50} 56Q${-80 + i * 34} -140 ${-14 + i * 5} -326`} />)}{range(6).map((i) => <path key={`h${i}`} d={`M${-136 + i * 16} ${10 - i * 56}Q0 ${50 - i * 56} ${140 - i * 18} ${10 - i * 56}`} />)}</g>;
export const Envy: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])} x={kf(f, [0, dur], [40, -30])}>
      <L d={0}><Sky c={NIGHT} /><Stars n={130} h={700} /></L><L d={0.4}><Paper d="M-300 1300V760Q300 560 760 760L2300 860V1300Z" fill="#2B3466" lift={12} /><Palace x={420} y={740} s={0.62} /></L>
      <L><Paper d="M-300 960Q960 900 2300 960V1400H-300Z" fill="#3A3566" lift={12} /><Pot x={1360} y={1000} s={0.72} /><Folk who="tam" x={1580} y={1010} s={1.1} feel="joy" look={-0.7} pose={{ l: [80, 20], r: [30, 30] }} />
        <Star who="young" x={820} y={1050} s={1.6} feel={f > c[11] - 10 ? "worry" : "sad"} look={f > c[11] - 24 ? 0.9 : -0.8} pose={{ l: [22, 14], r: [70, 100] }} /><Bag x={560} y={1050} s={1.3} /><Bag x={1060} y={1054} s={1.1} />
        <Tag t={c[10] - 4} x={1540} y={440} size={54} font="head">The poorest man</Tag>{f > c[11] - 10 ? <Pop t={c[11] - 10} x={1010} y={400 + osc(f, 60, 9)}><T size={170} font="head" fill={BRASS}>?</T></Pop> : null}</L><L d={0}><Embers n={16} x={1300} w={620} /></L>
    </Stage>
  );
};

/* ================= 3. the kinder bell ================= */
const ICON: React.ReactNode[] = [
  <path key="l" d="M-40 -6H-16L4 -48Q26 -46 20 -10H44Q58 -4 50 38Q46 46 36 46H-16V-2H-20V46H-40Z" fill="#fff" />,
  <path key="c" d="M-46 -38H46V24H-6L-30 46V24H-46Z" fill="#fff" />,
  <path key="s" d="M4 -44L54 -4L4 36V12Q-34 10 -50 42Q-50 -16 4 -20Z" fill="#fff" />,
];
/** Like, comment and share hang on the ropes; subscribe is the big bell itself. */
export const KinderBell: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const fin = f > c[4] - 4, ring = fin ? osc(f, 16, 24) * Math.max(0.3, Math.exp(-(f - c[4]) / 60)) : osc(f, 90, 2);
  const col = [RED, "#16808A", "#7C52D9"];
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.06])}>
      <L d={0}><Sky c={["#3A8FD8", "#9ADCF0", "#FFF0B8"]} /></L><L d={0.3}>{range(14).map((i) => <path key={i} d="M960 420L890 -900H1030Z" fill="#fff" opacity={0.13} transform={`rotate(${i * 25.7 + f * 0.2} 960 420)`} />)}</L><L d={0.5}><Hill y={880} amp={30} c="#8FC09A" seed="kb" trees="round" tc="#6FA87C" ts={0.4} /></L>
      <L><Paper d="M-300 970H2300V1500H-300Z" fill="#6FA864" lift={12} /><Glow x={960} y={420} r={620} c="#FFE27A" o={fin ? 0.9 : 0.4} />
        <Paper d="M560 70H1360V110H560Z" fill="#7B4A34" lift={9} dir={1} /><path d="M600 110V990M1320 110V990" stroke="#7B4A34" strokeWidth={34} strokeLinecap="round" />
        <g transform={`translate(960 100) rotate(${ring}) scale(${2.7 * S(f, c[0] - 12, 11)})`}><path d="M0 0V20" stroke="#A8742A" strokeWidth={12} /><circle cx={-ring * 1.2} cy={156} r={22} fill="#8A5A1E" /><Paper d="M-20 22Q0 6 20 22Q58 44 62 104Q66 128 92 144H-92Q-66 128 -62 104Q-58 44 -20 22Z" fill={fin ? RED : "#F2BE3E"} lift={8} dir={1} /><path d="M-40 60Q-48 86 -46 118" stroke="#fff" opacity={0.55} strokeWidth={11} strokeLinecap="round" fill="none" /><T y={104} size={22} font="head" fill="#fff" o={fin ? 1 : 0}>Subscribe</T></g>
        {ICON.map((ic, i) => { const t = c[i + 1] - 4, e = S(f, t, 9), x = [250, 960, 1670][i], y = [300, 740, 300][i]; return e > 0 ? <g key={i} transform={`translate(${x} ${y + osc(f, 60, 8, i / 3)}) scale(${e * 1.5})`}><Paper d="M-76 0a76 76 0 1 1 152 0a76 76 0 1 1 -152 0z" fill={col[i]} lift={9} dir={1} />{ic}<Paper d={rr(-104, 86, 208, 56, 16)} fill="#FFF9EA" lift={6} dir={1} /><T y={115} size={36} font="head" fill={col[i]}>{["Like", "Comment", "Share"][i]}</T><Burst x={0} y={0} q={R(f, t + 2, 24)} n={14} s={0.9} /></g> : null; })}
        <Star who="young" x={440} y={1040} s={1.25} feel="joy" look={0.6} pose={{ l: [26, 110], r: [fin ? 120 : 84, 14] }} /><g transform={`translate(1490 ${1030 - (fin ? Math.abs(osc(f, 18, 26)) : 0)})`}><Star who="otto" s={1.05} feel="joy" look={-0.7} /></g><Burst x={960} y={330} q={R(f, c[4], 30)} c="#FFE27A" n={30} s={3} /></L>
      {fin ? <Drift kind="petal" c={["#F2C14A", RED, "#8FD0E4", "#fff"]} n={34} /> : null}
    </Stage>
  );
};

/* ================= 12. the jar called No ================= */
export const HatTalk: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.08, 1.0])} x={kf(f, [0, dur], [40, -20])}>
      <Room wall="#54427E" floor="#6B4434" y={880} /><L><Glow x={1200} y={420} r={900} o={0.55} />{range(3).map((r) => <Paper key={r} d={rr(720, 330 + r * 230, 1080, 26, 8)} fill="#7B4A34" lift={8} dir={1} />)}
        {range(11).map((i) => { const row = Math.floor(i / 4), x = 860 + (i % 4) * 265 + (row === 2 ? 130 : 0), y = 312 + row * 230, gone = i === 10 ? 0 : R(f, c[2] - 10 + i * 2.4, 22, (q) => q * q); return <g key={i} transform={`translate(${x + gone * 300} ${y - gone * 1100}) rotate(${gone * 200})`}><Hat i={i} s={1.12} r={osc(f + i * 9, 50, 2.5)} />{([-1, 1] as const).map((d) => <g key={d}><circle cx={d * 22} cy={-62} r={15} fill="#fff" /><circle cx={d * 22 - 5} cy={-60 + (f > c[1] - 20 ? -3 : 0)} r={7.5} fill="#1B1430" /></g>)}<path d={f > c[1] - 20 ? "M-14 -34Q0 -44 14 -34" : "M-14 -38Q0 -26 14 -38"} stroke="#1B1430" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}
        <Star who="young" x={380} y={1020} s={1.5} feel={f > c[2] ? "grit" : "calm"} look={0.8} talk={f < c[0] + 20} pose={{ l: [30, 100], r: [80 + osc(f, 30, 8), 30] }} />
        {f > c[1] - 8 ? <Pop t={c[1] - 8} x={400} y={230}><House x={0} y={90} s={0.72} wall="#F3E3C2" roof="#5B2E70" lit={0} /><g transform="rotate(-12)"><Paper d={rr(-120, -44, 240, 88, 12)} fill={RED} lift={9} dir={1} /><T size={60} font="head" fill="#fff">Sold</T></g></Pop> : null}<Tag t={c[2] + 26} x={1260} y={150} size={58} font="head" fill={SUN}>I kept one</Tag></L>
    </Stage>
  );
};
export const JarWindow: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const e = S(f, c[4] - 6, 12);
  return (
    <Stage z={kf(f, [0, c[4], c[5] - 8, dur], [1.0, 1.06, 1.34, 1.42])} x={kf(f, [0, c[4], c[5] - 8, dur], [0, 60, 190, 200])} y={kf(f, [0, c[4], c[5] - 8, dur], [0, 0, 60, 70])}>
      <Room wall="#B5794E" floor="#6B4434" y={880} /><L><Paper d={rr(860, 160, 700, 560, 18)} fill="#7B4A34" lift={14} dir={1} /><rect x={892} y={192} width={636} height={496} fill="#FFC98A" /><circle cx={1400} cy={310} r={56} fill="#FFF0B8" /><path d="M892 520H1528V688H892Z" fill="#4FA3B8" /><g transform="translate(1080 540)"><Boat x={0} y={0} s={0.34} c={RED} sail="#FFF6E0" /></g><g transform="translate(1400 560)"><Boat x={0} y={0} s={0.26} c="#3E86C8" sail="#FFF6E0" /></g><path d="M1210 192V688M892 440H1528" stroke="#7B4A34" strokeWidth={17} /><Paper d={rr(830, 700, 760, 44, 10)} fill="#8A5433" lift={9} dir={1} />
        <Glow x={1210} y={420} r={760} o={0.55} /><g transform={`translate(0 ${(1 - Math.min(1, e)) * -600})`} opacity={e > 0 ? 1 : 0}><NoJar x={1210} y={704} s={1.1} w={R(f, c[5] - 10, 22)} n={3} /></g>
        <Star who="young" x={600} y={1010} s={1.45} feel={f > c[5] ? "grit" : "happy"} look={0.8} pose={{ l: [22, 14], r: [f > c[5] - 14 ? 96 : 60, 20] }} holdR={f > c[5] - 14 ? <g transform="rotate(40)"><path d="M0 40V-50" stroke={RED} strokeWidth={16} strokeLinecap="round" /></g> : null} /><g transform="translate(592 462) rotate(-6)"><Hat i={10} s={1.12} /></g>
        <Paper d={rr(60, 700, 420, 60, 18)} fill="#8A5433" lift={8} dir={1} /><Paper d="M70 640H470V710H70Z" fill="#5F7FB8" lift={8} dir={1} /><Paper d={rr(80, 600, 130, 62, 22)} fill="#FFF6E0" lift={6} dir={1} /><path d="M90 760V900M450 760V900" stroke="#6B3F28" strokeWidth={22} />
        <Tag t={c[3] - 4} x={420} y={200} size={54} font="head" out={c[5] - 14}>Above the bakery</Tag>{range(4).map((i) => { const q = (f / 80 + i / 4) % 1; return <path key={i} d="M0 0q26 -26 0 -52q-26 -26 0 -52" transform={`translate(${200 + i * 300} ${1060 - q * 200})`} stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={(1 - q) * 0.4} />; })}</L>
    </Stage>
  );
};
export const HalfFlow: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = R(f, c[6] - 4, 60), b = c[7] - 40;
  return (
    <Stage z={kf(f, [0, b, dur], [1.12, 1.0, 1.06])} x={kf(f, [0, b, dur], [-190, 40, 60])}>
      <Bay sky={DAY} town={0.7} lit={0} sun={[1500, 190]} quay={950} />
      <L>{[[980, 780], [1360, 760], [1740, 790], [1180, 900], [1580, 910]].map(([x, y], i) => <Sailer key={i} i={[0, 1, 2, 3, 6][i]} x={x} y={y} s={0.66} flag={b + 24 + i * 8} />)}<Water y={940} a={5} n={1} k0={6} c={["#2B6F94", "#2B6F94"]} /><Quay y={980} c="#A9836E" />
        <Star who="young" x={210} y={1040} s={1.35} feel="happy" look={0.8} pose={{ l: [22, 14], r: [84, 16] }} /><NoJar x={600} y={1010} s={1.15} n={Math.round(4 + g * 20)} />
        {range(7).map((i) => { const t = c[6] - 10 + i * 8, q = R(f, t, 22, (x) => x); return q > 0 && q < 1 ? <Coin key={i} x={330 + q * 270} y={760 - Math.sin(q * 3.14) * 280 + q * 60} s={0.8} spin={q * 6} /> : null; })}
        {range(5).map((i) => { const t = b + i * 8, q = R(f, t, 26, (x) => x), [x, y] = [[980, 740], [1360, 720], [1740, 750], [1180, 860], [1580, 870]][i]; return q > 0 && q < 1 ? <Coin key={i} x={600 + q * (x - 600)} y={640 + q * (y - 640) - Math.sin(q * 3.14) * 320} s={0.8} spin={q * 7} /> : null; })}
        <Tag t={c[6]} x={600} y={330} size={76} font="head" fill={SUN}>Half</Tag><Tag t={c[7]} x={1390} y={330} size={58} font="head">A piece of every boat</Tag></L>
    </Stage>
  );
};
export const HardWinter: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const h = R(f, c[8] + 6, 40);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])} x={shake(f, c[8], 16) + shake(f, c[9], 8)}>
      <L d={0}><Sky c={STORM} /><CloudBank y={90} c="#1F2748" lit="#55669A" seed="hw" flip r={180} v={1.4} /></L><L d={0}><Rain v={1.4} o={0.5} /></L>
      <L><Water y={620} a={26} sharp={0.6} n={2} c={["#4A6E92", "#2B4668"]} />{range(4).map((i) => <g key={i} transform={`translate(${980 + i * 260} ${720 + (i % 2) * 90 + osc(f + i * 11, 40, 30)}) rotate(${osc(f + i * 9, 40, 15)}) scale(.62)`}><Boat x={0} y={0} s={1} c={FLEET[i][0]} sail="#E8E2D6" /></g>)}<Water y={830} a={24} sharp={0.6} n={2} k0={5} c={["#2B4668", "#1C3150"]} /><Quay y={960} c="#5E5A7A" />
        <NoJar x={330} y={1000} s={1.15} n={Math.round(28 - h * 14)} /><Star who="young" x={760} y={1040} s={1.5} feel="wow" look={f > c[9] - 10 ? 0 : -0.8} talk={f > c[9] - 10} pose={{ l: [120, 40 + osc(f, 9, 10)], r: [120, 40 + osc(f, 9, 10)] }} />
        <Tag t={c[8] + 16} x={400} y={420} size={64} font="head" out={c[9] - 8}>Half gone?</Tag>{f > c[9] - 6 ? <Pop t={c[9] - 6} x={1290} y={330} r={5 + osc(f, 5, 1.6)}><Paper d="M-330 -120L-250 -90L-200 -150L-90 -110L0 -160L80 -110L210 -150L240 -90L340 -110L300 0L350 90L240 80L190 140L70 110L-20 160L-100 110L-210 140L-240 80L-340 100L-300 0Z" fill={RED} lift={14} dir={1} /><T size={112} font="head" fill="#fff">Sell it all!</T></Pop> : null}</L>
    </Stage>
  );
};
export const TiedUp: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const sp = R(f, c[12] - 16, 26), feed = Math.max(0, Math.sin(((f - c[11] + 20) / 34) * 3.14));
  return (
    <Stage z={kf(f, [0, c[12] - 10, dur], [1.02, 1.1, 1.02])} x={kf(f, [0, c[12] - 10, dur], [-60, -40, 50])}>
      <Room wall="#B5794E" floor="#6B4434" y={880} /><L><Paper d={rr(1240, 140, 580, 520, 18)} fill="#7B4A34" lift={14} dir={1} /><rect x={1270} y={170} width={520} height={460} fill={mix("#55648E", "#9ADCF0", sp)} /><clipPath id="tuw"><rect x={1270} y={170} width={520} height={460} /></clipPath><g clipPath="url(#tuw)">{sp < 0.5 ? range(18).map((i) => { const y = (rnd("ty" + i, 0, 480) + f * 14) % 480; return <path key={i} d={`M${1280 + rnd("tx" + i, 0, 500)} ${160 + y}l-9 34`} stroke="#DDE8FA" strokeWidth={5} opacity={0.6} />; }) : <circle cx={1690} cy={270} r={52} fill="#FFE08A" />}<path d="M1270 500H1790V640H1270Z" fill={mix("#33507A", "#4FA3B8", sp)} />{range(3).map((i) => <g key={i} transform={`translate(${1950 - sp * (560 - i * 170)} ${520 + (i % 2) * 40})`}><Boat x={0} y={0} s={0.36} c={FLEET[[0, 7, 3][i]][0]} sail="#FFF6E0" /></g>)}</g><path d="M1530 170V630M1270 400H1790" stroke="#7B4A34" strokeWidth={16} />
        <g><Paper d={rr(530, 330, 340, 700, 30)} fill="#8A5433" lift={10} dir={1} />{range(3).map((i) => <path key={i} d={`M${600 + i * 100} 350V700`} stroke="#6B3F28" strokeWidth={14} />)}<Star who="young" x={700} y={1020} s={1.55} feel={sp > 0.5 ? "joy" : feed > 0.6 ? "wow" : "grit"} look={0.8} pose={{ l: [12, 6], r: [12, 6] }} />{range(5).map((i) => <g key={i}><path d={`M560 ${716 + i * 36}Q700 ${744 + i * 36} 840 ${716 + i * 36}`} stroke="#D9B27A" strokeWidth={20} fill="none" strokeLinecap="round" /><path d={`M560 ${716 + i * 36}Q700 ${744 + i * 36} 840 ${716 + i * 36}`} stroke="#A87E48" strokeWidth={20} fill="none" strokeDasharray="5 17" /></g>)}<g transform="translate(700 822)"><path d="M0 0q-60 -50 -70 0q0 40 70 0q60 -50 70 0q0 40 -70 0M0 0l-34 70M0 0l34 70" stroke="#D9B27A" strokeWidth={15} fill="none" strokeLinecap="round" /></g></g>
        <Folk who="tam" x={1130} y={1030} s={1.5} feel="joy" look={-0.8} pose={{ l: [86 + feed * 14, 14], r: [40, 80] }} holdL={<g transform="rotate(4)"><path d="M10 0H-90" stroke="#C9D3E6" strokeWidth={13} strokeLinecap="round" /><ellipse cx={-104} cy={-2} rx={30} ry={15} fill="#C9D3E6" /><circle cx={-112} cy={-12} r={11} fill="#C8653D" /><circle cx={-96} cy={-14} r={11} fill="#A84B2C" /></g>} holdR={<g transform="translate(-6 0)"><Paper d="M-50 -10H50Q46 44 0 46Q-46 44 -50 -10Z" fill="#4FA3B8" lift={5} dir={1} />{range(5).map((i) => <circle key={i} cx={-32 + i * 16} cy={-14} r={11} fill={i % 2 ? "#C8653D" : "#A84B2C"} />)}</g>} />
        <Tag t={c[11]} x={1000} y={210} size={58} font="hand" out={c[12] - 10}>Beans until spring</Tag><Tag t={c[12]} x={760} y={200} size={64} font="head" fill={SUN}>They came back!</Tag></L>
    </Stage>
  );
};
export const AgainBell: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const no = f > c[16] - 6;
  return no ? (
    <Stage z={kf(f, [c[16] - 6, dur], [1.12, 1.24])} x={kf(f, [c[16] - 6, dur], [40, 70])}>
      <Moonlit lamps={1}><Paper d="M1420 1010V330H2300V1010Z" fill="#5B4A7E" lift={12} /><WallBell x={1640} y={440} s={1.35} off /><Star who="young" x={900} y={1030} s={1.75} feel="happy" look={0.7} talk={f < c[16] + 26} pose={{ l: [92, 14], r: [84, 60] }} holdL={<g transform="translate(-10 -20)"><Flame s={0.9} /></g>} /><Tag t={c[16] - 4} x={1300} y={230} size={76} font="head" fill="#FFF3DC">No, thank you.</Tag></Moonlit><L d={0}><Embers n={20} /></L>
    </Stage>
  ) : <MatchBell c={c} dur={dur} m={14} b={15} />;
};
export const LampLit: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const on = S(f, c[17] - 2, 12);
  return (
    <Stage z={kf(f, [0, dur], [1.2, 1.0])} y={kf(f, [0, dur], [60, 0])}>
      <Moonlit lamps={1} light={on}><StarNell x={1210} y={790} s={0.98} o={R(f, c[17] + 10, 30)} /><Glow x={560} y={620} r={900 * on} o={0.9} flicker />
        <g transform="translate(560 700)"><path d="M-90 -190V250" stroke="#262844" strokeWidth={18} strokeLinecap="round" /><path d="M-90 -190H10" stroke="#262844" strokeWidth={14} strokeLinecap="round" /><g transform="translate(0 -186)"><Lantern s={1.7} lit={on} /></g></g>
        <Star who="young" x={900} y={1030} s={1.55} feel="joy" look={on > 0.6 ? 0.8 : -0.8} pose={{ l: [on > 0.6 ? 30 : 100, 14], r: [24, 16] }} /><Folk who="tam" x={1690} y={1030} s={1.2} feel="joy" look={-0.7} pose={{ l: [110, 14], r: [30, 20] }} /><Glints t={c[17]} at={[[430, 480], [700, 560], [600, 860]]} s={1.3} /></Moonlit>
      <L d={0}><Embers n={Math.round(14 + on * 30)} /></L>
    </Stage>
  );
};
/** The Duke's window at the end, with the slippers on his feet. */
export const FoundThem: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.16, 1.0])}>
      <Room wall="#7A2F4E" floor="#5A3A42" y={870}><g>{[300, 1620].map((x) => <Paper key={x} d={`M${x - 100} 120H${x + 100}V480L${x} 410L${x - 100} 480Z`} fill={BRASS} lift={8} dir={1} />)}</g></Room>
      <L><Glow x={960} y={480} r={860} o={0.6} /><Folk who="duke" x={960} y={1000} s={1.9} feel="joy" look={0} pose={{ l: [30, 100], r: [104 + osc(f, 10, 10), 20] }} holdR={<g transform="translate(6 10) scale(.4)"><WallBellOnly /></g>} />
        {f > c[1] - 8 ? <><g transform={`translate(0 ${-Math.abs(osc(f, 16, 10))})`}><Slipper x={870} y={1012} s={1.05} flip /><Slipper x={1050} y={1012} s={1.05} /></g><Glints t={c[1] - 6} at={[[760, 950], [1160, 950]]} s={1.1} /><Tag t={c[1]} x={1440} y={760} size={56} font="hand" r={4}>Found them!</Tag></> : null}<WallBell x={330} y={600} s={1} ring={f > c[0] - 6 && f < c[0] + 40} /></L>
    </Stage>
  );
};
