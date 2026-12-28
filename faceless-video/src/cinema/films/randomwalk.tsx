import { useCurrentFrame } from "remotion";
import type { Film } from ".";
import type { SceneP } from "../Film";
import { Lantern, Star } from "../cast";
import { Burst, Cuts, Glints } from "../cuts";
import { Goat, GoatHead, wander } from "../goat";
import { Water } from "../harbor";
import { Big, L, Paper, Pop, R, S, Stage, T, Tag, kf, mix, osc, range, rnd, rr } from "../lib";
import { CloudBank, Glow, Rain, shake } from "../light";
import { Outfit, Person } from "../people";
import { Book, Coin, Hill, House, Room, Sky, Stack, Sun } from "../props";
import { Folk } from "../villagers";
import { DAY, TEAL } from "./commonsense-bay";
import { Lamproom } from "./ezra";
import { GOOD, PLUM, STORM, SUN } from "./intelligent-bay";
import { Notebook, Point, Steps } from "./psychology";
import { Night, RED } from "./psychology-bay";
import { AllOnLeft, AteIt, Bets, BigHill, CoatSleep, Detective, DrawAgain, EmptyPockets, Everything, FeetHill, GoatMap, Hush, InnWins, LeftRight, NobodySees, Scribble, Secret, Sideways, SignPost, Square, TopLantern, YearUp, slope } from "./randomwalk-bay";

/** A Random Walk Down Wall Street, told by Ezra. Bernard's own story is in randomwalk-bay.tsx. */
const malkiel: Outfit = { skin: "#EDBE9A", hair: "#6A4A34", style: "part", top: "#7A4A4E", wear: "suit", tie: SUN, legs: "#3A3048" };
const chartist: Outfit = { skin: "#F0C3A0", hair: "#3A2A28", style: "part", top: "#2F5F8E", wear: "suit", tie: RED, legs: "#27385F", stache: true };
const pro: Outfit = { skin: "#C98F66", hair: "#22161A", style: "short", top: "#33334E", wear: "suit", tie: TEAL, legs: "#2B2B42" };
const students: Outfit[] = [{ skin: "#8A5436", hair: "#22161A", style: "curly", top: "#E0932A", wear: "hoodie" }, { skin: "#F0C3A0", hair: "#B5533C", style: "bun", top: "#2E9A66", wear: "sweater" }, { skin: "#D9A077", hair: "#3A2A28", style: "bob", top: "#7C52D9", wear: "tee" }];
const holland: Outfit[] = [{ skin: "#F0C3A0", hair: "#C98F4A", style: "hat", top: "#33334E", wear: "coat" }, { skin: "#EDBE9A", hair: "#8A5433", style: "bun", top: "#7A2F6E", wear: "dress" }, { skin: "#E8B48C", hair: "#6A4A34", style: "hat", top: "#3E6E96", wear: "coat" }];
const Cover: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => <Book x={x} y={y} s={s} r={r} c="#2E7D5B" title="A Random Walk Down Wall Street" by="Burton G. Malkiel" art={<g transform="translate(0 40)"><path d="M-104 50L-80 20L-62 44L-36 -8L-14 18L10 -30L30 -6L56 -60L72 -36L104 -84" stroke="#F2C14A" strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>} />;
const RISE = wander(70, 24, 0, 9).map(([, y], i) => [i / 70, y] as [number, number]);
/** A price chart made of coin tosses, `q` of it drawn, in a w by h box. */
const Line: React.FC<{ q: number; w: number; h: number; c?: string; up?: number; sw?: number }> = ({ q, w, h, c = RED, up = 0.75, sw = 11 }) => <path d={"M" + RISE.slice(0, Math.max(2, Math.round(q * RISE.length))).map(([u, y]) => `${((u - 0.5) * w).toFixed(1)} ${(h * 0.34 - u * h * up + y * h * 0.0016).toFixed(1)}`).join("L")} stroke={c} strokeWidth={sw} fill="none" strokeLinejoin="round" strokeLinecap="round" />;
const Monkey: React.FC<{ x: number; y: number; s?: number; arm?: number }> = ({ x, y, s = 1, arm = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={110} ry={13} fill="#1a1030" opacity={0.2} /><path d={`M-50 -60Q-160 -40 -150 ${-150 + osc(f, 50, 14)}Q-140 -200 -100 -170`} stroke="#7A4A30" strokeWidth={18} fill="none" strokeLinecap="round" /><path d="M-34 -50Q-60 -10 -70 0M34 -50Q60 -10 70 0" stroke="#7A4A30" strokeWidth={32} strokeLinecap="round" /><Paper d="M-66 -40Q-80 -180 0 -186Q80 -180 66 -40Q0 -6 -66 -40Z" fill="#8A5636" lift={7} dir={1} /><ellipse cy={-90} rx={40} ry={50} fill="#E6B98A" /><path d="M-54 -150Q-110 -120 -96 -66" stroke="#7A4A30" strokeWidth={26} fill="none" strokeLinecap="round" />
      <g transform={`translate(54 -152) rotate(${-120 + arm * 130})`}><path d="M0 0Q50 20 100 0" stroke="#7A4A30" strokeWidth={26} fill="none" strokeLinecap="round" />{arm < 0.6 ? <g transform="translate(108 0) rotate(90)"><path d="M-46 0H30" stroke="#D9CBB4" strokeWidth={9} /><path d="M30 0H54" stroke="#4A3B45" strokeWidth={5} /><path d="M-46 0l-22 -14v28z" fill={RED} /></g> : null}</g>
      <g transform={`translate(0 ${-236 + osc(f, 40, 4)})`}><circle cx={-74} cy={-4} r={26} fill="#8A5636" /><circle cx={74} cy={-4} r={26} fill="#8A5636" /><circle cx={-74} cy={-4} r={14} fill="#E6B98A" /><circle cx={74} cy={-4} r={14} fill="#E6B98A" /><Paper d="M-70 0Q-72 -76 0 -78Q72 -76 70 0Q60 66 0 68Q-60 66 -70 0Z" fill="#8A5636" lift={5} dir={1} /><ellipse cy={24} rx={50} ry={38} fill="#E6B98A" /><path d="M-26 34Q0 58 26 34" stroke="#7A4A30" strokeWidth={6} fill="none" strokeLinecap="round" /><Paper d="M-74 -34Q0 -48 74 -34V4Q0 -10 -74 4Z" fill={RED} lift={3} dir={1} /><path d="M72 -28L120 -52L108 -18L124 8L70 -6Z" fill="#B8322A" /></g></g>
  );
};

/* ================= 4. the book that explained my goat ================= */
const Fireside: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const up = S(f, c[1] - 24, 12);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.02, 1.1, 1.2])} x={kf(f, [0, c[1], dur], [60, 0, -40])} y={kf(f, [0, dur], [10, 40])}>
      <Lamproom warm={1.05}><L><Star who="otto" x={400} y={985} s={0.95} feel={f > c[1] ? "happy" : "calm"} look={0.9} /><g transform="translate(1660 560)"><path d="M0 -900V0" stroke="#8a5a2a" strokeWidth={6} /><Lantern s={1.35} lit={S(f, c[0] - 4)} /></g><Glow x={1660} y={640} r={420} o={0.6 * S(f, c[0] - 4)} flicker />
        <Star who="ezra" x={840} y={995} s={1.6} feel="happy" talk={f < dur - 20} look={0.6} pose={{ l: [28, 40], r: [24 + up * 74, 20 + up * 24] }} />{up > 0.02 ? <><Glow x={1220} y={600} r={420 * up} o={0.6} /><Cover x={1220} y={640 + (1 - up) * 120} s={0.84 * up} r={5} /><Glints t={c[1]} at={[[1050, 460], [1400, 500], [1380, 800]]} /></> : null}</L></Lamproom>
    </Stage>
  );
};
const Darts: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const hits: [number, number][] = [[1130, 520], [1420, 600], [1270, 330], [1580, 400]];
  const at = (i: number) => c[4] - 8 + i * 15;
  const k = range(4).reduce((m, i) => Math.max(m, f > at(i) - 9 && f < at(i) + 5 ? 1 : 0), 0);
  return (
    <Stage z={kf(f, [0, c[4], dur], [1.0, 1.05, 1.12])} x={kf(f, [0, dur], [-10, 40])}>
      <Room wall="#3F6A6E" floor="#6B4632" y={900} /><L><Glow x={1300} y={440} r={760} o={0.5} /><Paper d={rr(960, 130, 760, 620, 10)} fill="#F6EEDC" lift={16} dir={1} /><T x={1340} y={196} size={62} font="head" fill="#33264F">Share prices</T><path d="M1000 240H1680" stroke="#33264F" strokeWidth={6} />{range(52).map((i) => { const x = 1010 + (i % 4) * 172, y = 280 + Math.floor(i / 4) * 34; return <g key={i} opacity={0.6}><rect x={x} y={y} width={rnd("nm" + i, 50, 96)} height={9} rx={4} fill="#6A5B7A" /><rect x={x + 112} y={y} width={36} height={9} rx={4} fill={rnd("ud" + i) > 0.5 ? GOOD : RED} /></g>; })}
        <Monkey x={500} y={1030} s={1.75} arm={k} />{hits.map(([x, y], i) => { const q = R(f, at(i) - 5, 7, (v) => v); return q <= 0 ? null : <g key={i} transform={`translate(${720 + (x - 720) * q} ${640 + (y - 640) * q}) rotate(${Math.atan2(y - 640, x - 720) * 57.3 + (q >= 1 ? osc(f, 3, 6) * Math.exp(-(f - at(i)) / 8) : 0)}) scale(1.6)`}><path d="M-90 0H-14" stroke="#D9CBB4" strokeWidth={10} /><path d="M-14 0H4" stroke="#4A3B45" strokeWidth={5} /><path d="M-90 0l-26 -17v34z" fill={RED} /></g>; })}
        <Tag t={c[2]} x={460} y={190} size={76} font="head" fill={SUN}>1973</Tag><Tag t={c[5]} x={1340} y={830} size={58} font="head">As good as the experts?</Tag></L>
    </Stage>
  );
};
const NeverMet: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const m = S(f, c[6] + 14, 12);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])}>
      <L d={0}><Sky c={DAY} /></L><L d={0.4}><Hill y={720} amp={50} c="#A9D6B0" seed="nm" trees="round" tc="#7FBE8E" ts={0.45} /></L><L><Paper d="M-300 1400V910Q960 850 2300 910V1400Z" fill="#7FB86E" lift={12} /><Person o={malkiel} x={600} y={1030} s={1.6} mood="happy" look={0.8} pose={{ l: [24, 14], r: [84 + osc(f, 12, 6), 30] }} /><Goat x={1330} y={1040} s={1.7} flip chew /><Tag t={c[6] - 40} x={600} y={200} size={54} font="head">Burton Malkiel</Tag><Tag t={c[6]} x={1300} y={300} size={54} font="head" fill={SUN}>Bernard</Tag>{m > 0 ? <T x={950} y={330} size={130 * m} font="hand" fill={RED}>?!</T> : null}</L>
    </Stage>
  );
};

/* ================= 5. no memory ================= */
const NextStep: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const w: [number, number][] = [[240, 860], [430, 700], [640, 800], [800, 590], [1010, 690], [1150, 860]];
  const q = Math.min(5, Math.floor(R(f, 0, c[1] - 6, (x) => x) * 5.99)), at = w[q];
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])} x={kf(f, [0, dur], [-30, 40])}>
      <L d={0}><rect x={-300} y={-300} width={2600} height={1800} fill="#7FB86E" /></L><L>{range(44).map((i) => <path key={i} d={`M${rnd("nx" + i, -60, 1980)} ${rnd("ny" + i, 60, 1060)}q-5 -20 -12 -28m12 28q4 -24 11 -32`} stroke="#63A05A" strokeWidth={7} fill="none" strokeLinecap="round" />)}
        {w.slice(0, q + 1).map(([x, y], i) => <g key={i} opacity={f > c[1] - 4 && i < q ? 1 - R(f, c[1] - 4 + i * 5, 14) : 1}>{i ? <path d={`M${w[i - 1][0]} ${w[i - 1][1]}L${x} ${y}`} stroke="#FFF3DC" strokeWidth={14} strokeDasharray="4 26" strokeLinecap="round" /> : null}<path d={`M${x - 16} ${y}q-6 -30 8 -34q12 6 6 34zM${x + 4} ${y}q-4 -30 10 -34q14 6 4 34z`} fill="#4A3B45" /></g>)}
        <Goat x={at[0]} y={at[1] + 40} s={1.05} walk={q < 5 ? 2 : 0} turn={q < 5 ? 0 : osc(f, 40, 1)} />{f > c[1] - 4 ? range(5).map((i) => <g key={i} transform={`rotate(${-70 + i * 35} ${at[0]} ${at[1] - 90}) translate(${at[0] + 240} ${at[1] - 90}) scale(${S(f, c[1] - 2 + i * 4, 9)})`}><path d="M0 0H130M90 -40L134 0L90 40" stroke={SUN} strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>) : null}
        <Tag t={c[0]} x={1330} y={190} size={72} font="head">A random walk</Tag><Tag t={c[1]} x={1330} y={320} size={54} font="hand" fill="#FFF3DC">It does not remember</Tag></L>
    </Stage>
  );
};
const YesterdayTmr: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])} x={kf(f, [0, dur], [-30, 40])}>
      <Room wall="#4A3F7A" floor="#5B3E38" y={920} /><L><Glow x={760} y={440} r={700} o={0.5} /><Paper d={rr(250, 150, 1420, 640, 20)} fill="#22304F" lift={16} dir={1} />{range(5).map((i) => <path key={i} d={`M290 ${250 + i * 120}H1630`} stroke="#fff" strokeWidth={3} opacity={0.12} />)}<g transform="translate(740 440)"><Line q={R(f, 0, c[2], (x) => x)} w={600} h={560} c="#8FD0E4" sw={13} /></g><path d="M1080 190V750" stroke="#FFF3DC" strokeWidth={6} strokeDasharray="18 16" />
        <g opacity={R(f, c[2] + 10, 18)}><Glow x={1370} y={440} r={300} c="#BFD4FF" o={0.5} /><T x={1370} y={460} size={300} font="head" fill={SUN}>?</T></g><T x={680} y={725} size={50} font="head" fill="#FFF3DC">Yesterday</T><T x={1370} y={725} size={50} font="head" fill="#FFF3DC">Tomorrow</T><Star who="otto" x={1700} y={1050} s={1.1} feel="wow" look={-0.8} /><Star who="young" x={210} y={1060} s={1.3} feel="grit" look={0.7} pose={{ l: [24, 14], r: [100, 20] }} /></L>
    </Stage>
  );
};
const NewsBox: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const o = S(f, c[5] - 4, 10), a = f > c[6] - 40;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])}>
      <Square sky={DAY} fx={1660} fs={0.5}>{!a ? <><Person o={students[0]} x={500} y={1030} s={1.45} mood={o > 0.4 ? "wow" : "happy"} look={0.8} pose={o > 0.4 ? { l: [120, 40], r: [110, 40] } : { l: [40, 60], r: [70, 60] }} /><g transform="translate(1040 1010)"><Paper d="M-190 -290H190V0H-190Z" fill="#7C52D9" lift={14} dir={1} /><rect x={-30} y={-290} width={60} height={290} fill={SUN} /><g transform={`translate(-200 -290) rotate(${-o * 70})`}><Paper d="M-10 0V-70H420V0Z" fill="#8F68E6" lift={8} dir={1} /></g></g>
            {o > 0 ? <g transform={`translate(1040 ${720 - o * 330}) rotate(${-6 + osc(f, 40, 3)}) scale(${o})`}><Glow x={0} y={0} r={340} o={0.8} /><Paper d={rr(-240, -150, 480, 300, 8)} fill="#F6EEDC" lift={12} dir={1} /><T y={-90} size={62} font="head" fill="#33264F">Breaking news!</T><path d="M-200 -46H200M-200 0H60M-200 40H20M-200 80H60" stroke="#8A7A9A" strokeWidth={12} strokeLinecap="round" /><circle cx={140} cy={40} r={56} fill={SUN} /><T x={140} y={44} size={90} font="head" fill={RED}>!</T></g> : null}<Tag t={c[3]} x={440} y={210} size={70} font="hand">But why?</Tag></>
          : <>{students.concat(chartist).map((p, i) => <Person key={i} o={p} x={240 + i * 260} y={1030} s={1.2} mood="happy" look={0.6} pose={{ l: [50, 90], r: [50, 90] }} holdR={<g transform="rotate(-10)"><Paper d={rr(-60, -50, 120, 92, 5)} fill="#F6EEDC" lift={4} dir={1} /><path d="M-44 -28H44M-44 -6H44M-44 14H20" stroke="#8A7A9A" strokeWidth={7} /></g>} />)}<Pop t={c[6] - 14} x={1500} y={440} r={6}><Paper d="M-190 -110H110L210 0L110 110H-190Q-210 0 -190 -110Z" fill={SUN} lift={13} dir={1} /><circle cx={130} r={18} fill="#6B4632" /><T x={-36} y={-24} size={54} font="head" fill="#3E2350">Price</T><T x={-36} y={44} size={42} font="hand" fill="#3E2350">it knows already</T></Pop><Tag t={c[6] - 34} x={620} y={220} size={62} font="head">Everybody knows it</Tag></>}</Square>
    </Stage>
  );
};
const Fog: React.FC<SceneP> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.12])} x={kf(f, [0, dur], [0, 50])}>
      <L d={0}><Sky c={["#6A7FB8", "#B9C6E0", "#F6E6D0"]} /></L><L><Paper d="M-300 1400V960H2300V1400Z" fill="#6FA864" lift={12} />{range(9).map((i) => <Paper key={i} d={`M${-60 + i * 130} ${980 + (i % 2) * 8}h96v30h-96z`} fill="#E9D3A8" lift={4} dir={1} />)}<Star who="young" x={560} y={1010} s={1.6} feel="calm" look={0.9} pose={{ l: [24, 14], r: [100, 90] }} />{range(9).map((i) => <Glow key={i} x={1180 + (i % 3) * 280 + osc(f + i * 20, 120, 40)} y={330 + Math.floor(i / 3) * 260} r={380} c="#fff" o={0.75} />)}<g transform={`translate(1450 ${600 + osc(f, 70, 8)})`}><path d="M-10 -100V260" stroke="#8A5433" strokeWidth={22} strokeLinecap="round" opacity={0.7} /><Paper d={rr(-210, -110, 420, 180, 12)} fill="#FFF9EA" lift={11} dir={1} /><T y={-52} size={64} font="head" fill="#33264F">Tomorrow</T><T y={22} size={46} font="hand" fill={RED}>not built yet</T></g></L>
    </Stage>
  );
};

/* ================= 6. the coin ================= */
const Shapes: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.1, 1.0])}>
      <Room wall="#7A3F5E" floor="#4A2C38" y={920} /><L><Glow x={1150} y={420} r={800} o={0.6} /><Paper d={rr(640, 120, 1080, 680, 14)} fill="#FFF9EA" lift={16} dir={1} />{range(9).map((i) => <path key={i} d={`M660 ${190 + i * 68}H1700`} stroke="#BFD4E8" strokeWidth={3} />)}<path d="M700 700L790 600L850 640L930 360L990 440L1060 260L1130 430L1190 350L1270 620L1350 560L1460 330L1530 420L1640 210" stroke="#33264F" strokeWidth={12} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M880 660Q850 240 1060 190Q1280 220 1290 660" stroke={RED} strokeWidth={12} fill="none" strokeLinecap="round" strokeDasharray={1400} strokeDashoffset={1400 * (1 - R(f, c[0], 34))} /><Tag t={c[0] + 26} x={1080} y={720} size={52} font="hand" fill={SUN}>A head! And shoulders!</Tag><Star who="young" x={390} y={1040} s={1.65} feel="joy" look={0.8} pose={{ l: [24, 100], r: [104 + osc(f, 10, 8), 20] }} /></L>
    </Stage>
  );
};
const TossChart: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, c[1] + 10, dur - c[1] - 16, (x) => x);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])} x={kf(f, [0, dur], [-20, 30])}>
      <Room wall="#355F55" floor="#7B4A34" y={900} /><L><Glow x={1100} y={400} r={780} o={0.5} /><Paper d={rr(660, 100, 1080, 640, 16)} fill="#2B4A44" lift={16} dir={1} /><path d="M720 150V680H1690" stroke="#FFF3DC" strokeWidth={9} fill="none" strokeLinecap="round" /><g transform="translate(1200 420)"><Line q={q} w={900} h={500} c={SUN} sw={14} /></g>
        <Person o={malkiel} x={400} y={1010} s={1.55} mood="happy" look={0.8} talk pose={{ l: [24, 100], r: [96, 20] }} />{students.map((s, i) => <Person key={i} o={s} x={860 + i * 340} y={1120} s={1.25} mood="happy" look={-0.2 + i * 0.1} pose={{ l: [30, 60], r: [70, 80] }} />)}{students.map((_, i) => { const u = ((f + i * 13) % 40) / 40; return <Coin key={i} x={950 + i * 340} y={840 - Math.sin(u * 3.14) * 300} s={1.05} spin={u * 6} />; })}
        <Tag t={c[2]} x={870} y={250} size={60} font="head" fill={GOOD} ink="#fff">Heads: up</Tag><Tag t={c[3]} x={1500} y={600} size={60} font="head" fill={RED} ink="#fff">Tails: down</Tag></L>
    </Stage>
  );
};
const BuyNow: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const h = f > c[5] - 6;
  return (
    <Stage z={kf(f, [0, c[5], dur], [1.0, 1.06, 1.16])} x={h ? shake(f, c[5], 8) : 0}>
      <Room wall="#2F4A72" floor="#4A3240" y={910} /><L><Glow x={960} y={420} r={840} o={0.6} />{h ? <Burst x={1370} y={600} q={R(f, c[5] - 4, 30)} c="#FFE27A" n={26} s={3} /> : null}<Person o={malkiel} x={470} y={1040} s={1.6} mood="calm" look={0.8} pose={{ l: [24, 14], r: [84, 14] }} /><g transform={`translate(860 520) rotate(${osc(f, 60, 1.4)})`}><Paper d={rr(-230, -170, 460, 340, 8)} fill="#FFF9EA" lift={12} dir={1} /><Line q={1} w={390} h={270} c="#33264F" sw={9} /></g>
        <Person o={chartist} x={1370} y={1040 - (h ? Math.abs(osc(f, 9, 26)) : 0)} s={1.65} mood={h ? "happy" : "wow"} look={-0.8} talk pose={h ? { l: [140 + osc(f, 8, 12), 20], r: [140 - osc(f, 8, 12), 20] } : { l: [70, 40], r: [24, 90] }} /><Tag t={c[4]} x={1370} y={170} size={54} font="head" out={c[5] - 6}>The chart expert</Tag><Tag t={c[5]} x={1370} y={180} size={92} font="head" fill={RED} ink="#fff">Buy! Now!</Tag><Tag t={c[6] - 20} x={880} y={800} size={60} font="hand" fill="#FFF3DC">Which company?</Tag></L>
    </Stage>
  );
};
const ItWasACoin: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, 0, Math.max(8, c[7]), (x) => x);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])} x={shake(f, c[7], 6)}>
      <L d={0}><rect x={-300} y={-300} width={2600} height={1800} fill="#2B2350" /></L><L><Glow x={960} y={560} r={860} o={0.95} /><ellipse cx={960} cy={940} rx={360} ry={30} fill="#1a1030" opacity={0.4} /><Coin x={960} y={kf(q, [0, 1], [120, 600])} s={7} spin={(1 - q) * 6} /><Burst x={960} y={600} q={R(f, c[7], 26)} c="#FFE27A" n={30} s={3} /><Tag t={c[7] + 12} x={960} y={180} size={76} font="hand">Heads or Tails Ltd.</Tag></L>
    </Stage>
  );
};
const CloudFaces: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = S(f, c[8] - 6, 14);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])} y={kf(f, [0, dur], [-30, 10])}>
      <L d={0}><Sky c={["#3A8FD8", "#8FD0E4", "#FFF0C8"]} /></L><L d={0.3}><g transform={`translate(${620 + osc(f, 160, 20)} 340)`}>{[[-150, 30, 110], [-60, -50, 130], [70, -40, 140], [170, 30, 100], [10, 50, 150]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" />)}<g opacity={g} fill="none" stroke="#7FA8C8" strokeWidth={13} strokeLinecap="round"><path d="M-90 -20q30 -30 60 0M40 -20q30 -30 60 0M-70 70Q10 140 90 70M4 0L-10 40H20" /></g></g><g transform={`translate(${1370 + osc(f, 140, 24)} 300)`}>{[[-140, 20, 80], [-50, -10, 104], [70, 0, 100], [150, 20, 74]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" />)}<g opacity={g}><path d="M-120 -40Q-170 -120 -200 -110Q-190 -70 -150 -30ZM120 -40Q170 -120 200 -110Q190 -70 150 -30Z" fill="#fff" /><circle cx={-50} cy={0} r={13} fill="#7FA8C8" /><circle cx={50} cy={0} r={13} fill="#7FA8C8" /><ellipse cy={56} rx={44} ry={26} fill="none" stroke="#7FA8C8" strokeWidth={11} /></g></g></L>
      <L><Paper d="M-300 1400V960Q960 860 2300 960V1400Z" fill="#7FB86E" lift={12} /><Star who="boy" x={760} y={960} s={1.4} feel="wow" look={-0.2} pose={{ l: [60, 20], r: [130, 14] }} /><Star who="nell" x={1080} y={970} s={1.4} feel="happy" look={-0.4} pose={{ l: [70, 40], r: [24, 14] }} /><Tag t={c[9]} x={1480} y={700} size={56} font="head">Just being human</Tag></L>
    </Stage>
  );
};

/* ================= 7. rock and air ================= */
const Tulip: React.FC<{ x: number; y: number; s?: number; c?: string; droop?: number }> = ({ x, y, s = 1, c = RED, droop = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0Q-60 -60 -70 -150Q-20 -110 0 -40Q20 -110 70 -150Q60 -60 0 0Z" fill="#3F9A5A" /><g transform={`rotate(${droop * 74} 0 -60)`}><path d="M0 0V-220" stroke="#3F9A5A" strokeWidth={14} strokeLinecap="round" /><g transform="translate(0 -210)"><Paper d="M-60 -110Q-34 -90 -30 -70Q-20 -110 0 -130Q20 -110 30 -70Q34 -90 60 -110Q80 -10 0 20Q-80 -10 -60 -110Z" fill={c} lift={6} dir={1} /><path d="M-34 -60Q-30 -10 -8 10M20 -90Q10 -40 16 6M44 -70Q40 -30 30 -6" stroke="#FFF3DC" strokeWidth={9} fill="none" strokeLinecap="round" /></g></g></g>;
const AirCastle: React.FC<{ s?: number; fall?: number }> = ({ s = 1, fall = 0 }) => <g transform={`scale(${s})`}>{[[-180, 0, 90], [-60, 20, 120], [80, 14, 116], [190, 0, 84]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y + 20} r={r * (1 - fall)} fill="#fff" />)}{[[-130, -40, 100, 200], [0, -40, 140, 300], [130, -40, 100, 220]].map(([x, y, w, h], i) => <g key={i} transform={`translate(${x + fall * (i - 1) * 120} ${y + fall * 240}) rotate(${fall * (i - 1) * 50 + fall * 14})`}><Paper d={`M${-w / 2} 0V${-h}h${w / 5}v24h${w / 5}v-24h${w / 5}v24h${w / 5}v-24h${w / 5}V0Z`} fill={["#F0A8C0", "#F7C8D6", "#E88AAE"][i]} lift={8} dir={1} /><path d={`M0 ${-h}v-70`} stroke="#7B4A34" strokeWidth={7} /><path d={`M3 ${-h - 70}l56 18l-56 18z`} fill={SUN} /><rect x={-14} y={-h * 0.6} width={28} height={46} rx={14} fill={PLUM} /></g>)}</g>;
const TwoCastles: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const r = f > c[1] - 14, a = S(f, c[3] - 10, 14);
  return (
    <Stage z={kf(f, [0, c[3] - 20, dur], [1.0, 1.02, 1.0])} x={kf(f, [0, c[3] - 30, c[3], dur], [-60, -50, 50, 60])}>
      <L d={0}><Sky c={["#4A7FC8", "#A8D8EA", "#FFEBC0"]} /></L><L d={0.1}><Sun x={960} y={190} r={80} rays /></L><L><Water y={940} />{r ? <g transform={`translate(520 ${980 + (1 - S(f, c[1] - 12, 12)) * 200})`}><Paper d="M-330 100L-280 -60L-150 -160H160L290 -40L350 100Z" fill="#6E6684" lift={12} dir={1} /><path d="M-150 -160L-110 -40M60 -160L110 0" stroke="#564E6C" strokeWidth={9} /><House x={0} y={-156} s={1.15} lit={0.4} smoke /></g> : null}
        {f > c[2] - 10 ? range(5).map((i) => <Pop key={i} t={c[2] - 10 + i * 6} x={300 + i * 110} y={420 - (i % 2) * 20}><Coin s={0.9} /></Pop>) : null}{a > 0 ? <g transform={`translate(1380 ${540 + osc(f, 80, 14)}) scale(${a})`}><Glow x={0} y={-60} r={440} c="#FFD0E0" o={0.8} /><AirCastle /></g> : null}
        {f > c[4] - 14 ? range(6).map((i) => <Person key={i} o={[...holland, ...students][i]} x={1110 + i * 110} y={1090} s={0.8} mood="wow" pose={{ l: [140 + osc(f + i * 7, 14, 10), 14], r: [140 - osc(f + i * 5, 14, 10), 14] }} />) : null}
        <Tag t={c[0]} x={960} y={330} size={64} font="hand" out={c[1] - 8}>Two answers</Tag>{f < c[1] - 14 ? <Pop t={6} x={960} y={620} r={-3}><Paper d={rr(-330, -200, 660, 400, 14)} fill="#FFF9EA" lift={16} dir={1} /><path d={rr(-300, -170, 600, 340, 8)} fill="none" stroke={GOOD} strokeWidth={10} /><T y={-90} size={72} font="head" fill="#33264F">One share</T><T y={60} size={150} font="head" fill={RED}>= ?</T></Pop> : null}<Tag t={c[1]} x={520} y={250} size={60} font="head">A house on rock</Tag><Tag t={c[3]} x={1380} y={130} size={60} font="head" fill="#F7C8D6">A castle in the air</Tag></L>
    </Stage>
  );
};
const Mill: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><Paper d="M-90 0L-60 -260H60L90 0Z" fill="#A5543F" lift={9} dir={1} /><Paper d="M-76 -254L0 -330L76 -254Z" fill="#4A3B45" lift={6} dir={1} /><rect x={-20} y={-70} width={40} height={70} rx={20} fill="#4A3B45" /><g transform={`translate(0 -250) rotate(${f * 1.1})`}>{range(4).map((i) => <g key={i} transform={`rotate(${i * 90})`}><path d="M0 0V-230" stroke="#6B4632" strokeWidth={11} /><Paper d="M4 -230H58V-50H4Z" fill="#F6EEDC" lift={3} dir={1} /></g>)}<circle r={18} fill="#6B4632" /></g></g>; };
const TulipHouse: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const h = S(f, c[6] - 14, 12), end = f > c[8] - 30;
  const fall = R(f, c[9] - 4, 30, (x) => x * x);
  return (
    <Stage z={kf(f, [0, c[7], dur], [1.0, 1.06, 1.14])} x={shake(f, c[9] + 16, 14)}>
      <L d={0}><Sky c={end ? ["#3E4668", "#7F88A8", "#D8C8C0"] : ["#6FB3E0", "#CFEAF0", "#FFF0D0"]} /></L><L d={0.4}><Mill x={300} y={840} s={1.1} /><Mill x={1690} y={830} s={0.8} /></L><L>{range(5).map((r) => <g key={r}><rect x={-300} y={840 + r * 60} width={2600} height={64} fill={["#5B9A56", "#4F8B4C"][r % 2]} />{range(30).map((i) => <circle key={i} cx={-60 + i * 72 + r * 26} cy={852 + r * 60} r={13 + r * 2} fill={[RED, SUN, "#E88AAE", "#7C52D9", "#F6EEDC"][r]} opacity={end ? 0.5 : 1} />)}</g>)}
        {!end ? <><g transform={`translate(0 ${-Math.max(0, h) * 0})`}><path d="M960 330V900" stroke="#7B4A34" strokeWidth={26} strokeLinecap="round" /><Paper d="M840 920H1080L1040 876H880Z" fill="#7B4A34" lift={8} dir={1} /><path d={`M600 ${350 + osc(f, 60, 6)}H1320`} stroke={SUN} strokeWidth={22} strokeLinecap="round" />{([-1, 1] as const).map((d) => <g key={d} transform={`translate(${960 + d * 350} 350)`}><path d="M0 0L-130 330M0 0L130 330" stroke={SUN} strokeWidth={7} /><Paper d="M-160 330H160Q130 400 0 402Q-130 400 -160 330Z" fill={SUN} lift={8} dir={1} /></g>)}</g><Tulip x={610} y={684} s={1.15} />{h > 0 ? <g transform={`translate(1310 684) scale(${h})`}><House x={0} y={0} s={0.95} lit={0.3} /></g> : null}<Tag t={c[5]} x={620} y={190} size={58} font="head">One rare bulb</Tag><Tag t={c[6]} x={1310} y={190} size={58} font="head">One house</Tag></>
          : <><Person o={holland[0]} x={520} y={1040} s={1.45} mood="sad" look={0.4} pose={{ l: [30, 14], r: [80, 20] }} /><Paper d={rr(700, 860, 460, 170, 10)} fill="#8A5433" lift={11} dir={1} />{range(4).map((i) => <Tulip key={i} x={760 + i * 112} y={864} s={0.62} c={[RED, SUN, "#E88AAE", "#7C52D9"][i]} droop={(i % 2 ? 1 : -1) * R(f, c[8] + i * 5, 24)} />)}<g transform={`translate(1440 ${470 + fall * 220})`}><AirCastle s={1.05} fall={fall} /></g><Tag t={c[7]} x={960} y={150} size={84} font="head" fill={SUN}>1637</Tag><Tag t={c[8]} x={600} y={330} size={62} font="hand" fill="#FFF3DC">Nobody?</Tag></>}</L>
    </Stage>
  );
};
const Wonder: React.FC<SceneP> = ({ c }) => {
  const f = useCurrentFrame();
  const n = f > c[11] - 14, t0 = n ? c[11] - 14 : 0, u = f - t0;
  const b = Math.min(1, u / 60) + 0.04 * osc(f, 20, 1);
  return (
    <Stage z={kf(u, [0, 120], [1.06, 1.0])}>
      <L d={0}><Sky c={n ? ["#2B2350", "#6A4F9E", "#F2A07A"] : ["#5A9AD0", "#BFE3EC", "#FFE6B8"]} /></L><L d={0.4}><Hill y={760} amp={60} c={n ? "#4A3F7A" : "#7FB88A"} seed="wd" /></L><L><Paper d="M-300 1400V900H2300V1400Z" fill={n ? "#33285C" : "#5B8F5A"} lift={12} />
        {!n ? <g transform={`translate(${200 + u * 4} 900)`}><path d="M-2000 6H3000" stroke="#4A3B45" strokeWidth={13} /><Paper d="M-190 -60V-190H70V-250H200V-60Z" fill={RED} lift={9} dir={1} /><rect x={96} y={-226} width={74} height={70} fill="#BFE3EC" /><Paper d="M-150 -190V-270H-168V-300H-92V-270H-110V-190Z" fill="#33264F" lift={5} dir={1} />{[-130, -20, 110].map((x) => <g key={x} transform={`translate(${x} -44) rotate(${f * 9})`}><circle r={48} fill="#33264F" /><circle r={36} fill="none" stroke={SUN} strokeWidth={7} /><path d="M-36 0H36M0 -36V36" stroke={SUN} strokeWidth={7} /></g>)}{range(4).map((i) => { const q = ((u + i * 11) % 44) / 44; return <circle key={i} cx={-130 - q * 260} cy={-310 - q * 150} r={26 + q * 60} fill="#fff" opacity={0.8 - q * 0.8} />; })}{range(2).map((i) => <g key={i} transform={`translate(${-420 - i * 300} 0)`}><Paper d="M-130 -60V-200H130V-60Z" fill={["#E0A83E", "#2E9A66"][i]} lift={8} dir={1} /><circle cx={-70} cy={-40} r={38} fill="#33264F" /><circle cx={70} cy={-40} r={38} fill="#33264F" /></g>)}</g>
          : <g transform="translate(560 880)"><Paper d={rr(-260, -400, 520, 340, 22)} fill="#D9CBB4" lift={12} dir={1} /><rect x={-216} y={-362} width={432} height={262} rx={12} fill="#1E4F6E" /><g transform="translate(0 -230)"><circle r={84} fill="none" stroke="#8FD0E4" strokeWidth={9} /><ellipse rx={38} ry={84} fill="none" stroke="#8FD0E4" strokeWidth={9} /><path d="M-84 0H84M-72 -44H72M-72 44H72" stroke="#8FD0E4" strokeWidth={9} /></g><Paper d="M-70 -60H70L110 0H-110Z" fill="#C2B49C" lift={6} dir={1} /></g>}
        <g transform={`translate(1390 ${640 - b * 180})`}><path d={`M0 200Q${osc(f, 50, 30)} 300 0 ${430 + b * 100}`} stroke="#fff" strokeWidth={6} fill="none" /><ellipse rx={90 + b * 130} ry={110 + b * 150} fill="#E88AAE" /><ellipse cx={-90 * b} cy={-150 * b} rx={26 + 20 * b} ry={40 + 24 * b} fill="#fff" opacity={0.5} /><T size={60 + b * 56} font="head" fill="#fff">Price</T></g><Tag t={n ? c[11] : c[10]} x={560} y={210} size={68} font="head">{n ? "The internet" : "Railways"}</Tag></L>
    </Stage>
  );
};

/* ================= 8. the experts ================= */
const Offices: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])} y={kf(f, [0, dur], [80, -20])}>
      <L d={0}><Sky c={["#27447E", "#6F9ACB", "#FFD9A8"]} /></L><L d={0.4}>{range(9).map((i) => <rect key={i} x={-80 + i * 240} y={330 + rnd("ob" + i, 0, 260)} width={190} height={900} fill="#5B7FB0" />)}</L>
      <L>{[[230, 560], [620, 760], [1300, 800], [1690, 600]].map(([x, h], i) => { const g = S(f, 4 + i * 7, 16); return <g key={i} transform={`translate(${x} ${1010 + (1 - g) * h})`}><Paper d={rr(-150, -h, 300, h + 200, 10)} fill={["#33506E", "#27385F", "#3E3560", "#2F5F6E"][i]} lift={12} dir={1} />{range(24).map((k) => <rect key={k} x={-118 + (k % 4) * 64} y={-h + 40 + Math.floor(k / 4) * 84} width={42} height={52} rx={4} fill={(k * 7 + i + Math.floor(f / 24)) % 5 < 3 ? "#FFE27A" : "#1E2A44"} />)}</g>; })}
        <Paper d="M-300 1400V1000H2300V1400Z" fill="#4A4F63" lift={8} />{[pro, chartist, { ...pro, skin: "#F0C3A0", hair: "#C98F4A", style: "bun" as const }].map((o, i) => <Person key={i} o={o} x={620 + i * 340} y={1070} s={1.35} mood="happy" look={i - 1} pose={{ l: [30, 70], r: [40, 70] }} />)}<Tag t={c[0] - 4} x={960} y={170} size={68} font="head">The professionals</Tag></L>
    </Stage>
  );
};
const NineOfTen: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, 0, c[3] + 6, (x) => x);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.06])}>
      <L d={0}><Sky c={["#3A8FD8", "#9ADCF0", "#FFF0B8"]} /></L><L><Paper d="M-300 1400V300H2300V1400Z" fill="#C8704A" lift={12} />{range(7).map((i) => <path key={i} d={`M-300 ${400 + i * 100}H2300`} stroke="#FFF3DC" strokeWidth={6} opacity={0.7} />)}<path d="M1560 300V1080" stroke="#fff" strokeWidth={24} strokeDasharray="30 30" />
        {range(10).map((i) => { const slow = i !== 3; const x = 180 + q * (slow ? 560 + ((i * 3) % 5) * 130 : 1510), y = 440 + i * 64; return <g key={i} transform={`translate(${x} ${y})`} opacity={f > c[3] - 4 && slow ? 0.75 : 1}><Person o={{ ...pro, tie: slow ? "#8A7A9A" : SUN, top: slow ? "#4A4F63" : "#27385F" }} x={0} y={0} s={0.42} mood={slow && f > c[3] ? "sad" : "calm"} pose={{ l: [40, 60], r: [40, 60], walk: q < 1 ? 2.4 : 0, lean: q < 1 ? 14 : 0 }} /></g>; })}
        <g transform={`translate(${180 + q * 1400} 1100)`}><Paper d="M-110 -40H110L84 30H-84Z" fill="#2E7D5B" lift={8} dir={1} /><circle cx={-54} cy={34} r={28} fill="#33264F" /><circle cx={54} cy={34} r={28} fill="#33264F" /><T y={-8} size={48} font="head" fill="#fff">Index</T></g>
        <Tag t={c[2] - 4} x={560} y={170} size={64} font="head">15 years</Tag><Tag t={c[3]} x={1180} y={170} size={76} font="head" fill={RED} ink="#fff">9 in 10 behind</Tag></L>
    </Stage>
  );
};
const WhichOne: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])}>
      <Room wall="#5B2F62" floor="#4A2C38" y={900} /><L><Glow x={960} y={430} r={800} o={0.6} />{range(5).map((i) => <g key={i}><Person o={{ ...pro, tie: [RED, SUN, TEAL, GOOD, "#E88AAE"][i] }} x={330 + i * 315} y={1040} s={1.4} mood="happy" pose={{ l: [30, 14], r: [30, 14] }} /><g transform={`translate(${330 + i * 315} ${620 + osc(f + i * 9, 50, 3)})`}><Paper d="M-86 -110Q0 -140 86 -110V60Q0 100 -86 60Z" fill="#F6EEDC" lift={8} dir={1} /><T size={110} font="head" fill={PLUM}>?</T></g></g>)}<Tag t={c[5]} x={960} y={190} size={68} font="head">One of them wins</Tag><g transform={`translate(${kf(f, [c[5], dur], [330, 1590])} 400)`}><path d="M0 -60V10M-26 -16L0 14L26 -16" stroke={SUN} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></L>
    </Stage>
  );
};
const EveryGuess: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const i2 = f > c[8] - 36;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])} x={kf(f, [0, c[8] - 40, dur], [-60, -20, 80])}>
      <Room wall="#7A4A4E" floor="#5A3A30" y={880} /><L><Glow x={1340} y={480} r={760} o={0.6} flicker />{[pro, chartist].map((o, i) => <Person key={i} o={o} x={300 + i * 330} y={1040} s={1.45} mood="calm" look={0.8} pose={{ l: [24, 100], r: [90 + osc(f + i * 14, 18, 10), 14] }} />)}<g><Folk who="inn" x={1420} y={940} s={1.6} feel={i2 ? "joy" : "happy"} look={-0.4} talk={i2} pose={i2 ? { l: [130, 30], r: [80, 60] } : { l: [70, 40], r: [60, 60] }} /></g><Paper d={rr(980, 830, 860, 260, 14)} fill="#8A5433" lift={12} dir={1} />{range(6).map((k) => <Stack key={k} x={1060 + k * 140} y={828} n={Math.round(3 + (f / dur) * [6, 8, 5, 4, 9, 6][k])} s={0.95} />)}
        {range(4).map((i) => { const u = ((f + i * 14) % 56) / 34; return u < 1 ? <Coin key={i} x={[420, 750][i % 2] + u * 560} y={720 - Math.sin(u * 3.14) * 260} s={0.9} spin={u * 7} /> : null; })}<Tag t={c[7]} x={520} y={240} size={62} font="head">Every guess: 1 coin</Tag><Tag t={c[8]} x={1400} y={180} size={62} font="hand" fill={SUN}>Hello again!</Tag></L>
    </Stage>
  );
};

/* ================= 9. chairs and umbrellas ================= */
const Beach: React.FC<{ rain: number; children?: React.ReactNode }> = ({ rain, children }) => (
  <><L d={0}><Sky c={[mix("#2FA0E0", "#3B4668", rain), mix("#A8E4F0", "#7F8CA8", rain), mix("#FFF0B8", "#B8BCC8", rain)]} /></L><L d={0.08}><Sun x={960} y={190 + rain * 900} r={92} rays={rain < 0.3} /></L>{rain > 0.4 ? <CloudBank y={60} c="#4A5270" seed="be" flip /> : null}
    <L d={0.7}><Water y={700} c={rain > 0.5 ? ["#4F6E96", "#344E74"] : ["#4FC3D0", "#2E9AB4"]} /></L><L><Paper d="M-300 1400V880Q500 800 960 830Q1500 800 2300 880V1400Z" fill={mix("#F6DDA0", "#B8A88A", rain)} lift={12} />{children}</L>{rain > 0.1 ? <L d={0}><Rain v={1} o={0.6 * rain} /></L> : null}</>
);
const Parasol: React.FC<{ x: number; y: number; s?: number; c: string; o?: number }> = ({ x, y, s = 1, c, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0V-250" stroke="#7B4A34" strokeWidth={12} strokeLinecap="round" />{o > 0.5 ? <><Paper d="M-150 -210Q-120 -330 0 -336Q120 -330 150 -210Q112 -236 75 -210Q38 -236 0 -210Q-38 -236 -75 -210Q-112 -236 -150 -210Z" fill={c} lift={8} dir={1} /><path d="M0 -336Q-60 -290 -75 -212M0 -336Q60 -290 75 -212" stroke="#fff" strokeWidth={7} fill="none" opacity={0.6} /></> : <Paper d="M-18 -60Q-30 -200 0 -330Q30 -200 18 -60Z" fill={c} lift={6} dir={1} />}</g>;
const Lounger: React.FC<{ x: number; y: number; s?: number; c: string }> = ({ x, y, s = 1, c }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-110 0L-60 -60M90 0L60 -60M-140 -150L-90 -56H110" stroke="#7B4A34" strokeWidth={13} strokeLinecap="round" fill="none" /><Paper d="M-156 -164L-128 -176L-76 -74H120V-52H-100Z" fill={c} lift={6} dir={1} /></g>;
const keeper: Outfit[] = [{ skin: "#C98F66", hair: "#F2C14A", style: "messy", top: "#E0932A", wear: "aloha", legs: "#F6EEDC" }, { skin: "#8A5436", hair: "#22161A", style: "bun", top: "#7C52D9", wear: "coat", legs: "#33264F" }];
const TwoShops: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const isl = f < c[1] - 34;
  if (isl) return (
    <Stage z={kf(f, [0, c[1] - 34], [1.0, 1.3])} y={kf(f, [0, c[1] - 34], [-20, 30])}>
      <L d={0}><Sky c={["#2FA0E0", "#A8E4F0", "#FFF0B8"]} /></L><L d={0.08}><Sun x={1480} y={230} r={92} rays /></L><L><Water y={640} /><Paper d="M480 800Q700 640 960 640Q1240 640 1450 800Q960 880 480 800Z" fill="#F6DDA0" lift={12} dir={1} /><Paper d="M680 700Q820 560 960 570Q1120 560 1250 700Q960 750 680 700Z" fill="#5BAF6A" lift={7} dir={1} />{[[820, 640, -8], [1090, 640, 10]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + osc(f + i * 20, 60, 2)})`}><path d="M0 0Q14 -110 0 -200" stroke="#8A5433" strokeWidth={18} fill="none" strokeLinecap="round" />{range(5).map((k) => <Paper key={k} d="M0 0Q60 -40 130 10Q60 0 0 0Z" fill="#2E9A5A" lift={4} dir={1} />).map((l, k) => <g key={k} transform={`translate(0 -200) rotate(${k * 72 - 20})`}>{l}</g>)}</g>)}<Parasol x={680} y={790} s={0.4} c={RED} /><Parasol x={1240} y={790} s={0.4} c="#7C52D9" /></L>
    </Stage>
  );
  const t = c[1] - 34;
  return (
    <Stage z={kf(f, [t, dur], [1.0, 1.06])} x={kf(f, [t, c[2] - 20, dur], [-50, 0, 50])}>
      <Beach rain={0}><Lounger x={300} y={1000} c={RED} /><Lounger x={800} y={1010} c={SUN} s={0.9} /><Person o={keeper[0]} x={560} y={1010} s={1.35} mood="happy" pose={{ l: [110, 20], r: [60, 40] }} /><Tag t={c[1]} x={560} y={250} size={64} font="head">Beach chairs</Tag>{f > c[2] - 16 ? <g><Person o={keeper[1]} x={1380} y={1010} s={1.35} mood="happy" pose={{ l: [40, 60], r: [100, 14] }} /><Parasol x={1130} y={1010} s={0.9} c="#7C52D9" /><Parasol x={1640} y={1010} s={0.9} c={TEAL} /><Tag t={c[2]} x={1380} y={250} size={64} font="head">Umbrellas</Tag></g> : null}</Beach>
    </Stage>
  );
};
const Seasons: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const r = R(f, c[4] - 26, 22);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.06])}>
      <Beach rain={r}><Lounger x={300} y={1000} c={RED} /><Person o={keeper[0]} x={560} y={1010} s={1.35} mood={r > 0.5 ? "sad" : "happy"} pose={r > 0.5 ? { l: [20, 14], r: [20, 14] } : { l: [130 + osc(f, 14, 10), 20], r: [130, 20] }} /><Person o={keeper[1]} x={1380} y={1010} s={1.35} mood={r > 0.5 ? "happy" : "sad"} pose={r > 0.5 ? { l: [130, 20], r: [130 + osc(f, 14, 10), 20] } : { l: [20, 14], r: [20, 14] }} /><Parasol x={1640} y={1010} s={0.9} c={TEAL} o={r} />
        {[[760, 1 - r, 12], [1130, r, 12]].map(([x, k, n], i) => <g key={i}><Stack x={x} y={935} n={Math.max(1, Math.round(n * k * R(f, i ? c[5] - 20 : c[3] - 10, 24)))} s={1.05} /><Stack x={x + 84} y={940} n={Math.max(1, Math.round(n * 0.7 * k * R(f, i ? c[5] - 14 : c[3] - 4, 24)))} s={1.05} /></g>)}<Tag t={c[3] - 6} x={620} y={240} size={62} font="head" out={c[4] - 20}>A sunny year</Tag><Tag t={c[4] - 6} x={1300} y={240} size={62} font="head" fill="#BFD4E8">A rainy year</Tag></Beach>
    </Stage>
  );
};
const OwnBoth: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, 0, c[7], (x) => x), b = S(f, c[6] - 6, 12);
  const wave = (d: number, a: number) => "M" + range(61).map((i) => `${460 + i * 20} ${(470 + d * Math.sin(i / 5) * a - i * 2.2).toFixed(1)}`).join("L");
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])}>
      <Room wall="#1F5F78" floor="#4A3240" y={900} /><L><Glow x={1060} y={430} r={800} o={0.5} /><Paper d={rr(400, 150, 1320, 600, 18)} fill="#FFF9EA" lift={16} dir={1} />{[[RED, 1], ["#7C52D9", -1]].map(([k, d], i) => <path key={i} d={wave(d as number, 150)} stroke={k as string} strokeWidth={b > 0.1 ? 8 : 13} opacity={b > 0.1 ? 0.35 : 1} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, q * 1.6)} />)}{b > 0 ? <path d={wave(1, 14)} stroke={GOOD} strokeWidth={24} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - R(f, c[6], 40)} /> : null}<g transform="translate(520 240) scale(.36)"><Lounger x={0} y={60} c={RED} s={1.4} /></g><g transform="translate(1600 360) scale(.4)"><Parasol x={0} y={0} c="#7C52D9" /></g>
        <Star who="young" x={215} y={1050} s={1.4} feel={b > 0.4 ? "joy" : "grit"} look={0.8} pose={{ l: [24, 14], r: [100, 20] }} /><Tag t={c[6]} x={1300} y={650} size={66} font="head" fill={GOOD} ink="#fff">Own both</Tag></L>
    </Stage>
  );
};
const AllFall: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const s = kf(f, [c[8] - 20, c[8], c[8] + 40, dur], [0.2, 1, 1, 0.7]);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])} x={shake(f, c[8], 14)}>
      <L d={0}><Sky c={STORM} /></L><L d={0}><rect x={-300} y={-300} width={2600} height={1700} fill="#fff" opacity={0.6 * Math.max(0, 1 - Math.abs(f - c[8]) / 5)} /></L><CloudBank y={40} c="#2B3050" seed="af" flip v={1} /><L><Water y={820} c={["#3F5C84", "#2A4064"]} />
        <g transform={`translate(960 ${850 + osc(f, 46, 26)}) rotate(${osc(f, 60, 5)})`}><Paper d="M-430 -20H430Q400 130 260 140H-260Q-400 130 -430 -20Z" fill="#8A5433" lift={12} dir={1} />{range(4).map((i) => <path key={i} d={`M${-215 + i * 143} -10V136`} stroke="#5E3522" strokeWidth={13} />)}<Lounger x={-300} y={-14} s={0.7} c={RED} /><Parasol x={-110} y={-14} s={0.75} c="#7C52D9" /><Star who="young" x={70} y={0} s={1.0} feel="grit" pose={{ l: [80, 20], r: [80, 20] }} shadow={false} /><Stack x={250} y={-16} n={6} s={0.9} /><Stack x={334} y={-16} n={4} s={0.9} /></g></L><L d={0}><Rain v={1.4} o={0.6 * s} /></L><L><Tag t={c[8] + 50} x={960} y={190} size={62} font="head">Many rooms. One leak won't sink it.</Tag></L>
    </Stage>
  );
};

/* ================= 10. a hundred a month ================= */
const Drip: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const T0 = [c[1] - 10, c[3] - 6, c[4] - 6];
  const pr = [10, 5, 10], n = [10, 20, 10], bx = [620, 1000, 1380], py = [330, 560, 330];
  const q = kf(f, [T0[0], c[2] - 14, c[2] + 14, c[4] - 30, c[4]], [0, 0.35, 1, 1, 2]);
  const px = 620 + Math.min(2, q) * 380, pyy = q < 1 ? 330 + q * 230 : 560 - (q - 1) * 230;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.06])} x={shake(f, c[2], 7)}>
      <Room wall="#2F3F78" floor="#4A3240" y={910} /><L><Glow x={1000} y={430} r={820} o={0.5} /><Paper d={rr(430, 90, 1300, 600, 18)} fill="#FFF9EA" lift={16} dir={1} /><path d={`M620 330L${q < 1 ? `${px} ${pyy}` : `1000 560L${px} ${pyy}`}`} stroke={RED} strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx={px} cy={pyy} r={20} fill={RED} />
        {T0.map((t, i) => f < t ? null : <g key={i}><Tag t={t} x={bx[i]} y={py[i] - 90} size={56} font="head" fill={i === 1 ? RED : SUN} ink={i === 1 ? "#fff" : undefined}>{`$${pr[i]}`}</Tag>{range(n[i]).map((k) => { const e = S(f, t + 8 + k * 2, 8); return <g key={k} transform={`translate(${bx[i] - 110 + (k % 5) * 55} ${905 - Math.floor(k / 5) * 54}) scale(${e})`}><Paper d={rr(-24, -24, 48, 48, 7)} fill={i === 1 ? GOOD : "#4F8FA8"} lift={4} dir={1} /><path d="M-11 6L-2 -8L4 2L12 -11" stroke="#fff" strokeWidth={6} fill="none" /></g>; })}<T x={bx[i]} y={645} size={48} font="head" fill="#33264F">{`${n[i]} shares`}</T></g>)}
        <Star who="young" x={220} y={1050} s={1.45} feel={f > c[2] - 6 && f < c[3] ? "wow" : "happy"} look={0.8} pose={{ l: [24, 14], r: [96, 20] }} />{range(3).map((i) => { const u = R(f, (i ? T0[i] : c[0]) - 8, 22, (x) => x); return u > 0 && u < 1 ? <Coin key={i} x={330 + u * (bx[i] - 330)} y={760 - Math.sin(u * 3.14) * 220} s={1.1} spin={u * 6} /> : null; })}<Tag t={c[0]} x={1330} y={200} size={60} font="head" out={c[2] - 10}>$100 every month</Tag></L>
    </Stage>
  );
};
const Forty: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])}>
      <Room wall="#1F6E5E" floor="#4A3240" y={910} /><L><Glow x={960} y={480} r={880} o={0.8} />{range(40).map((k) => <g key={k} transform={`translate(${640 + (k % 10) * 72} ${820 - Math.floor(k / 10) * 76}) scale(${S(f, k * 0.6, 8)})`}><Paper d={rr(-31, -31, 62, 62, 9)} fill={k % 10 > 2 && k % 10 < 8 ? GOOD : "#4F8FA8"} lift={5} dir={1} /><path d="M-14 8L-3 -10L5 3L15 -14" stroke="#fff" strokeWidth={8} fill="none" /></g>)}<Tag t={c[5]} x={960} y={210} size={92} font="head" fill={SUN}>40 shares</Tag><Tag t={c[6]} x={960} y={400} size={72} font="head">$7.50 each</Tag><Star who="young" x={350} y={1050} s={1.5} feel="joy" look={0.7} pose={{ l: [130, 20], r: [130 + osc(f, 14, 8), 20] }} /><Star who="otto" x={1620} y={1050} s={1.2} feel="joy" look={-0.7} /><Glints t={c[6]} at={[[620, 380], [1300, 380], [1420, 560]]} s={1.3} /></L>
    </Stage>
  );
};
const Balance: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const m = R(f, dur - 62, 34), a = 13 * (1 - m);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])}>
      <Lamproom warm={1.05}><L><Star who="ezra" x={420} y={1060} s={1.65} feel="calm" look={0.7} talk pose={{ l: [20, 12], r: [90, 30] }} shadow={false} /><g transform="translate(1240 0)"><path d="M0 330V930" stroke="#7B4A34" strokeWidth={26} strokeLinecap="round" /><Paper d="M-120 940H120L80 896H-80Z" fill="#7B4A34" lift={8} dir={1} /><g transform={`translate(0 340) rotate(${-a})`}><path d="M-350 0H350" stroke={SUN} strokeWidth={22} strokeLinecap="round" /></g>{([-1, 1] as const).map((d) => <g key={d} transform={`translate(${d * 340} ${340 - d * Math.sin(a / 57.3) * 340})`}><path d="M0 0L-120 240M0 0L120 240" stroke={SUN} strokeWidth={7} /><Paper d="M-150 240H150Q120 310 0 312Q-120 310 -150 240Z" fill={SUN} lift={8} dir={1} />{range(d < 0 ? 7 : 3).map((k) => { const go = d < 0 && k > 4; return go && m > 0.02 ? null : <Paper key={k} d={rr(-108 + (k % 3) * 74, 170 - Math.floor(k / 3) * 70, 66, 66, 8)} fill={d < 0 ? RED : "#4F8FA8"} lift={5} dir={1} />; })}{d > 0 && m > 0.95 ? range(2).map((k) => <Paper key={k} d={rr(-108 + k * 74, 100, 66, 66, 8)} fill="#4F8FA8" lift={5} dir={1} />) : null}</g>)}{m > 0.02 && m < 0.95 ? range(2).map((k) => <Paper key={k} d={rr(-340 + m * 660 + k * 74, 420 - Math.sin(m * 3.14) * 190, 66, 66, 8)} fill={RED} lift={7} dir={1} />) : null}</g><Tag t={c[7]} x={1240} y={170} size={64} font="head">Once a year</Tag></L></Lamproom>
    </Stage>
  );
};

/* ================= 12, 13. your turn and goodbye ================= */
const ICONS: React.ReactNode[] = [
  <g key="1"><Paper d="M-50 -30Q-60 60 0 62Q60 60 50 -30Z" fill="#8FD0E4" lift={5} dir={1} /><rect x={-54} y={-48} width={108} height={22} rx={9} fill="#7B4A34" /><Coin x={0} y={18} s={0.62} /></g>,
  <g key="2"><circle r={56} fill="#4FA3C8" /><path d="M-40 -24Q-10 -50 10 -30Q0 0 -26 0ZM6 6Q40 -10 46 14Q30 44 10 40Z" fill={GOOD} /><circle r={56} fill="none" stroke="#33264F" strokeWidth={7} /></g>,
  <g key="3"><Paper d={rr(-54, -48, 108, 100, 10)} fill="#FFF9EA" lift={5} dir={1} /><rect x={-54} y={-48} width={108} height={28} rx={8} fill={RED} /><Coin x={0} y={18} s={0.56} /></g>,
  <g key="4"><path d="M0 -50V50M-30 54H30M-56 -34H56" stroke="#7B4A34" strokeWidth={10} strokeLinecap="round" /><path d="M-80 20L-56 -30L-32 20ZM32 20L56 -30L80 20Z" fill={SUN} /></g>,
];
const STEPS: Steps = [["Keep some cash first", "for emergencies", ICONS[0]], ["One broad, cheap index fund", "home and abroad", ICONS[1]], ["The same amount monthly", "without you", ICONS[2]], ["One day a year: balance", "other days: leave it alone", ICONS[3]]];
const Fair: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = f > c[6] - 120, a = osc(f, 90, 5);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.1])}>
      {!g ? <Lamproom warm={1.05}><L><Star who="ezra" x={420} y={1080} s={1.75} feel="calm" look={0.7} talk pose={{ l: [20, 12], r: [84, 30] }} shadow={false} />{[pro, malkiel].map((o, i) => <g key={i}><Person o={o} x={1010 + i * 520} y={1010} s={1.4} mood="calm" look={i ? -0.9 : 0.9} talk pose={i ? { l: [90 + a * 2, 30], r: [24, 90] } : { l: [24, 90], r: [90 - a * 2, 30] }} /></g>)}<Tag t={c[5] + 30} x={1000} y={230} size={54} font="hand" r={-3}>It can be beaten!</Tag><Tag t={c[5] + 54} x={1500} y={330} size={54} font="hand" r={3}>Very, very rarely.</Tag></L></Lamproom>
        : <BigHill sky={DAY}><path d={`M260 ${slope(260) - 10}L1640 ${slope(1640) - 10}`} stroke="#F0DDB0" strokeWidth={26} strokeDasharray="4 40" strokeLinecap="round" /><Goat x={1330} y={slope(1330) + 24} s={1.05} chew turn={-0.6} /><Pop t={c[6] - 108} x={820} y={330} r={-4}><Paper d={rr(-170, -140, 340, 280, 14)} fill="#FFF9EA" lift={12} dir={1} /><rect x={-170} y={-140} width={340} height={72} rx={14} fill={RED} /><T y={44} size={150} font="head" fill="#33264F">?</T></Pop><Star who="young" x={400} y={1000} s={1.3} feel="calm" look={0.7} pose={{ l: [30, 100], r: [70, 100] }} />{f > c[6] - 60 ? <Pop t={c[6] - 60} x={620} y={800}><g><Paper d="M-70 -40Q-84 80 0 84Q84 80 70 -40Z" fill="#8FD0E4" lift={7} dir={1} /><rect x={-76} y={-62} width={152} height={28} rx={11} fill="#7B4A34" /><T y={26} size={44} font="head" fill="#1E4F6E">Soon</T></g></Pop> : null}</BigHill>}
    </Stage>
  );
};
const Portrait: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.16])} x={kf(f, [0, dur], [-10, 40])}>
      <Lamproom warm={1.1}><L><Glow x={1240} y={420} r={620} o={0.7} flicker /><g transform={`translate(1240 430) rotate(${osc(f, 160, 0.6)})`}><Paper d={rr(-270, -300, 540, 600, 14)} fill="#C98F3A" lift={16} dir={1} /><rect x={-226} y={-256} width={452} height={512} fill="#5FA6B8" /><path d="M-226 130Q0 60 226 130V256H-226Z" fill="#6FA864" /><g transform="translate(0 40) scale(1.35)"><path d="M-52 80Q-100 110 -110 160H110Q100 110 52 80Z" fill="#F6EEDF" /><GoatHead turn={-0.4} /></g><Paper d={rr(-120, 262, 240, 56, 8)} fill={SUN} lift={4} dir={1} /><T y={292} size={40} font="head" fill="#3E2350">Bernard</T></g>
        <Star who="ezra" x={600} y={1040} s={1.6} feel="happy" look={0.7} talk pose={{ l: [24, 40], r: [70, 60] }} />{f > c[1] - 16 ? <Pop t={c[1] - 16} x={880} y={760} r={-5}><GoatMap s={0.5} bite /></Pop> : null}</L></Lamproom>
    </Stage>
  );
};
const ChooseHill: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const u = f > c[3] - 22;
  return (
    <Stage z={u ? kf(f, [c[3] - 22, dur], [1.3, 1.0]) : kf(f, [0, c[3] - 22], [1.5, 1.62])} x={u ? 0 : -260} y={u ? kf(f, [c[3] - 22, dur], [60, 0]) : 160}>
      <BigHill sky={["#4A5FA8", "#F2A07A", "#FFE6A8"]}><Glow x={1700} y={330} r={800 * (u ? 1 : 0.3)} o={0.9} /><Goat x={u ? 1240 : 700} y={slope(u ? 1240 : 700) + 22} s={0.8} walk={1.2} /><Star who="ezra" x={u ? 960 : 460} y={slope(u ? 960 : 460) + 26} s={0.95} feel="happy" look={0.8} pose={{ l: [24, 14], r: [40, 60], walk: 1.2 }} />{!u ? <T x={990} y={600} size={130} font="head" fill={SUN}>?</T> : null}</BigHill>
    </Stage>
  );
};

const film: Film = {
  goat: (p) => <Cuts {...p} shots={[[0, EmptyPockets], [p.c[2] - 24, Bets], [p.c[4] - 40, Detective], [p.c[7] - 50, Secret], [p.c[9] - 90, NobodySees]]} />,
  bet: (p) => <Cuts {...p} shots={[[0, AllOnLeft], [p.c[2] - 24, Hush], [p.c[4] - 24, LeftRight], [p.c[6] - 56, AteIt], [p.c[7] - 40, CoatSleep], [p.c[8] - 26, InnWins]]} />,
  cta: SignPost,
  fireside: (p) => <Cuts {...p} shots={[[0, Fireside], [p.c[2] - 14, Darts], [p.c[6] - 50, NeverMet]]} />,
  step: (p) => <Cuts {...p} shots={[[0, NextStep], [p.c[2] - 100, YesterdayTmr], [p.c[3] - 12, NewsBox], [p.c[7] - 40, Fog]]} />,
  coins: (p) => <Cuts {...p} shots={[[0, Shapes], [p.c[1] - 70, TossChart], [p.c[4] - 40, BuyNow], [p.c[7] - 16, ItWasACoin], [p.c[8] - 20, CloudFaces]]} />,
  castles: (p) => <Cuts {...p} shots={[[0, TwoCastles], [p.c[5] - 80, TulipHouse], [p.c[10] - 40, Wonder]]} />,
  experts: (p) => <Cuts {...p} shots={[[0, Offices], [p.c[2] - 18, NineOfTen], [p.c[5] - 24, WhichOne], [p.c[7] - 90, EveryGuess]]} />,
  island: (p) => <Cuts {...p} shots={[[0, TwoShops], [p.c[3] - 14, Seasons], [p.c[6] - 100, OwnBoth], [p.c[8] - 50, AllFall]]} />,
  drip: (p) => <Cuts {...p} shots={[[0, Drip], [p.c[5] - 16, Forty], [p.c[7] - 16, Balance]]} />,
  out: (p) => <Cuts {...p} shots={[[0, DrawAgain], [p.c[2] - 12, Scribble], [p.c[4] - 24, YearUp], [p.c[7] - 50, FeetHill], [p.c[9] - 22, Everything], [p.c[14] - 26, Sideways], [p.c[15] - 90, TopLantern]]} />,
  turn: (p) => <Cuts {...p} shots={[[0, Point], [p.c[1] - 14, (q) => <Notebook {...q} steps={STEPS} />], [p.c[5] - 34, Fair]]} />,
  close: (p) => <Cuts {...p} shots={[[0, Portrait], [p.c[2] - 40, ChooseHill], [p.c[4] - 30, (q) => <Night {...q}><Goat x={1240} y={985} s={0.62} sleep /></Night>]]} />,
  thumb: () => (
    <Stage z={1.02}>
      <L d={0}><Sky c={["#2F6FC0", "#8FD0E4", "#FFE27A"]} /></L><L><Glow x={1380} y={620} r={900} c="#FFE27A" o={0.9} /><g transform="translate(1400 640) scale(3.3)"><Paper d="M-60 60Q-150 120 -170 300H170Q150 120 60 60Z" fill="#F6EEDF" lift={8} dir={1} /><path d="M-62 86Q0 130 62 86" stroke={RED} strokeWidth={20} strokeLinecap="round" fill="none" /><GoatHead turn={-0.7} chew bite={<g transform="translate(-10 66) rotate(8)"><path d="M-70 -26L10 -34L6 -8L22 10L-4 18L-20 40L-66 30Z" fill="#F3E3BE" /><path d="M-56 4L-34 -14L-30 14L-8 -8" stroke={RED} strokeWidth={8} fill="none" /></g>} /></g><Star who="young" x={400} y={1440} s={2.4} feel="wow" look={0.8} pose={{ l: [120, 40], r: [110, 60] }} shadow={false} /><Big x={820} y={130} t={-99} size={170} max={26} fill="#fff" world>He ate my money</Big></L>
    </Stage>
  ),
};
export default film;
