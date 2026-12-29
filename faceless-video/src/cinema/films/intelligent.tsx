import { useCurrentFrame } from "remotion";
import type { Film } from ".";
import type { SceneP } from "../Film";
import { Bulb, Lantern, Star } from "../cast";
import { Cuts, Glints } from "../cuts";
import { Bolt, OpenBook, Shelves, Town, Water } from "../harbor";
import { Big, Check, Draw, L, Paper, Pop, R, S, Stage, T, Tag, kf, mix, osc, range, rnd, rr } from "../lib";
import { Beam, CloudBank, Embers, Glow, Grade, Rain, flash, shake } from "../light";
import { Outfit, Person } from "../people";
import { Bag, Book, Bucket, City, Clock, Coin, Drift, Flow, Heart, Hill, House, Shop, Sky, Stack, Stars, Sun, Tree } from "../props";
import { Folk } from "../villagers";
import { Lamproom, Moon } from "./ezra";
import { Bell, BuyHigh, Counting, DoorStep, Ferry, GOOD, LitWindow, Market, Moods, NailIt, NineDays, PLUM, Price, Quarters, RainyDoor, SUN, STORM, SameFerry, SellLow, Shouted, SunnyDoor, SunnyWeek, Tea } from "./intelligent-bay";
import { Notebook, Point, Steps, Wood } from "./psychology";
import { BRASS, Bay, DUSK, MORNING, NIGHT, Night, RED } from "./psychology-bay";

/** The Intelligent Investor, told by Ezra. The ferry and his front door are in intelligent-bay.tsx. */
const graham: Outfit = { skin: "#E8B48C", hair: "#5B5560", style: "part", top: "#4B4F6E", wear: "suit", tie: "#8E1F2E", legs: "#3A3D58", glasses: true };
const buffett: Outfit = { skin: "#EDBB98", hair: "#6B4A2E", style: "messy", top: "#5C86B8", wear: "sweater", legs: "#4A4F63", glasses: true };
const boy: Outfit = { skin: "#E8B48C", hair: "#4A3428", style: "part", top: "#7A6A5E", wear: "sweater", legs: "#4A4F63", kid: true };
const mother: Outfit = { skin: "#E8B48C", hair: "#4A3428", style: "bun", top: "#5B4A6E", wear: "dress" };
const oldGraham: Outfit = { ...graham, hair: "#D8D4CE", old: true };
const Cover: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => <Book x={x} y={y} s={s} r={r} c="#1E5A4C" title="The Intelligent Investor" by="Benjamin Graham" art={<g transform="translate(0 34)"><path d="M0 -76V52M-70 -52H70M-44 52H44" stroke="#F6E7C5" strokeWidth={9} strokeLinecap="round" /><path d="M-70 -50L-100 10H-40ZM70 -50L40 10H100Z" fill="none" stroke="#F6E7C5" strokeWidth={5} /><path d="M-106 10H-34Q-44 34 -70 34T-106 10ZM34 10H106Q96 34 70 34T34 10Z" fill={BRASS} /></g>} />;
const ACT: Steps[number][2][] = [
  <g key="a" transform="translate(0 -4)"><path d="M0 0L0 -50A50 50 0 1 1 -50 0Z" fill="#3F7D8C" /><path d="M-8 -8V-58A50 50 0 0 0 -58 -8Z" fill={SUN} /></g>,
  <g key="b"><Paper d={rr(-52, -44, 104, 92, 12)} fill="#fff" lift={5} dir={1} /><path d="M-52 -18V-32Q-52 -44 -40 -44H40Q52 -44 52 -32V-18Z" fill={RED} /><Coin y={18} s={0.6} /></g>,
  <g key="c"><path d="M-54 30H54L0 -40Z" fill="none" stroke="#3F7D8C" strokeWidth={9} strokeLinejoin="round" /><circle cy={10} r={13} fill={RED} /></g>,
  <g key="d" transform="translate(0 40) scale(.6)"><Bell ring={false} /><path d="M-70 10L70 -120" stroke={RED} strokeWidth={17} strokeLinecap="round" /></g>,
];
const STEPS: Steps = [["Shares and steadier", "how much in each?", ACT[0]], ["Same amount, every month", "set it and forget it", ACT[1]], ["Level it once a year", "in the calendar today", ACT[2]], ["Look less often", "the door can stay shut", ACT[3]]];

/* ================= 4. the book I needed ================= */
const Fireside: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const up = S(f, c[1] - 14, 12);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.02, 1.1, 1.24])} x={kf(f, [0, c[1], dur], [60, 0, -40])} y={kf(f, [0, dur], [10, 50])}>
      <Lamproom warm={1.05}><L><Star who="otto" x={400} y={985} s={0.95} feel={f > c[1] ? "happy" : "calm"} look={0.9} />
        <g transform="translate(1660 560)"><path d="M0 -900V0" stroke="#8a5a2a" strokeWidth={6} /><Lantern s={1.35} lit={S(f, c[0] - 4)} /></g><Glow x={1660} y={640} r={420} o={0.6 * S(f, c[0] - 4)} flicker />
        <Star who="ezra" x={840} y={995} s={1.6} feel="happy" talk={f < dur - 20} look={0.6} pose={{ l: [28, 40], r: [24 + up * 74, 20 + up * 24] }} />
        {up > 0.02 ? <><Glow x={1220} y={580} r={460 * up} o={0.6} /><Cover x={1220} y={610 + (1 - up) * 120} s={0.88 * up} r={5} /><Glints t={c[1]} at={[[1050, 430], [1400, 470], [1380, 780]]} /><Tag t={c[2] - 4} x={1220} y={285} size={54} font="head">1949</Tag></> : null}</L></Lamproom>
    </Stage>
  );
};
const HardYears: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const m = c[4] - 44, two = f > m, k = R(f, c[4] - 14, 26);
  return !two ? (
    <Stage z={kf(f, [0, m], [1.02, 1.12])} x={kf(f, [0, m], [-40, 30])}>
      <L d={0}><Sky c={["#1B2348", "#3E4C7A", "#A98C94"]} /></L><L d={0.4}><City y={820} c="#2E3866" seed="gr" h={420} lit={0.4} /></L><L d={0}><Rain v={0.7} o={0.4} /></L>
      <L><Paper d="M-300 900H2300V1300H-300Z" fill="#4A4868" lift={12} /><House x={1260} y={910} s={0.95} wall="#B9A48C" roof="#5B4652" lit={f > c[3] - 12 ? 0 : 0.9} /><Person x={620} y={985} s={1.42} o={mother} mood="sad" look={0.6} pose={{ l: [20, 14], r: [34, 20] }} id="gm" /><Person x={800} y={985} s={1.42} o={boy} mood="sad" look={-0.6} pose={{ l: [34, 30], r: [16, 10] }} id="gb" />
        <Tag t={8} x={740} y={255} size={54} font="head">Young Ben Graham</Tag></L><Grade c="#1B1238" o={0.2 + 0.2 * R(f, c[3] - 12, 14)} />
    </Stage>
  ) : (
    <Stage z={kf(f, [m, dur], [1.04, 1.14])} x={shake(f, c[4], 16)}>
      <L d={0}><Sky c={["#1A1E40", "#46406E", "#B0707A"]} /></L><L d={0.3}><City y={850} c="#2E2B58" seed="ws" h={560} lit={0.35} /></L>
      <L><Paper d="M-300 910H2300V1300H-300Z" fill="#3F3A60" lift={12} /><Draw d="M120 260L420 210L640 300L820 220L1010 480L1130 430L1330 760L1430 720L1700 900" t={c[4] - 24} len={34} stroke={RED} w={24} />
        <Person x={620} y={1000} s={1.5} o={graham} mood={k > 0.4 ? "wow" : "calm"} look={0.8} pose={k > 0.4 ? { l: [70, 100], r: [70, 100] } : { l: [20, 14], r: [40, 60] }} id="g2" />
        {range(18).map((i) => <Coin key={i} x={760 + rnd("gc" + i, -90, 90) + k * rnd("gd" + i, 40, 900)} y={940 - i * 17 * (1 - k) + k * k * rnd("ge" + i, 10, 120)} s={0.85} spin={k * i} />)}
        <Tag t={c[4] + 4} x={1370} y={300} size={62} font="head" fill={RED} ink="#fff" r={4}>The great crash</Tag></L>
      <L d={0}>{range(18).map((i) => <g key={i} transform={`translate(${rnd("np" + i, 0, 1900) + osc(f, 60, 30, i / 6)} ${((rnd("nq" + i, 0, 1100) + f * 5) % 1200) - 60}) rotate(${f * 2 + i * 50})`}><rect x={-20} y={-27} width={40} height={54} rx={3} fill="#E8E4F0" opacity={0.75} /></g>)}</L>
    </Stage>
  );
};
/** One small flame, kept safe under a shield while the weather does its worst. */
const Shielded: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const e = S(f, 10, 14);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])}>
      <L d={0}><Sky c={STORM} /><CloudBank y={90} c="#1F2748" lit="#55669A" seed="sf" flip r={180} v={1.2} /></L><L d={0}><Rain v={1.3} o={0.7} /></L>
      <L><Paper d="M-300 900H2300V1300H-300Z" fill="#33375C" lift={12} /><Glow x={960} y={740} r={620} o={0.8} flicker /><Person x={620} y={985} s={1.4} o={graham} mood="calm" look={0.8} pose={{ l: [20, 14], r: [100, 20] }} id="g3" /><g transform="translate(1010 690)"><Lantern s={1.7} lit={1} /></g>
        <g transform={`translate(1010 ${520 - (1 - e) * 500}) scale(${0.4 + e * 0.6})`}><Paper d="M-330 90Q-300 -160 0 -180Q300 -160 330 90Q250 40 165 90Q90 40 0 90Q-90 40 -165 90Q-250 40 -330 90Z" fill={GOOD} lift={14} dir={1} /><path d="M0 -180V60" stroke="#1E6A48" strokeWidth={9} /></g>{range(8).map((i) => { const q = (f / 14 + i / 8) % 1; return <path key={i} d="M0 0l-12 -22M0 0l12 -22" stroke="#DDE8FA" strokeWidth={5} opacity={(1 - q) * e} transform={`translate(${740 + i * 78} ${410 + Math.abs(i - 3.5) * 18 - q * 30})`} />; })}
        <Tag t={c[5]} x={1010} y={235} size={60} font="head">Never destroyed again</Tag></L>
    </Stage>
  );
};
const Student: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])} x={kf(f, [0, dur], [-40, 40])}>
      <L d={0.4}><rect x={-400} y={-300} width={2800} height={1500} fill="#4B5A7E" /><Paper d={rr(420, 110, 1080, 470, 14)} fill="#7B4A34" lift={12} dir={1} /><rect x={446} y={136} width={1028} height={418} fill="#1F4A48" /><T x={960} y={210} size={70} font="hand" fill="#FFF3D0">Price is not value</T><Draw d="M540 470Q640 300 740 420T940 360T1140 430T1380 260" t={6} len={40} stroke="#FFF3D0" w={8} /><path d="M520 480L1400 330" stroke={SUN} strokeWidth={7} strokeDasharray="18 14" /></L>
      <L d={0.9}><Paper d="M-500 880H2500V1700H-500Z" fill="#7A5548" lift={12} /></L><L d={0}><Grade c="#2B1B4A" o={0.22} /></L>
      <L><Glow x={960} y={500} r={1000} o={0.4} /><Person x={500} y={990} s={1.5} o={oldGraham} mood="happy" look={0.8} talk pose={{ l: [20, 14], r: [96, 24] }} id="g4" /><Person x={1370} y={990} s={1.5} o={buffett} flip mood="wow" look={0.8} pose={{ l: [30, 100], r: [40, 100] }} id="wb1" /><Cover x={1220} y={800} s={0.36} r={-8} /><Tag t={c[6] - 2} x={1400} y={235} size={54} font="head">Warren Buffett</Tag></L><L d={0}><Embers n={12} v={0.3} s={0.6} /></L>
    </Stage>
  );
};

/* ================= 5. investor or gambler ================= */
const Temper: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const calm = R(f, c[2] - 20, 24);
  return (
    <Stage z={kf(f, [0, c[1], c[2], dur], [1.0, 1.06, 1.1, 1.22])}>
      <Wood c="#33264F" /><L><Glow x={960} y={520} r={900 * (0.6 + calm * 0.4)} o={0.6} flicker />
        {range(18).map((i) => { const a = f * (0.045 - calm * 0.03) + i * 0.35, r = 560 + (i % 4) * 90; return <g key={i} transform={`translate(${960 + Math.cos(a) * r} ${520 + Math.sin(a) * r * 0.52}) rotate(${f * 3 + i * 40})`} opacity={1 - calm * 0.55}><rect x={-30} y={-38} width={60} height={76} rx={4} fill="#FFF3DC" /><path d="M-18 14L-4 -6L6 6L18 -18" stroke={i % 2 ? RED : GOOD} strokeWidth={6} fill="none" /></g>; })}
        <Star who="young" x={960} y={1010} s={1.6} feel={calm > 0.5 ? "joy" : "worry"} look={0} pose={{ l: calm > 0.5 ? [50, 110] : [110, 40], r: calm > 0.5 ? [50, 110] : [110, 40] }} />
        {calm < 0.5 ? <g transform="translate(960 210)" opacity={1 - calm * 2}><Bulb on={S(f, c[0])} s={1.1} /></g> : null}{f > c[1] - 6 && calm < 0.6 ? <><Tag t={c[1] - 6} x={480} y={330} size={66} font="head">Clever</Tag><Check x={690} y={330} t={c[1] + 8} no s={1} /></> : null}
        <Tag t={c[2]} x={960} y={200} size={84} font="head" fill={SUN}>A steady temper</Tag></L><L d={0}><Embers n={16} /></L>
    </Stage>
  );
};
const ThreeTests: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const bad = f > c[7] - 14;
  const art = [
    <g key="0"><Paper d={rr(-62, -80, 110, 140, 6)} fill="#FFF9EA" lift={5} dir={1} /><path d="M-42 -48H26M-42 -20H26M-42 8H6" stroke="#8A7A9E" strokeWidth={8} /><circle cx={36} cy={24} r={36} fill="#BFE3EC" fillOpacity={0.6} stroke="#33304E" strokeWidth={10} /><path d="M62 50L92 82" stroke="#33304E" strokeWidth={16} strokeLinecap="round" /></g>,
    <g key="1"><Paper d="M0 -88Q50 -56 84 -60Q86 40 0 88Q-86 40 -84 -60Q-50 -56 0 -88Z" fill="#3F7D8C" lift={6} dir={1} /><path d="M-34 0L-8 26L38 -30" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" /></g>,
    <g key="2" transform="translate(0 66)"><Tree x={-20} y={0} s={0.5} c="#6FB070" /><Coin x={52} y={-22} s={0.7} /></g>,
  ];
  return (
    <Stage z={kf(f, [0, c[7], dur], [1.0, 1.05, 1.1])} x={bad ? shake(f, c[7] - 8, 14) : 0}>
      <Wood /><L><Glow x={960} y={380} r={1100} o={0.6} flicker />
        {["Studied carefully", "Reasonably safe", "A fair return"].map((n, i) => { const t = c[4 + i] - 6, e = S(f, t, 11), fall = bad && i === 1 ? R(f, c[7] - 8, 26, (z) => z * z) : 0; return e > 0 ? <g key={n} transform={`translate(${430 + i * 530} ${450 - (1 - e) * 600 + fall * 760}) rotate(${fall * 40})`}><Paper d={rr(-215, -230, 430, 440, 26)} fill={["#FFF3DC", "#E4F0EC", "#FBE7C0"][i]} lift={16} dir={1} /><g transform="translate(0 -60) scale(1.15)">{art[i]}</g><T y={140} size={41} font="head">{n}</T><Check x={170} y={-190} t={t + 14} s={1.1} /></g> : null; })}
        {bad ? <Big t={c[7] - 2} x={960} y={840} size={170} fill="#FF8A7A">Speculation</Big> : null}</L><L d={0}><Embers n={12} /></L>
    </Stage>
  );
};
const Tent: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.12])} x={kf(f, [0, dur], [-30, 30])}>
      <L d={0}><Sky c={NIGHT} /><Stars n={90} h={600} /></L><L d={0.1}><Moon x={360} y={230} r={76} /></L><L d={0.9}><Hill y={900} amp={8} c="#3B4470" seed="tn" /></L>
      <L><Glow x={1240} y={640} r={760} o={0.75} flicker /><Paper d="M820 920L900 480H1580L1660 920Z" fill="#F3E3C2" lift={16} dir={1} />{range(4).map((i) => <path key={i} d={`M${860 + i * 200} 920L${920 + i * 165} 480h82L${960 + i * 200} 920Z`} fill={RED} />)}<Paper d="M840 500L1240 220L1640 500Q1590 540 1540 500Q1490 540 1440 500Q1390 540 1340 500Q1290 540 1240 500Q1190 540 1140 500Q1090 540 1040 500Q990 540 940 500Q890 540 840 500Z" fill={PLUM} lift={12} dir={1} /><path d="M1240 220V130L1330 160L1240 190" stroke="#8A5433" strokeWidth={10} fill={SUN} />
        <path d="M1110 920V690Q1240 590 1370 690V920Z" fill="#2B1B3A" /><Tag t={0} x={1240} y={600} size={54} font="head">{f > c[9] - 4 ? "Speculation" : "Investing?"}</Tag>
        {[0, 1].map((i) => <g key={i} transform={`translate(${1170 + i * 130} ${850 - Math.abs(Math.sin(f / 11 + i)) * 90}) rotate(${f * 6 + i * 40})`}><Paper d={rr(-42, -42, 84, 84, 16)} fill="#fff" lift={6} />{[[-18, -18], [18, 18], [0, 0], [18, -18], [-18, 18]].slice(0, 3 + i * 2).map(([x, y], k) => <circle key={k} cx={x} cy={y} r={8} fill={RED} />)}</g>)}
        <Star who="young" x={500} y={990} s={1.5} feel={f > c[9] ? "smug" : "calm"} look={0.8} pose={{ l: [30, 20], r: [84, 20] }} holdR={<g transform="translate(0 -30)"><Bag s={0.42} /></g>} /><Tag t={c[8] + 6} x={560} y={225} size={58} font="hand" r={-4}>only a little</Tag></L><L d={0}><Embers n={18} /></L>
    </Stage>
  );
};

/* ================= 6. meet Mr. Market ================= */
const OnStage: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const o = R(f, c[0] - 26, 26);
  return (
    <Stage z={kf(f, [0, c[0], dur], [1.0, 1.06, 1.2])}>
      <L d={0.4}><rect x={-400} y={-300} width={2800} height={1700} fill="#33204A" /></L><L><Beam x={960} y={-140} a={90} w={420} len={1200} o={0.7} /><Paper d="M-200 900H2120V1300H-200Z" fill="#7B4A34" lift={14} />{range(9).map((i) => <path key={i} d={`M${960 + (i - 4) * 150} 900L${960 + (i - 4) * 260} 1200`} stroke="#6A3E2C" strokeWidth={6} />)}
        <Market x={960} y={985} s={1.95} look={osc(f, 80, 0.5)} talk={false} /><Glints t={c[0]} at={[[620, 420], [1310, 380], [1260, 700]]} s={1.3} /></L>
      <L d={1.1}>{([-1, 1] as const).map((k) => <g key={k} transform={`translate(${960 + k * (o * 720)} 0) scale(${k} 1)`}><Paper d="M0 -200H1200V1200H0Q60 500 0 -200Z" fill="#A32A35" lift={20} />{range(8).map((i) => <path key={i} d={`M${60 + i * 120} -200Q${100 + i * 120} 500 ${50 + i * 120} 1200`} stroke="#7A1C2A" strokeWidth={26} fill="none" opacity={0.6} />)}</g>)}<Paper d="M-200 -200H2120V90Q1960 190 1800 90Q1640 190 1480 90Q1320 190 1160 90Q1000 190 840 90Q680 190 520 90Q360 190 200 90Q40 190 -200 90Z" fill="#C8353F" lift={14} dir={1} /></L>
      <L><Big t={c[0]} x={960} y={800} size={170} fill="#FFE27A">Mr. Market</Big></L>
    </Stage>
  );
};
const Partners: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, c[2], dur], [1.0, 1.05, 1.12])} x={kf(f, [0, dur], [-30, 30])}>
      <L d={0}><Sky c={MORNING} /></L><L d={0.4}><City y={820} c="#8FB4C8" seed="pt" h={330} lit={0} /></L><L d={0.9}><Paper d="M-500 890H2500V1700H-500Z" fill="#B08A72" lift={12} /></L>
      <L><Shop x={960} y={910} name="Our little shop" wall="#E8C7A0" awn={GOOD} w={820} h={560} lit={0.5} /><path d="M960 330V910" stroke="#fff" strokeWidth={11} strokeDasharray="26 18" /><Star who="young" x={360} y={1000} s={1.4} feel="calm" look={0.8} pose={{ l: [30, 100], r: [30, 100] }} /><Market x={1560} y={1000} s={1.5} />
        {f > c[2] - 6 ? (["Buy?", "Sell?"] as const).map((n, i) => <Pop key={n} t={c[2] + 6 + i * 26} x={960 + i * 300} y={200} r={i ? 6 : -6}><Paper d={rr(-140, -66, 280, 132, 20)} fill={i ? RED : GOOD} lift={12} dir={1} /><T size={74} font="head" fill="#fff">{n}</T></Pop>) : null}<Price x={660} y={210} t={c[2] - 4} n={["60", "71", "44", "58"][Math.min(3, Math.max(0, Math.floor((f - c[2] + 4) / 30)))]} s={0.85} /></L><Drift kind="petal" c={["#FFB7C5", "#fff"]} n={14} />
    </Stage>
  );
};
/** The same share: silly on a sunny day, given away on a gloomy one. */
const Weather: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = R(f, c[4] - 14, 20), sad = g > 0.5;
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.14])}>
      <L d={0}><Sky c={[mix("#3A8FD8", STORM[0], g), mix("#9ADCF0", STORM[1], g), mix("#FFF0B8", STORM[2], g)]} /></L><L d={0.1}><g opacity={1 - g}><Sun x={420} y={230} r={96} rays /></g></L>{g > 0 ? <L d={0.2}><CloudBank y={100 - (1 - g) * 420} c="#2B3558" lit="#5A6898" seed="we" flip r={180} v={1.2} /></L> : null}<L d={0.9}><Hill y={900} amp={6} c={mix("#8CC67C", "#46586A", g)} seed="wf" grass /></L>
      <L><Market x={640} y={990} s={1.5} glad={!sad} look={0.5} brolly={sad} /><g transform={`translate(1360 560) rotate(${osc(f, 60, 3)}) scale(${1.5 - g * 0.85})`}><Paper d="M-170 -110H110L190 0L110 110H-170Q-190 110 -190 90V-90Q-190 -110 -170 -110Z" fill={sad ? "#7F8CA8" : SUN} lift={14} dir={1} /><circle cx={130} r={17} fill="#33264F" /><T x={-40} y={6} size={sad ? 110 : 96} font="head" fill="#33264F">{sad ? "20" : "100"}</T></g><Tag t={c[3]} x={1360} y={870} size={64} font="hand" out={c[4] - 8}>silly</Tag><Tag t={c[4] + 6} x={1360} y={800} size={64} font="hand">nearly free</Tag></L>{g > 0.3 ? <L d={0}><Rain o={0.6} /></L> : <Drift kind="petal" c={["#FFB7C5", "#fff"]} n={16} />}
    </Stage>
  );
};
/** You may shut the window: he shouts on outside while you read. */
const Ignore: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const shut = R(f, c[5] - 6, 16), day = f > c[6] - 20;
  return (
    <Stage z={kf(f, [0, c[5], dur], [1.04, 1.1, 1.2])} x={kf(f, [0, dur], [40, -20])}>
      <L d={0.5}><rect x={-400} y={-300} width={2800} height={1700} fill="#5E4A74" /><Shelves x={40} y={120} w={420} rows={5} seed="ig" /></L><L d={0.9}><Paper d="M-500 890H2500V1700H-500Z" fill="#6B4438" lift={12} /></L>
      <L><Paper d={rr(960, 140, 760, 640, 18)} fill="#7B4A34" lift={14} dir={1} /><svg x={990} y={170} width={700} height={580} viewBox="0 0 700 580"><rect width={700} height={580} fill={day ? "#8FD0F0" : "#33406E"} /><circle cx={560} cy={110} r={50} fill={day ? "#FFE08A" : "#F6EBCB"} /><rect y={440} width={700} height={140} fill={day ? "#B08A72" : "#4A4868"} /><Market x={330} y={640} s={1.42} look={-0.6} talk /></svg>
        {([-1, 1] as const).map((k) => <rect key={k} x={k < 0 ? 990 : 1690 - 350 * shut} y={170} width={350 * shut} height={580} fill={RED} opacity={0.93} />)}{shut > 0.6 ? <g opacity={0.35}>{range(8).map((i) => <path key={i} d={`M${1020 + i * 90} 170V750`} stroke="#8E1F2E" strokeWidth={16} />)}</g> : null}<path d="M950 160H1730" stroke="#C98B30" strokeWidth={22} strokeLinecap="round" />
        <Glow x={560} y={600} r={620} o={0.7} flicker /><g transform="translate(560 960)"><Paper d="M-210 20V-260Q-200 -330 -130 -330H130Q200 -330 210 -260V20Z" fill="#3F7D8C" lift={12} dir={1} /></g><g transform="translate(560 1050)"><Star who="young" s={1.4} feel={shut > 0.6 ? "happy" : "worry"} look={shut > 0.6 ? 0 : 0.9} pose={{ l: [40, 90], r: [40, 90] }} shadow={false} /></g><Cover x={560} y={840} s={0.46} />{shut > 0.6 ? <Tag t={c[5] + 14} x={1340} y={460} size={58} font="hand">{day ? "Back again tomorrow" : "Not today, thank you"}</Tag> : null}</L><L d={0}><Embers n={14} /></L>
    </Stage>
  );
};
const Servant: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.16])}>
      <Lamproom><L><Star who="young" x={620} y={990} s={1.55} feel="smug" look={0.8} pose={{ l: [44, -96], r: [30, 100] }} /><Folk who="market" x={1260} y={990} s={1.55} feel="calm" look={-0.8} pose={{ l: [96, 14], r: [30, 20], lean: -7 }} holdL={<g transform="translate(-20 -20)"><Paper d="M-120 0H120Q110 22 70 22H-70Q-110 22 -120 0Z" fill="#DDE3F0" lift={6} dir={1} /><T y={-52} size={92} font="head" fill="#FFE27A">60?</T></g>} />
        <Tag t={c[7]} x={440} y={150} size={66} font="head" fill={GOOD} ink="#fff">Your servant</Tag><Tag t={c[8]} x={1470} y={150} size={60} font="head">Your guide</Tag><Check x={1690} y={150} t={c[8] + 14} s={1.4} no /></L></Lamproom>
    </Stage>
  );
};

/* ================= 7. the shop that cost less than its cash ================= */
const RealPage: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.2])}><Wood /><L><OpenBook x={960} y={560} s={1.75} turn={f < 14 ? f / 14 : 0}><g transform={`translate(-178 176) scale(${S(f, 6) * 0.5})`}><Folk who="market" feel="joy" pose={{ l: [130, 10], r: [130, 10] }} /></g><T x={-178} y={-150} size={36} font="hand">Once upon a time</T><g transform={`translate(178 150) scale(${S(f, c[0] - 8) * 0.34})`}><Shop x={0} y={0} name="A&P" wall="#D9784E" awn={RED} w={760} h={560} lit={0.6} /></g><T x={178} y={-150} size={36} font="hand" fill={RED} o={R(f, c[0] - 6, 10)}>And this one is real</T></OpenBook></L><L d={0}><Grade c="#2B1B4A" o={0.2} /></L><L><Glow x={960} y={420} r={1100} c="#FFAE5C" o={0.5} flicker /></L><L d={0}><Embers n={14} /></L></Stage>
  );
};
const Grocer: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const drop = R(f, c[3] - 20, Math.max(30, c[4] - c[3] + 20), (t) => t);
  const v = Math.round(494 - drop * 458);
  return (
    <Stage z={kf(f, [0, c[2], c[4], dur], [1.1, 1.0, 1.02, 1.08])} x={kf(f, [0, c[2], dur], [-160, 0, 40]) + shake(f, c[4], 12)}>
      <L d={0}><Sky c={[mix("#4C7CC0", "#1B2348", drop), mix("#BBD6E8", "#4A4E78", drop), mix("#FFE6C0", "#A98C94", drop)]} /></L><L d={0.4}><City y={850} c={mix("#7F9CC4", "#2E3866", drop)} seed="ap" h={380} lit={0.2 + drop * 0.2} /></L><L d={0.9}><Paper d="M-500 890H2500V1700H-500Z" fill={mix("#A9917E", "#4A4868", drop)} lift={12} /></L>
      <L><Shop x={560} y={905} name="A&P" wall="#D9784E" awn={RED} w={760} h={560} lit={0.6} /><Person x={270} y={1000} s={1.15} o={mother} mood="happy" look={0.8} pose={{ l: [20, 14], r: [40, 40] }} id="s1" /><Person x={840} y={1000} s={1.15} o={{ ...buffett, top: "#8E5BA6", glasses: false }} mood="calm" look={-0.8} pose={{ l: [30, 40], r: [20, 14] }} id="s2" />
        <Draw d={`M1080 260Q1180 230 1240 280`} t={c[2] - 6} len={14} stroke={BRASS} w={18} /><path d="M1240 280L1330 420L1390 370L1500 640L1560 600L1760 850" stroke={RED} strokeWidth={drop > 0.01 ? 20 : 0} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${drop} 2`} />
        {f > c[2] - 4 ? <Pop t={c[2] - 4} x={1500} y={190}><Paper d={rr(-240, -96, 480, 192, 20)} fill={drop > 0.95 ? RED : "#FFF3DC"} lift={14} dir={1} /><T y={-10} size={130} font="head" fill={drop > 0.95 ? "#fff" : "#231a3b"}>{`$${v}`}</T><T y={72} size={34} fill={drop > 0.95 ? "#fff" : "#6B5A78"}>one share</T></Pop> : null}<Tag t={c[2]} x={1130} y={390} size={46}>1929</Tag><Tag t={c[3]} x={1620} y={945} size={46}>1938</Tag></L><Grade c="#1B1238" o={drop * 0.16} />
    </Stage>
  );
};
const Bargain: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const tilt = kf(f, [0, c[5], c[6] - 4, c[6] + 14], [0, -5, -5, 11]), fr = f > c[8] - 6;
  return (
    <Stage z={kf(f, [0, c[7], dur], [1.0, 1.02, 1.12])}>
      <Wood /><L><Glow x={960} y={380} r={1100} o={0.65} flicker /><Paper d="M-200 960H2120V1300H-200Z" fill="#7B4A34" lift={16} /><Paper d="M925 960L948 330H972L995 960Z" fill={BRASS} lift={10} dir={1} /><g transform={`translate(960 340) rotate(${tilt})`}><Paper d={rr(-560, -13, 1120, 26, 12)} fill={BRASS} lift={8} dir={1} /><circle r={28} fill="#C98B30" />
        {([-1, 1] as const).map((k) => <g key={k} transform={`translate(${k * 520} 0) rotate(${-tilt})`}><path d="M0 0L-200 330M0 0L200 330" stroke="#E9D9A8" strokeWidth={6} /><Paper d="M-236 330H236Q210 396 100 404H-100Q-210 396 -236 330Z" fill={BRASS} lift={10} dir={1} />
          {k < 0 ? <g transform={`translate(0 ${200 - (1 - S(f, c[5] - 16, 11)) * 700})`}><Paper d={rr(-170, -90, 340, 210, 16)} fill="#FFF3DC" lift={10} dir={1} /><T y={-28} size={46}>Price of the</T><T y={30} size={39} font="head">whole company</T></g> : <g transform={`translate(0 ${330 - (1 - S(f, c[6] - 24, 11)) * 760})`}>{range(5).map((i) => <Stack key={i} x={-150 + i * 72} y={0} n={7 + (i % 3) * 4} s={0.95} />)}<g transform="translate(110 -10)">{range(3).map((i) => <Paper key={i} d={rr(-50 + (i % 2) * 10, -64 - i * 62, 100, 58, 5)} fill={["#B98046", "#A5653F", "#C98F4E"][i]} lift={5} dir={1} />)}</g></g>}</g>)}</g>
        <Tag t={c[6]} x={1480} y={860} size={46} font="head" sub="after paying the bills">Cash and goods</Tag>
        {fr ? <Big t={c[8] - 4} x={960} y={190} size={150} fill="#FFE27A">The rest: free!</Big> : null}{["Shops", "Name", "Future"].map((n, i) => <Tag key={n} t={c[7] - 4 + i * 12} x={620 + i * 340} y={620 + (i % 2) * 90} size={50} font="hand" fill={SUN}>{n}</Tag>)}</L><L d={0}><Embers n={14} /></L>
    </Stage>
  );
};
const VoteWeigh: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const w = S(f, c[10] - 14, 9);
  return (
    <Stage z={kf(f, [0, c[10], dur], [1.0, 1.02, 1.1])} x={kf(f, [0, c[10] - 20, c[10], dur], [-190, -170, 180, 200])}>
      <L d={0}><Sky c={DUSK} /></L><L d={0.4}><City y={840} c="#5A3E7A" seed="vw" h={300} lit={0.5} /></L><L d={0.9}><Paper d="M-500 890H2500V1700H-500Z" fill="#54406E" lift={12} /></L>
      <L><Glow x={500} y={600} r={560} o={0.4} />{(["baker", "smith", "inn"] as const).map((k, i) => <Folk key={k} who={k} x={190 + i * 310} y={960} s={1.1} feel={["joy", "wow", "worry"][i] as "joy"} look={osc(f, 30, 0.9, i / 3)} pose={{ l: [30, 30], r: [140 + osc(f, 14, 14, i / 3), 6] }} holdR={<g transform="translate(0 -40)"><Paper d={rr(-52, -60, 104, 80, 8)} fill={[GOOD, RED, "#FFF3DC"][Math.floor(f / 24 + i) % 3]} lift={5} dir={1} /><T y={-20} size={50} font="head" fill={Math.floor(f / 24 + i) % 3 === 2 ? "#33264F" : "#fff"}>{["▲", "▼", "?"][Math.floor(f / 24 + i) % 3]}</T></g>} />)}<Tag t={c[9]} x={500} y={330} size={62} font="head">Short run: votes</Tag>
        <g transform="translate(1440 940)"><Paper d="M-250 0L-200 -190H200L250 0Z" fill="#3F7D8C" lift={12} dir={1} /><circle cy={-94} r={72} fill="#FFF3DC" /><path d="M0 -94V-152" stroke={RED} strokeWidth={9} strokeLinecap="round" transform={`rotate(${w * 100 - 40} 0 -94)`} /><Paper d={rr(-260, -232, 520, 42, 10)} fill={BRASS} lift={8} dir={1} /><g transform={`translate(0 ${-232 - (1 - w) * 420})`}><Shop x={0} y={0} s={0.62} name="A&P" wall="#D9784E" awn={RED} w={520} h={400} lit={0.6} /></g></g><Tag t={c[10]} x={1440} y={260} size={62} font="head" fill={SUN}>Long run: weight</Tag></L><L d={0}><Embers n={14} /></L>
    </Stage>
  );
};

/* ================= 8. the defensive investor ================= */
const Garden: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.14])} x={kf(f, [0, dur], [-50, 40])}>
      <L d={0}><Sky c={MORNING} /></L><L d={0.08}><Sun x={420} y={220} r={86} rays /></L><L d={0.4}><Hill y={780} amp={50} c="#A9D6B0" seed="gd" trees="round" tc="#7FBE8E" ts={0.4} /></L><L><Hill y={890} amp={6} c="#8CC67C" seed="ge" grass />
        <House x={560} y={900} s={0.9} wall="#F3E3C2" roof="#B5533C" smoke /><Tree x={960} y={930} s={1.15} c="#6FB070" /><Tree x={1620} y={930} s={1.15} c="#6FB070" /><path d="M985 640Q1290 900 1600 640" stroke="#8A5433" strokeWidth={9} fill="none" /><g transform={`translate(1290 772) rotate(${osc(f, 90, 4)})`}><g transform="rotate(-78) translate(0 196)"><Star who="young" s={0.95} feel="joy" pose={{ l: [150, 110], r: [30, 60] }} shadow={false} /></g><Paper d="M-290 -90Q-140 60 0 62Q140 60 290 -90Q190 110 0 116Q-190 110 -290 -90Z" fill="#E8A24A" lift={12} dir={1} /></g>
        {range(16).map((i) => <Paper key={i} d={`M${-80 + i * 130} 1010V900L${-55 + i * 130} 870L${-30 + i * 130} 900V1010Z`} fill="#FFF8EA" lift={5} dir={1} />)}<path d="M-200 940H2100" stroke="#FFF8EA" strokeWidth={14} />
        <Tag t={c[0]} x={1000} y={260} size={68} font="head">The defensive investor</Tag></L><Drift kind="petal" c={["#FFB7C5", "#fff"]} n={18} />
    </Stage>
  );
};
const Seesaw: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const lean = kf(f, [0, c[3] - 30, c[3], c[3] + 24, c[4] - 40, c[4] - 14, c[5], c[6] + 12], [0, 0, 9, -9, 0, 12, 12, 0]);
  const a = 0.5 + lean / 48;
  return (
    <Stage z={kf(f, [0, c[4], dur], [1.08, 1.0, 1.06])}>
      <L d={0}><Sky c={["#3A6FB0", "#A9D3E8", "#FFE6C0"]} /></L><L d={0.4}><Hill y={800} amp={40} c="#8FBFA8" seed="ss" trees="round" tc="#6FA88A" ts={0.4} /></L><L d={0.9}><Hill y={920} amp={6} c="#7FB56C" seed="st" /></L>
      <L><Glow x={960} y={600} r={900} o={0.4} /><Paper d="M960 740L1070 940H850Z" fill="#7B4A34" lift={12} dir={1} /><g transform={`translate(960 740) rotate(${lean})`}><Paper d={rr(-700, -16, 1400, 32, 14)} fill="#C98B5E" lift={10} dir={1} />
        {([-1, 1] as const).map((k) => { const h = k > 0 ? a : 1 - a; return <g key={k} transform={`translate(${k * 480} -16)`}><Bucket x={0} y={0} s={2} c={k > 0 ? "#D9843B" : "#3F7D8C"} fill={0.15 + h * 0.8} water={k > 0 ? "#F2B632" : "#BFE0EC"} /><T y={-60} size={64} font="head" fill="#fff">{k > 0 ? "Shares" : "Bonds"}</T></g>; })}</g>
        {f > c[5] - 8 ? <Flow t={c[5] - 8} until={c[6] + 14} from={[1420, 560]} to={[520, 540]} arc={230} n={8} v={34} s={0.8} /> : null}
        <Tag t={c[1]} x={960} y={350} size={76} font="head" out={c[3] - 16}>Half and half</Tag><Tag t={c[3]} x={960} y={350} size={62} font="head" out={c[4] - 30} sub="and never more than three quarters">Never under a quarter</Tag>{f > c[4] - 30 ? <Tag t={c[4] - 4} x={960} y={260} size={62} font="head" fill={SUN}>Set it level again</Tag> : null}<g opacity={R(f, c[4] - 20, 10)}><g transform="translate(1700 260) scale(.75)"><Clock x={0} y={0} v={1} /></g></g></L><Drift kind="petal" c={["#fff"]} n={12} />
    </Stage>
  );
};
/** The same coins each month; fish at the market cost less some months, so they buy more. */
const Monthly: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const n = [2, 3, 6, 4], pr = [30, 20, 10, 15];
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])} x={kf(f, [0, dur], [-30, 30])}>
      <Bay sky={MORNING} town={0.8} lit={0.1} sun={[1600, 180]} quay={900} />
      <L>{n.map((k, i) => { const t = c[7] - 14 + i * Math.max(16, (c[8] - c[7]) / 3), e = S(f, t, 11), hot = i === 2 && f > c[8]; return e > 0 ? <g key={i} transform={`translate(${330 + i * 420} ${490 - (1 - e) * 500}) scale(${hot ? 1.06 : 1})`}>{hot ? <Glow x={0} y={60} r={360} o={0.8} /> : null}<Paper d={rr(-180, -330, 360, 760, 26)} fill="#FFF9EA" lift={14} dir={1} /><path d="M-180 -262V-304Q-180 -330 -154 -330H154Q180 -330 180 -304V-262Z" fill={RED} /><T y={-294} size={42} font="head" fill="#fff">{`Month ${i + 1}`}</T><Stack x={0} y={-130} n={5} s={0.95} /><T y={-84} size={34}>the same 60 coins</T><path d="M-140 -50H140" stroke="#E2D2AE" strokeWidth={5} />{range(k).map((j) => <g key={j} transform={`translate(${-86 + (j % 3) * 86} ${30 + Math.floor(j / 3) * 110}) scale(${S(f, t + 14 + j * 4, 11)})`}><Paper d={rr(-36, -46, 72, 92, 6)} fill={GOOD} lift={4} dir={1} /><path d="M-20 16L-6 -4L6 8L20 -18" stroke="#fff" strokeWidth={6} fill="none" /></g>)}<T y={360} size={40} font="head" fill={hot ? GOOD : "#6B5A78"}>{`${pr[i]} coins each`}</T></g> : null; })}</L>
      <L d={0}><g opacity={R(f, c[7] + 20, 14)}><T x={960} y={52} size={34} fill="#1B1F3F">Example: cheaper months buy more shares</T></g></L>
    </Stage>
  );
};
const Index: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = kf(f, [c[9] - 30, dur], [0, 26]);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.14])}>
      <L d={0}><Sky c={DUSK} /></L><L d={0.1}><Glow x={960} y={420} r={900} o={0.7} /></L><L d={0.4}><Hill y={820} amp={30} c="#6A4A86" seed="ix" /></L><L d={0.9}><Paper d="M-500 910H2500V1700H-500Z" fill="#54406E" lift={12} /></L>
      <L><g transform="translate(1040 940)">{range(26).map((i) => { const e = S(f, c[9] - 30 + i * 2, 12); return i < g + 4 && e > 0 ? <g key={i} transform={`translate(${-330 + (i % 9) * 82} ${-210 - Math.floor(i / 9) * 88 - (1 - e) * 500}) rotate(${rnd("bi" + i, -9, 9)})`}><Paper d={rr(-37, -46, 74, 92, 7)} fill={["#3F7D8C", RED, GOOD, "#E0A83E", "#7A4FA3"][i % 5]} lift={5} dir={1} /><path d="M-20 14L-6 -4L6 6L20 -18" stroke="#fff" strokeWidth={6} fill="none" /></g> : null; })}<Paper d="M-420 -210H420L340 0H-340Z" fill="#B98046" lift={14} dir={1} />{range(4).map((i) => <path key={i} d={`M${-400 + i * 14} ${-168 + i * 46}H${400 - i * 14}`} stroke="#8A5433" strokeWidth={8} opacity={0.6} />)}<Tag t={c[9]} x={0} y={-100} size={66} font="head">A broad index fund</Tag></g><Star who="young" x={350} y={990} s={1.45} feel="joy" look={0.8} pose={{ l: [24, 20], r: [84, 14] }} /></L><L d={0}><Embers n={20} /></L>
    </Stage>
  );
};

/* ================= 9. the margin of safety ================= */
const ThreeWords: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.0, 1.06, 1.16])}>
      <Lamproom warm={1.1}><L><Person x={440} y={990} s={1.55} o={oldGraham} mood="happy" look={0.8} talk={f < c[1]} pose={{ l: [20, 14], r: [84, 30] }} id="g5" />
        {["Margin", "of", "safety"].map((w, i) => <g key={w} transform={`translate(1200 ${330 + i * 190})`}><Pop t={c[1] - 2 + i * 9} x={0} y={0} r={[-2, 2, -1][i]}><Paper d={rr([-330, -120, -310][i], -84, [660, 240, 620][i], 168, 14)} fill={["#A5653F", "#C98B5E", "#A5653F"][i]} lift={14} dir={1} /><T size={[150, 110, 150][i]} font="head" fill="#FFF3DC">{w}</T></Pop></g>)}</L></Lamproom>
    </Stage>
  );
};
const LoadLine: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const storm = R(f, c[4] + 20, 44);
  return (
    <Stage z={kf(f, [0, c[3], dur], [1.12, 1.0, 1.08])} x={kf(f, [0, dur], [-60, 40])}>
      <Bay sky={[mix("#4C7CC0", STORM[0], storm), mix("#A9D0E8", STORM[1], storm), mix("#FFE6C0", STORM[2], storm)]} town={0.7} lit={0.1 + storm * 0.5} sun={[1500, 220 + storm * 1800]} quay={1130} />{storm > 0 ? <L d={0.2}><CloudBank y={90 - (1 - storm) * 420} c="#2B3558" lit="#5A6898" seed="ll" flip r={170} v={1} /></L> : null}
      <L><Ferry x={960} y={880} s={1.42} load={10} line><g transform="translate(-40 -290)"><Star who="young" x={0} y={-2} s={0.5} feel="happy" look={0.6} pose={{ l: [30, 20], r: [150, 60] }} shadow={false} /></g></Ferry>
        <Tag t={c[3]} x={420} y={250} size={64} font="head" sub="could carry">40 people</Tag><Tag t={c[4]} x={1460} y={330} size={64} font="head" fill={SUN} sub="on board">20 people</Tag></L>{storm > 0.1 ? <L d={0}><Rain o={0.5 * storm} /></L> : null}
    </Stage>
  );
};
const Gap65: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const a = R(f, c[5] - 6, 22), b = R(f, c[6] - 12, 20), g = R(f, c[7] - 6, 20), wrong = f > c[8] - 4;
  const y = (v: number) => 900 - v * 5.8;
  return (
    <Stage z={kf(f, [0, c[7], dur], [1.04, 1.06, 1.14])} x={kf(f, [0, dur], [-30, 40]) + shake(f, c[8], 10)}>
      <L d={0}><Sky c={wrong ? STORM : ["#24346E", "#6A6AA8", "#E0A47A"]} /><Stars n={wrong ? 0 : 60} h={400} /></L><L d={0.4}><Hill y={840} amp={30} c="#3E4478" seed="g6" /></L><L d={0.9}><Paper d="M-500 900H2500V1700H-500Z" fill="#4A4470" lift={12} /></L>
      <L><Paper d={`M640 900V${900 - a * 580}H900V900Z`} fill="#3F7D8C" lift={14} dir={1} /><Paper d={`M1040 900V${900 - b * 377}H1300V900Z`} fill={SUN} lift={14} dir={1} />
        {g > 0 ? <g opacity={g}><Glow x={1170} y={y(82)} r={330} o={0.8} flicker /><rect x={1040} y={y(100)} width={260} height={(35 * 5.8) - 6} rx={10} fill="#FFE27A" fillOpacity={0.3} stroke="#FFE27A" strokeWidth={8} strokeDasharray="20 14" /></g> : null}{a > 0.9 ? <path d={`M600 ${y(100)}H1340`} stroke="#fff" strokeWidth={6} strokeDasharray="12 16" /> : null}
        {a > 0.5 ? <T x={770} y={420} size={110} font="head" fill="#fff">100</T> : null}{b > 0.5 ? <T x={1170} y={620} size={110} font="head" fill="#3E2350">65</T> : null}<Tag t={c[5]} x={770} y={250} size={46}>What it is worth</Tag><Tag t={c[6]} x={1170} y={830} size={46}>What you pay</Tag>{g > 0.5 ? <T x={1170} y={y(82)} size={38} font="hand" fill="#FFF3DC">room to be wrong</T> : null}
        <Star who="young" x={330} y={985} s={1.4} feel={wrong ? "wow" : "calm"} look={0.8} pose={wrong ? { l: [60, 90], r: [60, 90] } : { l: [30, 20], r: [30, 110] }} />{wrong ? <g opacity={R(f, c[8] - 4, 8)}><Paper d="M1590 380Q1540 250 1640 210Q1700 130 1790 200Q1890 210 1870 310Q1900 390 1800 400H1630Z" fill="#5A6898" lift={12} dir={1} /><path d="M1730 400L1680 520H1740L1690 660L1830 480H1770L1800 400Z" fill="#FFE27A" /></g> : null}</L>
    </Stage>
  );
};
const Pit: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const fall = R(f, c[9] - 4, 24, (t) => t * t), climb = kf(f, [c[10] - 40, dur - 12], [0, 1]);
  const px = kf(f, [0, c[9]], [320, 560]) + fall * 210 + climb * 930;
  const stair = [[1780, 420], [1720, 560], [1650, 620], [1565, 680], [1475, 740], [1385, 800], [1290, 860]].find(([x]) => px >= x - 34)?.[1] ?? 900;
  return (
    <Stage z={kf(f, [0, c[9], c[10], dur], [1.08, 1.1, 1.0, 1.04])} y={shake(f, c[9] + 18, 14)}>
      <L d={0}><Sky c={["#1B2348", "#4A4E88", "#C08A9A"]} /><Stars n={70} h={420} /></L><L d={0.3}><Hill y={760} amp={60} c="#3A3F70" seed="pi" /></L>
      <L><Paper d="M-300 420H620V900H1260L1290 860H1360L1385 800H1450L1475 740H1540L1565 680H1630L1650 620H1700L1720 560H1770L1780 420H2300V1400H-300Z" fill="#5A4A78" lift={16} /><Star who="young" x={px} y={fall < 1 ? 422 + fall * 478 : stair + 2} s={0.8} feel={fall > 0 && fall < 1 ? "wow" : climb > 0 ? "grit" : "happy"} look={0.8} pose={{ walk: f < c[9] || climb > 0 ? 1.1 : 0, l: fall > 0 && fall < 1 ? [140, 10] : [40, 40], r: fall > 0 && fall < 1 ? [140, 10] : [40, 40] }} shadow={false} />
        <Tag t={2} x={250} y={620} size={58} font="head">100</Tag><Tag t={c[9] + 16} x={820} y={215} size={84} font="head" fill={RED} ink="#fff">Lose half</Tag><T x={1080} y={840} size={92} font="head" fill="#FF9A8A" o={R(f, c[9] + 18, 10)}>50</T><Tag t={c[10]} x={1480} y={180} size={84} font="head" fill={SUN}>Must double</Tag>
        <Draw d="M1180 690Q1330 500 1640 390" t={c[10] - 4} len={30} stroke="#FFE27A" w={16} /></L><L d={0}><Embers n={12} /></L>
    </Stage>
  );
};

/* ================= 10. your worst enemy ================= */
const Mirror: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const o = R(f, c[2] - 24, 24);
  return (
    <Stage z={kf(f, [0, c[2] - 24, c[2], dur], [1.0, 1.06, 1.12, 1.34])} y={kf(f, [0, c[2], dur], [0, 0, 40])}>
      <L d={0.4}><rect x={-400} y={-300} width={2800} height={1700} fill="#2E2146" /></L><L d={0.9}><Paper d="M-500 900H2500V1700H-500Z" fill="#4A2F3E" lift={12} /></L><L><Glow x={960} y={480} r={900} o={0.5} flicker />
        <g transform={`translate(${-o * 900} 0)`}><Person x={420} y={985} s={1.45} o={{ skin: "#E8B48C", hair: "#33263B", style: "hat", top: "#33263B", wear: "suit", tie: RED, stache: true }} mood="smug" look={0.7} pose={{ l: [44, -90], r: [40, 60] }} id="bk" />{f > c[1] ? <Check x={420} y={740} t={c[1] + 10} no s={1.4} /> : null}</g><g transform={`translate(${o * 1000} 0)`}><Draw d="M1240 400L1370 460L1430 400L1540 640L1600 590L1720 820" t={c[1]} len={24} stroke={RED} w={26} />{f > c[1] + 20 ? <Check x={1560} y={400} t={c[1] + 26} no s={1.4} /> : null}</g>
        <g transform="translate(960 940)"><Paper d="M-260 0V-560Q-260 -760 0 -780Q260 -760 260 -560V0Z" fill="#C98B30" lift={18} dir={1} /><clipPath id="mir"><path d="M-220 -20V-560Q-220 -720 0 -740Q220 -720 220 -560V-20Z" /></clipPath><g clipPath="url(#mir)"><rect x={-240} y={-800} width={480} height={800} fill="#8FB4D0" /><Glow x={0} y={-420} r={420} o={0.4} />{o > 0 ? <g opacity={o}><Star who="young" x={0} y={90} s={1.75} feel={f > c[2] + 20 ? "wow" : "calm"} look={0} pose={{ l: [24, 20], r: f > c[2] + 20 ? [60, 110] : [24, 20] }} shadow={false} /></g> : <rect x={-240} y={-800} width={480} height={800} fill="#6A5A8E" />}<path d="M-240 -300L100 -780H190L-240 -170Z" fill="#fff" opacity={0.22} /></g></g><Glints t={c[2]} at={[[680, 280], [1240, 330], [1230, 800]]} s={1.3} /></L><L d={0}><Embers n={14} /></L>
    </Stage>
  );
};
const Crowd: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const pts: [number, number][] = [[-100, 800], [260, 720], [620, 560], [900, 330], [1080, 190], [1190, 260], [1330, 640], [1480, 860], [1800, 900], [2200, 900]];
  const yAt = (x: number) => { let i = 0; while (i < pts.length - 2 && pts[i + 1][0] < x) i++; const [a, b] = [pts[i], pts[i + 1]], q = Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))); return a[1] + (b[1] - a[1]) * q * q * (3 - 2 * q); };
  let d = `M-300 1400V${yAt(-100)}`; for (let x = -100; x <= 2200; x += 20) d += `L${x} ${yAt(x).toFixed(1)}`;
  const x = kf(f, [0, c[3], c[4], c[5] - 4, c[6]], [200, 420, 960, 1080, 1560]);
  const col = f < c[4] - 6 ? "joy" : f < c[5] ? "wow" : "sad";
  return (
    <Stage z={kf(f, [0, c[4], c[5], c[6], dur], [1.1, 1.0, 1.0, 1.06, 1.14])} x={kf(f, [0, c[4], c[6], dur], [-150, 0, 60, 160])} y={shake(f, c[5] + 10, 16) + kf(f, [0, c[4], c[5], c[6]], [0, -130, -130, 0])}>
      <L d={0}><Sky c={f > c[5] ? STORM : ["#3A6FB0", "#F0A88A", "#FFE6A8"]} /></L><L d={0.3}><City y={860} c={f > c[5] ? "#2E3866" : "#A9729A"} seed="cw" h={300} lit={0.3} /></L>
      <L><Paper d={`${d}V1400Z`} fill="#6E4A8E" lift={16} /><path d={d.replace("M-300 1400V", "M-100 ")} stroke="#FFE27A" strokeWidth={12} fill="none" />{(["inn", "baker", "smith"] as const).map((w, i) => { const px = x - 130 * (i + 1); return <Folk key={w} who={w} x={px} y={yAt(px) + 6} s={0.62} feel={col} look={0.8} pose={{ walk: f < c[6] ? 1.7 : 0, l: col === "sad" ? [20, 10] : [140, 10], r: col === "sad" ? [20, 10] : [140, 10] }} shadow={false} />; })}<Star who="young" x={x} y={yAt(x) + 6} s={0.8} feel={f > c[6] ? "sad" : col} look={0.8} pose={{ walk: f < c[6] ? 1.7 : 0, l: f > c[5] ? [60, 100] : [140, 10], r: f > c[5] ? [60, 100] : [140, 10] }} shadow={false} />
        <Tag t={c[3]} x={420} y={340} size={60} font="hand" out={c[4] + 20}>We are so clever!</Tag><Tag t={c[4]} x={1400} y={60} size={60} font="hand" out={c[5] + 4} r={4}>Buy! Buy! Buy!</Tag><Tag t={c[6]} x={620} y={800} size={62} font="head" fill={RED} ink="#fff">Sell at the bottom</Tag></L>{f > c[5] ? <L d={0}><Rain o={0.4} /></L> : null}
    </Stage>
  );
};
const OneBet: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = R(f, c[9] - 20, 44);
  return (
    <Stage z={kf(f, [0, c[8], dur], [1.08, 1.02, 1.0])}>
      <L d={0}><Sky c={["#1B2A60", "#5A5C9E", "#FFC08A"]} /><Stars n={80} h={460} /></L><L d={0.4}><City y={860} c="#33386E" seed="ob" h={360} lit={0.5} /></L><L d={0.9}><Paper d="M-500 900H2500V1700H-500Z" fill="#4A4470" lift={12} /></L>
      <L><Person x={330} y={990} s={1.45} o={graham} mood={g > 0.6 ? "wow" : "calm"} look={0.8} pose={{ l: [20, 14], r: [84, 14] }} id="g6" /><Glow x={1400} y={600} r={700 * g} o={0.8} flicker />
        {range(6).map((i) => <Stack key={i} x={640 + i * 62} y={930 + (i % 2) * 12} n={3 + (i % 3)} s={0.85} />)}<Tag t={c[7] + 8} x={790} y={760} size={44}>all his other work</Tag>
        {range(7).map((i) => <Stack key={i} x={1200 + i * 72} y={930 + (i % 2) * 12} n={1 + g * (30 - Math.abs(i - 3) * 5)} s={0.95} />)}<Tag t={c[8]} x={1400} y={270} size={46} fill={SUN}>one insurance company</Tag>{g > 0.9 ? <Glints t={c[9] + 24} at={[[1190, 480], [1420, 260], [1640, 520]]} s={1.4} /> : null}<Tag t={c[7] - 20} x={700} y={270} size={58} font="head">1948</Tag></L><L d={0}><Embers n={18} /></L>
    </Stage>
  );
};
const Prepared: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const e = S(f, c[10] - 4, 14), q = R(f, c[10] - 34, 30);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.2])}>
      <L d={0}><Sky c={NIGHT} /><Stars n={140} h={760} /></L><L d={0.3}><Hill y={820} amp={50} c="#24305E" seed="pr" trees="pine" tc="#1B2550" ts={0.6} /></L><L d={0.9}><Hill y={920} amp={8} c="#2F3E72" seed="ps" /></L>
      <L><Glow x={1080} y={720} r={720 * e} o={0.85} flicker /><Star who="ezra" x={760} y={1000} s={1.5} feel="happy" look={0.8} pose={{ l: [20, 10], r: [96, 10] }} /><g transform="translate(1080 560)"><Lantern s={1.8} lit={e} /></g>{q > 0 && e < 0.9 ? <g transform={`translate(${1700 - q * 620} ${120 + q * 600})`}><circle r={16} fill="#FFF3C8" /><path d="M0 0L200 -190" stroke="#FFE9A8" strokeWidth={10} strokeLinecap="round" opacity={0.7} /></g> : null}<Tag t={c[10] + 8} x={1360} y={330} size={62} font="head">Luck finds the prepared</Tag></L><L d={0}><Embers n={24} /></L>
    </Stage>
  );
};

/* ================= 12 and 13. your turn, and goodnight ================= */
const Envelope: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const w = R(f, c[5], Math.max(20, c[6] - c[5] - 30));
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.2])}>
      <Wood c="#5E3A2A" /><L><Glow x={1500} y={260} r={1200} o={0.7} flicker /><g transform="translate(700 520) rotate(-4)"><Paper d={rr(-330, -270, 660, 540, 10)} fill="#FFF9EA" lift={20} dir={1} /><T y={-180} size={66} font="hand" fill="#33304E">What I think</T><T y={-104} size={66} font="hand" fill="#33304E">it is worth:</T><clipPath id="wr"><rect x={-300} y={-60} width={600 * w} height={300} /></clipPath><g clipPath="url(#wr)"><T y={80} size={200} font="hand" fill={GOOD}>60</T></g></g>
        <g transform="translate(1400 600) rotate(5)"><Paper d={rr(-260, -180, 520, 360, 10)} fill="#C8553D" lift={18} dir={1} /><path d="M-260 -170L0 40L260 -170" stroke="#8E2F24" strokeWidth={10} fill="none" /><T y={110} size={66} font="head" fill="#FFF3DC">The price</T><circle cy={20} r={48} fill={SUN} /><T y={22} size={46} font="head">?</T></g><Tag t={c[6] - 26} x={420} y={210} size={54} font="head" fill={SUN}>First</Tag><Tag t={c[6]} x={1400} y={370} size={54} font="head">Then</Tag></L><L d={0}><Embers n={12} /></L>
    </Stage>
  );
};
const Easy: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, c[8], dur], [1.0, 1.08, 1.16])} x={kf(f, [0, dur], [30, -20])}>
      <Lamproom warm={1.1}><L>{f < c[8] - 50 ? <OpenBook x={1180} y={620} s={0.95} turn={f < 16 ? f / 16 : 0}><T x={-180} y={-60} size={58} font="head" fill="#A79C90">Ratios</T><Draw d="M-280 -60H-80" t={c[7]} len={12} stroke={RED} w={10} /><T x={180} y={-20} size={64} font="hand" fill={GOOD}>Temper</T><Heart x={180} y={70} s={0.7} /></OpenBook> : <g transform="translate(1220 870)"><Glow x={0} y={-200} r={420} o={0.6} /><Tree x={0} y={0} s={0.5 + 1.1 * R(f, c[8] - 50, 70)} c="#6FB070" />{range(8).map((i) => <Coin key={i} x={rnd("ez" + i, -80, 80)} y={-rnd("ey" + i, 230, 380)} s={0.6 * S(f, c[8] - 20 + i * 5, 11)} spin={f / 20 + i} />)}</g>}
        <Star who="ezra" x={560} y={990} s={1.55} feel="happy" talk={f < dur - 20} look={0.7} pose={{ l: [20, 10], r: [70, 30] }} /></L></Lamproom>
    </Stage>
  );
};
const PriceValue: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = R(f, c[2] - 14, 26);
  return (
    <Stage z={kf(f, [0, c[2], dur], [1.02, 1.0, 1.06])}>
      <Bay sky={DUSK} town={0.8} lit={0.6} sun={[960, 420]} quay={900} />
      <L><Market x={430 - g * 90} y={1000} s={1.4} look={0.6} /><g transform={`translate(${g * 90} 0)`}><Star who="young" x={1470} y={1000} s={1.45} feel="happy" look={-0.7} pose={{ l: [60, 100], r: [30, 20] }} /><g transform="translate(1390 760) rotate(-6)"><Paper d={rr(-70, -56, 140, 112, 6)} fill="#FFF9EA" lift={6} dir={1} /><T y={4} size={78} font="head" fill={GOOD}>60</T></g></g>
        <Big t={c[0]} x={430 - g * 90} y={150} size={140} fill="#FFE27A">Price</Big><Big t={c[1]} x={1470 + g * 90} y={150} size={140} fill="#BFF0C8">Value</Big>{g > 0 ? <g opacity={g}><path d="M700 560H1210M700 560l46 -36M700 560l46 36M1210 560l-46 -36M1210 560l-46 36" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" /><Tag t={c[2]} x={955} y={470} size={56} font="hand">keep a margin</Tag></g> : null}</L><L d={0}><Embers n={18} /></L>
    </Stage>
  );
};

/* ================= 0. the promise ================= */
/** Red prices falling off a cliff, drawn from t. */
const Plunge: React.FC<{ t: number; len?: number; w?: number }> = ({ t, len = 26, w = 34 }) => <><Draw d="M-60 250L240 170L430 330L640 210L900 560L1040 480L1330 850L1460 790L1760 1120" t={t} len={len} stroke="#5A0F1C" w={w + 20} /><Draw d="M-60 250L240 170L430 330L640 210L900 560L1040 480L1330 850L1460 790L1760 1120" t={t} len={len} stroke="#FF4B3E" w={w} /></>;
/** Mr. Market towers over the bay in a storm, and the numbers fly. */
const MadPrices: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const l = Math.max(flash(f, 5), flash(f, c[1]));
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.2])} x={shake(f, 6, 14) + shake(f, c[1], 20)} y={kf(f, [0, dur], [0, -30])}>
      <L d={0}><Sky c={["#10142E", "#33305E", "#8A4A5E"]} /></L><L d={0.2}><CloudBank y={150} c="#232B4C" lit="#5A6898" seed="mp" flip r={190} v={2} /></L>
      <L d={0.4}><Glow x={960} y={520} r={900} c="#FF7A5A" o={0.5} /><Folk who="market" x={1360} y={1195 + osc(f, 9, 9)} s={2.75} feel="wow" talk look={osc(f, 20, 0.9)} pose={{ l: [128 + osc(f, 11, 16), 14], r: [128 + osc(f, 13, 16), 14] }} shadow={false} /></L>
      <L d={0.6}><Bolt x={270} y={90} s={1.3} o={flash(f, 5)} /><Bolt x={1690} y={60} s={1.4} o={flash(f, c[1])} /></L>
      <L d={0.8}><Town y={900} c="#2C2F5E" lit={0.7} s={0.95} /></L>
      <L><Plunge t={c[0] - 4} len={Math.max(18, c[1] - c[0])} /><Water y={930} a={34} sharp={0.7} c={["#2E4E78", "#121F40"]} n={3} /><Ferry x={330} y={960} s={0.5} sad /></L>
      <L d={1.2}>{[100, 20, 94, 38, 71, 12].map((n, i) => <Price key={n} x={[330, 1720, 760, 960, 170, 1790][i] + osc(f, 24, 26, i / 5)} y={[420, 220, 130, 330, 660, 560][i] + osc(f, 19, 22, i / 4)} t={-60} n={n} s={0.85} c={i % 2 ? "#7F8CA8" : SUN} ink={i % 2 ? "#1C2340" : undefined} />)}</L>
      <L d={0}><Rain v={1.2} o={0.6} /></L><Grade c="#FFFFFF" o={l * 0.45} blend="screen" />
    </Stage>
  );
};
/** Old Ezra in the same storm. His lantern lights the promise. */
const CalmOne: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const lit = S(f, c[2] + 2, 11), book = S(f, c[4] - 6, 12);
  return (
    <Stage z={kf(f, [0, c[3], dur], [1.12, 1.03, 1.08])} x={kf(f, [0, dur], [-40, 30])}>
      <L d={0}><Sky c={["#10142E", "#2B3160", "#5E4A74"]} /></L><L d={0.2}><CloudBank y={90} c="#232B4C" lit="#4A5688" seed="mc" flip r={170} v={1.4} /></L>
      <L d={0.4}><Town y={840} c="#2C2F5E" lit={0.6} s={0.7} n={20} /></L><L d={0.6}><Water y={850} a={26} sharp={0.6} c={["#2E4E78", "#121F40"]} n={3} /></L>
      <L d={0}><Rain v={1} o={0.45} /><Grade c="#0D0922" o={0.55 * (1 - lit * 0.75)} /></L>
      <L><Glow x={860} y={690} r={1150 * lit} o={0.9 * lit} flicker /><Star who="ezra" x={450} y={1330} s={2.3} shadow={false} feel={lit > 0.5 ? "happy" : "calm"} talk={f < c[5] + 18} look={0.7} pose={{ l: [16, 8], r: [100, 34] }} holdR={<Lantern s={1.15} lit={lit} />} />
        {book > 0.02 ? <><Glow x={1560} y={740} r={420 * book} o={0.5} /><Cover x={1560} y={730 + (1 - book) * 160} s={0.86 * book} r={6} /><Glints t={c[4] + 4} at={[[1400, 560], [1730, 600], [1700, 890]]} /></> : null}</L>
      <Big t={c[3] - 8} x={1250} y={170} size={190} fill="#FFE27A">Stay calm</Big><Big t={c[3] + 8} x={1250} y={335} size={104}>when prices crash</Big>
      <L d={0}><Embers n={26} v={0.8 + lit} /></L><Grade c="#FFFFFF" o={flash(f, c[5]) * 0.2} blend="screen" />
    </Stage>
  );
};

const film: Film = {
  promise: (p) => <Cuts {...p} shots={[[0, MadPrices], [p.c[2] - 14, CalmOne]]} />,
  knock: (p) => <Cuts {...p} shots={[[0, DoorStep], [p.c[2] - 20, Quarters], [p.c[4] - 44, SunnyWeek], [p.c[7] - 22, BuyHigh]]} />,
  rain: (p) => <Cuts {...p} shots={[[0, NineDays], [p.c[4] - 70, SellLow], [p.c[5] - 44, SameFerry], [p.c[8] - 26, Moods]]} />,
  cta: (p) => <Shouted {...p} c={[0, ...p.c]} />, // the drawing keeps its first cue for a line spoken before the four
  fireside: (p) => <Cuts {...p} shots={[[0, Fireside], [p.c[3] - 38, HardYears], [p.c[5] - 72, Shielded], [p.c[6] - 16, Student]]} />,
  temper: (p) => <Cuts {...p} shots={[[0, Temper], [p.c[3] - 22, ThreeTests], [p.c[8] - 26, Tent]]} />,
  market: (p) => <Cuts {...p} shots={[[0, OnStage], [p.c[1] - 70, Partners], [p.c[3] - 12, Weather], [p.c[5] - 80, Ignore], [p.c[7] - 26, Servant]]} />,
  grocer: (p) => <Cuts {...p} shots={[[0, RealPage], [p.c[1] - 60, Grocer], [p.c[5] - 34, Bargain], [p.c[9] - 40, VoteWeigh]]} />,
  defend: (p) => <Cuts {...p} shots={[[0, Garden], [p.c[1] - 34, Seesaw], [p.c[7] - 26, Monthly], [p.c[9] - 34, Index]]} />,
  safety: (p) => <Cuts {...p} shots={[[0, ThreeWords], [p.c[2] - 14, LoadLine], [p.c[5] - 90, Gap65], [p.c[9] - 70, Pit]]} />,
  mirror: (p) => <Cuts {...p} shots={[[0, Mirror], [p.c[3] - 44, Crowd], [p.c[7] - 40, OneBet], [p.c[10] - 86, Prepared]]} />,
  out: (p) => <Cuts {...p} shots={[[0, Counting], [p.c[3] - 60, NailIt], [p.c[5] - 34, SunnyDoor], [p.c[7] - 14, RainyDoor], [p.c[11] - 34, LitWindow], [p.c[12] - 74, Tea]]} />,
  turn: (p) => <Cuts {...p} shots={[[0, Point], [p.c[1] - 14, (q) => <Notebook {...q} steps={STEPS} />], [p.c[5] - 34, Envelope], [p.c[7] - 50, Easy]]} />,
  close: (p) => <Cuts {...p} shots={[[0, PriceValue], [p.c[3] - 20, (q) => <Night {...q}><Market x={1330} y={985} s={0.62} look={0.8} /></Night>]]} />,
  thumb: () => (
    <Stage z={1.02}>
      <L d={0}><Sky c={["#0D1130", "#3A2A5E", "#D2483E"]} /></L><L d={0.2}><CloudBank y={70} c="#1B2142" lit="#5A6898" seed="th" flip r={200} /></L>
      <L><Glow x={1330} y={560} r={1050} c="#FF6A4A" o={0.8} /><Bolt x={985} y={70} s={1.55} o={1} /><Folk who="market" x={1480} y={1440} s={2.85} feel="wow" look={-0.8} pose={{ l: [132, 16], r: [132, 16] }} shadow={false} />
        <Water y={960} a={38} sharp={0.8} c={["#2E4E78", "#0F1A38"]} n={3} />
        <Plunge t={-99} w={50} /><Glow x={470} y={700} r={620} c="#CFE0FF" o={0.35} /><Star who="young" x={480} y={1490} s={2.85} feel="wow" look={0.8} pose={{ l: [130, 46], r: [130, 46] }} shadow={false} />
        <Big x={960} y={150} t={-99} size={236} fill="#FFE27A" world>Don't panic!</Big></L>
    </Stage>
  ),
};
export default film;
