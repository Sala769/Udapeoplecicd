import { useCurrentFrame } from "remotion";
import type { SceneP } from "../Film";
import { Lantern, Star } from "../cast";
import { Burst, Glints } from "../cuts";
import { Boat, Lamp, Town } from "../harbor";
import { Goat, GoatHead as GoatFace, wander } from "../goat";
import { L, Paper, Pop, R, S, Stage, T, Tag, kf, mix, osc, range, rnd, rr } from "../lib";
import { Embers, Glow, Grade, Haze, Rain, shake } from "../light";
import { Bag, Coin, Drift, Hill, Room, Sky, Stack, Stars, Sun, Table } from "../props";
import { Folk } from "../villagers";
import { DAY, TEAL } from "./commonsense-bay";
import { Moon } from "./ezra";
import { GOOD, PLUM, SUN } from "./intelligent-bay";
import { C3, DUSK, NIGHT, RED } from "./psychology-bay";

/** The story half of A Random Walk Down Wall Street: Bernard the goat, the village square and the hill. */
/** The fountain in the middle of the square. */
export const Fountain: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={250} ry={24} fill="#1a1030" opacity={0.2} /><Paper d="M-28 -60V-250H28V-60Z" fill="#B9A9C6" lift={6} dir={1} /><Paper d="M-120 -250Q0 -200 120 -250Q104 -186 0 -182Q-104 -186 -120 -250Z" fill="#CBBDD6" lift={7} dir={1} />
      {range(8).map((i) => { const d = i < 4 ? -1 : 1, q = ((f + i * 9) % 34) / 34; return <circle key={i} cx={d * (14 + q * (70 + (i % 4) * 22))} cy={-290 - Math.sin(q * 3.14) * 70 + q * q * 190} r={9} fill="#BFE6F2" opacity={1 - q * 0.6} />; })}<path d={`M-6 -250Q0 ${-330 + osc(f, 9, 7)} 6 -250Z`} fill="#BFE6F2" />
      <Paper d="M-230 -96H230L200 0H-200Z" fill="#CBBDD6" lift={11} dir={1} /><ellipse cy={-96} rx={230} ry={30} fill="#A99ABA" /><ellipse cy={-94} rx={206} ry={22} fill="#5FB3CC" />{range(5).map((i) => <path key={i} d={`M${-170 + i * 84} -56v44`} stroke="#A99ABA" strokeWidth={7} strokeLinecap="round" />)}</g>
  );
};
export const Square: React.FC<{ sky?: C3; night?: boolean; rain?: number; fx?: number; fs?: number; children?: React.ReactNode }> = ({ sky = DUSK, night, rain = 0, fx = 960, fs = 0.9, children }) => (
  <>
    <L d={0}><Sky c={sky} />{night ? <Stars n={90} h={520} o={1 - rain} /> : null}</L><L d={0.1}>{night ? (rain ? null : <Moon x={1540} y={200} r={76} />) : <Sun x={1500} y={260} r={84} rays />}</L>
    <L d={0.4}><Hill y={620} amp={70} c={mix("#6B8F86", sky[1], 0.4)} seed="sq" trees="round" tc={mix("#55786E", sky[1], 0.3)} ts={0.4} /></L>
    <L d={0.6}><Town y={800} c={mix("#8A5A6E", sky[1], 0.2)} lit={night ? 0.7 : 0.15} s={1.05} x={-240} n={16} seed="sqr" /></L><Haze y={820} h={200} c={sky[2]} o={0.4} />
    <L d={0.9}><Paper d="M-500 830H2500V1600H-500Z" fill={night ? "#5B5080" : "#C2A08A"} lift={10} />{range(70).map((i) => <ellipse key={i} cx={-200 + (i % 14) * 170 + (Math.floor(i / 14) % 2) * 80} cy={870 + Math.floor(i / 14) * 58} rx={56} ry={15} fill="#1a1030" opacity={0.07} />)}</L>
    <L><Fountain x={fx} y={920} s={fs} />{children}</L>{rain ? <L d={0}><Rain v={0.9} o={0.5 * rain} /></L> : null}
  </>
);
const WALK = wander(90, 46, 0, 11);
/** Ezra's map of the square, with Bernard's walk on it in red. `n` steps are drawn; `bite` takes a corner. */
export const GoatMap: React.FC<{ n?: number; s?: number; bite?: boolean; circle?: number }> = ({ n = 90, s = 1, bite, circle = 0 }) => {
  const xs = WALK.map((p) => p[0]), ys = WALK.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), k = Math.min(620 / (x1 - x0), 390 / (y1 - y0));
  const pt = (p: [number, number]) => [(p[0] - (x0 + x1) / 2) * k, (p[1] - (y0 + y1) / 2) * k];
  return (
    <g transform={`scale(${s})`}><Paper d={bite ? "M-370 -250H370V60Q330 50 320 90Q270 84 268 130Q210 130 216 184Q166 190 170 250H-370Z" : "M-370 -250H370V250H-370Z"} fill="#F3E3BE" lift={10} dir={1} /><path d="M-120 -250V250M124 -250V160" stroke="#D9C08E" strokeWidth={5} opacity={0.8} />
      <circle r={38} fill="none" stroke="#8A7A5A" strokeWidth={8} /><circle r={15} fill="#5FB3CC" />{range(9).map((i) => <rect key={i} x={[-330, -250, -330, -200, 190, 270, 200, 60, -90][i]} y={[-210, -190, 130, 170, -210, -170, -60, 170, -220][i]} width={52} height={40} fill="#D9A77A" stroke="#8A7A5A" strokeWidth={4} />)}
      {bite ? null : <><path d={"M" + WALK.slice(0, Math.max(2, Math.floor(n))).map((p) => pt(p).map((v) => v.toFixed(1)).join(" ")).join("L")} stroke={RED} strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" />{range(6).map((i) => circle > i ? <circle key={i} cx={pt(WALK[12 + i * 13])[0]} cy={pt(WALK[12 + i * 13])[1]} r={34} fill="none" stroke="#27385F" strokeWidth={7} strokeDasharray="13 9" /> : null)}</>}
      {bite ? <path d={"M" + WALK.slice(0, 46).map((p) => pt(p).map((v) => v.toFixed(1)).join(" ")).join("L")} stroke={RED} strokeWidth={8} fill="none" strokeLinejoin="round" /> : null}</g>
  );
};
const Pencil: React.FC<{ c?: string }> = ({ c = RED }) => <g><rect x={-9} y={-90} width={18} height={96} fill={c} /><path d="M-9 6L0 32L9 6Z" fill="#F6E0B8" /><path d="M-4 22L0 32L4 22Z" fill={c} /></g>;
const Bag2: React.FC = () => <Bag s={0.9} y={60} />;

/* ================= 1. the goat ================= */
export const EmptyPockets: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, c[1] - 8, dur], [1.24, 1.16, 1.0])} x={kf(f, [0, c[1] - 8, dur], [-240, -180, 20])}>
      <Square sky={DAY} fx={960} fs={0.8}><Star who="young" x={600} y={1020} s={1.55} feel="sad" look={f > c[1] - 6 ? 0.9 : 0} pose={{ l: [44, 14], r: [44, 14] }} />{([-1, 1] as const).map((d) => <g key={d} transform={`translate(${600 + d * 100} 850) rotate(${d * -24})`}><Paper d="M-24 0Q-34 64 0 70Q34 64 24 0Z" fill="#FFF3DC" lift={4} dir={1} /></g>)}
        {range(3).map((i) => { const q = R(f, c[0] - 10 + i * 9, 40, (x) => x); return q > 0 && q < 1 ? <Coin key={i} x={690 + q * 640} y={860 - Math.sin(q * 3.14) * 260} s={0.8} spin={q * 8} /> : null; })}
        <Goat x={1330} y={1030} s={1.45} flip turn={0.4} chew /><Tag t={c[0] - 2} x={600} y={190} size={58} font="head">A summer's wages: gone</Tag><Tag t={c[1]} x={1290} y={280} size={64} font="hand" r={4} fill="#FFF3DC">to him</Tag></Square>
    </Stage>
  );
};
export const Bets: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.12, 1.0])} y={kf(f, [0, dur], [30, 0])}>
      <Square fx={1500} fs={0.7}><Glow x={960} y={620} r={640} o={0.6} /><Goat x={960} y={960} s={1.5} turn={osc(f, 80, 0.8)} chew /><Tag t={c[2] - 2} x={960} y={230} size={92} font="head" fill={SUN}>Bernard</Tag>
        {(["baker", "smith", "sweep"] as const).map((w, i) => <Folk key={w} who={w} x={[220, 480, 1700][i]} y={1040} s={1.15} feel="joy" look={i < 2 ? 0.7 : -0.7} talk={f > c[3] - 20} pose={i < 2 ? { l: [24, 20], r: [100 + osc(f + i * 9, 16, 14), 20] } : { r: [24, 20], l: [100 + osc(f, 14, 14), 20] }} holdR={i < 2 && f > c[3] - 14 ? <Coin s={0.8} /> : null} holdL={i === 2 && f > c[3] - 14 ? <Coin s={0.8} /> : null} />)}
        {f > c[3] - 10 ? [["The baker's cart", 330, 420, -4], ["The church steps", 1640, 420, 4], ["My roses!", 1330, 560, -3]].map(([t, x, y, r], i) => <Tag key={i} t={c[3] - 10 + i * 12} x={x as number} y={y as number} size={48} font="hand" r={r as number}>{t as string}</Tag>) : null}</Square>
    </Stage>
  );
};
export const Detective: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = f / dur, day = Math.min(90, Math.round(kf(f, [c[4], dur - 10], [1, 90])));
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])}>
      <Square sky={day % 12 < 8 ? DAY : DUSK} fx={300 - q * 60} fs={0.6}><g transform={`translate(${900 + q * 560} 0)`}><Goat x={300} y={1010} s={1.2} walk={1.3} turn={-0.2} /></g>
        <Star who="young" x={560 + q * 480} y={1040} s={1.4} feel="grit" look={0.9} pose={{ l: [60, 90], r: [80 + osc(f, 9, 8), 40], walk: 1.1, lean: 14 }} holdL={<g transform="translate(20 -10) rotate(-6)"><GoatMap s={0.26} n={90 * q} /></g>} holdR={<g transform="rotate(40)"><Pencil /></g>} />
        {range(9).map((i) => i / 9 < q + 0.25 ? <g key={i} opacity={0.35}><ellipse cx={120 + i * 116} cy={1050 + (i % 2) * 16} rx={13} ry={7} fill="#4A3B45" /></g> : null)}<Tag t={c[4]} x={420} y={200} size={58} font="hand" r={-3} out={c[5] - 4}>Cleverer than that!</Tag>
        <Pop t={c[5] - 10} x={1560} y={300} r={3}><Paper d={rr(-170, -140, 340, 290, 14)} fill="#FFF9EA" lift={12} dir={1} /><Paper d={rr(-170, -140, 340, 76, 14)} fill={RED} lift={3} dir={1} /><T y={-100} size={46} font="head" fill="#FFF3DC">Day</T><T y={42} size={130} font="head" fill="#33264F">{day}</T></Pop></Square>
    </Stage>
  );
};
export const Secret: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const l = S(f, c[8] - 6, 10);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.14])} x={kf(f, [0, dur], [-20, 30])} y={kf(f, [0, dur], [0, -20])}>
      <Room wall="#3E3560" floor="#4A3240" y={930} /><L><Glow x={1080} y={420} r={960} o={0.7} flicker /><g transform="translate(1120 480) rotate(-1.5)"><GoatMap s={1.45} n={40 + f} circle={Math.max(0, (f - 14) / 9)} /></g>
        {[[640, 160], [1640, 200], [1500, 760], [700, 720]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y}L1120 480`} stroke={RED} strokeWidth={5} opacity={0.8} /><circle cx={x} cy={y} r={13} fill={SUN} /></g>)}
        {f > c[7] - 6 ? <Pop t={c[7] - 6} x={730} y={250} r={-5}><Paper d={rr(-110, -80, 220, 160, 10)} fill="#BFD4E8" lift={9} dir={1} />{range(6).map((i) => <path key={i} d={`M${-70 + i * 28} ${-30 + (i % 2) * 24}l-10 34`} stroke="#3E6E96" strokeWidth={8} strokeLinecap="round" />)}</Pop> : null}
        {l > 0 ? <g transform={`translate(1010 480) scale(${l})`}><Paper d="M60 -50H-150V-110L-320 0L-150 110V50H60Z" fill={SUN} lift={14} dir={1} /><T x={-110} size={86} font="head" fill="#3E2350">Left!</T></g> : null}
        <Star who="young" x={360} y={1050} s={1.6} feel={l > 0 ? "joy" : "grit"} look={0.8} pose={{ l: [30, 100], r: [96, 14] }} holdR={<g transform="rotate(60)"><Pencil /></g>} /></L><L d={0}><Embers n={12} /></L>
    </Stage>
  );
};
export const NobodySees: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const pts: [number, number][] = [[1130, 640], [1180, 500], [1250, 410], [1330, 300], [1400, 380], [1490, 420], [1600, 400], [1680, 480], [1660, 620], [1690, 760], [1580, 640], [1330, 640], [1290, 770], [1250, 620]];
  const q = R(f, c[9] - 60, 60, (x) => x);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.14])} x={kf(f, [0, dur], [0, 30])}>
      <L d={0}><Sky c={["#0E1436", "#2B2F6E", "#6A4F9E"]} /><Stars n={150} h={1000} /></L><L><Paper d="M-300 1400V960Q700 900 2300 990V1400Z" fill="#231E48" lift={12} /><Glow x={1420} y={540} r={520 * q} c="#BFD4FF" o={0.5} />
        <path d={"M" + pts.map((p) => p.join(" ")).join("L") + "Z"} stroke="#FFE27A" strokeWidth={7} fill="none" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - q} />{pts.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${1 + osc(f + i * 7, 30, 0.2)})`}><path d="M0 -22L6 -6L22 0L6 6L0 22L-6 6L-22 0L-6 -6Z" fill="#FFF3C8" /></g>)}
        <Star who="young" x={560} y={1150} s={2} feel="joy" look={0.8} shadow={false} pose={{ l: [40, 60], r: [100, 30] }} />{([-1, 1] as const).map((d) => <g key={d} transform={`translate(${576 + d * 58} 486)`}><path d={`M0 ${-24 - osc(f, 14, 4)}L6 -6L24 0L6 6L0 24L-6 6L-24 0L-6 -6Z`} fill="#fff" /></g>)}<Tag t={c[9]} x={1420} y={190} size={62} font="head" fill={SUN}>The pattern!</Tag></L>
    </Stage>
  );
};

/* ================= 2. the bet ================= */
export const AllOnLeft: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, c[1] - 14, 22, (x) => x * x);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.0, 1.06, 1.14])} x={kf(f, [0, dur], [-20, 40]) + shake(f, c[1] + 6, 8)}>
      <Square sky={NIGHT} night rain={1} fx={260} fs={0.6}><Glow x={1220} y={600} r={700} o={0.6} flicker /><Paper d={rr(960, 250, 720, 260, 18)} fill="#7B4A34" lift={14} dir={1} /><T x={1320} y={310} size={56} font="head" fill="#FFF3DC">Tonight: Bernard</T>{["Left", "Right"].map((n, i) => <g key={n}><Paper d={rr(1000 + i * 330, 360, 300, 116, 12)} fill={i ? "#CBBDD6" : SUN} lift={6} dir={1} /><T x={1150 + i * 330} y={420} size={70} font="head" fill="#3E2350">{n}</T></g>)}
        <Folk who="inn" x={1600} y={1000} s={1.3} feel="joy" look={-0.7} pose={{ l: [70, 40], r: [30, 60] }} /><Table x={1220} y={1020} w={620} />
        <Star who="young" x={620} y={1040} s={1.5} feel="grit" look={0.8} pose={{ l: [24, 14], r: [100 - q * 30, 14] }} /><g transform={`translate(${800 + q * 330} ${640 - Math.sin(q * 3.14) * 160 + q * 236})`}><Bag s={1.7} /></g>{q >= 1 ? <Burst x={1130} y={860} q={R(f, c[1] + 6, 22)} c="#FFE27A" n={20} s={1.6} /> : null}
        <Tag t={c[1] + 6} x={600} y={200} size={76} font="head" fill={RED} ink="#fff">Everything on left</Tag></Square>
    </Stage>
  );
};
export const Hush: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, 0, c[3] - 10, (x) => x), h = f > c[3] - 10;
  return (
    <Stage z={kf(f, [0, c[3], dur], [1.0, 1.06, 1.2])} y={kf(f, [0, c[3], dur], [0, 0, 40])}>
      <Square sky={NIGHT} night fx={960} fs={1}><Lamp x={330} y={900} lit={1} s={0.9} /><Lamp x={1620} y={900} lit={1} s={0.9} />{(["baker", "smith", "sweep", "tam"] as const).map((w, i) => <Folk key={w} who={w} x={[130, 380, 1560, 1800][i]} y={1040} s={1.15} feel="wow" look={i < 2 ? 0.8 : -0.8} pose={h ? { l: [80, 110], r: [80, 110] } : { l: [40, 60], r: [40, 60] }} />)}<Star who="young" x={620} y={1050} s={1.25} feel="wow" look={0.8} pose={{ l: [70, 110], r: [70, 110] }} />
        <Goat x={1900 - q * 760} y={1040} s={1.15} flip walk={q < 1 ? 1.2 : 0} /><Tag t={c[3]} x={960} y={190} size={70} font="hand" fill="#FFF3DC">Shhh...</Tag></Square>
    </Stage>
  );
};
export const LeftRight: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const t = kf(f, [0, c[4] - 8, c[4] + 6, c[5] - 8, c[5] + 6, dur - 16, dur], [0, 0, -1, -1, 1, 1, 0]);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])}>
      <L d={0}><Sky c={NIGHT} /><Stars n={80} h={1000} /></L><L d={0.5}><Town y={1050} c="#5B4A7E" lit={0.8} s={1.5} x={-300} seed="lr" /></L><L><Glow x={960} y={560} r={800} o={0.6} />
        <g transform="translate(960 640) scale(2.9)"><Paper d="M-60 60Q-150 120 -170 300H170Q150 120 60 60Z" fill="#F6EEDF" lift={8} dir={1} /><path d="M-62 86Q0 130 62 86" stroke={RED} strokeWidth={20} strokeLinecap="round" fill="none" /><g transform={`translate(${t * 22} 0) rotate(${t * 10})`}><GoatFace turn={t * 1.5} /></g></g>
        {[["Left?", c[4], 270, -1], ["Right?", c[5], 1650, 1]].map(([n, a, x, d]) => <g key={n as string}><Tag t={a as number} x={x as number} y={330} size={82} font="head" fill={d === -1 ? SUN : "#CBBDD6"}>{n as string}</Tag></g>)}</L>
    </Stage>
  );
};
const Scrap: React.FC = () => <g transform="translate(24 66) rotate(20)"><path d="M-10 -34L64 -26L58 0L70 20L44 26L30 44L-8 32Z" fill="#F3E3BE" /><path d="M6 -14L34 0L18 18L46 12" stroke={RED} strokeWidth={7} fill="none" /></g>;
export const AteIt: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, 0, Math.max(10, c[6] - 12), (x) => x), ate = f > c[6] - 4;
  return (
    <Stage z={kf(f, [0, c[6], dur], [1.0, 1.1, 1.18])} x={kf(f, [0, dur], [0, 30])}>
      <Square sky={NIGHT} night fx={300} fs={0.7}><Goat x={1960 - q * 400} y={1040} s={1.55} flip walk={q < 1 ? 1.4 : 0} chew={ate} bite={ate ? <Scrap /> : null} turn={0.2} /><Star who="young" x={700} y={1040} s={1.6} feel="wow" look={0.9} pose={{ l: [110, 40], r: [84, 10] }} holdR={<g transform="translate(30 0) rotate(4)"><GoatMap s={0.36} bite={ate} /></g>} />
        {ate ? range(9).map((i) => { const k = R(f, c[6] - 4 + i, 40, (x) => x); return k < 1 ? <rect key={i} x={1330 + rnd("sa" + i, -70, 70) * (1 + k)} y={760 - 160 * k + k * k * 380} width={18} height={14} fill="#F3E3BE" transform={`rotate(${k * 300} 1330 760)`} /> : null; }) : null}<Tag t={c[6] + 4} x={1200} y={230} size={72} font="hand" fill="#FFF3DC" r={4}>Crunch.</Tag></Square>
    </Stage>
  );
};
export const CoatSleep: React.FC<SceneP> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.16])} x={kf(f, [0, dur], [20, 60])}>
      <Square sky={NIGHT} night fx={300} fs={0.6}><Glow x={1140} y={900} r={460} o={0.35} /><Paper d="M880 1040Q900 960 1010 966L1300 960Q1440 980 1460 1046Q1300 1080 1180 1060Q1000 1084 880 1040Z" fill="#27385F" lift={8} dir={1} /><path d="M1010 1040l40 -56M1330 1040l-30 -60" stroke="#1C2A4A" strokeWidth={9} strokeLinecap="round" /><Goat x={1140} y={1026} s={1.35} sleep />
        <Star who="young" x={600} y={1040} s={1.5} feel="sad" look={0.7} pose={{ l: [20, 14], r: [20, 14] }} /><g opacity={0.9}>{range(3).map((i) => { const q = (f / 70 + i / 3) % 1; return <T key={i} x={1420 + q * 90} y={860 - q * 260} size={46 + q * 60} font="head" fill="#BFD4FF" o={1 - q}>z</T>; })}</g></Square>
    </Stage>
  );
};
export const InnWins: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = R(f, c[9] - 10, dur - c[9] + 10, (x) => x);
  return (
    <Stage z={kf(f, [0, c[9] - 20, dur], [1.0, 1.04, 1.16])} x={kf(f, [0, c[9] - 20, dur], [-60, 0, 90])}>
      <Room wall="#7A4A4E" floor="#5A3A30" y={880} /><L><Glow x={1340} y={480} r={760} o={0.65} flicker />{(["baker", "smith", "sweep"] as const).map((w, i) => <Folk key={w} who={w} x={180 + i * 240} y={1030} s={1.15} feel="sad" look={0.6} pose={{ l: [40, 14], r: [40, 14] }} />)}<Folk who="inn" x={1420} y={940} s={1.6} feel="joy" look={-0.4} pose={{ l: [80, 40], r: [70, 60] }} /><Paper d={rr(980, 830, 860, 260, 14)} fill="#8A5433" lift={12} dir={1} /><path d="M980 880H1840" stroke="#6B3F28" strokeWidth={9} />
        {range(6).map((k) => <Stack key={k} x={1060 + k * 140} y={828} n={Math.round(1 + g * [6, 9, 5, 4, 10, 7][k])} s={0.95} />)}
        {f > c[10] - 30 ? range(6).map((i) => { const t = c[10] - 30 + i * 10, q = R(f, t, 26, (x) => x); return q > 0 && q < 1 ? <Coin key={i} x={[200, 440, 680][i % 3] + q * (1100 - [200, 440, 680][i % 3])} y={760 - Math.sin(q * 3.14) * 300} s={0.85} spin={q * 7} /> : null; }) : null}
        <Tag t={c[8] - 4} x={440} y={260} size={62} font="head" out={c[10] - 16}>We all lost</Tag><Tag t={c[9]} x={1400} y={180} size={66} font="head" fill={SUN}>Wins every night</Tag><Tag t={c[10]} x={480} y={300} size={58} font="head">1 coin from each bet</Tag></L>
    </Stage>
  );
};

/* ================= 3. a safe bet ================= */
const ICON: React.ReactNode[] = [
  <path key="l" d="M-40 -6H-16L4 -48Q26 -46 20 -10H44Q58 -4 50 38Q46 46 36 46H-16V-2H-20V46H-40Z" fill="#fff" />,
  <path key="c" d="M-46 -38H46V24H-6L-30 46V24H-46Z" fill="#fff" />,
  <path key="s" d="M4 -44L54 -4L4 36V12Q-34 10 -50 42Q-50 -16 4 -20Z" fill="#fff" />,
  <g key="b" fill="#fff"><path d="M-40 28Q-28 14 -28 -10Q-28 -44 0 -44Q28 -44 28 -10Q28 14 40 28Z" /><path d="M-12 34Q0 50 12 34Z" /></g>,
];
/** The signpost at the crossroads: every arm points at something good. Bernard has started on the Like sign. */
export const SignPost: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const col = [RED, TEAL, "#7C52D9", "#E0932A"], bit = f > c[1] + 22;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.06])}>
      <L d={0}><Sky c={["#3A8FD8", "#9ADCF0", "#FFF0B8"]} /></L><L d={0.08}><Sun x={300} y={210} r={86} rays /></L><L d={0.4}><Hill y={760} amp={60} c="#A9D6B0" seed="sp" trees="round" tc="#7FBE8E" ts={0.45} /></L>
      <L><Paper d="M-300 1400V900Q960 820 2300 900V1400Z" fill="#7FB86E" lift={12} /><path d="M960 1300L960 960Q700 920 -200 960M960 960Q1300 920 2200 960" stroke="#F0DDB0" strokeWidth={90} fill="none" /><Paper d="M930 1010V40H990V1010Z" fill="#7B4A34" lift={9} dir={1} /><circle cx={960} cy={36} r={30} fill={SUN} />
        {ICON.map((ic, i) => { const t = c[i + 1] - 4, e = S(f, t, 9), d = i % 2 ? 1 : -1, y = 140 + i * 132; return e <= 0 ? null : <g key={i} transform={`translate(960 ${y}) rotate(${(1 - e) * d * -70 + osc(f + i * 11, 70, 0.8)}) scale(${e})`}><Paper d={d < 0 ? (i === 0 && bit ? "M40 -60H-430Q-420 -36 -446 -30Q-436 -8 -462 -4Q-448 18 -466 30Q-440 36 -430 60H40Z" : "M40 -60H-440L-520 0L-440 60H40Z") : "M-40 -60H520L590 0L520 60H-40Z"} fill={col[i]} lift={11} dir={1} /><g transform={`translate(${d * 90} 0) scale(1.02) rotate(${i === 3 ? osc(f, 9, 14) * Math.exp(-Math.max(0, f - t) / 26) : 0})`}>{ic}</g><T x={d < 0 ? -270 : 330} y={4} size={66} font="head" fill="#fff">{["Like", "Comment", "Share", "Subscribe"][i]}</T></g>; })}
        <Goat x={400} y={1040} s={1.32} turn={0.6} chew={bit} bite={bit ? <g transform="translate(26 62) rotate(14)"><Paper d="M-10 -20H54L46 0L58 14L-6 20Z" fill={RED} lift={2} dir={1} /></g> : null} /><Star who="young" x={1690} y={1040} s={1.1} feel={bit && f < c[4] - 10 ? "wow" : "joy"} look={-0.6} pose={{ l: [f > c[4] - 10 ? 130 : 70, 20], r: [30, 100] }} /><Star who="otto" x={1340} y={1040} s={0.8} feel="joy" look={-0.7} /><Burst x={1230} y={536} q={R(f, c[4], 28)} c="#FFE27A" n={26} s={2.4} /></L>
      {f > c[4] ? <Drift kind="petal" c={["#F2C14A", RED, "#8FD0E4", "#fff"]} n={34} /> : null}
    </Stage>
  );
};

/* ================= 11. look at the hill ================= */
const YEAR = wander(150, 30, 0, 5);
/** One year of Bernard: a random walk that drifts up the slope. Returns screen points for `n` steps. */
const climb = (n: number) => YEAR.slice(0, Math.max(2, Math.round(n))).map(([x, y], i) => { const u = i / 150, b = 260 + u * 1330 + x * 0.42; return [b, slope(b) - 14 + y * 0.42] as [number, number]; });
const slope = (x: number) => 960 - Math.pow(Math.max(0, Math.min(1, x / 1700)), 1.25) * 560;
const BigHill: React.FC<{ sky?: C3; night?: boolean; c?: string; children?: React.ReactNode }> = ({ sky = DUSK, night, c = "#6FA864", children }) => (
  <><L d={0}><Sky c={sky} />{night ? <Stars n={120} h={600} /> : null}</L><L d={0.1}>{night ? <Moon x={420} y={210} r={74} /> : <Sun x={420} y={290} r={86} rays />}</L><L d={0.4}><Hill y={780} amp={50} c={mix(c, sky[1], 0.5)} seed="bh" trees="round" tc={mix("#55786E", sky[1], 0.4)} ts={0.4} /></L>
    <L><Paper d={`M-300 1500V1000L${range(24).map((i) => { const x = -100 + i * 90; return `${x} ${slope(x)}`; }).join("L")}L2300 400V1500Z`} fill={c} lift={14} />{range(34).map((i) => { const x = 60 + i * 54, k = Math.max(0, (x - 700) / 1100); return <path key={i} d={`M${x} ${slope(x) + 6 + rnd("gy" + i, 20, 220)}q-6 -${16 + k * 30} -14 -${22 + k * 40}m14 ${22 + k * 40}q4 -${18 + k * 34} 12 -${26 + k * 44}`} stroke={mix("#4E8B57", "#A8E070", k)} strokeWidth={7} fill="none" strokeLinecap="round" />; })}{children}</L></>
);
export const DrawAgain: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.14])} x={kf(f, [0, dur], [-30, 20])}>
      <BigHill sky={["#5A6FA8", "#F0A878", "#FFE2A8"]} c="#B08A4E"><Star who="young" x={760} y={910} s={1.35} feel="calm" look={0.7} pose={{ l: [40, 60], r: [60 + osc(f, 12, 7), 40] }} holdR={<g transform="rotate(20)"><Pencil /></g>} /><g transform="translate(980 790) rotate(6)"><GoatMap s={0.42} n={R(f, c[1] - 30, dur - c[1] + 20, (x) => x) * 90} /></g><Goat x={1440} y={slope(1440) + 24} s={0.95} chew turn={-0.4} /></BigHill>
      <Drift kind="leaf" c={["#E0932A", "#C8553D", "#F2C14A"]} n={34} />
    </Stage>
  );
};
export const Scribble: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const w = wander(46, 120, 0, 3).map(([x, y]) => [960 + x * 0.62, 520 + y * 0.5]);
  const n = Math.max(2, Math.round(kf(f, [0, dur - 16], [2, 46])));
  const at = w[n - 1];
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])}>
      <L d={0}><rect x={-300} y={-300} width={2600} height={1800} fill="#5E3A2A" /></L><L><Paper d={rr(140, 80, 1640, 880, 14)} fill="#F3E3BE" lift={18} dir={1} /><path d="M560 80V960M960 80V960M1360 80V960M140 520H1780" stroke="#D9C08E" strokeWidth={5} opacity={0.8} />
        <path d={"M" + w.slice(0, n).map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L")} stroke={RED} strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" /><g transform={`translate(${at[0]} ${at[1] + 26})`}><Goat x={0} y={0} s={0.62} walk={3} shadow={false} /></g><Tag t={c[2] - 4} x={420} y={190} size={68} font="head">One week</Tag><Tag t={c[3]} x={1480} y={190} size={62} font="hand" r={4}>Good luck.</Tag></L>
    </Stage>
  );
};
export const YearUp: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const n = kf(f, [0, c[5] - 4, dur - 20], [6, 110, 150]), pts = climb(n), at = pts[pts.length - 1];
  return (
    <Stage z={kf(f, [0, c[5], dur], [1.5, 1.02, 1.0])} x={kf(f, [0, c[5], dur], [-320, 0, 0])} y={kf(f, [0, c[5], dur], [170, 0, 0])}>
      <BigHill sky={DAY}><path d={"M" + pts.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L")} stroke={RED} strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" />{f > c[5] - 4 ? <path d={`M300 ${slope(300) - 150}L1500 ${slope(1500) - 190}`} stroke="#FFF3DC" strokeWidth={22} strokeLinecap="round" strokeDasharray="1 44" opacity={R(f, c[5], 20)} /> : null}<Goat x={at[0]} y={at[1] + 24} s={0.72} walk={2.2} />
        <Tag t={6} x={620} y={250} size={66} font="head">One whole year</Tag><Tag t={c[5]} x={1180} y={250} size={96} font="head" fill={SUN} r={-8}>Up!</Tag><Glints t={c[6] - 4} at={[[1560, 360], [1680, 330], [1780, 400]]} s={1.2} /></BigHill>
    </Stage>
  );
};
export const FeetHill: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const up = f > c[8] - 34;
  return !up ? (
    <Stage z={kf(f, [0, c[8] - 34], [1.0, 1.16])} y={kf(f, [0, c[8] - 34], [0, 50])}>
      <L d={0}><rect x={-300} y={-300} width={2600} height={1800} fill="#6FA864" /></L><L>{range(60).map((i) => <path key={i} d={`M${rnd("fx" + i, -60, 1980)} ${rnd("fy" + i, 60, 1100)}q-6 -26 -16 -36m16 36q4 -30 14 -40`} stroke="#5A9354" strokeWidth={8} fill="none" strokeLinecap="round" />)}<g transform="translate(1180 1330)"><Goat x={0} y={0} s={4.2} walk={0.7} /></g><g transform={`translate(520 ${620 + osc(f, 50, 8)})`}><circle r={250} fill="#EAF6FF" opacity={0.3} /><circle r={250} fill="none" stroke="#E9B44C" strokeWidth={36} /><path d="M-180 180L-380 400" stroke="#6B3F28" strokeWidth={60} strokeLinecap="round" /></g><Tag t={c[7]} x={520} y={200} size={62} font="head">His feet</Tag></L>
    </Stage>
  ) : (
    <Stage z={kf(f, [c[8] - 34, dur], [1.2, 1.0])} x={kf(f, [c[8] - 34, dur], [-100, 30])} y={kf(f, [c[8] - 34, dur], [80, 0])}>
      <BigHill sky={["#4A5FA8", "#F2A07A", "#FFE6A8"]}><Glow x={1680} y={330} r={700} o={0.9} /><Star who="young" x={560} y={970} s={1.5} feel="wow" look={0.9} pose={{ l: [24, 14], r: [110, 14] }} /><Goat x={1500} y={slope(1500) + 20} s={0.8} chew /><Tag t={c[8] - 4} x={1060} y={190} size={84} font="head" fill={SUN}>The hill</Tag></BigHill>
    </Stage>
  );
};
export const Everything: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const art = [
    <g key="a" transform="translate(0 60)"><Boat x={0} y={0} s={0.5} c="#3E86C8" sail="#FFF6E0" /></g>,
    <g key="b" transform="translate(0 20)"><Paper d="M-110 40Q-120 -70 0 -76Q120 -70 110 40Z" fill="#D9A05A" lift={6} dir={1} /><path d="M-50 -46L-26 10M0 -56L20 4M50 -46L66 10" stroke="#8A5A2E" strokeWidth={13} strokeLinecap="round" /></g>,
    <g key="c" transform="translate(0 90)"><Paper d="M-60 0L-40 -150H40L60 0Z" fill="#F3E3C2" lift={6} dir={1} /><Paper d="M-52 -148L0 -200L52 -148Z" fill={RED} lift={5} dir={1} /><g transform={`translate(0 -140) rotate(${f * 1.4})`}>{range(4).map((i) => <g key={i} transform={`rotate(${i * 90})`}><Paper d="M-10 -8L-24 -110H14L10 -8Z" fill="#FFF6E0" lift={4} dir={1} /></g>)}</g></g>,
    <g key="d" transform="translate(0 60)"><path d="M-130 30Q0 -60 130 30Z" fill="#8CC65A" />{range(5).map((i) => <path key={i} d={`M${-84 + i * 42} 14v-70`} stroke="#E0A83E" strokeWidth={13} strokeLinecap="round" />)}<path d="M-130 34H130" stroke="#4FA3B8" strokeWidth={16} /></g>,
  ];
  const T0 = [c[9] + 34, c[10] - 4, c[11] - 4, c[12] - 4];
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.05])}>
      <L d={0}><Sky c={["#2E5F8E", "#7FB8D0", "#FFE6B8"]} /></L><L d={0.4}><Hill y={860} amp={40} c="#6FA88A" seed="ev" /></L><L><Paper d="M-300 1400V950H2300V1400Z" fill="#5B8F5A" lift={12} />{f < c[9] + 26 ? <g opacity={1 - R(f, c[9] + 12, 14)}><g transform="translate(1180 480)"><Paper d={rr(-330, -150, 660, 300, 18)} fill="#7B4A34" lift={12} dir={1} /><T size={84} font="head" fill="#FFF3DC">Bets</T><path d={`M-280 90L${-280 + 560 * R(f, c[9] - 4, 14)} ${90 - 180 * R(f, c[9] - 4, 14)}`} stroke={RED} strokeWidth={26} strokeLinecap="round" /></g></g> : null}
        {art.map((a, i) => { const e = S(f, T0[i], 11); return e <= 0 ? null : <g key={i} transform={`translate(${[720, 1030, 1340, 1650][i]} ${430 + osc(f + i * 13, 70, 7)}) scale(${e})`}><Paper d={rr(-150, -200, 300, 400, 18)} fill="#FFF9EA" lift={13} dir={1} /><Paper d={rr(-130, -180, 260, 280, 12)} fill={["#BFE3EC", "#F6D9B0", "#CFE6C0", "#D8E8F4"][i]} lift={3} dir={1} /><g transform="translate(0 -40) scale(.86)">{a}</g><T y={150} size={48} font="head" fill="#33264F">{["Boats", "Bakery", "Mill", "Farms"][i]}</T></g>; })}
        <Star who="young" x={330} y={1040} s={1.5} feel="happy" look={0.8} pose={{ l: [24, 14], r: [84, 20] }} holdR={<Bag2 />} />{f > c[13] - 24 ? range(8).map((i) => { const q = R(f, c[13] - 24 + (i % 4) * 7 + Math.floor(i / 4) * 34, 28, (x) => x), tx = [720, 1030, 1340, 1650][i % 4]; return q > 0 && q < 1 ? <Coin key={i} x={480 + q * (tx - 480)} y={820 - Math.sin(q * 3.14) * 240 - q * 180} s={0.8} spin={q * 7} /> : null; }) : null}<Tag t={c[13]} x={1240} y={800} size={60} font="head" fill={SUN}>Every month, the same</Tag></L>
    </Stage>
  );
};
export const Sideways: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = f / dur, st = R(f, c[14] - 14, 14) * (1 - R(f, c[14] + 40, 26));
  const y = (x: number) => 700 - Math.sin(x / 240) * 90 - Math.sin(x / 90) * 34 + (x > 700 && x < 1000 ? 150 * Math.sin(((x - 700) / 300) * 3.14) : 0);
  const gx = 200 + q * 1400;
  return (
    <Stage z={1.02} x={kf(f, [0, dur], [-40, 40]) + shake(f, c[14], 12)}>
      <L d={0}><Sky c={[mix("#3A8FD8", "#1A2140", st), mix("#9ADCF0", "#3B4A70", st), mix("#FFF0B8", "#7F8CA8", st)]} /></L>{st > 0.1 ? <L d={0}><Rain v={1.2} o={0.6 * st} /></L> : null}
      <L><Paper d={`M-300 1400V760L${range(60).map((i) => `${-100 + i * 38} ${y(-100 + i * 38)}`).join("L")}L2300 1400Z`} fill={mix("#6FA864", "#3E5E5A", st)} lift={14} /><g transform={`translate(${gx} ${y(gx) + 16})`}><Goat x={0} y={0} s={0.95} walk={1.6} /></g><Star who="young" x={gx - 250} y={y(gx - 250) + 20} s={1.05} feel="calm" look={0.8} pose={{ l: [24, 14], r: [30, 14], walk: 1.6 }} /><Tag t={c[14] + 22} x={960} y={220} size={66} font="hand" fill="#FFF3DC">I let them be.</Tag></L>
    </Stage>
  );
};
export const TopLantern: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const on = S(f, c[15] - 2, 12);
  return (
    <Stage z={kf(f, [0, dur], [1.12, 1.0])} y={kf(f, [0, dur], [60, 0])}>
      <L d={0}><Sky c={["#1B2458", "#7A4F96", "#F2A07A"]} /><Stars n={90} h={420} /></L><L d={0.3}><Paper d="M-300 820H2300V1500H-300Z" fill="#33508A" lift={10} />{range(4).map((i) => <Boat key={i} x={240 + i * 190} y={860 + (i % 2) * 24} s={0.2} c={["#A5432F", "#E0A83E", "#7A3F8F", "#16808A"][i]} sail="#FFF6E0" />)}<Town y={960} c="#5B4A7E" lit={0.5 + on * 0.5} s={0.4} x={820} n={12} seed="tl" /></L>
      <L><Paper d="M-300 1500V1120Q700 1080 1100 930Q1500 800 2300 850V1500Z" fill="#2E5E52" lift={14} /><Glow x={1290} y={690} r={860 * on} o={0.95} flicker /><Star who="young" x={1080} y={960} s={1.45} feel={on > 0.4 ? "joy" : "happy"} look={0.6} pose={{ l: [30, 14], r: [84, 30] }} /><g transform="translate(1330 690)"><Lantern s={1.5} lit={on} /></g><Paper d="M1430 930Q1500 860 1600 860H1800Q1860 880 1860 930Z" fill="#27385F" lift={6} dir={1} /><Goat x={1620} y={900} s={1.05} sleep /><Glints t={c[15]} at={[[1210, 640], [1450, 660], [1330, 560]]} s={1.3} /></L>
      <L d={0}><Embers n={Math.round(10 + on * 30)} /><Grade c="#1B1238" o={0.1 * (1 - on)} /></L>
    </Stage>
  );
};
export { BigHill, slope, GOOD, PLUM };
