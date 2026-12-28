import { useCurrentFrame } from "remotion";
import type { Film } from ".";
import type { SceneP } from "../Film";
import { Broom, Carriage } from "../carriage";
import { Lantern, Star } from "../cast";
import { Burst, Cuts, Glints } from "../cuts";
import { Boat, Lamp, OpenBook, Shelves, Water } from "../harbor";
import { Big, Check, Count, Draw, L, Paper, Pop, R, S, Shadow, Stage, T, Tag, dark, kf, light, mix, osc, range, rnd, rr } from "../lib";
import { Beam, CloudBank, Embers, Glow, Grade, Haze, flash, shake } from "../light";
import { Outfit, Person } from "../people";
import { Bag, Book, Car, City, Coin, Drift, Flow, Heart, Hill, House, Paperwork, Shop, Sky, Snow, Stack, Stars, Sun, Tree } from "../props";
import { Folk } from "../villagers";
import { Lamproom, Moon } from "./ezra";
import { BRASS, Burning, C3, DUSK, EnoughWall, FishCart, Fifth, GOLD, GoldOff, Hearth, IceBay, Lesson, MORNING, Memory, NIGHT, Night, Parade, Purse, Question, RED, Reveal, Sale, SecondWinter, SweepSigns, ThreeBoats, WINTER } from "./psychology-bay";

/** The Psychology of Money, told by Ezra. His own story is drawn in psychology-bay.tsx, the book here. */
const janitor: Outfit = { skin: "#E3AE88", hair: "#B9B2AA", style: "cap", extra: "#4E6B8C", top: "#6F8FB0", wear: "shirt", legs: "#3F4A66", old: true };
const banker: Outfit = { skin: "#E8B48C", hair: "#5B4636", style: "part", top: "#2E3350", wear: "suit", tie: RED, legs: "#2E3350" };
const investor: Outfit = { skin: "#EDBB98", hair: "#E6E2DA", style: "part", top: "#4A5578", wear: "suit", tie: "#8E1F2E", legs: "#4A5578", glasses: true, old: true };
const trader: Outfit = { skin: "#E3AE88", hair: "#C9A24E", style: "part", top: "#6B4A3A", wear: "suit", tie: "#E9B44C", legs: "#6B4A3A" };
const writerA: Outfit = { skin: "#E3AE88", hair: "#4A3428", style: "curly", top: "#7A5C94", wear: "suit", tie: "#E9B44C", legs: "#4A3B5E", stache: true };
const writerB: Outfit = { skin: "#EDBB98", hair: "#CFC9C2", style: "curly", top: "#2F6F73", wear: "suit", tie: "#FFF3DC", legs: "#2A4A58" };
const boyA: Outfit = { skin: "#EDBB98", hair: "#B5713A", style: "messy", top: "#5C86B8", wear: "sweater", legs: "#4A4F63", glasses: true, kid: true };
const boyB: Outfit = { skin: "#E3AE88", hair: "#4A3428", style: "part", top: "#C9853A", wear: "sweater", legs: "#4A4F63", kid: true };
/** A few iron links, for the ball called debt. */
const Chain: React.FC<{ n: number }> = ({ n }) => <g fill="none" stroke="#5A4E70" strokeWidth={13}>{range(n).map((i) => <ellipse key={i} cx={i * 44} rx={30} ry={i % 2 ? 9 : 19} />)}</g>;
const SMALL: C3 = ["#141B45", "#38507E", "#E0A47A"];
export const Wood: React.FC<{ c?: string }> = ({ c = "#4B2F33" }) => <L d={0.3}><rect x={-500} y={-400} width={3000} height={2000} fill={c} />{range(14).map((i) => <path key={i} d={`M-500 ${-60 + i * 104}H2500`} stroke={dark(c, 0.25)} strokeWidth={7} opacity={0.7} />)}</L>;
export const Cover: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => <Book x={x} y={y} s={s} r={r} c="#1F3F6E" title="The Psychology of Money" by="Morgan Housel" art={<g transform="translate(0 22)"><path d="M-54 56Q-60 30 -44 14Q-74 -26 -34 -62Q14 -92 52 -54Q72 -30 60 2L74 28L56 32V52Q50 62 30 58V72H-54Z" fill="#F6E7C5" /><Coin x={6} y={-18} s={0.9} /></g>} />;

/* ================= 4. the book I needed ================= */
const Fireside: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const up = S(f, c[1] - 16, 12);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.02, 1.1, 1.24])} x={kf(f, [0, c[1], dur], [-60, 0, 60])} y={kf(f, [0, dur], [10, 50])}>
      <Lamproom warm={1.05}><L>
        <Star who="otto" x={1500} y={985} s={0.95} feel={f > c[1] ? "happy" : "calm"} look={-0.9} />
        <g transform="translate(300 560)"><path d="M0 -900V0" stroke="#8a5a2a" strokeWidth={6} /><Lantern s={1.35} lit={S(f, c[0] - 4)} /></g><Glow x={300} y={640} r={420} o={0.6 * S(f, c[0] - 4)} flicker />
        <Star who="ezra" x={760} y={995} s={1.6} feel="happy" talk={f < dur - 20} look={0.6} pose={{ l: [28, 40], r: [24 + up * 74, 20 + up * 24] }} />
        {up > 0.02 ? <><Glow x={1130} y={580} r={460 * up} o={0.6} /><Cover x={1130} y={610 - (1 - up) * -120} s={0.88 * up} r={5} /><Glints t={c[1]} at={[[960, 430], [1310, 470], [1290, 780]]} /></> : null}
      </L></Lamproom>
    </Stage>
  );
};
/** Clever against behave, on the lighthouse keeper's scales. */
const Balance: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const tilt = kf(f, [0, c[2] - 4, c[2] + 14, c[3] - 2, c[3] + 14], [0, 0, -3, -3, 13]);
  const drop = S(f, c[3] - 10, 10);
  return (
    <Stage z={kf(f, [0, c[3], dur], [1.12, 1.02, 1.1])} y={shake(f, c[3], 12)}>
      <Wood /><L d={0.5}><Shelves x={60} y={70} w={1800} rows={2} seed="ps" /></L><L d={0}><Grade c="#2B1B4A" o={0.36} /></L><L><Glow x={960} y={420} r={1050} o={0.6} flicker />
        <Paper d="M-200 960H2120V1300H-200Z" fill="#7B4A34" lift={16} /><Paper d="M925 960L948 330H972L995 960Z" fill={BRASS} lift={10} dir={1} /><Paper d="M780 960H1140L1120 910H800Z" fill="#C98B30" lift={10} dir={1} />
        <g transform={`translate(960 340) rotate(${tilt})`}><Paper d={rr(-560, -13, 1120, 26, 12)} fill={BRASS} lift={8} dir={1} /><circle r={28} fill="#C98B30" />
          {([-1, 1] as const).map((k) => <g key={k} transform={`translate(${k * 520} 0) rotate(${-tilt})`}><path d="M0 0L-190 330M0 0L190 330" stroke="#E9D9A8" strokeWidth={6} /><Paper d="M-226 330H226Q200 396 100 404H-100Q-200 396 -226 330Z" fill={BRASS} lift={10} dir={1} />
            {k < 0 ? <g transform={`translate(0 ${330 - (1 - S(f, c[2] - 8, 11)) * 700})`}><Paper d="M-96 -20Q-140 -60 -106 -104Q-112 -160 -56 -166Q-22 -206 24 -178Q84 -190 98 -138Q140 -106 108 -62Q104 -14 48 -18Q8 4 -30 -10Q-66 6 -96 -20Z" fill="#F29CA3" lift={8} dir={1} /><path d="M0 -176Q-14 -120 6 -84T0 -16M-70 -140q30 10 24 40M66 -146q-34 18 -18 46M-84 -72q30 -10 46 14M60 -66q22 4 34 -16" stroke="#C9606C" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
              : <g transform={`translate(0 ${330 - (1 - drop) * 760})`}><Star who="young" x={0} y={-6} s={0.86} feel={f > c[3] + 30 ? "happy" : "grit"} look={-0.5} pose={{ l: [44, -96], r: [44, -96] }} shadow={false} /><Glow x={0} y={-160} r={300 * drop} o={0.55} /></g>}</g>)}
        </g>
        <Tag t={c[2]} x={440} y={870} size={58} font="head">How clever</Tag><Tag t={c[3]} x={1480} y={905} size={72} font="head" fill={RED} ink="#fff" r={3}>How you behave</Tag>
        <Burst x={1470} y={760} q={R(f, c[3] + 2, 28)} c="#FFE27A" n={16} /></L><L d={0}><Embers n={16} /></L>
    </Stage>
  );
};
const TwoPages: React.FC<SceneP> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.3])} y={kf(f, [0, dur], [0, 10])}>
      <Wood /><L><OpenBook x={960} y={560} s={1.8} turn={f < 14 ? f / 14 : 0}><g transform={`translate(-178 176) scale(${S(f, 10)})`}><Person o={janitor} s={0.78} mood="happy" pose={{ r: [30, 60] }} holdR={<g transform="scale(.62) translate(0 -40)"><Broom /></g>} id="jp" /></g><g transform={`translate(178 176) scale(${S(f, 18)})`}><Person o={banker} s={0.78} mood="smug" flip pose={{ r: [20, 100], l: [44, -90] }} id="bp" /></g><path d="M-320 184H-40M40 184H320" stroke="#6B5A78" strokeWidth={5} strokeLinecap="round" /></OpenBook></L>
      <L d={0}><Grade c="#2B1B4A" o={0.22} /></L><L><Glow x={960} y={420} r={1100} c="#FFAE5C" o={0.5} flicker /></L><L d={0}><Embers n={14} /></L>
    </Stage>
  );
};

/* ================= 5. the janitor and the banker ================= */
const GasStation: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const inside = f > c[1] - 6, k = osc(f, 26, 1);
  const pump = <g transform="translate(1060 940)"><Shadow rx={90} /><Paper d={rr(-70, -330, 140, 330, 16)} fill={RED} lift={10} dir={1} /><rect x={-46} y={-296} width={92} height={84} rx={8} fill="#FFF3DC" /><T y={-254} size={44} font="head">Gas</T><circle cy={-372} r={52} fill="#FFF3DC" /><circle cy={-372} r={40} fill={BRASS} /><path d="M70 -220Q150 -210 130 -110T190 -60" stroke="#231a2b" strokeWidth={13} fill="none" /></g>;
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.12, 1.02, 1.16])} x={kf(f, [0, c[1], dur], [60, 0, -120])} y={20}>
      <L d={0}><Sky c={SMALL} /><Stars n={70} h={420} /></L><L d={0.25}><Hill y={700} amp={90} c="#3E4E7E" seed="vt" trees="round" tc="#33436E" ts={0.4} n={24} /></L><Haze y={760} c="#E0A47A" o={0.5} />
      <L d={0.9}><Paper d="M-500 860H2500V1700H-500Z" fill="#4A4668" lift={12} /></L>
      <L><Shop x={430} y={900} name="Service" wall="#D9B48A" awn="#3F7D8C" w={700} h={480} lit={1} /><Glow x={430} y={740} r={620} o={0.6} />{pump}<Lamp x={1560} y={930} s={1.1} lit={1} />
        <Car x={1500} y={1000} s={1} kind="pickup" c="#5D8A6A" flip />
        <Person x={inside ? 800 : 860} y={985} s={1.45} o={janitor} mood="happy" look={inside ? 0.5 : 0.8} pose={inside ? { l: [44, 60 + k * 14], r: [64 + k * 10, 36], lean: k * 3 } : { l: [20, 20], r: [80, 24] }} holdR={inside ? <g transform={`rotate(${k * 15})`}><Broom s={0.95} r={-6} /></g> : null} id="read" />
        <Tag t={c[0] - 6} x={330} y={250} size={60} font="head" out={c[2] - 20}>Ronald Read</Tag></L>
      <L d={0}><Embers n={14} c="#FFE9B8" v={0.4} s={0.7} /></L>
    </Stage>
  );
};
/** One coin planted, then decades of seasons going round a man on a bench. */
const Decades: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = kf(f, [c[2] + 8, c[3], dur], [0.05, 0.6, 1]);
  const season = Math.max(0, (f - c[2]) / 24), k = Math.floor(season) % 4;
  const leaf = ["#8CC67C", "#4E8B57", "#D98A3E", "#DDE8F5"], ground = ["#A9D68C", "#8CBF6A", "#D9B06A", "#F4F8FF"], sky: C3[] = [MORNING, ["#3F8FC8", "#8FD0E8", "#FFF1C2"], DUSK, WINTER];
  return (
    <Stage z={kf(f, [0, dur], [1.2, 1.0])} y={kf(f, [0, dur], [90, 0])}>
      <L d={0}><Sky c={sky[k]} /></L><L d={0}><g transform={`rotate(${((season * 90) % 180) - 90} 960 1100)`}><Glow x={960} y={190} r={560} c="#FFE3A0" /><Sun x={960} y={190} r={70} c="#FFE08A" rays /></g></L>
      <L d={0.4}><Hill y={760} amp={60} c={mix(ground[k], sky[k][1], 0.45)} seed="dc" trees="round" tc={dark(leaf[k], 0.1)} ts={0.45} n={18} /></L><L><Hill y={880} amp={10} c={ground[k]} seed="dd" />
        <Glow x={1130} y={620} r={700 * g} o={0.5} /><Tree x={1130} y={910} s={0.35 + g * 2.1} c={leaf[k]} />{range(22).map((i) => { const e = Math.max(0, Math.min(1, g * 24 - i)); return e > 0 ? <Coin key={i} x={1130 + rnd("tc" + i, -78, 78) * (0.35 + g * 2.1)} y={910 - rnd("td" + i, 140, 262) * (0.35 + g * 2.1)} s={0.62 * e} spin={f / 16 + i} /> : null; })}
        <g transform="translate(560 930)"><Paper d="M-170 -96H170V-70H-170Z" fill="#8A5433" lift={6} dir={1} /><path d="M-140 -70V10M140 -70V10M-150 -170H150M-150 -130H150" stroke="#6B3F28" strokeWidth={16} /></g>
        <Person x={560} y={952} s={1.24} o={janitor} mood="happy" look={0.9} pose={{ sit: true, l: [20, 30], r: [34, 60] }} id="read2" />{f < c[2] + 14 ? <g transform={`translate(${800 + R(f, c[2] - 6, 18) * 330} ${620 + R(f, c[2] - 6, 18) * 270})`}><Coin s={1.1} spin={f / 5} /></g> : null}</L>
      {k === 3 ? <L d={1.4}><Snow n={90} /></L> : k === 2 ? <Drift kind="leaf" c={["#D98A3E", "#C8553D"]} n={26} /> : k === 0 ? <Drift kind="petal" c={["#FFB7C5"]} n={20} /> : null}
    </Stage>
  );
};
const Mansion: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const h = R(f, c[5] - 8, 50), hit = c[7], fall = R(f, hit - 2, 34, (t) => t * t), storm = R(f, c[6] - 12, 20);
  const l = Math.max(flash(f, c[6]), flash(f, hit) * 0.6);
  const n = Math.floor(3 + h * 15);
  const base = 960 - n * 19;
  return (
    <Stage z={kf(f, [0, c[5], c[6], hit, dur], [1.1, 1.04, 0.98, 1.06, 1.1])} x={shake(f, c[6], 14) + shake(f, hit + 8, 24)} y={kf(f, [0, c[5], c[6]], [30, 10, 0])}>
      <L d={0}><Sky c={[mix("#3F6FB8", "#0A0E24", storm), mix("#A8CDEB", "#2A3560", storm), mix("#FFEBC8", "#6A6A94", storm)]} /></L>{storm > 0 ? <L d={0.2}><CloudBank y={70 - (1 - storm) * 420} c="#232C50" lit={l > 0.3 ? "#F2F6FF" : "#5A6898"} seed="mm" flip v={1.4} r={170} /></L> : null}
      <L d={0.4}><City y={820} c={mix("#6A86B8", "#2C3560", storm)} seed="ny" h={520} lit={0.3 + storm * 0.2} /></L><Haze y={800} c={mix("#FFEBC8", "#6A78A8", storm)} o={0.6} /><L d={0.9}><Paper d="M-500 930H2500V1700H-500Z" fill={mix("#8CBF7A", "#3A4468", storm)} lift={12} /></L>
      <L><g transform={`rotate(${fall * 9} 1200 960)`}>{range(n).map((i) => <g key={i} transform={`translate(${1000 + rnd("px" + i, -18, 18) * (1 + h) + fall * rnd("pf" + i, -420, 420)} ${960 - i * 19 + fall * i * 15}) rotate(${rnd("pr" + i, -2, 2) + fall * rnd("pq" + i, -50, 50)})`}><Paper d={rr(-440, -20, 880, 22, 4)} fill={i % 3 ? "#FFF8E6" : "#F3D9A8"} lift={4} dir={1} />{i % 3 === 0 ? <T x={300} y={-9} size={17} fill={RED}>LOAN</T> : null}</g>)}
        <g transform={`translate(1000 ${base + fall * (960 - base)}) rotate(${osc(f, 34, h * 1.6) + fall * 17})`}><House x={0} y={0} s={0.72 + h * 0.52} grand wall="#EFE3CC" roof="#4A3B6E" lit={0.4 + storm * 0.4 * (1 - fall)} smoke={storm < 0.4} />{fall > 0 ? <Draw d="M-60 -520L-20 -400L-70 -330L10 -200L-40 -110L20 0" t={hit} len={9} stroke="#2A1F3B" w={13} /> : null}</g></g>
        {fall > 0 ? <Burst x={1000} y={760} q={R(f, hit + 8, 40)} c="#EFE3CC" n={34} s={1.6} /> : null}
        <Person x={330} y={1000} s={1.45} o={banker} mood={f > hit ? "sad" : f > c[6] - 4 ? "wow" : "smug"} look={0.8} pose={f > c[6] - 4 ? { l: [70, 100], r: [70, 100] } : { l: [44, -90], r: [f > c[5] - 10 ? 110 + osc(f, 14, 14) : 30, 30] }} id="fus" />
        {f > c[4] - 4 && f < c[5] - 14 ? <g transform="translate(540 420)"><Pop t={c[4] - 4} x={0} y={0} r={6}><path d="M0 -46L130 0L0 46L-130 0Z" fill="#231a3b" /><path d="M-66 24V74Q0 106 66 74V24L0 48Z" fill="#33285a" /><path d="M118 4V80" stroke={BRASS} strokeWidth={6} /><circle cx={118} cy={88} r={11} fill={BRASS} /></Pop></g> : null}
        <Tag t={c[4] - 24} x={360} y={230} size={56} font="head" out={c[6] - 14}>Richard Fuscone</Tag>{f > hit ? <Tag t={hit + 4} x={1000} y={290} size={96} font="head" fill={RED} ink="#fff" r={-5}>Bankrupt</Tag> : f > c[6] - 4 ? <Big t={c[6] - 4} x={960} y={190} size={170} fill="#FFE27A">2008</Big> : null}</L>
      <Grade c="#FFFFFF" o={l * 0.4} blend="screen" />
    </Stage>
  );
};
const Gift: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const give = f > c[9] - 34;
  return (
    <Stage z={kf(f, [0, c[8], dur], [1.12, 1.0, 1.08])} y={kf(f, [0, dur], [30, 0])}>
      <L d={0}><Sky c={["#1B2A60", "#6A5C9E", "#FFC08A"]} /><Stars n={60} h={420} /></L><L d={0.25}><Hill y={720} amp={80} c="#4E5488" seed="vu" trees="round" tc="#3F4678" ts={0.42} n={22} /></L><Haze y={780} c="#FFC08A" o={0.5} /><L d={0.9}><Hill y={900} amp={8} c="#5F8A6E" seed="gf" grass /></L>
      <L>
        {([[380, "Hospital", "#EFE3CC", "#5C86B8"], [1540, "Library", "#D9A070", "#8A3A3E"]] as const).map(([x, name, wall, roof], i) => { const e = S(f, c[9] - 40 + i * 14, 12); return e > 0 ? <g key={name} transform={`translate(${x} ${920 + (1 - e) * 500})`}><Glow x={0} y={-200} r={520} o={0.6 * e} /><Paper d="M-250 0V-330H250V0Z" fill={wall} lift={12} dir={1} /><Paper d="M-290 -326L0 -470L290 -326Z" fill={roof} lift={10} dir={1} /><rect x={-190} y={-306} width={380} height={74} rx={10} fill="#FFF8E6" /><T y={-268} size={52} font="head">{name}</T>{[-170, -60, 60, 170].map((q) => <rect key={q} x={q - 32} y={-206} width={64} height={92} rx={6} fill="#FFD98A" />)}<Paper d="M-42 0V-96H42V0Z" fill={dark(roof, 0.2)} lift={3} /><Heart y={-398} s={0.8} /></g> : null; })}
        <Glow x={960} y={640} r={760 * R(f, c[8] - 6, 24)} o={0.7} flicker />
        {range(9).map((i) => <Stack key={i} x={760 + i * 50} y={960 + (i % 2) * 14} n={kf(f, [c[8] - 10 + i * 2, c[8] + 34 + i * 2], [0, 9 + (4 - Math.abs(i - 4)) * 4]) * (give ? kf(f, [c[9] - 30, dur], [1, 0.5]) : 1)} s={1} />)}
        {give ? <><Flow t={c[9] - 34} from={[820, 620]} to={[420, 620]} arc={180} n={8} v={34} s={0.8} /><Flow t={c[9] - 22} from={[1100, 620]} to={[1500, 620]} arc={180} n={8} v={34} s={0.8} /></> : null}
        {!give ? <><Person x={450} y={985} s={1.45} o={janitor} mood="happy" look={0.8} pose={{ l: [20, 20], r: [36, 60] }} holdR={<g transform="translate(0 -16)"><Broom s={0.95} /></g>} id="read3" /><Count t={c[8] - 6} len={34} to={8} x={1130} y={230} size={150} pre="$" post=" million" fill="#FFE27A" /></> : null}</L>
      <L d={0}><Embers n={26} /></L>
    </Stage>
  );
};

/* ================= 6. nobody is crazy ================= */
const Stupid: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])}>
      <L d={0}><Sky c={WINTER} /></L><L d={0.4}><Hill y={760} amp={40} c="#B9C8E6" seed="sw" trees="pine" tc="#4A6890" ts={0.6} /></L><L d={0.9}><Hill y={900} amp={8} c="#F0F5FF" seed="sx" /></L>
      <L><g opacity={0.95}><Carriage x={1480} y={940} s={0.9} snow gold={0.7} velvet={false} /></g><Star who="young" x={820} y={1330} s={2.25} feel="worry" look={osc(f, 70, 0.8)} pose={{ l: [30, 14], r: [84, 126 + osc(f, 12, 6)] }} shadow={false} />
        {range(5).map((i) => <Pop key={i} t={c[0] - 10 + i * 5} x={[430, 560, 1130, 1280, 860][i]} y={[430, 220, 230, 460, 130][i] + osc(f, 70, 12, i / 5)} r={[-14, 8, 10, -6, 0][i]}><T size={[120, 160, 150, 110, 120][i]} font="head" fill={[RED, "#27385F", BRASS, "#27385F", RED][i]}>?</T></Pop>)}
        <Tag t={c[1] - 2} x={960} y={900} size={78} font="head" fill={RED} ink="#fff">Nobody is crazy</Tag></L>
      <L d={1.5}><Snow n={70} s={1.2} /></L>
    </Stage>
  );
};
/** The whole world outside, and one small keyhole to see it through. */
const Keyhole: React.FC<SceneP> = ({ dur }) => {
  const f = useCurrentFrame();
  const x = kf(f, [0, dur], [700, 1220]), open = kf(f, [0, dur - 26, dur], [1, 1.1, 1.35]);
  const hole = `translate(${x} 520) scale(${open})`;
  return (
    <Stage z={1.04}>
      <L d={0}><Sky c={DUSK} /></L><L d={0.1}><Sun x={1180} y={420} r={100} rays /></L><L d={0.3}><City y={760} c="#6A4A86" seed="kh" h={420} lit={0.5} /></L><L d={0.5}><Water y={740} a={9} n={3} c={["#8A5C9E", "#3E3A78"]} crest="#FFD0B0" /><Boat x={760} y={800} s={0.6} sail="#FFE6C0" /><Boat x={1320} y={820} s={0.7} c="#27547A" sail="#FFE6C0" /></L>
      <L d={0}><mask id="keyhole"><rect x={-200} y={-200} width={2400} height={1500} fill="#fff" /><path d="M-60 60A170 170 0 1 1 60 60L104 330H-104Z" fill="#000" transform={hole} /></mask><g mask="url(#keyhole)"><rect x={-100} y={-100} width={2120} height={1280} fill="#241A3C" />{range(9).map((i) => <path key={i} d={`M${i * 240} -100V1200`} stroke="#33264F" strokeWidth={9} />)}</g><path d="M-60 60A170 170 0 1 1 60 60L104 330H-104Z" fill="none" stroke={BRASS} strokeWidth={22} transform={hole} /></L>
      <L><Star who="young" x={x - 420} y={1310} s={2.1} feel="calm" look={0.95} pose={{ l: [20, 14], r: [60, 110] }} shadow={false} /></L><L d={0}><Grade c="#1B1238" o={0.12} /></L>
    </Stage>
  );
};
const TwoChildhoods: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const split = kf(f, [0, c[3] - 12, c[3] + 4, dur], [1500, 1440, 480, 440]);
  const crash = R(f, c[3] - 2, 26);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.06])} x={shake(f, c[3] + 6, 16)}>
      <clipPath id="sunny"><path d={`M-200 -200H${split + 90}L${split - 90} 1300H-200Z`} /></clipPath>
      <L d={0}><Sky c={["#141A38", "#34406E", "#7A6A8E"]} /><CloudBank y={60} c="#1F2748" lit="#55669A" seed="cr" flip r={150} v={1} />
        <Draw d="M1080 330L1200 380L1270 300L1380 470L1470 420L1590 680L1690 640L1880 900" t={c[3] - 8} len={26} stroke={RED} w={22} />
        <Paper d="M-200 900H2200V1300H-200Z" fill="#3A3F66" lift={12} />{range(9).map((i) => <g key={i} transform={`translate(${900 + i * 130} ${360 + crash * rnd("ny" + i, 80, 420) + osc(f, 50, 20, i / 4)}) rotate(${f * 2 + i * 50})`}><Paper d={rr(-34, -44, 68, 88, 5)} fill="#C9CDE0" lift={5} /><path d="M-20 -20H20M-20 0H20M-20 20H6" stroke="#7A80A0" strokeWidth={5} /></g>)}
        <g transform="translate(1290 960)"><Paper d="M-230 0L-190 -330Q-150 -380 -60 -386H60Q150 -380 190 -330L230 0H170L150 -200Q0 -260 -150 -200L-170 0Z" fill="#4E5378" lift={10} dir={1} />{range(7).map((i) => <path key={i} d={`M${-150 + i * 46} -36l22 -50l22 50z`} fill="#C9CDE0" />)}</g><Person x={820} y={990} s={1.3} o={boyB} mood="worry" look={0.9} pose={{ l: [30, 120], r: [30, 120] }} id="k2" /></L>
      <L d={0}><g clipPath="url(#sunny)"><Sky c={MORNING} /><Sun x={260} y={230} r={90} rays /><Hill y={860} amp={30} c="#8CC67C" seed="bo" /><Draw d="M60 820Q300 800 460 640T860 420T1380 170" t={c[2] - 24} len={34} stroke="#2E9A66" w={24} />
        {range(6).map((i) => <Pop key={i} t={c[2] - 10 + i * 5} x={220 + i * 190} y={900 - i * 8}><Stack x={0} y={0} n={3 + i * 2} s={1.1} /></Pop>)}<Person x={560} y={1010} s={1.4} o={boyA} mood="happy" look={0.7} pose={{ l: [120 + osc(f, 16, 14), 16], r: [96, 40] }} id="k1" /><g transform={`translate(880 ${930 - Math.abs(osc(f, 26, 26))})`}><Shadow rx={90} /><Paper d="M-84 -10Q-104 -160 0 -170Q104 -160 84 -10Q0 16 -84 -10Z" fill="#8CD08A" lift={7} dir={1} /><circle cx={-28} cy={-100} r={14} fill="#1C2540" /><circle cx={34} cy={-100} r={14} fill="#1C2540" /><path d="M-36 -60Q0 -24 40 -60" stroke="#1C2540" strokeWidth={9} fill="none" strokeLinecap="round" /></g></g>
        <path d={`M${split + 90} -200L${split - 90} 1300`} stroke="#FFF3DC" strokeWidth={18} /></L>
      <L d={0}><Tag t={c[2]} x={360} y={420} size={62} font="head" fill="#2E9A66" ink="#fff" out={c[3] - 10}>A friend!</Tag><Tag t={c[3]} x={1290} y={260} size={70} font="head" fill={RED} ink="#fff" r={4}>A trap!</Tag></L>
    </Stage>
  );
};
const ShopWindow: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, c[5], dur], [1.04, 1.16, 1.24])} x={kf(f, [0, dur], [-60, 60])} y={20}>
      <L d={0}><Sky c={NIGHT} /></L><L d={0.6}><rect x={-400} y={-200} width={2800} height={1200} fill="#4A3560" />{range(60).map((i) => <rect key={i} x={rnd("wa" + i, -300, 2200)} y={Math.floor(rnd("wb" + i, 0, 14)) * 60 - 60} width={96} height={36} rx={6} fill="#573F70" />)}</L><L d={0.9}><Paper d="M-500 900H2500V1700H-500Z" fill="#5A5078" lift={12} /><path d="M-500 896Q600 870 2500 900V940H-500Z" fill="#F0F5FF" /></L>
      <L><Paper d={rr(760, 190, 900, 640, 18)} fill="#7B4A34" lift={16} dir={1} /><rect x={800} y={230} width={820} height={560} fill="#FFD98A" /><Glow x={1210} y={520} r={900} o={0.75} />
        <g transform="translate(1210 760)"><Carriage s={1.15} lamps={1} /></g><Glints at={[[1000, 420], [1290, 340], [1460, 560]]} s={1.2} /><path d="M800 790L1120 230H1220L900 790Z" fill="#fff" opacity={0.16} /><path d="M720 190H1700L1660 100H760Z" fill={RED} />{range(8).map((i) => <path key={i} d={`M${760 + i * 114} 100h57l${2 + i} 90h-57z`} fill="#FFF3DC" />)}
        <Star who="boy" x={520} y={1010} s={1.75} feel={f > c[5] - 8 ? "wow" : "sad"} look={0.95} pose={f > c[5] - 8 ? { l: [30, 90], r: [84, 10] } : { l: [30, 110], r: [30, 110] }} />
        {f > c[5] - 6 ? <Pop t={c[5] - 6} x={440} y={300}><g fill="#FFF8EA"><circle cx={90} cy={180} r={14} /><circle cx={60} cy={130} r={24} /><path d="M-190 40Q-240 -50 -150 -90Q-110 -170 0 -140Q110 -180 160 -90Q240 -40 180 40Q100 100 0 74Q-110 100 -190 40Z" /></g><g transform="translate(0 40)"><Star who="young" s={0.44} feel="smug" shadow={false} pose={{ l: [44, -96], r: [130, 10] }} /><Glints at={[[-90, -90], [90, -110]]} c={BRASS} /></g></Pop> : null}</L>
      <L d={1.5}><Snow n={90} s={1.2} /></L>
    </Stage>
  );
};
/** One school computer, two gifted friends, one of them unlucky. */
const School: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const on = S(f, c[7] - 8, 11), gone = R(f, c[9] - 6, 40), two = R(f, c[8] - 50, 30);
  return (
    <Stage z={kf(f, [0, c[7], c[9], dur], [1.06, 1.14, 1.04, 1.12])} x={kf(f, [0, c[9], c[9] + 40, dur], [-30, 0, 150, 120])} y={20}>
      <L d={0.4}><rect x={-400} y={-300} width={2800} height={1500} fill="#3F5F7A" /><rect x={-400} y={620} width={2800} height={14} fill="#5F86A0" /><Paper d={rr(560, 90, 760, 300, 12)} fill="#7B4A34" lift={10} dir={1} /><rect x={584} y={114} width={712} height={252} fill="#1F4A48" /><T x={940} y={240} size={78} font="hand" fill="#FFF3D0">10 PRINT "HELLO"</T>
        <g transform="translate(1640 330)"><Paper d={rr(-190, -210, 380, 440, 10)} fill="#FFFAF0" lift={10} dir={1} /><rect x={-166} y={-186} width={332} height={392} fill="#8FC0E0" /><path d="M-166 206L-60 -30L0 60L70 -110L166 206Z" fill="#6A7FB0" /><path d="M70 -110L30 -20L66 -40L92 0L104 -30Z" fill="#fff" /><path d="M0 -186V206M-166 10H166" stroke="#FFFAF0" strokeWidth={9} /></g></L>
      <L d={0.9}><Paper d="M-500 890H2500V1700H-500Z" fill="#6B4A3E" lift={12} /></L><L d={0}><Grade c="#141238" o={0.24 + gone * 0.22} /></L>
      <L><g transform="translate(960 900)"><Paper d="M-250 0L-220 -230H220L250 0Z" fill="#C9BFA8" lift={12} dir={1} /><Paper d="M-190 -230L-160 -400H160L190 -230Z" fill="#E0D8C4" lift={8} dir={1} /><rect x={-130} y={-384} width={260} height={130} rx={10} fill={mix("#33403C", "#BFF0C8", on)} />{on > 0.5 ? range(4).map((i) => <rect key={i} x={-110} y={-368 + i * 27} width={((f * 7 + i * 60) % 190) + 20} height={10} rx={4} fill="#2E6A4E" />) : null}<path d="M-150 -196H150M-160 -166H160M-170 -136H170" stroke="#8F866E" strokeWidth={18} strokeDasharray="22 10" /><Paper d={`M-90 -400H90V${-470 - Math.min(150, Math.max(0, f - c[7]) * 1.6)}H-90Z`} fill="#FFF8E6" lift={5} dir={1} /></g>
        <Glow x={960} y={580} r={620 * on} c="#BFF0C8" o={0.45} />
        <Person x={560} y={985} s={1.62} o={boyA} mood={gone > 0.5 ? "sad" : "happy"} look={0.9} pose={{ l: [20, 20], r: gone > 0.5 ? [14, 10] : [70 + osc(f, 7, 7), 40] }} id="gates" /><Tag t={6} x={500} y={430} size={48} font="head">Bill Gates</Tag>
        {two > 0 ? <g opacity={1 - gone}><Person x={1360 + (1 - two) * 700} y={985} s={1.62} o={boyB} flip mood="happy" look={0.9} pose={{ l: [20, 20], r: [70 + osc(f, 8, 7), 40], walk: two < 1 ? 1.6 : 0 }} id="evans" /></g> : null}<Tag t={c[8] + 14} x={1420} y={430} size={48} font="head" r={3}>Kent Evans</Tag>
        {gone > 0.2 ? <g opacity={gone}><g transform="translate(1360 830)"><Lantern s={1.3} lit={Math.max(0, 1 - R(f, c[10] - 4, 24))} /></g><Glow x={1360} y={910} r={360 * Math.max(0, 1 - R(f, c[10] - 4, 24))} o={0.7} flicker /></g> : null}
      </L><L d={0}><Embers n={14} c="#FFF3DC" v={0.3} s={0.6} /></L>
    </Stage>
  );
};
const Humble: React.FC<SceneP> = ({ dur }) => {
  const f = useCurrentFrame();
  const help = R(f, 14, 24);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.1])} y={kf(f, [0, dur], [20, 0])}>
      <L d={0}><Sky c={DUSK} /></L><L d={0.08}><Glow x={960} y={360} r={900} o={0.7} /><Sun x={960} y={360} r={100} c="#FFE08A" rays /></L><L d={0.3}><Paper d="M-600 800L100 420L560 700L960 380L1400 700L1900 430L2500 800V1500H-600Z" fill="#7A5C9E" lift={14} /></L><Haze y={780} c="#FFB37A" o={0.6} />
      <L><Paper d="M-500 1300V720H880L1000 960H2500V1300Z" fill="#5A4478" lift={18} /><Star who="young" x={700} y={736} s={1.24} feel="happy" look={0.8} pose={{ l: [30, 20], r: [64 + help * 14, 6], lean: 10 * help }} /><Folk who="smith" x={1160} y={kf(f, [14, dur - 10], [985, 930])} s={1.2} feel={help > 0.6 ? "happy" : "worry"} look={-0.8} pose={{ l: [118, 6], r: [20, 14] }} /><Glow x={930} y={650} r={320 * help} o={0.8} flicker /></L>
      <L d={0}><Embers n={24} /></L>
    </Stage>
  );
};

/* ================= 7. enough ================= */
const PartyIsland: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.0, 1.14, 1.5])} x={kf(f, [0, dur], [-40, 100])} y={kf(f, [0, dur], [-20, 110])}>
      <L d={0}><Sky c={NIGHT} /><Stars n={140} h={700} /></L><L d={0.1}><Moon x={420} y={230} r={86} /></L>
      <L d={0.3}>{range(4).map((i) => { const t = c[1] - 6 + i * 26, q = R(f, t, 40, (z) => 1 - (1 - z) ** 3); return q > 0 && q < 1 ? <g key={i} transform={`translate(${760 + i * 230} ${250 + (i % 2) * 90})`} opacity={1 - q}>{range(14).map((k) => <path key={k} d={`M0 ${-40 - q * 120}V${-60 - q * 170}`} stroke={["#FFE27A", "#FF8FA3", "#8FD0FF", "#BFF0C8"][i]} strokeWidth={9} strokeLinecap="round" transform={`rotate(${k * 25.7})`} />)}</g> : null; })}</L>
      <L d={0.7}><Water y={720} a={8} n={2} c={["#31608E", "#24487A"]} /></L>
      <L><Paper d="M260 1000Q500 760 1000 740Q1500 740 1760 1000Z" fill="#2F4A5E" lift={16} /><Glow x={1020} y={620} r={760} o={0.7} flicker /><House x={1020} y={790} s={0.9} grand lit={1} wall="#F3E3C2" roof="#8A3A3E" /><House x={630} y={820} s={0.5} lit={1} wall="#F3E3C2" roof="#8A3A3E" /><House x={1440} y={830} s={0.55} lit={1} wall="#F3E3C2" roof="#8A3A3E" />
        <path d="M560 660Q760 740 960 640Q1180 740 1500 650" stroke="#231a2b" strokeWidth={4} fill="none" />{range(12).map((i) => { const x = 590 + i * 78; return <g key={i}><circle cx={x} cy={680 + Math.sin(i * 0.95) * 18} r={11} fill={["#FFE27A", "#FF8FA3", "#8FD0FF"][i % 3]} /></g>; })}{range(9).map((i) => <g key={i} transform={`translate(${680 + i * 80 + osc(f, 22, 7, i / 4)} ${862 + (i % 3) * 16 - Math.abs(osc(f, 18, 7, i / 3))})`}><path d="M-13 0L-16 -42Q-14 -52 0 -52Q14 -52 16 -42L13 0Z" fill="#1B2350" /><circle cy={-64} r={13} fill="#1B2350" /></g>)}</L>
      <L d={1.15}><Water y={960} a={9} n={3} k0={3} c={["#24487A", "#12214A"]} /></L><L d={0}><Embers n={20} /></L>
    </Stage>
  );
};
const TwoWriters: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const glass = <g transform="translate(0 -26)"><path d="M-18 -34H18L6 0V22H-6V0Z" fill="#FFE9A8" opacity={0.9} /><path d="M-14 24H14" stroke="#FFF3DC" strokeWidth={5} /></g>;
  const answer = f > c[3] - 74;
  return (
    <Stage z={kf(f, [0, c[2], c[3], dur], [1.0, 1.04, 1.06, 1.14])} x={kf(f, [0, c[3] - 80, c[3] - 40, dur], [-20, -20, 40, 80])} y={kf(f, [0, dur], [0, 20])}>
      <L d={0}><Sky c={NIGHT} /><Stars n={90} h={600} /></L><L d={0.1}><Moon x={1560} y={220} r={76} /></L><L d={0.4}><Water y={690} a={7} n={3} c={["#31608E", "#1C3C6A"]} /></L>
      <L d={0.7}><path d="M-300 90Q300 260 900 100T2300 120" stroke="#231a2b" strokeWidth={6} fill="none" />{range(17).map((i) => <g key={i}><circle cx={-240 + i * 150} cy={170 + Math.sin(i * 0.9) * 40} r={20} fill={["#FFE27A", "#FF8FA3", "#8FD0FF", "#BFF0C8"][i % 4]} /></g>)}<Glow x={960} y={200} r={1100} o={0.45} /></L>
      <L><Paper d="M-500 820H2500V1700H-500Z" fill="#7A4F48" lift={14} /><path d="M-500 740H2500" stroke="#F3E3C2" strokeWidth={16} />{range(16).map((i) => <rect key={i} x={-300 + i * 160} y={740} width={18} height={90} fill="#F3E3C2" />)}
        <Person x={620} y={1010} s={1.45} o={writerA} mood={answer ? "calm" : "smug"} look={0.9} talk={!answer} pose={{ l: [20, 20], r: answer ? [30, 70] : [92, 30] }} holdL={glass} id="kv" />
        <Person x={1290} y={1010} s={1.45} o={writerB} flip mood="happy" look={0.8} talk={answer && f < c[3] + 50} pose={{ l: [20, 20], r: [36, 90] }} holdR={glass} id="jh" />
        {f > c[2] - 6 && !answer ? <Pop t={c[2] - 6} x={960} y={250}><g transform="scale(.9)"><Paper d="M-280 -150H280Q300 -150 300 -130V90Q300 110 280 110H-70L-150 180L-136 110H-280Q-300 110 -300 90V-130Q-300 -150 -280 -150Z" fill="#FFF8EA" lift={12} dir={1} /><g transform="translate(-150 70)"><Stack x={0} y={0} n={kf(f, [c[2], c[2] + 60], [1, 12])} s={0.95} /></g><path d="M-30 -20h60M12 -40l24 20l-24 20" stroke="#8C8794" strokeWidth={9} fill="none" strokeLinecap="round" /><g transform="translate(160 60)"><Paper d={rr(-60, -90, 100, 120, 6)} fill="#2F6F73" lift={6} dir={1} /><path d="M-40 -60H20M-40 -36H8" stroke="#FFF3DC" strokeWidth={7} /><Coin x={70} y={10} s={0.5} /></g></g></Pop> : null}
        {answer ? <Tag t={c[3] - 60} x={1290} y={860} size={56} font="head">Joseph Heller</Tag> : null}</L>
      <L d={0}><Embers n={18} v={0.5} /></L>
    </Stage>
  );
};
const EnoughMoon: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const e = S(f, c[4] - 4, 14);
  return (
    <Stage z={kf(f, [0, dur], [1.16, 1.0])}>
      <L d={0}><Sky c={["#0B1030", "#1E2E62", "#4E6E9C"]} /><Stars n={160} h={800} /></L><L d={0.1}><Moon x={960} y={360} r={190 + e * 24} /></L><L d={0.5}><Water y={780} a={6} n={4} c={["#31608E", "#12214A"]} />{range(16).map((i) => <rect key={i} x={960 - (60 + i * 14) + osc(f, 60 + i * 3, 12, i / 4)} y={800 + i * 18} width={(60 + i * 14) * 2} height={6} rx={3} fill="#F4EBCB" opacity={0.5 - i * 0.025} />)}</L>
      <L><Paper d="M-300 870H700V902H-300Z" fill="#4A3350" lift={10} dir={1} />{[60, 300, 540].map((x) => <rect key={x} x={x} y={900} width={24} height={300} fill="#38263F" />)}<g transform="translate(560 962)"><Person s={0.95} o={writerB} mood="happy" look={0.9} pose={{ sit: true, l: [16, 20], r: [30, 30] }} id="jh2" /></g><g transform="translate(680 780)"><Lantern s={0.8} lit={e} /></g><Glow x={680} y={830} r={320 * e} o={0.8} flicker />
        <Big t={c[4] - 2} x={1180} y={360} size={230} fill="#FFE7B0">Enough</Big></L><L d={0}><Embers n={22} c="#FFE9B8" v={0.4} /></L>
    </Stage>
  );
};
const MovingLine: React.FC<SceneP> = ({ c }) => {
  const f = useCurrentFrame();
  const v = f * 17, tired = R(f, c[6] - 26, 26), down = f > c[6] - 2;
  const gx = 1420 + osc(f, 46, 90) + tired * 160;
  return (
    <Stage z={1.06} y={osc(f, 9, 4)}>
      <L d={0}><Sky c={["#E0705A", "#F6A868", "#FFE6A8"]} /></L><L d={0.05}><Sun x={960} y={420} r={130} c="#FFF0C0" rays /></L>{range(3).map((i) => <g key={i} transform={`translate(${(((i * 900 - v * 0.15) % 2700) + 2700) % 2700 - 400} 0)`}><Paper d="M-500 880L-200 560L40 700L300 480L600 880Z" fill="#B5607A" lift={12} /></g>)}
      <Paper d="M-300 850H2300V1400H-300Z" fill="#8A4A5E" lift={14} />{range(4).map((k) => <path key={k} d="M-300 0H2300" transform={`translate(0 ${890 + k * 60})`} stroke="#FFF3DC" strokeWidth={8} opacity={0.5} strokeDasharray="120 60" strokeDashoffset={v * (1 + k * 0.2)} />)}
      <g transform={`translate(${gx} 940)`}><path d="M-10 0V-520M210 -30V-490" stroke="#FFF3DC" strokeWidth={20} strokeLinecap="round" /><Paper d="M-10 -520L210 -490V-390L-10 -416Z" fill="#fff" lift={8} />{range(12).map((i) => <path key={i} d="M0 0h37v34h-37z" fill="#231a2b" transform={`translate(${-10 + (i % 6) * 37} ${-520 + (i % 6) * 5 + (i % 2 ? 34 : 0) + (i > 5 ? 34 : 0)})`} opacity={i > 5 && i % 2 ? 0 : 1} />)}<g transform={`translate(0 0) rotate(${osc(f, 5, 14)})`}><path d="M-10 0Q-50 -20 -60 20M-10 0Q30 -10 40 24" stroke="#231a2b" strokeWidth={16} fill="none" strokeLinecap="round" /></g><path d="M210 -20q-40 -10 -50 26M210 -20q40 -6 50 28" stroke="#231a2b" strokeWidth={16} fill="none" strokeLinecap="round" /></g>
      {!down ? <Star who="young" x={760 - tired * 180} y={985} s={1.55} feel={tired > 0.3 ? "worry" : "grit"} look={0.95} wind={1} pose={{ walk: 2.5 - tired, l: [80, 60], r: [104, 10], lean: 12 }} /> : <g transform={`translate(520 975) rotate(${84 * S(f, c[6] - 2, 11)})`}><Star who="young" s={1.55} feel="sad" wind={0} look={0.2} pose={{ l: [150, 10], r: [30, 20] }} shadow={false} /></g>}
      {range(10).map((i) => { const q = ((f / 16 + i / 10) % 1); return down ? null : <circle key={i} cx={640 - q * 420} cy={980 - Math.sin(q * 3) * 60} r={rnd("du" + i, 10, 28) * (1 - q)} fill="#E0A08A" opacity={0.7} />; })}{down ? <Burst x={620} y={960} q={R(f, c[6], 24)} c="#E0A08A" n={14} /> : null}
    </Stage>
  );
};
const Bet: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const it: [string, React.ReactNode][] = [["Your good name", <g key="a"><Paper d="M0 -78L22 -28L78 -24L34 12L50 66L0 34L-50 66L-34 12L-78 -24L-22 -28Z" fill={BRASS} lift={8} dir={1} /></g>], ["Your freedom", <g key="b" transform="scale(1.6)"><path d="M0 14Q-24 -26 -58 -20Q-46 -10 -44 0Q-20 6 0 14Q20 6 44 0Q46 -10 58 -20Q24 -26 0 14Z" fill="#fff" /><path d="M-6 10L0 34L6 10Z" fill="#fff" /></g>], ["The people you love", <Heart key="c" s={1.5} />]];
  const safe = R(f, dur - 74, 30);
  return (
    <Stage z={kf(f, [0, c[8], dur], [1.1, 1.0, 1.08])}>
      <Wood c="#2B1F45" /><L><Glow x={960} y={330} r={1100} o={0.55} flicker /><Paper d="M-200 830H2120V1300H-200Z" fill="#1F6A55" lift={16} /><path d="M-200 846H2120" stroke={BRASS} strokeWidth={10} opacity={0.7} />
        <g transform={`translate(${1560 + safe * 700} 0)`}>{range(5).map((i) => <Stack key={i} x={-150 + i * 76} y={920 + (i % 2) * 26} n={9 + (i % 3) * 5} s={1} />)}<Glints at={[[-90, 660], [40, 610], [150, 690]]} /><Tag t={c[7] - 6} x={0} y={470} size={52} font="hand">What you don't need</Tag></g>
        {it.map(([n, art], i) => { const e = S(f, 5 + i * 7, 11), named = S(f, c[8 + i] - 4, 11); return e > 0 ? <g key={n} transform={`translate(${290 + i * 400 + safe * 180} ${590 + osc(f, 80, 10, i / 3)}) scale(${e * (0.86 + 0.14 * named)})`}><Glow x={0} y={0} r={270} c={["#FFE27A", "#8FD0FF", "#FF9A8A"][i]} o={0.25 + 0.4 * named} /><Paper d="M-120 0a120 120 0 1 1 240 0a120 120 0 1 1 -240 0z" fill={["#5A4478", "#27547A", "#6E2F4A"][i]} lift={12} dir={1} />{art}<T y={186} size={36} fill="#FFF3DC" font="head" o={named}>{n}</T></g> : null; })}
        {safe > 0 ? <><path d="M110 850Q110 330 880 330Q1650 330 1650 850" fill="#CFEFFF" fillOpacity={0.14 * safe} stroke="#E8F6FF" strokeWidth={10} opacity={safe} /><path d="M260 720Q300 470 520 410" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={safe * 0.6} /></> : null}</L><L d={0}><Embers n={16} /></L>
    </Stage>
  );
};

/* ================= 8. give it time ================= */
const Magic: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, 0, dur + 30, (t) => t);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.14])}>
      <L d={0}><Sky c={["#1A1A48", "#4A3B7E", "#C97B8E"]} /><Stars n={110} h={700} /></L><L d={0.5}><Hill y={900} amp={20} c="#3A2F64" seed="mg" /></L>
      <L><Glow x={960} y={560} r={800} o={0.7} flicker /><Paper d={rr(690, 150, 540, 46, 14)} fill="#B8762F" lift={10} dir={1} /><Paper d={rr(690, 930, 540, 50, 14)} fill="#B8762F" lift={10} dir={1} /><path d="M730 196V930M1190 196V930" stroke="#8a5a2a" strokeWidth={24} />
        <clipPath id="hgt"><path d="M770 196H1150Q1150 430 975 555V575H945V555Q770 430 770 196Z" /></clipPath><clipPath id="hgb"><path d="M770 930H1150Q1150 700 975 575H945Q770 700 770 930Z" /></clipPath><path d="M770 196H1150Q1150 430 975 565Q1150 700 1150 930H770Q770 700 945 565Q770 430 770 196Z" fill="#CFEFFF" opacity={0.24} stroke="#fff" strokeWidth={5} />
        <g clipPath="url(#hgt)"><rect x={760} y={270 + q * 280} width={400} height={400} fill="#F2B632" /></g><rect x={953} y={555} width={14} height={380} fill="#F2B632" /><g clipPath="url(#hgb)"><path d={`M760 930V${930 - q * 90}Q960 ${880 - q * 330} 1160 ${930 - q * 90}V930Z`} fill="#F2B632" />{range(18).map((i) => <Coin key={i} x={800 + (i * 67) % 330} y={925 - q * rnd("hg" + i, 20, 200)} s={0.55} spin={rnd("hs" + i, -1, 1)} />)}</g>
        <path d="M800 240Q810 420 900 500" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.6} /><Glints t={c[0] - 4} at={[[640, 330], [1290, 420], [1260, 800], [660, 760], [960, 90]]} s={1.5} />
        <Star who="young" x={420} y={990} s={1.35} feel="wow" look={0.8} pose={{ l: [30, 40], r: [84, 30] }} /></L><L d={0}><Embers n={30} v={0.6} /></L>
    </Stage>
  );
};
/** Nearly all of the fortune stands past sixty five. */
const Ages: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const ages = [11, 20, 30, 40, 50, 60, 70, 80, 90];
  const x = (a: number) => 200 + ((a - 11) / 79) * 1500;
  const grow = R(f, c[2] - 6, 56);
  const back = R(f, c[3] - 34, 30);
  const cam = kf(f, [0, c[2] - 10, c[2] + 40, c[3] - 34, c[3], dur], [260, 0, 200, 200, -380, -360]);
  return (
    <Stage z={kf(f, [0, c[2] - 10, c[2] + 44, c[3] - 34, c[3], dur], [1.3, 1.02, 1.0, 1.0, 1.45, 1.5])} x={cam} y={kf(f, [0, c[2], c[3] - 34, c[3]], [150, 72, 72, 230])}>
      <L d={0}><Sky c={["#22346F", "#7A6AA8", "#FFC79A"]} /></L><L d={0.1}><Glow x={1500} y={350} r={800} o={0.6} /></L><L d={0.4}><Hill y={840} amp={30} c="#5A5490" seed="ag" trees="round" tc="#4A4680" ts={0.4} /></L>
      <L><Paper d="M-500 900H2500V1700H-500Z" fill="#3F3A6E" lift={14} /><path d="M120 930H1800" stroke="#FFF3DC" strokeWidth={9} strokeLinecap="round" />
        {ages.map((a) => <g key={a}><circle cx={x(a)} cy={930} r={13} fill="#FFF3DC" /><T x={x(a)} y={980} size={42} fill="#FFF3DC">{a}</T></g>)}
        {range(30).map((i) => { const a = 13 + i * 2.65; const h = a < 65 ? 0.4 + (a / 65) ** 4 * 2.6 : (3 + ((a - 65) / 25) ** 1.5 * 34) * grow; return <Stack key={i} x={x(a)} y={915} n={h} s={0.62} />; })}
        <path d={`M${x(65)} 930V170`} stroke={RED} strokeWidth={8} strokeDasharray="6 18" strokeLinecap="round" opacity={R(f, c[2] - 20, 12)} /><g opacity={1 - back}><Tag t={c[2] - 18} x={x(65)} y={200} size={50} font="head" fill={RED} ink="#fff">Age 65</Tag>{f > c[2] + 24 ? <Tag t={c[2] + 24} x={690} y={360} size={62} font="head" fill={BRASS} sub="of about $84 billion">$80 billion came after</Tag> : null}</g>
        <Glow x={1600} y={620} r={620 * grow * (1 - back)} o={0.7} flicker />
        {f < c[3] - 30 ? <Person x={kf(f, [0, c[2] - 10, c[2] + 50], [980, 1130, 1130])} y={900} s={1.1} o={investor} mood="happy" look={0.8} pose={{ l: [20, 14], r: [40, 60], walk: f < c[2] - 10 ? 0.7 : 0 }} id="wb" /> : null}
        <g opacity={back}><Person x={x(11) + 90} y={905} s={1.25} o={{ ...boyA, hair: "#5B4636", glasses: false, top: RED }} mood="happy" look={0.6} pose={{ l: [20, 14], r: [90, 20] }} holdR={<g transform="translate(4 -34)"><Coin s={0.7} spin={f / 9} /></g>} id="wbb" /><Tag t={c[3]} x={x(11) + 330} y={640} size={50} font="hand">Bought his first shares at 11</Tag></g></L><L d={0}><Embers n={16} v={0.5} /></L>
    </Stage>
  );
};
const month = (y: number) => { const i = 0.08 / 12; return y <= 0 ? 0 : (300 * ((1 + i) ** (y * 12) - 1)) / i; };
const TwoTrees: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const y1 = kf(f, [c[4] + 20, c[5] + 34], [0, 40]);
  const re = f > c[6] - 40, y2 = kf(f, [c[6] - 26, c[7] - 4], [0, 40]);
  const v1 = month(re ? 40 : y1), v2 = month(y2 - 10);
  const tree = (x: number, v: number) => <><Glow x={x} y={600} r={200 + 560 * (v / 1.05e6)} o={0.5} /><Tree x={x} y={905} s={0.2 + 2.1 * Math.sqrt(v / 1.05e6)} c="#6FB070" />{range(20).map((i) => { const k = 0.2 + 2.1 * Math.sqrt(v / 1.05e6), e = Math.max(0, Math.min(1, (v / 1.05e6) * 22 - i)); return e > 0 ? <Coin key={i} x={x + rnd("ua" + i, -78, 78) * k} y={905 - rnd("ub" + i, 140, 262) * k} s={0.6 * e} spin={f / 18 + i} /> : null; })}</>;
  const money = (v: number) => (v > 999500 ? "$1 million" : `$${(Math.round(v / 1000) * 1000).toLocaleString("en-US")}`);
  const cloud = R(f, c[9] - 30, 24);
  return (
    <Stage z={kf(f, [0, c[4] + 20, c[5], dur], [1.35, 1.2, 1.0, 1.03])} x={kf(f, [0, c[5], c[6] - 40, c[6]], [-330, -330, -330, 0])} y={kf(f, [0, c[5]], [130, 0])}>
      <L d={0}><Sky c={[mix(MORNING[0], "#4A5A86", cloud), mix(MORNING[1], "#8A9AB8", cloud), MORNING[2]]} /></L><L d={0.08}><Sun x={960} y={190} r={80} rays /></L>{cloud > 0 ? <L d={0.3}><CloudBank y={-10 - (1 - cloud) * 300} c="#6A789E" lit="#C6D0E8" seed="tt" flip r={110} v={1.6} /></L> : null}<L d={0.4}><Hill y={800} amp={40} c="#A9D6B0" seed="t1" trees="round" tc="#7FBE8E" ts={0.35} /></L>
      <L><Hill y={890} amp={6} c="#8CC67C" seed="t2" grass />{tree(600, v1)}{re ? tree(1390, v2) : null}
        {f < c[4] + 40 ? <g transform={`translate(600 ${kf(f, [c[4] - 6, c[4] + 8], [560, 890])})`}><Coin s={1} spin={f / 6} /></g> : null}
        <Star who="young" x={200} y={960} s={1.15} feel="happy" look={0.8} pose={{ l: [20, 14], r: [f < c[5] ? 70 + osc(f, 20, 12) : 40, 30] }} />
        <Tag t={c[4] - 6} x={600} y={850} size={46}>{`Year ${Math.round(re ? 40 : y1)}`}</Tag>{re ? <Tag t={c[6] - 30} x={1390} y={850} size={46} fill={RED} ink="#fff">Ten years late</Tag> : null}
        {f > c[4] + 20 ? <Big t={c[4] + 20} x={re ? 600 : 960} y={150} size={re ? 92 : 124} fill="#FFE27A">{money(v1)}</Big> : null}{re && y2 > 10 ? <Big t={c[6] - 26} x={1390} y={150} size={92}>{money(v2)}</Big> : null}</L>
      {cloud > 0 ? <g opacity={cloud * 0.6} stroke="#CFE0F4" strokeWidth={4}>{range(46).map((i) => { const yy = (rnd("tr" + i, 0, 1080) + f * 24) % 1120; const xx = rnd("tq" + i, 0, 1980); return <path key={i} d={`M${xx} ${yy - 40}l-12 44`} />; })}</g> : <Drift kind="petal" c={["#FFB7C5", "#fff"]} n={16} />}
      <L d={0}><g opacity={R(f, c[4] + 34, 14)}><T x={960} y={38} size={34} fill="#1B1F3F">Example: $300 a month at an assumed 8% a year</T></g></L>
    </Stage>
  );
};

/* ================= 9. stay in the game ================= */
const Livermore: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const fall = R(f, c[4] - 6, 30, (t) => t * t);
  const n = kf(f, [c[1], c[1] + 20, c[2], c[2] + 12, c[3], c[3] + 14], [0, 6, 6, 12, 12, 19]);
  const wob = osc(f, 24, Math.max(0, n - 6) * 0.45);
  return (
    <Stage z={kf(f, [0, c[1], c[4], dur], [1.1, 1.0, 1.06, 1.12])} x={shake(f, c[4] + 12, 22)} y={kf(f, [0, c[1], c[3], c[4]], [60, 0, -10, 10])}>
      <L d={0.3}><rect x={-400} y={-300} width={2800} height={1700} fill="#3A2B4E" /></L><L d={0.4}><g transform="translate(1440 330)"><Paper d={rr(-300, -240, 600, 520, 12)} fill="#7B4A34" lift={12} dir={1} /><rect x={-274} y={-214} width={548} height={468} fill="#20285A" /><g transform="translate(-960 -480)"><svg x={686} y={266} width={548} height={468} viewBox="686 266 548 468"><City y={734} c="#38407A" seed="lv" h={340} lit={0.5} w={90} /></svg></g><path d="M0 -214V254M-274 20H274" stroke="#7B4A34" strokeWidth={14} /></g><Draw d="M120 220L260 300L330 250L450 420L560 390L700 610" t={c[1] - 10} len={26} stroke={RED} w={16} /></L>
      <L><Glow x={960} y={300} r={1000} o={0.55} flicker /><Paper d="M-200 850H2120V1300H-200Z" fill="#6B3F28" lift={16} dir={1} />
        <g transform={`translate(1010 850) rotate(${wob * (1 - fall)})`}>{range(Math.ceil(n)).map((i) => { const u = fall * (i / 19 + 0.25); return <g key={i} transform={`translate(${rnd("lx" + i, -8, 8) + u * rnd("lf" + i, -700, 700)} ${-i * 22 + u * i * 26 + u * u * 160}) rotate(${u * rnd("lr" + i, -300, 300)})`}><path d="M-92 -10V8A92 20 0 0 0 92 8V-10Z" fill="#B8812A" /><ellipse cy={-10} rx={92} ry={20} fill="#F2B632" stroke="#C98B1E" strokeWidth={4} /></g>; })}
          {n > 1 ? <g transform={`translate(0 ${-n * 22 - 16 + fall * (n * 22 + 30)}) rotate(${fall * 130}) translate(${fall * 160} 0)`}><Person s={0.72} o={trader} mood={fall > 0 ? "wow" : n > 12 ? "smug" : "happy"} look={0} pose={fall > 0 ? { l: [140, 10], r: [140, 10] } : { l: [44, -90], r: [130, 20] }} id="jl" /></g> : null}</g>
        <Tag t={c[1] - 6} x={400} y={690} size={54} font="head">Jesse Livermore</Tag>{fall > 0.4 ? <Big t={c[4] + 8} x={960} y={230} size={150} fill="#FF8A7A">All gone</Big> : null}
        {f < c[1] - 4 ? <g transform="translate(960 640)"><Lantern s={2.2} lit={0.55 + osc(f, 7, 0.35)} /><Glow x={0} y={130} r={420} o={0.6 + osc(f, 7, 0.2)} /></g> : null}</L><L d={0}><Embers n={14} /></L>
    </Stage>
  );
};
const Bridge: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const x = kf(f, [0, dur], [260, 1580]);
  const build = R(f, c[6] - 30, 40);
  return (
    <Stage z={kf(f, [0, dur], [1.12, 1.0])} x={kf(f, [0, dur], [-100, 40])} y={20}>
      <L d={0}><Sky c={["#3A5AA0", "#9CB8DE", "#FFE0B8"]} /></L><L d={0.1}><Sun x={1450} y={250} r={84} rays /></L><L d={0.3}><Paper d="M-600 820L-100 380L300 640L760 300L1150 640L1560 360L2500 820V1500H-600Z" fill="#7F93C4" lift={14} /></L><Haze y={760} c="#FFE0B8" o={0.6} /><L d={0.8}><Water y={930} a={10} sharp={0.3} n={3} c={["#4F8FB8", "#2B5F8A"]} /></L>
      <L><Paper d="M-400 640H330V1400H-400Z" fill="#6A7A5E" lift={12} /><Paper d="M1590 640H2400V1400H1590Z" fill="#6A7A5E" lift={12} />
        {[540, 960, 1380].map((p) => <Paper key={p} d={`M${p - 60 - build * 26} 1300V720H${p + 60 + build * 26}V1300Z`} fill="#A99CB0" lift={10} dir={1} />)}<path d="M330 760Q435 620 540 760Q750 560 960 760Q1170 560 1380 760Q1485 620 1590 760V640H330Z" fill="#B9ACBE" /><Paper d={rr(280, 612, 1360, 48 + build * 20, 8)} fill="#C9BECB" lift={10} dir={1} /><g fill="#8F8398" opacity={0.6}>{range(22).map((i) => <rect key={i} x={300 + i * 62} y={626} width={44} height={18} rx={4} />)}</g>
        <Carriage x={x} y={614} s={0.42} gold={0} velvet={false} run={x} cargo={<g><Bag x={-90} y={-168} s={0.9} /><Bag x={60} y={-168} s={0.9} /></g>} /><Star who="young" x={x + 160} y={614} s={0.44} feel="happy" look={0.9} pose={{ walk: 1.2, l: [70, 10] }} />
        <Tag t={c[5]} x={960} y={250} size={84} font="head" fill={BRASS} sub="built for far more than it carries">Room for error</Tag></L><L d={0}><Drift n={16} c={["#fff"]} /></L>
    </Stage>
  );
};
const Shelter: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const snap = R(f, c[8] + 12, 14), end = c[8] + 60;
  const jar = S(f, c[7] - 8, 11);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])} x={kf(f, [0, dur], [-40, 40])}>
      <Lamproom warm={0.95}><L>
        <g transform={`translate(420 ${890 - (1 - jar) * 500})`}><Glow x={0} y={-150} r={380} o={0.6} /><Paper d="M-150 0V-300Q-150 -346 -110 -352H110Q150 -346 150 -300V0Z" fill="#BFE0EC" lift={8} dir={1} />{range(24).map((i) => <Coin key={i} x={-100 + (i % 5) * 50 + (Math.floor(i / 5) % 2) * 10} y={-36 - Math.floor(i / 5) * 52} s={0.85} spin={rnd("sj" + i, -0.8, 0.8)} />)}<rect x={-134} y={-380} width={268} height={36} rx={10} fill="#8C5A3A" /><path d="M-116 -300V-50" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.55} /></g><Tag t={c[7]} x={350} y={440} size={42} font="head">Cash for winter</Tag>
        {f > c[8] - 26 ? <g transform={`translate(1510 ${890 - (1 - S(f, c[8] - 20, 11)) * 800})`}><g transform={`translate(${snap * 210} ${snap * snap * 60}) rotate(${snap * 40})`}><circle cy={-110} r={120} fill="#3B3148" /><path d="M-70 -170Q-40 -214 16 -214" stroke="#7A6E90" strokeWidth={14} strokeLinecap="round" fill="none" /><T y={-104} size={62} font="head" fill="#FFF3DC">DEBT</T></g><g transform={`translate(${-150 - snap * 90} -180) rotate(${-24 - snap * 40})`}><Chain n={4} /></g></g> : null}
        {f > c[8] + 10 ? <Check x={1700} y={420} t={c[8] + 18} s={1.5} no /> : null}<Burst x={1420} y={700} q={R(f, c[8] + 12, 24)} c="#7A6E90" n={12} />
        {f > end ? <><Glow x={960} y={560} r={620} o={0.7} flicker /><OpenBook x={960} y={600} s={0.95 * S(f, end, 12)} turn={((f - end) / 26) % 1}><path d="M-300 -130H-60M-300 -90H-60M-300 -50H-90" stroke="#6B5A78" strokeWidth={9} strokeLinecap="round" /><T x={-180} y={60} size={44} font="hand" fill={RED}>one mistake</T><T x={180} y={10} size={52} font="hand" max={10}>and the story goes on</T></OpenBook></> : <Star who="young" x={960} y={990} s={1.5} feel={f > c[8] ? "grit" : "happy"} look={f > c[8] - 20 ? 0.8 : -0.8} pose={f > c[8] - 20 ? { l: [30, 20], r: [92, 6] } : { l: [80, 20], r: [30, 20] }} />}
      </L></Lamproom>
    </Stage>
  );
};
/** The market as a fairground ride: the drop is the fee on the ticket. */
const Ride: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const pts: [number, number][] = [[-300, 700], [200, 640], [520, 330], [760, 380], [980, 790], [1180, 760], [1420, 420], [1660, 460], [1900, 240], [2400, 60]];
  const yAt = (x: number) => { let i = 0; while (i < pts.length - 2 && pts[i + 1][0] < x) i++; const [a, b] = [pts[i], pts[i + 1]]; const q = Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))); return a[1] + (b[1] - a[1]) * (q * q * (3 - 2 * q)); };
  let d = "M-300 700"; for (let x = -280; x <= 2400; x += 20) d += `L${x} ${yAt(x).toFixed(1)}`;
  const px = kf(f, [0, c[9] - 6, c[9] + 26, c[10] + 6, dur + 8], [420, 660, 960, 1120, 1960]);
  const slope = (Math.atan2(yAt(px + 20) - yAt(px - 20), 40) * 180) / Math.PI;
  const drop = f > c[9] - 8 && f < c[9] + 34;
  return (
    <Stage z={kf(f, [0, c[9], c[10], dur], [1.12, 1.26, 1.05, 1.0])} x={kf(f, [0, c[9] + 20, c[10], dur], [-180, 0, 0, 100])} y={drop ? osc(f, 5, 7) : 0}>
      <L d={0}><Sky c={["#2A2A6E", "#B5608E", "#FFC08A"]} /><Stars n={50} h={380} /></L><L d={0.2}><g transform="translate(1560 700)">{range(12).map((i) => <g key={i} transform={`rotate(${i * 30 + f * 0.4})`}><path d="M0 0V-300" stroke="#5A3A78" strokeWidth={9} /><circle cy={-300} r={26} fill={["#FFE27A", "#FF8FA3", "#8FD0FF"][i % 3]} /></g>)}<circle r={300} fill="none" stroke="#5A3A78" strokeWidth={12} /></g></L><Haze y={840} c="#FFC08A" o={0.5} /><L d={0.9}><Paper d="M-500 930H2500V1700H-500Z" fill="#4A2F64" lift={12} /></L>
      <L>{range(28).map((i) => { const x = -240 + i * 92; return <path key={i} d={`M${x} ${yAt(x) + 10}V960M${x} ${yAt(x) + 120}L${x + 92} ${yAt(x + 92) + 20}`} stroke="#F3E3C2" strokeWidth={8} opacity={0.55} />; })}<path d={d} stroke="#231a3b" strokeWidth={36} fill="none" strokeLinejoin="round" /><path d={d} stroke={BRASS} strokeWidth={16} fill="none" strokeLinejoin="round" />
        <g transform={`translate(${px} ${yAt(px) - 12}) rotate(${slope})`}><Star who="young" x={-10} y={26} s={0.92} feel={drop ? "wow" : f > c[10] ? "joy" : "happy"} look={0.6} wind={1} pose={{ l: [150, 8], r: [150, 8] }} shadow={false} /><Paper d="M-130 -90H130Q150 -40 120 -6H-120Q-150 -40 -130 -90Z" fill={RED} lift={9} dir={1} /><path d="M-128 -66H132" stroke={BRASS} strokeWidth={9} />{[-80, 80].map((q) => <circle key={q} cx={q} cy={0} r={24} fill="#231a3b" stroke="#E8E4DC" strokeWidth={6} />)}</g>
        {f > c[10] - 40 ? <g transform="translate(560 830)"><Pop t={c[10] - 40} x={0} y={0} r={-5}><Paper d="M-250 -100H250V-30A30 30 0 0 0 250 30V100H-250V30A30 30 0 0 0 -250 -30Z" fill="#FFF3DC" lift={14} dir={1} /><path d="M150 -90V90" stroke="#C9B48A" strokeWidth={6} strokeDasharray="4 14" /><T x={-50} y={-34} size={58} font="head" fill="#A79C90">A fine</T><Draw d="M-160 -34H60" t={c[10] - 16} len={9} stroke={RED} w={12} />{f > c[10] - 6 ? <T x={-50} y={44} size={74} font="head" fill="#2E9A66">A fee</T> : null}<g transform="translate(200 0) rotate(90)"><T size={34}>RIDE</T></g></Pop></g> : null}</L><L d={0}><Embers n={18} c="#FFE27A" /></L>
    </Stage>
  );
};

/* ================= 10. what you cannot see ================= */
const Blush: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const b = R(f, c[0] - 6, 18);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])}>
      <Lamproom><L><Star who="young" x={960} y={1430} s={2.6} feel={b > 0.4 ? "wow" : "calm"} look={0} pose={{ l: [36, 100], r: [36, 100] }} shadow={false} /><g opacity={b} fill="#E8402F"><circle cx={840} cy={650} r={54} opacity={0.45} /><circle cx={1080} cy={650} r={54} opacity={0.45} /></g>
        <g transform="translate(960 1010) scale(1 .8)"><Paper d="M0 -160Q-160 -230 -400 -190V170Q-160 130 0 200Q160 130 400 170V-190Q160 -230 0 -160Z" fill="#1F3F6E" lift={14} dir={1} /><path d="M0 -160V200" stroke="#142B4E" strokeWidth={12} /><T x={0} y={0} size={1}>.</T><rect x={-350} y={-150} width={300} height={280} rx={8} fill="none" stroke="#F6E7C5" strokeWidth={5} opacity={0.6} /><rect x={50} y={-150} width={300} height={280} rx={8} fill="none" stroke="#F6E7C5" strokeWidth={5} opacity={0.6} /></g></L></Lamproom>
    </Stage>
  );
};
const Hotel: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const x = kf(f, [0, c[2] + 4], [-500, 860]), fade = R(f, c[3] - 10, 20), dream = S(f, c[4] - 8, 12);
  return (
    <Stage z={kf(f, [0, c[2], c[4], dur], [1.0, 1.1, 1.06, 1.14])} x={kf(f, [0, c[2], c[4], dur], [-60, -40, 40, 60])} y={20}>
      <L d={0}><Sky c={["#141848", "#6A3F86", "#FF9A7A"]} /><Stars n={60} h={360} /></L><L d={0.3}><City y={800} c="#3A2F64" seed="la" h={380} lit={0.45} /></L>
      <L d={0.7}><Paper d="M250 900V170H1670V900Z" fill="#E8C7A0" lift={16} dir={1} />{range(4).map((r) => range(9).map((i) => <rect key={`${r}${i}`} x={310 + i * 150} y={300 + r * 120} width={84} height={74} rx={6} fill={rnd(`hw${r}${i}`) > 0.35 ? "#FFE3A0" : "#8A6A78"} />))}<Paper d={rr(620, 120, 680, 120, 18)} fill="#7A2F3E" lift={10} dir={1} /><T x={960} y={184} size={84} font="head" fill="#FFE27A">Grand Hotel</T><path d="M560 700H1360L1430 770H490Z" fill={RED} /></L><Glow x={960} y={700} r={1000} o={0.5} />
      <L d={0.95}><Paper d="M-500 890H2500V1700H-500Z" fill="#4A3B64" lift={12} /></L>
      <L>{[180, 1760].map((q) => <g key={q}><Paper d={`M${q - 60} 940L${q - 44} 850H${q + 44}L${q + 60} 940Z`} fill="#8A5433" lift={6} dir={1} /><circle cx={q} cy={790} r={76} fill="#4E8B57" /></g>)}
        <g transform={`translate(${x} 990)`}><g opacity={1 - fade * 0.82}><Person x={-190} y={-60} s={1.3} o={{ ...banker, style: "hat", hair: "#231a2b" }} mood="smug" pose={{ l: [44, -90], r: [130, 10] }} id="drv" /></g><Car x={0} y={0} s={1.75} kind="lux" c="#D8362E" go={x < 859 ? 5 : 0} /><Glints t={c[2]} at={[[-230, -150], [120, -220], [280, -120]]} s={1.3} /></g>
        <Person x={1510} y={1010} s={1.5} o={{ skin: "#E8B48C", hair: "#6B4A2E", style: "cap", extra: "#8E1F2E", top: "#8E1F2E", wear: "suit", tie: BRASS, legs: "#33264F" }} flip mood={dream > 0.4 ? "happy" : "wow"} look={0.8} pose={{ l: [20, 14], r: dream > 0.4 ? [30, 110] : [84, 20] }} id="val" />
        {f > c[3] ? <Tag t={c[3]} x={440} y={560} size={56} font="hand" out={c[4] - 10}>who?</Tag> : null}
        {dream > 0.02 ? <g transform={`translate(1180 285) scale(${dream})`}><g fill="#FFF8EA"><circle cx={170} cy={270} r={16} /><circle cx={130} cy={210} r={28} /><path d="M-330 60Q-400 -70 -270 -130Q-200 -240 -20 -200Q150 -260 260 -140Q390 -80 310 60Q180 150 0 116Q-190 150 -330 60Z" /></g><g transform="translate(-10 66)"><g transform="translate(-176 28) scale(.42)"><Person y={0} o={{ skin: "#E8B48C", hair: "#6B4A2E", style: "cap", extra: "#8E1F2E", top: "#8E1F2E", wear: "suit", tie: BRASS }} mood="smug" pose={{ r: [130, 10] }} id="val2" /></g><Car x={40} y={0} s={1} kind="lux" c="#D8362E" /></g></g> : null}</L>
    </Stage>
  );
};
/** The parade once more, as the crowd really saw it: a golden carriage with nobody in it. */
const Ghost: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = R(f, c[6] - 70, 34);
  const hollow = <path d="M-92 -188Q-96 -232 -62 -240Q-74 -290 -28 -292Q16 -290 6 -240Q40 -232 36 -188" fill={g > 0.5 ? "none" : "#C98B62"} stroke="#fff" strokeWidth={5} strokeDasharray="8 8" opacity={g} />;
  return (
    <Stage z={kf(f, [0, c[6] - 70, c[6], dur], [1.0, 1.05, 1.5, 1.8])} x={kf(f, [0, c[6] - 70, c[6], dur], [0, 0, -40, -46])} y={kf(f, [0, c[6] - 70, c[6], dur], [0, 0, 150, 185])}>
      <L d={0}><Sky c={[mix(DUSK[0], "#1A2048", g), mix(DUSK[1], "#4A4A78", g), mix(DUSK[2], "#8A8AA8", g)]} /></L><L d={0.4}><Water y={650} a={6} n={3} c={["#6A5C9E", "#3E3A78"]} /></L><L d={0.95}><Paper d="M-500 850H2500V1700H-500Z" fill={mix("#6F5480", "#4A4A6E", g)} lift={12} /></L>
      <L>{(["baker", "smith", "inn"] as const).map((w, i) => <Folk key={w} who={w} x={330 + i * 230 + (i === 2 ? 640 : 0)} y={900} s={1} feel="wow" look={i === 2 ? -0.8 : 0.8} pose={{ l: [60, 95], r: [60, 95] }} />)}<Folk who="smith" x={1640} y={905} s={1} feel="wow" look={-0.8} pose={{ l: [60, 95], r: [60, 95] }} />
        <Glow x={960} y={720} r={700} c="#FFD36B" o={0.6} /><Carriage x={940} y={985} s={1.4} lamps={1} inside={<g>{g < 0.98 ? <g opacity={1 - g}><Star who="young" x={-28} y={-85} s={0.54} feel={g > 0.1 ? "sad" : "smug"} look={0} shadow={false} pose={{ l: [20, 20], r: [20, 20] }} /></g> : null}{hollow}</g>} /><Glints at={[[690, 520], [900, 440], [1150, 620], [1060, 830]]} s={1.2} />
        {f < c[6] - 40 ? [[330, 660], [560, 660], [1430, 660], [1640, 660]].map(([x, y], i) => <Draw key={i} d={`M${x} ${y - 20}L${i < 2 ? 700 : 1160} ${620}`} t={c[5] - 10 + i * 5} len={14} stroke="#FFE27A" w={5} />) : null}</L><L d={0}><Embers n={16} v={0.4} /></L>
    </Stage>
  );
};
const Iceberg: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const down = kf(f, [0, c[8] - 14, c[8] + 34, dur], [-190, -170, 380, 430]);
  const g = R(f, c[8] + 6, 50);
  return (
    <Stage y={down} z={kf(f, [0, c[8], dur], [1.12, 1.0, 1.02])}>
      <L d={0}><g transform={`translate(0 ${-down * 0.4})`}><Sky c={["#1C2A66", "#6A7FC0", "#F0C0B0"]} /></g></L><L d={0.4}><Sun x={1500} y={150} r={80} /></L>
      <L><path d="M-500 500H2500V2300H-500Z" fill="#1B4A78" /><rect x={-500} y={900} width={3000} height={1400} fill="#102C54" opacity={0.6} />{range(5).map((i) => <Beam key={i} x={300 + i * 330} y={480} a={84 + i * 4 + osc(f, 160, 3, i / 5)} w={120} c="#A8E0EC" o={0.26} />)}
        <Paper d="M640 520L760 330L900 380L1010 250L1130 390L1270 520Z" fill="#EAF3FC" lift={12} dir={1} /><path d="M1010 250L1130 390L1270 520H1060Z" fill="#A9C4E4" opacity={0.6} /><Carriage x={900} y={390} s={0.52} lamps={1} /><Glints t={c[7]} at={[[790, 260], [930, 190], [1020, 300]]} s={1.1} />
        <Paper d="M560 520H1350L1500 760L1380 1080L1120 1330L900 1400L650 1230L470 900L450 700Z" fill="#7FB4DC" lift={18} dir={1} /><path d="M1350 520L1500 760L1380 1080L1120 1330L900 1400L1080 1000L1150 700Z" fill="#3F78A8" opacity={0.5} /><Glow x={960} y={930} r={760 * g} o={0.85} flicker />
        {range(60).map((i) => { const r = Math.floor(i / 10), e = S(f, c[8] + 6 + i * 0.7, 13); return e > 0 ? <Coin key={i} x={640 + (i % 10) * 66 + (r % 2) * 30 + r * 8} y={1130 - r * 62} s={0.95 * e} spin={rnd("ib" + i, -0.8, 0.8)} /> : null; })}
        <path d={`M-500 ${505 + osc(f, 60, 5)}Q-200 ${490} 100 505T700 505T1300 505T1900 505T2500 505V540H-500Z`} fill="#8FC4E4" opacity={0.85} />
        <Tag t={c[7]} x={430} y={330} size={84} font="head" fill={BRASS}>Rich</Tag><Tag t={c[8]} x={900} y={650} size={84} font="head" fill="#FFF3DC" sub="the money not spent">Wealth</Tag>
        {range(24).map((i) => { const q = (rnd("ic" + i) + (f * rnd("id" + i, 0.5, 1.2)) / 260) % 1; return <circle key={i} cx={rnd("ie" + i, 0, 1920)} cy={1500 - q * 960} r={rnd("ig" + i, 5, 16)} fill="none" stroke="#CFF1F8" strokeWidth={4} opacity={0.5} />; })}</L>
    </Stage>
  );
};
/** What she earned over what she needed, and the space in between, growing. */
const Gap: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const e = R(f, c[10] - 16, 24), n = R(f, c[10] + 10, 24), g = R(f, c[10] + 40, dur - c[10] - 40);
  const top = 760 - e * 440, low = 760 - n * 150;
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.1])} x={kf(f, [0, dur], [-30, 30])}>
      <L d={0}><Sky c={["#1B2A60", "#4E5C9E", "#E0A47A"]} /><Stars n={80} h={500} /></L><L d={0.4}><Hill y={840} amp={10} c="#3A4478" seed="gp" /></L>
      <L><Paper d="M-500 880H2500V1700H-500Z" fill="#5A5078" lift={12} /><Glow x={1230} y={560} r={560 * (0.3 + g)} o={0.7} flicker />
        <Paper d={`M880 760H1580V${low}H880Z`} fill="#5C86B8" lift={12} dir={1} /><g opacity={e}><path d={`M850 ${top}H1610`} stroke={BRASS} strokeWidth={16} strokeLinecap="round" /></g>
        <clipPath id="gapc"><rect x={880} y={top + 10} width={700} height={Math.max(0, low - top - 12)} /></clipPath>{n > 0.6 ? <g clipPath="url(#gapc)">{range(66).map((i) => { const r = Math.floor(i / 11), k = S(f, c[10] + 34 + i * 1.6, 13); return k > 0 ? <Coin key={i} x={920 + (i % 11) * 62 + (r % 2) * 20} y={low - 34 - r * 54 - (1 - k) * 400} s={0.85} spin={rnd("ga" + i, -0.8, 0.8)} /> : null; })}</g> : null}
        <Tag t={c[10] - 10} x={1230} y={top - 60} size={54} font="head" fill={BRASS}>What she earned</Tag>{n > 0.2 ? <g transform="translate(1230 690)"><T size={54} font="head" fill="#fff">What she needed</T></g> : null}
        <Folk who="sweep" x={480} y={985} s={1.7} feel="happy" look={0.8} pose={{ l: [36, 40], r: [30 + g * 70, 40] }} holdL={<g transform="translate(0 -30)"><Broom s={1} r={-5} /></g>} /></L><L d={0}><Embers n={20} /></L>
    </Stage>
  );
};
const Morning: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const rise = R(f, 0, dur);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.12])} x={kf(f, [0, dur], [-30, 30])}>
      <L d={0}><Sky c={["#4A6AB8", "#F0A890", "#FFE6A8"]} /></L><L d={0.1}><g transform={`translate(0 ${-rise * 230})`}><Glow x={1180} y={640} r={900} o={0.8} /><Sun x={1180} y={640} r={120} c="#FFE08A" rays /></g></L><L d={0.4}><Water y={690} a={6} n={4} gap={44} c={["#E09A8E", "#4E78A8"]} crest="#FFF0C8" /><Boat x={620} y={760} s={0.4} sail="#FFF6E0" /></L>
      <L><Paper d="M-500 900H2500V1700H-500Z" fill="#8A6A78" lift={14} /><rect x={-500} y={900} width={3000} height={24} fill="#B08E98" />
        <g transform="translate(900 960)"><Paper d="M-190 -30L-150 -250Q-140 -290 -100 -280L40 -70H240V-34H-170Z" fill="#C9643A" lift={10} dir={1} /><path d="M-150 -30V20M200 -30V20" stroke="#7B4A34" strokeWidth={20} /></g><g transform="translate(850 1010) rotate(-14)"><Folk who="sweep" s={1.25} feel="happy" look={0.7} pose={{ l: [150, 100], r: [36, 70] }} shadow={false} /></g>
        <g transform="translate(1300 930)"><Paper d="M-70 -80H70V0H-70Z" fill="#7B4A34" lift={6} dir={1} /><Paper d="M-34 -84V-140H30V-84Z" fill="#fff" lift={5} dir={1} /><path d="M30 -128q28 0 26 20t-26 18" stroke="#fff" strokeWidth={9} fill="none" />{range(3).map((i) => { const q = (f / 44 + i / 3) % 1; return <path key={i} d={`M${-16 + i * 16} ${-150 - q * 60}q10 -14 0 -26`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.7} />; })}</g><g transform="translate(360 930) rotate(12)"><Broom s={1.3} /></g>
        <Tag t={c[12] - 8} x={560} y={330} size={84} font="hand" r={-4}>Today is mine</Tag></L><L d={0}><Drift n={18} c={["#FFF6D8"]} /></L>
    </Stage>
  );
};

/* ================= 12. your turn ================= */
export const Point: React.FC<SceneP> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.14])}>
      <Lamproom warm={1.1}><L><Star who="ezra" x={820} y={1210} s={2.05} feel="happy" talk look={0} pose={{ l: [20, 8], r: [74, 56] }} shadow={false} holdR={<g transform="translate(20 -60) rotate(18)"><path d="M0 70V-90" stroke="#F2B632" strokeWidth={22} /><path d="M-11 70L0 104L11 70Z" fill="#F6E0B8" /><path d="M-4 92L0 104L4 92Z" fill="#231a2b" /><rect x={-11} y={-112} width={22} height={24} fill="#E8879A" /></g>} /><Star who="otto" x={1480} y={1010} s={1.05} feel="happy" look={-0.7} /><g transform="translate(320 330)"><path d="M0 -500V0" stroke="#8a5a2a" strokeWidth={6} /><Lantern s={1.6} /></g><Glow x={320} y={430} r={520} o={0.7} flicker /></L></Lamproom>
    </Stage>
  );
};
/** Four steps for a notebook page: the line, a small note and an icon. */
export type Steps = [string, string, React.ReactNode][];
const STEPS: Steps = [
  ["For me, enough is...", "one sentence", <g key="a"><Paper d="M-50 -40H50V26H0L-26 52V26H-50Z" fill="#7C52D9" lift={5} dir={1} /><path d="M-28 -16H28M-28 4H12" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>],
  ["How much did I keep?", "last month", <g key="b" transform="scale(.8)"><Coin s={1.3} /></g>],
  ["Send some on payday", "even a little", <g key="c"><Paper d={rr(-52, -44, 104, 92, 12)} fill="#fff" lift={5} dir={1} /><path d="M-52 -18V-32Q-52 -44 -40 -44H40Q52 -44 52 -32V-18Z" fill={RED} /><Coin y={18} s={0.6} /></g>],
  ["Fill the winter jar", "1, then 3, then 6 months", <g key="d" transform="translate(0 46)"><Paper d="M-44 0V-76Q-44 -90 -30 -90H30Q44 -90 44 -76V0Z" fill="#BFE0EC" lift={5} dir={1} /><Coin x={-16} y={-22} s={0.45} /><Coin x={18} y={-22} s={0.45} /><Coin x={0} y={-52} s={0.45} /></g>],
];
export const Notebook: React.FC<SceneP & { steps: Steps }> = ({ c, dur, steps }) => {
  const f = useCurrentFrame();
  const cur = f < c[2] - 8 ? 0 : f < c[3] - 8 ? 1 : f < c[4] - 8 ? 2 : 3;
  const y = [330, 510, 690, 870];
  return (
    <Stage z={kf(f, [0, c[2], c[3], c[4], dur], [1.16, 1.12, 1.12, 1.14, 1.04])} x={kf(f, [0, dur], [-30, 10])} y={kf(f, [0, c[2] - 8, c[2] + 12, c[3] - 8, c[3] + 12, c[4] - 8, c[4] + 12, dur], [-70, -70, -20, -20, 40, 40, 70, 10])}>
      <Wood c="#5E3A2A" /><L><Glow x={1650} y={200} r={1300} o={0.75} flicker /><g transform="rotate(-1.2 860 560)"><Paper d="M270 90H1480V1060H270Z" fill="#FFF9EA" lift={22} dir={1} /><path d="M430 90V1060" stroke="#F0B0A8" strokeWidth={5} />{range(6).map((i) => <path key={i} d={`M270 ${240 + i * 180 - 0}H1480`} stroke="#D8E3EE" strokeWidth={4} />)}<T x={900} y={170} size={92} font="hand" fill="#4A2A2E">This week</T>
        {steps.map(([a, b, art], i) => { const t = c[i + 1] - 2, w = R(f, t + 4, 26); return f > t ? <g key={a}><Pop t={t} x={350} y={y[i]} spin={-60}>{art}</Pop><clipPath id={`ps${i}`}><rect x={440} y={y[i] - 90} width={1040 * w} height={180} /></clipPath><g clipPath={`url(#ps${i})`}><T x={480} y={y[i] - 22} size={84} font="hand" anchor="start" fill="#33304E">{a}</T><T x={484} y={y[i] + 46} size={44} font="body" anchor="start" fill="#8A6A5E">{b}</T></g>{i < cur ? <Check x={1390} y={y[i]} t={c[i + 2] - 10} s={0.9} /> : null}</g> : null; })}</g>
        <g transform={`translate(${kf(f, [c[cur + 1], c[cur + 1] + 30], [480, 1120])} ${y[cur] + 10 + osc(f, 6, f < c[cur + 1] + 30 ? 7 : 0)}) rotate(36)`}><Paper d="M-16 -40H16V-420H-16Z" fill="#F2B632" lift={16} dir={1} /><path d="M-16 -40L0 6L16 -40Z" fill="#F6E0B8" /><path d="M-6 -12L0 6L6 -12Z" fill="#231a2b" /><rect x={-16} y={-454} width={32} height={36} fill="#E8879A" /></g><g transform="translate(1690 560)"><Star who="otto" y={440} s={0.95} feel="happy" look={-0.8} /></g></L><L d={0}><Embers n={14} /></L>
    </Stage>
  );
};
const Later: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const cut = R(f, c[5] - 2, 20), g = kf(f, [c[6] - 20, dur], [0.1, 1]);
  return (
    <Stage z={kf(f, [0, c[6], dur], [1.08, 1.0, 1.06])} x={kf(f, [0, c[6] - 30, c[6], dur], [-230, -200, 160, 190])}>
      <L d={0}><Sky c={MORNING} /></L><L d={0.08}><Sun x={1240} y={210} r={86} rays /></L><L d={0.4}><Hill y={780} amp={50} c="#A9D6B0" seed="l1" trees="round" tc="#7FBE8E" ts={0.4} /></L><L><Hill y={890} amp={6} c="#8CC67C" seed="l2" grass />
        {([-1, 1] as const).map((k) => <g key={k} transform={`translate(${380 + k * cut * 130} ${600 + cut * cut * 330}) rotate(${k * cut * 50})`} opacity={1 - Math.max(0, cut - 0.7) * 3.3}><clipPath id={`lt${k}`}><path d={k < 0 ? "M-300 -400H10L-14 -120L12 0L-10 130L10 400H-300Z" : "M300 -400H10L-14 -120L12 0L-10 130L10 400H300Z"} /></clipPath><g clipPath={`url(#lt${k})`}><Paperwork x={0} y={0} s={1.3} title="Expensive debt" rows={["Card: 24%", "Store: 29%"]} /></g></g>)}{cut > 0.3 ? <Check x={380} y={600} t={c[5] + 14} s={1.9} /> : null}
        <Star who="young" x={750} y={965} s={1.24} feel="happy" look={f > c[6] - 30 ? 0.9 : -0.8} pose={f > c[6] - 30 ? { l: [20, 14], r: [84, 14] } : { l: [92, 20], r: [20, 14] }} holdR={f > c[6] - 30 ? <g transform={`rotate(${20 + osc(f, 40, 6)}) scale(.72)`}><Paper d="M-50 -20H50V70Q0 86 -50 70Z" fill="#5C86B8" lift={6} dir={1} /><path d="M50 40L130 -20L140 -6L56 66Z" fill="#47709E" /><path d="M-50 0Q-100 10 -50 56" stroke="#47709E" strokeWidth={12} fill="none" /></g> : null} />{f > c[6] - 26 ? <Flow t={c[6] - 26} from={[900, 720]} to={[1230, 870]} arc={70} n={7} v={26} s={0.55} /> : null}
        <Glow x={1300} y={560} r={700 * g} o={0.5} /><Tree x={1300} y={905} s={0.4 + g * 1.9} c="#6FB070" />{range(16).map((i) => { const k = 0.4 + g * 1.9, e = Math.max(0, Math.min(1, g * 17 - i)); return e > 0 ? <Coin key={i} x={1300 + rnd("va" + i, -78, 78) * k} y={905 - rnd("vb" + i, 140, 262) * k} s={0.6 * e} spin={f / 18 + i} /> : null; })}<Tag t={c[7]} x={1640} y={870} size={48} font="head" sub="simple and cheap">Index funds</Tag></L><Drift kind="petal" c={["#FFB7C5", "#fff"]} n={14} />
    </Stage>
  );
};
const OneCoin: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const e = S(f, c[9] - 8, 11);
  return (
    <Stage z={kf(f, [0, c[9], dur], [1.0, 1.1, 1.24])} y={kf(f, [0, dur], [0, 40])}>
      <L d={0}><Sky c={NIGHT} /><Stars n={100} h={600} /></L><L d={0.4}><Hill y={820} amp={26} c="#2F3E72" seed="oc" trees="pine" tc="#24305E" ts={0.5} /></L><L d={0.9}><Hill y={930} amp={6} c="#C6D4F0" seed="od" /></L>
      <L><g transform="translate(960 930)"><Paper d="M-150 0V-300Q-150 -346 -110 -352H110Q150 -346 150 -300V0Z" fill="#BFE0EC" lift={10} dir={1} /><path d="M-114 -300V-50" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.6} /><g transform={`translate(0 ${-46 - (1 - e) * 760})`} opacity={e > 0.01 ? 1 : 0}><Coin s={1.25} spin={(1 - e) * 9} /></g><path d="M-160 -352H160" stroke="#8FB8CC" strokeWidth={12} strokeLinecap="round" /></g><Glow x={960} y={860} r={620 * e} o={0.85} flicker /><Glints t={c[9] + 6} at={[[770, 780], [1160, 740], [1110, 960]]} s={1.3} />
        <Star who="ezra" x={480} y={970} s={1.5} feel={e > 0.5 ? "happy" : "calm"} talk={f < dur - 20} look={0.8} pose={{ l: [20, 8], r: f > c[9] - 16 ? [100, 16] : [40, 40] }} /></L><L d={1.5}><Snow n={60} /></L>
    </Stage>
  );
};

/* ================= 13. three things to keep ================= */
const Three: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const it: [string, string, React.ReactNode][] = [["Behave well", "#FF9A8A", <Heart key="a" s={1.7} />], ["Stay in the game", "#8FD0FF", <g key="b" transform="translate(0 30) scale(.5)"><Boat x={0} y={0} sail="#FFF6E0" /></g>], ["Give it time", "#FFE27A", <g key="c" transform="translate(0 66)"><Tree x={0} y={0} s={0.56} c="#6FB070" /></g>]];
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.1])}>
      <L d={0}><Sky c={NIGHT} /><Stars n={140} h={900} /></L><L d={0.5}><Water y={860} a={7} n={3} c={["#31608E", "#12214A"]} /></L>
      <L>{it.map(([n, col, art], i) => { const e = S(f, c[2 + i] - 4, 11); return e > 0 ? <g key={n} transform={`translate(${430 + i * 530} ${440 + osc(f, 90, 12, i / 3)}) scale(${e})`}><path d="M0 -900V-170" stroke="#8a5a2a" strokeWidth={6} /><Glow x={0} y={0} r={430} c={col} o={0.7} flicker /><Paper d="M-150 -170H150L186 150H-186Z" fill="#27385F" lift={14} dir={1} /><path d="M-122 -142H122L150 122H-150Z" fill={light(col, 0.35)} opacity={0.92} />{art}<Paper d={rr(-200, 146, 400, 40, 12)} fill={BRASS} lift={6} dir={1} /><T y={262} size={62} font="head" fill="#FFF3DC">{n}</T></g> : null; })}</L><L d={0}><Embers n={30} c={GOLD} /></L>
    </Stage>
  );
};

const film: Film = {
  coach: (p) => <Cuts {...p} shots={[[0, Reveal], [p.c[4] - 44, Parade], [p.c[7] - 40, Purse]]} />,
  freeze: (p) => <Cuts {...p} shots={[[0, IceBay], [p.c[3] - 62, Burning], [p.c[4] - 26, Sale], [p.c[7] - 92, Memory], [p.c[8] - 74, Question]]} />,
  cta: SweepSigns,
  fireside: (p) => <Cuts {...p} shots={[[0, Fireside], [p.c[2] - 88, Balance], [p.c[4] - 34, TwoPages]]} />,
  twomen: (p) => <Cuts {...p} shots={[[0, GasStation], [p.c[2] - 14, Decades], [p.c[4] - 56, Mansion], [p.c[8] - 112, Gift]]} />,
  crazy: (p) => <Cuts {...p} shots={[[0, Stupid], [p.c[1] + 44, Keyhole], [p.c[2] - 28, TwoChildhoods], [p.c[4] - 20, ShopWindow], [p.c[6] + 8, School], [p.c[11] - 12, Humble]]} />,
  enough: (p) => <Cuts {...p} shots={[[0, PartyIsland], [p.c[2] - 66, TwoWriters], [p.c[4] - 18, EnoughMoon], [p.c[5] - 34, MovingLine], [p.c[7] - 24, Bet]]} />,
  time: (p) => <Cuts {...p} shots={[[0, Magic], [p.c[1] - 60, Ages], [p.c[4] - 78, TwoTrees]]} />,
  stay: (p) => <Cuts {...p} shots={[[0, Livermore], [p.c[5] - 24, Bridge], [p.c[7] - 22, Shelter], [p.c[9] - 44, Ride]]} />,
  hidden: (p) => <Cuts {...p} shots={[[0, Blush], [p.c[1] - 50, Hotel], [p.c[5] - 78, Ghost], [p.c[7] - 14, Iceberg], [p.c[10] - 116, Gap], [p.c[11] - 70, Morning]]} />,
  out: (p) => <Cuts {...p} shots={[[0, FishCart], [p.c[3] - 84, Lesson], [p.c[4] - 50, EnoughWall], [p.c[8] - 52, Fifth], [p.c[10] - 44, ThreeBoats], [p.c[12] - 76, SecondWinter], [p.c[13] - 34, Hearth]]} />,
  turn: (p) => <Cuts {...p} shots={[[0, Point], [p.c[1] - 14, (q) => <Notebook {...q} steps={STEPS} />], [p.c[5] - 60, Later], [p.c[8] - 150, OneCoin]]} />,
  close: (p) => <Cuts {...p} shots={[[0, GoldOff], [p.c[2] - 14, Three], [p.c[5] - 50, Night]]} />,
  thumb: () => (
    <Stage z={1.02}>
      <L d={0}><Sky c={["#131A44", "#3A4C8C", "#A9BBDD"]} /></L><L d={0.3}><Hill y={700} amp={60} c="#8FA2D0" seed="th" /></L>
      <L><Paper d="M-300 850Q700 800 2300 850V1400H-300Z" fill="#E6EDFA" lift={16} /><Glow x={560} y={760} r={900} c="#FFD36B" o={0.75} /><Carriage x={500} y={1010} s={1.75} snow lamps={1} /><Glints at={[[220, 520], [470, 420], [760, 600]]} s={1.6} />
        <Star who="young" x={1490} y={1440} s={2.7} feel="wow" look={-0.8} wind={1} pose={{ l: [112, 40], r: [112, 40] }} shadow={false} /><Big x={800} y={135} t={-99} size={182} max={20} fill="#FFE27A" world>Rich, then broke</Big></L><L d={1.6}><Snow n={70} s={1.3} /></L>
    </Stage>
  ),
};
export default film;
