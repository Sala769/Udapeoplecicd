import { useCurrentFrame } from "remotion";
import type { Film } from ".";
import type { SceneP } from "../Film";
import { Lantern, Star } from "../cast";
import { Burst, Cuts, Glints } from "../cuts";
import { Boat, Water } from "../harbor";
import { Big, Check, L, Paper, Pop, R, S, Stage, T, Tag, kf, mix, osc, range, rnd, rr } from "../lib";
import { CloudBank, Embers, Glow, Rain, shake } from "../light";
import { Outfit, Person } from "../people";
import { Bag, Book, Bucket, City, Coin, Drift, Flow, Hill, Room, Sky, Stack, Stars, Sun } from "../props";
import { AutumnEmpty, BuyAll, Clerk, DAY, EveryBoat, Finch, FinchIntro, FreeBill, Mine, QuietLife, Sailer, ShortTalk, Silver, Socks, SpringPick, TEAL, TakeTwo, TwoPiles, Wonder, Yacht, YachtReveal } from "./commonsense-bay";
import { Lamproom } from "./ezra";
import { GOOD, PLUM, STORM, SUN } from "./intelligent-bay";
import { Notebook, Point, Steps, Wood } from "./psychology";
import { BRASS, DUSK, Night, RED } from "./psychology-bay";

/** The Little Book of Common Sense Investing, told by Ezra. The boats and Mr. Finch are in commonsense-bay.tsx. */
const bogle: Outfit = { skin: "#EDBE9A", hair: "#6A5648", style: "part", top: "#2E3F66", wear: "suit", tie: RED, legs: "#3A3D58" };
const uncle: Outfit = { skin: "#E8B48C", hair: "#EDE8E0", style: "bald", top: "#6B4A2E", wear: "vest", legs: "#4A3B45", beard: true, old: true };
const KIN: Outfit[] = [
  { skin: "#E8B48C", hair: "#4A3428", style: "bun", top: "#A8436A", wear: "dress" },
  { skin: "#8A5436", hair: "#22161A", style: "short", top: "#3E86C8", wear: "sweater", legs: "#3A3D58" },
  { skin: "#F0C3A0", hair: "#C8763A", style: "curly", top: "#2E9A66", wear: "sweater", legs: "#4A4F63" },
  { skin: "#B97F5C", hair: "#33232B", style: "long", top: "#E0932A", wear: "dress" },
];
const suit = (i: number): Outfit => ({ skin: ["#EDBE9A", "#8A5436", "#E8B48C"][i % 3], hair: ["#2B2433", "#1C1518", "#5B4A3A"][i % 3], style: "part", top: "#33334E", wear: "suit", tie: [GOOD, SUN, "#7C52D9"][i % 3], legs: "#2B2B42", glasses: i % 2 === 0 });
const HUE = [RED, SUN, TEAL, PLUM, GOOD, "#3E86C8", "#E0932A", "#C8553D"];
const Cover: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => <Book x={x} y={y} s={s} r={r} c="#B8452F" title="Common Sense Investing" by="John C. Bogle" art={<g transform="translate(0 30)"><Paper d="M-84 62Q-92 -10 -40 -44Q0 -66 40 -44Q92 -10 84 62Z" fill="#F2C14A" lift={5} dir={1} /><path d="M-60 40L-30 -20M-26 50L0 -40M14 50L34 -24M50 44L40 0" stroke="#C98B30" strokeWidth={7} strokeLinecap="round" /></g>} />;
/** One company: a small paper tile with a rising line on it. */
const Tile: React.FC<{ i: number; x?: number; y?: number; s?: number; r?: number; gold?: boolean }> = ({ i, x = 0, y = 0, s = 1, r = 0, gold }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><Paper d={rr(-34, -34, 68, 68, 10)} fill={gold ? "#FFE27A" : HUE[i % 8]} lift={5} dir={1} /><path d={i % 3 === 0 ? "M-18 14L-6 -4L4 6L18 -14" : i % 3 === 1 ? "M-16 16V-2M0 16V-14M16 16V4" : "M-18 6Q-6 -18 2 2T18 -12"} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;

/* ================= 4. a very small book ================= */
const Fireside: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const up = S(f, c[1] - 14, 12);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.02, 1.1, 1.24])} x={kf(f, [0, c[1], dur], [60, 0, -40])} y={kf(f, [0, dur], [10, 50])}>
      <Lamproom warm={1.05}><L><Star who="otto" x={400} y={985} s={0.95} feel={f > c[1] ? "happy" : "calm"} look={0.9} />
        <g transform="translate(1660 560)"><path d="M0 -900V0" stroke="#8a5a2a" strokeWidth={6} /><Lantern s={1.35} lit={S(f, c[0] - 4)} /></g><Glow x={1660} y={640} r={420} o={0.6 * S(f, c[0] - 4)} flicker />
        <Star who="ezra" x={840} y={995} s={1.6} feel="happy" talk={f < dur - 20} look={0.6} pose={{ l: [28, 40], r: [24 + up * 74, 20 + up * 24] }} />
        {up > 0.02 ? <><Glow x={1220} y={600} r={420 * up} o={0.6} /><Cover x={1220} y={640 + (1 - up) * 120} s={(f < c[1] + 30 ? 0.5 : 0.5 + 0.34 * S(f, c[1] + 30, 12)) * up} r={5} /><Glints t={c[1]} at={[[1050, 460], [1400, 500], [1380, 800]]} /></> : null}</L></Lamproom>
    </Stage>
  );
};
const Fund: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])} x={kf(f, [0, dur], [-30, 30])}>
      <L d={0}><Sky c={["#2B3E78", "#7A8CC0", "#FFD9A8"]} /></L><L d={0.35}><City y={850} c="#4A5488" seed="bf" h={420} lit={0.5} /></L>
      <L><Paper d="M-300 900H2300V1300H-300Z" fill="#5B4A6E" lift={12} /><Glow x={1240} y={640} r={700} o={0.5} />
        <Person x={520} y={1000} s={1.55} o={bogle} mood="happy" look={0.8} talk pose={{ l: [20, 14], r: [96, 14] }} id="jb" />
        {range(72).map((i) => { const col = i % 12, row = Math.floor(i / 12), t = c[3] - 34 + i * 0.9, q = S(f, t, 15); return f < t ? null : <Tile key={i} i={i * 5 + row} x={920 + col * 62 + (row % 2) * 14} y={770 - row * 48 - (1 - q) * 900} s={0.82} r={rnd("bt" + i, -9, 9)} />; })}
        <Paper d="M840 760H1680L1610 960H910Z" fill="#B98046" lift={14} dir={1} /><path d="M862 820H1658M884 886H1636" stroke="#8A5433" strokeWidth={8} /><T x={1260} y={856} size={64} font="head" fill="#FFF3DC">500 companies</T>
        <Tag t={c[2] - 4} x={520} y={250} size={76} font="head">1976</Tag></L><L d={0}><Embers n={12} v={0.3} /></L>
    </Stage>
  );
};
const Folly: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = R(f, c[6] - 24, 44);
  const k = 0.16 + g * 0.84;
  return (
    <Stage z={kf(f, [0, c[6] - 24, dur], [1.26, 1.2, 1.0])} y={kf(f, [0, c[6] - 24, dur], [110, 100, 0])}>
      <L d={0}><Sky c={[mix("#4B5A7E", "#3A8FD8", g), mix("#A9AFC4", "#9ADCF0", g), "#FFE6B8"]} /></L><L d={0.4}><Hill y={800} amp={40} c="#8FB8A0" seed="fo" /></L>
      <L><Paper d="M-300 920H2300V1500H-300Z" fill="#6FA864" lift={12} /><Glow x={960} y={500} r={900 * g} o={0.6} />
        <g transform={`translate(960 930) scale(${k})`}><Paper d="M-50 0Q-34 -260 -80 -420H80Q34 -260 50 0Z" fill="#7B4A34" lift={8} dir={1} />{[[0, -640, 250], [-230, -500, 180], [230, -500, 180], [-140, -720, 170], [150, -730, 170]].map(([x, y, r], i) => <Paper key={i} d={`M${x - r} ${y}a${r} ${r} 0 1 1 ${r * 2} 0a${r} ${r} 0 1 1 ${-r * 2} 0z`} fill={["#3F9A66", "#4FAE74", "#4FAE74", "#5DBB82", "#5DBB82"][i]} lift={8} dir={1} />)}
          {g > 0.5 ? range(22).map((i) => { const a = rnd("fa" + i, 0, 6.28), r = rnd("fr" + i, 40, 330); return <Coin key={i} x={Math.cos(a) * r} y={-600 + Math.sin(a) * r * 0.62} s={0.8 * S(f, c[6] - 4 + i, 10)} spin={Math.sin(f / 30 + i) * 0.6} />; }) : null}</g>
        {range(6).map((i) => <Person key={i} x={[220, 420, 600, 1330, 1510, 1710][i]} y={1000 + (i % 2) * 20 - (g < 0.4 ? Math.abs(osc(f + i * 5, 12, 10)) : 0)} s={1.02} o={suit(i)} mood={g > 0.4 ? "wow" : "happy"} look={i < 3 ? 0.9 : -0.9} talk={g < 0.4} pose={i < 3 ? { l: [20, 20], r: g > 0.4 ? [120, 20] : [82, 8] } : { l: g > 0.4 ? [120, 20] : [82, 8], r: [20, 20] }} id={`fs${i}`} />)}
        <Tag t={c[5] - 16} x={960} y={620} size={62} font="head" fill={RED} ink="#fff" out={c[6] - 26}>Bogle's folly</Tag><Tag t={c[6]} x={960} y={225} size={76} font="head" fill={SUN}>Trillions of dollars</Tag></L>
    </Stage>
  );
};

/* ================= 5. the Gotrocks ================= */
/** The family's cake. `cut` slices are gone from the right. */
const Cake: React.FC<{ s?: number; cut?: number }> = ({ s = 1, cut = 0 }) => {
  const w = 520 * (1 - cut * 0.44);
  return <g transform={`scale(${s})`}><path d="M-330 6H330L300 34H-300Z" fill="#C9D3E6" />{[[0, 110, "#F2C14A"], [-110, 96, "#E0932A"], [-206, 84, "#F2C14A"]].map(([y, h, col], i) => { const k = 1 - i * 0.22; return <g key={i}><Paper d={`M${-260 * k} ${y}V${(y as number) - (h as number)}H${-260 * k + w * k}V${y}Z`} fill={col as string} lift={7} dir={1} /><path d={`M${-260 * k} ${(y as number) - (h as number) + 12}${range(Math.max(1, Math.round((w * k) / 52))).map((j) => `q26 ${j % 2 ? 26 : 44} 52 0`).join("")}`} stroke="#FFF6E0" strokeWidth={20} fill="none" strokeLinecap="round" /></g>; })}{cut < 0.1 ? <g transform="translate(0 -294)"><Coin s={0.9} /></g> : null}</g>;
};
const LongTable: React.FC<{ y?: number; children?: React.ReactNode }> = ({ y = 850, children }) => <><Paper d={`M180 ${y}H1740L1790 ${y + 46}H130Z`} fill="#FFF6E0" lift={12} dir={1} /><path d={`M150 ${y + 46}H1770V${y + 150}Q1690 ${y + 116} 1610 ${y + 150}T1450 ${y + 150}T1290 ${y + 150}T1130 ${y + 150}T970 ${y + 150}T810 ${y + 150}T650 ${y + 150}T490 ${y + 150}T330 ${y + 150}T150 ${y + 150}Z`} fill="#E8D8B8" />{children}</>;
const Hall: React.FC<{ children?: React.ReactNode }> = ({ children }) => <><Room wall="#7A3F5E" floor="#5E3A34" y={860}><g>{[300, 960, 1620].map((x, i) => <g key={x} transform={`translate(${x} 260)`}><Paper d={rr(-130, -120, 260, 240, 14)} fill={BRASS} lift={10} dir={1} /><rect x={-108} y={-98} width={216} height={196} fill={["#3F7D8C", "#5B4A8E", "#4E8B6B"][i]} /><path d="M-108 98V40Q-40 -20 10 30T108 10V98Z" fill="#1B2348" opacity={0.35} /><circle cx={50} cy={-46} r={22} fill="#FFE08A" /></g>)}</g></Room><L d={0.6}><Glow x={960} y={300} r={1100} o={0.55} /></L><L>{children}</L></>;
const Own: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])}>
      <L d={0}><Sky c={["#2C5A9A", "#9AC8E0", "#FFE6B8"]} /></L><L d={0.3}><Hill y={700} amp={60} c="#8FBFA0" seed="ow" trees="round" tc="#6FA88A" ts={0.4} /></L>
      <L><Paper d="M-300 900H2300V1500H-300Z" fill="#6FA864" lift={12} />
        {range(14).map((i) => { const row = i < 7 ? 0 : 1, e = S(f, 10 + i * 3, 12); return <g key={i} transform={`translate(${210 + (i % 7) * 250} ${row ? 760 : 560}) scale(${e * (row ? 1 : 0.84)})`}><Paper d="M-90 0V-120L-50 -160V-120L-10 -160V-120L30 -160V-120H90V0Z" fill={HUE[(i * 3) % 8]} lift={8} dir={1} />{range(4).map((k) => <rect key={k} x={-72 + k * 40} y={-84} width={24} height={34} fill="#FFE9B0" />)}<path d="M62 -120V-190H84V-120Z" fill={mix(HUE[(i * 3) % 8], "#1a1030", 0.25)} />{f > c[1] - 8 + i * 2 ? <Pop t={c[1] - 8 + i * 2} x={0} y={-176}><g transform="scale(.8)"><Paper d="M-34 -30L-14 -10L0 -40L14 -10L34 -30L26 18H-26Z" fill={BRASS} lift={4} dir={1} /></g></Pop> : null}</g>; })}
        {KIN.map((o, i) => <Person key={i} x={560 + i * 180 + (i > 1 ? 160 : 0)} y={1010} s={1.18} o={o} mood="happy" look={i < 2 ? 0.4 : -0.4} pose={{ l: [30, 20], r: [30, 20] }} id={`ok${i}`} />)}<Person x={960} y={1015} s={1.32} o={uncle} mood="happy" look={0} pose={{ l: [60, 20], r: [60, 20] }} id="ou" />
        <Tag t={c[1] + 4} x={960} y={190} size={84} font="head" fill={SUN}>The Gotrocks family</Tag></L>
    </Stage>
  );
};
const Seats: React.FC<{ mood?: (i: number) => "happy" | "calm" | "worry" | "angry" | "wow"; look?: (i: number) => number; arms?: number; id: string }> = ({ mood = () => "happy", look = (i) => (i < 2 ? 0.5 : -0.5), arms = 0, id }) => <>{KIN.map((o, i) => <Person key={i} x={[380, 640, 1290, 1540][i]} y={1030} s={1.2} o={o} mood={mood(i)} look={look(i)} pose={{ l: [20 + arms * 110, 20], r: [20 + arms * 110, 20] }} id={id + i} />)}</>;
const Together: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const e = S(f, c[2] - 6, 11);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.14])} y={kf(f, [0, dur], [0, 30])}>
      <Hall><Seats id="tg" arms={f > c[3] - 8 ? 0.9 + osc(f, 14, 0.1) : 0} mood={() => "happy"} /><Person x={960} y={960} s={1.2} o={uncle} mood="happy" look={0} pose={{ l: [40, 30], r: [40, 30] }} id="tu" />
        <LongTable /><g transform={`translate(960 ${850 - (1 - Math.min(1, e)) * 700})`}><Cake s={0.86} /></g>{f > c[3] - 10 ? <><Flow t={c[3] - 10} from={[960, 100]} to={[420, 800]} arc={0} n={7} v={40} s={0.8} /><Flow t={c[3] - 6} from={[960, 100]} to={[1500, 800]} arc={0} n={7} v={40} s={0.8} /></> : null}<Tag t={c[2] + 6} x={960} y={150} size={66} font="head">All the profits</Tag></Hall>
      <L d={0}><Embers n={14} /></L>
    </Stage>
  );
};
const Whisper: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const e = R(f, 4, 34);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])}>
      <Hall><Seats id="wh" mood={(i) => (f > c[5] ? (i % 2 ? "angry" : "wow") : "calm")} look={(i) => (f > c[5] ? (i < 2 ? 0.9 : -0.9) : i < 2 ? -0.8 : 0.8)} />
        <Person x={-160 + e * 340} y={1020} s={1.34} o={suit(0)} mood="smug" look={0.9} talk={f > c[4] + 20} pose={{ l: [20, 14], r: [84, 60], lean: 8, walk: e < 1 ? 1.6 : undefined }} id="h0" /><Person x={2080 - e * 340} y={1020} s={1.34} o={suit(1)} mood="smug" look={-0.9} talk={f > c[4] + 20} pose={{ l: [84, 60], r: [20, 14], lean: -8, walk: e < 1 ? 1.6 : undefined }} id="h1" />
        <LongTable /><g transform="translate(960 850)"><Cake s={0.86} /></g>
        <Tag t={c[5] - 6} x={520} y={330} size={54} font="hand" r={-4}>You are smarter!</Tag><Tag t={c[6] - 30} x={960} y={180} size={62} font="hand" fill={SUN} r={2}>Buy his shares!</Tag><Tag t={c[6]} x={1440} y={330} size={62} font="hand" fill={RED} ink="#fff" r={4}>Sell him yours!</Tag></Hall>
    </Stage>
  );
};
const Sliced: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const cut = R(f, c[7] - 40, c[8] - c[7] + 60, (x) => x);
  const step = Math.floor(cut * 4) / 4;
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.12])} x={kf(f, [0, dur], [-40, 50])}>
      <Hall><Seats id="sl" mood={() => "worry"} look={() => 0.9} /><LongTable /><g transform="translate(900 850)"><Cake s={0.86} cut={step} /></g>
        <Paper d={rr(1660, 330, 280, 560, 12)} fill="#2B2440" lift={10} dir={1} /><rect x={1690} y={360} width={220} height={530} fill="#FFE0A0" /><Glow x={1800} y={620} r={360} o={0.5} />
        {range(4).map((i) => { const t = c[7] - 40 + ((i + 1) * (c[8] - c[7] + 60)) / 4 - 6, q = R(f, t, 60, (x) => x); return f < t || q >= 1 ? null : <Person key={i} x={1130 + q * 720} y={1040} s={1.3 * (1 - q * 0.2)} o={suit(i)} mood="smug" look={0.8} pose={{ l: [70, 60], r: [96, 20], walk: 1.8 }} holdR={<g transform="translate(20 -10) scale(.5)"><path d="M-70 14H70" stroke="#C9D3E6" strokeWidth={16} strokeLinecap="round" /><Paper d="M-50 0V-100H60V0Z" fill="#F2C14A" lift={5} dir={1} /><path d="M-50 -92q28 40 55 0q28 40 55 0" stroke="#FFF6E0" strokeWidth={18} fill="none" /></g>} id={`sh${i}`} />; })}
        <Tag t={c[7] - 2} x={900} y={190} size={66} font="head" fill={RED} ink="#fff">Every trade costs a slice</Tag></Hall>
    </Stage>
  );
};
const Away: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const up = S(f, c[9] - 4, 11), out = R(f, c[10] - 4, 26, (x) => x * x), w = S(f, c[11] - 6, 10);
  return (
    <Stage z={kf(f, [0, c[10], dur], [1.04, 1.1, 1.18])} x={shake(f, c[9], 8)}>
      <Hall><Seats id="aw" mood={() => (w > 0.5 ? "happy" : "wow")} arms={w > 0.5 ? 1 : 0} /><Person x={960} y={1080 - up * 170} s={1.4} o={uncle} mood={w > 0.5 ? "happy" : "angry"} look={0.6} talk={f > c[9] && f < c[11]} pose={{ l: [w > 0.5 ? 120 : 30, 20], r: [100, 10] }} id="au" />
        <LongTable />{w > 0 ? <g transform="translate(560 850)"><Cake s={0.7 * w} /></g> : <g transform="translate(560 850)"><Cake s={0.7} cut={1} /></g>}<Burst x={560} y={720} q={R(f, c[11] - 4, 26)} c="#FFE27A" n={24} s={1.6} />
        {range(3).map((i) => <g key={i} transform={`translate(${1400 + i * 190 + out * 1100} ${1040 - Math.sin(out * 3.14) * (160 + i * 60)}) rotate(${out * (160 + i * 90)})`}><Person s={1.24} o={suit(i)} mood={f > c[10] - 6 ? "wow" : "smug"} look={-0.8} pose={f > c[10] - 6 ? { l: [120, 20], r: [120, 20] } : { l: [30, 100], r: [30, 100] }} id={`ah${i}`} /></g>)}
        <Tag t={c[10] - 10} x={960} y={190} size={76} font="head">Send them away!</Tag></Hall>
    </Stage>
  );
};

/* ================= 6. only subtraction ================= */
const Sum: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const m = R(f, c[4] - 6, 30);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.1])}>
      <Wood c="#3E3358" /><L><Glow x={960} y={400} r={1100} o={0.5} /><Paper d={rr(220, 90, 1480, 800, 20)} fill="#7B4A34" lift={18} dir={1} /><rect x={250} y={120} width={1420} height={740} fill="#1F4A48" /><path d="M300 700Q700 660 1200 706T1640 690" stroke="#fff" strokeWidth={60} opacity={0.04} fill="none" />
        <Tag t={c[0] - 6} x={620} y={210} size={56} font="hand" out={c[2] - 10}>A theory?</Tag>{f > c[1] - 6 && f < c[2] - 6 ? <Pop t={c[1] - 6} x={960} y={490}><T size={360} font="head" fill="#FFF3D0">−</T></Pop> : null}
        {f > c[2] - 6 ? <><Pop t={c[2] - 6} x={960} y={330}><Paper d={rr(-560, -76, 1120, 152, 16)} fill={GOOD} lift={10} dir={1} /><T size={66} font="head" fill="#fff">What the market earns</T></Pop>
          {m > 0 ? <><g transform={`translate(${1370 + (1 - m) * 700} 520)`}><Paper d={rr(-150, -76, 300, 152, 16)} fill={RED} lift={10} dir={1} /><T size={54} font="head" fill="#fff">− costs</T></g><g opacity={m}><Paper d={rr(400, 444, 800, 152, 16)} fill={SUN} lift={10} dir={1} /><T x={800} y={520} size={60} font="head" fill="#3E2350">What we keep</T></g><path d="M400 650H1520" stroke="#FFF3D0" strokeWidth={9} strokeLinecap="round" opacity={m} /></> : null}
          {range(9).map((i) => <Pop key={i} t={c[2] + i * 2} x={480 + i * 120} y={786}><circle cy={-46} r={24} fill={["#EDB08C", "#8A5436", "#F0C3A0"][i % 3]} /><path d="M-36 20Q-36 -20 0 -20Q36 -20 36 20Z" fill={HUE[i % 8]} /></Pop>)}</> : null}
        <Star who="otto" x={1700} y={1010} s={1} feel="happy" look={-0.8} /><g transform="translate(300 960)"><Star who="ezra" y={60} s={1.05} feel="calm" look={0.7} talk pose={{ l: [20, 12], r: [100, 20] }} /></g></L>
    </Stage>
  );
};
const WinLose: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const a = S(f, c[5] - 6, 10), b = S(f, c[6] - 6, 10);
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.12])}>
      <L d={0}><Sky c={["#2B1E50", "#6A3F86", "#E88A6A"]} /></L><L d={0.3}>{range(16).map((i) => <circle key={i} cx={80 + i * 124} cy={70 + (i % 2) * 34} r={15} fill={Math.floor(f / 10 + i) % 3 ? "#FFE9A8" : "#E0932A"} />)}</L>
      <L><Paper d="M-300 930H2300V1500H-300Z" fill="#4A2F58" lift={12} /><Glow x={960} y={540} r={800} o={0.5} />
        <Paper d={rr(740, 330, 440, 600, 40)} fill={RED} lift={16} dir={1} /><rect x={790} y={390} width={340} height={210} rx={18} fill="#FFF6E0" />{range(3).map((i) => <g key={i}><T x={850 + i * 110} y={496} size={130} font="head" fill={[GOOD, SUN, RED][(Math.floor(f / 5) + i) % 3]}>{["7", "$", "?"][(Math.floor(f / 5) + i) % 3]}</T></g>)}<rect x={880} y={660} width={160} height={24} rx={8} fill="#3A1020" /><T x={960} y={770} size={52} font="head" fill="#fff">The game</T>
        <g transform={`translate(430 ${960 - a * 150})`}><Paper d={rr(-130, 0, 260, 260, 10)} fill={GOOD} lift={10} dir={1} /><Person y={0} s={1.25} o={KIN[1]} mood="happy" look={0.7} pose={{ l: [130, 10], r: [f > c[7] - 10 ? 84 : 130, 10] }} id="wn" /></g>
        <g transform={`translate(1490 ${930 + b * 50})`}><Person s={1.25} o={KIN[2]} mood="sad" look={-0.7} pose={{ l: [f > c[7] - 10 ? 84 : 20, 10], r: [20, 14] }} id="ls" /></g>
        <Tag t={c[5]} x={430} y={180} size={62} font="head" fill={GOOD} ink="#fff">Winner</Tag><Tag t={c[6]} x={1490} y={360} size={62} font="head">Loser</Tag>
        {f > c[7] - 12 ? <><Flow t={c[7] - 12} from={[560, 560]} to={[930, 668]} arc={110} n={4} v={26} s={0.8} /><Flow t={c[7] - 12} from={[1370, 680]} to={[990, 668]} arc={110} n={4} v={26} s={0.8} /></> : null}</L>
    </Stage>
  );
};

/* ================= 7. the trifle ================= */
/** The fee, as a small round creature that eats. `g` 0 is a crumb, 1 is a monster. */
const Trifle: React.FC<{ x: number; y: number; s?: number; full?: boolean; chew?: boolean }> = ({ x, y, s = 1, full, chew }) => {
  const f = useCurrentFrame();
  const m = chew ? Math.abs(osc(f, 9, 26)) : 6;
  return <g transform={`translate(${x} ${y}) scale(${s * (1 + osc(f, 40, 0.015))} ${s})`}><ellipse cy={4} rx={150} ry={16} fill="#1a1030" opacity={0.22} />{[-1, 1].map((d) => <g key={d}><Paper d={`M${d * 40} -8Q${d * 96} -14 ${d * 104} 8H${d * 34}Z`} fill="#5E2E78" lift={3} dir={1} /><Paper d={`M${d * 70} -236L${d * 96} -314L${d * 26} -262Z`} fill="#F2C14A" lift={4} dir={1} /></g>)}
    <Paper d={full ? "M0 -276Q190 -270 206 -110Q210 0 0 0Q-210 0 -206 -110Q-190 -270 0 -276Z" : "M0 -270Q142 -264 150 -120Q150 0 0 0Q-150 0 -150 -120Q-142 -264 0 -270Z"} fill="#8A4FB0" lift={10} dir={1} /><ellipse cy={-74} rx={full ? 130 : 88} ry={62} fill="#B98AD6" />
    {[-1, 1].map((d) => <g key={d}><circle cx={d * 50} cy={-182} r={36} fill="#fff" /><circle cx={d * 50 + osc(f, 90, 10)} cy={-178} r={17} fill="#1B1430" /><circle cx={d * 50 + osc(f, 90, 10) + 6} cy={-186} r={6} fill="#fff" /></g>)}
    <path d={`M-64 -122Q0 ${-104 + m * 2.4} 64 -122Q0 ${-122 - 4} -64 -122Z`} fill="#4A1238" /><path d="M-40 -122l12 18l12 -17M16 -121l12 17l12 -18" fill="#fff" /><T y={-54} size={62} font="head" fill="#4A2468">2%</T></g>;
};
const Small: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = kf(f, [0, c[1] - 6, dur], [0.34, 0.4, 1.5]);
  return (
    <Stage z={kf(f, [0, dur], [1.12, 1.0])}>
      <Room wall="#3E5A7E" floor="#6B4A3E" y={860} /><L><Glow x={960} y={600} r={800} o={0.55} /><Star who="young" x={400} y={1000} s={1.5} feel={g > 0.7 ? "wow" : "happy"} look={0.8} pose={g > 0.7 ? { l: [110, 40], r: [110, 40] } : { l: [24, 14], r: [60, 60] }} />
        <Trifle x={1120} y={960} s={g} chew={f > c[1]} />{f > c[1] - 6 ? <Flow t={c[1] - 6} from={[1780, 640]} to={[1130, 860]} arc={180} n={6} v={30} s={0.9} /> : null}
        <Tag t={c[0]} x={1120} y={690} size={62} font="hand" out={c[1] + 6}>So small!</Tag><Tag t={c[1] + 20} x={960} y={150} size={70} font="head" fill={SUN}>Watch it grow</Tag></L>
    </Stage>
  );
};
const FiftyYears: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const a = R(f, c[3] - 10, c[4] - c[3] + 8, (x) => x), b = R(f, c[5] + 10, c[6] - c[5] - 14, (x) => x);
  const X = (y: number) => 300 + y * 22, Y = (v: number) => 850 - v * 2.05;
  const line = (r: number, q: number) => "M" + range(51).filter((y) => y <= q * 50 + 0.01).map((y) => `${X(y)} ${Y(10 * Math.pow(1 + r, y))}`).join("L");
  const end = (r: number, q: number): [number, number] => { const y = Math.floor(q * 50); return [X(y), Y(10 * Math.pow(1 + r, y))]; };
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.06])}>
      <L d={0}><Sky c={["#141B44", "#33407E", "#8A6A9E"]} /><Stars n={70} h={700} /></L><L d={0.3}><Hill y={900} amp={20} c="#2B3466" seed="fy" /></L>
      <L><path d={`M300 ${Y(0)}H1450M300 ${Y(0)}V180`} stroke="#C6D4F4" strokeWidth={7} strokeLinecap="round" />{[0, 10, 20, 30, 40, 50].map((y) => <T key={y} x={X(y)} y={890} size={32} fill="#C6D4F4">{y === 0 ? "Start" : y === 50 ? "50 years" : `${y}`}</T>)}
        <Pop t={c[2] - 6} x={300} y={790}><Bag s={0.7} /></Pop><Tag t={c[2] + 6} x={330} y={620} size={46} font="head">$10,000</Tag>
        {a > 0 ? <><path d={`${line(0.07, a)}L${end(0.07, a)[0]} ${Y(0)}H300Z`} fill={GOOD} opacity={0.28} /><path d={line(0.07, a)} stroke="#5FD39A" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /><g transform={`translate(${end(0.07, a)[0]} ${end(0.07, a)[1]})`}><Coin s={0.9} spin={f / 8} /></g></> : null}
        {b > 0 ? <><path d={`${line(0.05, b)}L${end(0.05, b)[0]} ${Y(0)}H300Z`} fill="#8A4FB0" opacity={0.45} /><path d={line(0.05, b)} stroke="#E88AC0" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /><Trifle x={end(0.05, b)[0]} y={end(0.05, b)[1] - 8} s={0.3 + b * 0.24} chew /></> : null}
        <Tag t={c[3]} x={760} y={330} size={56} font="head" fill={GOOD} ink="#fff" out={c[5] + 6}>7% a year</Tag><Tag t={c[5] + 8} x={760} y={330} size={56} font="head" fill="#B98AD6">2% to the helpers</Tag>
        <Tag t={c[4] - 4} x={1610} y={260} size={74} font="head" fill={SUN}>$295,000</Tag><Tag t={c[6] - 4} x={1620} y={650} size={74} font="head">$115,000</Tag><T x={960} y={70} size={32} fill="#C6D4F4">Example: $10,000 once, 7% a year before costs</T></L>
    </Stage>
  );
};
const Eaten: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, c[7] + 20, dur], [1.12, 1.04, 1.1])} x={shake(f, c[7], 14)}>
      <Room wall="#3E355E" floor="#5E3A34" y={860} /><L><Glow x={1300} y={500} r={900} c="#D9A0FF" o={0.35} />{range(7).map((k) => <Stack key={k} x={960 + k * 120} y={985 + (k % 2) * 16} n={[5, 9, 13, 15, 12, 8, 5][k]} s={1.2} />)}<Trifle x={1330} y={820} s={1.5} full chew={f < c[8] - 10} />
        <Star who="young" x={400} y={1010} s={1.45} feel="sad" look={0.8} pose={{ l: [20, 12], r: [44, 60] }} /><Stack x={660} y={1000} n={4} s={1.2} />
        <Tag t={c[7] - 2} x={1330} y={210} size={76} font="head" fill={RED} ink="#fff" out={c[8] - 10}>More than half</Tag>
        {[["All the money: you", c[8], 105], ["All the risk: you", c[9], 210], ["The bill: never sent", c[10], 315]].map(([t, at, y], i) => <Tag key={i} t={(at as number) - 2} x={470} y={y as number} size={48} font="head" fill={i === 2 ? SUN : undefined}>{t as string}</Tag>)}</L>
    </Stage>
  );
};

/* ================= 8. where the champions went ================= */
const Trophy: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.14])}>
      <L d={0}><Sky c={["#1F2B5E", "#5A4A8E", "#E8967A"]} /></L><L d={0.2}>{range(12).map((i) => <path key={i} d="M960 700L890 -900H1030Z" fill="#FFE9A8" opacity={0.08} transform={`rotate(${i * 30 + f * 0.2} 960 700)`} />)}</L>
      <L><Paper d="M-300 930H2300V1500H-300Z" fill="#3E355E" lift={12} />{[[960, 330, "1"], [640, 210, "2"], [1280, 150, "3"]].map(([x, h, n]) => <g key={n}><Paper d={rr((x as number) - 160, 940 - (h as number), 320, h as number, 8)} fill={n === "1" ? SUN : "#C9D3E6"} lift={10} dir={1} /><T x={x as number} y={940 - (h as number) / 2} size={110} font="head" fill="#3E2350">{n as string}</T></g>)}
        <g transform={`translate(960 ${610 + osc(f, 60, 6)})`}><Glow x={0} y={-130} r={420} o={0.8} /><Paper d="M-96 -260H96Q92 -110 20 -86V-30H60V0H-60V-30H-20V-86Q-92 -110 -96 -260Z" fill={BRASS} lift={9} dir={1} /><path d="M-96 -230Q-170 -236 -156 -170Q-140 -120 -74 -128M96 -230Q170 -236 156 -170Q140 -120 74 -128" stroke={BRASS} strokeWidth={17} fill="none" /></g>
        <Person x={345} y={1010} s={1.35} o={bogle} mood="calm" look={0.8} pose={{ l: [50, 60], r: [60, 70 + osc(f, 7, 10)] }} holdL={<g transform="translate(20 0) rotate(-8)"><Paper d={rr(-60, -80, 120, 150, 8)} fill="#FFF9EA" lift={5} dir={1} />{range(4).map((i) => <path key={i} d={`M-40 ${-50 + i * 32}H40`} stroke="#8A6A5E" strokeWidth={6} strokeDasharray={1} pathLength={1} strokeDashoffset={1 - R(f, c[1] - 10 + i * 7, 8)} />)}</g>} id="tb" /><Star who="young" x={1630} y={1010} s={1.4} feel="joy" look={-0.7} pose={{ l: [110, 14], r: [24, 16] }} />
        <Glints t={c[0]} at={[[820, 330], [1110, 380]]} s={1.2} /><Tag t={c[0] - 2} x={960} y={140} size={66} font="head">Pick a champion</Tag></L>
    </Stage>
  );
};
const Gone: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const order = (i: number) => rnd("g1970" + i);
  const left = range(355).map((i) => [order(i), i] as const).sort((a, b) => a[0] - b[0]).slice(0, 74).map((x) => x[1]);
  const keep = new Set(left);
  const cur = Math.round(355 - 281 * R(f, c[3] - 16, 54));
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.08])}>
      <L d={0}><Sky c={["#16204A", "#2F4F7E", "#5E8AA8"]} /></L>
      <L><Glow x={700} y={500} r={900} c="#BFD4FF" o={0.35} />{range(355).map((i) => { const x = 150 + (i % 25) * 46, y = 170 + Math.floor(i / 25) * 50, e = S(f, c[2] - 30 + (i % 25) * 0.8 + Math.floor(i / 25), 14), g = keep.has(i) ? 0 : R(f, c[3] - 16 + order(i) * 44, 14); return <g key={i} transform={`translate(${x} ${y + g * 70}) rotate(${g * 70}) scale(${e})`} opacity={1 - g * 0.86}><path d="M-17 4H17L11 15H-11Z" fill={g > 0.5 ? "#6E7FA6" : HUE[i % 8]} /><path d="M1 -17L15 1H1ZM-2 -13L-13 1H-2Z" fill={g > 0.5 ? "#6E7FA6" : "#FFF6E0"} /></g>; })}
        <Tag t={c[2] - 20} x={1580} y={230} size={48} font="head" sub="American share funds">1970</Tag><g transform="translate(1600 500)"><T size={240} font="head" fill={cur < 355 ? "#FF9A8A" : "#FFE27A"}>{cur}</T></g><Tag t={c[3] - 2} x={1600} y={740} size={64} font="head" fill={RED} ink="#fff" sub="by 2016">281 gone</Tag></L>
    </Stage>
  );
};
const FallingStar: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = kf(f, [0, c[4] + 10, c[5], dur], [0, 0.46, 0.6, 1]);
  const sx = 300 + q * 1200, sy = 820 - Math.sin(Math.min(1, q * 1.02) * 3.14) * 600;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])}>
      <L d={0}><Sky c={["#0E1436", "#2B2F6E", "#7A4F8E"]} /><Stars n={130} h={800} /></L><L d={0.4}><Hill y={890} amp={26} c="#2A2456" seed="fs" /></L>
      <L><path d="M300 820Q600 220 900 220T1500 820" stroke="#FFE27A" strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" fill="none" opacity={0.5} /><Glow x={sx} y={sy} r={300 * (1.1 - q * 0.7)} o={0.9} /><g transform={`translate(${sx} ${sy}) rotate(${f * 2}) scale(${1.4 - q * 0.6})`}><Paper d="M0 -90L24 -30L88 -26L38 14L56 78L0 42L-56 78L-38 14L-88 -26L-24 -30Z" fill={mix("#FFE27A", "#8A84A8", R(f, c[5] - 6, 40))} lift={9} dir={1} /></g>
        <Paper d="M-300 960H2300V1500H-300Z" fill="#33286A" lift={12} />{range(6).map((i) => { const x = -900 + R(f, c[6] - 40, 90, (v) => v) * 1900 + i * 150; return <Person key={i} x={x} y={1050 + (i % 2) * 14} s={0.98} o={i % 2 ? suit(i) : KIN[i % 4]} mood={f > c[6] + 24 ? "worry" : "happy"} look={0.9} pose={{ l: [30, 60], r: [120, 10], walk: 2 }} holdR={<Bag s={0.4} />} id={`cr${i}`} />; })}
        <Tag t={c[5] - 2} x={1480} y={420} size={60} font="hand" r={4}>luck runs out</Tag><Tag t={c[6]} x={480} y={300} size={62} font="head">Late, as always</Tag></L>
    </Stage>
  );
};
const TwoHoles: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const drip = (x: number, y: number, d: number, t: number) => f < t ? null : <g>{range(7).map((i) => { const q = ((f - t + i * 6) % 42) / 42; return <Coin key={i} x={x + d * q * 260} y={y + q * q * 380} s={0.5} spin={f / 6 + i} />; })}</g>;
  const good = f > c[8] - 10 && f < c[9] - 8, bad = f >= c[9] - 8;
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.1])}>
      <L d={0}><Sky c={bad ? STORM : ["#2C5A8A", "#8FC0D0", "#FFE0B0"]} /></L><L d={0.4}><Hill y={840} amp={30} c={bad ? "#46586A" : "#8FBFA0"} seed="th" /></L><L d={0.9}><Paper d="M-300 930H2300V1500H-300Z" fill={bad ? "#4A5560" : "#7FA86C"} lift={12} /></L>
      <L><Glow x={960} y={600} r={760} o={0.5} /><Bucket x={960} y={950} s={3.6} c="#3F7D8C" fill={kf(f, [0, dur], [0.95, 0.3])} water="#F2B632" />{([[1220, 700, 1, c[7] - 200], [708, 640, -1, c[7] - 6]] as const).map(([x, y, d, t], i) => f < t ? null : <g key={i}><circle cx={x} cy={y} r={26} fill="#1B1430" />{drip(x, y, d, t)}</g>)}
        <Tag t={0} x={1530} y={620} size={60} font="head">Costs</Tag><Tag t={c[7]} x={350} y={430} size={60} font="head" fill={RED} ink="#fff">Bad timing</Tag>
        {good || bad ? <Star who="young" x={bad ? 330 - (f - c[9]) * 5 : 60 + R(f, c[8] - 10, 26) * 270} y={1030} s={1.15} flip={bad} feel={bad ? "worry" : "joy"} look={0.8} pose={{ l: [60, 60], r: [110, 14], walk: 2.4 }} /> : null}
        <Tag t={c[8]} x={960} y={170} size={64} font="hand" out={c[9] - 8}>In after the good years...</Tag><Tag t={c[9]} x={960} y={170} size={64} font="hand" out={c[10] - 10}>...out after the bad ones</Tag><Tag t={c[10] - 4} x={960} y={180} size={70} font="head" fill={SUN}>We earn less than our own fund</Tag></L>{bad ? <L d={0}><Rain o={0.4} /></L> : null}
    </Stage>
  );
};

/* ================= 9. the tide and the splash ================= */
const Tide: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const rise = R(f, c[3] - 30, dur - c[3] + 20), y = 830 - rise * 250;
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.0])}>
      <L d={0}><Sky c={DAY} /></L><L d={0.08}><Sun x={1560} y={220} r={86} rays /></L>
      <L><Water y={y + 30} a={6} n={1} c={["#7CC4D4", "#7CC4D4"]} />{range(5).map((i) => <Sailer key={i} i={i} x={240 + i * 360} y={y + (i % 2) * 30} s={0.62} />)}
        <path d={`M-400 ${y + 46}H2400V1500H-400Z`} fill="#2B7F9E" opacity={0.86} /><Paper d="M-300 1010Q400 960 960 1000T2300 990V1500H-300Z" fill="#C9A878" lift={10} />
        {[[480, 0], [960, 1], [1440, 2]].map(([x, i]) => <g key={i} transform={`translate(${x} 1010) scale(${0.95 * S(f, c[1] - 8 + i * 6, 12)})`}><Paper d="M-120 0V-130L-66 -180V-130L-12 -180V-130L42 -180V-130H120V0Z" fill={[RED, SUN, GOOD][i]} lift={8} dir={1} />{range(4).map((k) => <rect key={k} x={-96 + k * 52} y={-92} width={32} height={42} fill="#FFE9B0" />)}<rect x={76} y={-230} width={28} height={104} fill="#5E3A2A" /></g>)}
        {f > c[2] - 10 ? range(24).map((i) => { const q = ((f - c[2] + i * 7) % 90) / 90; return q < 0 ? null : <Coin key={i} x={400 + (i % 3) * 480 + 90 + osc(f, 40, 16, i / 5) + (i % 5) * 16 - 30} y={790 - q * (790 - y - 60)} s={0.42 + q * 0.3} spin={f / 9 + i} />; }) : null}
        <Tag t={c[1]} x={960} y={150} size={64} font="head" out={c[3] - 14}>1. The business</Tag><Tag t={c[3] - 2} x={960} y={150} size={72} font="head" fill={SUN}>The tide</Tag></L>
    </Stage>
  );
};
const Splash: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.06, 1.14])}>
      <L d={0}><Sky c={["#3A6FC0", "#8FC8E8", "#FFE0C0"]} /></L><L d={0.08}><Sun x={360} y={220} r={80} rays /></L>
      <L><Water y={760} a={14} n={2} c={["#5FB4CC", "#2B7F9E"]} /><g transform={`translate(960 ${720 - Math.abs(osc(f, 30, 70))}) rotate(${osc(f, 30, 14)})`}><Boat x={0} y={0} s={1.1} c={RED} sail="#FFF6E0"><Star who="young" x={-130} y={-30} s={0.6} feel={Math.floor(f / 30) % 2 ? "joy" : "worry"} look={0.6} shadow={false} pose={{ l: [120, 20], r: [120, 20] }} /></Boat></g>
        <Water y={830} a={14} n={2} k0={5} c={["#2B7F9E", "#1D5A78"]} />{range(4).map((k) => <Burst key={k} x={[420, 960, 1420, 700][k]} y={800} q={((f + k * 13) % 44) / 44} c="#E8F8FF" n={20} s={1.9} />)}
        <Tag t={c[4] - 2} x={960} y={150} size={64} font="head" out={c[5] - 10}>2. The mood</Tag><Tag t={c[5] - 2} x={960} y={150} size={72} font="head">Only the splash</Tag></L>
    </Stage>
  );
};
const LongLine: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const out = R(f, c[7] - 40, 50), q = R(f, 0, dur - 26, (x) => x);
  const n = 160, w = (i: number) => (Math.sin(i * 0.32) * 0.6 + Math.sin(i * 0.83 + 1) * 0.4) * 118;
  const base = (i: number) => 800 - (i / n) * 480;
  const pts = range(n).filter((i) => i <= n * (0.24 + 0.76 * q));
  return (
    <Stage z={1.9 - out * 0.88} x={-400 * (1 - out)} y={150 * (1 - out)}>
      <L d={0}><Sky c={["#1B3A6E", "#4A86B0", "#FFD9A8"]} /></L>
      <L d={1}><path d={`M160 ${base(0)}${pts.map((i) => `L${160 + i * 10} ${base(i)}`).join("")}V1500H160Z`} fill="#2B7F9E" /><path d={`M160 ${base(0)}${pts.map((i) => `L${160 + i * 10} ${base(i)}`).join("")}`} stroke="#BFE3EE" strokeWidth={13} fill="none" /><path d={"M" + pts.map((i) => `${160 + i * 10} ${base(i) - w(i)}`).join("L")} stroke={RED} strokeWidth={9} fill="none" strokeLinejoin="round" />
        {(() => { const i = pts[pts.length - 1]; return <Boat x={160 + i * 10} y={base(i) - 14} s={0.42} r={-14} c={RED} sail="#FFF6E0" />; })()}</L>
      <L d={0}>{f < c[7] - 34 ? <Tag t={c[6] - 2} x={560} y={190} size={62} font="head">A few years</Tag> : null}<Tag t={c[7] - 2} x={560} y={190} size={66} font="head" fill={SUN}>Many years</Tag><Tag t={c[7] + 10} x={1530} y={700} size={48} font="head" fill="#2B7F9E" ink="#fff">What businesses earn</Tag><Tag t={c[7] + 18} x={560} y={400} size={48} font="head" fill={RED} ink="#fff">What people feel</Tag></L>
    </Stage>
  );
};

/* ================= 10. buy the haystack ================= */
const Hay: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={400} ry={26} fill="#1a1030" opacity={0.18} /><Paper d="M-390 0Q-430 -200 -270 -340Q-120 -470 10 -470Q160 -460 280 -330Q430 -190 390 0Z" fill="#E9B44C" lift={16} dir={1} />{range(70).map((i) => { const a = rnd("ha" + i, -1, 1), h = rnd("hb" + i, 0.2, 0.9), w = 370 * Math.sqrt(1 - h * h * 0.9); return <path key={i} d={`M${a * w} ${-h * 440}l${rnd("hc" + i, -40, 40)} ${rnd("hd" + i, 26, 62)}`} stroke={i % 2 ? "#C98B30" : "#F8D88A"} strokeWidth={7} strokeLinecap="round" />; })}{children}</g>;
const Needle: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const sold = f > c[2] - 6;
  return (
    <Stage z={kf(f, [0, c[1], c[2], dur], [1.02, 1.12, 1.0, 1.06])}>
      <L d={0}><Sky c={["#3A8FD8", "#A9DCEC", "#FFE8B8"]} /></L><L d={0.08}><Sun x={1600} y={200} r={86} rays /></L><L d={0.4}><Hill y={760} amp={50} c="#A9C878" seed="nd" trees="round" tc="#7FA85C" ts={0.45} /></L><L d={0.9}><Hill y={930} amp={6} c="#D9B45C" seed="nf" grass /></L>
      <L><Hay x={1080} y={980} s={1.22} />{sold ? <><Pop t={c[2] - 6} x={1080} y={620} r={-5}><Paper d={rr(-250, -90, 500, 180, 18)} fill={RED} lift={14} dir={1} /><T size={110} font="head" fill="#fff">All of it!</T></Pop><Burst x={1080} y={620} q={R(f, c[2] - 4, 26)} c="#FFE27A" n={26} s={2} /></> : null}
        <Star who="young" x={420} y={1010} s={1.45} feel={sold ? "joy" : "grit"} look={0.8} pose={sold ? { l: [120, 14], r: [120, 14] } : { l: [26, 30], r: [84 + osc(f, 40, 8), 10] }} holdR={sold ? null : <g transform="translate(60 -20)"><path d="M-50 30L-10 -4" stroke="#6B3F28" strokeWidth={20} strokeLinecap="round" /><circle cx={34} cy={-40} r={60} fill="#EAF6FF" fillOpacity={0.45} stroke={BRASS} strokeWidth={14} /></g>} />
        {f > c[1] - 6 && !sold ? <Pop t={c[1] - 6} x={620} y={250}><Paper d={rr(-190, -76, 380, 152, 20)} fill="#FFF9EA" lift={12} dir={1} /><path d="M-130 30L120 -34" stroke="#8A94A8" strokeWidth={12} strokeLinecap="round" /><circle cx={112} cy={-32} r={9} fill="#FFF9EA" /><Check x={150} y={-60} t={c[1] + 16} s={1} no /></Pop> : null}<Tag t={c[2] + 6} x={960} y={180} size={80} font="head" fill={SUN}>Buy the haystack</Tag></L>
      <Drift kind="dust" c={["#F8D88A"]} n={26} />
    </Stage>
  );
};
const Inside: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = S(f, c[4] - 4, 11);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.2])} x={kf(f, [0, dur], [0, 40])} y={kf(f, [0, dur], [20, -20])}>
      <L d={0}><rect x={-300} y={-300} width={2600} height={1800} fill="#C98B30" /></L><L d={0.3}>{range(110).map((i) => <path key={i} d={`M${rnd("ia" + i, -100, 2000)} ${rnd("ib" + i, -50, 1150)}l${rnd("ic" + i, -90, 90)} ${rnd("id" + i, 40, 130)}`} stroke={i % 2 ? "#E9B44C" : "#F8D88A"} strokeWidth={11} strokeLinecap="round" />)}</L>
      <L><Glow x={1080} y={520} r={520 * g} c="#FFF3B0" o={0.95} />{[...range(84).filter((i) => i !== 35), 35].map((i) => { const x = 210 + (i % 14) * 116 + (Math.floor(i / 14) % 2) * 40, y = 250 + Math.floor(i / 14) * 118, star = i === 35; return <Tile key={i} i={i * 3} x={star ? 1080 : x + rnd("ix" + i, -14, 14)} y={star ? 520 : y + rnd("iy" + i, -14, 14)} s={(star ? 1.2 + g * 1.5 : 1.25) * S(f, (i % 14) * 1.2 + Math.floor(i / 14) * 2, 14)} r={star ? osc(f, 50, 4) : rnd("ir" + i, -14, 14)} gold={star && g > 0.3} />; })}
        <Tag t={c[3] - 2} x={700} y={140} size={62} font="head" out={c[4] + 10}>One cheap fund</Tag><Tag t={c[4] + 4} x={1080} y={720} size={56} font="head">The next great one</Tag><Tag t={c[5]} x={1080} y={300} size={62} font="hand" fill="#FFF3DC" r={4}>Name: ?</Tag></L>
    </Stage>
  );
};
const Three: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const card = (x: number, t: number, name: string, col: string, art: React.ReactNode) => <Pop t={t - 4} x={x} y={530} r={osc(f, 90, 1.4, x)}><Paper d={rr(-240, -290, 480, 580, 26)} fill="#FFF9EA" lift={16} dir={1} /><Paper d={rr(-200, -250, 400, 340, 18)} fill={col} lift={4} dir={1} />{art}<T y={190} size={60} max={11} font="head">{name}</T><Check x={214} y={-264} t={t + 10} s={1.2} /></Pop>;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.06])}>
      <Wood c="#4B3A2E" /><L><Glow x={960} y={400} r={1200} o={0.6} />
        {card(400, c[6], "Broad", "#8FD0E4", <g>{range(12).map((i) => <Tile key={i} i={i * 3} x={-132 + (i % 4) * 88} y={-168 + Math.floor(i / 4) * 88} s={1} />)}</g>)}
        {card(960, c[7], "Almost free", "#F8D88A", <g transform="translate(0 -70)"><Trifle x={-70} y={100} s={0.46} /><Coin x={90} y={30} s={1.5} c="#C97A46" /></g>)}
        {card(1520, c[8], "Stay the course", "#B8D8A8", <g transform={`translate(0 -80) rotate(${osc(f, 70, 7)})`}><circle r={92} fill="none" stroke="#7B4A34" strokeWidth={24} />{range(8).map((i) => <path key={i} d="M0 -30V-140" stroke="#7B4A34" strokeWidth={17} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}<circle r={34} fill={BRASS} /></g>)}</L><L d={0}><Embers n={14} /></L>
    </Stage>
  );
};
const Weather: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.14])} x={shake(f, c[9], 16)}>
      <L d={0}><Sky c={STORM} /><CloudBank y={110} c="#1F2748" lit="#55669A" seed="cw" flip r={180} v={1.2} /></L><L d={0}><Rain v={1.3} o={0.6} /></L>
      <L><Water y={700} a={26} sharp={0.6} n={2} c={["#3F6488", "#2B4668"]} /><g transform={`translate(960 ${760 + osc(f, 46, 30)}) rotate(${osc(f, 46, 9)})`}><Boat x={0} y={0} s={1.5} c="#E9B44C" sail="#FFF6E0"><Star who="young" x={-150} y={-30} s={0.62} feel="grit" look={0.7} shadow={false} pose={{ l: [30, 40], r: [70, 40] }} />{range(8).map((i) => <Tile key={i} i={i * 3} x={-60 + (i % 4) * 50} y={-74 - Math.floor(i / 4) * 48} s={0.68} r={rnd("cx" + i, -8, 8)} />)}</Boat></g><Water y={840} a={26} sharp={0.6} n={2} k0={5} c={["#2B4668", "#1C3150"]} />
        {[["Bad picks", c[10] - 24, 400, true], ["High costs", c[10] + 2, 960, true], ["Storms", c[11] - 4, 1540, false]].map(([n, t, x, ok], i) => <g key={i}><Tag t={t as number} x={x as number} y={230} size={64} font="head" fill={ok ? undefined : RED} ink={ok ? undefined : "#fff"}>{n as string}</Tag><Check x={(x as number) + 190} y={170} t={(t as number) + 10} s={1.1} no={!ok} /></g>)}</L>
    </Stage>
  );
};

/* ================= 12. your turn ================= */
const ACT: Steps[number][2][] = [
  <g key="a"><Paper d={rr(-40, -52, 80, 104, 8)} fill="#fff" lift={5} dir={1} /><T y={4} size={60} font="head" fill={RED}>%</T></g>,
  <g key="b" transform="translate(0 44) scale(.42)"><Paper d="M-100 0V-150Q0 -220 100 -150V0Z" fill={RED} lift={6} dir={1} /><T y={-80} size={110} font="head" fill="#fff">0</T></g>,
  <g key="c" transform="translate(0 46) scale(.16)"><Hay x={0} y={0} /></g>,
  <g key="d"><Paper d={rr(-44, -44, 88, 88, 16)} fill="#fff" lift={5} dir={1} />{[[-20, -20], [20, 20], [0, 0], [20, -20], [-20, 20]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={9} fill={PLUM} />)}</g>,
];
const STEPS: Steps = [["Find the expense ratio", "of every fund you own", ACT[0]], ["Clear expensive debt", "and keep some cash", ACT[1]], ["One broad, cheap fund", "the same amount every month", ACT[2]], ["Fun money: 5% at most", "for the love of picking", ACT[3]]];
const Switch: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const w = R(f, 6, dur - 20);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.1])}>
      <L d={0}><Sky c={["#4C70B0", "#B8C8DC", "#FFE0B0"]} /></L><L d={0.4}><Hill y={780} amp={50} c="#9AB88A" seed="sw" trees="round" tc="#7A9A6A" ts={0.45} /></L>
      <L><Paper d="M-300 920H2300V1500H-300Z" fill="#B09070" lift={12} /><Paper d={rr(150, 470, 330, 450, 16)} fill="#8A84A0" lift={12} dir={1} /><T x={315} y={560} size={54} max={8} font="head" fill="#fff">Old fund</T><Paper d={rr(1440, 470, 330, 450, 16)} fill={GOOD} lift={12} dir={1} /><T x={1605} y={560} size={54} max={8} font="head" fill="#fff">Cheap fund</T><rect x={250} y={700} width={130} height={220} fill="#3E355E" /><rect x={1540} y={700} width={130} height={220} fill="#1E5A3C" />
        <Paper d={rr(1050, 560, 70, 380, 8)} fill="#4A4A63" lift={8} dir={1} /><g transform={`rotate(${-6 - 60 * R(f, c[5] + 6, 20)} 1086 700)`}><Paper d={rr(690, 684, 400, 34, 8)} fill="#FFF3DC" lift={8} dir={1} />{range(5).map((i) => <path key={i} d={`M${710 + i * 80} 684h36l-14 34h-36z`} fill={RED} />)}</g>
        <Star who="young" x={420 + w * 260} y={1010} s={1.3} feel="calm" look={0.8} pose={{ l: [40, 60], r: [60, 60] }} holdR={<Bag s={0.6} />} /><Tag t={8} x={1086} y={330} size={58} font="head" fill={SUN} sub="check before you switch">Exit fees? Taxes?</Tag></L>
    </Stage>
  );
};
const Fair: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = S(f, c[6] - 8, 11);
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.16])}>
      <Lamproom warm={1.05}><L><Star who="ezra" x={620} y={1000} s={1.55} feel="calm" talk={f < dur - 20} look={0.6} pose={{ l: [24, 30], r: [90, 20] }} />
        <g transform="translate(1340 860) scale(.92)"><Hay x={0} y={60} s={0.8} /></g><Pop t={c[6] - 8} x={1330} y={520}><Glow x={0} y={0} r={420 * g} c="#BFE3FF" o={0.7} /><Paper d="M-180 0a180 180 0 1 1 360 0a180 180 0 1 1 -360 0z" fill="#3E9AC8" lift={12} dir={1} /><clipPath id="glb"><circle r={180} /></clipPath><g clipPath="url(#glb)"><g transform={`translate(${((f * 1.2) % 520) - 260} 0)`}>{[-520, 0, 520].map((o) => <path key={o} transform={`translate(${o} 0)`} d="M-160 -90Q-90 -150 -30 -100Q-10 -50 -70 -20Q-60 50 -100 110Q-150 60 -150 0ZM60 -120Q150 -140 190 -70Q180 10 120 20Q110 90 70 60Q30 -20 60 -120Z" fill="#5DBB82" />)}</g></g></Pop>
        <Tag t={10} x={1330} y={210} size={48} font="body" out={c[6] - 14}>mostly American numbers</Tag><Tag t={c[6] + 2} x={1330} y={230} size={58} font="head" fill={SUN}>The whole world</Tag></L></Lamproom>
    </Stage>
  );
};
const PayFor: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])}>
      <L d={0}><Sky c={DUSK} /></L><L d={0.1}><Glow x={960} y={560} r={900} c="#FFE0A0" o={0.6} /></L><L d={0.4}><Hill y={800} amp={36} c="#7A5A86" seed="pf" /></L><L d={0.6}><Water y={840} a={7} n={3} c={["#5A5C94", "#33407E"]} /></L>
      <L>{range(8).map((i) => <Sailer key={i} i={i} x={210 + (i % 4) * 500 + (i > 3 ? 180 : 0)} y={i > 3 ? 960 : 850} s={i > 3 ? 0.76 : 0.56} flag={c[1] - 8 + i * 4} />)}
        <Pop t={c[0] - 26} x={960} y={330}><Paper d={rr(-640, -170, 1280, 340, 26)} fill="#FFF9EA" lift={16} dir={1} /><T y={-60} size={84} font="head">You get what</T><T y={56} size={84} font="head" fill={RED}>you don't pay for</T></Pop></L>
    </Stage>
  );
};

const film: Film = {
  yacht: (p) => <Cuts {...p} shots={[[0, YachtReveal], [p.c[3] - 44, Socks], [p.c[4] - 34, FinchIntro], [p.c[6] - 34, TakeTwo]]} />,
  race: (p) => <Cuts {...p} shots={[[0, SpringPick], [p.c[3] - 14, AutumnEmpty], [p.c[7] - 74, TwoPiles], [p.c[9] - 100, EveryBoat], [p.c[11] - 40, Wonder]]} />,
  cta: FreeBill,
  fireside: (p) => <Cuts {...p} shots={[[0, Fireside], [p.c[2] - 22, Fund], [p.c[4] - 30, Folly]]} />,
  family: (p) => <Cuts {...p} shots={[[0, Own], [p.c[2] - 70, Together], [p.c[4] - 34, Whisper], [p.c[7] - 130, Sliced], [p.c[9] - 40, Away]]} />,
  minus: (p) => <Cuts {...p} shots={[[0, Sum], [p.c[5] - 34, WinLose]]} />,
  trifle: (p) => <Cuts {...p} shots={[[0, Small], [p.c[2] - 14, FiftyYears], [p.c[7] - 40, Eaten]]} />,
  champions: (p) => <Cuts {...p} shots={[[0, Trophy], [p.c[2] - 60, Gone], [p.c[4] - 26, FallingStar], [p.c[7] - 40, TwoHoles]]} />,
  tide: (p) => <Cuts {...p} shots={[[0, Tide], [p.c[4] - 34, Splash], [p.c[6] - 34, LongLine]]} />,
  haystack: (p) => <Cuts {...p} shots={[[0, Needle], [p.c[3] - 24, Inside], [p.c[6] - 40, Three], [p.c[9] - 50, Weather]]} />,
  out: (p) => <Cuts {...p} shots={[[0, ShortTalk], [p.c[2] - 60, BuyAll], [p.c[6] - 44, Clerk], [p.c[8] - 44, QuietLife], [p.c[10] - 24, Silver], [p.c[12] - 50, Mine]]} />,
  turn: (p) => <Cuts {...p} shots={[[0, Point], [p.c[1] - 14, (q) => <Notebook {...q} steps={STEPS} />], [p.c[5] - 110, Switch], [p.c[6] - 170, Fair]]} />,
  close: (p) => <Cuts {...p} shots={[[0, PayFor], [p.c[2] - 30, (q) => <Night {...q}><Sailer i={7} x={1180} y={930} s={0.5} flag={-99} /></Night>]]} />,
  thumb: () => (
    <Stage z={1.02}>
      <L d={0}><Sky c={["#1F6FC0", "#7CC8E8", "#FFE8B0"]} /></L><L d={0.4}><Glow x={600} y={500} r={900} o={0.7} /></L>
      <L><Yacht x={600} y={1050} s={1.25}><Finch x={-30} y={-200} s={1.2} feel="joy" look={0.6} l={[40, 110]} r={[120, 14]} shadow={false} /></Yacht><Water y={1060} a={7} n={1} c={["#2B6F94", "#2B6F94"]} /><Star who="young" x={1540} y={1390} s={2.4} feel="sad" look={-0.8} pose={{ l: [30, 20], r: [24, 14] }} shadow={false} /><Big x={960} y={130} t={-99} size={170} max={24} fill="#FFE27A" world>He got rich. Not me.</Big></L>
    </Stage>
  ),
};
export default film;
