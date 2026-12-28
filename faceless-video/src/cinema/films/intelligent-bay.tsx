import { useCurrentFrame } from "remotion";
import type { SceneP } from "../Film";
import { Lantern, Star } from "../cast";
import { Burst, Glints } from "../cuts";
import { Bolt, Crate, Gull, Lamp } from "../harbor";
import { Big, L, Paper, Pop, R, S, Stage, T, Tag, kf, mix, osc, range, rnd, rr } from "../lib";
import { CloudBank, Embers, Glow, Grade, Rain, flash, shake } from "../light";
import { Bag, Coin, Drift, Room, Stack } from "../props";
import { Folk, Villager } from "../villagers";
import { Bay, C3, DUSK, MORNING, RED } from "./psychology-bay";
import { Lamproom } from "./ezra";

/** The Intelligent Investor, Ezra's half: the harbour ferry, and the man who shouts prices. */
export const STORM: C3 = ["#1A2140", "#3B4A70", "#7F8CA8"];
export const GOOD = "#2E9A66", PLUM = "#7A3F8F", SUN = "#F2C14A";

/** Mr. Market's handbell. */
export const Bell: React.FC<{ s?: number; ring?: boolean }> = ({ s = 1, ring = true }) => {
  const f = useCurrentFrame();
  return <g transform={`scale(${s}) rotate(${ring ? osc(f, 7, 26) : 0})`}><rect x={-7} y={-46} width={14} height={50} rx={6} fill="#6B3F28" /><Paper d="M-14 -46Q-24 -92 -48 -108H48Q24 -92 14 -46Z" fill="#E9B44C" lift={4} dir={1} /><circle cx={ring ? osc(f, 7, 14, 0.3) : 0} cy={-108} r={10} fill="#8A5A1E" />{ring ? <g stroke="#FFE27A" strokeWidth={7} strokeLinecap="round" fill="none"><path d="M-70 -96Q-88 -116 -80 -140M70 -96Q88 -116 80 -140" /></g> : null}</g>;
};
/** The old harbour ferry, sitting on y. `load` people stand on deck, `gold` paints it, `low` sinks it. */
export const Ferry: React.FC<{ x: number; y: number; s?: number; gold?: number; load?: number; sad?: boolean; line?: boolean; quarter?: number; children?: React.ReactNode }> = ({ x, y, s = 1, gold = 0, load = 0, sad, line, quarter = 0, children }) => {
  const f = useCurrentFrame();
  const c = (a: string) => mix(a, "#F2B632", gold);
  return (
    <g transform={`translate(${x} ${y + osc(f, 90, 5)}) rotate(${osc(f, 120, sad ? 5 : 1.2)}) scale(${s})`}>
      {range(load).map((i) => <g key={i} transform={`translate(${-330 + (i * 640) / Math.max(1, load - 1)} ${-118 + (i % 2) * 8})`}><path d="M-22 0L-26 -56Q-22 -72 0 -72Q22 -72 26 -56L22 0Z" fill={["#8E5BA6", "#C8553D", "#3F7D8C", "#E0A83E", "#4E8B6B"][i % 5]} /><circle cy={-90} r={21} fill={["#EDB08C", "#8A5436", "#F0C3A0", "#B97F5C"][i % 4]} /><path d="M-22 -94Q-20 -118 0 -118Q20 -118 22 -94Q0 -104 -22 -94Z" fill={["#4A3428", "#22161A", "#B9B2AA", "#7A4526"][i % 4]} /></g>)}
      <Paper d={rr(-170, -250, 300, 150, 14)} fill={c("#F4E9D6")} lift={10} dir={1} /><Paper d="M-200 -248H160L140 -286H-176Z" fill={c("#3F7D8C")} lift={6} dir={1} />
      {range(4).map((i) => <rect key={i} x={-146 + i * 68} y={-222} width={46} height={56} rx={8} fill={gold > 0.5 ? "#FFF3C8" : "#BFE3EC"} />)}
      <Paper d="M150 -120V-360H214V-120Z" fill={c(RED)} lift={8} dir={1} /><rect x={150} y={-330} width={64} height={26} fill="#FFF3DC" />
      {sad ? null : range(4).map((i) => { const q = (f / 80 + i / 4) % 1; return <circle key={i} cx={182 - q * 190} cy={-380 - q * 130} r={18 + q * 34} fill="#fff" opacity={0.55 * (1 - q)} />; })}
      <path d="M-430 -128H430" stroke={c("#8A5433")} strokeWidth={10} />{range(15).map((i) => <path key={i} d={`M${-420 + i * 60} -128V-90`} stroke={c("#8A5433")} strokeWidth={8} />)}
      <Paper d="M-470 -100H470Q440 0 380 40H-380Q-440 0 -470 -100Z" fill={c("#A5432F")} lift={14} dir={1} /><path d="M-462 -74H462" stroke={gold > 0.5 ? "#FFF3C8" : "#FFF3DC"} strokeWidth={13} />{range(9).map((i) => <circle key={i} cx={-360 + i * 90} cy={-32} r={15} fill={gold > 0.5 ? "#FFF3C8" : "#1C2A55"} stroke="#E9B44C" strokeWidth={5} />)}
      {line ? <path d="M-430 8H430" stroke="#fff" strokeWidth={9} strokeDasharray="26 16" /> : null}
      {quarter ? range(4).map((i) => <g key={i} opacity={quarter}><path d={`M${-470 + i * 235} -100H${-235 + i * 235}V36H${-470 + i * 235}Z`} fill={i === 1 ? "#4FA3E0" : i === 2 ? SUN : "#fff"} opacity={i === 1 || i === 2 ? 0.62 : 0.1} /><path d={`M${-470 + i * 235} -104V40`} stroke="#fff" strokeWidth={6} strokeDasharray="14 12" /></g>) : null}
      {children}
    </g>
  );
};
/** A price on a big round token. */
export const Price: React.FC<{ x: number; y: number; t: number; n: string | number; s?: number; c?: string; ink?: string }> = ({ x, y, t, n, s = 1, c = SUN, ink = "#3E2350" }) => {
  const f = useCurrentFrame();
  return f < t ? null : <Pop t={t} x={x} y={y} r={-6 + osc(f, 50, 3)}><g transform={`scale(${s})`}><Paper d="M0 -120L30 -96L68 -100L82 -64L116 -46L108 -8L124 28L94 52L86 90L48 92L18 118L-14 96L-52 104L-72 70L-108 56L-104 18L-124 -14L-98 -42L-94 -80L-56 -86L-30 -114Z" fill={c} lift={10} dir={1} /><T size={String(n).length > 2 ? 96 : 118} font="head" fill={ink}>{n}</T></g></Pop>;
};
/** Ezra's front room, the door on the right. `open` swings it, `sky` is the weather outside. */
export const DoorRoom: React.FC<{ open?: number; sky?: C3; rain?: boolean; knock?: number; note?: number; children?: React.ReactNode; outside?: React.ReactNode; lamp?: number }> = ({ open = 0, sky = MORNING, rain, knock = 0, note = 0, children, outside, lamp = 0 }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Room wall="#6B567E" floor="#7A4F42" y={880} />
      <L d={0.8}><Paper d={rr(150, 250, 380, 380, 16)} fill="#7B4A34" lift={12} dir={1} /><rect x={176} y={276} width={328} height={328} fill={sky[1]} /><path d="M176 480H504V604H176Z" fill={mix("#3C7F9A", sky[0], 0.4)} />{rain ? <g stroke="#DDE8FA" strokeWidth={4} opacity={0.7}>{range(16).map((i) => { const y = (rnd("wr" + i, 0, 320) + f * 13) % 320; return <path key={i} d={`M${190 + rnd("wq" + i, 0, 300)} ${276 + y}l-8 ${Math.min(26, 320 - y)}`} />; })}</g> : null}<path d="M340 276V604M176 440H504" stroke="#7B4A34" strokeWidth={16} /><Paper d="M120 230H560L540 200H140Z" fill={RED} lift={6} dir={1} /></L>
      <L><clipPath id="doorway"><rect x={1130} y={250} width={460} height={632} /></clipPath><Paper d={rr(1096, 216, 528, 670, 14)} fill="#4F2F2A" lift={12} dir={1} />
        <g clipPath="url(#doorway)"><rect x={1130} y={250} width={460} height={400} fill={sky[0]} /><path d="M1130 480H1590V720H1130Z" fill={sky[1]} /><path d="M1130 640H1590V760H1130Z" fill={mix("#4FA3B8", sky[0], 0.4)} /><path d="M1130 750H1590V900H1130Z" fill={mix("#A9836E", sky[0], 0.3)} />{rain ? null : <circle cx={1500} cy={350} r={52} fill="#FFE08A" />}{outside}
          {rain ? <g stroke="#DDE8FA" strokeWidth={4} opacity={0.55}>{range(26).map((i) => { const y = (rnd("dr" + i, 0, 640) + f * 22) % 640; return <path key={i} d={`M${1130 + rnd("dq" + i, 0, 470)} ${240 + y}l-12 40`} />; })}</g> : null}</g>
        {open > 0.05 ? <Glow x={1360} y={600} r={620 * open} c={rain ? "#9FB4E0" : "#FFE0A0"} o={0.2} /> : null}
        <g transform={`translate(1130 0) scale(${1 - open * 0.86} 1) translate(-1130 0) translate(${knock ? osc(f, 3, 7 * knock) : 0} 0)`}><Paper d="M1130 250H1590V882H1130Z" fill="#8A4F33" lift={10} dir={1} />{range(5).map((i) => <path key={i} d={`M${1208 + i * 76} 256V876`} stroke="#6E3D28" strokeWidth={6} />)}<path d="M1140 350H1580M1140 780H1580" stroke="#4A4A63" strokeWidth={24} /><circle cx={1548} cy={580} r={20} fill="#E9B44C" />
          {note ? <g transform={`translate(1360 540) rotate(-3) scale(${note})`}><Paper d={rr(-120, -110, 240, 220, 6)} fill="#FFF3DC" lift={8} dir={1} /><T y={8} size={150} font="head" fill={GOOD}>60</T><circle cy={-92} r={11} fill="#4A4A63" /></g> : null}</g>
        <g transform="translate(800 250)"><path d="M0 -500V0" stroke="#8a5a2a" strokeWidth={6} /><Lantern s={1.15} lit={lamp} /></g>{lamp ? <Glow x={800} y={330} r={520 * lamp} o={0.75} flicker /> : null}
        {knock ? <g stroke="#FFE27A" strokeWidth={12} strokeLinecap="round">{[-34, 0, 34].map((a) => <path key={a} d="M0 -70V-110" transform={`translate(1360 470) rotate(${a})`} />)}</g> : null}{children}</L>
      <L d={0}><Embers n={10} v={0.4} s={0.7} /></L>
    </>
  );
};
const Market: React.FC<{ x: number; y: number; s?: number; glad?: boolean; talk?: boolean; look?: number; bell?: boolean; walk?: number; brolly?: boolean }> = ({ x, y, s = 1, glad = true, talk = true, look = -0.7, bell = true, walk, brolly }) => {
  const f = useCurrentFrame();
  return <Folk who="market" x={x} y={y - (glad && !walk ? Math.abs(osc(f, 26, 14)) : 0)} s={s} feel={glad ? "joy" : "sad"} look={look} talk={talk} pose={{ walk, l: glad ? [130 + osc(f, 16, 14), 10] : [30, 120], r: glad ? [120 + osc(f, 9, 12), 16] : brolly ? [40, 120] : [30, 126] }} holdR={brolly ? <g transform="translate(0 -20) rotate(8)"><path d="M0 40V-190" stroke="#4A3B45" strokeWidth={9} /><path d="M-130 -180Q-90 -290 10 -290Q110 -280 128 -190L80 -206L50 -180L6 -204L-40 -178L-80 -204Z" fill={RED} /><path d="M50 -286L70 -330M-40 -278L-10 -226" stroke="#4A3B45" strokeWidth={6} /></g> : bell && glad ? <Bell s={0.9} /> : null} />;
};
export { Market };

/* ================= 1. the man at the door ================= */
export const DoorStep: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const open = R(f, c[1] - 24, 16);
  const kn = f > c[0] - 8 && f < c[0] + 26 ? 1 : 0;
  return (
    <Stage z={kf(f, [0, c[0], c[1], dur], [1.0, 1.16, 1.06, 1.2])} x={kf(f, [0, c[0], c[1], dur], [-80, 240, 120, 180])} y={kf(f, [0, dur], [0, 20])}>
      <DoorRoom open={open} knock={kn || (f < 40 && f > 8 ? 0.7 : 0)} outside={open > 0.05 ? <g><Market x={1380} y={900} s={1.14} /></g> : null}>
        <Star who="young" x={720} y={1000} s={1.45} feel={f > c[0] - 8 ? "wow" : "calm"} look={0.9} pose={{ l: [40, 40], r: [40, 40] }} /></DoorRoom>
      <L><Price x={1010} y={420} t={c[1] - 2} n={60} s={1.1} /></L>
    </Stage>
  );
};
export const Quarters: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, c[2] - 8, 16);
  return (
    <Stage z={kf(f, [0, c[3], dur], [1.04, 1.1, 1.0])} x={kf(f, [0, dur], [-50, 50])}>
      <Bay sky={MORNING} town={0.75} lit={0.2} sun={[1500, 220]} quay={980} />
      <L><Ferry x={940} y={840} s={1.2} load={8} quarter={q} /><Tag t={c[2]} x={790} y={590} size={62} font="head" fill="#4FA3E0" ink="#fff">Mine</Tag><Tag t={c[2] + 26} x={1080} y={590} size={62} font="head" fill={SUN}>His</Tag>
        {[60, 58, 61].map((n, i) => <Price key={n} x={520 + i * 420} y={250} t={c[3] - 8 + i * 28} n={n} s={0.95} c={["#FFF3DC", "#BFE0EC", SUN][i]} />)}</L>
      <L d={1.2}><Gull x={kf(f, [0, dur], [200, 1100])} y={360} s={0.9} /></L>
    </Stage>
  );
};
const Street: React.FC<{ sky: C3; rain?: boolean; children?: React.ReactNode; lit?: number }> = ({ sky, rain, children, lit = 0 }) => (
  <>
    <Bay sky={sky} sun={[1180, rain ? 2400 : 250]} town={0.9} lit={rain ? 0.6 : 0.2} quay={850} ice={0} />
    {rain ? <><L d={0.2}><CloudBank y={90} c="#2B3558" lit="#5A6898" seed="im" flip r={170} v={1} /></L></> : null}
    <L><Paper d="M-300 900V330H420V900Z" fill={mix("#D9A58C", sky[0], rain ? 0.4 : 0)} lift={16} dir={1} /><Paper d="M-340 350L60 110L480 350Z" fill={mix("#7A4A5E", sky[0], rain ? 0.4 : 0)} lift={12} dir={1} /><Paper d="M170 900V560Q170 500 250 500Q330 500 330 560V900Z" fill="#8A4F33" lift={6} dir={1} /><circle cx={310} cy={720} r={11} fill="#E9B44C" /><rect x={-60} y={520} width={170} height={190} fill={lit ? "#FFD98A" : mix("#9FC6D8", sky[0], 0.4)} /><path d="M25 520V710M-60 610H110" stroke="#7B4A34" strokeWidth={12} />{lit ? <Glow x={25} y={620} r={380 * lit} o={0.8} flicker /> : null}{children}</L>
  </>
);
export const SunnyWeek: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = R(f, c[6] - 14, 26);
  return (
    <Stage z={kf(f, [0, c[5], dur], [1.02, 1.12, 1.06])} x={kf(f, [0, c[5], dur], [-70, 60, 120])}>
      <Street sky={["#3A8FD8", "#9ADCF0", "#FFF0B8"]}><Market x={1000} y={1000} s={1.55} look={-0.3} /><Star who="young" x={510} y={990} s={1.14} feel={f > c[5] ? "joy" : "happy"} look={0.9} pose={{ l: [24, 20], r: f > c[5] ? [120, 10] : [44, 60] }} />
        <Price x={1390} y={330} t={c[5] - 3} n={100} s={1.45} />
        {f > c[6] - 14 ? <Pop t={c[6] - 14} x={1420} y={700}><g fill="#FFF8EA"><circle cx={-230} cy={40} r={18} /><circle cx={-280} cy={70} r={11} /><path d="M-200 40Q-250 -60 -150 -100Q-90 -170 20 -140Q140 -170 190 -90Q270 -40 200 50Q100 110 0 84Q-120 110 -200 40Z" /></g><Ferry x={0} y={40} s={0.34} gold={g} /></Pop> : null}<Glints t={c[5]} at={[[1250, 230], [1530, 260], [1420, 470]]} s={1.2} />
      </Street>
      {f > c[5] ? <L d={0}>{range(26).map((i) => { const y = ((rnd("sw" + i, 0, 1000) + (f - c[5]) * rnd("sv" + i, 6, 11)) % 1160) - 50; return <Coin key={i} x={rnd("sx" + i, 40, 1880)} y={y} s={rnd("ss" + i, 0.3, 0.6)} spin={f / 8 + i} />; })}</L> : <Drift kind="petal" c={["#FFB7C5", "#fff"]} n={20} />}
    </Stage>
  );
};
export const BuyHigh: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, c[8] - 26, 24);
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.2])} x={kf(f, [0, dur], [20, 0])} y={20}>
      <Bay sky={DUSK} town={0.8} lit={0.6} sun={[960, 330]} />
      <L><Star who="young" x={560} y={985} s={1.5} feel={q > 0.9 ? "joy" : "happy"} look={0.8} pose={{ l: [30, 20], r: q > 0.9 ? [80, 60] : [84, 4] }} /><Market x={1380} y={985} s={1.5} look={-0.8} bell={false} />
        <g transform={`translate(${780 + q * 420} ${690 - Math.sin(q * Math.PI) * 220})`}><Bag s={1.7} /></g><g transform={`translate(${1190 - q * 410} ${640 + Math.sin(q * Math.PI) * 150}) rotate(${-8 + q * 14})`}><Paper d={rr(-90, -60, 180, 120, 6)} fill="#FFF3DC" lift={8} dir={1} /><T y={-14} size={34} font="head">Ferry</T><T y={24} size={46} font="head" fill={RED}>1/4</T></g>
        <Tag t={c[7]} x={560} y={215} size={54} font="hand" fill="#FFF3DC" r={-5}>borrowed coins</Tag><Price x={960} y={330} t={c[8] - 20} n={100} s={1.1} /><Burst x={960} y={640} q={R(f, c[8], 28)} c="#FFE27A" n={16} /></L><L d={0}><Embers n={16} /></L>
    </Stage>
  );
};

/* ================= 2. nine days of rain ================= */
export const NineDays: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const l = Math.max(flash(f, c[0]), flash(f, c[1]));
  return (
    <Stage z={kf(f, [0, c[1], c[3], dur], [1.0, 1.14, 1.06, 1.16])} x={kf(f, [0, c[1], dur], [-80, 80, 110]) + shake(f, c[1], 9)} y={shake(f, c[0], 7)}>
      <Street sky={STORM} rain><Market x={1010} y={1000} s={1.55} glad={false} brolly look={-0.6} />{f > c[0] - 4 && f < c[0] + 12 ? <Bolt x={1420} y={60} s={1.1} o={1} /> : null}
        <Star who="young" x={510} y={990} s={1.14} feel="worry" look={0.9} pose={{ l: [40, 100], r: [40, 100] }} />
        {f > c[2] - 20 && f < c[3] - 10 ? <Pop t={c[2] - 20} x={1430} y={430}><g fill="#DDE3F0"><circle cx={-190} cy={130} r={20} /><circle cx={-230} cy={170} r={12} /><path d="M-220 50Q-270 -70 -160 -110Q-90 -190 30 -150Q150 -190 210 -100Q290 -40 210 60Q100 120 0 94Q-130 120 -220 50Z" /></g><g transform={`rotate(${16 + R(f, c[2] - 6, 30) * 22})`}><Ferry x={0} y={30 + R(f, c[2] - 6, 30) * 30} s={0.34} sad /></g><path d="M-200 50Q-130 26 -60 50T80 50T214 50Q120 116 0 92Q-130 116 -200 50Z" fill="#4E6E9C" /></Pop> : null}
        <Price x={1420} y={400} t={c[3] - 3} n={20} s={1.4} c="#7F8CA8" ink="#1C2340" />
      </Street><L d={0}><Rain v={1.1} o={0.6} /></L><Grade c="#FFFFFF" o={l * 0.4} blend="screen" />
    </Stage>
  );
};
export const SellLow: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, c[4] - 12, 24);
  return (
    <Stage z={kf(f, [0, dur], [1.08, 1.24])} y={20}>
      <Bay sky={STORM} town={0.8} lit={0.7} sun={[1700, 2400]} /><L d={0.2}><CloudBank y={90} c="#2B3558" lit="#5A6898" seed="il" flip r={170} v={1} /></L>
      <L><Star who="young" x={560} y={985} s={1.5} feel={q > 0.8 ? "sad" : "worry"} look={0.8} pose={{ l: [30, 20], r: q > 0.8 ? [50, 60] : [84, 4] }} /><Market x={1380} y={985} s={1.5} look={-0.8} glad={false} bell={false} />
        {range(2).map((i) => <g key={i} transform={`translate(${790 + q * 400 + i * 24} ${650 - Math.sin(q * Math.PI) * 170 + i * 20}) rotate(${-10 + i * 12})`}><Paper d={rr(-90, -60, 180, 120, 6)} fill="#FFF3DC" lift={8} dir={1} /><T y={-14} size={34} font="head">Ferry</T><T y={24} size={46} font="head" fill={RED}>1/4</T></g>)}
        {q > 0.1 ? <><Coin x={1190 - q * 380} y={760 + Math.sin(q * Math.PI) * 80} s={0.9} spin={f / 7} /><Coin x={1150 - q * 380} y={790 + Math.sin(q * Math.PI) * 80} s={0.9} spin={f / 8} /></> : null}
        <Price x={960} y={330} t={c[4] + 2} n={20} s={1.1} c="#7F8CA8" ink="#1C2340" /></L><L d={0}><Rain v={1} o={0.6} /></L>
    </Stage>
  );
};
export const SameFerry: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, c[6], c[7], dur], [1.16, 1.0, 1.05, 1.1])} x={kf(f, [0, c[6], dur], [-200, 40, 60])}>
      <Bay sky={["#6E9CD0", "#C9DDEC", "#FFEBC8"]} town={0.75} lit={0.1} sun={[1480, 230]} quay={930} />
      <L d={0.7}><Lamp x={150} y={960} s={0.9} lit={0} /></L>
      <L><Ferry x={1130} y={850} s={1.15} load={8} />
        <Star who="young" x={kf(f, [0, c[5] + 24], [120, 420])} y={1010} s={1.4} feel={f > c[6] - 10 ? "wow" : "sad"} look={0.9} pose={{ walk: f < c[5] + 24 ? 1 : 0, l: f > c[6] - 10 ? [60, 90] : [16, 8], r: f > c[6] - 10 ? [60, 90] : [16, 8] }} />
        {(["baker", "inn"] as Villager[]).map((w, i) => { const x = kf(f, [c[7] - 30 + i * 10, dur + 20], [1980 + i * 170, 1500 + i * 190]); return <Folk key={w} who={w} x={x} y={1010} s={0.95} flip feel="happy" look={0.8} pose={{ walk: 1.1, l: [20, 20], r: [50, 40] }} />; })}
        <Tag t={c[6]} x={1080} y={455} size={52} font="head">The same boat</Tag><Tag t={c[7]} x={1080} y={335} size={52} font="head" r={3} fill="#BFE0EC">The same passengers</Tag><Tag t={c[7] + 44} x={1080} y={215} size={52} font="head" fill={SUN}>The same coins</Tag></L>
      <L d={1.2}><Gull x={kf(f, [0, dur], [1500, 500])} y={240} s={0.9} /></L>
    </Stage>
  );
};
/** One ferry, two moods, and the question. */
export const Moods: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const ask = f > c[9] - 10;
  return (
    <Stage z={kf(f, [0, c[9], dur], [1.0, 1.06, 1.16])}>
      <clipPath id="sunside"><path d="M-200 -200H1010L910 1300H-200Z" /></clipPath><clipPath id="rainside"><path d="M1010 -200H2300V1300H910Z" /></clipPath>
      <g clipPath="url(#rainside)"><Bay sky={STORM} town={0.8} lit={0.6} sun={[1700, 2400]} quay={1010} /><L d={0}><Rain o={0.6} /></L></g><g clipPath="url(#sunside)"><Bay sky={["#3A8FD8", "#9ADCF0", "#FFF0B8"]} town={0.8} lit={0.1} sun={[300, 230]} quay={1010} /></g>
      <L><path d="M1010 -200L910 1300" stroke="#FFF3DC" strokeWidth={16} /><Ferry x={960} y={960} s={0.86} load={7} />
        <Market x={430} y={920} s={1.5} look={0.6} talk={!ask} /><Market x={1500} y={920} s={1.5} look={-0.6} glad={false} talk={!ask} brolly />
        <Price x={690} y={260} t={4} n={100} s={0.9} /><Price x={1230} y={260} t={12} n={20} s={0.9} c="#7F8CA8" ink="#1C2340" />{ask ? <Big t={c[9] - 8} x={960} y={470} size={210} fill="#FFE27A">Who?</Big> : null}</L>
    </Stage>
  );
};

/* ================= 3. the reminder, shouted ================= */
const ICON: React.ReactNode[] = [
  <path key="l" d="M-46 -6H-20V40H-46ZM-12 36V-4L10 -48Q28 -48 24 -26L18 -8H44Q56 -4 50 10L40 36Q36 42 26 42H4Z" fill="#fff" />,
  <path key="c" d="M-50 -36H50V24H-4L-32 52V24H-50Z" fill="#fff" />,
  <path key="s" d="M-50 40Q-48 -14 6 -18V-48L56 -2L6 44V14Q-28 14 -50 40Z" fill="#fff" />,
  <path key="b" d="M0 -52Q36 -48 36 -6Q36 18 50 30H-50Q-36 18 -36 -6Q-36 -48 0 -52ZM-14 38H14Q10 54 0 54Q-10 54 -14 38Z" fill="#fff" />,
];
export const Shouted: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const X = [740, 1010, 1300, 1660], Y = [300, 570, 300, 560];
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.07])}>
      <Bay sky={["#3A8FD8", "#9ADCF0", "#FFF0B8"]} town={0.8} lit={0.1} sun={[960, 230]} quay={850} />
      <L><Market x={260} y={1010} s={1.75} look={0.7} talk={f < c[5] - 30} />
        {X.map((x, i) => { const e = S(f, c[i + 1] - 3, 10), col = [RED, "#16808A", "#7C52D9", "#E0932A"][i]; return e > 0 ? (
          <g key={x} transform={`translate(${330 + (x - 330) * Math.min(1, e)} ${620 + (Y[i] - 620) * Math.min(1, e) + osc(f, 70, 9, i / 4)}) scale(${e}) rotate(${[-5, 4, -3, 4][i]})`}><Glow x={0} y={0} r={270} c={col} o={0.5} /><Paper d="M-150 -120H150Q176 -120 176 -94V74Q176 100 150 100H-70L-130 160L-116 100H-150Q-176 100 -176 74V-94Q-176 -120 -150 -120Z" fill={col} lift={14} dir={1} /><g transform={`translate(0 -36) scale(1.35) rotate(${i === 3 ? osc(f, 9, 14) * Math.exp(-Math.max(0, f - c[4]) / 26) : 0})`}>{ICON[i]}</g><T y={62} size={52} font="head" fill="#fff">{["Like", "Comment", "Share", "Subscribe"][i]}</T><Burst x={0} y={0} q={R(f, c[i + 1], 26)} n={14} s={0.8} /></g>) : null; })}
        {f > c[5] - 6 ? <Pop t={c[5] - 6} x={1080} y={850} r={-4}><Paper d={rr(-240, -70, 480, 140, 70)} fill={SUN} lift={12} dir={1} /><T size={86} font="head" fill="#3E2350">Free!</T></Pop> : null}
      </L><Drift kind="petal" c={["#FFB7C5", "#fff"]} n={16} />
    </Stage>
  );
};

/* ================= 11. how he answered the door ================= */
export const Counting: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.floor((f - c[1] + 6) / 7));
  return (
    <Stage z={kf(f, [0, c[1], c[2], dur], [1.02, 1.08, 1.12, 1.16])} x={kf(f, [0, c[1], dur], [60, 0, -40])}>
      <Bay sky={["#4C7CC0", "#A9D0E8", "#FFE6C0"]} town={0.75} lit={0.1} sun={[1450, 230]} quay={930} />
      <L><Ferry x={1230} y={850} s={1.0} load={Math.max(2, Math.min(8, n))} /><Crate x={420} y={1000} s={1.2} /><Star who="young" x={420} y={905} s={1.3} feel="happy" look={0.8} pose={{ l: [60, 100], r: [64, 40 + osc(f, 9, 10)] }} />
        <g transform="translate(850 280)"><Paper d={rr(-210, -170, 420, 330, 10)} fill="#FFF9EA" lift={14} dir={1} /><T y={-124} size={48} font="hand" fill="#7A3E2E">Passengers</T>{range(Math.min(25, n)).map((i) => <path key={i} d={i % 5 === 4 ? "M-74 14L8 -36" : "M0 -40V20"} transform={`translate(${-140 + Math.floor(i / 5) % 3 * 120 + (i % 5 === 4 ? 66 : (i % 5) * 18)} ${-40 + Math.floor(i / 15) * 100})`} stroke="#33304E" strokeWidth={7} strokeLinecap="round" />)}</g>
        {f > c[2] - 10 ? <Pop t={c[2] - 10} x={680} y={930}><Paper d="M-110 0V-110H110V0Z" fill="#9C5F35" lift={8} dir={1} /><rect x={-60} y={-98} width={120} height={12} fill="#3a2018" /><T y={-44} size={44} font="head" fill="#FFF3DC">Fares</T></Pop> : null}{f > c[2] ? range(6).map((i) => { const q = ((f - c[2]) / 26 + i / 6) % 1; return <Coin key={i} x={680} y={560 + q * 270} s={0.7 * (1 - Math.max(0, q - 0.85) * 5)} spin={f / 7 + i} />; }) : null}</L>
    </Stage>
  );
};
export const NailIt: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const n = S(f, c[3] - 4, 10), hit = c[4] - 26;
  const k = f > hit && f < hit + 40 ? Math.abs(osc(f - hit, 26, 1)) : 0;
  return (
    <Stage z={kf(f, [0, c[4], dur], [1.1, 1.24, 1.36])} x={kf(f, [0, dur], [160, 260])} y={kf(f, [0, dur], [0, 20]) + (k > 0.95 ? 8 : 0)}>
      <DoorRoom note={n} lamp={0}><Star who="young" x={920} y={1000} s={1.45} feel="grit" look={0.9} pose={{ l: [24, 20], r: [90 + k * 30, 40 + k * 20] }} holdR={<g transform={`rotate(${70 - k * 40})`}><rect x={-8} y={-90} width={16} height={110} rx={6} fill="#C98B5E" /><Paper d={rr(-44, -122, 88, 44, 8)} fill="#5A5F7A" lift={4} dir={1} /></g>} />{k < 0.2 && f > hit + 6 ? <Burst x={1360} y={440} q={R(f, hit + 6, 20)} c="#FFE27A" n={9} s={0.5} /> : null}</DoorRoom>
    </Stage>
  );
};
export const SunnyDoor: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const bye = f > c[6] - 4, open = R(f, 4, 12) * (1 - R(f, c[6] + 26, 14));
  return (
    <Stage z={kf(f, [0, c[6], dur], [1.06, 1.16, 1.2])} x={kf(f, [0, dur], [100, 170])} y={10}>
      <DoorRoom open={open} knock={f < 6 ? 1 : 0} note={0} outside={<Market x={1390} y={900} s={1.14} />}><Star who="young" x={760} y={1000} s={1.45} feel={bye ? "happy" : "calm"} look={0.9} talk={bye} pose={{ l: [30, 20], r: bye ? [140 + osc(f, 14, 14), 10] : [30, 110] }} />
        <g transform="translate(560 420) rotate(-3)"><Paper d={rr(-100, -92, 200, 184, 6)} fill="#FFF3DC" lift={8} dir={1} /><T y={6} size={124} font="head" fill={GOOD}>60</T></g></DoorRoom>
      <L><Price x={1010} y={380} t={c[5] - 2} n={100} s={1.15} />{bye ? <Tag t={c[6]} x={820} y={250} size={58} font="hand">Good morning!</Tag> : null}</L>
    </Stage>
  );
};
export const RainyDoor: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const gap = R(f, c[9] - 10, 20), buy = f > c[10] - 4;
  return (
    <Stage z={kf(f, [0, c[8], c[9], dur], [1.04, 1.16, 1.06, 1.16])} x={kf(f, [0, dur], [100, 140])} y={10 + shake(f, c[7], 6)}>
      <DoorRoom open={R(f, c[7] + 4, 14)} sky={STORM} rain knock={f < c[7] + 4 ? 1 : 0} outside={<Market x={1390} y={900} s={1.36} glad={false} />}><Star who="young" x={760} y={1000} s={1.45} feel={buy ? "joy" : f > c[9] - 10 ? "smug" : "calm"} look={0.9} pose={{ l: [30, 20], r: buy ? [84, 6] : [30, 110] }} holdR={buy ? <Bag s={0.9} /> : null} />
        <g transform="translate(420 760)"><path d={`M0 0V${-kf(f, [c[9] - 40, c[9] - 20], [0, 420])}`} stroke={GOOD} strokeWidth={86} opacity={0.95} /><path d="M160 0V-140" stroke="#7F8CA8" strokeWidth={86 * R(f, c[8], 12)} />{gap > 0 ? <g opacity={gap}><path d="M160 -150V-420" stroke="#FFE27A" strokeWidth={86} opacity={0.6} /></g> : null}{f > c[9] - 30 ? <T y={-370} size={64} font="head" fill="#fff">60</T> : null}{f > c[8] + 6 ? <T x={160} y={-90} size={64} font="head" fill="#fff">20</T> : null}</g></DoorRoom>
      <L><Price x={1010} y={380} t={c[8] - 2} n={20} s={1.15} c="#7F8CA8" ink="#1C2340" />{gap > 0.4 ? <Tag t={c[9]} x={640} y={230} size={64} font="head" fill={SUN}>Margin of safety</Tag> : null}</L><Grade c="#FFFFFF" o={flash(f, c[7]) * 0.35} blend="screen" />
    </Stage>
  );
};
export const LitWindow: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const e = S(f, c[11] - 2, 14);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.26])} x={kf(f, [0, dur], [0, -150])} y={kf(f, [0, dur], [0, 50])}>
      <Street sky={["#161D40", "#33426E", "#6E7FA8"]} rain lit={e}><g transform="translate(25 545) scale(.62)"><Lantern s={1.2} lit={e} /></g><Ferry x={1230} y={830} s={0.62} load={0}>{e > 0.3 ? <Glow x={0} y={-180} r={420} o={0.7 * e} /> : null}</Ferry><Tag t={c[11] + 14} x={1230} y={420} size={56} font="head" fill={SUN}>Half the ferry</Tag></Street><L d={0}><Rain v={0.8} o={0.4} /></L>
    </Stage>
  );
};
export const Tea: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.18])}>
      <Lamproom warm={1.1}><L><Star who="ezra" x={560} y={990} s={1.5} feel="happy" look={0.8} pose={{ l: [20, 10], r: [70, 40] }} holdR={<g transform="translate(6 -10) rotate(14)"><Paper d="M-50 -60H50Q66 0 40 26H-40Q-66 0 -50 -60Z" fill="#5C86B8" lift={5} dir={1} /><path d="M46 -30L86 -58" stroke="#5C86B8" strokeWidth={16} /><path d="M-52 -40q-36 4 -20 44" stroke="#5C86B8" strokeWidth={12} fill="none" /></g>} />
        <Folk who="market" x={1380} y={990} s={1.45} feel={f % 90 > 60 ? "joy" : "calm"} look={-0.8} talk pose={{ l: [84, 10], r: [30, 30] }} holdL={<g transform="translate(0 -14)"><Paper d="M-30 -30H30V14Q0 26 -30 14Z" fill="#fff" lift={4} dir={1} /></g>} /><Star who="otto" x={1720} y={1010} s={0.8} feel="happy" look={-0.7} />
        <Paper d={rr(800, 800, 360, 30, 10)} fill="#A5653F" lift={10} dir={1} /><path d="M850 830V1060M1110 830V1060" stroke="#7B4A34" strokeWidth={24} /><g transform="translate(900 796)"><Stack x={0} y={0} n={6} s={0.7} /></g><g transform="translate(1040 790)"><Paper d="M-30 -36H30V8H-30Z" fill="#fff" lift={4} dir={1} />{range(3).map((i) => { const q = (f / 44 + i / 3) % 1; return <path key={i} d={`M${-14 + i * 14} ${-46 - q * 50}q8 -12 0 -24`} stroke="#fff" strokeWidth={5} fill="none" opacity={Math.sin(q * Math.PI) * 0.7} />; })}</g></L></Lamproom>
    </Stage>
  );
};
