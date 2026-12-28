import { useCurrentFrame } from "remotion";
import type { Film } from ".";
import type { SceneP } from "../Film";
import { Broom, Carriage, Horse } from "../carriage";
import { Lantern, Star } from "../cast";
import { Burst, Glints } from "../cuts";
import { Chest, Fireplace, Lamp, Quay, Shots, Town, Water } from "../harbor";
import { Big, Draw, L, Paper, Pop, R, S, Stage, T, Tag, kf, mix, osc, range, rnd, rr } from "../lib";
import { Embers, Glow, Grade, Haze, shake } from "../light";
import { Bag, Coin, Sky, Snow, Sun } from "../props";
import { Folk, Villager } from "../villagers";
import { Library, Subscribe, Up, White } from "./ezra-invite";
import { Cover } from "./psychology";
import { BRASS, C3, DUSK, RED, WINTER, Wealthy } from "./psychology-bay";

/**
 * A short from The Psychology of Money: how to lose all your money, in three easy steps. Tall: the
 * camera sees x 420 to 1500 and y -420 to 1500, and captions sit at about y 950. The last scene
 * ends back at step one, so the short loops into its own first line.
 */
const SUN = "#F6A62B";

/** Spinning rays behind a headline. */
const Rays: React.FC<{ a: string; b: string; y?: number }> = ({ a, b, y = 420 }) => {
  const f = useCurrentFrame();
  return <><rect y={-480} width={1920} height={2040} fill={a} />{range(16).map((i) => <path key={i} d="M0 0L-210 -1900H210Z" fill={b} transform={`translate(960 ${y}) rotate(${i * 22.5 + f * 0.45})`} />)}</>;
};
/** The number of the step, swinging down on a string and staying put. */
const Step: React.FC<{ n: number; t: number; say: string; out?: number }> = ({ n, t, say, out }) => (
  <L d={0}>
    <Tag t={t} x={960} y={-215} size={118} font="head" fill={RED} ink="#FFF3DC" r={-3} string={420} out={out}>{`Step ${n}`}</Tag>
    <Tag t={t + 9} x={960} y={-62} size={66} font="head" r={2} max={30} out={out}>{say}</Tag>
  </L>
);
/** Lantern Bay in a tall frame: tall houses, and the quay at y 850. `ice` freezes it. */
const TallBay: React.FC<{ sky: C3; ice?: number; lit?: number }> = ({ sky, ice = 0, lit = 0.75 }) => (
  <>
    <L d={0}><Sky c={sky} /></L>
    <L d={0.08}><Glow x={1180} y={230} r={900} c="#FFE0A0" o={0.55} /><Sun x={1180} y={230} r={110} c={ice > 0.5 ? "#F4F1DC" : "#FFD08A"} rays={ice < 0.5} /></L>
    <L d={0.5}><Water y={690} a={6} n={3} gap={40} c={["#8A5C9E", "#4E4482"]} crest="#FFD0B0" />{ice > 0 ? <g opacity={ice}><Paper d="M-600 690H2600V1500H-600Z" fill="#D3E1F3" lift={12} /></g> : null}</L>
    <L d={0.6}><Town y={830} c={mix("#6B4A86", sky[1], 0.2)} lit={lit} s={1.45} x={-260} n={12} /></L><Haze y={820} c={sky[2]} o={0.45} />
    <L d={0.95}><Quay y={850} c={ice > 0.5 ? "#8C93B8" : "#6F5480"} />{ice > 0 ? <path d="M-500 838Q300 812 960 836T2500 832V900Q1500 880 900 902T-500 890Z" fill="#F4F8FF" opacity={ice} /> : null}</L>
  </>
);
const TallSnow: React.FC<{ n?: number; wind?: number; s?: number }> = (p) => <><Up><Snow {...p} /></Up><Up y={620}><Snow {...p} /></Up></>;
/** A coin thrown from (x,y), over and over. */
const Toss: React.FC<{ x: number; y: number; n: number; side: number; seed: string }> = ({ x, y, n, side, seed }) => {
  const f = useCurrentFrame();
  return <>{range(n).map((i) => { const t = ((f + 40) / 44 + i / n) % 1, k = seed + i; return <Coin key={i} x={x + side * rnd(k + "x", 20, 460) * t} y={y - rnd(k + "h", 700, 1500) * t * (1 - t) * 1.6 + t * t * 900} s={rnd(k + "s", 0.9, 1.7) * Math.min(1, t * 6)} spin={f / 6 + i} />; })}</>;
};

/* ================= the hook ================= */
const Hook: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  // The headline is whole on the first frame, which is also the frame people see in the feed.
  const hit = 1 + 0.1 * (f < c[1] ? 0 : Math.exp(-(f - c[1]) / 7));
  return (
    <Stage z={kf(f, [0, dur], [1, 1.07])} x={shake(f, c[1], 16)} y={shake(f, c[1], 22)}>
      <L d={0}><Rays a={SUN} b="#FFC648" /></L>
      <L><Glow x={960} y={700} r={900} c="#FFF3C0" o={0.8} /><Toss x={775} y={560} n={13} side={-1} seed="tl" /><Toss x={1145} y={560} n={13} side={1} seed="tr" />
        <Star who="young" x={960} y={1135} s={1.76} shadow={false} feel="joy" look={0} pose={{ l: [122 + osc(f, 11, 16), 14], r: [122 + osc(f, 11, 16, 0.5), 14] }} />
        {range(3).map((i) => <Pop key={i} t={i < 2 ? c[2] + i * 5 : Math.max(c[2] + 10, c[3] - 4)} x={690 + i * 270} y={805} s={0.86} spin={-90}><Paper d="M0 -104a104 104 0 1 1 -.1 0z" fill={RED} lift={14} dir={1} /><circle r={86} fill="none" stroke="#FFF3DC" strokeWidth={7} /><T y={4} size={136} font="head" fill="#FFF3DC">{i + 1}</T></Pop>)}</L>
      <L d={0}><Big x={960} y={-215} t={-60} size={144}>How to lose</Big><Big x={960} y={-58} t={-60} size={174}>ALL YOUR</Big>
        <g transform={`translate(960 125) scale(${hit}) translate(-960 -125)`}><Big x={960} y={125} t={-60} size={232} fill="#FFE27A" back="#8E1F2E">MONEY</Big></g></L>
    </Stage>
  );
};

/* ================= step 1: the golden carriage ================= */
const One: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const x = kf(f, [0, c[1] + 4], [-260, 950]), go = f < c[1] + 4, sweep = R(f, c[2] - 2, 22);
  return (
    <Stage z={kf(f, [0, c[1], c[2], c[3], c[4], dur], [1, 1.04, 1.12, 1.5, 1.42, 1.1])} x={kf(f, [c[2], c[3], c[4], dur], [0, -40, -60, 0])} y={kf(f, [c[2], c[3], c[4], dur], [0, 0, 190, 40])}>
      <TallBay sky={DUSK} />
      <L d={0.75}><Lamp x={520} y={870} s={1.35} lit={1} /><Lamp x={1420} y={870} s={1.35} lit={1} /></L>
      <L><Glow x={x} y={540} r={900} c="#FFD36B" o={0.6} /><Horse x={x + 660} y={900} s={1.45} walk={go ? 1.7 : 0} plume />
        <Carriage x={x} y={900} s={1.86} run={x} lamps={1} bells={f > c[4] - 3 ? 1.3 * Math.exp(-(f - c[4]) / 40) : go ? 0.7 : 0.15} inside={<Wealthy feel="joy" />} />
        {sweep > 0 && sweep < 1 ? <path d={`M${x - 440 + sweep * 760} 170l100 0l-130 570l-100 0z`} fill="#FFF8D8" opacity={0.6 * Math.sin(sweep * Math.PI)} style={{ mixBlendMode: "screen" }} /> : null}
        {!go ? <Glints t={c[1] + 4} at={[[620, 330], [900, 170], [1240, 380], [1060, 700], [700, 640]]} s={1.6} /> : null}
        {f > c[4] ? range(8).map((i) => { const q = R(f, c[4] + (i % 4) * 5, 32); return q < 1 ? <path key={i} d="M-6 8V-22L12 -26V4" transform={`translate(${x + (i < 4 ? -260 : 280) + Math.cos(i) * 90} ${760 - q * 260}) rotate(${i * 9 - 30}) scale(1.8)`} stroke="#FFE27A" strokeWidth={6} fill="none" opacity={1 - q} /> : null; }) : null}</L>
      <Step n={1} t={c[0] - 8} say="Buy a golden carriage" out={c[3] - 6} />
      <L d={0}><Embers n={24} x={420} w={1080} y={-300} h={1500} c="#FFD98A" v={0.6} /></L>
    </Stage>
  );
};

/* ================= step 2: be seen in it ================= */
const CROWD: Villager[] = ["baker", "smith", "inn"];
const Two: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const x = f * 3.4, look = f > c[2] - 6;
  return (
    <Stage x={x} z={kf(f, [0, c[2], c[3], dur], [1, 1.02, 1.08, 1.14])} y={kf(f, [0, dur], [0, 20])}>
      <TallBay sky={["#3F5FB0", "#E07FA0", "#FFD79A"]} lit={0.5} />
      <L>{range(8).map((i) => { const px = 400 + i * 285, rel = Math.max(-1, Math.min(1, (x + 960 - px) / 300)); return <g key={i} transform={`translate(0 ${look ? -Math.abs(osc(f, 18, 22, i / 3)) : 0})`}><Folk who={CROWD[i % 3]} x={px} y={650} s={1.12} feel={look ? "wow" : "calm"} look={rel} pose={look ? { l: [62, 95], r: [62, 95] } : { l: [18, 8], r: [18, 8] }} /></g>; })}</L>
      <L><path d="M-500 650H4000V880H-500Z" fill="#7A5C8C" /><path d="M-500 650H4000V672H-500Z" fill="#A98AB5" />
        <Glow x={x + 960} y={640} r={820} c="#FFD36B" o={0.5} /><Horse x={x + 1470} y={925} s={1.2} walk={0.8} plume />
        <Carriage x={x + 930} y={930} s={1.5} run={x} lamps={1} bells={0.6} inside={<Wealthy feel={f > c[3] - 6 ? "joy" : "smug"} />} /><Glints at={[[x + 680, 470], [x + 960, 340], [x + 1160, 560]]} s={1.4} /></L>
      {f > c[3] - 4 ? <L d={0}>{range(34).map((i) => { const y = ((rnd("pc" + i, 0, 900) + (f - c[3]) * rnd("pv" + i, 9, 16)) % 1900) - 440; return <rect key={i} x={rnd("px" + i, 420, 1490)} y={y} width={18} height={28} rx={3} fill={["#FFE27A", RED, "#8FD0FF", "#FFF3DC"][i % 4]} transform={`rotate(${f * 6 + i * 40} ${rnd("px" + i, 420, 1490)} ${y})`} />; })}</L> : null}
      <Step n={2} t={c[0] - 8} say="Make sure they all look" />
    </Stage>
  );
};

/* ================= step 3: save nothing ================= */
const Three: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const open = R(f, c[1] - 8, 12), moth = Math.max(0, f - c[1] - 2), cold = R(f, c[2] - 10, 22);
  return (
    <Stage z={kf(f, [0, c[1], c[2], dur], [1, 1.06, 1.08, 1.2])} y={kf(f, [0, dur], [0, 20])}>
      <TallBay sky={[mix("#23275E", "#33467E", cold), mix("#8A5C9E", "#7D97C6", cold), mix("#FFB37A", "#D5DEEE", cold)]} ice={cold * 0.5} />
      <L><Chest x={1190} y={905} s={2.15} open={open} gold={0} />
        <Star who="young" x={735} y={930} s={1.68} feel={f > c[2] + 4 ? "worry" : f > c[1] ? "happy" : "smug"} look={f > c[2] + 4 ? 0.1 : 0.8} pose={{ l: [58, 92], r: [58, 92] }} />
        {moth > 0 ? <g transform={`translate(${1180 + osc(f, 34, 70)} ${640 - moth * 4.6}) scale(2.1)`} fill="#EFE3CC"><path d={`M0 0Q${-34 + osc(f, 6, 12)} -34 -40 -6Q-34 20 0 6ZM0 0Q${34 - osc(f, 6, 12)} -34 40 -6Q34 20 0 6Z`} /><ellipse rx={5} ry={14} fill="#6B5A50" /></g> : null}
        <Tag t={c[1] + 6} x={1185} y={300} size={66} font="head" r={5}>Saved: 0</Tag></L>
      {cold > 0 ? <L d={0}><g opacity={cold}><TallSnow n={70} wind={4} s={1.5} /></g></L> : null}
      <Step n={3} t={c[0] - 8} say="Save nothing" />
      <L d={0}><Grade c="#6F86C0" o={cold * 0.2} /></L>
    </Stage>
  );
};

/* ================= winter ================= */
const Winter: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const inB = c[2] - 26, ice = R(f, c[1] - 8, 16), throwAt = c[2] + 2, q = R(f, throwAt, 18, (t) => t);
  const flare = f > throwAt + 16 ? Math.exp(-(f - throwAt - 16) / 26) : 0;
  const seat = <Paper d={rr(-150, -30, 300, 66, 24)} fill={RED} lift={6} dir={1} />;
  return (
    <Shots list={[
      [0, <Stage key="a" z={kf(f, [0, c[1], inB], [1.02, 1.1, 1.2])} x={shake(f, c[1], 14)}>
        <TallBay sky={WINTER} ice={1} lit={0.3} />
        <L><g transform="translate(1130 880)"><Carriage s={1.35} snow /></g>
          {range(5).map((i) => <Draw key={i} d={`M${440 + i * 230} ${905 + (i % 2) * 60}l90 50l-50 70l150 90l-80 80l140 120`} t={c[1] - 4 + i * 3} len={16} stroke="#46629E" w={13} />)}
          <g transform={`translate(${osc(f, 4, 4)} 0)`}><Star who="young" x={740} y={950} s={1.95} feel={f > c[1] ? "wow" : "worry"} look={osc(f, 60, 0.6)} wind={1} pose={{ l: [30, 112], r: [30, 112] }} /></g>
          <g transform={`translate(740 ${318 + osc(f, 4, 2)})`} fill="#EAF4FF" opacity={ice}>{[-90, -40, 10, 60].map((x, i) => <path key={x} d={`M${x} 150l14 ${60 + (i % 2) * 26}l14 ${-60 - (i % 2) * 26}z`} />)}</g></L>
        <L d={0}><TallSnow n={110} wind={8} s={1.5} /><TallSnow n={26} wind={14} s={3} /><Grade c="#6F86C0" o={0.2} /></L>
        <White o={0.7 * (f < c[1] ? 0 : Math.exp(-(f - c[1]) / 4))} />
      </Stage>],
      [inB, <Stage key="b" z={kf(f, [inB, dur], [1.02, 1.14])}>
        <Library warm={0.6 + flare * 0.7}><L>
          <Fireplace x={1220} y={905} s={1.32} /><Glow x={1220} y={760} r={560 + flare * 700} c="#FF8A3C" o={0.4 + flare * 0.5} />
          <Star who="young" x={720} y={930} s={1.72} feel={f > throwAt + 12 ? "smug" : "worry"} look={0.9} pose={{ l: [30, 110], r: f < throwAt ? [100, 34] : f < throwAt + 14 ? [128, 6] : [34, 100], lean: osc(f, 4, 0.7) }} holdR={f < throwAt ? <g transform="translate(20 -10) rotate(-12) scale(.62)">{seat}</g> : null} />
          {q > 0 && q < 1 ? <g transform={`translate(${900 + q * 320} ${540 + q * 270 - Math.sin(q * Math.PI) * 190}) rotate(${q * 240}) scale(1.05)`}>{seat}</g> : null}
          <g transform="translate(560 945)">{range(3).map((i) => <g key={i} transform={`translate(${(i % 2) * 24} ${-i * 58}) rotate(${(i % 2) * 6 - 3}) scale(.85)`}>{seat}</g>)}</g>
        </L></Library>
        {flare > 0 ? <L d={0}><Embers n={46} x={900} w={600} y={-300} h={1300} v={4} s={1.5} /></L> : null}
      </Stage>],
    ]} />
  );
};

/* ================= the only buyer ================= */
const Marta: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const from = c[1] - 24, x = kf(f, [from, c[1] + 12], [1850, 1245]), walk = f > from && f < c[1] + 12, purse = S(f, c[2] - 2, 10);
  return (
    <Stage z={kf(f, [0, c[1], c[2], dur], [1, 1.02, 1.05, 1.12])} x={kf(f, [0, c[1], dur], [-30, 0, 10])} y={kf(f, [0, dur], [0, 60])}>
      <TallBay sky={WINTER} ice={1} lit={0.5} />
      <L><Carriage x={820} y={800} s={1.6} snow velvet={false} />
        <g transform={`translate(745 60) rotate(${-4 + osc(f, 60, 2)})`}><Paper d={rr(-230, -92, 460, 184, 18)} fill="#FFF3DC" lift={14} dir={1} /><T y={4} size={108} font="head" fill={RED}>For sale</T><path d="M-236 -88Q-120 -132 0 -104T236 -88Z" fill="#fff" /></g>
        <Star who="young" x={680} y={960} s={1.55} feel={f < c[1] - 4 ? "sad" : "wow"} look={f > from ? 0.9 : osc(f, 80, 0.9)} pose={f > c[2] ? { l: [70, 95], r: [70, 95] } : { l: [24, 104], r: [24, 104] }} />
        {f > from ? <><Glow x={x - 60} y={720} r={620 * purse} o={0.8} flicker /><Folk who="sweep" x={x} y={960} s={1.62} feel={purse > 0.3 ? "joy" : "happy"} look={-0.7} pose={{ walk: walk ? 1.5 : 0, l: walk ? [24, 20] : [40 + 70 * purse, 20], r: [34, 40] }} holdL={purse > 0.02 ? <g transform={`translate(0 34) scale(${1.05 * purse})`}><Bag /></g> : null} holdR={<g transform="translate(4 -30)"><Broom s={0.86} r={6} /></g>} /></> : null}
        <Burst x={1010} y={560} q={R(f, c[2] - 2, 28)} c="#FFE27A" n={20} s={1.4} />
        {purse > 0.1 ? range(12).map((i) => { const t = R(f, c[2] + i, 34, (z) => z); return t < 1 ? <Coin key={i} x={985 + rnd("mx" + i, -330, 330) * t} y={560 - rnd("my" + i, 700, 1500) * t * (1 - t) + 420 * t * t} s={1.2} spin={f / 5 + i} /> : null; }) : null}</L>
      <L d={0}><TallSnow n={60} wind={2} s={1.4} /></L>
    </Stage>
  );
};

/* ================= rich above the ground, wealth below it ================= */
const Lesson: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const show = R(f, c[1] - 4, 18), n = Math.max(0, (f - c[1] + 2) * 2.1), left = R(f, 2, 12);
  const hole = (x: number) => `M${x - 236} 470Q${x - 250} 400 ${x - 170} 396H${x + 170}Q${x + 250} 400 ${x + 236} 470V790Q${x + 240} 880 ${x + 150} 880H${x - 150}Q${x - 240} 880 ${x - 236} 790Z`;
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.02, 1.0, 1.05])} x={shake(f, c[1], 10)} y={shake(f, c[1], 12)}>
      <L d={0}><Sky c={["#1B2A60", "#7A5C9E", "#FFB37A"]} /></L><L d={0.1}><Glow x={960} y={230} r={900} o={0.6} /></L>
      <L d={0.5}><Town y={350} c="#4A3B78" lit={0.5} s={0.95} x={200} n={11} /></L>
      <L><Paper d="M-300 340Q500 322 960 336T2300 334V1700H-300Z" fill="#5A3E3A" lift={18} /><path d="M-300 340Q500 322 960 336T2300 334V372Q1500 366 960 374T-300 376Z" fill="#7FB06A" />
        {range(38).map((i) => <ellipse key={i} cx={rnd("ex" + i, 420, 1500)} cy={rnd("ey" + i, 420, 1480)} rx={rnd("er" + i, 10, 30)} ry={rnd("es" + i, 7, 15)} fill="#4A302F" />)}
        <path d={hole(690)} fill="#2A1A22" /><path d={hole(1230)} fill="#2A1A22" />
        {/* his side: all show, nothing under it */}
        <g opacity={left}><path d="M470 450L560 396M470 500L620 396M490 396Q540 420 540 470M470 470Q520 470 570 396" stroke="#8C7C84" strokeWidth={4} fill="none" /><g transform={`translate(${690 + osc(f, 40, 60)} ${650 + osc(f, 27, 40)}) scale(1.7)`} fill="#C9BDB0"><path d={`M0 0Q${-34 + osc(f, 6, 12)} -34 -40 -6Q-34 20 0 6ZM0 0Q${34 - osc(f, 6, 12)} -34 40 -6Q34 20 0 6Z`} /><ellipse rx={5} ry={14} fill="#6B5A50" /></g></g>
        <Glow x={690} y={190} r={430} c="#FFD36B" o={0.6 * (1 - show * 0.6)} /><Carriage x={705} y={340} s={0.94} lamps={1} inside={<Wealthy />} /><Glints at={[[540, 100], [720, 20], [860, 170]]} s={1.1} />
        {/* her side: a broom, and a room full of gold */}
        <Folk who="sweep" x={1210} y={345} s={0.95} feel={show > 0.5 ? "joy" : "happy"} look={-0.4} pose={{ l: [40, 50 + osc(f, 26, 12)], r: [60 + osc(f, 26, 9), 40] }} holdR={<g transform={`rotate(${osc(f, 26, 12)})`}><Broom s={0.9} r={-8} /></g>} />
        <Glow x={1230} y={700} r={620 * show} o={0.9} flicker />
        {range(91).map((i) => { const row = Math.floor(i / 7), e = R(f, c[1] - 2 + i / 2.1, 9, (t) => t * t); return i < n && row < 10 ? <Coin key={i} x={1036 + (i % 7) * 62 + (row % 2) * 22} y={846 - row * 42 - (1 - e) * 420} s={1.02} spin={rnd("lc" + i, -0.7, 0.7)} /> : null; })}
        <Burst x={1230} y={640} q={R(f, c[2], 30)} c="#FFE27A" n={18} s={1.5} /></L>
      <L d={0}><Tag t={c[0] - 4} x={690} y={-235} size={104} font="head" fill={BRASS}>Rich</Tag><Tag t={c[1] - 2} x={1210} y={-235} size={94} font="head" fill="#2E9A66" ink="#fff" r={3}>Wealth</Tag><Embers n={20} x={420} w={1080} y={-300} h={1500} /></L>
    </Stage>
  );
};

/* ================= the book ================= */
const TheBook: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const up = S(f, c[0] - 8, 11);
  return (
    <Stage z={kf(f, [0, c[0], dur], [1, 1.05, 1.12])}>
      <Library><L><Glow x={960} y={130} r={850 * up} o={0.8} flicker />
        <g transform="translate(960 130)" opacity={up}>{range(14).map((i) => <path key={i} d="M-14 0L-90 -1100H90L14 0Z" fill="#FFE27A" opacity={0.13} transform={`rotate(${i * 25.7 + f * 0.4})`} />)}</g>
        <Star who="ezra" x={960} y={1330} s={1.75} shadow={false} feel="happy" look={0} talk={f < dur - 12} pose={{ l: [112, 28], r: [112, 28] }} />
        <Cover x={960} y={150 + (1 - up) * 700 + osc(f, 80, 8)} s={1.28 * (0.4 + 0.6 * up)} r={-3 + osc(f, 90, 2)} /><Glints t={c[0]} at={[[700, -90], [1230, -30], [1210, 360]]} s={1.5} /></L></Library>
    </Stage>
  );
};

/* ================= one coin in five ================= */
const Save: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const slide = R(f, c[2] - 6, 20), lit = S(f, c[3] - 4, 10), fill = Math.max(0, Math.min(24, (f - c[2] - 10) / 1.6));
  return (
    <Stage z={kf(f, [0, c[2], dur], [1, 1.04, 1.12])} y={kf(f, [0, dur], [0, 20])}>
      <Library warm={0.7 + lit * 0.4}><L>
        <Star who="young" x={720} y={1080} s={1.9} feel={lit > 0.4 ? "joy" : "happy"} look={0.7} pose={{ l: [20, 20], r: [84, 30] }} shadow={false} />
        <Paper d="M-200 830H2120V890H-200Z" fill="#A5653F" lift={16} dir={1} /><path d="M-200 890H2120V1700H-200Z" fill="#7B4A34" /><path d="M-200 1010H2120M-200 1190H2120M-200 1370H2120" stroke="#5E3628" strokeWidth={7} />
        <g transform="translate(1250 830)"><Glow x={0} y={-160} r={520 * slide} o={0.6} flicker /><Paper d="M-165 0V-350Q-165 -400 -122 -408H122Q165 -400 165 -350V0Z" fill="#BFE0EC" lift={8} dir={1} edge={0.6} />
          {range(Math.floor(fill)).map((i) => <Coin key={i} x={-110 + (i % 5) * 54 + (Math.floor(i / 5) % 2) * 12} y={-40 - Math.floor(i / 5) * 56} s={0.95} spin={rnd("sj" + i, -0.8, 0.8)} />)}
          <path d="M-128 -362V-50" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.6} /><rect x={-148} y={-440} width={296} height={42} rx={12} fill="#8C5A3A" /></g>
        {range(5).map((i) => { const last = i === 4, e = S(f, 2 + i * 4, 11); return last && slide >= 1 ? null : <g key={i} transform={`translate(${575 + i * 108 + (last ? slide * 243 : 0)} ${780 - (1 - e) * 500 - (last ? Math.sin(slide * Math.PI) * 330 + slide * 330 : 0)})`}>{last ? <Glow x={0} y={0} r={200} o={0.8} /> : null}<Coin s={1.55} spin={last ? f / 9 : 0} /></g>; })}
        <g transform="translate(565 -400)"><path d="M0 -300V430" stroke="#8a5a2a" strokeWidth={7} /><g transform="translate(0 430)"><Lantern s={1.5} lit={lit} /></g></g><Glow x={565} y={130} r={520 * lit} o={0.8} flicker />
      </L></Library>
      <L d={0}><Tag t={c[0] - 4} x={1010} y={-170} size={104} font="head" fill={BRASS} r={-3}>Save 1 in 5</Tag><Tag t={c[3] - 10} x={1010} y={-20} size={64} font="hand" r={2}>then spend the rest</Tag></L>
    </Stage>
  );
};

/* ================= or go back to step one ================= */
const Again: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const inB = c[1] - 4, x = kf(f, [inB, c[2] + 4], [-260, 950]);
  return (
    <Shots list={[
      [0, <Stage key="a" z={1.02 + f * 0.001} y={-20}>
        <Library><L><Star who="ezra" x={960} y={1290} s={2.2} shadow={false} feel="smug" look={0} talk={f < c[1]} pose={{ l: [58, 92], r: [58, 92] }} />
          <g transform="translate(1330 1010)"><Star who="otto" s={0.95} shadow={false} feel={f > c[0] ? "smug" : "calm"} look={-0.7} /></g></L></Library>
        <L d={0}><Tag t={2} x={960} y={-235} size={62} max={30} font="head" r={-2}>Full story on the channel</Tag><g transform="translate(960 -85)"><Subscribe t={8} press={c[0] + 6} s={0.92} /></g></L>
      </Stage>],
      [inB, <Stage key="b" z={kf(f, [inB, dur], [1, 1.12])}>
        <TallBay sky={DUSK} /><L d={0.75}><Lamp x={520} y={870} s={1.35} lit={1} /><Lamp x={1420} y={870} s={1.35} lit={1} /></L>
        <L><Glow x={x} y={540} r={900} c="#FFD36B" o={0.6} /><Horse x={x + 660} y={900} s={1.45} walk={f < c[2] + 4 ? 1.7 : 0} plume /><Carriage x={x} y={900} s={1.86} run={x} lamps={1} bells={1} inside={<Wealthy feel="joy" />} /><Glints t={c[2]} at={[[620, 330], [900, 170], [1240, 380]]} s={1.6} /></L>
        <Step n={1} t={c[2] - 8} say="Buy a golden carriage" />
      </Stage>],
    ]} />
  );
};

const film: Film = { hook: Hook, one: One, two: Two, three: Three, winter: Winter, marta: Marta, lesson: Lesson, book: TheBook, save: Save, again: Again };
export default film;
