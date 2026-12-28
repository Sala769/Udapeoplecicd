import { useCurrentFrame } from "remotion";
import type { Film } from ".";
import type { SceneP } from "../Film";
import { Lantern, Star } from "../cast";
import { Burst, Cuts, Glints } from "../cuts";
import { Boat, Water } from "../harbor";
import { Big, Check, L, Paper, Pop, R, S, Stage, T, Tag, kf, mix, osc, range, rnd, rr } from "../lib";
import { CloudBank, Embers, Glow, Rain, shake } from "../light";
import { Outfit, Person } from "../people";
import { Bag, Book, Coin, Drift, Hill, House, Room, Sky, Stack, Stars, Sun } from "../props";
import { DAY, TEAL } from "./commonsense-bay";
import { Lamproom } from "./ezra";
import { GOOD, PLUM, STORM, SUN } from "./intelligent-bay";
import { Notebook, Point, Steps, Wood } from "./psychology";
import { BRASS, Bay, DUSK, NIGHT, Night, RED } from "./psychology-bay";
import { AgainBell, BellClose, DukeIntro, Envy, FoundThem, HalfFlow, HardWinter, HatTalk, Interrupted, JarWindow, KinderBell, LampLit, LampNight, MatchBell, NoDay, NoJar, Palace, Riches, Slippers, TamPot, TiedUp, TooMany, WallBell } from "./simple-bay";

/** The Simple Path to Wealth, told by Ezra. The Duke, old Tam and the jar are in simple-bay.tsx. */
const collins: Outfit = { skin: "#EDBE9A", hair: "#D8D3CB", style: "bald", top: "#3E6E96", wear: "shirt", legs: "#4A4F63", beard: true };
const girl: Outfit = { skin: "#EDBE9A", hair: "#7A4526", style: "pony", top: "#E0932A", wear: "hoodie", legs: "#3E4F7E" };
const minister: Outfit = { skin: "#E8B48C", hair: "#4A3428", style: "part", top: "#7A2F6E", wear: "dress", beard: true };
const monk: Outfit = { skin: "#C98F66", hair: "#6A5648", style: "bald", top: "#C9732E", wear: "dress" };
const worker: Outfit = { skin: "#8A5436", hair: "#22161A", style: "short", top: "#2E9A66", wear: "sweater", legs: "#3A3D58" };
const boss: Outfit = { skin: "#F0C3A0", hair: "#5B4A3A", style: "part", top: "#33334E", wear: "suit", tie: RED, legs: "#2B2B42", stache: true };
const TREE = ["#4FAE74", "#8CC65A", "#3F9A8A", "#E0A83E", "#E88A6A"];
const Cover: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => <Book x={x} y={y} s={s} r={r} c="#2F6F9A" title="The Simple Path to Wealth" by="JL Collins" art={<g transform="translate(0 40)"><path d="M-96 50Q-20 40 -30 0T20 -50" stroke="#F2C14A" strokeWidth={22} fill="none" strokeLinecap="round" /><circle cx={36} cy={-70} r={24} fill="#FFE9A8" /></g>} />;
const Bean: React.FC<{ x: number; y: number; i: number; s?: number }> = ({ x, y, i, s = 1 }) => <ellipse cx={x} cy={y} rx={15 * s} ry={10 * s} fill={i % 2 ? "#C8653D" : "#8A3E28"} transform={`rotate(${(i * 53) % 90 - 45} ${x} ${y})`} />;
const Bowl: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-84 -10Q-60 -60 0 -62Q60 -60 84 -10Z" fill="#FFFDF6" />{range(9).map((i) => <Bean key={i} i={i} x={-56 + i * 14} y={-26 - (i % 3) * 11} />)}<Paper d="M-96 -12H96Q90 62 0 66Q-90 62 -96 -12Z" fill="#8A5433" lift={7} dir={1} /></g>;
const Crown: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><Paper d="M-90 0L-108 -110L-52 -56L0 -130L52 -56L108 -110L90 0Q0 20 -90 0Z" fill={BRASS} lift={8} dir={1} />{[[-108, -112], [0, -134], [108, -112]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={13} fill={RED} />)}<circle cy={-32} r={14} fill="#4F8FA8" /></g>;

/* ================= 4. letters to a daughter ================= */
const Fireside: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const up = S(f, c[1] - 24, 12);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.02, 1.1, 1.22])} x={kf(f, [0, c[1], dur], [60, 0, -40])} y={kf(f, [0, dur], [10, 50])}>
      <Lamproom warm={1.05}><L><Star who="otto" x={400} y={985} s={0.95} feel={f > c[1] ? "happy" : "calm"} look={0.9} />
        <g transform="translate(1660 560)"><path d="M0 -900V0" stroke="#8a5a2a" strokeWidth={6} /><Lantern s={1.35} lit={S(f, c[0] - 4)} /></g><Glow x={1660} y={640} r={420} o={0.6 * S(f, c[0] - 4)} flicker />
        <Star who="ezra" x={840} y={995} s={1.6} feel="happy" talk={f < dur - 20} look={0.6} pose={{ l: [28, 40], r: [24 + up * 74, 20 + up * 24] }} />
        {up > 0.02 ? <><Glow x={1220} y={600} r={420 * up} o={0.6} /><Cover x={1220} y={640 + (1 - up) * 120} s={0.84 * up} r={5} /><Glints t={c[1]} at={[[1050, 460], [1400, 500], [1380, 800]]} /></> : null}</L></Lamproom>
    </Stage>
  );
};
const Envelope: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><Paper d={rr(-110, -72, 220, 144, 10)} fill="#FFF9EA" lift={8} dir={1} /><path d="M-106 -66L0 20L106 -66" stroke="#D9CAA6" strokeWidth={8} fill="none" /><path d="M0 34Q-28 12 -20 -4Q-10 -16 0 -2Q10 -16 20 -4Q28 12 0 34Z" fill={RED} /></g>;
const Letters: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.12, 1.0])} x={kf(f, [0, dur], [-120, 50])}>
      <L d={0}><Sky c={["#2B3E78", "#7A6AA8", "#FFC9A0"]} /></L><L d={0.35}><Hill y={800} amp={50} c="#5B5A8E" seed="lt" trees="round" tc="#4A4A80" ts={0.5} /></L>
      <L><Paper d="M-300 920H2300V1500H-300Z" fill="#4A3F6A" lift={12} /><Glow x={420} y={500} r={620} o={0.75} flicker /><Person x={420} y={1000} s={1.5} o={collins} mood="happy" look={0.7} pose={{ l: [40, 60], r: [54, 40 + osc(f, 9, 10)] }} id="jl" /><Paper d={rr(180, 800, 560, 36, 8)} fill="#8A5433" lift={9} dir={1} /><path d="M220 836V1010M700 836V1010" stroke="#6B3F28" strokeWidth={24} /><Paper d="M400 798L470 770H640L590 798Z" fill="#FFF9EA" lift={3} dir={1} /><g transform="translate(250 690)"><Lantern s={0.8} lit={1} /></g>
        <House x={1560} y={960} s={1.25} wall="#F3E3C2" roof="#B8452F" door={TEAL} lit={1} />
        {range(9).map((i) => { const t = c[2] - 30 + i * 13, q = R(f, t, 60, (x) => x); return q > 0 && q < 1 ? <g key={i} transform={`translate(${560 + q * 1000} ${740 - Math.sin(q * 3.14) * (330 + (i % 3) * 90) + q * 60}) rotate(${-14 + q * 40 + osc(f + i * 5, 24, 8)})`}><Envelope s={0.8 * (1 - q * 0.45)} /></g> : null; })}
        <Tag t={c[2]} x={960} y={180} size={66} font="hand" fill="#FFF3DC">Dear daughter...</Tag></L><L d={0}><Embers n={12} v={0.4} /></L>
    </Stage>
  );
};
const Better: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const things = [
    <g key="g"><Paper d="M-20 -110H20V20H-20Z" fill="#6B3F28" lift={4} dir={1} /><Paper d="M-60 40Q-80 -30 -30 -30Q0 -14 30 -30Q80 -30 60 40Q70 110 0 110Q-70 110 -60 40Z" fill="#E0932A" lift={6} dir={1} /><circle cy={36} r={20} fill="#4A2F2A" /><path d="M-7 -100V90M7 -100V90" stroke="#FFF6E0" strokeWidth={4} /></g>,
    <g key="b"><circle cx={-66} cy={50} r={50} fill="none" stroke="#2B2440" strokeWidth={13} /><circle cx={66} cy={50} r={50} fill="none" stroke="#2B2440" strokeWidth={13} /><path d="M-66 50L-24 -30H40L66 50M-24 -30L10 50H-66M10 50L40 -30L30 -62H60M-36 -48H-8" stroke={RED} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>,
    <g key="s"><Sun x={0} y={-30} r={42} rays /><path d="M-120 40Q-60 10 0 40T120 40V110H-120Z" fill="#4FA3B8" /></g>,
    <g key="f"><circle cx={-44} cy={-40} r={34} fill="#8A5436" /><circle cx={44} cy={-40} r={34} fill="#F0C3A0" /><path d="M-96 90Q-96 4 -44 4Q0 4 0 50Q0 4 44 4Q96 4 96 90Z" fill={GOOD} /><path d="M0 90V50Q0 4 44 4Q96 4 96 90Z" fill={PLUM} /></g>,
  ];
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.12])}>
      <Room wall="#D98A6A" floor="#8A5433" y={870} /><L><Glow x={1100} y={460} r={900} o={0.5} /><Person x={420} y={1010} s={1.65} o={girl} mood={f > c[5] - 40 ? "happy" : "calm"} look={0.7} talk={f < c[6] - 30} pose={{ l: [24, 16], r: f > c[5] - 40 ? [120, 14] : [60, 90] }} id="dg" />
        <Pop t={12} x={830} y={300}><Bag s={1.2} /><Check x={90} y={-110} t={c[4]} s={1.1} /></Pop><Tag t={c[4]} x={830} y={400} size={50} font="head" out={c[5] - 8}>Important. Yes!</Tag>
        {things.map((a, i) => { const t = c[5] - 30 + i * 9; return f < t ? null : <Pop key={i} t={t} x={[860, 1220, 1580, 1400][i]} y={[660, 420, 640, 820][i] + osc(f, 50 + i * 5, 10, i / 4)} r={osc(f, 70, 4, i / 3)}><g transform="scale(1.12)"><Paper d="M-150 0a150 150 0 1 1 300 0a150 150 0 1 1 -300 0z" fill="#FFF6E0" lift={12} dir={1} /><g transform="scale(.82)">{a}</g></g></Pop>; })}
        <Tag t={c[5]} x={1400} y={170} size={64} font="head" fill={SUN}>Her life</Tag></L><Drift kind="petal" c={["#FFE08A", "#fff"]} n={18} />
    </Stage>
  );
};
const Untangle: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, c[6] - 20, 34);
  const pts = range(60).map((i) => { const u = i / 59, a = u * 26; const kx = 960 + Math.cos(a * 1.3 + i) * (230 - 60 * Math.sin(a)), ky = 520 + Math.sin(a * 1.9) * 220; return [kx + (180 + u * 1560 - kx) * q, ky + (930 - u * 260 - Math.sin(u * 6) * 36 - ky) * q]; });
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])} x={kf(f, [0, dur], [-20, 60])}>
      <L d={0}><Sky c={[mix("#3A3560", "#3A8FD8", q), mix("#6A5A8E", "#A9DCEC", q), "#FFE8B8"]} /></L><L d={0.4} o={q}><Hill y={760} amp={60} c="#A9D6B0" seed="ut" trees="round" tc="#7FBE8E" ts={0.4} /></L><L d={0.9} o={q}><Paper d="M-300 1400V960Q960 900 2300 640V1400Z" fill="#8CC67C" lift={12} /></L>
      <L><path d={"M" + pts.map(([x, y]) => `${x} ${y}`).join("L")} stroke="#7B4A34" strokeWidth={42 + q * 40} strokeLinejoin="round" strokeLinecap="round" fill="none" /><path d={"M" + pts.map(([x, y]) => `${x} ${y}`).join("L")} stroke={SUN} strokeWidth={26 + q * 40} strokeLinejoin="round" strokeLinecap="round" fill="none" />
        {q > 0.7 ? <><Person x={kf(f, [c[6], dur], [330, 900])} y={kf(f, [c[6], dur], [905, 800])} s={0.95} o={girl} mood="happy" look={0.7} pose={{ walk: 1.7, l: [30, 14], r: [110, 14] }} id="ug" /><Glow x={1740} y={600} r={420} o={0.9 * q} /></> : null}<Tag t={c[6]} x={960} y={200} size={84} font="head" fill={SUN}>Simple</Tag></L>
    </Stage>
  );
};

/* ================= 5. the monk and the minister ================= */
const TwoFriends: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const a = R(f, c[1] - 14, 46), b = R(f, c[2] - 14, 46);
  return (
    <Stage z={kf(f, [0, dur], [1.12, 1.0])} y={kf(f, [0, dur], [60, 0])}>
      <L d={0}><Sky c={["#5F8FC8", "#F2C9A0", "#FFE8B8"]} /></L><L d={0.08}><Sun x={960} y={330} r={86} rays /></L><L d={0.4}><Hill y={760} amp={40} c="#A9C89A" seed="tf" /></L>
      <L><Paper d="M-300 1400V900Q300 680 760 860Q960 920 1160 860Q1600 660 2300 900V1400Z" fill="#7FB070" lift={12} /><path d="M880 1300Q960 960 700 900T420 790M1040 1300Q960 960 1220 900T1500 780" stroke="#F0DDB0" strokeWidth={62} fill="none" strokeLinecap="round" /><Palace x={330} y={790} s={0.56} />
        <g transform="translate(1590 780)"><Paper d="M-130 0V-150H130V0Z" fill="#E8DCC4" lift={9} dir={1} /><Paper d="M-170 -146L0 -280L170 -146Z" fill="#8A5433" lift={8} dir={1} /><path d="M-34 0V-70Q0 -110 34 -70V0Z" fill="#5A3A2A" /><g transform="translate(0 -196) scale(.34)"><circle r={60} fill="#5A3A2A" /></g><g transform="translate(0 -210) scale(.22)"><WallBell x={0} y={0} s={1} ring={f > c[2] && f < c[2] + 30} /></g></g>
        <Person x={860 - a * 330} y={1000 - a * 150} s={1.1 * (1 - a * 0.3)} o={minister} mood={a > 0 ? "smug" : "happy"} look={a > 0 ? -0.8 : 0.6} pose={{ l: [24, 14], r: a > 0 ? [24, 14] : [70, 20], walk: a > 0 && a < 1 ? 1.8 : undefined }} id="mi" /><Person x={1060 + b * 330} y={1000 - b * 150} s={1.1 * (1 - b * 0.3)} o={monk} mood="happy" look={b > 0 ? 0.8 : -0.6} pose={{ r: [24, 14], l: b > 0 ? [24, 14] : [70, 20], walk: b > 0 && b < 1 ? 1.8 : undefined }} id="mo" />
        <Tag t={c[1]} x={420} y={250} size={60} font="head">The minister</Tag><Tag t={c[2]} x={1540} y={250} size={60} font="head">The monk</Tag></L>
    </Stage>
  );
};
const MeetAgain: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const e = R(f, 0, 50);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])}>
      <L d={0}><Sky c={["#4F7FB8", "#F2B98A", "#FFE2B0"]} /></L><L d={0.4}><Hill y={760} amp={50} c="#8FB08A" seed="ma" trees="round" tc="#6F9A6C" ts={0.45} /></L>
      <L><Paper d="M-300 1400V930H2300V1400Z" fill="#7FB070" lift={12} /><Paper d="M-300 1400V990H2300V1400Z" fill="#F0DDB0" lift={8} />
        <g transform={`translate(${-260 + e * 880} 0)`}><path d={`M-20 ${700}Q-200 ${860 + osc(f, 26, 14)} -250 1010H60Z`} fill="#4E2A6E" /><Person x={0} y={1020} s={1.6} o={minister} mood="smug" look={0.7} pose={{ l: [30, 100], r: [f > c[4] ? 50 : 24, 60], walk: e < 1 ? 1.5 : undefined }} id="mm" /><Paper d={rr(-76, 536, 152, 44, 12)} fill="#4E2A6E" lift={5} dir={1} /><path d="M-50 582Q0 680 50 582" stroke={BRASS} strokeWidth={12} fill="none" /><circle cy={634} r={17} fill={SUN} /></g>
        <Person x={2180 - e * 880} y={1020} s={1.5} o={monk} mood="happy" look={-0.7} pose={{ l: [50, 40], r: [24, 14], walk: e < 1 ? 1.5 : undefined }} id="mn" />
        <Tag t={c[3]} x={960} y={190} size={60} font="head">Many years later</Tag>{f > c[4] ? <Glints t={c[4]} at={[[480, 700], [760, 860], [560, 560]]} s={1.1} /> : null}</L><Drift kind="leaf" c={["#E0932A", "#C8553D"]} n={18} />
    </Stage>
  );
};
/** One side of the argument: a big speech bubble over the speaker. */
const Say: React.FC<{ t: number; x: number; y: number; w?: number; h?: number; tail: number; children?: React.ReactNode }> = ({ t, x, y, w = 420, h = 230, tail, children }) => <Pop t={t} x={x} y={y}><Paper d={`M${-w} ${-h}H${w}Q${w + 40} ${-h} ${w + 40} ${-h + 40}V${h - 40}Q${w + 40} ${h} ${w} ${h}H${tail * 200 + 60}L${tail * 330} ${h + 110}L${tail * 200 - 60} ${h}H${-w}Q${-w - 40} ${h} ${-w - 40} ${h - 40}V${-h + 40}Q${-w - 40} ${-h} ${-w} ${-h}Z`} fill="#FFF9EA" lift={16} dir={1} />{children}</Pop>;
const Road: React.FC<{ children?: React.ReactNode }> = ({ children }) => <><L d={0}><Sky c={["#4F7FB8", "#F2B98A", "#FFE2B0"]} /></L><L d={0.4}><Hill y={760} amp={50} c="#8FB08A" seed="ma" trees="round" tc="#6F9A6C" ts={0.45} /></L><L><Paper d="M-300 1400V930H2300V1400Z" fill="#7FB070" lift={12} />{children}</L></>;
const MinisterSays: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])} x={kf(f, [0, dur], [-30, 20])}>
      <Road><Person x={330} y={1160} s={2.1} o={minister} mood="smug" look={0.7} talk pose={{ l: [30, 100], r: [74 + osc(f, 40, 6), 40] }} id="ms" /><Paper d={rr(230, 520, 200, 56, 12)} fill="#4E2A6E" lift={5} dir={1} /><Person x={1720} y={1160} s={1.7} o={monk} mood="calm" look={-0.7} pose={{ l: [30, 60], r: [24, 14] }} id="mt" />
        <Say t={8} x={1060} y={320} tail={-1}><g transform="translate(-230 90)"><Person x={0} y={90} s={0.72} o={{ ...boss, top: "#8C2743", wear: "dress" }} mood="smug" look={0.4} pose={{ l: [30, 60], r: [30, 60] }} id="kg" /><g transform="translate(0 -166)"><Crown s={0.6} /></g>{f > c[5] - 20 ? <g transform={`translate(-190 100) rotate(${R(f, c[5] - 16, 12) * 34})`}><Person s={0.5} o={minister} mood="happy" look={0.8} pose={{ l: [20, 10], r: [60, 40] }} id="kb" /></g> : null}<Check x={150} y={-150} t={c[5] + 8} s={1.1} /></g>
          <path d="M30 -180V180" stroke="#E0CFA8" strokeWidth={7} strokeDasharray="16 14" /><g transform="translate(240 60)"><Bowl s={1.35} /><Check x={130} y={-120} t={c[6] + 6} s={1.1} no /></g></Say></Road>
    </Stage>
  );
};
const MonkSays: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const fall = R(f, c[9] - 8, 24, (x) => x * x);
  return (
    <Stage z={kf(f, [0, dur], [1.08, 1.0])} x={kf(f, [0, dur], [40, -20])}>
      <Road><Glow x={1560} y={620} r={700} o={0.7} /><Person x={1580} y={1160} s={2.1} o={monk} mood="happy" look={-0.7} talk={f > c[7] + 16} pose={{ l: [74 + osc(f, 40, 6), 40], r: [40, 80] }} id="ns" /><Person x={200} y={1160} s={1.7} o={minister} mood={f > c[9] - 10 ? "wow" : "smug"} look={0.7} pose={f > c[9] - 10 ? { l: [110, 40], r: [110, 40] } : { l: [30, 60], r: [24, 14] }} id="nt" /><Paper d={rr(118, 636, 164, 48, 12)} fill="#4E2A6E" lift={5} dir={1} />
        <Say t={c[7] + 8} x={860} y={320} tail={1}><g transform="translate(-230 60)"><Bowl s={1.35} /><Check x={130} y={-120} t={c[8] + 4} s={1.1} /></g><path d="M0 -180V180" stroke="#E0CFA8" strokeWidth={7} strokeDasharray="16 14" /><g transform={`translate(${240 + fall * 60} ${90 + fall * 640}) rotate(${fall * 120})`}><Person x={0} y={90} s={0.72} o={{ ...boss, top: "#8C2743", wear: "dress" }} mood={fall > 0 ? "wow" : "smug"} look={-0.4} pose={{ l: [30, 60], r: [30, 60] }} id="kn" /><g transform="translate(0 -166)"><Crown s={0.6} /></g></g>{f > c[9] + 14 ? <T x={240} y={0} size={96} font="hand" fill={GOOD}>Free</T> : null}</Say></Road>
    </Stage>
  );
};
const Between: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const w = R(f, c[10] - 10, dur - c[10] + 10, (x) => x);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])} x={kf(f, [0, dur], [-40, 50])}>
      <L d={0}><Sky c={["#33306E", "#B0588A", "#FFC98A"]} /><Stars n={40} h={300} /></L><L d={0.4}><Hill y={800} amp={40} c="#6A4A7E" seed="bw" /></L>
      <L><Paper d="M-300 1400V900H2300V1400Z" fill="#4E3A66" lift={12} /><path d="M330 960H1600" stroke="#F0DDB0" strokeWidth={56} strokeLinecap="round" /><Palace x={250} y={910} s={0.62} /><g transform="translate(250 470)"><Crown s={0.7} /></g><g transform="translate(1680 860)"><Glow x={0} y={-10} r={360} o={0.8} /><Bowl s={1.5} /></g>
        {range(7).map((i) => <Person key={i} x={560 + i * 140 + w * 150} y={985 + (i % 2) * 26} s={0.8} o={[worker, girl, boss, { ...worker, top: PLUM, style: "bun" as const }, collins, { ...girl, style: "bob" as const, top: TEAL }, { ...worker, top: SUN }][i]} mood={w > 0 ? "happy" : "calm"} look={w > 0 ? 0.8 : osc(i, 3, 0.8)} pose={w > 0 ? { walk: 1.6, l: [24, 14], r: [24, 14] } : { l: [20, 14], r: [20, 14] }} id={`bp${i}`} />)}
        <Tag t={6} x={960} y={250} size={64} font="head" out={c[10] - 10}>Most of us are here</Tag><Tag t={c[10] - 2} x={1040} y={250} size={72} font="head" fill={SUN}>A few steps this way</Tag></L><L d={0}><Embers n={16} /></L>
    </Stage>
  );
};

/* ================= 6. the money that says no ================= */
const Sofa: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = S(f, c[0] - 6, 9);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.1])}>
      <Room wall="#3E6E86" floor="#6B4434" y={880} /><L><Glow x={960} y={440} r={900} o={0.5} />
        <g transform={`translate(800 1010) scale(${0.55 + g * 0.75} ${0.6 + g * 0.6})`}><Paper d={rr(-460, -330, 920, 260, 60)} fill="#C8553D" lift={12} dir={1} />{range(3).map((i) => <Paper key={i} d={rr(-380 + i * 258, -170, 246, 100, 26)} fill="#E07A54" lift={6} dir={1} />)}<Paper d={rr(-540, -250, 150, 250, 56)} fill="#B8452F" lift={9} dir={1} /><Paper d={rr(390, -250, 150, 250, 56)} fill="#B8452F" lift={9} dir={1} /><Paper d={rr(-440, -76, 880, 70, 16)} fill="#B8452F" lift={6} dir={1} /></g><Star who="young" x={800} y={905} s={0.95} feel="smug" look={0.7} shadow={false} pose={{ l: [70, 20], r: [70, 20] }} />
        {f > c[1] - 24 ? <g transform={`translate(${kf(f, [c[1] - 24, dur + 20], [2500, 900])} 1040)`}><path d={`M160 -40h${120 + osc(f, 6, 30)}M170 -120h90M150 -200h140`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.7} /><Paper d="M-150 -90Q-170 -270 0 -280Q160 -270 140 -90Z" fill={PLUM} lift={10} dir={1} /><Paper d={rr(-60, -240, 110, 90, 16)} fill="#BFE3EC" lift={4} dir={1} />{[-90, 90].map((x) => <g key={x} transform={`translate(${x} -52) rotate(${-f * 22})`}><circle r={54} fill="none" stroke={BRASS} strokeWidth={14} />{range(6).map((i) => <path key={i} d="M0 0V-50" stroke={BRASS} strokeWidth={9} transform={`rotate(${i * 60})`} />)}</g>)}</g> : null}
        <Tag t={c[0]} x={620} y={260} size={62} font="hand" r={-4}>A bigger sofa?</Tag><Tag t={c[1]} x={1360} y={300} size={62} font="hand" r={4}>A faster carriage?</Tag></L>
    </Stage>
  );
};
const RuderName: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = R(f, 0, c[2] + 6, (x) => x);
  return (
    <Stage z={kf(f, [0, c[3] - 40, dur], [1.0, 1.06, 1.1])}>
      <L d={0}><Sky c={["#1F2B5E", "#4F5FA8", "#F2B98A"]} /><Stars n={50} h={460} /></L><L d={0.4}><Hill y={860} amp={30} c="#3A3F78" seed="rn" /></L>
      <L><Paper d="M-300 1400V950H2300V1400Z" fill="#33306A" lift={12} /><Glow x={700} y={560} r={760} o={0.65} />{range(7).map((k) => <Stack key={k} x={460 + k * 82} y={985 + (k % 2) * 14} n={Math.round(g * [7, 11, 15, 17, 15, 11, 7][k])} s={1.2} />)}<Star who="young" x={706} y={985 - g * 300} s={1.15} feel={f > c[2] - 8 ? "joy" : "calm"} look={0.7} shadow={false} pose={{ l: [30, 100], r: [f > c[2] - 8 ? 110 : 24, 14] }} />
        {f > c[2] - 6 ? <Pop t={c[2] - 6} x={1030} y={450} r={6}><Paper d={rr(-170, -110, 340, 220, 30)} fill={RED} lift={14} dir={1} /><T size={150} font="head" fill="#fff">No</T></Pop> : null}
        {f > c[3] - 60 ? <><Person x={1620} y={1020} s={1.4} o={collins} mood="happy" look={-0.7} talk pose={{ l: [80, 40], r: [24, 14] }} id="rc" /><Pop t={c[3] - 40} x={1480} y={200} r={-3}><Paper d={rr(-330, -100, 660, 200, 24)} fill="#FFF9EA" lift={14} dir={1} /><T x={-250} y={4} size={96} font="head" fill="#33264F">F</T><Paper d={rr(-200, -56, 240, 112, 10)} fill="#1B1430" lift={4} dir={1} /><T x={-80} y={4} size={56} font="head" fill={SUN}>HONK</T><T x={182} y={10} size={64} font="head" fill="#33264F">money</T></Pop></> : null}</L>
    </Stage>
  );
};
const BossNoise: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const small = R(f, c[4] - 2, 30), out = R(f, c[5] - 60, 44);
  return (
    <Stage z={kf(f, [0, c[5] - 50, dur], [1.04, 1.04, 1.12])} x={kf(f, [0, c[5] - 60, c[5], dur], [-40, 0, 130, 170])}>
      <Room wall="#5B6A8E" floor="#4A4F63" y={880} /><L><Paper d={rr(1260, 200, 520, 700, 14)} fill="#33334E" lift={12} dir={1} /><rect x={1290} y={230} width={460} height={670} fill="#9ADCF0" /><circle cx={1600} cy={360} r={56} fill="#FFE08A" /><path d="M1290 700Q1500 620 1750 680V900H1290Z" fill="#8CC67C" /><path d="M1480 900Q1560 760 1500 670" stroke="#F0DDB0" strokeWidth={60} fill="none" /><Glow x={1520} y={560} r={700 * out} o={0.6} />
        <g transform={`translate(360 1010) scale(${1.9 - small * 1.25})`}><Person s={1} o={boss} mood="angry" look={0.8} talk pose={{ l: [100 + osc(f, 8, 14), 30], r: [96, 10] }} id="bs" /><g transform="translate(120 -240)"><Paper d="M-10 -16L110 -66V66L-10 16Z" fill={RED} lift={6} dir={1} />{range(3).map((i) => <path key={i} d={`M${140 + i * 34} ${-50 - i * 20}Q${170 + i * 40} 0 ${140 + i * 34} ${50 + i * 20}`} stroke="#FFF3DC" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.5 + osc(f + i * 4, 10, 0.4)} />)}</g></g>
        <Person x={1080 + out * 400} y={1010 - out * 90} s={1.55 - out * 0.4} o={worker} mood={small > 0.5 ? "happy" : "worry"} look={out > 0 ? 0.8 : -0.7} pose={{ l: [24, 14], r: [out > 0 ? 110 : 24, 14], walk: out > 0 && out < 1 ? 1.8 : undefined }} id="bw" />
        <Tag t={c[4] + 4} x={420} y={560} size={52} font="hand" r={-4}>only a noise</Tag>{[["Leave", c[5] - 36], ["Wait", c[5]], ["Choose", c[5] + 30]].map(([n, t], i) => <Tag key={i} t={t as number} x={[640, 960, 1300][i] - 60} y={[270, 180, 110][i]} size={62} font="head" fill={[undefined, "#BFE3EC", SUN][i]}>{n as string}</Tag>)}</L>
    </Stage>
  );
};
const Bird: React.FC<{ fly: boolean }> = ({ fly }) => {
  const f = useCurrentFrame();
  const w = fly ? osc(f, 11, 1) : 0.7;
  return <g><Paper d="M-40 6L-104 -14L-94 14L-108 32L-38 26Z" fill="#2E7DB8" lift={4} dir={1} /><Paper d="M-52 10Q-50 -40 4 -42Q20 -72 50 -62Q78 -52 70 -22Q62 46 0 48Q-46 46 -52 10Z" fill="#4FA3E0" lift={6} dir={1} /><path d="M-20 30Q20 56 58 6Q40 44 0 46Q-14 44 -20 30Z" fill="#FFF3DC" /><path d="M70 -40L102 -30L70 -20Z" fill="#F2C14A" /><circle cx={50} cy={-38} r={7} fill="#1B1430" /><g transform={`translate(-6 -10) scale(1 ${w})`}><Paper d="M22 0Q0 -96 -70 -104Q-66 -30 -28 6Z" fill="#2E7DB8" lift={5} dir={1} /></g></g>;
};
const Cage: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const o = S(f, c[6] - 34, 11), fly = R(f, c[6] - 20, dur - c[6] + 26, (x) => x);
  const cage = <g fill="none" stroke={BRASS} strokeWidth={13}><path d="M-190 160V-60Q-190 -260 0 -270Q190 -260 190 -60V160" /></g>;
  return (
    <Stage z={kf(f, [0, dur], [1.16, 1.0])} x={kf(f, [0, dur], [-140, 40])}>
      <L d={0}><Sky c={DUSK} /></L><L d={0.08}><Sun x={1420} y={420} r={100} rays /></L><L d={0.4}><Hill y={840} amp={50} c="#8A5A8E" seed="cg" /></L><L d={0.6}><Water y={860} a={6} n={3} c={["#5A5C94", "#3A3C74"]} /></L>
      <L><path d="M540 -100V280" stroke="#8a5a2a" strokeWidth={10} /><g transform={`translate(540 550) rotate(${osc(f, 100, 2)}) scale(1.35)`}>{range(7).map((i) => { const x = -150 + i * 50; const door = i > 3 && i < 6; return <path key={i} d={`M${x} 160V${-60 - Math.sqrt(Math.max(0, 190 * 190 - x * x)) * 1.05}`} stroke={BRASS} strokeWidth={9} opacity={door ? 1 - o : 1} />; })}{cage}<g transform={`translate(24 40) scale(${1 - o * 0.86} 1)`} opacity={o}><path d="M0 -120V120M50 -120V120M100 -120V120M0 -120H100M0 120H100" stroke="#FFE27A" strokeWidth={9} fill="none" /></g><Paper d={rr(-210, 156, 420, 36, 14)} fill="#C98B30" lift={8} dir={1} />{range(8).map((i) => <Coin key={i} x={-130 + i * 34} y={140} s={0.5} />)}</g>
        <g transform={`translate(${540 + fly * 1150} ${600 - Math.sin(fly * 2.6) * 380}) scale(${1.9 - fly * 0.5})`}><Bird fly={fly > 0} /></g><Tag t={c[6] - 2} x={1240} y={220} size={92} font="head" fill={SUN}>Your freedom</Tag></L><L d={0}><Embers n={22} /></L>
    </Stage>
  );
};

/* ================= 7. first, the leeches ================= */
const Leech: React.FC<{ x: number; y: number; s?: number; r?: number; full?: number; seed?: number; n?: string; flip?: boolean }> = ({ x, y, s = 1, r = 0, full = 0.5, seed = 0, n, flip }) => {
  const f = useCurrentFrame();
  const w = 1 + full * 0.7 + osc(f + seed * 9, 22, 0.07);
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}><g transform={`scale(1 ${w})`}><Paper d="M-120 6Q-124 -34 -70 -36Q0 -52 70 -40Q126 -34 130 4Q126 42 64 40Q0 52 -72 38Q-124 38 -120 6Z" fill="#5E2E5A" lift={7} dir={1} />{range(5).map((i) => <path key={i} d={`M${-66 + i * 32} -34Q${-56 + i * 32} 0 ${-66 + i * 32} 36`} stroke="#8A4F80" strokeWidth={6} fill="none" />)}<path d="M-90 -18Q0 -36 90 -20" stroke="#B87AAA" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.7} /></g><circle cx={92} cy={-14} r={15} fill="#fff" /><circle cx={96} cy={-13} r={8} fill="#1B1430" /><path d="M78 -34L108 -26" stroke="#2B1430" strokeWidth={7} strokeLinecap="round" /><path d="M104 12Q118 16 122 6" stroke="#2B1430" strokeWidth={6} strokeLinecap="round" fill="none" />{n ? <g transform={flip ? "scale(-1 1)" : undefined}><T x={flip ? 14 : -14} y={4} size={44} font="head" fill="#FFE27A">{n}</T></g> : null}</g>;
};
const Covered: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const spots: [number, number, number, string][] = [[790, 640, -40, "24%"], [1150, 700, 30, "29%"], [880, 860, 12, "18%"], [1090, 900, -20, "12%"], [1010, 262, -8, "21%"]];
  const w = f > c[2] - 10;
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.0, 1.14, 1.2])} x={w ? osc(f, 5, 5) : 0} y={kf(f, [0, dur], [0, 30])}>
      <L d={0}><Sky c={["#2B2F55", "#5A5A80", "#A08A94"]} /></L><L d={0}><Rain v={0.8} o={0.35} /></L><L d={0.4}><Hill y={840} amp={30} c="#3E3E62" seed="cv" trees="bare" tc="#2B2B4A" ts={0.5} /></L>
      <L><Paper d="M-300 1400V960H2300V1400Z" fill="#33304E" lift={12} /><Glow x={960} y={600} r={640} c="#D9A0D0" o={0.4} /><Star who="young" x={960} y={1060} s={2} feel={w ? "wow" : "worry"} look={w ? osc(f, 14, 1) : 0.6} pose={w ? { l: [120 + osc(f, 7, 20), 30], r: [120 + osc(f, 7, 20, 0.5), 30] } : { l: [30, 20], r: [30, 20] }} />
        {spots.map(([x, y, r, n], i) => { const q = R(f, c[1] - 26 + i * 9, 14); return <g key={i} opacity={q}><Leech x={x + (1 - q) * (i % 2 ? 400 : -400)} y={y} r={r} s={0.95} n={n} seed={i} full={0.4} /></g>; })}
        <Tag t={c[0]} x={400} y={330} size={76} font="head" fill={RED} ink="#fff">Debt</Tag>{w ? <Pop t={c[2] - 6} x={1540} y={280} r={6}><Paper d="M-220 -90L-160 -70L-110 -120L-40 -80L30 -130L90 -80L170 -110L190 -40L240 0L180 50L190 110L90 90L20 130L-50 90L-140 120L-170 50L-240 20L-180 -30Z" fill={SUN} lift={12} dir={1} /><T size={96} font="head" fill="#3E2350">Aaah!</T></Pop> : null}</L>
    </Stage>
  );
};
const Drinks: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, c[3] - 10, dur - c[3] + 10, (x) => x);
  const m = Math.min(5, Math.floor(q * 6));
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])}>
      <Room wall="#4E5A7E" floor="#5A4038" y={880} /><L><Glow x={860} y={560} r={700} o={0.4} /><Star who="young" x={330} y={1010} s={1.4} feel="calm" look={0.4} pose={{ l: [30, 14], r: [50, 90] }} holdR={<g transform="translate(6 -14)"><Paper d="M-34 -30H34V26Q0 44 -34 26Z" fill="#fff" lift={5} dir={1} /><path d="M34 -14Q62 -10 34 18" stroke="#fff" strokeWidth={9} fill="none" /></g>} />
        <g transform="translate(860 1000)"><path d={`M-170 -${40 + (1 - q) * 330}H170V0H-170Z`} fill={SUN} />{range(24).map((i) => { const y = -30 - Math.floor(i / 6) * 86; return -y < 40 + (1 - q) * 330 ? <Coin key={i} x={-130 + (i % 6) * 52} y={y} s={0.7} /> : null; })}<path d="M-180 0Q-200 0 -200 -26V-430Q-200 -480 -140 -490H140Q200 -480 200 -430V-26Q200 0 180 0Z" fill="#CFEAF2" opacity={0.3} stroke="#fff" strokeWidth={9} /><path d="M-160 -400V-90" stroke="#fff" strokeWidth={16} opacity={0.5} strokeLinecap="round" /></g>
        <path d="M880 760V470Q900 380 1090 400" stroke="#FFF3DC" strokeWidth={24} fill="none" /><path d="M880 760V470Q900 380 1090 400" stroke={RED} strokeWidth={24} strokeDasharray="22 22" strokeDashoffset={-f * 4} fill="none" /><Leech flip x={1330 + q * 60} y={400} s={2 + q * 0.7} r={0} full={0.2 + q} n="24%" />
        <g transform="translate(1560 830) rotate(3)"><Paper d={rr(-170, -140, 340, 290, 14)} fill="#FFF9EA" lift={12} dir={1} /><Paper d={rr(-170, -140, 340, 76, 14)} fill={RED} lift={3} dir={1} /><T y={48} size={110} font="head" fill="#33264F">{["Jan", "Feb", "Mar", "Apr", "May", "Jun"][m]}</T></g><Tag t={c[4] + 40} x={500} y={230} size={62} font="hand" r={-4}>Perfectly normal...</Tag></L>
    </Stage>
  );
};
const PullOff: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const L0: [string, number, number, number][] = [["29%", 1.7, c[6] - 6, 0], ["24%", 1.3, c[6] + 24, 1], ["12%", 0.9, c[7] - 6, 2]];
  const sun = R(f, c[7] - 10, 40);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])}>
      <L d={0}><Sky c={[mix("#3E4A78", "#3A8FD8", sun), mix("#8A7A94", "#A9DCEC", sun), "#FFE2B0"]} /></L><L d={0.08} o={sun}><Sun x={1560} y={240} r={92} rays /></L><L d={0.4}><Hill y={820} amp={40} c={mix("#5E6A7E", "#8FC09A", sun)} seed="po" trees="round" tc="#6FA87C" ts={0.4} /></L>
      <L><Paper d="M-300 1400V950H2300V1400Z" fill={mix("#4E5A5E", "#6FA864", sun)} lift={12} /><Star who="young" x={560} y={1040} s={1.75} feel={sun > 0.5 ? "joy" : "grit"} look={0.8} pose={sun > 0.5 ? { l: [125, 14], r: [125, 14] } : { l: [30, 30], r: [92 + osc(f, 16, 8), 8], lean: -7 }} />
        {L0.map(([n, s, t, i]) => { const q = R(f, t, 34, (x) => x), y = [560, 730, 860][i]; return q >= 1 ? null : <g key={n}><Leech x={1010 + i * 40 + q * 1300} y={y - Math.sin(q * 3.14) * 420} r={q * 520} s={s} n={n} seed={i} full={0.7} /><Burst x={900} y={y} q={R(f, t, 20)} c="#FFE27A" n={18} s={1.4} /></g>; })}
        <Tag t={c[6] - 10} x={1240} y={150} size={62} font="head" out={c[7] - 10}>Biggest bite first</Tag><Tag t={c[7]} x={960} y={230} size={96} font="head" fill={SUN}>Gone!</Tag></L>{sun > 0.4 ? <Drift kind="petal" c={["#F2C14A", "#fff", "#FFB7C5"]} n={26} /> : null}
    </Stage>
  );
};

/* ================= 8. the number that sets you free ================= */
const OneNumber: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const a = R(f, c[1] - 24, 26), k = R(f, c[2] - 6, 26);
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.12])} x={kf(f, [0, dur], [-30, 20])}>
      <L d={0}><Sky c={["#2F6FB0", "#9AD0E8", "#FFEBC0"]} /></L><L d={0.4}><Hill y={800} amp={60} c="#A9D6B0" seed="on" trees="pine" tc="#6FAE86" ts={0.4} /></L>
      <L><Paper d="M-300 1400V950H2300V1400Z" fill="#7FB86E" lift={12} />{f < c[1] - 26 ? <><path d="M700 1200Q900 960 1200 900T1700 700" stroke="#F0DDB0" strokeWidth={80} fill="none" strokeLinecap="round" /><Star who="young" x={560} y={1030} s={1.6} feel="calm" look={0.8} pose={{ l: [24, 14], r: [70, 100] }} />{f > c[0] - 10 ? <Pop t={c[0] - 10} x={1180} y={420}><Paper d="M-170 0a170 170 0 1 1 340 0a170 170 0 1 1 -340 0z" fill={SUN} lift={14} dir={1} /><T size={230} font="head" fill="#3E2350">1</T></Pop> : null}</> : <>
        <Paper d={rr(260, 520, 1400, 220, 40)} fill="#FFF9EA" lift={16} dir={1} /><clipPath id="onb"><rect x={290} y={550} width={1340} height={160} rx={24} /></clipPath><g clipPath="url(#onb)"><rect x={290} y={550} width={1340 * a} height={160} fill="#C9B48A" /><rect x={290} y={550} width={402 * k} height={160} fill={GOOD} />{range(26).map((i) => <Coin key={i} x={320 + i * 52} y={600 + (i % 2) * 60} s={0.62} c={i < 8 && k > i / 8 ? "#FFE27A" : "#D9A441"} />)}</g>
        <Tag t={c[1] - 6} x={1180} y={400} size={62} font="head">What you earn</Tag><Check x={1520} y={350} t={c[1] + 14} s={1.3} no /><Tag t={c[2] - 2} x={500} y={400} size={62} font="head" fill={GOOD} ink="#fff">What you keep</Tag><Check x={820} y={350} t={c[2] + 12} s={1.3} /><Star who="otto" x={1660} y={1040} s={1.05} feel="happy" look={-0.7} /><Star who="young" x={330} y={1060} s={0.95} feel="joy" look={0.5} pose={{ l: [24, 14], r: [120, 14] }} /></>}</L>
    </Stage>
  );
};
const Race: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const rows: [string, number, string, number, string, Outfit][] = [["Keep 10%", 51, "more than 50 years", c[3], "#C8553D", boss], ["Keep 30%", 28, "about 28 years", c[5], "#E0A83E", girl], ["Keep 50%", 17, "about 17 years", c[7], GOOD, worker]];
  const X = (y: number) => 480 + y * 22;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.04])}>
      <L d={0}><Sky c={["#3A8FD8", "#A9DCEC", "#FFF0C8"]} /></L><L d={0.3}><Hill y={300} amp={40} c="#A9D6B0" seed="ra" trees="round" tc="#7FBE8E" ts={0.35} /></L><L><rect x={-300} y={250} width={2600} height={1200} fill="#8CC67C" />
        {rows.map(([k, yrs, lab, t, col, o], i) => { const y = 420 + i * 210, e = S(f, t - 6, 13), run = R(f, t + 4, 44); return <g key={k} opacity={Math.min(1, e)}><Paper d={rr(60, y - 74, 1800, 168, 24)} fill="#F0DDB0" lift={8} dir={1} /><rect x={480} y={y - 50} width={X(yrs) - 480} height={120} rx={16} fill={col} opacity={0.35} />{range(5).map((j) => <path key={j} d={`M${X((j + 1) * 10)} ${y - 74}v168`} stroke="#fff" strokeWidth={4} opacity={0.6} />)}
          <g transform={`translate(${X(yrs)} ${y + 80})`}><path d="M0 0V-190" stroke="#6B3F28" strokeWidth={12} strokeLinecap="round" /><path d={`M4 -190Q40 ${-206 + osc(f, 20, 7)} 92 ${-182 + osc(f, 20, 7)}L78 -150L94 ${-124 + osc(f, 20, 7)}Q40 -140 4 -120Z`} fill={RED} /></g><Person x={480 + run * (X(yrs) - 500)} y={y + 78} s={0.5} o={o} mood={run >= 1 ? (i ? "happy" : "sad") : "calm"} look={0.8} pose={run > 0 && run < 1 ? { walk: 2.4, l: [40, 20], r: [40, 20] } : { l: i ? [120, 14] : [20, 14], r: i ? [120, 14] : [20, 14] }} id={`rr${i}`} /><T x={268} y={y + 10} size={56} font="head" fill={col}>{k}</T><Tag t={t + 34} x={i === 0 ? 1300 : X(yrs) + 370} y={y} size={46} font="head">{lab}</Tag></g>; })}
        {range(6).map((i) => <T key={i} x={X(i * 10)} y={296} size={32} font="head" fill="#2B4A2A">{i === 0 ? "Start" : `${i * 10} years`}</T>)}<T x={960} y={190} max={90} size={32} fill="#1B1F3F">Example: 5% a year after inflation, goal 25 times yearly spending</T></L>
    </Stage>
  );
};
const Twice: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = kf(f, [c[9], c[9] + 50, dur], [0, 1, 1.12]), n = R(f, c[10] - 26, 34);
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.12])}>
      <L d={0}><rect x={-300} y={-300} width={1260} height={1800} fill="#2E6F5E" /><rect x={960} y={-300} width={1300} height={1800} fill="#5B4A8E" /></L>
      <L><Paper d="M-300 1400V930H960V1400Z" fill="#7A4F34" lift={8} /><Paper d="M960 1400V930H2300V1400Z" fill="#3E3264" lift={8} /><Glow x={500} y={560} r={620 * g} o={0.7} /><path d="M960 -100V1200" stroke="#FFF3DC" strokeWidth={14} />
        <path d={`M500 930Q${480} ${930 - g * 250} 500 ${930 - g * 480}`} stroke="#6B3F28" strokeWidth={26} fill="none" strokeLinecap="round" />{range(9).map((i) => { const e = Math.max(0, Math.min(1, g * 10 - i)), y = 860 - i * 50, d = i % 2 ? 1 : -1; return e > 0 ? <g key={i} transform={`translate(${496} ${y}) rotate(${d * (62 + osc(f + i * 5, 60, 4))}) scale(${e * (1.3 - i * 0.05)})`}><Paper d="M0 0Q-50 -60 0 -150Q50 -60 0 0Z" fill={TREE[i % 3]} lift={5} dir={1} /><g transform="translate(0 -160)"><Coin s={0.72} /></g></g> : null; })}
        <g transform="translate(1440 900)">{["#C8553D", PLUM, "#E0A83E", TEAL, "#A5432F"].map((col, i) => { const q = i < 4 ? R(f, c[10] - 26 + i * 7, 16) : 0; return <g key={i} transform={`translate(${q * 700} ${(i - 4) * 128}) rotate(${q * 40})`} opacity={1 - q}><Paper d={rr(-160, -120, 320, 118, 12)} fill={col} lift={9} dir={1} /><path d="M0 -120V-2M-160 -60H160" stroke="#FFF3DC" strokeWidth={14} opacity={0.6} /></g>; })}</g><Star who="young" x={1700} y={1040} s={1.15} feel="happy" look={-0.7} pose={{ l: [n > 0 ? 100 : 40, 20], r: [24, 14] }} />
        <g transform={`translate(960 ${330 + osc(f, 60, 8)})`}><Glow x={0} y={0} r={260} o={0.9} /><Coin s={2.4} spin={osc(f, 90, 0.5)} /></g><Tag t={c[9] + 6} x={500} y={180} size={64} font="head" fill={SUN}>It grows</Tag><Tag t={c[10] - 6} x={1440} y={180} size={64} font="head">You need less</Tag></L>
    </Stage>
  );
};

/* ================= 9. the fund that cleans itself ================= */
const HUE = [RED, SUN, TEAL, PLUM, GOOD, "#3E86C8", "#E0932A", "#C8553D"];
/** A plant with a company tile for a flower. `g` grows it, `w` wilts it. */
const Plant: React.FC<{ i: number; x: number; y: number; g?: number; w?: number; s?: number }> = ({ i, x, y, g = 1, w = 0, s = 1 }) => {
  const f = useCurrentFrame();
  const h = 170 * g, sway = osc(f + i * 7, 70, 3) + w * 74, col = mix(HUE[i % 8], "#8A7A6A", w), st = mix("#3F9A66", "#8A7A4A", w);
  return <g transform={`translate(${x} ${y}) scale(${s})`}><g transform={`rotate(${sway})`}><path d={`M0 0V${-h}`} stroke={st} strokeWidth={13} strokeLinecap="round" /><path d={`M0 ${-h * 0.3}Q-50 ${-h * 0.4 - 10} -64 ${-h * 0.62}Q-14 ${-h * 0.6} 0 ${-h * 0.36}M0 ${-h * 0.45}Q50 ${-h * 0.52 - 10} 64 ${-h * 0.76}Q14 ${-h * 0.72} 0 ${-h * 0.5}`} fill={st} />{range(6).map((k) => <circle key={k} cx={Math.cos(k * 1.047) * 46 * g} cy={-h - 20 + Math.sin(k * 1.047) * 46 * g} r={26 * g} fill={col} />)}<g transform={`translate(0 ${-h - 20}) scale(${g})`}><Paper d={rr(-34, -34, 68, 68, 14)} fill="#FFF9EA" lift={4} dir={1} /><path d={w > 0.4 ? "M-18 -12L-4 2L4 -4L18 14" : "M-18 14L-6 -4L4 6L18 -14"} stroke={w > 0.4 ? "#8A7A6A" : col} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></g><path d="M-44 4Q0 -20 44 4Z" fill="#5E3A2A" /></g>;
};
const Garden: React.FC<{ children?: React.ReactNode; sky?: [string, string, string] }> = ({ children, sky = ["#3A8FD8", "#A9DCEC", "#FFEFC0"] }) => <><L d={0}><Sky c={sky} /></L><L d={0.08}><Sun x={1560} y={210} r={88} rays /></L><L d={0.4}><Hill y={640} amp={50} c="#A9D6B0" seed="gd" trees="round" tc="#7FBE8E" ts={0.4} /></L><L>{range(18).map((i) => <Paper key={i} d={rr(-200 + i * 136, 560, 60, 220, 28)} fill="#FFF6E0" lift={6} dir={1} />)}<path d="M-300 640H2300M-300 720H2300" stroke="#FFF6E0" strokeWidth={22} /><Paper d="M-300 1400V760H2300V1400Z" fill="#7A4F34" lift={12} />{[860, 1000].map((y) => <path key={y} d={`M-300 ${y + 20}H2300`} stroke="#6B4030" strokeWidth={26} />)}{children}</L></>;
const OneThing: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.14])}>
      <Garden><Star who="young" x={420} y={1030} s={1.55} feel="happy" look={0.8} pose={{ l: [24, 14], r: [84 + osc(f, 20, 8), 10] }} holdR={<Bag s={0.8} y={70} />} />{range(5).map((i) => { const q = ((f + i * 12) % 60) / 60; return <Coin key={i} x={720 + q * 430} y={760 - Math.sin(q * 3.14) * 190 + q * 60} s={0.8} spin={q * 6} />; })}
        <g transform="translate(1260 1010)"><Glow x={0} y={-160} r={480} o={0.6} /><Paper d="M-170 -170H170L130 0H-130Z" fill="#C8653D" lift={12} dir={1} /><Paper d={rr(-190, -212, 380, 60, 12)} fill="#D97A4E" lift={6} dir={1} /><path d="M0 -210Q-10 -300 0 -360" stroke="#3F9A66" strokeWidth={20} strokeLinecap="round" /><path d="M0 -300Q-90 -320 -110 -400Q-20 -400 0 -320M0 -330Q90 -350 110 -440Q20 -430 0 -350" fill="#4FAE74" /></g><Pop t={c[0] - 4} x={1260} y={390}><Paper d={rr(-210, -80, 420, 160, 20)} fill={SUN} lift={12} dir={1} /><T size={80} font="head" fill="#3E2350">1 thing</T></Pop></Garden>
    </Stage>
  );
};
const Beds: [number, number][] = [...range(9).map((i): [number, number] => [150 + i * 205, 870]), ...range(8).map((i): [number, number] => [250 + i * 205, 1010])];
const AllPlants: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.14, 1.0])} x={kf(f, [0, dur], [-90, 30])}>
      <Garden>{Beds.map(([x, y], i) => <Plant key={i} i={i} x={x} y={y} g={Math.min(1, S(f, c[1] - 24 + i * 2.4, 11)) * (0.8 + rnd("ag" + i, 0, 0.35))} />)}<Tag t={c[1]} x={820} y={190} size={68} font="head" fill={SUN}>A piece of nearly all</Tag><Tag t={c[2] - 4} x={820} y={320} size={48} font="head">Costs almost nothing</Tag></Garden><Drift kind="petal" c={["#FFE08A", "#fff"]} n={20} />
    </Stage>
  );
};
const GrowFail: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const bad = new Set([2, 6, 11, 15]), good = new Set([4, 8, 13]);
  const w = R(f, c[3] - 6, 40), gone = R(f, c[4] - 8, 26), g = kf(f, [c[5] - 14, dur], [0, 1]);
  return (
    <Stage z={kf(f, [0, c[4], c[5], dur], [1.06, 1.12, 1.0, 1.0])} y={kf(f, [0, c[5], dur], [40, 20, -10])}>
      <Garden>{Beds.map(([x, y], i) => bad.has(i) ? <Plant key={i} i={i} x={x} y={y} g={0.95} w={w} s={1 - gone} /> : <Plant key={i} i={i} x={x} y={y} g={good.has(i) ? 1 + g * (1.4 + rnd("gg" + i, 0, 0.7)) : 0.9 + g * 0.2} s={good.has(i) ? 1 + g * 0.35 : 1} />)}
        <Tag t={c[4]} x={420} y={260} size={58} font="head" out={c[5] - 16}>Lowest: 0</Tag><Tag t={c[5] + 10} x={420} y={230} size={66} font="head" fill={SUN}>No upper limit</Tag></Garden>
    </Stage>
  );
};
const SelfClean: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.12])} x={kf(f, [0, dur], [30, -30])}>
      <Garden>{Beds.map(([x, y], i) => { const weed = i % 5 === 2, q = weed ? R(f, c[7] - 6 + i * 2, 30, (v) => v * v) : 0; return weed ? <g key={i} transform={`translate(${q * -300} ${-Math.sin(q * 3.14) * 320 + q * 500}) rotate(${q * -240} ${x} ${y})`} opacity={1 - q * 0.4}><Plant i={i} x={x} y={y} g={0.7} w={1} /></g> : <Plant key={i} i={i} x={x} y={y} g={1.05 + rnd("sc" + i, 0, 0.5)} />; })}
        <Person x={330} y={1060} s={1.3} o={collins} mood="happy" look={0.7} pose={{ l: [110, 60], r: [50, 90] }} id="sj" /><Tag t={c[6]} x={960} y={210} size={74} font="head" fill={SUN}>It cleans itself</Tag></Garden><Drift kind="leaf" c={["#8A7A4A"]} n={12} />
    </Stage>
  );
};

/* ================= 10. tied to the mast ================= */
const Comes: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, c[0] - 40, 60);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.14])} x={shake(f, c[0], 18)}>
      <L d={0}><Sky c={[mix("#3A8FD8", STORM[0], q), mix("#9ADCF0", STORM[1], q), mix("#FFF0B8", STORM[2], q)]} /></L><L d={0}><g transform={`translate(${(1 - q) * 2100} 0)`}><CloudBank y={150} c="#1F2748" lit="#55669A" seed="cm" flip r={210} v={1} /><CloudBank y={60} c="#161C3A" lit="#3E4A7E" seed="cn" flip r={190} v={1.4} /></g></L>{q > 0.6 ? <L d={0}><Rain v={1.3} o={0.5} /></L> : null}
      <L><Water y={720} a={10 + q * 22} sharp={q * 0.6} n={2} c={["#3F6488", "#2B4668"]} /><g transform={`translate(960 ${780 + osc(f, 44, 8 + q * 28)}) rotate(${osc(f, 44, 2 + q * 9)})`}><Boat x={0} y={0} s={1.7} c={RED} sail="#FFF6E0"><Star who="young" x={-150} y={-30} s={0.62} feel={q > 0.5 ? "worry" : "calm"} look={0.8} shadow={false} pose={{ l: [30, 40], r: [70, 40] }} /></Boat></g><Water y={860} a={10 + q * 22} sharp={q * 0.6} n={2} k0={5} c={["#2B4668", "#1C3150"]} /></L>
    </Stage>
  );
};
const Cliff: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, c[2] - 26, 20, (x) => x * x), pre = R(f, 6, c[2] - 40, (x) => x);
  const y0 = (u: number) => 560 - u * 150 - Math.sin(u * 14) * 22;
  return (
    <Stage z={kf(f, [0, c[2], dur], [1.04, 1.0, 1.08])} x={shake(f, c[2], 20)}>
      <L d={0}><rect x={-300} y={-300} width={2600} height={1800} fill="#33384E" /></L><L d={0.3}>{range(9).map((i) => <path key={i} d={`M-300 ${60 + i * 130}H2300`} stroke="#454B66" strokeWidth={5} />)}</L>
      <L><g transform="rotate(-1.5 960 540)"><Paper d={rr(240, 60, 1440, 960, 8)} fill="#F1E8D6" lift={20} dir={1} /><T x={960} y={140} size={80} font="head" fill="#2B2433">October 1987</T><path d="M290 200H1630M290 212H1630" stroke="#2B2433" strokeWidth={5} /><rect x={300} y={240} width={960} height={640} fill="#E2D5BC" />{range(3).map((k) => range(12).map((i) => <rect key={`${k}${i}`} x={1300} y={250 + k * 220 + i * 17} width={rnd("nw" + k + i, 230, 330)} height={8} fill="#B8AB94" />))}
        <path d={"M" + range(40).filter((i) => i / 39 <= pre).map((i) => `${330 + i * 17} ${y0(i / 39)}`).join("L")} stroke="#2E7A5E" strokeWidth={15} fill="none" strokeLinejoin="round" strokeLinecap="round" />{q > 0 ? <path d={`M993 ${y0(1)}L${993 + q * 90} ${y0(1) + q * 400}`} stroke={RED} strokeWidth={24} strokeLinecap="round" /> : null}<Burst x={1083} y={y0(1) + 400} q={R(f, c[2] - 6, 24)} c={RED} n={24} s={1.8} /></g>
        <Tag t={c[2] - 2} x={640} y={760} size={66} font="head" fill={RED} ink="#fff" sub="in a single day">Down over 20%</Tag></L>
    </Stage>
  );
};
const Nerve: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const gone = R(f, c[5] - 14, dur - c[5] + 14, (x) => x), sold = f > c[4] - 4;
  return (
    <Stage z={kf(f, [0, c[4], dur], [1.12, 1.04, 1.0])} x={kf(f, [0, c[4], dur], [-80, 0, 40])}>
      <L d={0}><Sky c={sold ? ["#5F8FC8", "#C8D8E0", "#FFE8B8"] : ["#33406A", "#6A7A9E", "#B8B0B0"]} /></L>{sold ? null : <L d={0}><Rain v={0.8} o={0.3} /></L>}<L d={0.4}><Hill y={840} amp={40} c="#6A8A8E" seed="nv" /></L>
      <L><Paper d="M-300 1400V950H2300V1400Z" fill="#5E7A6A" lift={12} /><Person x={560} y={1040} s={1.75} o={{ ...collins, hair: "#7A5A44", old: false }} mood={sold ? "sad" : f > c[3] - 20 ? "worry" : "calm"} look={0.8} pose={sold ? { l: [20, 14], r: [84, 14] } : { l: [30, 60], r: [60 + (f > c[3] - 10 ? osc(f, 4, 6) : 0), 90] }} id="nj" />
        {f > 20 && f < c[3] - 14 ? <Tag t={22} x={560} y={260} size={62} font="head">Do nothing!</Tag> : null}{f > c[3] - 8 && !sold ? <g stroke="#FFF3DC" strokeWidth={11} strokeLinecap="round" fill="none"><path d={`M340 ${500 + osc(f, 5, 6)}q-30 40 0 80M860 ${500 + osc(f, 5, 6)}q30 40 0 80`} /></g> : null}
        {sold ? <Tag t={c[4]} x={560} y={190} size={76} font="head" fill={RED} ink="#fff">Sold</Tag> : null}
        <g transform={`translate(${1240 + gone * 800} ${kf(gone, [0, 0.3, 1], [980, 900, 420])}) rotate(${-gone * 24})`}><Paper d="M-190 -60L-140 -240H60L190 -60Z" fill={gone > 0 ? GOOD : "#8A8FA8"} lift={10} dir={1} /><path d="M-90 -110L-40 -150L0 -120L80 -200" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />{[-110, 110].map((x) => <g key={x} transform={`translate(${x} -40) rotate(${f * (gone > 0 ? 20 : 2)})`}><circle r={46} fill="#2B2440" /><circle r={17} fill="#C9D3E6" /><path d="M0 -40V40M-40 0H40" stroke="#C9D3E6" strokeWidth={7} /></g>)}{gone > 0 ? range(3).map((i) => <path key={i} d={`M${-240 - i * 30} ${-90 - i * 50}h-110`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.8} />) : null}</g>
        <Tag t={c[5]} x={1360} y={220} size={62} font="head">It left without him</Tag></L>
    </Stage>
  );
};
const Mast: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const st = R(f, c[7] - 20, 30), n = f > c[8] - 40 ? 5 : Math.floor(kf(f, [20, c[8] - 40], [1, 4]));
  return (
    <Stage z={kf(f, [0, c[7], dur], [1.0, 1.08, 1.16])} x={shake(f, c[7], 16)}>
      <L d={0}><Sky c={[mix("#3A8FD8", STORM[0], st), mix("#9ADCF0", STORM[1], st), mix("#FFF0B8", STORM[2], st)]} /></L><L d={0.08} o={1 - st}><Sun x={1560} y={220} r={92} rays /></L>{st > 0.1 ? <><L d={0} o={st}><CloudBank y={90} c="#1F2748" lit="#55669A" seed="mt" flip r={180} v={1.2} /></L><L d={0} o={st}><Rain v={1.3} o={0.6} /></L></> : null}
      <L><Water y={730} a={8 + st * 22} sharp={st * 0.6} n={2} c={["#3F7FA0", "#2B5678"]} /><g transform={`translate(960 ${900 + osc(f, 46, 6 + st * 20)}) rotate(${osc(f, 46, 1.4 + st * 6)})`}><rect x={-22} y={-1000} width={44} height={1000} rx={14} fill="#7B4A34" /><Paper d={`M30 -900Q${380 + osc(f, 40, 30)} -560 40 -330Z`} fill="#FFF6E0" lift={9} dir={1} /><Star who="young" x={0} y={-40} s={1.6} feel={st > 0.4 ? "grit" : "happy"} look={st > 0.4 ? 0 : 0.6} shadow={false} pose={{ l: [14, 6], r: [14, 6] }} />{range(n).map((i) => <g key={i}><path d={`M-136 ${-360 + i * 44}Q0 ${-326 + i * 44} 136 ${-360 + i * 44}`} stroke="#D9B27A" strokeWidth={24} fill="none" strokeLinecap="round" /><path d={`M-136 ${-360 + i * 44}Q0 ${-326 + i * 44} 136 ${-360 + i * 44}`} stroke="#A87E48" strokeWidth={24} fill="none" strokeDasharray="6 20" /></g>)}<Paper d="M-620 -90Q0 -30 620 -90Q540 120 380 130H-380Q-540 120 -620 -90Z" fill={RED} lift={14} dir={1} /><path d="M-600 -52Q0 6 600 -52" stroke="#FFF3DC" strokeWidth={14} fill="none" /></g><Water y={930} a={8 + st * 22} sharp={st * 0.6} n={2} k0={5} c={["#2B5678", "#1C3E5E"]} />
        <Tag t={c[6]} x={440} y={190} size={50} font="head" out={c[7] - 24}>Decide in the sunshine</Tag><Tag t={c[8]} x={450} y={240} size={64} font="head" fill={SUN}>Do not sell</Tag></L>
    </Stage>
  );
};
const Rowing: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const o = osc(f, 34, 26), cut = R(f, c[9] + 34, 16);
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.1])} x={kf(f, [0, dur], [-50, 40])}>
      <L d={0}><Sky c={STORM} /><CloudBank y={90} c="#1F2748" lit="#55669A" seed="rw" flip r={170} v={1} /></L><L d={0}><Rain v={1.1} o={0.45} /></L>
      <L><Water y={720} a={20} sharp={0.5} n={2} c={["#3F6488", "#2B4668"]} /><g transform={`translate(700 ${840 + osc(f, 50, 18)}) rotate(${osc(f, 50, 4)})`}><Star who="young" x={0} y={30} s={1.35} feel="grit" look={0.8} shadow={false} pose={{ l: [70 + o * 0.6, 20], r: [70 + o * 0.6, 20], lean: o * 0.3 }} /><Paper d="M-360 -70Q0 -20 380 -90Q330 70 230 76H-230Q-330 70 -360 -70Z" fill={RED} lift={14} dir={1} /><path d="M-350 -40Q0 10 366 -58" stroke="#FFF3DC" strokeWidth={12} fill="none" /><path d={`M60 -120L${-160 + o * 4} 130`} stroke="#8A5433" strokeWidth={19} strokeLinecap="round" /><Paper d={rr(-200 + o * 4, 110, 76, 100, 20)} fill="#8A5433" lift={5} dir={1} /></g>
        <g transform={`translate(1420 ${780 + osc(f, 46, 20)}) rotate(${osc(f, 46, 6)})`}><Glow x={0} y={-90} r={360} o={0.8} /><Paper d={rr(-120, -210, 240, 210, 18)} fill={GOOD} lift={12} dir={1} /><path d="M-64 -60L-20 -120L16 -86L66 -156" stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g><Water y={880} a={20} sharp={0.5} n={2} k0={5} c={["#2B4668", "#1C3150"]} />
        <g transform="translate(1420 340) rotate(-4)"><Paper d="M-220 -90H160L230 0L160 90H-220Z" fill="#FFF9EA" lift={12} dir={1} /><circle cx={176} r={14} fill="#33264F" /><T x={-110} size={100} font="head" fill={cut > 0 ? "#A89A88" : "#33264F"}>10</T><path d={`M-180 24L${-180 + 140 * cut} ${24 - 48 * cut}`} stroke={RED} strokeWidth={16} strokeLinecap="round" opacity={cut > 0 ? 1 : 0} />{cut > 0.5 ? <Pop t={c[9] + 42} x={60} y={0}><T size={130} font="head" fill={RED}>7</T></Pop> : null}</g></L>
    </Stage>
  );
};

/* ================= 11. how much is enough? ================= */
const Seasons: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const two = f > c[1] - 74, b = S(f, c[1] - 6, 11), calm = R(f, c[2] - 10, 60);
  const a = two ? 22 - calm * 16 : 14;
  return (
    <Stage key={two ? "b" : "a"} z={kf(f, two ? [c[1] - 74, dur] : [0, c[1] - 74], [1.02, 1.1])}>
      <L d={0}><Sky c={two ? ["#33306E", "#C8708A", "#FFC98A"] : DAY} /></L><L d={0.08}><Sun x={two ? 1500 : 1560} y={two ? 470 : 220} r={92} rays /></L>
      <L><Water y={720} a={a} n={2} sharp={two ? 0.3 - calm * 0.3 : 0} c={two ? ["#6A5A94", "#4A4C84"] : ["#4FA3B8", "#2B6F94"]} /><g transform={`translate(${two ? 960 : 900} ${800 + osc(f, 50, a)}) rotate(${osc(f, 50, two ? 7 - calm * 6 : 3)})`}><Boat x={0} y={0} s={1.7} c={RED} sail="#FFF6E0">{range(two ? 8 : Math.min(8, 1 + Math.floor(f / 10))).map((i) => <g key={i} transform={`translate(${-30 + (i % 4) * 46} ${-70 - Math.floor(i / 4) * 44})`}><Paper d={rr(-20, -20, 40, 40, 6)} fill={HUE[i]} lift={3} dir={1} /><path d="M-10 8L-3 -2L3 4L10 -8" stroke="#fff" strokeWidth={5} fill="none" /></g>)}<Star who={two ? "ezra" : "young"} x={-160} y={-26} s={0.6} feel={two ? "happy" : "grit"} look={0.8} shadow={false} pose={two ? { l: [30, 60], r: [40, 60] } : { l: [40, 60], r: [90 + osc(f, 12, 20), 40] }} /></Boat>{two ? <g opacity={Math.min(1, b)} transform={`translate(0 ${(1 - b) * 200 - 34})`}>{([-1, 1] as const).map((d) => <g key={d}><path d={`M${d * 220} -20Q${d * 400} -120 ${d * 520} 20`} stroke="#7B4A34" strokeWidth={20} fill="none" /><Paper d={`M${d * 520 - 130} 10H${d * 520 + 130}Q${d * 520 + 110} 84 ${d * 520} 86Q${d * 520 - 110} 84 ${d * 520 - 130} 10Z`} fill="#C9D3E6" lift={9} dir={1} /><T x={d * 520} y={44} size={40} font="head" fill="#33406A">bonds</T></g>)}</g> : null}</g><Water y={890} a={a} n={2} k0={5} c={two ? ["#4A4C84", "#33356A"] : ["#2B6F94", "#1D4F74"]} />
        {two ? <Tag t={c[1] - 40} x={620} y={210} size={62} font="head">Living from the money</Tag> : <Tag t={c[0]} x={620} y={210} size={62} font="head" fill={SUN}>Building: all stocks</Tag>}</L>
    </Stage>
  );
};
const Jars: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, c[4], dur], [1.3, 1.02, 1.06])} x={kf(f, [0, c[4], dur], [-250, 0, 0])} y={kf(f, [0, c[4], dur], [-120, 0, 10])}>
      <Wood c="#5E3A2A" /><L><Glow x={960} y={500} r={1100} o={0.7} />{range(3).map((r) => <Paper key={r} d={rr(120, 470 + r * 240, 1680, 28, 8)} fill="#8A5433" lift={9} dir={1} />)}
        {range(25).map((i) => { const row = i < 9 ? 0 : i < 17 ? 1 : 2, k = row === 0 ? i : row === 1 ? i - 9 : i - 17, x = 230 + k * 184 + (row ? 92 : 0), t = 6 + i * ((c[4] - 10) / 26); return <Pop key={i} t={t} x={x} y={470 + row * 240}><path d="M-60 0Q-66 0 -66 -10V-110Q-66 -130 -46 -134H46Q66 -130 66 -110V-10Q66 0 60 0Z" fill="#CFEAF2" opacity={0.6} />{range(9).map((j) => <Coin key={j} x={-38 + (j % 3) * 38} y={-20 - Math.floor(j / 3) * 34} s={0.52} />)}<Paper d={rr(-54, -156, 108, 26, 8)} fill="#B98046" lift={4} dir={1} /></Pop>; })}
        <Tag t={c[3] - 2} x={620} y={180} size={56} font="head" sub="is what you spend in a year">One jar</Tag><Tag t={c[4]} x={1330} y={180} size={84} font="head" fill={SUN}>25 jars</Tag></L>
    </Stage>
  );
};
const FourPct: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const take = R(f, c[5] - 6, 34), P = (a: number, r: number) => [Math.sin(a) * r, -Math.cos(a) * r];
  const arc = (a0: number, a1: number, r: number) => { const [x0, y0] = P(a0, r), [x1, y1] = P(a1, r); return `M0 0L${x0} ${y0}A${r} ${r} 0 ${a1 - a0 > 3.14 ? 1 : 0} 1 ${x1} ${y1}Z`; };
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.1])} x={kf(f, [0, dur], [-30, 30])}>
      <L d={0}><Sky c={["#2E6F86", "#7FB8B0", "#FFE2B0"]} /></L><L d={0.4}><Hill y={860} amp={30} c="#4E8B7E" seed="fp" /></L>
      <L><Paper d="M-300 1400V950H2300V1400Z" fill="#3E6E66" lift={12} /><Glow x={760} y={560} r={680} o={0.6} /><g transform="translate(760 560)"><Paper d={arc(0.5, 6.283 + 0.249, 330)} fill="#E0A83E" lift={16} dir={1} /><path d={arc(0.56, 6.283 + 0.2, 270)} fill="#F2C14A" /><g transform={`translate(${take * 130} ${-take * 190})`}><Paper d={arc(0.249, 0.5, 330)} fill={RED} lift={12} dir={1} /></g><g transform="translate(-60 40)"><T size={130} font="head" fill="#7A4A1E">25</T></g></g>
        <Tag t={c[5]} x={1450} y={230} size={72} font="head" fill={RED} ink="#fff" sub="in the first year">About 4%</Tag>{f > c[6] - 8 ? <Pop t={c[6] - 8} x={1480} y={560} r={3}><Paper d={rr(-250, -130, 500, 260, 12)} fill="#FFF9EA" lift={12} dir={1} /><T y={-60} size={44} font="head" fill="#33264F">In the past</T><T y={20} size={56} font="head" fill={GOOD}>usually 30 years</T><T y={86} size={32} fill="#8A6A5E">American history</T></Pop> : null}<Tag t={c[7] - 4} x={1480} y={820} size={58} font="hand" fill={SUN} r={-3}>A guide, not a promise</Tag><Star who="otto" x={260} y={1030} s={1.1} feel="happy" look={0.8} /></L>
    </Stage>
  );
};

/* ================= 13. your turn ================= */
const ACT: React.ReactNode[] = [
  <g key="a"><Paper d={rr(-50, -46, 100, 96, 10)} fill="#fff" lift={5} dir={1} /><path d="M-50 -20V-34Q-50 -46 -38 -46H38Q50 -46 50 -34V-20Z" fill={RED} /><T y={18} size={50} font="head" fill="#33264F">?</T></g>,
  <g key="b" transform="scale(.42)"><Leech x={0} y={0} n="%" /></g>,
  <g key="c"><Coin s={1} /><T x={0} y={4} size={40} font="head" fill="#7A4A1E">+1</T></g>,
  <g key="d" transform="translate(0 50)"><Plant i={2} x={0} y={0} g={0.62} s={0.8} /></g>,
];
const STEPS: Steps = [["Months without pay: ?", "your freedom today", ACT[0]], ["Attack the worst debt", "highest interest first", ACT[1]], ["Keep 1% more", "and take employer money", ACT[2]], ["One fund, one day", "every month, then go and live", ACT[3]]];
const Fair: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const w = f > c[6] - 70, e = S(f, c[6] - 20, 10);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.1])}>
      <Lamproom warm={1.05}><L><Star who="ezra" x={420} y={1080} s={1.75} feel="calm" look={0.7} talk pose={{ l: [20, 12], r: [84, 30] }} shadow={false} />
        {!w ? <g transform={`translate(1240 ${540 + osc(f, 80, 8)})`}><Glow x={0} y={0} r={460} o={0.6} /><Paper d="M-250 0a250 250 0 1 1 500 0a250 250 0 1 1 -500 0z" fill="#4FA3C8" lift={14} dir={1} /><path d="M-190 -120Q-130 -190 -40 -170Q-20 -120 -70 -90Q-60 -40 -110 -10Q-170 -30 -190 -120Z" fill={GOOD} /><path d="M-90 40Q-30 30 -20 80Q-50 170 -80 190Q-110 120 -90 40Z" fill={GOOD} /><path d="M30 -150Q130 -180 180 -90Q200 -20 120 -20Q110 60 70 120Q20 80 40 10Q0 -60 30 -150Z" fill={SUN} />{[[-120, -100], [-60, 110], [110, -90], [80, 60], [150, -40]].map(([x, y], i) => f > c[5] + 40 + i * 14 ? <Pop key={i} t={c[5] + 40 + i * 14} x={x} y={y}><path d="M0 0V-70" stroke="#6B3F28" strokeWidth={8} /><path d="M3 -70L52 -54L3 -36Z" fill={RED} /></Pop> : null)}</g> : <g transform="translate(1240 0)"><path d="M0 330V930" stroke="#7B4A34" strokeWidth={26} strokeLinecap="round" /><Paper d="M-120 940H120L80 896H-80Z" fill="#7B4A34" lift={8} dir={1} /><g transform={`translate(0 350) rotate(${-15 * Math.min(1, e)})`}><path d="M-360 0H360" stroke={BRASS} strokeWidth={22} strokeLinecap="round" /></g>{([-1, 1] as const).map((d) => { const y = 350 - d * Math.sin(0.262 * Math.min(1, e)) * 350; return <g key={d} transform={`translate(${d * 350} ${y})`}><path d="M0 0L-120 220M0 0L120 220" stroke={BRASS} strokeWidth={7} /><Paper d="M-140 220H140Q110 290 0 292Q-110 290 -140 220Z" fill={BRASS} lift={8} dir={1} />{d < 0 ? <g transform="translate(0 214)"><Stack x={-60} y={0} n={7} s={0.8} /><Stack x={0} y={0} n={9} s={0.8} /><Stack x={60} y={0} n={7} s={0.8} /></g> : <Stack x={0} y={214} n={2} s={0.8} />}<T y={340} size={44} font="head" fill="#FFF3DC">{d < 0 ? "Big wage" : "Small wage"}</T></g>; })}</g>}
        <Tag t={w ? c[6] - 66 : c[5] + 30} x={1240} y={w ? 130 : 180} size={56} font="head">{w ? "Not equally easy" : "The rest of the world"}</Tag></L></Lamproom>
    </Stage>
  );
};
const PalaceOrJar: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.14])} x={kf(f, [0, c[3] - 30, c[3], dur], [-60, -40, 90, 120])}>
      <Bay sky={NIGHT} night town={0} lit={0.4} sun={[960, 190]} quay={930} light={0.6} /><L><g opacity={1 - R(f, c[3] - 20, 30) * 0.55}><Palace x={480} y={930} s={0.78} /><Check x={500} y={250} t={c[2] + 6} s={1.8} no /></g><Glow x={1390} y={740} r={620 * S(f, c[3] - 10, 12)} o={0.9} flicker /><NoJar x={1390} y={990} s={1.45} n={24} w={R(f, c[3] - 4, 24)} />{f > c[3] ? <Glints t={c[3]} at={[[1160, 560], [1640, 640], [1600, 420]]} s={1.3} /> : null}</L><L d={0}><Embers n={20} /></L>
    </Stage>
  );
};

const film: Film = {
  bell: (p) => <Cuts {...p} shots={[[0, BellClose], [p.c[2] - 12, Interrupted], [p.c[5] - 36, DukeIntro], [p.c[7] - 34, Riches], [p.c[10] - 78, NoDay]]} />,
  lampnight: (p) => <Cuts {...p} shots={[[0, LampNight], [p.c[1] - 40, MatchBell], [p.c[3] - 38, Slippers], [p.c[4] - 34, TooMany], [p.c[7] - 40, TamPot], [p.c[10] - 40, Envy]]} />,
  cta: KinderBell,
  fireside: (p) => <Cuts {...p} shots={[[0, Fireside], [p.c[2] - 22, Letters], [p.c[4] - 84, Better], [p.c[6] - 30, Untangle]]} />,
  monk: (p) => <Cuts {...p} shots={[[0, TwoFriends], [p.c[3] - 46, MeetAgain], [p.c[5] - 60, MinisterSays], [p.c[7] - 26, MonkSays], [p.c[9] + 44, Between]]} />,
  freedom: (p) => <Cuts {...p} shots={[[0, Sofa], [p.c[2] - 104, RuderName], [p.c[4] - 66, BossNoise], [p.c[6] - 130, Cage]]} />,
  leeches: (p) => <Cuts {...p} shots={[[0, Covered], [p.c[3] - 50, Drinks], [p.c[5] - 14, PullOff]]} />,
  speed: (p) => <Cuts {...p} shots={[[0, OneNumber], [p.c[3] - 24, Race], [p.c[9] - 60, Twice]]} />,
  garden: (p) => <Cuts {...p} shots={[[0, OneThing], [p.c[1] - 50, AllPlants], [p.c[3] - 60, GrowFail], [p.c[6] - 40, SelfClean]]} />,
  mast: (p) => <Cuts {...p} shots={[[0, Comes], [p.c[1] - 26, Cliff], [p.c[2] + 40, Nerve], [p.c[6] - 44, Mast], [p.c[9] - 44, Rowing]]} />,
  seasons: (p) => <Cuts {...p} shots={[[0, Seasons], [p.c[3] - 36, Jars], [p.c[5] - 60, FourPct]]} />,
  out: (p) => <Cuts {...p} shots={[[0, HatTalk], [p.c[3] - 60, JarWindow], [p.c[6] - 14, HalfFlow], [p.c[8] - 60, HardWinter], [p.c[10] - 60, TiedUp], [p.c[13] - 12, AgainBell], [p.c[17] - 16, LampLit]]} />,
  turn: (p) => <Cuts {...p} shots={[[0, Point], [p.c[1] - 14, (q) => <Notebook {...q} steps={STEPS} />], [p.c[5] - 34, Fair]]} />,
  close: (p) => <Cuts {...p} shots={[[0, FoundThem], [p.c[2] - 34, PalaceOrJar], [p.c[4] - 30, (q) => <Night {...q}><NoJar x={1140} y={975} s={0.55} n={18} /></Night>]]} />,
  thumb: () => (
    <Stage z={1.02}>
      <Room wall="#5B2F62" floor="#4A2C38" y={900} /><L><Glow x={1430} y={430} r={900} c="#FFE27A" o={0.85} /><WallBell x={1450} y={330} s={3.1} ring /><Star who="young" x={560} y={1420} s={2.5} feel="grit" look={0.8} pose={{ l: [24, 14], r: [70, 60] }} shadow={false} /><Big x={960} y={140} t={-99} size={190} max={24} fill="#FFE27A" world>I said no.</Big></L>
    </Stage>
  ),
};
export default film;
