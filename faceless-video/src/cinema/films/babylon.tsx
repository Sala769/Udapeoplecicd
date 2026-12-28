import { useCurrentFrame } from "remotion";
import type { Film } from ".";
import type { SceneP } from "../Film";
import { Horse } from "../carriage";
import { Lantern, Star } from "../cast";
import { Burst, Cuts, Glints } from "../cuts";
import { Boat, Water } from "../harbor";
import { Big, L, Paper, Pop, R, S, Stage, T, Tag, kf, mix, osc, range, rnd, rr } from "../lib";
import { Embers, Glow, Haze, Rain, shake } from "../light";
import { Outfit, Person } from "../people";
import { Book, Coin, Hill, Palm, Room, Sky, Stack, Stars, Sun, Table } from "../props";
import { Folk } from "../villagers";
import { AskBuilder, Awake, ClayPot, ComesIn, Cottage, ExceptOne, GoodMoney, LineAgain, Moth, PaintBoat, Pity, Purse, SameBread, Searching, Springs, TenYears, TheLine, TillMorning, Tobias, Treasures, TwoCoins, UnderBlanket } from "./babylon-bay";
import { DAY, TEAL } from "./commonsense-bay";
import { Lamproom, Moon } from "./ezra";
import { GOOD, PLUM, STORM, SUN } from "./intelligent-bay";
import { Notebook, Point, Steps } from "./psychology";
import { C3, NIGHT, Night, RED } from "./psychology-bay";

/** The Richest Man in Babylon, told by Ezra. His cottage and Tobias the thief are in babylon-bay.tsx. */
const bansir: Outfit = { skin: "#B9805A", hair: "#3A2A28", style: "messy", top: "#A8653A", wear: "apron", legs: "#6B4632", beard: true };
const arkad: Outfit = { skin: "#C98F66", hair: "#2B2230", style: "curly", top: "#2F6FB0", wear: "dress", beard: true };
const scribe: Outfit = { skin: "#C98F66", hair: "#2B2230", style: "curly", top: "#D9CBB4", wear: "dress" };
const lender: Outfit = { skin: "#E0AE86", hair: "#F1EDE6", style: "bald", top: "#7A2F6E", wear: "dress", beard: true };
const mason: Outfit = { skin: "#A86E4C", hair: "#22161A", style: "short", top: "#C8704A", wear: "apron", legs: "#6B4632", stache: true };
const son: Outfit = { skin: "#C98F66", hair: "#3A2A28", style: "part", top: "#2E9A66", wear: "dress" };
const dabasir: Outfit = { skin: "#B9805A", hair: "#2B2230", style: "messy", top: "#A5946E", wear: "dress", beard: true };
const DESERT: C3 = ["#4F9BD0", "#BFE0DC", "#FFE3A8"], EVE: C3 = ["#4A3A78", "#D0707A", "#FFC27A"];
/** The city: a stepped tower, the blue gate with its golden rosettes, palms and sand. */
const Babylon: React.FC<{ sky?: C3; night?: boolean; gate?: number; children?: React.ReactNode }> = ({ sky = DESERT, night, gate = 420, children }) => (
  <>
    <L d={0}><Sky c={sky} />{night ? <Stars n={110} h={600} /> : null}</L><L d={0.08}>{night ? <Moon x={1560} y={190} r={70} /> : <Sun x={1500} y={230} r={86} rays />}</L><L d={0.3}><Hill y={760} amp={40} c={mix("#D9A766", sky[1], 0.45)} seed="bd" /></L>
    <L d={0.5}><g transform="translate(1180 850)" opacity={0.92}>{range(5).map((i) => <Paper key={i} d={rr(-360 + i * 66, -110 - i * 92, 720 - i * 132, 112, 4)} fill={mix(["#C8925A", "#D9A766", "#C8925A", "#D9A766", "#3E86C8"][i], sky[1], 0.22)} lift={6} dir={1} />)}<path d="M-34 0L-14 -380H14L34 0Z" fill={mix("#F0D19A", sky[1], 0.2)} />{[[-300, -40], [-210, -130], [280, -40], [210, -130]].map(([x, y], i) => <circle key={i} cx={x} cy={y - 70} r={26} fill="#5F8F5A" />)}</g></L><Haze y={840} h={180} c={sky[2]} o={0.4} />
    <L d={0.8}><g transform={`translate(${gate} 880)`}><Paper d="M-250 0V-520H-220V-556H-180V-520H-150V-556H-110V-520H-90V-400H90V-520H110V-556H150V-520H180V-556H220V-520H250V0H96V-190Q96 -290 0 -290Q-96 -290 -96 -190V0Z" fill={mix("#2A62A8", sky[0], 0.12)} lift={12} dir={1} /><path d="M-240 -480H-96M96 -480H240M-240 -330H-96M96 -330H240M-240 -170H-96M96 -170H240" stroke={SUN} strokeWidth={11} />{range(12).map((i) => <circle key={i} cx={(i % 2 ? 1 : -1) * (130 + (Math.floor(i / 2) % 2) * 76)} cy={-425 + Math.floor(i / 4) * 160} r={16} fill={i % 3 ? "#F3E3C2" : SUN} />)}<path d="M-96 -190Q-96 -290 0 -290Q96 -290 96 -190" stroke={SUN} strokeWidth={15} fill="none" /></g><Palm x={gate + 370} y={890} s={0.9} /><Palm x={gate - 360} y={890} s={0.8} flip /></L>
    <L><Paper d="M-500 880Q700 850 2500 886V1600H-500Z" fill={mix(night ? "#5B4E7E" : "#E3BC7C", sky[1], 0.1)} lift={10} />{children}</L>
  </>
);
const Inside: React.FC<{ night?: boolean; children?: React.ReactNode }> = ({ night, children }) => (
  <><Room wall={night ? "#5E3E56" : "#C98A56"} floor={night ? "#4A3240" : "#A8653A"} y={890} stripe={false} /><L d={0.6}>{range(14).map((i) => <rect key={i} x={-160 + i * 170} y={90} width={90} height={26} fill={i % 2 ? "#2A62A8" : SUN} opacity={night ? 0.5 : 0.9} />)}<Paper d="M1430 640V360Q1430 210 1560 210Q1690 210 1690 360V640Z" fill={night ? "#16224E" : "#BFE0DC"} lift={8} dir={1} />{night ? range(7).map((i) => <circle key={i} cx={1460 + rnd("is" + i, 0, 200)} cy={300 + rnd("iy" + i, 0, 260)} r={4} fill="#fff" />) : <Palm x={1560} y={640} s={0.42} />}</L><L>{children}</L></>
);
const OilLamp: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><Paper d="M-70 0Q-80 -44 -20 -46Q40 -46 92 -62L100 -46Q60 0 20 4H-40Q-66 6 -70 0Z" fill="#C8704A" lift={5} dir={1} /><path d={`M96 ${-120 + osc(f, 9, 7)}Q122 -72 96 -54Q70 -72 96 ${-120 + osc(f, 9, 7)}Z`} fill="#FFB347" /><path d="M96 -90Q106 -68 96 -58Q86 -68 96 -90Z" fill="#FFF3C8" /></g>; };
const Tablet: React.FC<{ s?: number; n?: number; q?: number; c?: string; children?: React.ReactNode }> = ({ s = 1, n = 6, q = 1, c = "#C98F5E", children }) => (
  <g transform={`scale(${s})`}><Paper d="M-150 -190Q0 -214 150 -190Q166 0 150 190Q0 208 -150 190Q-166 0 -150 -190Z" fill={c} lift={10} dir={1} />{children ?? range(Math.round(n * 6 * q)).map((i) => <path key={i} d={`M${-112 + (i % 6) * 42} ${-140 + Math.floor(i / 6) * 48}l${8 + (i * 7) % 12} ${(i % 3) * 6}l-10 ${12 - (i % 2) * 8}M${-100 + (i % 6) * 42} ${-144 + Math.floor(i / 6) * 48}v20`} stroke="#6B3F28" strokeWidth={6} strokeLinecap="round" fill="none" />)}</g>
);
const Chariot: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M80 -90H420" stroke="#7B4A34" strokeWidth={20} strokeLinecap="round" /><Paper d="M-150 -100Q-160 -230 -110 -260Q40 -220 110 -330Q150 -200 120 -100Z" fill={RED} lift={10} dir={1} /><path d="M-134 -210Q20 -170 118 -280" stroke={SUN} strokeWidth={14} fill="none" /><circle cx={0} cy={-150} r={30} fill={SUN} /><g transform={`translate(-20 -76) rotate(${f * 0.4})`}><circle r={74} fill="none" stroke={SUN} strokeWidth={17} />{range(4).map((i) => <path key={i} d="M-70 0H70" stroke={SUN} strokeWidth={11} transform={`rotate(${i * 45})`} />)}<circle r={18} fill="#8A5A1E" /></g></g>; };
const Camel: React.FC<{ x: number; y: number; s?: number; walk?: number; flip?: boolean }> = ({ x, y, s = 1, walk = 0, flip }) => { const f = useCurrentFrame(), w = walk ? Math.sin((f / 30) * walk * 6.28) : 0; return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><ellipse rx={170} ry={14} fill="#1a1030" opacity={0.18} />{[-110, -70, 70, 110].map((lx, i) => <g key={lx} transform={`translate(${lx} -150) rotate(${(i % 2 ? 1 : -1) * w * 18})`}><path d="M0 0V146" stroke={i % 2 ? "#B9854E" : "#C99A5E"} strokeWidth={24} strokeLinecap="round" /></g>)}<Paper d="M-160 -150Q-170 -220 -110 -226Q-90 -310 -40 -300Q0 -290 0 -236Q20 -310 66 -296Q100 -280 110 -226Q160 -230 180 -300Q190 -360 200 -390L250 -380Q246 -240 190 -170Q150 -130 100 -130H-120Q-154 -130 -160 -150Z" fill="#D9A766" lift={8} dir={1} /><Paper d="M196 -376Q190 -430 232 -430Q262 -430 300 -396Q306 -370 276 -366L238 -364Z" fill="#D9A766" lift={4} dir={1} /><path d="M214 -400q12 -8 24 0" stroke="#4A3B45" strokeWidth={6} fill="none" /><path d="M208 -424l-8 -26l22 16" fill="#B9854E" /><path d="M-160 -190q-26 40 -10 70" stroke="#B9854E" strokeWidth={9} fill="none" /></g>; };
/** A coin on two legs; the "children" of Arkad's savings. */
const Kid: React.FC<{ x: number; y: number; s?: number; i?: number; feel?: "joy" | "wow"; c?: string }> = ({ x, y, s = 1, i = 0, feel = "joy", c }) => { const f = useCurrentFrame(), h = Math.abs(osc(f + i * 7, 22, 16)); return <g transform={`translate(${x} ${y - h * s}) scale(${s})`}><path d="M-14 -18V0M14 -18V0M-44 -52L-66 -84M44 -52L66 -84" stroke="#8A5A1E" strokeWidth={10} strokeLinecap="round" /><Paper d="M-46 -60a46 46 0 1 0 92 0a46 46 0 1 0 -92 0z" fill={c ?? "#F2B632"} lift={5} dir={1} /><circle cy={-60} r={36} fill="none" stroke="#C9862E" strokeWidth={5} /><circle cx={-13} cy={-66} r={6} fill="#3E2350" /><circle cx={13} cy={-66} r={6} fill="#3E2350" />{feel === "joy" ? <path d="M-15 -50Q0 -34 15 -50" stroke="#3E2350" strokeWidth={6} fill="none" strokeLinecap="round" /> : <ellipse cy={-44} rx={8} ry={10} fill="#3E2350" />}</g>; };
const Cover: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => <Book x={x} y={y} s={s} r={r} c="#A5432F" title="The Richest Man in Babylon" by="George S. Clason" art={<g transform="translate(0 50)">{range(4).map((i) => <rect key={i} x={-96 + i * 24} y={-i * 28} width={192 - i * 48} height={30} fill={i % 2 ? "#F2C14A" : "#E0A83E"} />)}</g>} />;

/* ================= 4. the book ================= */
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
const teller: Outfit = { skin: "#F0C3A0", hair: "#3A2A28", style: "part", top: "#33334E", wear: "vest", tie: RED, legs: "#2B2B42", glasses: true };
const lady: Outfit = { skin: "#8A5436", hair: "#22161A", style: "bob", top: "#2E9A66", wear: "dress" };
const BankTale: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, c[3] - 10, 24);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])} x={kf(f, [0, dur], [-20, 30])}>
      <Room wall="#3F6A5E" floor="#6B4632" y={880} /><L><Glow x={1000} y={430} r={800} o={0.6} /><Paper d={rr(960, 160, 640, 130, 12)} fill="#7B4A34" lift={10} dir={1} /><T x={1280} y={228} size={82} font="head" fill={SUN}>Bank</T><Person o={teller} x={1280} y={960} s={1.45} mood="happy" look={-0.8} talk pose={{ l: [84 - q * 10, 14], r: [24, 40] }} /><Paper d={rr(900, 760, 800, 330, 12)} fill="#8A5433" lift={12} dir={1} /><path d="M900 816H1700" stroke="#6B3F28" strokeWidth={9} />{range(4).map((i) => <path key={i} d={`M${950 + i * 220} 330V750`} stroke={SUN} strokeWidth={9} opacity={0.55} />)}
        <Person o={lady} x={470} y={1050} s={1.5} mood={q > 0.9 ? "wow" : "happy"} look={0.8} pose={{ l: [24, 14], r: [84, 24] }} /><g transform={`translate(${1090 - q * 370} ${620 + q * 20}) rotate(${-8 - q * 6})`}><Paper d={rr(-90, -120, 180, 240, 8)} fill="#F6E7C5" lift={9} dir={1} />{range(3).map((i) => <rect key={i} x={-60 + i * 16} y={30 - i * 26} width={120 - i * 32} height={26} fill={i % 2 ? SUN : "#C8704A"} />)}<path d="M-60 -80H60M-60 -56H30" stroke="#7B4A34" strokeWidth={9} /></g>
        <Tag t={c[2]} x={480} y={200} size={76} font="head" fill={SUN}>1920s</Tag><Tag t={c[3] + 8} x={500} y={370} size={54} font="hand">Free stories</Tag></L>
    </Stage>
  );
};
const KnewPurse: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const m = R(f, c[5] - 6, 60, (x) => x);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])}>
      <Lamproom warm={1.05}><L><Star who="ezra" x={620} y={1040} s={1.7} feel="smug" look={0.7} talk pose={{ l: [24, 40], r: [86, 24] }} /><Glow x={1180} y={620} r={360} o={0.7} /><Purse x={1130} y={620} s={2} flip={R(f, c[5] - 26, 18)} />{m > 0 ? <Moth x={1130 + m * 380} y={760 - m * 460 + osc(f, 18, 30)} s={1.4} /> : null}</L></Lamproom>
    </Stage>
  );
};

/* ================= 5. two friends ================= */
const ChariotMaker: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])} x={kf(f, [0, dur], [-40, 30])}>
      <Babylon><Chariot x={1230} y={1010} s={1.35} /><Glints t={c[1]} at={[[1020, 640], [1400, 540], [1260, 760]]} s={1.3} /><Person o={bansir} x={700} y={1050} s={1.5} mood={f > c[2] - 10 ? "sad" : "happy"} look={0.6} pose={f > c[2] - 14 ? { l: [40, 90], r: [40, 90] } : { l: [30, 14], r: [100 + Math.max(0, osc(f, 12, 34)), 34] }} holdR={f < c[2] - 14 ? <g transform="rotate(20)"><path d="M0 24V-60" stroke="#7B4A34" strokeWidth={12} /><Paper d={rr(-40, -86, 80, 36, 7)} fill="#6A6F88" lift={4} dir={1} /></g> : null} />{f > c[2] - 14 ? <Pop t={c[2] - 12} x={700} y={800}><Purse x={0} y={0} s={1.1} /></Pop> : null}<Tag t={c[0]} x={700} y={330} size={68} font="head">Bansir</Tag><Tag t={c[2]} x={940} y={560} size={52} font="hand" r={4}>empty</Tag></Babylon>
    </Stage>
  );
};
const RichFriend: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = S(f, c[5] - 14, 14), ask = f > c[6] - 70;
  return (
    <Stage z={kf(f, [0, c[5], dur], [1.0, 1.04, 1.14])} x={kf(f, [0, dur], [-20, ask ? 10 : 30])}>
      <Babylon sky={EVE} gate={300}><Glow x={1250} y={620} r={700 * g} o={0.9} />{g > 0 ? range(5).map((i) => <Stack key={i} x={[920, 1010, 1500, 1590, 1680][i]} y={1040} n={Math.round([7, 12, 14, 9, 5][i] * g)} s={1.25} />) : null}<Person o={g > 0.3 ? arkad : scribe} x={1250} y={1050} s={1.55} mood="happy" look={-0.6} talk={ask && f > c[6] + 30} pose={{ l: [60, 40], r: [50, 90] }} />{g > 0.3 ? <Paper d="M1200 468L1192 416L1222 440L1250 404L1278 440L1308 416L1300 468Z" fill={SUN} lift={4} dir={1} /> : null}{ask ? <Person o={bansir} x={600} y={1060} s={1.5} mood="sad" look={0.8} talk pose={{ l: [30, 14], r: [84, 40] }} /> : null}<Tag t={c[3]} x={1250} y={270} size={72} font="head" fill={SUN}>Arkad</Tag><Tag t={c[6]} x={620} y={330} size={66} font="hand">Why not us?</Tag></Babylon>
    </Stage>
  );
};
const NightTablet: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, 0, c[9], (x) => x), s = f > c[10] - 110;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.14])} x={kf(f, [0, dur], [-30, 40])}>
      <Inside night><Glow x={980} y={640} r={760} o={0.9} flicker /><Person o={scribe} x={600} y={1040} s={1.55} mood={s ? "calm" : "worry"} look={0.7} talk={s} pose={{ l: [30, 14], r: [74 + (s ? 0 : osc(f, 7, 9)), 24] }} /><Table x={960} y={1050} w={720} />{f > c[9] - 30 ? <Person o={lender} x={1430} y={1050} s={1.55} mood={s ? "wow" : "smug"} look={-0.7} pose={{ l: [70, 30], r: [40, 80] }} /> : null}<g transform="translate(960 730) rotate(-4)"><Tablet s={0.95} q={q} /></g><OilLamp x={1230} y={930} s={0.8} /><Tag t={c[7]} x={560} y={250} size={60} font="head" out={c[9]}>Arkad the scribe</Tag>{s ? <><Tag t={c[10] - 100} x={1330} y={260} size={56} font="hand" out={c[10] - 10}>Your price? Coins?</Tag><Tag t={c[10]} x={620} y={260} size={76} font="head" fill={SUN}>The secret</Tag></> : null}</Inside>
    </Stage>
  );
};

/* ================= 6. the secret ================= */
const Whisper: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const on = S(f, c[1] - 8, 14);
  return (
    <Stage z={kf(f, [0, dur], [1.1, 1.26])} y={30}>
      <Inside night><Glow x={960} y={700} r={800} o={0.95} flicker /><Person o={scribe} x={570} y={1330} s={2.2} mood={on > 0.5 ? "wow" : "calm"} look={0.8} pose={{ l: [20, 14], r: [30, 14] }} /><Person o={lender} x={1330} y={1330} s={2.2} mood="calm" look={-0.8} talk pose={{ l: [40, 124], r: [20, 14], lean: -7 }} /><OilLamp x={930} y={960} s={1} />{on > 0 ? <g transform={`translate(950 360) scale(${on})`}><Glow x={0} y={0} r={360} o={0.9} /><Tablet s={0.98}><T y={-90} size={44} font="head" fill="#4A2A1C">A part of all</T><T y={-26} size={54} font="head" fill="#4A2A1C">you earn</T><T y={46} size={54} font="head" fill="#8C2A1E">is yours</T><T y={110} size={54} font="head" fill="#8C2A1E">to keep</T></Tablet></g> : null}</Inside>
    </Stage>
  );
};
const IsThatAll: React.FC<SceneP> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])}>
      <Inside night><Glow x={960} y={600} r={760} o={0.8} flicker /><Person o={scribe} x={700} y={1050} s={1.7} mood="wow" look={0.6} talk pose={{ l: [84, 60], r: [84, 60] }} />{range(7).map((i) => <g key={i} transform={`translate(${430 + i * 90} ${430 - Math.sin((i / 6) * 3.14) * 150 + osc(f + i * 8, 40, 9)})`}><Coin s={1.1} spin={f / 60 + i} /></g>)}<Person o={lender} x={1400} y={1050} s={1.6} mood="smug" look={-0.7} pose={{ l: [50, 110], r: [24, 14] }} /><Tag t={8} x={1040} y={190} size={66} font="hand" r={3}>But it's all mine!</Tag></Inside>
    </Stage>
  );
};
const PayWho: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const y = f > c[5] - 24;
  return (
    <Stage z={kf(f, [0, c[5] - 24, dur], [1.0, 1.04, 1.2])}>
      <Babylon sky={EVE} gate={1500}><Person o={scribe} x={960} y={1050} s={1.5} mood={y ? "wow" : "calm"} look={y ? 0 : osc(f, 70, 0.9)} pose={y ? { l: [40, 110], r: [40, 110] } : { l: [84, 14], r: [84, 14] }} /><g opacity={y ? 0.45 : 1}><Person o={{ ...mason, wear: "apron", top: "#F6EFE2" }} x={360} y={1050} s={1.4} mood="happy" look={0.7} pose={{ l: [24, 14], r: [80, 30] }} holdR={<Paper d="M-50 14Q-56 -30 0 -32Q56 -30 50 14Z" fill="#D9A05A" lift={4} dir={1} />} /><Person o={{ ...son, top: "#C2577E", hair: "#22161A", style: "bun" }} x={1560} y={1050} s={1.4} mood="happy" look={-0.7} pose={{ l: [80, 30], r: [24, 14] }} holdL={<g><path d="M-50 10Q0 26 56 8" stroke="#7B4A34" strokeWidth={17} strokeLinecap="round" /><path d="M-26 10Q-4 -28 20 8" stroke="#A8653A" strokeWidth={9} fill="none" /></g>} /></g>{[[c[3], 420], [c[4], 1500]].map(([t, x], i) => { const q = R(f, t - 8, 24, (v) => v); return q > 0 && q < 1 ? <Coin key={i} x={960 + (x - 960) * q} y={760 - Math.sin(q * 3.14) * 190} s={1.2} spin={q * 5} /> : null; })}<Tag t={c[3]} x={420} y={350} size={58} font="head" out={c[5] - 20}>The baker</Tag><Tag t={c[4]} x={1480} y={350} size={58} font="head" out={c[5] - 20}>The sandal maker</Tag><Tag t={c[5]} x={960} y={330} size={84} font="head" fill={RED} ink="#fff">And you?</Tag></Babylon>
    </Stage>
  );
};
const FirstCoin: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, c[7] - 22, 24, (x) => x);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])}>
      <Inside night><Glow x={960} y={560} r={860} o={0.9} flicker />{range(10).map((i) => i === 0 && q > 0 ? null : <Pop key={i} t={c[6] - 14 + i * 2} x={430 + i * 126} y={400 + osc(f + i * 7, 50, 6)}><Coin s={1.55} /></Pop>)}{q > 0 && q < 1 ? <Coin x={430} y={400 - Math.sin(q * 3.14) * 160 + q * 370} s={1.55} spin={q * 4} /> : null}<ClayPot x={430} y={1040} s={1.15} name="Arkad" n={q >= 1 ? 1 : 0} />{q >= 1 ? <Burst x={430} y={760} q={R(f, c[7] + 2, 26)} c="#FFE27A" n={22} s={1.8} /> : null}<Person o={lender} x={1250} y={1060} s={1.4} mood="happy" look={-0.7} talk pose={{ l: [84, 24], r: [24, 14] }} /><Tag t={c[6]} x={960} y={220} size={68} font="head">1 coin in 10</Tag><Tag t={c[7]} x={800} y={720} size={76} font="head" fill={SUN}>First!</Tag></Inside>
    </Stage>
  );
};

/* ================= 7. nine coins ================= */
const NineOut: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])}>
      <Room wall="#2F5F78" floor="#6B4632" y={900} /><L><Glow x={960} y={560} r={860} o={0.8} /><Table x={960} y={1070} w={1300} /><Purse x={960} y={790} s={2.9} />{range(10).map((i) => { const t0 = c[0] - 22 + i * 3, q = R(f, t0, 18, (x) => x), t1 = c[1] - 8 + i * 5, w = i < 9 ? R(f, t1, 24, (x) => x) : 0; return <g key={i}>{q > 0 && q < 1 ? <Coin x={420 + q * 540} y={300 - Math.sin(q * 3.14) * 160 + q * 220} s={1.2} spin={q * 5} /> : null}{w > 0 ? <Coin x={960 + ((i % 3) - 1) * 40 * (1 - w) + (560 + (i % 3) * 86 - 40) * w} y={520 - Math.sin(w * 3.14) * 230 + w * (380 - Math.floor(i / 3) * 78)} s={1.2} spin={(1 - w) * 4} /> : null}</g>; })}{f > c[2] - 8 ? <Pop t={c[2] - 6} x={960} y={840}><Glow x={0} y={0} r={200} o={1} /><Coin s={2} /></Pop> : null}<Tag t={c[0] - 4} x={420} y={210} size={62} font="head">10 in</Tag><Tag t={c[1]} x={1520} y={420} size={62} font="head">9 out</Tag><Tag t={c[2]} x={560} y={620} size={62} font="head" fill={SUN}>1 stays</Tag></L>
    </Stage>
  );
};
const SameLife: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])}>
      <L d={0}><Sky c={["#C98A56", "#D9A766", "#F0D19A"]} /></L><L>{[0, 1].map((k) => <g key={k} transform={`translate(${k * 960} 0)`}><rect x={-300 + k * 300} y={-300} width={k ? 1500 : 1260} height={1800} fill={k ? "#3A7A72" : "#8A5A78"} /><Person o={scribe} x={480} y={900} s={1.35} mood="happy" look={k ? -0.4 : 0.4} pose={{ l: [50, 100], r: [50 + osc(f + k * 9, 20, 14), 100] }} /><Table x={480} y={960} w={620} c="#A8653A" /><Paper d="M330 838Q340 786 400 784Q462 786 470 838Z" fill="#D9A05A" lift={5} dir={1} /><Paper d="M520 838H650L632 800H540Z" fill="#C8704A" lift={4} dir={1} /><path d="M544 800Q584 770 628 800" fill="#8CC65A" /><Pop t={6 + k * 10} x={480} y={230}><T size={170} font="head" fill="#FFF3DC">{k ? "9" : "10"}</T></Pop></g>)}<path d="M960 -300V1500" stroke="#FFF3DC" strokeWidth={16} /><Tag t={c[4]} x={960} y={420} size={62} font="hand">The same dinner</Tag></L>
    </Stage>
  );
};
const Swells: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = kf(f, [c[5] - 20, c[6] - 6, dur - 16], [0.42, 0.6, 1]);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])}>
      <Room wall="#5B3F7A" floor="#4A3240" y={920} /><L><Glow x={1080} y={520} r={820} o={0.5} /><path d="M640 190H1540V920H640Z" fill="none" stroke={SUN} strokeWidth={24} strokeDasharray="44 26" /><Tag t={6} x={1090} y={150} size={60} font="head" fill={SUN}>What you earn</Tag><g transform={`translate(1090 912) scale(${g * (1 + osc(f, 24, 0.02))})`}><Paper d="M-420 0Q-470 -340 -300 -560Q-160 -700 20 -680Q260 -690 360 -520Q470 -300 420 0Z" fill="#C2577E" lift={14} dir={1} /><circle cx={-110} cy={-430} r={54} fill="#fff" /><circle cx={110} cy={-430} r={54} fill="#fff" /><circle cx={-96} cy={-424} r={24} fill="#33264F" /><circle cx={124} cy={-424} r={24} fill="#33264F" /><path d={`M-150 -290Q0 ${-170 + osc(f, 14, 20)} 150 -290Z`} fill="#5B1F3A" /><path d="M-90 -274l24 34l24 -30zM30 -270l24 32l24 -36z" fill="#fff" /><T y={-120} size={88} font="head" fill="#FFF3DC">Necessary</T></g><Star who="young" x={330} y={1050} s={1.4} feel={g > 0.8 ? "wow" : "worry"} look={0.8} pose={{ l: [60, 60], r: [g > 0.8 ? 110 : 40, 60] }} /></L>
    </Stage>
  );
};
const WishShelf: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const w: [string, React.ReactNode, boolean][] = [["Friends", <path key="1" d="M-60 40Q-60 -40 0 -40Q60 -40 60 40ZM-26 -70a26 26 0 1 0 52 0a26 26 0 1 0 -52 0z" fill={TEAL} />, true], ["Gold hat", <path key="2" d="M-80 40Q0 60 80 40L46 26L40 -50H-40L-46 26Z" fill={SUN} />, false], ["Books", <g key="3"><rect x={-60} y={6} width={120} height={32} fill={RED} /><rect x={-50} y={-30} width={106} height={32} fill={GOOD} /><rect x={-60} y={-66} width={112} height={32} fill={PLUM} /></g>, true], ["Third sofa", <path key="4" d="M-84 44V-6Q-84 -24 -62 -24V-50H62V-24Q84 -24 84 -6V44Z" fill="#7C52D9" />, false]];
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.06])}>
      <Room wall="#2F6B5E" floor="#5A3A30" y={910} /><L><Glow x={1060} y={430} r={840} o={0.6} />{w.map(([n, art, ok], i) => { const m = ok ? 0 : S(f, c[8] - 8 + i * 4, 12); return <g key={n} transform={`translate(${680 + i * 300} ${430 + m * 330}) rotate(${m * (i % 2 ? 5 : -5)})`} opacity={1 - m * 0.45}><Pop t={8 + i * 8}><g><Paper d={rr(-128, -150, 256, 320, 16)} fill="#FFF9EA" lift={12} dir={1} />{art}<T y={122} size={42} font="head" fill="#33264F">{n}</T>{ok && f > c[7] + 6 ? <g transform={`translate(100 -130) scale(${S(f, c[7] + 6 + i * 5, 9)})`}><circle r={44} fill={GOOD} /><path d="M-20 0L-4 18L24 -16" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" /></g> : null}</g></Pop></g>; })}<Star who="young" x={330} y={1050} s={1.45} feel="calm" look={0.7} pose={{ l: [30, 100], r: [90, 20] }} /><Tag t={c[7]} x={820} y={180} size={60} font="head">Worth a coin</Tag><Tag t={c[8]} x={1500} y={190} size={60} font="hand">can wait</Tag></L>
    </Stage>
  );
};

/* ================= 8. the children ================= */
const Sails: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = f > c[2] - 40;
  return g ? (
    <Stage z={kf(f, [c[2] - 40, dur], [1.0, 1.16])}>
      <Babylon gate={1540}><Person o={mason} x={1280} y={1050} s={1.6} mood="happy" look={-0.7} pose={{ l: [84, 20], r: [24, 14] }} /><Person o={scribe} x={560} y={1050} s={1.6} mood={f > c[2] ? "sad" : "wow"} look={0.7} pose={{ l: [30, 14], r: [80, 20] }} /><Paper d="M800 780Q900 830 1040 780L1010 850H840Z" fill="#8A5433" lift={6} dir={1} />{range(7).map((i) => { const x = 832 + i * 30, y = 776 - (i % 3) * 22; return <g key={i} transform={`translate(${x} ${y})`}><path d="M-24 -8L-12 -26H12L24 -8L0 24Z" fill={["#8FD0E4", "#E88AAE", "#8CC65A"][i % 3]} opacity={0.85} /><path d="M-24 -8H24" stroke="#fff" strokeWidth={3} /></g>; })}<g stroke="#fff" strokeWidth={7} opacity={S(f, c[2], 6)}><path d="M860 740l20 30l-14 20M940 720l-10 34l20 20" fill="none" /></g><Tag t={c[2]} x={930} y={330} size={84} font="head" fill="#BFE0E8">Glass!</Tag></Babylon>
    </Stage>
  ) : (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])} x={kf(f, [0, dur], [-30, 40])}>
      <L d={0}><Sky c={DESERT} /></L><L d={0.08}><Sun x={1500} y={230} r={80} rays /></L><L><Water y={690} c={["#3F9CB4", "#2A6E94"]} /><g transform={`translate(${1000 + R(f, c[0] - 10, dur, (x) => x) * 460} ${740 + osc(f, 50, 10)})`}><Person o={mason} x={-80} y={-40} s={0.72} mood="happy" look={0.7} pose={{ l: [30, 14], r: [130 + osc(f, 14, 12), 14] }} /><Boat x={0} y={0} s={1.05} c="#C8704A" sail="#F3E3C2" /></g><Paper d="M-300 1500V860Q300 820 760 940Q900 1000 960 1500Z" fill="#E3BC7C" lift={12} /><Person o={scribe} x={460} y={1040} s={1.55} mood="happy" look={0.8} pose={{ l: [30, 14], r: [120 + osc(f, 16, 14), 14] }} /><Tag t={c[0]} x={620} y={210} size={60} font="head">A brickmaker...</Tag><Tag t={c[1]} x={1290} y={280} size={60} font="hand" r={4}>...buying jewels?</Tag></L>
    </Stage>
  );
};
const BakerStars: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])}>
      <L d={0}><Sky c={NIGHT} /><Stars n={150} h={900} /></L><L d={0.1}><Moon x={1560} y={230} r={84} /></L><L><Paper d="M-300 1400V900Q900 840 2300 910V1400Z" fill="#4A3F6E" lift={12} /><Folk who="baker" x={700} y={1030} s={1.75} feel="wow" look={0.8} pose={{ l: [30, 14], r: [118, 24] }} /><g transform={`translate(1000 560) rotate(${-34 + osc(f, 70, 5)})`}><Paper d="M-210 -34Q-230 0 -210 34H190Q226 0 190 -34Z" fill="#D9A05A" lift={9} dir={1} />{range(5).map((i) => <path key={i} d={`M${-150 + i * 76} -28l22 56`} stroke="#8A5A2E" strokeWidth={12} strokeLinecap="round" />)}</g><path d="M980 640L920 960M1000 640L1080 960" stroke="#7B4A34" strokeWidth={17} strokeLinecap="round" /><Tag t={c[4]} x={1330} y={820} size={58} font="hand">Is that one a bun?</Tag><Glints t={c[4]} at={[[1290, 330], [1380, 420], [1200, 250]]} s={1.5} /></L>
    </Stage>
  );
};
const FeastTime: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const feast = f > c[7] - 14;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])}>
      <Inside><Glow x={960} y={560} r={840} o={0.7} />{!feast ? <><Person o={scribe} x={430} y={1050} s={1.6} mood="wow" look={0.7} pose={{ l: [110, 40], r: [110, 40] }} />{range(8).map((i) => { const e = S(f, (i < 3 ? 6 : c[6] - 10) + i * 4, 10); return e > 0 ? <Kid key={i} i={i} x={830 + (i % 4) * 230} y={930 - Math.floor(i / 4) * 210} s={(i < 3 ? 1.5 : 1.05) * e} c={i < 3 ? undefined : "#FFD36B"} /> : null; })}<Tag t={c[6]} x={1160} y={300} size={62} font="head" fill={SUN}>Coins with children!</Tag></>
        : <><Person o={{ ...scribe, top: "#1F8A7A" }} x={960} y={960} s={1.6} mood="happy" look={osc(f, 50, 0.6)} pose={{ l: [100, 60], r: [100, 60] }} /><Paper d="M912 360L904 312L934 334L960 300L986 334L1016 312L1008 360Z" fill={SUN} lift={4} dir={1} /><Table x={960} y={1090} w={1300} c="#A8653A" />{[470, 700, 1220, 1450].map((x, i) => <g key={x} transform={`translate(${x} 966)`}><Paper d="M-90 0H90L60 -24H-60Z" fill="#F3E3C2" lift={4} dir={1} />{i % 2 ? range(5).map((k) => <circle key={k} cx={-40 + k * 20} cy={-34 - (k % 2) * 18} r={17} fill={["#7A3F8F", RED, GOOD][k % 3]} />) : <path d="M-60 -22Q-60 -100 0 -100Q60 -100 60 -22Z" fill="#C9732E" />}</g>)}<Tag t={c[7]} x={560} y={260} size={62} font="head">A feast!</Tag><Tag t={c[8]} x={1360} y={260} size={62} font="head">Fine clothes!</Tag></>}</Inside>
    </Stage>
  );
};
const LetGrow: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = f > c[11] - 14;
  const rows = [1, 2, 4, 8];
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.06])}>
      {!g ? <Inside><Glow x={960} y={560} r={800} o={0.7} /><Person o={{ ...scribe, top: "#1F8A7A" }} x={620} y={1060} s={1.75} mood="wow" look={0.6} pose={{ l: [30, 14], r: [66, 116] }} /><Kid x={826} y={690} s={0.8} feel="wow" />{range(4).map((i) => <Kid key={i} i={i} x={1000 + i * 110} y={910} s={0.95} feel="wow" />)}<Person o={lender} x={1560} y={1060} s={1.6} mood="angry" look={-0.8} talk pose={{ l: [100, 20], r: [24, 14] }} /><Tag t={c[10]} x={1130} y={300} size={62} font="hand">Those are the children!</Tag></Inside>
        : <Babylon gate={-900}>{rows.map((n, r) => range(n).map((k) => { const e = S(f, c[11] - 8 + r * 16 + k * 2, 10); return e > 0 ? <Kid key={`${r}${k}`} i={r * 3 + k} x={960 + (k - (n - 1) / 2) * (r === 3 ? 180 : 300 - r * 20)} y={290 + r * 205} s={(1.5 - r * 0.24) * e} c={["#F2B632", "#FFD36B", "#F7C95A", "#FFE08A"][r]} /> : null; }))}<Tag t={c[11] + 6} x={1540} y={270} size={64} font="head" fill={GOOD} ink="#fff">Let them grow</Tag></Babylon>}
    </Stage>
  );
};

/* ================= 9. a jar and a tree ================= */
const KeepTen: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])}>
      <L d={0}><Sky c={DAY} /></L><L d={0.4}><Hill y={760} amp={50} c="#A9D6B0" seed="kt" trees="round" tc="#7FBE8E" ts={0.4} /></L><L><Paper d="M-300 1400V900H2300V1400Z" fill="#7FB86E" lift={12} /><Star who="ezra" x={420} y={1050} s={1.6} feel="happy" look={0.7} talk pose={{ l: [24, 14], r: [96, 24] }} />{range(10).map((i) => <Pop key={i} t={c[0] + 4 + i * 3} x={780 + (i % 5) * 190} y={490 + Math.floor(i / 5) * 190}><g transform={`translate(0 ${i === 0 && f > c[1] + 30 ? -22 : 0})`}><Paper d={rr(-80, -62, 160, 124, 12)} fill={i === 0 && f > c[1] + 30 ? SUN : "#7FB58A"} lift={8} dir={1} /><T size={50} font="head" fill={i === 0 && f > c[1] + 30 ? "#3E2350" : "#fff"}>$400</T></g></Pop>)}<Tag t={c[1] - 8} x={1160} y={260} size={66} font="head">$4,000 a month</Tag><Tag t={c[1] + 34} x={880} y={860} size={58} font="head" fill={SUN}>Keep $400</Tag></L>
    </Stage>
  );
};
const JarTree: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const j = R(f, c[2] - 10, c[3] - c[2] + 24, (x) => x), g = R(f, c[4] - 6, Math.max(20, c[6] - c[4]), (x) => x * x), yr = Math.round(30 * (f < c[4] - 6 ? j : g));
  const nut = range(60).map((i) => { const a = i * 2.4, r = Math.sqrt(i / 60); return [Math.cos(a) * r * 300, Math.sin(a) * r * 210]; });
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.06])} x={kf(f, [0, c[4] - 10, dur], [-50, -30, 40])}>
      <L d={0}><Sky c={["#3A8FD8", "#BFE3EC", "#FFE9B0"]} /></L><L d={0.4}><Hill y={800} amp={40} c="#A9D6B0" seed="jt" /></L><L><Paper d="M-300 1400V910H2300V1400Z" fill="#7FB86E" lift={12} />
        <g transform="translate(440 920)"><ellipse rx={190} ry={18} fill="#1a1030" opacity={0.18} /><rect x={-150} y={-420} width={300} height={420} rx={44} fill="#DDF0F4" opacity={0.6} /><clipPath id="jr"><rect x={-138} y={-408} width={276} height={398} rx={36} /></clipPath><g clipPath="url(#jr)">{range(Math.round(j * 44)).map((i) => <Coin key={i} x={-104 + (i % 6) * 42 + (Math.floor(i / 6) % 2) * 14} y={-28 - Math.floor(i / 6) * 40} s={0.98} />)}</g><rect x={-150} y={-420} width={300} height={420} rx={44} fill="none" stroke="#fff" strokeWidth={9} /><Paper d={rr(-134, -462, 268, 52, 14)} fill="#7B4A34" lift={5} dir={1} /></g>
        {f > c[4] - 10 ? <g transform="translate(1320 920)"><Paper d={`M-34 0Q-20 ${-240 * g} -${10 + 14 * g} ${-420 * g - 40}H${10 + 14 * g}Q24 ${-240 * g} 40 0Z`} fill="#8A5433" lift={9} dir={1} /><g transform={`translate(0 ${-470 * g - 60}) scale(${0.16 + 0.84 * g})`}>{[[-190, 30, 160], [190, 30, 160], [-90, -110, 170], [110, -110, 170], [0, 30, 190]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={["#4F9A5A", "#5BAF6A", "#6BBF78", "#5BAF6A", "#6BBF78"][i]} />)}{nut.slice(0, Math.round(g * 60)).map(([x, y], i) => <Coin key={i} x={x} y={y - 20} s={0.62} />)}</g></g> : null}
        <Tag t={c[3] + 6} x={440} y={380} size={62} font="head">$144,000</Tag><Tag t={c[5]} x={940} y={760} size={52} font="hand">7% a year</Tag><Tag t={c[6]} x={1320} y={150} size={76} font="head" fill={SUN}>almost $500,000</Tag><Pop t={c[2]} x={880} y={250}><Paper d={rr(-120, -96, 240, 192, 14)} fill="#FFF9EA" lift={10} dir={1} /><rect x={-120} y={-96} width={240} height={56} rx={14} fill={RED} /><T y={-66} size={38} font="head" fill="#fff">Year</T><T y={34} size={96} font="head" fill="#33264F">{yr}</T></Pop></L>
    </Stage>
  );
};
const WhoWorked: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const k = R(f, c[8] - 60, 50, (x) => x);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])}>
      <L d={0}><Sky c={["#5A6FA8", "#F0A878", "#FFE2A8"]} /></L><L d={0.4}><Hill y={800} amp={40} c="#B0A87A" seed="ww" /></L><L><Paper d="M-300 1400V900H2300V1400Z" fill="#8A9A5B" lift={12} /><Star who="ezra" x={330} y={1040} s={1.4} feel="happy" look={0.7} talk pose={{ l: [24, 14], r: [84, 24] }} />{range(7).map((i) => <Coin key={i} x={690 + (i % 2) * 90} y={890 - Math.floor(i / 2) * 80} s={1.45} />)}<T x={735} y={535} size={46} font="head" fill="#33264F">You: $144,000</T>{range(17).map((i) => k * 17 > i ? <Kid key={i} i={i} x={1050 + (i % 6) * 135} y={900 - Math.floor(i / 6) * 170} s={1.1} c={i % 2 ? "#FFD36B" : undefined} /> : null)}{f > c[8] - 40 ? <T x={1390} y={390} size={46} font="head" fill="#33264F">The children: about $344,000</T> : null}<Tag t={c[7]} x={960} y={180} size={56} font="hand">Only an example</Tag></L>
    </Stage>
  );
};

/* ================= 10. laws and walls ================= */
const GoldGift: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])}>
      <Babylon gate={1500}><Person o={arkad} x={560} y={1050} s={1.65} mood="happy" look={0.7} talk pose={{ l: [30, 14], r: [84, 24] }} /><Person o={son} x={1260} y={1050} s={1.55} mood="wow" look={-0.7} pose={{ l: [84, 24], r: [60, 40] }} />{f > c[0] - 10 ? <Pop t={c[0] - 10} x={860} y={800}><g><Paper d="M-28 -122Q-84 -78 -80 -28Q-78 2 0 2Q78 2 80 -28Q84 -78 28 -122Z" fill="#C98F4E" lift={7} dir={1} /><path d="M-34 -118Q0 -106 34 -118" stroke={SUN} strokeWidth={11} fill="none" /><circle cy={-50} r={26} fill={SUN} /></g></Pop> : null}{f > c[1] - 12 ? <Pop t={c[1] - 12} x={1040} y={690} r={6}><g><Tablet s={0.62}>{range(5).map((i) => <g key={i}><circle cx={-104} cy={-140 + i * 68} r={19} fill="#6B3F28" /><path d={`M-66 ${-140 + i * 68}H${70 + (i % 3) * 18}`} stroke="#6B3F28" strokeWidth={13} strokeLinecap="round" /></g>)}</Tablet></g></Pop> : null}<Tag t={c[1]} x={1040} y={410} size={60} font="head">5 laws of gold</Tag></Babylon>
    </Stage>
  );
};
const SureHorse: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = f / dur, lost = f > c[4] - 10;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.06])} x={lost ? shake(f, c[4], 6) : 0}>
      <L d={0}><Sky c={DESERT} /></L><L d={0.08}><Sun x={960} y={190} r={74} rays /></L><L d={0.4}>{range(40).map((i) => <circle key={i} cx={-60 + (i % 20) * 105 + Math.floor(i / 20) * 50} cy={520 + Math.floor(i / 20) * 60 + osc(f + i * 5, 14, 9)} r={34} fill={["#A8653A", "#2F6FB0", "#C2577E", "#2E9A66", "#D9CBB4"][i % 5]} />)}<rect x={-300} y={590} width={2600} height={80} fill="#C8925A" /></L><L><Paper d="M-300 1400V660H2300V1400Z" fill="#E3BC7C" lift={10} /><path d="M-300 800H2300M-300 960H2300" stroke="#F6E6C0" strokeWidth={8} />
        <Horse x={640 + q * 860} y={800} s={1.0} walk={3.2} c="#8A5A3A" /><Horse x={520 + q * 760} y={950} s={1.05} walk={3} c="#4A3B45" /><g transform={`translate(${470 + Math.min(q, 0.45) * 520} 0)`}><Horse x={0} y={1085} s={1.12} walk={lost ? 0 : 1.6} plume c="#F4EDE2" />{f < c[3] + 80 || lost ? null : <T x={80} y={760} size={64} font="hand" fill="#33264F">z z z</T>}</g><path d="M1660 660V1100" stroke="#fff" strokeWidth={22} strokeDasharray="30 30" /><Tag t={c[3] - 4} x={560} y={210} size={60} font="head" out={c[4] - 10}>It cannot lose!</Tag><Tag t={c[4]} x={960} y={250} size={92} font="head" fill={RED} ink="#fff">It lost.</Tag></L>
    </Stage>
  );
};
const ReadLaws: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const run = R(f, c[7] - 10, 60, (x) => x);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])}>
      <Babylon sky={EVE} gate={-900}><Glow x={1000} y={560} r={700} o={0.6} /><Person o={son} x={430} y={1050} s={1.6} mood={f > c[6] ? "calm" : "sad"} look={0.7} pose={{ l: [30, 14], r: [80, 24] }} /><g transform="translate(820 620) rotate(-3)"><Tablet s={1.3}><T y={-120} size={38} font="head" fill="#4A2A1C">Gold stays</T><T y={-68} size={34} font="head" fill="#4A2A1C">with the careful</T><path d="M-110 -26H110" stroke="#6B3F28" strokeWidth={7} />{f > c[7] - 8 ? <><T y={30} size={36} font="head" fill="#8C2A1E">Gold runs from</T><T y={84} size={42} font="head" fill="#8C2A1E">the greedy</T></> : null}</Tablet></g>{range(5).map((i) => <Kid key={i} i={i} x={1190 + i * 120 + run * (700 + i * 60)} y={920 - (i % 2) * 40} s={1.05} feel={run > 0 ? "wow" : "joy"} />)}{run > 0 ? <Tag t={c[7] + 10} x={1450} y={420} size={58} font="hand">+500%, guaranteed!</Tag> : null}</Babylon>
    </Stage>
  );
};
const GreatWalls: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const st = R(f, c[9] - 30, 24), n = R(f, c[8] - 30, 90, (x) => x) * 7;
  return (
    <Stage z={kf(f, [0, dur], [1.08, 1.0])} x={shake(f, c[9], 8)}>
      <L d={0}><Sky c={[mix(DESERT[0], STORM[0], st), mix(DESERT[1], STORM[1], st), mix(DESERT[2], STORM[2], st)]} /></L><L><Paper d="M-300 1400V920H2300V1400Z" fill={mix("#E3BC7C", "#6B6480", st)} lift={10} /><g transform="translate(1000 920)"><g transform="translate(0 0)"><Paper d="M-190 0V-190L0 -300L190 -190V0Z" fill="#F3E3C2" lift={10} dir={1} /><Paper d="M-216 -180L0 -316L216 -180L190 -156L0 -272L-190 -156Z" fill={RED} lift={6} dir={1} /><rect x={-34} y={-110} width={68} height={110} fill="#7B4A34" /><rect x={-140} y={-130} width={66} height={60} fill="#FFE27A" /><rect x={74} y={-130} width={66} height={60} fill="#FFE27A" /></g></g>{range(7).map((r) => range(9).map((k) => { const e = Math.max(0, Math.min(1, n - r)); return e > 0 ? <g key={`${r}${k}`} opacity={r < 3 || k < 2 || k > 6 ? 1 : 0}><Paper d={rr(330 + k * 150 + (r % 2) * 20, 1010 - r * 74 - (1 - e) * 200, 142, 66, 6)} fill={(r + k) % 4 ? "#2A62A8" : "#3E7CC0"} lift={5} dir={1} />{(r + k) % 4 === 0 ? <circle cx={400 + k * 150 + (r % 2) * 20} cy={1043 - r * 74 - (1 - e) * 200} r={14} fill={SUN} /> : null}</g> : null; }))}<Tag t={c[8]} x={960} y={200} size={64} font="head">Build your own wall</Tag><Tag t={c[8] + 24} x={960} y={360} size={54} font="hand">3 to 6 months of costs</Tag></L>{st > 0.1 ? <L d={0}><Rain v={1.2} o={0.6 * st} /></L> : null}
    </Stage>
  );
};

/* ================= 11. seven, two and one ================= */
const RunsAway: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const sl = f > c[2] - 24;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])} x={kf(f, [0, dur], [-30, 40])}>
      {!sl ? <Babylon gate={200}><Person o={dabasir} x={760 + (f / c[2]) * 760} y={1040} s={1.4} mood="worry" look={-0.6} pose={{ l: [60, 90], r: [60, 90], walk: f > c[1] - 16 ? 2.4 : 0.6, lean: f > c[1] - 16 ? 16 : 0 }} />{[bansir, mason, lender].map((o, i) => <Person key={i} o={o} x={150 + i * 230 + (f / c[2]) * 170} y={1060} s={1.3} mood="angry" look={0.8} talk pose={{ l: [30, 60], r: [120 + osc(f + i * 7, 12, 16), 20] }} />)}<Tag t={c[0]} x={960} y={300} size={64} font="head">Dabasir</Tag>{["6!", "24!", "90!"].map((n, i) => <Tag key={n} t={10 + i * 9} x={230 + i * 210} y={440 - (i % 2) * 60} size={58} font="hand" fill={RED} ink="#fff">{n}</Tag>)}</Babylon>
        : <><L d={0}><Sky c={EVE} /></L><L d={0.1}><Sun x={960} y={420} r={130} /></L><L d={0.4}><Hill y={760} amp={70} c="#C98A56" seed="ds" /></L><L><Paper d="M-300 1400V900Q700 840 2300 930V1400Z" fill="#D9A766" lift={12} /><Camel x={1330} y={1010} s={1.25} /><Camel x={1700} y={960} s={0.9} flip /><Person o={dabasir} x={760} y={1050} s={1.5} mood="sad" look={0.4} pose={{ l: [30, 14], r: [70, 40] }} holdR={<g><path d="M0 0L-10 100" stroke="#7B4A34" strokeWidth={7} /><Paper d="M-50 90H34L24 160H-40Z" fill="#8A5433" lift={4} dir={1} /></g>} /><Tag t={c[2]} x={560} y={260} size={64} font="head">A slave</Tag></L></>}
    </Stage>
  );
};
const FreeSoul: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.2])} y={kf(f, [0, dur], [0, 30])}>
      <L d={0}><Sky c={["#0E1436", "#2B2F6E", "#6A4F9E"]} /><Stars n={170} h={1000} /></L><L><Paper d="M-300 1400V930Q700 860 2300 950V1400Z" fill="#4A3F6E" lift={12} /><Glow x={960} y={520} r={700 * S(f, c[5] - 6, 20)} c="#FFE27A" o={0.7} /><Camel x={1500} y={990} s={1} /><Person o={dabasir} x={960} y={1050} s={1.6} mood={f > c[5] ? "wow" : "sad"} look={0} pose={{ l: [24, 14], r: [f > c[5] ? 50 : 24, f > c[5] ? 116 : 14] }} /><Tag t={c[4]} x={960} y={210} size={60} font="hand" out={c[5] - 8}>One question</Tag><Tag t={c[5]} x={960} y={240} size={74} font="head" fill={SUN}>A free man?</Tag></L><L d={0}><Embers n={18} c="#BFD4FF" /></L>
    </Stage>
  );
};
const WriteDebts: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])}>
      <Inside><Glow x={1060} y={520} r={760} o={0.7} /><Person o={dabasir} x={520} y={1050} s={1.6} mood="calm" look={0.7} pose={{ l: [30, 14], r: [84 + osc(f, 8, 8), 24] }} /><g transform="translate(1080 560) rotate(3)"><Tablet s={1.75} c="#D9A05E">{[["Baker", 6], ["Smith", 24], ["Innkeeper", 90]].map(([n, v], i) => f > c[7] - 30 + i * 11 ? <g key={i} transform={`translate(0 ${-100 + i * 92})`}><T x={-34} size={42} font="head" fill="#4A2A1C">{n as string}</T><T x={106} size={48} font="head" fill="#8C2A1E">{String(v)}</T><path d="M-120 40H120" stroke="#8A5A2E" strokeWidth={5} /></g> : null)}</Tablet></g><Tag t={c[7]} x={560} y={260} size={62} font="head">Every debt, in clay</Tag></Inside>
    </Stage>
  );
};
const SevenTwoOne: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g: [number, number, string, string][] = [[7, 520, "to live", "#4F8FA8"], [2, 1090, "to repay", RED], [1, 1480, "to keep", GOOD]];
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.07])}>
      <Room wall="#5B3F6E" floor="#4A3240" y={910} /><L><Glow x={960} y={520} r={860} o={0.7} />{g.map(([n, x, lab, col], k) => { const t = c[8 + k] - 10, e = S(f, t, 12); return <g key={k}>{range(n).map((i) => { const idx = [0, 7, 9][k] + i, ax = 330 + idx * 140, w = n === 7 ? 4 : 2, tx = x + ((i % w) - (Math.min(w, n) - 1) / 2) * 116, ty = 620 - Math.floor(i / w) * 116; return <Coin key={i} x={ax + (tx - ax) * e} y={300 + (ty - 300) * e} s={1.5} />; })}{e > 0 ? <g transform={`translate(${x} 790) scale(${e})`}><Paper d={rr(-150, -76, 300, 152, 18)} fill={col} lift={10} dir={1} /><T y={-18} size={78} font="head" fill="#fff">{String(n)}</T><T y={44} size={44} font="head" fill="#fff">{lab}</T></g> : null}</g>; })}{f > c[10] ? <Glints t={c[10]} at={[[1390, 540], [1570, 560], [1480, 480]]} s={1.3} /> : null}</L>
    </Stage>
  );
};

/* ================= 13, 14. your turn and goodbye ================= */
const ICONS: React.ReactNode[] = [
  <g key="1"><Paper d="M-46 -56Q0 -64 46 -56Q52 0 46 56Q0 62 -46 56Q-52 0 -46 -56Z" fill="#C98F5E" lift={5} dir={1} /><T y={4} size={46} font="head" fill="#4A2A1C">1/10</T></g>,
  <g key="2"><Paper d={rr(-54, -48, 108, 100, 10)} fill="#FFF9EA" lift={5} dir={1} /><rect x={-54} y={-48} width={108} height={28} rx={8} fill={RED} /><Coin x={0} y={18} s={0.56} /></g>,
  <g key="3"><Paper d={rr(-44, -56, 88, 112, 8)} fill="#FFF9EA" lift={5} dir={1} />{[-26, 2, 30].map((y, i) => <path key={y} d={`M-28 ${y}H${24 - i * 8}`} stroke={i ? "#8A7A9A" : RED} strokeWidth={11} strokeLinecap="round" />)}</g>,
  <g key="4"><Paper d="M-54 -46H54V26H4L-22 52V26H-54Z" fill={TEAL} lift={5} dir={1} /><T y={-8} size={64} font="head" fill="#fff">?</T></g>,
];
const STEPS: Steps = [["What is your tenth?", "too much? 1 in 100", ICONS[0]], ["Move it on payday", "by itself, before anybody", ICONS[1]], ["List every debt", "minimums, then the dearest", ICONS[2]], ["Do they really know?", "ask before you pay", ICONS[3]]];
const Fair: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = f > c[6] - 60;
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.1])}>
      {!g ? <Lamproom warm={1.05}><L><Star who="ezra" x={420} y={1080} s={1.75} feel="calm" look={0.7} talk pose={{ l: [20, 12], r: [84, 30] }} shadow={false} /><Glow x={1240} y={560} r={460} o={0.7} /><g transform={`translate(1130 580) rotate(${-6 + osc(f, 90, 1)})`}><Tablet s={1.25} /></g>{["Prices?", "Taxes?", "Low wages?"].map((n, i) => <Tag key={n} t={c[5] + 46 + i * 34} x={1470 - i * 30} y={300 + i * 170} size={58} font="head" fill={[SUN, "#BFE0E8", "#F7C8D6"][i]}>{n}</Tag>)}</L></Lamproom>
        : <Cottage warm={1} bed={false}><Glow x={900} y={760} r={640} o={0.9} flicker /><Table x={900} y={1050} w={640} /><ClayPot x={900} y={930} s={1.1} name="You" n={f > c[6] + 4 ? 1 : 0} /><Star who="ezra" x={400} y={1060} s={1.5} feel="happy" look={0.7} talk pose={{ l: [24, 14], r: [100, 20] }} />{(() => { const q = R(f, c[6] - 16, 20, (x) => x); return q > 0 && q < 1 ? <Coin x={620 + q * 280} y={620 - Math.sin(q * 3.14) * 150 + q * 60} s={1.3} spin={q * 5} /> : null; })()}<Glints t={c[6] + 4} at={[[800, 640], [1010, 660], [900, 580]]} s={1.3} /><Tag t={c[6]} x={1240} y={560} size={60} font="head" fill={SUN}>One is enough</Tag></Cottage>}
    </Stage>
  );
};
const KeepPart: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.14])}>
      <Lamproom warm={1.1}><L><Glow x={1080} y={620} r={640} o={0.95} flicker /><Star who="ezra" x={560} y={1040} s={1.55} feel="happy" look={0.7} talk pose={{ l: [24, 40], r: [80, 24] }} /><Table x={1160} y={1040} w={620} /><ClayPot x={1020} y={918} s={1.05} n={9} /><g transform="translate(1330 720) rotate(5)"><Tablet s={0.9}><T y={-90} size={44} font="head" fill="#4A2A1C">A part of all</T><T y={-26} size={52} font="head" fill="#4A2A1C">you earn</T><T y={46} size={52} font="head" fill="#8C2A1E">is yours</T><T y={110} size={52} font="head" fill="#8C2A1E">to keep</T></Tablet></g><Glints t={c[4]} at={[[900, 640], [1130, 600], [1480, 520]]} s={1.3} /></L></Lamproom>
    </Stage>
  );
};

const film: Film = {
  thief: (p) => <Cuts {...p} shots={[[0, ComesIn], [p.c[2] - 60, UnderBlanket], [p.c[3] - 20, Searching], [p.c[8] - 24, Pity], [p.c[11] - 70, GoodMoney]]} />,
  payday: (p) => <Cuts {...p} shots={[[0, PaintBoat], [p.c[2] - 26, TheLine], [p.c[6] - 16, ExceptOne], [p.c[8] - 20, TenYears]]} />,
  cta: Treasures,
  fireside: (p) => <Cuts {...p} shots={[[0, Fireside], [p.c[2] - 30, BankTale], [p.c[4] - 24, KnewPurse]]} />,
  arkad: (p) => <Cuts {...p} shots={[[0, ChariotMaker], [p.c[3] - 24, RichFriend], [p.c[7] - 30, NightTablet]]} />,
  secret: (p) => <Cuts {...p} shots={[[0, Whisper], [p.c[1] + 100, IsThatAll], [p.c[3] - 40, PayWho], [p.c[6] - 34, FirstCoin]]} />,
  nine: (p) => <Cuts {...p} shots={[[0, NineOut], [p.c[3] - 24, SameLife], [p.c[5] - 34, Swells], [p.c[7] - 30, WishShelf]]} />,
  children: (p) => <Cuts {...p} shots={[[0, Sails], [p.c[3] - 24, BakerStars], [p.c[5] - 14, FeastTime], [p.c[9] - 20, LetGrow]]} />,
  jar: (p) => <Cuts {...p} shots={[[0, KeepTen], [p.c[2] - 16, JarTree], [p.c[7] - 16, WhoWorked]]} />,
  walls: (p) => <Cuts {...p} shots={[[0, GoldGift], [p.c[3] - 100, SureHorse], [p.c[5] - 24, ReadLaws], [p.c[8] - 34, GreatWalls]]} />,
  debt: (p) => <Cuts {...p} shots={[[0, RunsAway], [p.c[4] - 14, FreeSoul], [p.c[6] - 16, WriteDebts], [p.c[8] - 24, SevenTwoOne]]} />,
  out: (p) => <Cuts {...p} shots={[[0, LineAgain], [p.c[5] - 26, SameBread], [p.c[7] - 24, AskBuilder], [p.c[10] - 16, Springs], [p.c[11] - 24, Awake], [p.c[14] - 30, TwoCoins], [p.c[17] - 130, TillMorning]]} />,
  turn: (p) => <Cuts {...p} shots={[[0, Point], [p.c[1] - 14, (q) => <Notebook {...q} steps={STEPS} />], [p.c[5] - 34, Fair]]} />,
  close: (p) => <Cuts {...p} shots={[[0, Tobias], [p.c[4] - 70, KeepPart], [p.c[5] - 30, (q) => <Night {...q}><ClayPot x={1220} y={985} s={0.6} n={9} /></Night>]]} />,
  thumb: () => (
    <Stage z={1.02}>
      <Room wall="#33407A" floor="#3E3A5E" y={960} /><L><Glow x={960} y={640} r={760} c="#FFE27A" o={0.95} /><Folk who="thief" x={1390} y={1380} s={2.35} feel="sad" look={-0.7} pose={{ l: [84, 14], r: [20, 14] }} shadow={false} /><Star who="young" x={470} y={1420} s={2.3} feel="wow" look={0.8} pose={{ l: [60, 110], r: [40, 120] }} shadow={false} /><Coin x={950} y={690} s={2.8} /><Big x={960} y={130} t={-99} size={160} max={28} fill="#FFE27A" world>The thief paid me</Big></L>
    </Stage>
  ),
};
export default film;
