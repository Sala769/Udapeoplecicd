import { useCurrentFrame } from "remotion";
import type { Film } from ".";
import type { SceneP } from "../Film";
import { EZ, Lantern, Star } from "../cast";
import { Boat, Bolt, Chest, Crate, Fireplace, Gull, Lamp, Lighthouse, OpenBook, Quay, Shelves, Shine, Shots, Town, Water, seaY } from "../harbor";
import { Big, L, Paper, Pop, R, S, Shadow, Stage, T, VH, VW, at, dark, kf, light, mix, osc, range, rnd, rr } from "../lib";
import { Beam, CloudBank, Embers, Glow, Grade, Haze, Rain, flash, shake } from "../light";
import { Bag, Coin, Flow, Room, Sky, Stack, Stars, Sun } from "../props";

/** "Meet Ezra Wick": how he lost everything on one boat, and why he tells stories now. */

export const NIGHT: [string, string, string] = ["#0E1436", "#23356B", "#4E6E9C"];
export const STORM: [string, string, string] = ["#0A0E24", "#1B2748", "#34506E"];

/** Ezra's boat, everything he owns on board, riding the water at height `y`. */
export const Loaded: React.FC<{ x: number; y: number; s?: number; a?: number; k?: number; sharp?: number; r?: number; lit?: number; sail?: string; sailS?: number; crates?: number; children?: React.ReactNode }> = ({ x, y, s = 1, a = 8, k = 1, sharp = 0, r = 0, lit = 1, sail = "#EADCC0", sailS = 1, crates = 6, children }) => {
  const f = useCurrentFrame();
  const h = seaY(x, f, a, k, sharp), tilt = ((seaY(x + 130, f, a, k, sharp) - seaY(x - 130, f, a, k, sharp)) / 260) * 42;
  const C: [number, number, number][] = [[-168, -44, 0.92], [160, -48, 0.92], [-176, -126, 0.74], [168, -130, 0.74], [-84, -36, 0.62], [92, -36, 0.62]];
  return (
    <Boat x={x} y={y + h} s={s} r={tilt + r}>
      <rect x={42} y={-430} width={13} height={390} fill="#6b432a" />
      <g transform={`translate(48 -420) scale(${sailS})`}><Paper d="M10 0Q150 150 132 300L10 316Z" fill={sail} lift={6} dir={1} /><path d="M12 100Q80 118 116 116M12 206Q86 226 136 216" stroke={dark(sail, 0.25)} strokeWidth={4} fill="none" opacity={0.6} /></g>
      {C.slice(0, crates).map(([cx, cy, cs], i) => <Crate key={i} x={cx} y={cy} s={cs} c={i % 2 ? "#CF9A58" : "#B98046"} />)}
      {children}
      <g transform="translate(222 -190)"><path d="M0 130V0" stroke="#6b432a" strokeWidth={9} /><path d="M0 4H26" stroke="#6b432a" strokeWidth={7} /><g transform="translate(26 6)"><Lantern s={0.56} lit={lit} /></g></g>
      {lit ? <Glow x={246} y={-150} r={250} o={0.55 * lit} flicker /> : null}
    </Boat>
  );
};
/** Rocks near the camera, almost black. */
const Near: React.FC<{ c?: string; flip?: boolean }> = ({ c = "#0B0F26", flip }) => (
  <g transform={flip ? "translate(1920 0) scale(-1 1)" : undefined}><path d="M-300 1300V760Q-180 700 -90 812Q-10 790 40 900Q160 910 210 1010Q330 1020 400 1300Z" fill={c} /><path d="M-90 812Q-10 790 40 900Q160 910 210 1010" stroke={light(c, 0.14)} strokeWidth={6} fill="none" /></g>
);
export const Moon: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 130, o = 1 }) => <g opacity={o}><Glow x={x} y={y} r={r * 4.4} c="#BFD4FF" o={0.5} /><Sun x={x} y={y} r={r} c="#F6EBCB" moon /></g>;

/* ================= 1. the night on the water ================= */
const Hook: React.FC<SceneP> = ({ c }) => {
  const f = useCurrentFrame();
  const crack = c[2] + 4;
  const st = R(f, crack - 4, 46), fl = Math.max(flash(f, crack), flash(f, c[4] + 4) * 0.8, flash(f, crack + 88) * 0.5);
  const a = 7 + st * 34, sharp = st * 0.55;
  return (
    <Stage z={kf(f, [0, crack, crack + 40, c[4], c[4] + 45], [1.02, 1.2, 1.06, 1.16, 1.42])} x={kf(f, [0, crack, c[4], c[4] + 45], [-70, 20, 0, -60]) + shake(f, crack)} y={kf(f, [0, crack, c[4], c[4] + 45], [-20, 40, 0, 60]) + shake(f, crack, 12)}>
      <L d={0}><Sky c={[mix(NIGHT[0], STORM[0], st), mix(NIGHT[1], STORM[1], st), mix(NIGHT[2], STORM[2], st)]} /><Stars n={110} o={1 - st} h={560} /></L>
      <L d={0.1}><Moon x={1330} y={330} r={150} o={1 - st * 0.85} /></L>
      <L d={0.15}><Bolt x={520} y={120} s={1} o={flash(f, crack)} /><Bolt x={1560} y={60} s={0.8} o={flash(f, c[4] + 4)} /></L>
      {st > 0 ? <L d={0.25}><g transform={`translate(0 ${(1 - st) * -520})`}><CloudBank y={70} c="#1C2443" lit={fl > 0.3 ? "#DCE6FF" : "#55669A"} seed="a" flip r={150} v={1.3} /><CloudBank y={-30} c="#141A34" lit="#3B4A78" seed="b" flip r={180} v={2} /></g></L> : null}
      <L d={0.3}><Haze y={620} c={mix("#8FB0DC", "#5C7494", st)} o={0.5} /></L>
      <L d={0.55}><Water y={640} a={a * 0.5} sharp={sharp} n={2} gap={44} c={[mix("#3F6E9C", "#2B4763", st), mix("#2C5686", "#223A55", st)]} /></L>
      <L d={0.55}><g opacity={1 - st}><Shine x={1330} y={668} c="#F4EBCB" n={14} /></g></L>
      <L><Loaded x={900} y={830} s={1.12} a={a} sharp={sharp} k={3} lit={1 - st * 0.35}><Star who="young" x={-8} y={-26} s={0.72} shadow={false} feel={f < crack ? "smug" : f < c[3] ? "wow" : f < c[4] ? "worry" : "smug"} look={f < crack ? 0.5 : f < c[4] ? -0.7 : 0.4} wind={st > 0.4 ? 1 : 0} pose={f > crack && f < c[4] ? { l: [118, 26], r: [104, 30] } : { l: [44, -96], r: [44, -96] }} /></Loaded></L>
      <L d={1.1}><Water y={862} a={a} sharp={sharp} n={3} k0={3} c={[mix("#2A5484", "#22405C", st), "#101B3A"]} /></L>
      <L d={1.5}><Near /></L>
      {st > 0.1 ? <L d={0}><Rain o={0.55 * st} /></L> : null}
      <L d={0}><rect width={VW} height={VH} fill="#EAF0FF" opacity={fl * 0.6} /></L>
      {f < crack ? <L d={0}><Embers n={14} c="#BFD4FF" v={0.4} s={0.6} /></L> : null}
    </Stage>
  );
};

/* ================= 2. stay close to the lantern ================= */
const Cta: React.FC<SceneP> = ({ c }) => {
  const f = useCurrentFrame();
  const lit = S(f, c[0], 10);
  const icon = (i: number, x: number, y: number, col: string, label: string, art: React.ReactNode) => (
    <Pop t={c[1 + i]} x={x} y={y + osc(f, 80, 9, i / 4)} spin={-40}>
      <Glow x={0} y={0} r={210} c={col} o={0.5} /><Paper d="M-92 0a92 92 0 1 1 184 0a92 92 0 1 1 -184 0z" fill={col} lift={12} dir={1} /><circle r={78} fill="none" stroke="#fff" strokeWidth={4} opacity={0.35} />{art}
      <T y={134} size={46} fill="#FFF3DC" font="head">{label}</T>
    </Pop>
  );
  return (
    <Stage z={1.02 + f * 0.0006}>
      <L d={0}><Sky c={STORM} /><CloudBank y={60} c="#1A213F" lit="#46578A" seed="c" flip r={150} v={1.4} /></L>
      <L d={0.4}><Lighthouse x={1770} y={800} s={0.62} lit={R(f, c[5] - 14, 20)} a={194 - R(f, c[5] - 10, 44) * 26} /></L>
      <L d={0.7}><Water y={790} a={30} sharp={0.5} n={4} c={["#28455F", "#0F1835"]} /></L>
      <L d={0}><Rain o={0.4} /></L>
      <L>
        <Glow x={960} y={560} r={900} o={0.62 * lit} flicker />
        <g transform="translate(960 -30)"><path d="M0 -200V320" stroke="#3b2a2a" strokeWidth={12} /></g><g transform="translate(960 290)"><Lantern s={4} lit={lit} broken={lit < 0.2} /></g>
        {icon(0, 540, 330, "#D2402F", "Like", <path d="M-46 -6H-20V40H-46ZM-12 36V-4L10 -48Q28 -48 24 -26L18 -8H44Q56 -4 50 10L40 36Q36 42 26 42H4Z" fill="#fff" />)}
        {icon(1, 540, 720, "#16808A", "Comment", <><path d="M-50 -34H50Q58 -34 58 -24V20Q58 30 48 30H-4L-34 54V30H-48Q-58 30 -58 20V-24Q-58 -34 -50 -34Z" fill="#fff" /><g fill="#16808A"><circle cx={-26} cy={-2} r={8} /><circle cy={-2} r={8} /><circle cx={26} cy={-2} r={8} /></g></>)}
        {icon(2, 1380, 330, "#7C52D9", "Share", <path d="M-50 40Q-48 -14 6 -18V-48L56 -2L6 44V14Q-28 14 -50 40Z" fill="#fff" />)}
        {icon(3, 1380, 720, "#E9B44C", "Subscribe", <g transform={`rotate(${f > c[4] + 6 ? osc(f, 9, 15) * Math.exp(-(f - c[4] - 6) / 28) : 0} 0 -46)`}><path d="M0 -52Q36 -48 36 -6Q36 18 50 30H-50Q-36 18 -36 -6Q-36 -48 0 -52ZM-14 38H14Q10 54 0 54Q-10 54 -14 38Z" fill="#fff" /></g>)}
      </L>
      <L d={0}><Embers n={24} /></L>
    </Stage>
  );
};

/* ================= title card ================= */
const Title: React.FC<SceneP> = () => {
  const f = useCurrentFrame();
  return (
    <Stage z={1.12 - f * 0.0011}>
      <L d={0}><Sky c={NIGHT} /><Stars n={120} /></L>
      <L d={0.4}><Haze y={820} c="#8FB0DC" /></L>
      <L d={0.5}><Lighthouse x={1610} y={960} s={1.12} a={196 - R(f, 4, 80) * 46} /></L>
      <L d={0.8}><Water y={930} a={8} n={3} c={["#31608E", "#12214A"]} /></L>
      <L><Glow x={760} y={470} r={760} o={0.35 * R(f, 14, 24)} /><Big x={760} y={420} t={10} size={214} fill="#FFE7B0">Ezra Wick</Big>
        <g opacity={R(f, 34, 14)}><T x={760} y={600} size={58} font="hand" fill="#FFF3DC">Every mistake has a book waiting</T></g></L>
      <L d={0}><Embers n={26} /></L>
    </Stage>
  );
};

/* ================= 3. a boy and the harbour lamps ================= */
const LAMPS = [120, 520, 920, 1320, 1720];
const Boy: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const walk = R(f, c[2] + 20, c[4] - c[2] - 30);
  const beam = 200 - R(f, c[5] - 42, 60) * 44;
  const seen = R(f, c[5] - 16, 18);
  return (
    <Shots list={[
      [0, <Stage key="a" z={kf(f, [0, c[1], c[4]], [1.3, 1.1, 1.18])} x={kf(f, [0, c[1], c[4]], [-260, -120, 260])} y={kf(f, [0, c[1]], [60, 20])}>
        <L d={0}><Sky c={["#2B2B66", "#B0588A", "#FFB37A"]} /><Stars n={40} o={0.6} h={300} /></L>
        <L d={0.12}><Sun x={1240} y={640} r={90} c="#FFD08A" /><Glow x={1240} y={640} r={760} c="#FF9A5C" o={0.5} /></L>
        <L d={0.2}><CloudBank y={600} c="#7B4B86" lit="#FFB38C" seed="d" r={80} n={18} /></L>
        <L d={0.45}><Town y={800} c="#5A4080" lit={0.55} s={1.05} /><Haze y={830} c="#FFB08A" o={0.45} /></L>
        <L d={0.9}><Quay y={850} c="#5F4470" /></L>
        <L>
          {LAMPS.map((x, i) => <Lamp key={x} x={x} y={880} s={1.12} lit={S(f, c[2] + 4 + i * 26, 14)} />)}
          <Star who="nell" x={430 + walk * 560} y={950} s={1.16} feel="happy" look={f > c[3] ? -0.6 : 0.6} talk={f > c[3] && f < c[4]} pose={{ l: [22, 10], r: f > c[2] - 12 && walk < 0.95 ? [128, 18] : [24, 10], walk: walk > 0.02 && walk < 0.96 ? 0.9 : 0 }} holdR={f > c[2] - 12 && walk < 0.95 ? <g transform="rotate(22)"><path d="M0 20V-120" stroke="#6b432a" strokeWidth={8} /><path d="M0 -150Q14 -130 0 -116Q-14 -130 0 -150Z" fill="#FFB347" /></g> : null} />
          <Star who="boy" x={200 + walk * 560} y={972} s={1.24} feel={f < c[1] ? "happy" : "calm"} look={0.8} pose={{ l: f < c[1] ? [126, 20 + osc(f, 14, 16)] : [20, 8], r: [58, 24], walk: walk > 0.02 && walk < 0.96 ? 1.3 : 0 }} holdR={<Lantern s={0.95} lit={1} />} />
        </L>
        <L d={0}><Embers n={16} c="#FFD9A0" v={0.5} s={0.7} /></L>
      </Stage>],
      [c[4] - 34, <Stage key="b" z={1.02 + (f - c[4]) * 0.0007} x={kf(f, [c[4], dur], [-40, 50])}>
        <L d={0}><Sky c={STORM} /><CloudBank y={90} c="#1A213F" lit="#4C5E92" seed="e" flip r={150} v={1.4} /><Bolt x={430} y={100} s={0.7} o={flash(f, c[4] + 4)} /></L>
        <L d={0.4}><Lighthouse x={1560} y={770} s={0.86} a={beam} /></L>
        <L d={0.6}><Water y={760} a={28} sharp={0.45} n={2} c={["#28455F", "#203A56"]} /></L>
        <L>
          {[[250, 960, 1.15], [560, 910, 0.8], [830, 985, 0.95]].map(([x, y, s], i) => <g key={i} transform={at(x, y, s)}><path d="M-170 160L-120 -40L-66 -90L-30 -230L40 -120L84 -150L170 160Z" fill={mix("#10172F", "#5A6A86", seen)} /><path d="M-30 -230L40 -120L84 -150L170 160H40L20 -60Z" fill={mix("#0C1228", "#C9BC92", seen)} opacity={0.75} /><path d="M-170 60Q-60 20 170 66" stroke="#DCEBF4" strokeWidth={9} fill="none" opacity={0.25 + seen * 0.5} /></g>)}
          <Boat x={1150 + R(f, c[5], 60) * 90} y={905 + seaY(1150, f, 22, 3, 0.4)} s={0.42} r={osc(f, 60, 7)} sail="#EADCC0" />
        </L>
        <L d={1.1}><Water y={930} a={26} sharp={0.45} n={2} k0={3} c={["#1C3550", "#0F1835"]} /></L>
        <L d={0}><Rain o={0.45} /></L>
      </Stage>],
    ]} />
  );
};

/* ================= 4. ten lucky trips ================= */
const Lucky: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const load = c[5];
  return (
    <Shots list={[
      [0, <Stage key="a" z={kf(f, [0, c[1], c[4]], [1.32, 1.12, 1.04])} x={kf(f, [0, c[1], c[4]], [-220, -60, 60])}>
        <L d={0}><Sky c={["#1E9AC0", "#6CD0D2", "#FFF0C0"]} /></L><L d={0.1}><Sun x={1500} y={210} r={92} rays /></L>
        <L d={0.2}><CloudBank y={560} c="#F4F4EE" lit="#fff" seed="g" r={90} n={14} v={0.5} /></L>
        <L d={0.4}><Haze y={620} c="#fff" o={0.5} /><Water y={610} a={5} n={3} gap={40} c={["#38B6BE", "#1C8FA6"]} crest="#E8FFFA" /></L>
        <L d={0.6}>{range(10).map((i) => { const e = R(f, c[2] + i * 5, 24); return e > 0 ? <Boat key={i} x={2050 - e * (1270 - i * 122)} y={(i % 2 ? 690 : 640) + osc(f, 60, 5, i / 4)} s={0.24} c={["#D2402F", "#27547A", "#E0A83E"][i % 3]} sail="#FFF6E0" /> : null; })}</L>
        <L d={0.7}><Gull x={300 + f * 2.2} y={300 + osc(f, 90, 26)} /><Gull x={90 + f * 1.8} y={390 + osc(f, 80, 22)} s={0.7} seed={3} /></L>
        <L d={0.9}><Quay y={860} c="#C89B6C" /></L>
        <L>
          <Star who="young" x={560} y={945} s={1.5} feel={f < c[1] ? "calm" : "smug"} look={f < c[0] + 30 ? -0.7 : 0.7} pose={f < c[1] ? { l: [18, 6], r: [18, 6] } : { l: [44, -96], r: [96, 44] }} holdR={f > c[1] ? <g transform={`translate(4 ${-60 - Math.abs(Math.sin(f / 10)) * 80})`}><Coin s={0.8} spin={f / 4} /></g> : null} />
          {range(10).map((i) => <Pop key={i} t={c[2] + 6 + i * 5} x={900 + (i % 5) * 112} y={930}><Stack x={0} y={0} n={i < 5 ? 5 : 0} />{i >= 5 ? <Stack x={0} y={-75} n={4 + (i % 3)} /> : null}</Pop>)}
          {f > c[3] - 8 ? <g transform={`translate(1660 470) scale(${S(f, c[3] - 8)}) rotate(5)`}><Paper d={rr(-180, -130, 360, 260, 14)} fill="#FFF6E0" lift={14} dir={1} /><T y={-84} size={42}>Lucky trips</T>{range(2).map((k) => <g key={k} transform={`translate(${-84 + k * 168} 34)`} stroke="#D2402F" strokeWidth={11} strokeLinecap="round">{range(4).map((i) => <path key={i} d={`M${-42 + i * 27} -46L${-46 + i * 27} 50`} />)}<path d="M-62 34L58 -34" /></g>)}</g> : null}
        </L>
      </Stage>],
      [c[4] - 12, <Stage key="b" z={kf(f, [c[4], c[6], dur], [1.2, 1.02, 1.1])} x={kf(f, [c[4], load, dur], [-260, 10, 30])}>
        <L d={0}><Sky c={["#2A7FB0", "#F2A56B", "#FFE0A0"]} /></L><L d={0.1}><Sun x={1010} y={560} r={100} c="#FFE08A" rays /></L>
        <L d={0.4}><Haze y={650} c="#FFE0B0" o={0.6} /><Water y={650} a={6} n={3} c={["#3C9AA6", "#1F6F8C"]} crest="#FFF0C8" /><Shine x={1010} y={680} n={10} /></L>
        <L><Loaded x={1330} y={860} s={1.3} a={7} k={3} lit={0} crates={f < load ? 2 : Math.min(6, 3 + Math.floor((f - load) / 9))} sailS={0.72 + 0.62 * S(f, c[6] - 4, 9)} sail="#FFF6E0"><g /></Loaded></L>
        <L d={1.05}><Water y={905} a={7} n={2} k0={3} c={["#226F8A", "#174F6C"]} crest="#FFF0C8" /></L>
        <L><Quay y={850} x1={860} c="#A87A5C" /><Chest x={290} y={905} s={1.35} open={R(f, c[4], 16)} gold={1 - R(f, c[4] + 24, 70)} />
          <Flow from={[300, 740]} to={[1230, 740]} arc={330} n={9} v={46} t={c[4] + 16} until={load + 10} s={0.8} />
          <Star who="young" x={680} y={935} s={1.42} feel="happy" look={0.9} pose={{ l: [30, 20], r: [100, 20] }} />
          {f > c[5] + 30 ? <Pop t={c[5] + 30} x={290} y={640} r={-5}><Paper d={rr(-170, -46, 340, 92, 12)} fill="#FFF6E0" lift={10} dir={1} /><T size={44}>Safe on shore: 0</T></Pop> : null}</L>
      </Stage>],
    ]} />
  );
};

/* ================= 5. the wave ================= */
const Storm: React.FC<SceneP> = ({ c }) => {
  const f = useCurrentFrame();
  const g = R(f, 0, c[1]), w = R(f, c[2] - 8, c[3] - c[2] + 34), hit = c[3] + 46;
  const fall = R(f, hit - 16, 18), under = hit + 12;
  const fl = Math.max(flash(f, c[1] + 4), flash(f, c[3] + 4));
  const a = 30 + 34 * g;
  const sink = Math.max(0, f - under);
  return f < under ? (
    <Stage z={kf(f, [0, c[2], hit], [1.28, 1.06, 1.0])} x={osc(f, 50, 14) + shake(f, c[3], 24)} y={osc(f, 37, 10) + shake(f, hit - 4, 40)}>
      <L d={0}><Sky c={STORM} /><Bolt x={1500} y={80} o={flash(f, c[1] + 4)} /><Bolt x={1180} y={60} s={1.2} o={flash(f, c[3] + 4)} /></L>
      <L d={0.2}><CloudBank y={90} c="#1C2443" lit={fl > 0.3 ? "#DCE6FF" : "#4C5E92"} seed="h" flip r={160} v={3} /><CloudBank y={-20} c="#12182F" lit="#33416C" seed="i" flip r={190} v={4.5} /></L>
      <L d={0.4}><Haze y={660} c="#7F9ABB" o={0.45} /></L>
      <L d={0.6}><Water y={660} a={a * 0.6} sharp={0.7} n={2} c={["#2E4E6B", "#264360"]} /></L>
      {w > 0 ? <L d={0.8}><g transform={`translate(${-900 + w * 800 + fall * 620} ${520 * (1 - w) + fall * 160}) rotate(${fall * 24} 400 900)`}>
        <path d="M-900 1500V200Q-300 -330 330 -120Q640 0 700 250Q560 120 430 170Q260 260 330 560Q400 860 900 1000V1500Z" fill="#1E4561" /><path d="M-900 1500V420Q-300 -100 240 -10Q90 200 190 560Q300 900 900 1040V1500Z" fill="#2F6685" /><path d="M-900 1500V700Q-360 220 90 240Q0 420 90 700Q240 980 800 1090V1500Z" fill="#4488A0" opacity={0.8} />
        <g stroke="#CFE9F0" strokeWidth={9} fill="none" opacity={0.6} strokeLinecap="round"><path d="M-300 170Q30 -40 230 60M-420 470Q-80 210 80 330M150 560Q230 840 620 980" /></g>
        <g fill="#F3FBFC">{range(26).map((i) => { const q = i / 25; const x = -260 + q * 960, y = -70 - Math.sin(q * Math.PI * 0.9) * 90 + q * q * 330; return <circle key={i} cx={x + osc(f, 14, 9, i / 5)} cy={y + osc(f, 11, 8, i / 3)} r={rnd("fo" + i, 26, 60)} />; })}</g>
      </g></L> : null}
      <L><Loaded x={1130} y={850} s={0.86} a={a} sharp={0.7} k={3} r={-w * 14} lit={0.9} crates={f > c[2] ? 4 : 6}><Star who="young" x={-8} y={-26} s={0.72} shadow={false} feel={f > c[2] ? "wow" : "grit"} look={-0.8} wind={1} pose={f > c[2] ? { l: [124, 30], r: [124, 30] } : { l: [60, 60], r: [70, 60] }} /></Loaded>
        {range(5).map((i) => { const q = (f / 50 + i / 5) % 1; return f > c[0] ? <Crate key={i} x={1300 + i * 60 + q * 420} y={760 - Math.sin(q * Math.PI) * 260 + q * 160} s={0.42} r={q * 300} /> : null; })}</L>
      <L d={1.1}><Water y={890} a={a} sharp={0.7} n={3} k0={3} c={["#20405C", "#0E1733"]} /></L>
      <L d={0}><Rain v={1.3} o={0.65} slant={0.6} /><rect width={VW} height={VH} fill="#EAF0FF" opacity={fl * 0.6} />
        {fall > 0 ? <g fill="#F3FBFC">{range(44).map((i) => <circle key={i} cx={rnd("sx" + i, -100, 2000)} cy={rnd("sy" + i, -100, 1180)} r={Math.max(0, R(f, hit - 10 + rnd("sd" + i, 0, 10), 10)) * rnd("sr" + i, 120, 260)} />)}</g> : null}</L>
    </Stage>
  ) : (
    <Stage z={1.02 + sink * 0.0012}>
      <L d={0}><Sky c={["#2C6E8C", "#123A5C", "#071126"]} /></L>
      <L d={0.2}>{range(5).map((i) => <Beam key={i} x={360 + i * 300} y={-120} a={84 + i * 4 + osc(f, 160, 3, i / 5)} w={110} c="#A8E0EC" o={0.22} />)}</L>
      <L d={0.7}><g transform={`translate(1330 ${430 + sink * 1.4}) rotate(${-28 - sink * 0.12})`} opacity={0.75}><Boat x={0} y={0} s={0.8} c="#3B3A55" /></g>{range(5).map((i) => <Crate key={i} x={300 + i * 330} y={380 + ((i * 170) % 420) + sink * rnd("cs" + i, 0.5, 1.6)} s={0.7} r={i * 40 + sink * 0.5} c="#4E5470" />)}</L>
      <L><g transform={`translate(${900 + osc(f, 90, 24)} ${230 + sink * 2.6}) rotate(${osc(f, 70, 14)})`}><Glow x={0} y={150} r={560} o={0.85 * (1 - R(f, under + 14, 32))} flicker /><Lantern s={2.3} lit={1 - R(f, under + 14, 32)} broken /></g></L>
      <L d={1.2}>{range(30).map((i) => { const q = (rnd("bq" + i) + (sink * rnd("bv" + i, 0.5, 1.2)) / 170) % 1; return <circle key={i} cx={rnd("bx" + i, 0, VW) + osc(f, 40, 12, i / 6)} cy={VH + 40 - q * 1200} r={rnd("br" + i, 5, 20)} fill="none" stroke="#CFF1F8" strokeWidth={4} opacity={0.55} />; })}</L>
      <L d={0}><rect width={VW} height={VH} fill="#F3FBFC" opacity={1 - R(f, under, 12)} /><rect width={VW} height={VH} fill="#050816" opacity={R(f, under + 36, 20) * 0.75} /></L>
    </Stage>
  );
};

/* ================= 6. nothing else in the world ================= */
const Beach: React.FC<SceneP> = ({ c }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, c[3], c[3] + 60], [1.75, 1.5, 1.0])} x={kf(f, [0, c[3], c[3] + 60], [-150, -110, 0])} y={kf(f, [0, c[3], c[3] + 60], [130, 150, 0])}>
      <L d={0}><Sky c={["#5C6FA8", "#E8A0A0", "#FFE0B8"]} /></L><L d={0.1}><Sun x={1420} y={560} r={84} c="#FFE9B8" /><Glow x={1420} y={560} r={800} c="#FFB88C" o={0.55} /></L>
      <L d={0.2}><CloudBank y={590} c="#A97FA0" lit="#FFD0B0" seed="j" r={70} n={18} /></L>
      <L d={0.45}><Water y={620} a={6} n={4} gap={34} c={["#7E9CC0", "#5C84A8"]} crest="#FFF0DC" /><Shine x={1420} y={640} n={9} /></L>
      <L d={0.9}><Paper d="M-600 830Q300 730 1000 812T2600 780V1700H-600Z" fill="#E7BE8E" lift={14} /><path d="M-600 846Q300 746 1000 828T2600 796" stroke="#FFF6E8" strokeWidth={14} fill="none" opacity={0.7} /><Haze y={860} c="#FFD9B0" o={0.35} /></L>
      <L>
        <g transform="translate(1320 930) rotate(17)"><Paper d="M-250 -60Q0 -24 60 -34L30 6L70 40L10 62H-150Q-226 44 -250 -60Z" fill="#8C3B2B" lift={10} dir={1} /><path d="M-200 -40V50M-130 -30V58M-60 -26V60" stroke="#5e2519" strokeWidth={7} /></g>
        <path d="M1500 960L1640 840M1560 990L1740 960" stroke="#6b432a" strokeWidth={16} strokeLinecap="round" /><Crate x={400} y={950} s={0.8} r={-14} /><Crate x={260} y={1010} s={0.6} r={24} c="#CF9A58" />
        {range(9).map((i) => <ellipse key={i} cx={980 + i * 58} cy={968 + (i % 2) * 18 - i * 6} rx={15} ry={6} fill="#B98B60" opacity={0.7} />)}
        <Star who="young" x={850} y={985} s={0.98} feel="sad" look={f > c[2] ? 0.7 : -0.3} pose={{ l: [10, 4], r: f > c[2] - 8 ? [64, 24] : [12, 4], lean: 3 }} holdR={f > c[2] - 8 ? <Lantern s={0.9} lit={0} broken /> : null} />
      </L>
      <L d={0.6}><Gull x={1250 - f * 1.4} y={330} s={0.8} /><Gull x={1420 - f * 1.2} y={260} s={0.6} seed={4} /></L>
    </Stage>
  );
};

/* ================= 7. the keeper's book ================= */
export const Lamproom: React.FC<{ children?: React.ReactNode; warm?: number; fire?: boolean }> = ({ children, warm = 1, fire = true }) => {
  return (
    <>
      <Room wall="#4A3B5E" floor="#4F3538" y={850} stripe={false} />
      <L d={0.5}><Shelves x={-60} y={110} w={520} rows={5} seed="l1" /><Shelves x={1480} y={110} w={560} rows={5} seed="l2" />
        <g transform="translate(980 330)"><Paper d="M-170 180V-60Q-170 -220 0 -220Q170 -220 170 -60V180Z" fill="#7A5A4A" lift={10} dir={1} /><path d="M-144 160V-56Q-144 -194 0 -194Q144 -194 144 -56V160Z" fill="#1C2A55" /><circle cx={50} cy={-90} r={34} fill="#F6EBCB" /><path d="M-144 90Q-60 74 0 90T144 90V160H-144Z" fill="#2C5686" /><path d="M0 -194V160M-144 -10H144" stroke="#7A5A4A" strokeWidth={11} /></g></L>
      {fire ? <L d={0.8}><Fireplace x={980} y={858} s={0.92} /></L> : null}
      <L d={0}><Grade c="#2B1B4A" o={0.34} /></L>
      <L d={0.9}><Glow x={980} y={760} r={1250} c="#FF9A4C" o={0.42 * warm} flicker /></L>
      {children}
      <L d={0}><Embers n={16} x={700} w={560} v={1.4} /></L>
    </>
  );
};
export const MiniStorm: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} stroke={EZ.coat} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M-120 60Q-90 30 -60 60T0 60T60 60T120 60M-120 96Q-90 66 -60 96T0 96T60 96T120 96" /><path d="M-66 30L-46 58H48L76 18Z" fill="#D2402F" /><path d="M0 24V-84L58 2H0" fill="#FFF6E0" /><path d="M-110 -84Q-110 -120 -74 -114Q-54 -146 -20 -122Q14 -132 14 -100H-92Q-110 -100 -110 -84Z" fill="#8C93AE" /><path d="M-70 -92L-92 -52H-68L-84 -16" stroke="#E9A23B" /></g>
);
const Scribble: React.FC<{ x: number; y: number; w: number; n: number; q: number }> = ({ x, y, w, n, q }) => <g stroke="#6B5A78" strokeWidth={7} strokeLinecap="round" opacity={0.75}>{range(n).map((i) => { const e = Math.min(1, Math.max(0, q * n - i)); return e > 0 ? <path key={i} d={`M${x} ${y + i * 32}h${w * rnd("sc" + i, 0.7, 1) * e}`} /> : null; })}</g>;
const TheBook: React.FC<SceneP> = ({ c }) => {
  const f = useCurrentFrame();
  const inA = c[1] - 14, inB = c[3] - 16, inC = c[6] - 26;
  const lit = S(f, c[6] + 4, 9);
  return (
    <Shots list={[
      [0, <Stage key="a" z={1.16 + f * 0.0011} x={90} y={90}>
        <L d={0}><Sky c={NIGHT} /><CloudBank y={90} c="#1B2447" lit="#46578A" seed="k" flip r={140} v={0.8} /></L>
        <L d={0.6}><Water y={820} a={18} sharp={0.3} n={2} c={["#28455F", "#1B3350"]} /></L>
        <L><Lighthouse x={1130} y={970} s={1.36} door={R(f, 44, 14)} /><Paper d="M-500 960Q400 890 1130 930T2600 1000V1700H-500Z" fill="#2B2E48" lift={12} />
          <Glow x={1130} y={890} r={430} o={0.8 * R(f, 44, 14)} /><Star who="young" x={915} y={985} s={0.98} feel="worry" look={0.8} pose={{ l: [12, 4], r: f < 44 ? [96, 24 + osc(f, 7, 12)] : [30, 40] }} /></L>
        <L d={0}><Rain o={0.4} /></L>
      </Stage>],
      [inA, <Stage key="b" z={1.1 + (f - inA) * 0.0008} y={50}>
        <Lamproom><L>
          <Star who="keeper" x={1290} y={985} s={1.42} flip feel="happy" talk={f < c[2]} look={0.7} pose={{ l: [18, 6], r: [82, 12] }} holdR={f < c[2] - 4 ? <Paper d="M-62 6Q-66 -34 -20 -38Q40 -46 60 -14Q66 8 50 12H-50Z" fill="#D99A4E" lift={5} dir={1} /> : <g transform="scale(-1 1) rotate(8)"><Glow x={0} y={0} r={190} o={0.6} /><Paper d={rr(-50, -66, 100, 128, 8)} fill="#7A2F2A" lift={6} dir={1} /><path d="M-36 -66V62" stroke="#4d1b18" strokeWidth={7} /><path d="M-14 -30H34M-14 -10H24" stroke="#E9B44C" strokeWidth={6} /></g>} />
          <Star who="young" x={640} y={985} s={1.42} feel={f < c[2] ? "sad" : "calm"} look={0.8} pose={{ l: [14, 6], r: [70, 26] }} holdR={f > c[1] + 34 ? <Paper d="M-52 6Q-56 -28 -16 -32Q34 -38 50 -12Q56 8 42 10H-42Z" fill="#D99A4E" lift={5} dir={1} /> : null} />
          <g transform="translate(400 880)"><Lantern s={1.05} lit={0} broken /></g></L></Lamproom>
      </Stage>],
      [inB, <Stage key="c" z={kf(f, [inB, c[4], inC], [1.0, 1.24, 1.32])} x={kf(f, [inB, c[4], inC], [40, -110, 60])}>
        <L d={0.3}><rect x={-500} y={-400} width={3000} height={2000} fill="#4B2F33" />{range(14).map((i) => <path key={i} d={`M-500 ${-60 + i * 104}H2500`} stroke="#38222a" strokeWidth={7} opacity={0.7} />)}</L>
        <L><OpenBook x={960} y={560} s={1.75} turn={f < c[4] - 6 ? ((f - inB) / 17) % 1 : 0}>
          {f >= c[4] - 24 ? <><g transform="translate(-178 -20)"><MiniStorm s={1.12} /></g><T x={-178} y={146} size={38} font="hand" fill="#3B2A4A">One boat. One storm.</T><Scribble x={56} y={-150} w={230} n={9} q={R(f, c[4] + 10, c[5] - c[4])} /><g opacity={R(f, c[5], 10)}><T x={178} y={172} size={36} font="hand" fill="#D2402F">Keep something safe.</T></g></> : <><Scribble x={-300} y={-150} w={230} n={10} q={1} /><Scribble x={56} y={-150} w={230} n={10} q={1} /></>}
        </OpenBook></L>
        <L d={0}><Grade c="#2B1B4A" o={0.25} /></L><L><Glow x={700} y={420} r={1000} c="#FFAE5C" o={0.5} flicker /></L><L d={0}><Embers n={14} /></L>
      </Stage>],
      [inC, <Stage key="d" z={1.06 + (f - inC) * 0.0016}>
        <L d={0.3}><rect x={-500} y={-400} width={3000} height={2000} fill="#241A3C" /><Shelves x={-40} y={60} w={2000} rows={7} seed="l3" wood="#3A2838" /></L><L d={0}><Grade c="#140E2C" o={0.72 - lit * 0.4} /></L>
        <L><Glow x={1130} y={760} r={1150} o={0.85 * lit} flicker />{range(12).map((i) => { const q = R(f, c[6] + 6, 34); return <path key={i} d="M0 -170V-250" stroke="#FFE27A" strokeWidth={11} strokeLinecap="round" opacity={q > 0 ? 1 - q : 0} transform={`translate(1110 780) rotate(${i * 30}) scale(${0.7 + q * 1.8})`} />; })}
          <Star who="young" x={760} y={1370} s={2.5} shadow={false} feel={f < c[6] + 4 ? "calm" : "wow"} look={0.8} pose={{ l: [16, 8], r: [108, 40] }} holdR={<Lantern s={1.05} lit={lit} broken />} /></L>
        <L d={0}><Embers n={40} c="#FFD27A" v={2 * lit + 0.1} /></L>
      </Stage>],
    ]} />
  );
};

/** A lump of "gold". As `paint` goes from 0 to 1 the gold runs off and leaves plain rock. */
export const PaintRock: React.FC<{ paint: number }> = ({ paint }) => {
  const f = useCurrentFrame();
  return (
    <>
      <path d="M-290 0L-250 -220L-130 -330L40 -390L200 -290L280 -120L300 0Z" fill="#7D8296" /><path d="M40 -390L200 -290L280 -120L300 0H90L60 -200Z" fill="#626779" /><path d="M-250 -220L-60 -190L40 -390M-60 -190L-20 0" stroke="#54586a" strokeWidth={7} fill="none" />
            <clipPath id="ezra-paint"><path d={`M-400 -500H400V${-500 + 520 * (1 - paint)}${range(9).map((i) => `Q${400 - i * 89 - 22} ${-500 + 520 * (1 - paint) + rnd("dr" + i, 40, 130) * Math.min(1, paint * 5)} ${400 - (i + 1) * 89} ${-500 + 520 * (1 - paint)}`).join("")}Z`} /></clipPath>
            <g clipPath="url(#ezra-paint)"><path d="M-290 0L-250 -220L-130 -330L40 -390L200 -290L280 -120L300 0Z" fill="#F2B632" /><path d="M40 -390L200 -290L280 -120L300 0H90L60 -200Z" fill="#C98B1E" /><path d="M-250 -220L-130 -330L40 -390L-60 -190Z" fill="#FFDF7E" /><path d="M-60 -190L-20 0" stroke="#C98B1E" strokeWidth={7} /></g>
            {paint > 0 ? <ellipse cy={8} rx={330 * paint} ry={34 * paint} fill="#F2B632" /> : <g fill="#fff">{[[-170, -230], [70, -320], [180, -170]].map(([x, y], i) => <path key={i} d="M0 -34L8 -8L34 0L8 8L0 34L-8 8L-34 0L-8 -8Z" transform={at(x, y, 0.7 + osc(f, 24, 0.35, i / 3))} />)}</g>}
    </>
  );
};
/* ================= 8. every mistake ================= */
const Mistakes: React.FC<SceneP> = ({ c }) => {
  const f = useCurrentFrame();
  const paint = R(f, c[4] - 8, 40), load = S(f, c[1] - 6, 9);
  const fall = Math.max(0, f - c[2] - 20);
  return (
    <Shots list={[
      [0, <Stage key="a" z={1.05 + f * 0.0009}>
        <L d={0}><Sky c={["#3A4A86", "#8C86B8", "#E6C0B0"]} /></L><L d={0.35}><Paper d="M-600 700L-100 380L200 560L640 250L1000 560L1400 330L2500 760V1500H-600Z" fill="#6A6C9E" lift={10} /></L><L d={0.5}><Haze y={760} c="#F2D8D0" o={0.6} /></L>
        <L d={0.8}><Paper d="M-600 1010L2500 640V1700H-600Z" fill="#4F5282" lift={14} /></L>
        <L><g transform="rotate(-6.8 960 860)"><g transform={`translate(${620 + f * 1.5} 850)`}><path d={`M40 -170Q-110 ${-150 - load * 60} -300 ${-135 - load * 262}`} stroke="#6b432a" strokeWidth={11} fill="none" strokeLinecap="round" /><g transform={`translate(-300 8) rotate(${osc(f, 30, 2)}) scale(${0.55 + 1.05 * load})`}><Bag s={1.7} c="#7C6A8E" />{load > 0.02 ? <g transform={`translate(0 -96) rotate(-5) scale(${load})`}><Paper d={rr(-86, -36, 172, 72, 10)} fill="#FFF3DC" lift={5} dir={1} /><T size={46} fill="#D2402F" font="head">OWED</T></g> : null}</g><Star who="young" x={60} y={0} s={1.25} feel={f < c[1] ? "smug" : "grit"} look={0.8} pose={{ walk: 0.7, lean: f < c[1] ? 4 : 17 }} /></g></g></L>
      </Stage>],
      [c[2] - 22, <Stage key="b" z={1.04 + (f - c[2]) * 0.0006} x={(f - c[2]) * 0.6}>
        <L d={0}><Sky c={["#F08A5C", "#F8B878", "#FFE6B0"]} /></L><L d={0.1}><Sun x={420} y={330} r={110} c="#FFF0C0" rays /></L>
        <L d={0.5}><Water y={800} a={10} n={4} c={["#3E93A0", "#1E5C78"]} crest="#FFF0D0" /></L>
        <L><Paper d="M-600 700H1330V742H-600Z" fill="#7A4F38" lift={12} />{[0, 340, 680, 1020, 1280].map((x) => <rect key={x} x={x} y={740} width={36} height={600} fill="#5E3A2A" />)}
          {range(8).map((i) => { const x = 1540 - i * 190 + (f - c[2]) * 3.1; const over = Math.max(0, x - 1330); return <g key={i} transform={`translate(${x} ${700 + over * over * 0.018}) rotate(${over * 0.35})`}><g opacity={i === 4 ? 1 : 0.96}>{i === 4 ? <Star who="young" s={0.86} feel="happy" look={0.9} pose={{ walk: 1 }} shadow={over < 1} /> : <g><Follower i={i} /></g>}</g></g>; })}
          {fall > 0 ? range(3).map((i) => <g key={i} opacity={osc(f, 26, 0.5, i / 3) + 0.5} fill="none" stroke="#FFF6E8" strokeWidth={9} strokeLinecap="round"><path d={`M${1500 + i * 60} ${860}q-14 -50 -34 -60M${1530 + i * 60} 850q6 -50 26 -66`} /></g>) : null}</L>
      </Stage>],
      [c[3] - 20, <Stage key="c" z={kf(f, [c[3], c[5]], [1.02, 1.14])}>
        <L d={0}><rect width={VW} height={VH} fill="#24304F" />{range(18).map((i) => <path key={i} d="M-40 0L-190 -1900H190L40 0Z" fill="#33456E" opacity={0.6 * (1 - paint)} transform={`translate(1240 560) rotate(${i * 20 + f * 0.15})`} />)}</L>
        <L><Paper d="M-500 900Q900 850 2500 900V1700H-500Z" fill="#3D3F63" lift={12} /><Glow x={1240} y={600} r={760} o={0.75 * (1 - paint)} />
          <Shadow x={1240} y={930} rx={300} /><g transform="translate(1240 930)"><PaintRock paint={paint} /></g>
          <Star who="young" x={680} y={960} s={1.6} feel={paint > 0.2 ? "wow" : "joy"} look={0.9} pose={paint > 0.2 ? { l: [54, 104], r: [54, 104] } : { l: [118, 30], r: [100, 30] }} /></L>
      </Stage>],
      [c[5] - 34, <Stage key="d" z={1.02 + (f - c[5]) * 0.001}>
        <L d={0.4}><rect x={-500} y={-300} width={3000} height={1800} fill="#241A3C" /><Shelves x={-40} y={40} w={2000} rows={7} seed="l4" wood="#4A3040" /><Grade c="#140E2C" o={0.6} /></L>
        <L>{range(3).map((i) => { const e = S(f, c[5] - 22 + i * 12, 11); return <g key={i} transform={`translate(${480 + i * 480} ${560 + osc(f, 90, 12, i / 3) + (1 - e) * 500}) rotate(${(i - 1) * 6}) scale(${1.15 * e})`}><Glow x={0} y={0} r={420} c={["#FF9A6C", "#8FD0FF", "#FFE27A"][i]} o={0.7} /><Paper d={rr(-120, -165, 240, 330, 12)} fill={["#A5432F", "#27547A", "#B8812A"][i]} lift={14} dir={1} /><rect x={-120} y={-165} width={24} height={330} fill="#1a1030" opacity={0.25} /><rect x={-78} y={-144} width={180} height={288} rx={8} fill="none" stroke="#FFE9B8" strokeWidth={5} opacity={0.7} /><g transform="translate(12 6)">{i === 0 ? <g transform="translate(0 50) scale(.75)"><Bag c="#E0C8A0" /></g> : i === 1 ? <g fill="#FFE9B8">{[-50, 0, 50].map((x) => <g key={x} transform={`translate(${x} 0)`}><circle cy={-30} r={18} /><path d="M-22 40Q-22 -8 0 -8Q22 -8 22 40Z" /></g>)}</g> : <Coin s={1.5} c="#FFE27A" />}</g></g>; })}</L>
        <L d={0}><Embers n={34} /></L>
      </Stage>],
    ]} />
  );
};
/** One of the crowd: all alike, all looking down. */
export const Follower: React.FC<{ i: number }> = ({ i }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 5 + i) * 22;
  return <g transform={`scale(.86) translate(0 ${-Math.abs(w) * 0.3})`}><path d={`M-16 -110L${-16 + w} 0M16 -110L${16 - w} 0`} stroke="#4A4660" strokeWidth={30} strokeLinecap="round" /><Paper d="M-62 -96Q-58 -262 0 -264Q58 -262 62 -96Z" fill="#6D6A88" lift={7} dir={1} /><Paper d="M-58 -310a58 58 0 1 1 116 0a58 58 0 1 1 -116 0z" fill="#B8A7A8" lift={6} dir={1} /><path d="M-62 -322Q-60 -384 0 -384Q60 -384 62 -322H96V-306H-62Z" fill="#4F4B6A" /><path d="M8 -300h12M36 -300h12" stroke="#2A2230" strokeWidth={7} strokeLinecap="round" /></g>;
};

/* ================= 9. the lighthouse, forty years later ================= */
const OttoScene: React.FC<SceneP> = ({ c }) => {
  const f = useCurrentFrame();
  const inB = c[1] + 34;
  const land = S(f, c[2] - 6, 9);
  return (
    <Shots list={[
      [0, <Stage key="a" z={1.24 - f * 0.0014} y={-30}>
        <L d={0}><Sky c={NIGHT} /><Stars n={130} h={760} /></L><L d={0.1}><Moon x={420} y={300} r={110} /></L>
        <L d={0.4}><Town y={850} c="#2C2F5E" lit={0.5} s={0.55} x={-60} n={11} /><Haze y={850} c="#8FB0DC" o={0.5} /></L>
        <L d={0.7}><Water y={850} a={9} n={3} c={["#31608E", "#1C3C6A"]} /></L><L><Lighthouse x={1270} y={960} s={1.28} /><Paper d="M-500 1010Q700 930 1270 950T2600 990V1700H-500Z" fill="#23264A" lift={12} /></L>
      </Stage>],
      [inB, <Stage key="b" z={kf(f, [inB, c[2], c[4], c[4] + 60], [1.04, 1.1, 1.22, 1.3])} x={kf(f, [inB, c[2], c[4]], [-80, 0, 110])} y={kf(f, [inB, c[4]], [20, 60])}>
        <Lamproom><L>
          <Star who="ezra" x={600} y={990} s={1.42} feel={f > c[3] ? "smug" : "happy"} talk={f < c[3]} look={f > c[2] ? 0.9 : 0.4} pose={{ l: [18, 6], r: f > c[4] - 6 ? [84, 20] : [54, 30] }} holdR={f > c[4] - 6 ? null : <Lantern s={1.05} />} />
          <g transform="translate(1330 990)">{[["#C8553D", 330], ["#3F7D8C", 290], ["#E0A83E", 340], ["#6B4E8E", 300]].map(([col, w], i) => <g key={i} transform={`translate(${(i % 2) * 16 - 8} ${-i * 46})`}><Paper d={rr(-(w as number) / 2, -46, w as number, 44, 8)} fill={col as string} lift={6} dir={1} /><rect x={-(w as number) / 2 + 12} y={-36} width={w as number - 40} height={24} fill="#FFF3DC" opacity={0.85} /></g>)}</g>
          {land > 0 ? <g transform={`translate(1330 ${806 - (1 - land) * 700})`}><Star who="otto" s={0.98} shadow={false} feel={f < c[3] ? "wow" : f < c[4] ? "smug" : "happy"} look={f < c[4] ? -0.5 : 0} talk={f > c[4] + 2 && f < c[4] + 40} pose={f < c[2] + 14 ? { l: [120, 20], r: [120, 20] } : f > c[3] ? { l: [40, 40], r: [40, 40] } : { l: [16, 8], r: [16, 8] }} />
            {f > c[3] - 4 ? <g transform={`translate(0 ${-382 * 0.98 - (1 - S(f, c[3] - 4, 9)) * 420}) rotate(-6)`}><Paper d="M-92 0Q-104 -66 0 -78Q104 -66 92 0Z" fill="#FFFDF6" lift={6} dir={1} /><path d="M-94 -2Q0 -26 94 -2L90 26Q0 4 -90 26Z" fill={EZ.coat} /><circle cy={-6} r={13} fill={EZ.brass} /></g> : null}</g> : null}
          {f > c[4] ? <Pop t={c[4]} x={1690} y={420} r={5}><Paper d={rr(-130, -62, 260, 124, 18)} fill="#FFF3DC" lift={12} dir={1} /><T size={74} font="head" fill="#5A36AE">Otto</T></Pop> : null}</L></Lamproom>
      </Stage>],
    ]} />
  );
};

/* ================= 10. how it works ================= */
const Promise_: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const on = [R(f, c[0] - 8, 14), R(f, c[1] - 8, 14), R(f, c[2] - 8, 14)];
  const frame = (i: number, col: string, label: string, art: React.ReactNode) => {
    const e = S(f, 8 + i * 9, 13), up = on[i] * (i < 2 ? 1 - on[i + 1] * 0.7 : 1);
    return (
      <g transform={`translate(${420 + i * 540} ${430 - up * 22 + (1 - e) * -900}) scale(${1 + up * 0.07}) rotate(${(i - 1) * 1.6})`}>
        <path d="M-120 -260L0 -420L120 -260" stroke="#2b1b2e" strokeWidth={6} fill="none" /><Glow x={0} y={0} r={520} c={col} o={0.65 * up} />
        <Paper d={rr(-240, -260, 480, 520, 18)} fill="#B8843E" lift={18} dir={1} /><rect x={-214} y={-234} width={428} height={468} fill="#1C2A55" />
        <svg x={-214} y={-234} width={428} height={468} viewBox="-214 -234 428 468">{art}</svg>
        <rect x={-214} y={-234} width={428} height={468} fill="#150F2C" opacity={0.72 * (1 - on[i])} /><path d="M-214 234L-60 -234H40L-114 234Z" fill="#fff" opacity={0.05} />
        <g opacity={on[i]}><Paper d={rr(-170, -292, 340, 78, 14)} fill="#FFF3DC" lift={8} dir={1} /><T y={-252} size={44} font="head">{label}</T></g>
      </g>
    );
  };
  return (
    <Stage z={kf(f, [0, c[0], c[1], c[2], dur], [1.04, 1.12, 1.12, 1.12, 1.04])} x={kf(f, [0, c[0], c[0] + 26, c[1] - 10, c[1] + 22, c[2] - 10, c[2] + 22, dur], [0, -90, -130, -130, 0, 0, 130, 60])}>
      <L d={0.3}><rect x={-500} y={-400} width={3000} height={2000} fill="#4A3B5E" /><path d="M-500 800H2500" stroke="#6b567e" strokeWidth={16} /></L><L d={0.6}><Paper d="M-500 880H2500V1700H-500Z" fill="#4F3538" lift={12} /></L>
      <L>
        {frame(0, "#8FB8FF", "My trouble", <><rect x={-214} y={-234} width={428} height={468} fill="#22335C" /><g transform="translate(0 -196) scale(.5)"><CloudBank y={0} c="#141A34" lit="#55669A" seed="p" flip r={120} n={14} /></g><Bolt x={90} y={-150} s={0.42} o={0.35 + flash(f, c[0] + 4) * 0.65} /><Boat x={-10} y={98 + osc(f, 40, 8)} s={0.55} r={osc(f, 50, 10)} sail="#EADCC0"><Star who="young" x={-80} y={-20} s={0.62} shadow={false} feel="wow" wind={1} pose={{ l: [120, 20], r: [120, 20] }} /></Boat><g transform="translate(-480 0) scale(.5)"><Water y={250} a={26} sharp={0.5} n={3} /></g></>)}
        {frame(1, "#FFC46B", "The book", <><rect x={-214} y={-234} width={428} height={468} fill="#5A2F4A" />{range(9).map((i) => <path key={i} d="M-8 0L-46 -420H46L8 0Z" fill="#FFD98A" opacity={0.28} transform={`translate(0 60) rotate(${-64 + i * 16})`} />)}<g transform="translate(0 70)"><OpenBook x={0} y={0} s={0.5}><g transform="translate(-176 0)"><MiniStorm /></g><g transform="translate(176 -30)"><Lantern s={1.5} /></g></OpenBook></g></>)}
        {frame(2, "#8FE0A8", "Your turn", <><rect x={-214} y={-234} width={428} height={468} fill="#2F7F86" /><g transform="translate(0 10)"><Sun x={96} y={-130} r={36} rays /></g><path d="M-214 150Q0 96 214 150V234H-214Z" fill="#5FA377" /><g transform="translate(-60 176) scale(.62)"><Chest x={0} y={0} open={1} gold={R(f, c[2], 40)} /></g><g transform={`translate(110 172) scale(${0.3 + 0.7 * S(f, c[2] + 4, 9)})`}><path d="M0 0Q-6 -80 0 -150" stroke="#2F6B45" strokeWidth={11} fill="none" /><path d="M0 -70Q-66 -80 -74 -130Q-14 -130 0 -70ZM0 -104Q56 -112 68 -166Q10 -166 0 -104Z" fill="#8CD08A" /><Coin y={-172} s={0.72} spin={f / 12} /></g></>)}
        <Star who="ezra" x={960} y={1235} s={1.36} shadow={false} feel="happy" talk look={kf(f, [0, c[0], c[1], c[2]], [0, -0.9, 0, 0.9])} pose={{ l: on[0] > 0.5 && on[1] < 0.5 ? [112, 14] : [30, 20], r: on[2] > 0.5 ? [112, 14] : [30, 20] }} />
        <g transform="translate(330 1150)"><Star who="otto" s={0.74} shadow={false} feel="calm" look={kf(f, [0, c[0], c[1], c[2]], [0.6, 0, 0.6, 1])} /></g>
      </L>
      <L d={0}><Embers n={18} v={0.6} /></L>
    </Stage>
  );
};

/* ================= 11. the lamp is lit ================= */
const End: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const lit = S(f, c[3] - 2, 10);
  const out = c[3] + 46;
  return (
    <Shots list={[
      [0, <Stage key="a" z={kf(f, [0, c[2], out], [1.05, 1.12, 1.3])} y={kf(f, [0, out], [30, 70])}>
        <Lamproom warm={0.45 + lit * 0.7}><L>
          <Star who="ezra" x={900} y={990} s={1.5} feel="happy" talk={f < c[3] + 30} look={f > c[2] ? 0.8 : 0} pose={{ l: f > c[0] - 8 && f < c[1] ? [70, 50] : f > c[1] - 6 && f < c[2] ? [92, 20] : [20, 8], r: [58, 30] }} holdL={f > c[0] - 8 && f < c[1] ? <g transform="translate(-6 -50)"><Coin s={0.9} spin={f / 8} /></g> : null} holdR={<Lantern s={1.12} lit={lit} />} />
          {f > c[1] - 6 && f < c[2] + 10 ? range(5).map((i) => { const e = R(f, c[1] - 4 + i * 3, 40); return <g key={i} transform={`translate(${740 - e * (120 + i * 95)} ${640 - Math.sin(e * 2.4) * (190 + i * 24)}) rotate(${osc(f, 40, 12, i / 5)}) scale(${0.62 * e})`} opacity={1 - R(f, c[2] - 6, 14)}><Glow x={0} y={0} r={200} o={0.6} /><OpenBook x={0} y={0} s={0.42} /></g>; }) : null}
          <g transform="translate(400 990)"><Star who="otto" s={0.86} feel={lit > 0.5 ? "joy" : "calm"} look={0.8} pose={lit > 0.5 ? { l: [130, 12], r: [130, 12] } : { l: [16, 8], r: [16, 8] }} /></g>
          <g transform={`translate(${1440 + (1 - S(f, c[2] - 8, 13)) * 900} 1000)`}><Shadow rx={230} /><Paper d="M-170 -40V-330Q-170 -400 -100 -400H100Q170 -400 170 -330V-40Z" fill="#8C3140" lift={10} dir={1} /><g fill="#6E2230">{[-80, 0, 80].map((x) => [-330, -250].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={9} />))}</g><Paper d={rr(-170, -170, 340, 74, 26)} fill="#B04A54" lift={8} dir={1} /><Paper d={rr(-216, -230, 70, 220, 32)} fill="#A03E4A" lift={8} dir={1} /><Paper d={rr(146, -230, 70, 220, 32)} fill="#A03E4A" lift={8} dir={1} /><path d="M-130 -10V10M130 -10V10" stroke="#3b2430" strokeWidth={20} strokeLinecap="round" /></g>
        </L><L><Glow x={1050} y={800} r={620} o={0.3 * lit} flicker /></L></Lamproom>
      </Stage>],
      [out, <Stage key="b" z={1.14 - (f - out) * 0.0008}>
        <L d={0}><Sky c={NIGHT} /><Stars n={140} h={760} /></L><L d={0.1}><Moon x={1130} y={150} r={70} /></L><L d={0.4}><Haze y={840} c="#8FB0DC" /></L>
        <L d={0.5}><Lighthouse x={1560} y={960} s={1.16} a={202 - R(f, out, dur - out) * 40} /></L><L d={0.8}><Water y={930} a={8} n={3} c={["#31608E", "#12214A"]} /></L>
        <L><Glow x={730} y={460} r={820} o={0.4} /><Big x={730} y={400} t={out + 8} size={176} fill="#FFE7B0">The lamp is lit</Big><g opacity={R(f, out + 26, 14)}><T x={730} y={560} size={56} font="hand" fill="#FFF3DC">Ezra Wick, on Exquisitenlightenment</T></g></L>
        <L d={0}><Embers n={30} /></L>
      </Stage>],
    ]} />
  );
};

const Thumb: React.FC<SceneP> = () => (
  <Stage z={1.02}>
    <L d={0}><Sky c={STORM} /><CloudBank y={70} c="#1C2443" lit="#6C80B8" seed="t" flip r={150} /></L>
    <L><Bolt x={960} y={90} s={1.15} o={1} /><Glow x={960} y={300} r={700} c="#BFD0FF" o={0.6} /><Boat x={470} y={850} s={0.9} r={-26} sail="#EADCC0"><Crate x={-150} y={-50} /><Crate x={130} y={-60} /></Boat><Water y={820} a={34} sharp={0.6} n={3} c={["#2E5878", "#101B3A"]} />
      <Glow x={1735} y={860} r={760} o={0.9} /><Star who="young" x={1390} y={1500} s={2.75} shadow={false} feel="wow" look={-0.8} wind={1} pose={{ l: [104, 34], r: [112, 44] }} holdR={<Lantern s={0.95} lit={1} broken />} />
      <Big x={410} y={215} t={-99} size={235} fill="#FFE27A" world>I lost</Big><Big x={410} y={440} t={-99} size={235} fill="#FFE27A" world>it all</Big></L>
    <L d={0}><Rain o={0.4} /></L>
  </Stage>
);

const film: Film = { hook: Hook, cta: Cta, title: Title, boy: Boy, lucky: Lucky, storm: Storm, beach: Beach, book: TheBook, mistakes: Mistakes, otto: OttoScene, promise: Promise_, end: End, thumb: Thumb };
export default film;
