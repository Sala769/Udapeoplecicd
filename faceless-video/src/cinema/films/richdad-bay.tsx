import { useCurrentFrame } from "remotion";
import type { SceneP } from "../Film";
import { Lantern, Star } from "../cast";
import { Burst, Glints } from "../cuts";
import { Elephant } from "../elephant";
import { Boat, Water } from "../harbor";
import { L, Paper, Pop, R, S, Shadow, Stage, T, Tag, kf, mix, osc, range, rnd, rr } from "../lib";
import { Embers, Glow, Grade } from "../light";
import { Outfit, Person } from "../people";
import { Bag, Bucket, Coin, Drift, Heart, Hill, Room, Sky, Sun } from "../props";
import { Folk } from "../villagers";
import { DAY, TEAL } from "./commonsense-bay";
import { GOOD, PLUM, SUN } from "./intelligent-bay";
import { Bay, DUSK, MORNING, RED } from "./psychology-bay";

/** The story half of Rich Dad Poor Dad: Fortuna the elephant, first as a "treasure", then at work. */
const KIDS: Outfit[] = [{ skin: "#8A5A3C", hair: "#1E1412", style: "curly", top: "#F2B632", wear: "tee", legs: "#35506E", kid: true }, { skin: "#E9B690", hair: "#A5562F", style: "pony", top: "#3FA08C", wear: "tee", legs: "#7A3F8F", kid: true }];
const THATCH = "#D9A94E", STRAW = "#E8C46A";
/** Ezra's cottage by the sea. `bite` from 0 to 1 is how much of the straw roof is gone. */
export const StrawHouse: React.FC<{ x: number; y: number; s?: number; bite?: number; fixed?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, bite = 0, fixed, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Shadow rx={300} />
    {bite > 0 ? <><path d="M-230 -262L-30 -470H60L232 -262Z" fill="#4A3040" /><path d="M-190 -262L0 -460L190 -262M-90 -262V-380M90 -262V-380" stroke="#8A5A3C" strokeWidth={13} fill="none" />{children}</> : null}
    <Paper d="M-240 0V-260H240V0Z" fill="#F0DDBB" lift={12} dir={1} /><path d="M-240 -40H240" stroke="#C9A877" strokeWidth={14} /><Paper d={rr(-180, -200, 110, 100, 8)} fill="#7B4A34" lift={4} dir={1} /><rect x={-168} y={-188} width={86} height={76} fill="#FFE1A0" /><path d="M-125 -188V-112M-168 -150H-82" stroke="#7B4A34" strokeWidth={7} /><Paper d="M20 0V-150Q20 -190 70 -190Q120 -190 120 -150V0Z" fill="#2F6F73" lift={5} dir={1} /><circle cx={102} cy={-84} r={8} fill="#E9B44C" />
    <clipPath id={`sh${x}${y}`}><path d={`M400 -200V-600H${-340 + bite * 330}q30 60 -10 110q50 40 6 90q40 40 -10 90V-200Z`} /></clipPath><g clipPath={bite > 0 ? `url(#sh${x}${y})` : undefined}><Paper d="M-300 -236Q-180 -350 -70 -480Q0 -510 70 -480Q180 -350 300 -236Q240 -218 200 -240Q150 -216 100 -240Q50 -216 0 -240Q-50 -216 -100 -240Q-150 -216 -200 -240Q-240 -218 -300 -236Z" fill={THATCH} lift={12} dir={1} /><g stroke="#A8792E" strokeWidth={6} strokeLinecap="round">{range(26).map((i) => { const u = rnd("th" + i, -1, 1), v = rnd("ti" + i, 0, 1); return <path key={i} d={`M${u * (50 + v * 190)} ${-460 + v * 180}l${u * 24} 34`} />; })}</g></g>
    {fixed ? <g><Paper d="M110 -420L190 -330L120 -290L60 -390Z" fill={STRAW} lift={6} dir={1} /><path d="M70 -386l24 -14M118 -298l26 -12M180 -334l-18 10M112 -412l-16 12" stroke="#7B4A34" strokeWidth={8} strokeLinecap="round" /></g> : null}</g>
);
const Straw: React.FC<{ x?: number; y?: number; s?: number; n?: number }> = ({ x = 0, y = 0, s = 1, n = 12 }) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={STRAW} strokeWidth={8} strokeLinecap="round">{range(n).map((i) => <path key={i} d={`M${-46 + rnd("st" + i + Math.round(x), 0, 92)} ${rnd("su" + i + Math.round(x), -26, 26)}l${rnd("sv" + i + Math.round(x), -40, 40)} ${rnd("sw" + i + Math.round(x), -26, 26)}`} />)}</g>;
const Hay: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Paper d={rr(-90, -110, 180, 110, 14)} fill={STRAW} lift={8} dir={1} /><path d="M-44 -110V0M44 -110V0" stroke="#A5432F" strokeWidth={9} /><g stroke="#B98A34" strokeWidth={5} strokeLinecap="round">{range(12).map((i) => <path key={i} d={`M${-78 + (i % 6) * 28} ${-88 + Math.floor(i / 6) * 48}l14 16`} />)}</g></g>;
/** The stable. `gold` fills it with warm light. */
export const Stable: React.FC<{ night?: number; children?: React.ReactNode }> = ({ night = 0, children }) => (
  <><Room wall={mix("#A8724E", "#3E3358", night)} floor={mix("#D9AF62", "#5E4A52", night)} y={860} stripe={false} /><L d={0.5}>{range(9).map((i) => <rect key={i} x={-120 + i * 250} y={-100} width={24} height={960} fill={mix("#7B4A34", "#2E2446", night)} />)}<Paper d={rr(-300, 150, 2600, 44, 4)} fill={mix("#7B4A34", "#2E2446", night)} lift={10} dir={1} /><Paper d={rr(1440, 260, 300, 300, 12)} fill="#5E3E3A" lift={8} dir={1} /><rect x={1464} y={284} width={252} height={252} fill={mix("#9AD3E2", "#16224E", night)} />{night > 0.5 ? <circle cx={1640} cy={370} r={42} fill="#F6EBCB" /> : null}<path d="M1590 284V536M1464 410H1716" stroke="#5E3E3A" strokeWidth={12} /></L><L>{range(16).map((i) => <Straw key={i} x={-60 + i * 134} y={900 + (i % 3) * 50} s={0.9} n={7} />)}{children}</L></>
);
const Crowd: React.FC<{ y?: number; feel?: "joy" | "wow" }> = ({ y = 1030, feel = "joy" }) => <>{(["baker", "tailor", "inn"] as const).map((w, i) => <Folk key={w} who={w} x={140 + i * 250} y={y} s={1.12} feel={feel} look={0.7} pose={{ l: [100, 20], r: [100, 20] }} />)}</>;

/* ================= 1. the elephant ================= */
export const RoofEaten: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const pull = kf(f, [c[1] - 34, c[1] - 6, c[1] + 24], [0, 1, 1]), bite = S(f, c[1] - 2, 9);
  return (
    <Stage z={kf(f, [0, c[1] - 30, dur], [1.0, 1.06, 1.14])} x={kf(f, [0, dur], [-30, 10])}>
      <Bay sky={MORNING} quay={900} /><L><StrawHouse x={1390} y={980} s={1.35} bite={bite}><Star who="young" x={-110} y={-120} s={0.82} feel="wow" look={-0.8} pose={{ l: [140, 20], r: [140, 20] }} shadow={false} /></StrawHouse><Glow x={560} y={600} r={520 * (1 - bite)} o={0.6} /><Elephant x={520} y={1010} s={1.05} trunk={kf(f, [0, c[1] - 34, c[1] - 8, c[1] + 20, dur], [24, 24, 118, 66, 40])} curl={kf(f, [c[1] - 34, c[1] - 8, c[1] + 20], [6, 1, 9])} mood={bite > 0.4 ? "happy" : "calm"} look={0.5} hold={f > c[1] - 4 ? <Straw y={24} s={1.1} n={18} /> : null} /><Burst x={1330} y={440} q={R(f, c[1], 26)} c={STRAW} n={26} s={1.4} />{pull > 0.9 ? range(10).map((i) => { const q = Math.max(0, f - c[1] - i * 3) / 46; return q > 0 && q < 1 ? <Straw key={i} x={1000 + i * 46} y={430 + q * 560} s={0.5} n={3} /> : null; }) : null}{bite < 0.2 ? <Glints t={c[0]} at={[[330, 520], [760, 560], [560, 470]]} s={1.5} /> : null}<Tag t={c[0]} x={520} y={250} size={70} font="head" fill={SUN} out={c[1] - 10}>1,000 coins</Tag></L>
    </Stage>
  );
};
export const Gift: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const nm = f < c[3] - 14, off = f > c[6] - 40, bow = S(f, c[4] - 6, 11);
  return nm ? (
    <Stage z={kf(f, [0, c[3] - 14], [1.25, 1.34])} x={150} y={-60}>
      <Bay sky={DAY} quay={900} sun={[420, 230]} /><L><Elephant x={760} y={1080} s={1.5} trunk={150} curl={5} mood="happy" look={0.4} /><Tag t={c[2]} x={1390} y={330} size={96} font="head" fill={RED} ink="#fff" r={4}>Fortuna</Tag></L><Drift kind="petal" c={["#F7C8D6", "#F2C14A"]} n={24} />
    </Stage>
  ) : (
    <Stage z={kf(f, [c[3] - 14, dur], [1.0, 1.1])} x={kf(f, [c[3] - 14, dur], [-20, 30])}>
      <Bay sky={DAY} town={0.8} quay={900} sun={[300, 220]} /><L><Elephant x={820} y={960} s={0.92} trunk={30} curl={8} mood="smug" look={0.4} /><g transform={`translate(790 520) scale(${bow})`}><Paper d="M0 0Q-90 -70 -110 0Q-90 70 0 0Q90 -70 110 0Q90 70 0 0Z" fill={SUN} lift={7} dir={1} /><circle r={22} fill="#C9862E" /></g>
        <Star who="young" x={330} y={1040} s={1.35} feel={f > c[5] ? "joy" : "wow"} look={0.8} pose={{ l: [90, 30], r: [90, 30] }} /><g transform={`translate(${off ? R(f, c[6] - 40, 70, (x) => x * x) * 460 : 0} 0)`}><Folk who="finch" x={1530} y={1040} s={1.38} feel={off ? "smug" : "joy"} look={off ? 0.4 : -0.8} talk={!off} pose={off ? { l: [30, 40], r: [30, 60], walk: 1.8 } : { l: [100, 30], r: [30, 40] }} holdR={<g transform="translate(0 46)"><Paper d={rr(-56, -30, 112, 80, 10)} fill="#8A5433" lift={5} dir={1} /><path d="M-20 -30V-46H20V-30" stroke="#6B3F28" strokeWidth={8} fill="none" /></g>} /></g><Tag t={c[4]} x={820} y={330} size={62} font="head">For nothing!</Tag><Tag t={c[6] - 6} x={1390} y={360} size={56} font="hand" r={4}>Why is he smiling?</Tag></L>
    </Stage>
  );
};
export const Boast: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])} x={kf(f, [0, dur], [-40, 30])}>
      <Bay sky={DAY} town={1} quay={880} sun={[1600, 220]} /><L><Glow x={1300} y={500} r={620} o={0.6} /><Crowd /><Elephant x={1270} y={1010} s={1.05} walk={0.7} trunk={148} curl={4} mood="happy" back={<Star who="young" x={0} y={96} s={0.86} feel="joy" pose={{ l: [130, 20], r: [130 + osc(f, 18, 14), 20] }} shadow={false} />} /><Tag t={c[8]} x={460} y={210} size={84} font="head" fill={SUN}>I am rich!</Tag><Tag t={c[9]} x={470} y={390} size={58} font="hand" r={3}>I own an elephant!</Tag></L><Drift kind="petal" c={["#F2C14A", RED, "#fff"]} n={34} />
    </Stage>
  );
};

/* ================= 2. what she eats ================= */
export const HayMath: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const n = Math.max(0, 8 - Math.floor((f - 6) / 9)), up = (f % 27) / 27;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])}>
      <Stable><Elephant x={430} y={990} s={1.05} trunk={kf(up, [0, 0.45, 1], [62, 78, 28])} curl={kf(up, [0, 0.45, 1], [3, 0, -22])} mood="happy" hold={up < 0.9 ? <Straw y={20} s={0.9} n={14} /> : null} />{range(n).map((i) => <Hay key={i} x={1110 + (i % 3) * 196 + (i > 5 ? 100 : 0)} y={1000 - Math.floor(i / 3) * 112} s={1.02} />)}<Star who="young" x={1780} y={1050} s={1.3} feel="wow" look={-0.8} pose={{ l: [50, 110], r: [50, 110] }} /><Tag t={c[0]} x={960} y={230} size={74} font="head" sub="hay, every week">She eats 40</Tag><Tag t={c[1]} x={1480} y={300} size={74} font="head" fill={RED} ink="#fff" r={4} sub="work, every week">I earn 30</Tag></Stable>
    </Stage>
  );
};
export const Needs: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const b = f > c[4] - 26, k = f > c[3] - 24;
  return b ? (
    <Stage z={kf(f, [c[4] - 26, dur], [1.0, 1.1])}>
      <Bay sky={DUSK} quay={880} sun={[420, 260]} /><L><Elephant x={880} y={930} s={1.05} trunk={165} curl={14} mood="sleepy" hold={<g>{range(9).map((i) => { const q = ((f + i * 4) % 24) / 24; return <circle key={i} cx={(i - 4) * 9 * q * 3} cy={q * 90} r={8 * (1 - q * 0.4)} fill="#9FD8EA" />; })}</g>} /><Paper d="M420 790H1420Q1430 1030 1290 1060H560Q410 1030 420 790Z" fill="#B98046" lift={16} dir={1} /><path d="M426 850H1414M440 970H1400" stroke="#E9B44C" strokeWidth={16} /><ellipse cx={920} cy={790} rx={500} ry={34} fill="#9FD8EA" />{range(20).map((i) => <circle key={i} cx={450 + i * 50} cy={778 - rnd("bb" + i, 0, 46) + osc(f + i * 9, 60, 6)} r={rnd("bc" + i, 18, 42)} fill="#fff" opacity={0.88} />)}<Star who="young" x={1660} y={1050} s={1.35} feel="grit" look={-0.8} pose={{ l: [96 + osc(f, 14, 14), 14], r: [40, 60] }} holdL={<g transform="rotate(-80)"><path d="M0 0V-110" stroke="#7B4A34" strokeWidth={13} /><Paper d={rr(-34, -150, 68, 44, 10)} fill="#F3E3C2" lift={4} dir={1} /></g>} /><Tag t={c[4]} x={520} y={230} size={66} font="head">Every evening!</Tag></L>
    </Stage>
  ) : k ? (
    <Stage z={kf(f, [c[3] - 24, c[4] - 26], [1.02, 1.08])}>
      <Stable><Elephant x={720} y={990} s={1.05} trunk={20} curl={10} mood="sad" /><g transform="translate(1260 1010) rotate(8)"><path d="M-46 0V-640M46 0V-640" stroke="#8A5433" strokeWidth={20} strokeLinecap="round" />{range(8).map((i) => <path key={i} d={`M-46 ${-60 - i * 76}H46`} stroke="#A9743E" strokeWidth={15} />)}</g><g transform="translate(1330 640)"><Folk who="inn" x={0} y={160} s={1.0} feel="calm" look={-0.8} pose={{ l: [96, 14], r: [40, 40] }} shadow={false} holdL={<g><circle r={26} fill="#C9CDD6" /><circle r={16} fill="#8FA0B8" /></g>} /></g><Star who="young" x={1660} y={1050} s={1.25} feel="worry" look={-0.7} pose={{ l: [80, 30], r: [30, 14] }} holdL={<Bag x={0} y={60} s={0.55} />} /><Tag t={c[3] - 4} x={1560} y={230} size={64} font="hand">Open wide...</Tag></Stable>
    </Stage>
  ) : (
    <Stage z={kf(f, [0, c[3]], [1.0, 1.06])}>
      <Bay sky={MORNING} quay={900} /><L><g transform="translate(1100 980)"><Paper d="M-470 0V-440L0 -640L470 -440V0Z" fill="#B5653C" lift={14} dir={1} />{range(9).map((i) => <path key={i} d={`M${-400 + i * 100} 0V${-460 - (4 - Math.abs(i - 4)) * 40}`} stroke="#8E4A2A" strokeWidth={7} />)}<path d="M-300 0V-400H300V0Z" fill="#3A2436" /><Paper d="M-520 -420L0 -650L520 -420L500 -380L0 -600L-500 -380Z" fill="#7B4A34" lift={8} dir={1} /></g><Elephant x={1060} y={1000} s={0.82} trunk={24} mood="smug" /><Star who="young" x={390} y={1050} s={1.35} feel="grit" look={0.8} pose={{ l: [30, 14], r: [100 + osc(f, 12, 22), 30] }} holdR={<g transform="rotate(20)"><path d="M0 30V-70" stroke="#7B4A34" strokeWidth={13} /><Paper d={rr(-46, -100, 92, 42, 7)} fill="#6A6F88" lift={4} dir={1} /></g>} /><Tag t={c[2]} x={560} y={240} size={66} font="head">A bigger stable</Tag></L>
    </Stage>
  );
};
export const InTheStraw: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const s = f > c[8] - 20;
  return (
    <Stage z={kf(f, [0, c[7], dur], [1.0, 1.12, 1.24])} x={kf(f, [0, c[7], dur], [0, -30, -110])} y={kf(f, [0, dur], [0, 40])}>
      <Stable night={0.85}><Glow x={600} y={820} r={420} o={0.5} flicker /><Elephant x={1330} y={990} s={1.05} flip trunk={14} curl={12} mood="sleepy" /><Paper d="M260 1080Q300 940 560 930Q900 930 960 1080Z" fill={STRAW} lift={10} dir={1} />{range(9).map((i) => <Straw key={i} x={330 + i * 72} y={990 + (i % 3) * 22} s={0.8} n={8} />)}<Star who="young" x={600} y={1040} s={1.4} feel="sad" look={s ? 0 : 0.6} pose={{ l: [50, 100], r: [50, 100] }} shadow={false} />{s ? <g transform="translate(600 800)"><Paper d="M-90 -20H90Q84 60 0 64Q-84 60 -90 -20Z" fill="#7FB0C8" lift={6} dir={1} /><ellipse cy={-20} rx={90} ry={16} fill="#2B2446" /></g> : null}<Tag t={c[5]} x={430} y={260} size={58} font="hand" out={c[7] - 14}>No bed</Tag><Tag t={c[7]} x={560} y={300} size={80} font="head" fill={SUN}>Worth 1,000</Tag><Tag t={c[8]} x={880} y={470} size={60} font="head" fill={RED} ink="#fff" r={5}>0 for soup</Tag></Stable><L d={0}><Grade c="#1B2458" o={0.16} /></L>
    </Stage>
  );
};
export const Poorer: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, 0, dur, (x) => x);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])}>
      <L d={0}><rect x={-300} y={-300} width={2600} height={1700} fill="#262350" /></L><L><Glow x={960} y={620} r={900} c="#7C6BD0" o={0.6} /><path d="M200 300L1720 860" stroke="#FFF3DC" strokeWidth={9} strokeDasharray="6 30" strokeLinecap="round" opacity={0.5} /><g transform={`translate(${500 + q * 560} ${640 + q * 200})`}><Elephant x={150} y={240} s={0.95} walk={0.6} trunk={96} curl={-2} mood="smug" hold={<Coin y={26} s={1.3} />} back={<g>{range(6).map((i) => <Coin key={i} x={-70 + i * 28} y={-20 - (i % 2) * 26} s={1.1} />)}</g>} /></g><Star who="young" x={330 + q * 300} y={1000 + q * 30} s={1.35 - q * 0.35} feel="sad" look={0.8} pose={{ l: [30, 14], r: [80, 20] }} />{range(8).map((i) => { const k = ((f + i * 9) % 70) / 70; return <Coin key={i} x={480 + q * 260 + k * 620} y={820 - Math.sin(k * 3.14) * 260 + q * 40} s={0.9} spin={k * 6} />; })}<Tag t={c[9] - 34} x={1350} y={220} size={66} font="head" fill={SUN}>A treasure</Tag><Tag t={c[9]} x={560} y={420} size={66} font="head" fill={RED} ink="#fff" r={4}>Poorer every day</Tag></L>
    </Stage>
  );
};

/* ================= 3. one peanut ================= */
export const Peanut: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const col = [RED, TEAL, "#7C52D9", "#E0932A"], names = ["Like", "Comment", "Share", "Subscribe"];
  const ic = [<path key="l" d="M-40 -6H-16L4 -48Q26 -46 20 -10H44Q58 -4 50 38Q46 46 36 46H-16V-2H-20V46H-40Z" fill="#fff" />, <path key="c" d="M-46 -38H46V24H-6L-30 46V24H-46Z" fill="#fff" />, <path key="s" d="M4 -44L54 -4L4 36V12Q-34 10 -50 42Q-50 -16 4 -20Z" fill="#fff" />, <g key="b" fill="#fff"><path d="M-40 28Q-28 14 -28 -10Q-28 -44 0 -44Q28 -44 28 -10Q28 14 40 28Z" /><path d="M-12 34Q0 50 12 34Z" /></g>];
  const got = f > c[0] + 14, last = c[4];
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.05])}>
      <Bay sky={DAY} quay={900} sun={[960, 200]} /><L><Elephant x={350} y={1010} s={1.02} trunk={kf(f, [0, c[0], c[0] + 16, c[1] - 6, last, last + 8, dur], [70, 78, 20, 120, 132, 160, 156])} curl={kf(f, [0, c[0], c[0] + 16, c[1] - 6], [2, 0, -24, 2])} mood="happy" look={0.6} />
        {ic.map((k, i) => { const t = c[i + 1] - 8, q = R(f, t, 16, (x) => x), e = S(f, t, 11), big = i === 3, tx = [960, 1330, 960, 1330][i] + 180, ty = [300, 300, 640, 640][i], jx = big && f > last ? osc(f, 5, 7) : 0; return f < t ? null : <g key={i} transform={`translate(${760 + (tx - 760) * q + jx} ${470 + (ty - 470) * q - Math.sin(q * 3.14) * 170}) rotate(${(1 - q) * -220 + osc(f + i * 9, 80, 3)}) scale(${0.3 + 0.7 * e})`}><Paper d="M-120 0a120 120 0 1 0 240 0a120 120 0 1 0 -240 0z" fill="#fff" lift={14} dir={1} /><circle r={102} fill={col[i]} /><g transform="scale(1.35)">{k}</g><g transform="translate(0 150)"><Paper d={rr(-150, -36, 300, 74, 12)} fill="#FFF9EA" lift={8} dir={1} /><T y={2} size={50} font="head" fill="#33264F">{names[i]}</T></g></g>; })}
        {!got ? <g transform={`translate(${880 - R(f, c[0] - 4, 14) * 120} ${640})`}><Paper d="M-60 0Q-66 -36 -30 -36Q0 -20 30 -36Q66 -36 60 0Q66 36 30 36Q0 20 -30 36Q-66 36 -60 0Z" fill="#D9A05A" lift={6} dir={1} /><path d="M-40 -14l12 12M-20 6l10 10M20 -10l12 12M34 10l8 -10" stroke="#A8702E" strokeWidth={6} strokeLinecap="round" /></g> : null}<Star who="young" x={got ? 1810 : 1120} y={1050} s={got ? 1.0 : 1.3} feel="joy" look={-0.8} pose={{ l: [got ? 120 : 84, 14], r: [30, 20] }} /><Burst x={1510} y={640} q={R(f, last, 28)} c="#FFE27A" n={26} s={2.2} /></L>
      {f > last ? <Drift kind="petal" c={["#F2C14A", RED, "#8FD0E4", "#fff"]} n={32} /> : null}
    </Stage>
  );
};

/* ================= 13. she goes to work ================= */
export const AskHer: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const ate = f > c[2] - 10, grab = R(f, c[2] - 34, 22);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.0, 1.08, 1.2])} x={kf(f, [0, dur], [0, 20])} y={kf(f, [0, dur], [0, -10])}>
      <Stable night={0.8}><g transform="translate(980 120)"><path d="M0 -300V0" stroke="#8a5a2a" strokeWidth={6} /><Lantern s={1.0} lit={0} /></g><Glow x={960} y={640} r={560} o={0.55} flicker /><Elephant x={1420} y={990} s={1.08} flip trunk={ate ? 26 : 30 + grab * 44} curl={ate ? -26 : 2} mood={ate ? "happy" : "calm"} look={0.4} hold={ate && f < c[2] + 30 ? <Paper d="M-30 -10L34 -20L26 36L-20 30Z" fill="#FFF9EA" lift={3} dir={1} /> : null} /><Star who="young" x={420} y={1050} s={1.5} feel={ate ? "wow" : "grit"} look={0.8} talk={f < c[1] + 14} pose={{ l: [30, 14], r: [ate ? 60 : 92, ate ? 90 : 14] }} />{!ate ? <g transform={`translate(${700 + grab * 60} 560) rotate(${4 + osc(f, 70, 2)})`}><Paper d={rr(-140, -170, 280, 330, 10)} fill="#FFF9EA" lift={12} dir={1} /><T y={-100} size={54} font="hand">My pocket:</T><path d="M-90 -30V70M-120 40L-90 74L-60 40" stroke={GOOD} strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M90 74V-28M60 4L90 -30L120 4" stroke={RED} strokeWidth={15} fill="none" strokeLinecap="round" /><T x={-84} y={112} size={50} font="hand">in</T><T y={24} size={50} font="hand">or</T><T x={86} y={112} size={50} font="hand">out?</T></g> : null}<Burst x={860} y={620} q={R(f, c[2] - 10, 22)} c="#FFF9EA" n={14} s={1.1} /><Tag t={c[2] + 6} x={600} y={250} size={72} font="hand">Crunch.</Tag></Stable>
    </Stage>
  );
};
const Hull: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M20 -300V-700" stroke="#7B4A34" strokeWidth={24} strokeLinecap="round" /><path d="M20 -680Q220 -560 210 -340H36Z" fill="#F3E3C2" /><Paper d="M-420 -330Q-280 -300 20 -300Q300 -300 440 -350Q400 -110 250 0H-240Q-380 -110 -420 -330Z" fill="#A5432F" lift={14} dir={1} /><path d="M-408 -276Q0 -236 424 -290" stroke={SUN} strokeWidth={24} fill="none" />{range(6).map((i) => <circle key={i} cx={-240 + i * 100} cy={-170} r={20} fill="#33264F" stroke={SUN} strokeWidth={7} />)}</g>;
export const Stuck: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const h = f > c[4] - 6 ? osc(f, 22, 1) : 0;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])} x={kf(f, [0, dur], [40, -20])}>
      <Bay sky={MORNING} quay={1300} /><L><Paper d="M-400 830Q500 760 1100 830T2600 800V1400H-400Z" fill="#EBCB8C" lift={14} /><Hull x={1330} y={930} r={-5 + h * 0.4} s={0.95} /><Paper d="M880 950Q1000 850 1160 900Q1380 940 1500 890Q1680 860 1800 960Z" fill="#DDB872" lift={8} dir={1} />{(["smith", "baker", "tam", "thief", "inn"] as const).map((w, i) => <Folk key={w} who={w} x={150 + i * 158} y={1020 + (i % 2) * 26} s={0.94} feel="grit" look={0.7} pose={{ l: [78, 14], r: [78, 14], lean: -14 - h * 6 }} />)}<path d={`M940 640Q820 ${840 + h * 10} 640 ${872 + h * 8}L40 ${880 + h * 8}`} stroke="#7B4A34" strokeWidth={14} fill="none" /><Tag t={c[4]} x={420} y={280} size={70} font="head">12 of us</Tag><Tag t={c[4] + 34} x={1000} y={220} size={58} font="hand" r={4}>It did not move</Tag></L>
    </Stage>
  );
};
export const Push: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const p = R(f, c[6] - 8, 40), y = f < c[6] - 26;
  return (
    <Stage z={kf(f, [0, c[6] - 20, c[6] + 20, dur], [1.16, 1.12, 1.0, 1.02])} x={kf(f, [0, c[6] - 20, c[6] + 20], [-180, -140, 0])} y={kf(f, [0, c[6], c[6] + 20], [20, 20, 0])}>
      <Bay sky={MORNING} quay={1300} /><L><g transform={`translate(${1370 + p * 330} ${930 - p * 10 + (p >= 1 ? osc(f, 50, 9) : 0)}) rotate(${-5 + p * 5})`}><Hull x={0} y={0} s={0.95} /></g><Water y={880} n={3} /><Paper d="M-400 830Q400 760 880 850Q1000 900 1040 1400H-400Z" fill="#EBCB8C" lift={14} /><Elephant x={440 + p * 210} y={1010} s={1.06} walk={p > 0 && p < 1 ? 1.4 : 0} lean={p > 0 && p < 1 ? 6 : 0} trunk={y ? kf(f, [0, c[5], c[5] + 20], [20, 120, 30]) : p > 0.9 ? 160 : 100} curl={y ? 10 : -4} mood={y ? "sleepy" : "happy"} /><Burst x={1250} y={880} q={R(f, c[6] + 14, 30)} c="#BFE8F4" n={34} s={2.2} /><Tag t={c[5]} x={760} y={330} size={66} font="hand" out={c[6] - 22}>Yaaawn...</Tag><Tag t={c[6] + 16} x={620} y={230} size={76} font="head" fill={SUN}>Splash!</Tag></L>
    </Stage>
  );
};
export const HowMuch: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const e = S(f, c[7] + 34, 11);
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.16])}>
      <Bay sky={MORNING} quay={880} town={1} sun={[960, 210]} /><L><Elephant x={1500} y={1020} s={0.95} flip trunk={24} mood="smug" look={0.4} /><Folk who="smith" x={250} y={1050} s={1.3} feel="wow" look={0.8} talk pose={{ l: [30, 14], r: [84, 20] }} holdR={<Bag x={0} y={64} s={0.6} />} /><Star who="young" x={810} y={1060} s={1.55} feel={e > 0.3 ? "joy" : "wow"} look={e > 0.3 ? 0.7 : -0.8} pose={e > 0.3 ? { l: [40, 60], r: [50, 110] } : { l: [30, 14], r: [30, 14] }} /><Tag t={c[7]} x={360} y={330} size={66} font="head">How much?</Tag>{e > 0 ? <g transform={`translate(1010 350) scale(${e})`}><Glow x={0} y={0} r={260} o={0.9} /><path d="M0 -66a58 58 0 0 1 32 106v24h-64v-24a58 58 0 0 1 32 -106z" fill="#FFE27A" /><rect x={-26} y={70} width={52} height={20} rx={6} fill="#8C8794" /><Coin y={-12} s={0.9} /></g> : null}</L>
    </Stage>
  );
};
export const MoveBoats: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, 0, dur, (x) => x);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.06])}>
      <Bay sky={MORNING} quay={1300} sun={[300, 230]} /><L>{range(3).map((i) => <Boat key={i} x={1180 + i * 330} y={790 + osc(f + i * 14, 60, 8)} s={0.62} c={[TEAL, PLUM, GOOD][i]} sail="#FFF6E0" />)}<Water y={820} n={2} /><Paper d="M-400 860Q500 800 1300 890T2600 960V1400H-400Z" fill="#EBCB8C" lift={14} /><g transform={`translate(${q * 260} 0)`}><path d="M560 800Q700 850 800 860" stroke="#7B4A34" strokeWidth={13} fill="none" /><Boat x={270} y={910} s={0.9} c={RED} /><Elephant x={820} y={1010} s={0.92} walk={1} trunk={150} curl={3} mood="happy" /></g><Tag t={c[8] - 20} x={560} y={240} size={70} font="head">Morning: boats</Tag><Pop t={c[8] + 10} x={1240} y={260}><Coin s={1.8} spin={f / 20} /></Pop></L>
    </Stage>
  );
};
export const Rides: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.06])} x={kf(f, [0, dur], [-60, 40])}>
      <Bay sky={DAY} quay={880} town={1} sun={[1600, 210]} /><L><Elephant x={900} y={1010} s={1.12} walk={0.9} trunk={155} curl={6} mood="happy" back={<g>{([-92, 6]).map((x, i) => <g key={x} transform={`translate(${x} ${osc(f + i * 6, 18, 6)})`}><Person x={0} y={34} s={0.8} o={KIDS[i]} mood="happy" look={0.4} pose={{ sit: true, l: [130, 20], r: [130 + osc(f + i * 5, 16, 14), 20] }} /></g>)}</g>} /><Star who="young" x={1690} y={1050} s={1.3} feel="joy" look={-0.6} pose={{ l: [84, 30], r: [30, 20] }} holdL={<Bag x={0} y={60} s={0.5} />} /><Tag t={c[9] - 14} x={420} y={250} size={70} font="head">Afternoon: rides</Tag></L><Drift kind="petal" c={["#F7C8D6", "#F2C14A", "#fff"]} n={26} />
    </Stage>
  );
};
export const Gardeners: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])}>
      <L d={0}><Sky c={DAY} /></L><L d={0.08}><Sun x={1500} y={220} r={84} rays /></L><L d={0.4}><Hill y={740} amp={40} c="#9FD0A0" seed="gd" trees="round" ts={0.4} /></L><L><Hill y={890} amp={8} c="#8CC67C" seed="gd2" grass />{range(7).map((i) => { const h = 150 + rnd("fl" + i, 0, 130) + R(f, 0, dur) * 60; return <g key={i} transform={`translate(${1010 + i * 130} 960)`}><path d={`M0 0V${-h}`} stroke="#2E7A4E" strokeWidth={13} strokeLinecap="round" /><path d={`M0 ${-h * 0.4}q50 -40 70 0q-40 24 -70 0`} fill="#3E9A5E" /><g transform={`translate(0 ${-h}) rotate(${osc(f + i * 9, 70, 8)})`}>{range(7).map((k) => <ellipse key={k} cy={-44} rx={21} ry={38} transform={`rotate(${k * 51.4})`} fill={[SUN, RED, "#F29CA3", "#fff"][i % 4]} />)}<circle r={26} fill="#8A5A1E" /></g></g>; })}<Elephant x={250} y={990} s={0.8} flip trunk={20} mood="smug" />{range(3).map((i) => <g key={i}><Bucket x={620 + i * 150} y={1030} s={0.92} c={[TEAL, RED, "#D9843B"][i]} /><Paper d={`M${568 + i * 150} 896Q${586 + i * 150} 850 ${620 + i * 150} 846Q${656 + i * 150} 850 ${672 + i * 150} 896Z`} fill="#7A5236" lift={4} dir={1} /><path d={`M${600 + i * 150} ${826 - osc(f + i * 8, 40, 6)}q14 -18 0 -36q-14 -18 0 -36`} stroke="#8FA85E" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} /></g>)}<Folk who="sweep" x={1160} y={1050} s={1.25} feel="joy" look={-0.7} pose={{ l: [84, 20], r: [30, 60] }} holdL={<Bag x={0} y={60} s={0.5} />} /><Tag t={c[10] - 10} x={800} y={270} size={70} font="head">By the bucket!</Tag></L>
    </Stage>
  );
};
export const InOut: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const w = S(f, c[13] - 12, 12);
  return (
    <Stage z={kf(f, [0, c[13] - 20, dur], [1.0, 1.04, 1.12])}>
      <Bay sky={DAY} quay={900} sun={[960, 190]} /><L><Glow x={960} y={600} r={760} o={0.4 + 0.4 * w} /><Elephant x={900} y={1000} s={0.96} trunk={w > 0.3 ? 158 : 26} curl={5} mood="happy" />{range(9).map((i) => { const k = ((f + i * 7) % 62) / 62; return f > c[11] - 10 ? <Coin key={i} x={kf(k, [0, 1], [900, 1600])} y={620 - Math.sin(k * 3.14) * 300 + k * 200} s={1.05} spin={k * 6} /> : null; })}{f > c[12] - 6 && w < 0.3 ? range(4).map((i) => { const k = ((f + i * 14) % 56) / 56; return <Coin key={i} x={700 - k * 520} y={760 + k * 130 - Math.sin(k * 3.14) * 120} s={0.9} spin={-k * 6} c="#D98A5E" />; }) : null}<Star who="young" x={1640} y={1050} s={1.35} feel="joy" look={-0.7} pose={{ l: [w > 0.3 ? 130 : 60, 30], r: [w > 0.3 ? 130 : 30, 30] }} /><Tag t={c[11]} x={1370} y={230} size={84} font="head" fill={GOOD} ink="#fff">60 in</Tag><Tag t={c[12]} x={420} y={330} size={76} font="head" fill={RED} ink="#fff" r={4}>40 out</Tag><Tag t={c[13] - 8} x={880} y={400} size={62} font="head" fill={SUN}>The same elephant</Tag></L>
    </Stage>
  );
};
export const HayField: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = f > c[15] - 24;
  return g ? (
    <Stage z={kf(f, [c[15] - 24, dur], [1.0, 1.1])} x={kf(f, [c[15] - 24, dur], [-40, 30])}>
      <L d={0}><Sky c={["#3A8FD8", "#BFE4E8", "#FFE9A8"]} /></L><L d={0.08}><Sun x={420} y={230} r={90} rays /></L><L d={0.4}><Hill y={720} amp={46} c="#E0C070" seed="hf" /></L><L><Hill y={840} amp={14} c="#E8C46A" seed="hf2" />{range(40).map((i) => <path key={i} d={`M${-60 + i * 52} ${930 + (i % 3) * 30}q${osc(f + i * 5, 70, 14)} -60 ${8 + osc(f + i * 5, 70, 24)} -120`} stroke={i % 2 ? "#C99A3E" : "#D9AF4E"} strokeWidth={10} fill="none" strokeLinecap="round" />)}<Elephant x={1270} y={1000} s={0.95} flip trunk={34} curl={-16} mood="happy" hold={<Straw y={16} n={12} />} /><Star who="young" x={560} y={1040} s={1.4} feel="happy" look={0.7} pose={{ l: [40, 60], r: [100, 20] }} /><g transform="translate(270 1010)"><path d="M0 0V-260" stroke="#7B4A34" strokeWidth={22} /></g><Tag t={c[15]} x={290} y={700} size={64} font="head">My field</Tag><Hay x={1720} y={1020} s={1.1} /></L><Drift kind="leaf" c={["#E8C46A", "#fff"]} n={20} />
    </Stage>
  ) : (
    <Stage z={1.06}>
      <Room wall="#7A5560" floor="#6B4632" y={880} /><L><Glow x={960} y={600} r={760} o={0.7} flicker /><g transform={`translate(960 ${960 - (1 - S(f, c[14] - 12, 10)) * 500})`}><Paper d="M-480 0V-330H-420V0ZM420 0V-240H480V0Z" fill="#7B4A34" lift={8} dir={1} /><Paper d="M-420 -190H430V-60H-420Z" fill="#8A5433" lift={6} dir={1} /><Paper d="M-420 -240Q0 -280 430 -230V-150H-420Z" fill="#3E86C8" lift={8} dir={1} /><Paper d={rr(-410, -290, 200, 90, 30)} fill="#FFF6E6" lift={5} dir={1} /></g><Star who="young" x={1010} y={770} s={1.15} feel="joy" pose={{ l: [130, 20], r: [130, 20] }} shadow={false} /><Tag t={c[14]} x={470} y={250} size={70} font="hand">Hello, bed!</Tag></L>
    </Stage>
  );
};
export const StableLit: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const on = S(f, c[16] - 4, 12);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.14])}>
      <Stable night={1 - on * 0.55}><g transform="translate(960 250)"><path d="M0 -500V0" stroke="#8a5a2a" strokeWidth={7} /><Lantern s={1.8} lit={on} /></g><Glow x={960} y={380} r={900 * on} o={0.95} flicker /><Elephant x={1380} y={1000} s={1.05} flip trunk={on > 0.4 ? 150 : 22} curl={4} mood="happy" look={0.4} /><Star who="young" x={560} y={1050} s={1.5} feel={on > 0.4 ? "joy" : "calm"} look={0.5} pose={on > 0.4 ? { l: [60, 60], r: [120, 20] } : { l: [30, 14], r: [40, 30] }} /><Glints t={c[16]} at={[[800, 300], [1120, 330], [960, 560]]} s={1.4} /></Stable><L d={0}><Embers n={Math.round(6 + on * 34)} /></L>
    </Stage>
  );
};

/* ================= 15. an old lady ================= */
export const OldLady: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const m = f > c[1] - 4, pay = f > c[2] - 26;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.12])}>
      <Bay sky={DUSK} quay={900} lit={0.7} sun={[960, 300]} /><L><StrawHouse x={1530} y={980} s={1.25} bite={m ? 0.55 : 0} fixed /><Elephant x={760} y={1000} s={1.05} old trunk={kf(f, [0, c[1] - 30, c[1] - 6, c[1] + 16, c[2] - 26, c[2] - 6], [22, 30, 112, 50, 50, 84])} curl={kf(f, [c[1] - 30, c[1] - 6, c[1] + 16], [6, 1, -8])} mood="happy" look={0.4} hold={pay ? <Bag x={0} y={96} s={0.6} /> : m ? <Straw y={20} s={1} n={14} /> : null} /><Star who="ezra" x={260} y={1050} s={1.35} feel={pay ? "smug" : m ? "wow" : "happy"} look={0.8} pose={{ l: [30, 50], r: [pay ? 84 : 50, 20] }} /><Burst x={1330} y={520} q={R(f, c[1] - 4, 24)} c={STRAW} n={22} s={1.3} /><Tag t={c[2] - 6} x={760} y={230} size={66} font="head" fill={SUN}>She pays for it</Tag></L>
    </Stage>
  );
};
/** A pocket with coins running in or out. `flow` 1 is in, -1 is out. */
export const Pocket: React.FC<{ x: number; y: number; s?: number; flow: number; label?: string }> = ({ x, y, s = 1, flow, label }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{range(9).map((i) => { const k0 = ((f + i * 7) % 63) / 63, k = flow > 0 ? k0 : 1 - k0; return <Coin key={i} x={(-460 + k * 460) * (i % 2 ? 1 : -1)} y={-420 + k * 300 - Math.sin(k * 3.14) * 80} s={1.05} spin={k * 6} />; })}<Paper d="M-210 -140H210V110Q200 190 0 210Q-200 190 -210 110Z" fill="#27385F" lift={14} dir={1} /><path d="M-186 -96H186M-186 -110V100Q-170 166 0 186Q170 166 186 100V-110" stroke="#E9B44C" strokeWidth={8} strokeDasharray="20 14" fill="none" />{label ? <T y={40} size={72} font="head" fill="#FFF3DC">{label}</T> : null}</g>;
};
export const WhichWay: React.FC<SceneP & { a?: number; b?: number; A?: string; B?: string; old?: boolean }> = ({ dur, a = 0, b = 60, A = "What is it called?", B = "Which way does it run?", old }) => {
  const f = useCurrentFrame();
  const q = f > b - 6;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])}>
      <L d={0}><rect x={-300} y={-300} width={2600} height={1700} fill="#3A2F6A" /></L><L><Glow x={1180} y={620} r={900} c={q ? "#FFC46B" : "#7C6BD0"} o={0.65} /><Pocket x={1200} y={740} s={1.25} flow={q ? 1 : -1} /><Star who={old ? "ezra" : "young"} x={400} y={1060} s={1.5} feel={q ? "happy" : "calm"} look={0.8} talk={!!old} pose={{ l: [30, 40], r: [q ? 100 : 60, 20] }} /><Tag t={a} x={800} y={170} size={60} font="hand" out={b - 6}>{A}</Tag><Tag t={b} x={1000} y={180} size={70} font="head" fill={SUN}>{B}</Tag></L><L d={0}><Embers n={18} /></L>
    </Stage>
  );
};
export const LoveIt: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const w = f > c[6] - 40;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])}>
      <Bay sky={DUSK} quay={900} sun={[420, 270]} /><L><g transform={`translate(1130 ${820 + osc(f, 70, 10)})`}><Boat x={0} y={0} s={1.5} c={TEAL} sail="#FFF6E0" /></g><Water y={870} n={2} /><Paper d="M-400 940Q500 880 2600 960V1400H-400Z" fill="#C99A6E" lift={12} /><Star who="ezra" x={520} y={1060} s={1.45} feel="happy" look={0.8} talk pose={{ l: [40, 100], r: [70, 40] }} />{range(4).map((i) => { const k = ((f + i * 20) % 80) / 80; return <Heart key={i} x={700 + i * 70 + osc(f + i * 20, 50, 16)} y={640 - k * 260} s={0.9 * (1 - k * 0.5)} />; })}{!w ? <Tag t={c[5]} x={1130} y={250} size={66} font="hand">I just love it</Tag> : <><Tag t={0} x={1130} y={250} size={66} font="hand">I just love it</Tag><Tag t={c[6]} x={1430} y={430} size={60} font="head" fill={RED} ink="#fff" r={5}>Not wealth</Tag></>}</L>
    </Stage>
  );
};

