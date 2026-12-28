import { useCurrentFrame } from "remotion";
import type { SceneP } from "../Film";
import { Lantern, Star } from "../cast";
import { Burst, Glints } from "../cuts";
import { Boat, Crate, Gull, Lamp, Quay, Water } from "../harbor";
import { Check, L, Paper, Pop, R, S, Stage, T, Tag, kf, osc, range, rnd, rr } from "../lib";
import { Embers, Glow, Grade } from "../light";
import { Bag, Coin, Drift, Heart, Room, Sky, Stack, Stars, Table } from "../props";
import { Folk } from "../villagers";
import { GOOD, SUN } from "./intelligent-bay";
import { BRASS, Bay, C3, DUSK, Fish, MORNING, NIGHT, RED } from "./psychology-bay";

/** The story half of Common Sense Investing: Mr. Finch, his yacht, and the boats of Lantern Bay. */
export const DAY: C3 = ["#3A8FD8", "#9ADCF0", "#FFF0B8"];
export const GREY: C3 = ["#5A6788", "#94A2B8", "#D8CFC4"];
export const TEAL = "#16808A", BLUE = "#3E86C8";
/** The fleet: hull colour and size. The last one is the little blue boat that leaks. */
export const FLEET: [string, number][] = [["#A5432F", 1.1], ["#E0A83E", 0.86], ["#7A3F8F", 0.94], ["#2E9A66", 1.06], ["#C8553D", 0.8], ["#54425E", 1], ["#16808A", 0.88], ["#3E86C8", 0.62]];

/** A little flag in Ezra's scarf red: this piece is his. */
export const Flag: React.FC<{ t: number; x?: number; y?: number; s?: number }> = ({ t, x = 0, y = 0, s = 1 }) => {
  const f = useCurrentFrame();
  const w = osc(f, 22, 9);
  return f < t ? null : <Pop t={t} x={x} y={y} s={s}><path d="M0 0V-96" stroke="#6b432a" strokeWidth={9} strokeLinecap="round" /><path d={`M4 -94Q34 ${-104 + w} 74 ${-86 + w}L58 ${-68 + w}L76 ${-48 + w}Q34 ${-62 + w} 4 -46Z`} fill={RED} /></Pop>;
};
/** One boat of the fleet, sitting in the water at y. */
export const Sailer: React.FC<{ i: number; x: number; y: number; s?: number; flag?: number; low?: number; children?: React.ReactNode }> = ({ i, x, y, s = 1, flag, low = 0, children }) => {
  const f = useCurrentFrame();
  const [c, k] = FLEET[i % FLEET.length];
  return <Boat x={x} y={y + low + osc(f, 62 + i * 5, 6, i / 3)} s={s * k} r={osc(f, 74 + i * 3, 2.6, i / 4)} c={c} sail={["#FFF6E0", "#FBE3C0", "#F3E9F6"][i % 3]}>{children}{flag !== undefined ? <Flag t={flag} x={-178} y={-52} s={1.15} /> : null}</Boat>;
};
/** Mr. Finch's yacht: white, long, and paid for. */
export const Yacht: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y + osc(f, 100, 5)}) rotate(${osc(f, 130, 0.9)}) scale(${s})`}>
      <path d="M-120 -330V-520M-120 -500Q-60 -520 -10 -494L-24 -474L-8 -452Q-60 -474 -120 -456Z" fill="#2E8A5C" stroke="#5A4A3A" strokeWidth={9} strokeLinejoin="round" />
      <Paper d="M-330 -210L-280 -330H120L230 -210Z" fill="#FFFDF6" lift={10} dir={1} /><path d="M-262 -308H100L146 -258H-284Z" fill="#8FD0E4" /><path d="M-160 -308V-258M-40 -308V-258M70 -308V-258" stroke="#FFFDF6" strokeWidth={14} />
      <Paper d="M-440 -110L-410 -214H300L380 -110Z" fill="#F4EDE0" lift={10} dir={1} />{range(6).map((i) => <Paper key={i} d={rr(-364 + i * 104, -188, 68, 48, 20)} fill="#8FD0E4" lift={3} dir={1} />)}
      {children}
      <path d="M-500 -168H-440M430 -190H560M-500 -168V-110M-460 -168V-110M460 -190V-116M520 -190V-122" stroke={BRASS} strokeWidth={9} strokeLinecap="round" />
      <Paper d="M-540 -114Q0 -80 640 -136Q540 30 420 52H-440Q-520 20 -540 -114Z" fill="#FFFDF6" lift={16} dir={1} /><path d="M-532 -84Q0 -48 616 -102" stroke={BRASS} strokeWidth={13} fill="none" /><path d="M-506 -14Q0 18 512 -14Q470 40 420 52H-440Q-486 34 -506 -14Z" fill="#2E8A5C" /><T x={-20} y={-26} size={62} font="head" fill="#27385F">The Trifle</T>
    </g>
  );
};
export const Finch: React.FC<{ x: number; y: number; s?: number; flip?: boolean; feel?: "smug" | "joy" | "wow" | "sad" | "happy"; look?: number; talk?: boolean; l?: [number, number]; r?: [number, number]; walk?: number; holdR?: React.ReactNode; shadow?: boolean }> = ({ x, y, s = 1, flip, feel = "smug", look = 0.6, talk, l = [30, 110], r = [84, 40], walk, holdR, shadow }) => <Folk who="finch" x={x} y={y} s={s} flip={flip} feel={feel} look={look} talk={talk} pose={{ l, r, walk }} holdR={holdR} shadow={shadow} />;
/** The winner's rosette. */
export const Rosette: React.FC<{ t: number; x: number; y: number; s?: number }> = ({ t, x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return <Pop t={t} x={x} y={y} s={s} spin={-90}><path d="M-34 30L-56 128L-24 108L-4 132L6 40M34 30L56 128L24 108L4 132L-6 40" fill="#B8322A" /><g transform={`rotate(${osc(f, 90, 5)})`}>{range(12).map((i) => <circle key={i} cx={Math.cos((i / 12) * 6.283) * 58} cy={Math.sin((i / 12) * 6.283) * 58} r={20} fill={RED} />)}<Paper d="M-56 0a56 56 0 1 1 112 0a56 56 0 1 1 -112 0z" fill={SUN} lift={5} dir={1} /><T y={4} size={76} font="head" fill="#5A2E1E">1</T></g></Pop>;
};
const Sock: React.FC<{ s?: number }> = ({ s = 1 }) => {
  const f = useCurrentFrame();
  const q = (f / 30) % 1;
  return <g transform={`scale(${s})`}><Paper d="M-34 -120H34V-10Q38 6 76 18Q104 34 88 62Q30 76 -20 58Q-40 46 -34 10Z" fill="#5F7FB8" lift={6} dir={1} /><path d="M-34 -120H34V-88H-34Z" fill="#FFF3DC" /><circle cx={34} cy={36} r={21} fill="#2B2440" /><path d="M16 28L52 46M18 48L50 26" stroke={RED} strokeWidth={6} strokeLinecap="round" /><path d={`M34 36Q${90 + q * 30} ${-10 - q * 60} ${70 + Math.sin(q * 6.28) * 40} ${-60 - Math.sin(q * 3.14) * 60}`} stroke={RED} strokeWidth={5} fill="none" /></g>;
};

/* ================= 1. somebody got rich ================= */
export const YachtReveal: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const e = R(f, c[1] - 44, 70);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.16, 1.0, 1.12])} x={kf(f, [0, c[1], dur], [-160, 40, 90])} y={kf(f, [0, c[1], dur], [60, 0, 20])}>
      <Bay sky={DAY} town={0.8} lit={0.1} sun={[420, 220]} quay={1000} />
      <L d={0.7}><Sailer i={4} x={300} y={800} s={0.5} /><Sailer i={6} x={620} y={780} s={0.42} /></L>
      <L><Yacht x={2700 - e * 1560} y={880} s={1.18}><Finch x={-300} y={-206} s={0.98} feel="joy" talk={f > c[1]} l={[30, 110]} r={[120 + osc(f, 20, 14), 14]} shadow={false} />{range(3).map((i) => <g key={i} transform={`translate(${60 + i * 90} -216)`}><Stack x={0} y={0} n={4 + i * 3} s={0.8} /></g>)}</Yacht>
        <Water y={910} a={7} n={1} k0={5} c={["#2B6F94", "#2B6F94"]} /><path d={`M${2060 - e * 1560} 930q-60 -30 -110 0`} stroke="#fff" strokeWidth={9} fill="none" opacity={0.6} />
        {f > c[2] - 6 ? <><Glints t={c[2] - 4} at={[[780, 520], [1420, 590], [1720, 730]]} s={1.3} /><Tag t={c[2] + 2} x={1000} y={170} size={76} font="head" fill={SUN}>His yacht</Tag></> : null}</L>
      <L d={0.6}><Gull x={200 + f * 2} y={300} /><Gull x={760 + f} y={210} s={0.7} seed={4} /></L>
    </Stage>
  );
};
export const Socks: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.1, 1.24])} y={kf(f, [0, dur], [10, 50])}>
      <Bay sky={DAY} town={0.8} lit={0.1} sun={[1500, 220]} quay={860} />
      <L d={0.75}><Yacht x={1500 - f * 1.4} y={850} s={0.42}><Finch x={-300} y={-206} s={0.98} feel="joy" r={[120, 14]} shadow={false} /></Yacht></L>
      <L><Quay y={880} c="#A9836E" /><Crate x={800} y={1020} s={1.7} /><Star who="young" x={800} y={930} s={1.4} feel={f > c[3] ? "grit" : "sad"} look={f > c[3] + 24 ? 0 : 0.8} pose={{ l: [44, 96], r: [56 + osc(f, 30, 5), 50] }} holdR={<g transform="translate(40 -30) rotate(8)"><Sock s={0.95} /></g>} />
        <Pop t={c[3] - 26} x={1280} y={1010}><Paper d="M-90 0Q-120 -70 -100 -90H100Q120 -70 90 0Z" fill="#B98046" lift={8} dir={1} />{range(5).map((i) => <g key={i} transform={`translate(${-64 + i * 32} -92) rotate(${-24 + i * 12}) scale(.5)`}><Paper d="M-34 -90H34V10H-34Z" fill={["#C8553D", "#F2C14A", "#5F7FB8", "#2E9A66", "#E8879A"][i]} lift={4} dir={1} /></g>)}</Pop>
        <g transform="translate(420 1010)"><Lantern s={1.3} lit={0} /></g><Tag t={c[3] + 2} x={800} y={270} size={70} font="head">Me</Tag></L>
      <L d={0}><Drift n={12} c={["#FFF6D8"]} /></L>
    </Stage>
  );
};
export const FinchIntro: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const sw = S(f, c[5] - 6, 10);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])} x={kf(f, [0, dur], [-30, 40])}>
      <L d={0}><Sky c={["#1F5F6E", "#4FA08C", "#F6E2A8"]} /></L>
      <L d={0.4}>{range(14).map((i) => <path key={i} d="M960 620L880 -900H1040Z" fill="#fff" opacity={0.1} transform={`rotate(${i * 25.7 + f * 0.15} 960 620)`} />)}</L>
      <L d={0.95}><Paper d="M-300 930H2300V1500H-300Z" fill="#7B4A34" lift={14} />{range(7).map((i) => <path key={i} d={`M${-200 + i * 380} 930V1200`} stroke="#5E3626" strokeWidth={7} />)}</L>
      <L><Glow x={960} y={600} r={760} c="#FFE7A8" o={0.6} />
        {FLEET.map(([col], i) => { const a = (i / 8) * 6.283 + f / 130, e = S(f, c[5] + 10 + i * 4, 12); return <g key={i} transform={`translate(${960 + Math.cos(a) * 640} ${520 + Math.sin(a) * 300}) scale(${e})`}><Paper d={rr(-96, -86, 192, 172, 16)} fill="#FFF6E0" lift={9} dir={1} /><Boat x={0} y={42} s={0.3} c={col} sail={["#F2C14A", "#8FD0E4", "#F2A6A0"][i % 3]} /></g>; })}
        <g transform={`translate(960 1000) rotate(${(1 - sw) * -10 + osc(f, 60, 1)})`}><Finch x={0} y={0} s={2} feel="smug" look={osc(f, 80, 0.8)} l={[30, 116]} r={[70 + sw * 44, 60 - sw * 30]} holdR={<g transform="rotate(20)"><path d="M0 20V-150" stroke="#6b432a" strokeWidth={11} /><circle cy={-156} r={16} fill={BRASS} /></g>} /></g>
        <Tag t={c[4] - 2} x={960} y={200} size={86} font="head" fill={GOOD} ink="#fff">Silas Finch</Tag></L>
    </Stage>
  );
};
export const TakeTwo: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const give = R(f, c[6] - 4, 34), two = f > c[8] - 14, tk = S(f, c[8] - 4, 12);
  return !two ? (
    <Stage z={kf(f, [0, dur], [1.04, 1.14])}>
      <Bay sky={MORNING} town={0.8} lit={0.1} sun={[960, 230]} quay={860} />
      <L><Star who="young" x={500} y={1000} s={1.5} feel={f > c[7] ? "joy" : "calm"} look={0.8} pose={{ l: [26, 20], r: [84 - give * 30, 10] }} /><Finch x={1400} y={1000} s={1.5} flip feel="joy" look={0.8} talk r={[86, 14]} l={[120 + osc(f, 18, 12), 16]} />
        <g transform={`translate(${700 + give * 520} ${780 - Math.sin(give * 3.14) * 200})`}><Bag s={1.15} /></g>
        {f > c[7] - 8 ? <Pop t={c[7] - 8} x={960} y={330}><Paper d="M-250 -150H250Q290 -150 290 -110V90Q290 130 250 130H150L210 230L60 130H-250Q-290 130 -290 90V-110Q-290 -150 -250 -150Z" fill="#FFF9EA" lift={14} dir={1} /><Boat x={-30} y={76} s={0.56} c={RED} sail="#F2C14A" /><Rosette t={c[7] + 4} x={170} y={-60} s={0.8} /></Pop> : null}</L>
    </Stage>
  ) : (
    <Stage z={kf(f, [c[8] - 14, dur], [1.08, 1.0])}>
      <L d={0}><rect x={-300} y={-300} width={2600} height={1800} fill="#5E3A2A" /></L><L d={0.3}>{range(12).map((i) => <path key={i} d={`M-300 ${i * 110}H2300`} stroke="#4A2C20" strokeWidth={7} />)}</L>
      <L><Glow x={820} y={420} r={1000} o={0.6} />{range(100).map((i) => { const x = 330 + (i % 14) * 92, y = 230 + Math.floor(i / 14) * 84; const mine = i === 40 || i === 54; return mine ? null : <Coin key={i} x={x} y={y} s={0.72} />; })}
        {[40, 54].map((i, k) => { const x = 330 + (i % 14) * 92, y = 230 + Math.floor(i / 14) * 84; return <g key={i}><circle cx={x} cy={y} r={36} fill="#3A2018" opacity={tk} /><Coin x={x + (1650 - x + k * 60) * tk} y={y + (420 - y + k * 70) * tk} s={0.72 + tk * 0.5} spin={tk * 6} /></g>; })}
        <Finch x={1720} y={1160} s={1.9} flip feel="smug" look={0.7} talk={f < c[9] + 24} r={[110, 10]} />
        <Tag t={c[8]} x={760} y={900} size={78} font="head" fill={SUN}>Only 2 in 100</Tag><Tag t={c[9]} x={1330} y={860} size={60} font="hand" r={5}>A trifle!</Tag></L>
    </Stage>
  );
};

/* ================= 2. the race ================= */
export const SpringPick: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.06, 1.0, 1.12])} x={kf(f, [0, dur], [-60, 60])}>
      <Bay sky={MORNING} town={0.7} lit={0} sun={[1240, 200]} quay={950} />
      <L d={0.8}><Sailer i={1} x={620} y={800} s={0.8} /><Sailer i={2} x={1660} y={790} s={0.74} /></L>
      <L><Sailer i={0} x={1160} y={880} s={1.05}>{f > c[1] - 10 ? range(9).map((i) => <Fish key={i} x={-120 + (i % 5) * 56} y={-86 - Math.floor(i / 5) * 34 - (1 - S(f, c[1] - 8 + i * 2, 12)) * 400} s={0.85} r={osc(i, 3, 30)} />) : null}</Sailer><Water y={920} a={5} n={1} k0={6} c={["#2B6F94", "#2B6F94"]} /><Quay y={970} c="#A9836E" />
        <Finch x={420} y={1030} s={1.45} feel="joy" look={0.9} talk={f > c[2] - 40} r={[92, 6]} l={[40, 120]} />
        {f > c[1] ? <Rosette t={c[1] + 8} x={1360} y={400} s={1.1} /> : null}<Tag t={c[1] + 4} x={1120} y={180} size={62} font="head">Last year's champion</Tag><Tag t={c[2]} x={440} y={270} size={62} font="hand" fill="#FFF3DC" r={-5}>This one! Certainly!</Tag></L>
      <Drift kind="petal" c={["#FFB7C5", "#fff"]} n={26} />
    </Stage>
  );
};
export const AutumnEmpty: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const e = R(f, 0, 50), swap = R(f, c[5] - 34, 40);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])}>
      <Bay sky={GREY} town={0.7} lit={0.3} sun={[1500, 2400]} quay={950} />
      <L><g transform={`translate(${swap * -1500} 0)`}><Sailer i={0} x={1900 - e * 860} y={880} s={1.05}><Fish x={0} y={-84} s={0.75} r={10 + osc(f, 14, 12)} /></Sailer><Tag t={c[4] - 2} x={1000} y={330} size={64} font="head" fill={RED} ink="#fff">Half empty</Tag></g>
        {swap > 0 ? <><g transform={`translate(${(1 - swap) * 1300} 0)`}><Sailer i={3} x={1160} y={880} s={1.05} /></g><Rosette t={c[5] + 6} x={1390} y={400} s={1.1} /><Tag t={c[5]} x={1080} y={190} size={62} font="head">The new champion</Tag></> : null}
        <Water y={920} a={5} n={1} k0={6} c={["#4B6E8C", "#4B6E8C"]} /><Quay y={970} c="#94807A" />
        <Star who="young" x={260} y={1030} s={1.3} feel={swap > 0.5 ? "worry" : "sad"} look={0.8} pose={{ l: [22, 14], r: [40, 30] }} /><Finch x={600} y={1030} s={1.3} feel="smug" look={swap > 0.5 ? 0.9 : -0.8} talk r={[90, 10]} holdR={f > c[6] - 6 ? <g transform="translate(24 -10)"><Coin s={0.7} /><Coin x={30} y={-24} s={0.7} /></g> : null} />
        <Tag t={c[6]} x={620} y={360} size={54} font="hand" r={-4}>and my trifle</Tag></L>
      <Drift kind="leaf" c={["#C8763A", "#A5432F", "#D9A441"]} n={26} />
    </Stage>
  );
};
export const TwoPiles: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = R(f, c[8] - 16, 30);
  return (
    <Stage z={kf(f, [0, c[8], dur], [1.04, 1.08, 1.16])}>
      <Bay sky={DUSK} town={0.8} lit={0.6} sun={[960, 420]} quay={860} />
      <L><Star who="young" x={420} y={990} s={1.4} feel={g > 0.5 ? "wow" : "calm"} look={0.8} pose={{ l: [24, 18], r: [36, 40] }} /><Folk who="baker" x={1500} y={990} s={1.4} feel="happy" look={-0.7} pose={{ l: [56, 60], r: [24, 20], walk: f < c[7] ? 1.4 : undefined }} />
        <Stack x={760} y={985} n={5} s={1.2} />{range(5).map((k) => <Stack key={k} x={1010 + k * 74} y={985 + (k % 2) * 16} n={Math.round(5 / 5 + g * (9 + [2, 9, 14, 7, 3][k]))} s={1.2} />)}
        <Tag t={c[7] - 2} x={760} y={690} size={48} font="head">8 years</Tag><Tag t={c[8]} x={1160} y={330} size={66} font="head" fill={SUN}>Far more</Tag></L>
    </Stage>
  );
};
export const EveryBoat: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, c[10], dur], [1.12, 1.0, 1.06])} x={kf(f, [0, dur], [50, -30])}>
      <Bay sky={DUSK} town={0.7} lit={0.7} sun={[960, 380]} quay={1010} />
      <L>{[[250, 760], [600, 740], [980, 750], [1380, 740], [1720, 770], [420, 910], [1560, 920], [1160, 910]].map(([x, y], i) => <g key={i}><Sailer i={i} x={x} y={y} s={0.68} />{f > c[10] - 8 + i * 5 ? <Pop t={c[10] - 8 + i * 5} x={x - 96} y={y - 60}><Coin s={0.72} /></Pop> : null}</g>)}
        <Water y={960} a={5} n={1} k0={6} c={["#4A5C94", "#4A5C94"]} /><Quay y={1010} c="#8A6A72" /><Folk who="baker" x={820} y={1050} s={1.35} feel="joy" look={0.6} talk={f < dur - 20} pose={{ l: [40, 110], r: [110 + osc(f, 26, 10), 14] }} />
        <Tag t={c[10]} x={960} y={190} size={76} font="head" fill={SUN}>A piece of every boat</Tag></L>
    </Stage>
  );
};
export const Wonder: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.2])} x={kf(f, [0, dur], [40, -60])}>
      <Bay sky={NIGHT} night town={0.7} lit={0.5} sun={[1380, 240]} quay={900} />
      <L d={0.7}>{range(6).map((i) => <Sailer key={i} i={i} x={720 + i * 210} y={800 + (i % 2) * 26} s={0.42}><circle cx={0} cy={-110} r={16} fill="#FFD98A" /></Sailer>)}</L>
      <L><Quay y={930} c="#4F4A74" /><Lamp x={1700} y={1010} lit={0.4} /><Star who="young" x={560} y={1010} s={1.55} feel="calm" look={0.8} pose={{ l: [20, 12], r: [70, 100] }} /><g transform="translate(860 1000)"><Lantern s={1.4} lit={0} /></g>
        {f > c[11] - 10 ? [[760, 420, 120], [900, 330, 170], [1090, 240, 120]].map(([x, y, z], i) => <Pop key={i} t={c[11] - 10 + i * 6} x={x} y={y + osc(f, 60, 10, i / 3)} r={-10 + i * 12}><T size={z} font="head" fill={BRASS}>?</T></Pop>) : null}</L><L d={0}><Grade c="#1B1238" o={0.2} /></L>
    </Stage>
  );
};

/* ================= 3. the bill he would hate ================= */
const ICON: React.ReactNode[] = [
  <path key="l" d="M-40 -6H-16L4 -48Q26 -46 20 -10H44Q58 -4 50 38Q46 46 36 46H-16V-2H-20V46H-40Z" fill="#fff" />,
  <path key="c" d="M-46 -38H46V24H-6L-30 46V24H-46Z" fill="#fff" />,
  <path key="s" d="M4 -44L54 -4L4 36V12Q-34 10 -50 42Q-50 -16 4 -20Z" fill="#fff" />,
  <g key="b" fill="#fff"><path d="M-40 28Q-28 14 -28 -10Q-28 -44 0 -44Q28 -44 28 -10Q28 14 40 28Z" /><path d="M-12 34Q0 50 12 34Z" /></g>,
];
export const FreeBill: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const h = kf(f, [0, c[0] + 10, c[1], c[2], c[3], c[4], c[4] + 20], [10, 210, 370, 520, 670, 820, 900]);
  const fin = f > c[4] + 6;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.06])}>
      <Room wall="#3F7D74" floor="#7A4F42" y={900} />
      <L d={0.7}><g opacity={0.6}>{range(9).map((i) => <Glow key={i} x={200 + i * 200} y={120} r={150} o={0.5} />)}</g></L>
      <L><Finch x={390} y={1020} s={1.75} feel={f > c[1] ? "wow" : "smug"} look={0.8} talk={false} l={f > c[1] ? [120, 60] : [30, 110]} r={f > c[1] ? [120, 60] : [84, 40]} />
        <Star who="young" x={1620} y={1020} s={1.6} feel="joy" look={-0.7} pose={{ l: [100 + osc(f, 24, 8), 16], r: [28, 110] }} />
        <g transform={`translate(1000 60) rotate(${osc(f, 80, 0.8)})`}><Paper d={rr(-330, -30, 660, 60, 26)} fill="#6B3F28" lift={14} dir={1} /><Paper d={`M-290 0H290V${h}${range(10).map((i) => `L${290 - (i + 0.5) * 58} ${h + 22}L${290 - (i + 1) * 58} ${h}`).join("")}Z`} fill="#FFF9EA" lift={14} dir={1} />
          {h > 130 ? <><T y={84} size={66} font="head" fill="#33264F">The bill</T><path d="M-250 136H250" stroke="#D9CAA6" strokeWidth={5} strokeDasharray="14 10" /></> : null}
          {ICON.map((ic, i) => { const t = c[i + 1] - 4, y = 220 + i * 150, e = S(f, t, 10), col = [RED, TEAL, "#7C52D9", "#E0932A"][i]; return e > 0 ? <g key={i} transform={`translate(0 ${y})`} opacity={Math.min(1, e)}><g transform={`translate(-208 0) scale(${e})`}><Paper d="M-58 0a58 58 0 1 1 116 0a58 58 0 1 1 -116 0z" fill={col} lift={7} dir={1} /><g transform={`scale(.82) rotate(${i === 3 ? osc(f, 9, 14) * Math.exp(-Math.max(0, f - t) / 26) : 0})`}>{ic}</g></g><T x={-126} size={60} font="head" anchor="start" fill={col}>{["Like", "Comment", "Share", "Subscribe"][i]}</T><g transform={`translate(230 0) scale(${S(f, t + 8, 8)})`}><T size={84} font="head" fill={GOOD}>0</T></g><Burst x={-208} y={0} q={R(f, t + 2, 24)} n={12} s={0.6} /></g> : null; })}</g>
        {fin ? <g transform={`translate(1290 830) rotate(-14) scale(${1.9 - 0.9 * S(f, c[4] + 8, 9)})`} opacity={R(f, c[4] + 8, 5)}><Paper d={rr(-190, -78, 380, 156, 20)} fill={SUN} lift={12} dir={1} /><rect x={-174} y={-62} width={348} height={124} rx={14} fill="none" stroke="#5A2E1E" strokeWidth={7} /><T size={62} font="head" fill="#5A2E1E">Free for life</T></g> : null}</L>
      {fin ? <Drift kind="petal" c={["#F2C14A", RED, "#8FD0E4", "#fff"]} n={34} /> : null}
    </Stage>
  );
};

/* ================= 11. a piece of every boat ================= */
export const ShortTalk: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, c[1] - 6, 30, (x) => x);
  return (
    <Stage z={kf(f, [0, dur], [1.06, 1.16])} x={kf(f, [0, dur], [-30, 40])}>
      <Bay sky={DAY} town={0.7} lit={0} sun={[420, 210]} quay={1300} />
      <L><Yacht x={860} y={960} s={1.5}><Star who="young" x={-130} y={-206} s={0.95} feel={q > 0 ? "smug" : "grit"} look={0.8} shadow={false} pose={{ l: [20, 12], r: [q > 0 ? 80 : 40, 20] }} /><Finch x={160} y={-206} s={0.95} flip feel={q > 0 ? "wow" : "smug"} look={0.8} talk={q <= 0} l={q > 0 ? [120, 50] : [30, 110]} r={q > 0 ? [110, 50] : [60, 80]} shadow={false} /></Yacht>
        <g transform={`translate(${1190 + q * 520} ${520 - Math.sin(q * 3.14) * 330 + q * q * 440}) rotate(${q * 500})`} opacity={q > 0 && q < 1 ? 1 : 0}><Paper d={rr(-70, -90, 140, 180, 8)} fill={GOOD} lift={6} dir={1} /><T size={30} font="head" fill="#fff" max={7}>Fees &amp; trifles</T></g>
        <Water y={985} a={7} n={1} k0={5} c={["#2B6F94", "#2B6F94"]} /><Burst x={1710} y={960} q={R(f, c[1] + 22, 24)} c="#DFF3FA" n={26} s={1.5} />
        <Tag t={c[1] + 16} x={480} y={190} size={66} font="hand" r={-4}>No, thank you.</Tag></L>
    </Stage>
  );
};
const BERTH = [[330, 760], [720, 750], [1120, 760], [1500, 745], [520, 900], [960, 915], [1690, 900], [1360, 920]];
export const BuyAll: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const T0 = [c[3], c[2] + 8, c[2] + 14, c[4], c[2] + 20, c[2] + 26, c[2] + 32, c[5]];
  return (
    <Stage z={kf(f, [0, c[4] + 10, c[5] - 6, dur], [1.0, 1.04, 1.3, 1.5])} x={kf(f, [0, c[4] + 10, c[5] - 6, dur], [0, 0, 260, 330])} y={kf(f, [0, c[4] + 10, c[5] - 6, dur], [0, 0, 190, 240])}>
      <Bay sky={MORNING} town={0.7} lit={0} sun={[1500, 200]} quay={1060} />
      <L>{BERTH.map(([x, y], i) => <Sailer key={i} i={i} x={x} y={y} s={0.76} flag={T0[i] - 4}>{i === 7 ? range(3).map((k) => { const q = ((f + k * 11) % 33) / 33; return <circle key={k} cx={250 + q * 70} cy={-20 + q * q * 90 - q * 60} r={12} fill="#8FD0E4" opacity={1 - q * 0.5} />; }) : null}</Sailer>)}
        <Tag t={c[2]} x={960} y={200} size={76} font="head" fill={SUN} out={c[5] - 20}>Every boat in the bay</Tag><Tag t={c[5] + 12} x={1420} y={650} size={40} font="hand" r={4}>leaks a little</Tag></L><L d={0.6}><Gull x={200 + f * 2} y={280} /></L>
    </Stage>
  );
};
export const Clerk: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.12])}>
      <Room wall="#6B567E" floor="#7A4F42" y={880} />
      <L><Glow x={960} y={420} r={900} o={0.5} /><Star who="young" x={420} y={1000} s={1.45} feel="happy" look={0.8} pose={{ l: [22, 14], r: [84, 6] }} /><Folk who="inn" x={1400} y={960} s={1.45} feel="calm" look={-0.4} pose={{ l: [50, 60 + osc(f, 8, 8)], r: [34, 80] }} /><Table x={1300} y={1010} w={760} />
        <g transform="translate(1160 850) skewX(-14)"><Paper d={rr(-120, -20, 240, 30, 4)} fill="#FFF9EA" lift={5} dir={1} /></g>
        <g transform="translate(900 380) rotate(-2)"><Paper d={rr(-250, -230, 500, 470, 12)} fill="#FFF9EA" lift={14} dir={1} /><T y={-176} size={56} font="hand" fill="#7A3E2E">The list</T>{FLEET.map(([col], i) => { const e = R(f, 8 + i * 5, 10); return <g key={i} opacity={e} transform={`translate(${i % 2 ? 60 : -170} ${-70 + Math.floor(i / 2) * 82})`}><Boat x={0} y={0} s={0.14} c={col} sail="#F2C14A" /><path d="M50 -8H110" stroke="#C9BBA0" strokeWidth={7} strokeLinecap="round" /></g>; })}</g>
        {f > c[6] - 8 ? <g transform={`translate(${kf(f, [c[6] - 8, c[6] + 16], [640, 960])} ${kf(f, [c[6] - 8, c[6] + 4, c[6] + 16], [760, 660, 846])})`}><Coin s={0.8} c="#C97A46" /></g> : null}
        <Tag t={c[6] + 4} x={460} y={270} size={62} font="head" fill="#E9A57A" sub="for the whole year">1 copper</Tag></L>
    </Stage>
  );
};
const Loaf: React.FC<{ s?: number }> = ({ s = 1 }) => { const f = useCurrentFrame(); return <g transform={`scale(${s})`}><Paper d="M-150 0Q-170 -120 -40 -120Q0 -150 50 -118Q170 -120 150 0Z" fill="#3A2A2A" lift={8} dir={1} /><path d="M-70 -96L-40 -40M0 -108L24 -46M70 -100L92 -42" stroke="#5E4438" strokeWidth={12} strokeLinecap="round" />{range(4).map((i) => { const q = (f / 50 + i / 4) % 1; return <path key={i} d="M0 0q18 -20 0 -40q-18 -20 0 -40" transform={`translate(${-80 + i * 54} ${-130 - q * 70})`} stroke="#8A8494" strokeWidth={10} strokeLinecap="round" fill="none" opacity={(1 - q) * 0.7} />; })}</g>; };
export const QuietLife: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const nap = c[9], m = [c[8] - 4, c[8] + (nap - c[8]) * 0.36, c[8] + (nap - c[8]) * 0.64, nap - 6];
  const W = 400;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.05])}>
      <L d={0}><rect x={-300} y={-300} width={2600} height={1800} fill="#33305E" /></L><L d={0}><Stars n={40} h={1100} o={0.4} /></L>
      <L>{range(4).map((i) => { const e = S(f, m[i], 13); return e <= 0 ? null : (
        <g key={i} transform={`translate(${285 + i * 450} ${470 + (1 - Math.min(1, e)) * 700}) rotate(${[-2, 1.5, -1, 2][i]})`}>
          <Paper d={rr(-W / 2 - 16, -350, W + 32, 720, 20)} fill="#FFF6E0" lift={14} dir={1} /><clipPath id={`ql${i}`}><rect x={-W / 2} y={-334} width={W} height={570} rx={10} /></clipPath>
          <g clipPath={`url(#ql${i})`}><rect x={-W / 2} y={-334} width={W} height={570} fill={["#9ADCF0", "#8FC0B8", "#E8B98A", "#23356B"][i]} />
            {i === 0 ? <><path d="M-200 60H200V300H-200Z" fill="#2B6F94" /><g transform="translate(60 70)"><Boat x={0} y={0} s={0.5} c={RED} sail="#FFF6E0" /></g><path d="M-200 150H200V300H-200Z" fill="#A9836E" /><g transform="translate(-70 220) scale(-1 1)"><Star who="young" s={0.86} feel="calm" look={0.7} pose={{ l: [30, 110], r: [30, 110] }} /></g></> : null}
            {i === 1 ? <><path d="M-200 150H200V300H-200Z" fill="#A9836E" /><Star who="young" x={-20} y={226} s={0.95} feel="happy" look={0.4} pose={{ l: [50, 60], r: [60 + osc(f, 20, 10), 50] }} /><path d="M-160 170Q-40 40 170 130L190 240H-170Z" fill="none" stroke="#6B4A2E" strokeWidth={5} />{range(9).map((k) => <path key={k} d={`M${-150 + k * 40} ${240}L${-110 + k * 34} ${90}M${-140 + k * 40} ${100}L${-120 + k * 40} 240`} stroke="#6B4A2E" strokeWidth={4} opacity={0.8} />)}</> : null}
            {i === 2 ? <><path d="M-200 140H200V300H-200Z" fill="#8A5433" /><Star who="young" x={-60} y={250} s={0.95} feel="worry" look={0.6} pose={{ l: [60, 90], r: [40, 60] }} /><g transform="translate(96 146)"><Loaf s={0.62} /></g></> : null}
            {i === 3 ? <><circle cx={110} cy={-230} r={44} fill="#F6EBCB" /><path d="M-200 130H200V300H-200Z" fill="#54425E" /><g transform="translate(-10 120)"><Paper d={rr(-170, -20, 340, 60, 14)} fill="#8A5433" lift={6} dir={1} /><g transform="translate(120 -26) rotate(-90)"><Star who="young" s={0.72} feel="joy" shadow={false} /></g><Paper d="M-60 -70Q40 -100 150 -60V20H-60Z" fill={RED} lift={6} dir={1} /></g>{range(3).map((k) => { const q = (f / 60 + k / 3) % 1; return <T key={k} x={-90 + q * 60} y={-10 - q * 170} size={40 + q * 40} font="head" fill="#fff" o={1 - q}>z</T>; })}</> : null}</g>
          <T y={300} size={48} font="hand" fill="#33264F">{["No more races", "I mended nets", "I baked. Badly.", "I slept"][i]}</T>{i === 0 ? <Check x={150} y={-300} t={m[0] + 14} s={0.9} no /> : null}</g>); })}</L>
    </Stage>
  );
};
export const Silver: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const e = R(f, 6, c[11] - 6), full = R(f, c[11] - 24, 30);
  return (
    <Stage z={kf(f, [0, c[11], dur], [1.0, 1.1, 1.2])} x={kf(f, [0, c[11], dur], [80, 0, 0])} y={kf(f, [0, dur], [0, 50])}>
      <Bay sky={["#6A5A9E", "#E8967A", "#FFE0A0"]} town={0.75} lit={0.5} sun={[960, 480]} quay={1040} />
      <L><Glow x={960} y={700} r={760 * full} c="#DCEBFF" o={0.7} />
        <Sailer i={7} x={2050 - e * 1070} y={870} s={2.1} low={24} flag={-99}><g>{range(26).map((i) => <Fish key={i} x={-150 + (i % 9) * 38} y={-62 - Math.floor(i / 9) * 34 - Math.abs(osc(f, 24, 6, i / 5))} s={0.7} c={["#DCE8F4", "#BFD3E6", "#F2F7FC"][i % 3]} r={rnd("sf" + i, -40, 40)} />)}</g></Sailer>
        <Water y={905} a={7} n={1} k0={5} c={["#5A5C94", "#5A5C94"]} />{full > 0 ? range(7).map((i) => { const q = ((f + i * 9) % 46) / 46; return <Fish key={i} x={700 + i * 90 + q * 40} y={760 - Math.sin(q * 3.14) * 220} s={0.8} r={-50 + q * 120} c="#DCE8F4" />; }) : null}
        <Quay y={1010} c="#8A6A72" />{(["baker", "smith", "inn"] as const).map((w, i) => <Folk key={w} who={w} x={[250, 1500, 1730][i]} y={1070 - Math.abs(osc(f + i * 7, 18, 16))} s={1.1} feel="joy" look={i ? -0.7 : 0.7} pose={{ l: [130, 14], r: [130, 14] }} />)}
        <Glints t={c[11]} at={[[700, 560], [1240, 520], [980, 420]]} s={1.4} /><Tag t={c[11] + 4} x={960} y={190} size={80} font="head" fill="#DCE8F4">Full of silver!</Tag></L>
    </Stage>
  );
};
export const Mine: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const on = S(f, c[13] - 2, 12);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.2])} x={kf(f, [0, dur], [60, -80])} y={kf(f, [0, dur], [0, 40])}>
      <Bay sky={["#23275E", "#6B4A86", "#E08A78"]} town={0.7} lit={0.7} sun={[1500, 600]} quay={960} />
      <L><Sailer i={7} x={1260} y={890} s={1.7} low={14} flag={-99}>{range(12).map((i) => <Fish key={i} x={-120 + (i % 6) * 44} y={-64 - Math.floor(i / 6) * 32} s={0.7} c="#DCE8F4" r={rnd("mf" + i, -30, 30)} />)}</Sailer><Water y={920} a={6} n={1} k0={5} c={["#4A4C84", "#4A4C84"]} /><Quay y={970} c="#6A5678" />
        <Glow x={740} y={800} r={680 * on} o={0.85} flicker /><Star who="young" x={520} y={1040} s={1.5} feel={on > 0.4 ? "joy" : "happy"} look={0.8} pose={{ l: [22, 14], r: [f > c[12] ? 60 : 84, 30] }} /><g transform="translate(790 950)"><Lantern s={1.5} lit={on} /></g>
        <Tag t={c[12] - 2} x={1290} y={210} size={58} font="hand" r={3} fill="#FFF3DC">What is she called?</Tag><Heart x={905} y={600 + osc(f, 40, 8)} s={1.1 * S(f, c[12] + 26, 10)} c={RED} /></L>
      <L d={0}><Embers n={Math.round(8 + on * 22)} /></L>
    </Stage>
  );
};
