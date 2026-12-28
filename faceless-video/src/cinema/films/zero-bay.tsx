import { useCurrentFrame } from "remotion";
import type { SceneP } from "../Film";
import { Lantern, Star } from "../cast";
import { Burst, Glints } from "../cuts";
import { Goat } from "../goat";
import { Chest } from "../harbor";
import { L, Paper, Pop, R, S, Shadow, Stage, T, Tag, at, dark, kf, mix, osc, range, rnd, rr } from "../lib";
import { CloudBank, Embers, Glow } from "../light";
import { Outfit, Person } from "../people";
import { Bush, Coin, Drift, Heart, House, Mountain, Pine, Room, Sky, Stars } from "../props";
import { Folk } from "../villagers";
import { DAY, TEAL } from "./commonsense-bay";
import { SUN } from "./intelligent-bay";
import { Bay, DUSK, MORNING, NIGHT, RED } from "./psychology-bay";
import { Train } from "./zero-train";

/** The story half of Die With Zero: Benno the fiddler, two tickets, and three hundred stairs. */
/** `q` is how many summers have gone by, from 0 to 1: his copper hair turns silver. */
const benno = (q: number): Outfit => ({ skin: "#E8B48C", hair: mix("#B5562E", "#E6DFD6", q), style: "curly", top: "#E0A03A", wear: "vest", legs: "#4E6A8A", stache: true });
type FeelB = "happy" | "calm" | "sad" | "wow" | "smug" | "worry";
const Benno: React.FC<{ x: number; y: number; s?: number; q?: number; mood?: FeelB; look?: number; talk?: boolean; sit?: boolean; l?: [number, number]; r?: [number, number]; holdL?: React.ReactNode; holdR?: React.ReactNode }> = ({ x, y, s = 1.3, q = 0, mood = "happy", look = 0, talk, sit, l = [18, 20], r = [18, 20], holdL, holdR }) => <Person x={x} y={y} s={s} o={benno(q)} mood={mood} look={look} talk={talk} pose={{ l, r, sit }} holdL={holdL} holdR={holdR} />;
export const Ticket: React.FC<{ x?: number; y?: number; s?: number; r?: number; gold?: boolean; worn?: number }> = ({ x = 0, y = 0, s = 1, r = 0, gold, worn = 0 }) => (
  <g transform={at(x, y, s, r)}><Paper d="M-190 -96H190V-26A26 26 0 0 0 190 26V96H-190V26A26 26 0 0 0 -190 -26Z" fill={gold ? "#FFF3CF" : mix("#FBE3B4", "#D9C3A0", worn)} lift={10} dir={1} /><path d="M-172 -80H172V80H-172Z" fill="none" stroke={gold ? SUN : "#C96A5A"} strokeWidth={gold ? 11 : 5} opacity={1 - worn * 0.5} />
    <g opacity={1 - worn * 0.45}><path d="M-150 60L-78 -44L-44 2L-20 -28L36 60Z" fill="#7F8FC0" /><path d="M-98 -16L-78 -44L-60 -20L-76 -8Z" fill="#fff" /><circle cx={6} cy={-46} r={15} fill={SUN} /><T x={100} y={-26} size={34} font="head" fill="#7A3A3A">One</T><T x={98} y={14} size={32} font="head" fill="#7A3A3A">Way Up</T></g>{worn > 0 ? <path d="M-190 6L-120 -4L-20 8L60 -6L190 4M-40 -96L-34 -20L-46 60L-40 96" stroke="#A98F6A" strokeWidth={5} fill="none" opacity={worn * 0.8} /> : null}</g>
);
const Fiddle: React.FC<{ s?: number; bow?: number }> = ({ s = 1, bow = 0 }) => <g transform={`scale(${s})`}><Paper d="M-40 -46Q0 -84 40 -46Q50 -18 30 0Q56 24 44 56Q0 96 -44 56Q-56 24 -30 0Q-50 -18 -40 -46Z" fill="#B5562E" lift={6} dir={1} /><rect x={-9} y={-190} width={18} height={150} rx={6} fill="#4A2A28" /><path d="M-5 -186V52M5 -186V52" stroke="#FFF3CF" strokeWidth={3} /><path d="M-20 -8q-8 14 0 28M20 -8q8 14 0 28" stroke="#4A2A28" strokeWidth={5} fill="none" /><g transform={`translate(${bow} -4) rotate(8)`}><path d="M-130 0H130" stroke="#F6E9D0" strokeWidth={7} /><path d="M-134 -8H134" stroke="#6B3F28" strokeWidth={6} /></g></g>;
const Cane = <path d="M0 6V176M0 6Q0 -26 -28 -24Q-46 -20 -44 -4" stroke="#7B4A34" strokeWidth={13} fill="none" strokeLinecap="round" />;

/** Curtains of light over the mountain. `on` fades them in. */
export const Aurora: React.FC<{ on?: number; y?: number }> = ({ on = 1, y = 330 }) => {
  const f = useCurrentFrame();
  return on <= 0 ? null : <g opacity={on} style={{ mixBlendMode: "screen" }}>{[["#4FF0B0", 0], ["#58B8FF", 1], ["#C878FF", 2], ["#6CF5D0", 3]].map(([col, k], j) => {
    const n = 64, X = (i: number) => -300 + i * 41, base = y + j * 62 - 90;
    const Y = (i: number) => base + Math.sin(i * 0.16 + f / 46 + j * 1.9) * 78 + Math.sin(i * 0.38 - f / 31 + j) * 26;
    const H = (i: number) => 300 + Math.sin(i * 0.26 + f / 24 + j * 2.2) * 120;
    return <g key={String(k)}><defs><linearGradient id={`au${j}`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={String(col)} stopOpacity={0.9} /><stop offset="0.35" stopColor={String(col)} stopOpacity={0.42} /><stop offset="1" stopColor={String(col)} stopOpacity={0} /></linearGradient></defs>
      {range(n).map((i) => <path key={i} d={`M${X(i)} ${Y(i)}L${X(i + 1) + 0.6} ${Y(i + 1)}V${Y(i + 1) - H(i + 1)}L${X(i)} ${Y(i) - H(i)}Z`} fill={`url(#au${j})`} opacity={0.72 + 0.28 * Math.sin(i * 0.42 + f / 13 + j)} />)}</g>;
  })}</g>;
};

/* ================= 1. next summer ================= */
export const OldTicket: React.FC<SceneP> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.14])}>
      <L d={0}><rect x={-200} y={-200} width={2400} height={1500} fill="#5A3A3E" />{range(9).map((i) => <path key={i} d={`M-200 ${i * 150 + 20}H2200`} stroke="#472C32" strokeWidth={7} />)}<Glow x={960} y={520} r={1100} o={0.85} flicker /></L>
      <L><Ticket x={960} y={500} s={2.5} r={-5 + osc(f, 160, 1.4)} worn={0.8} /><Glints at={[[620, 330], [1330, 380], [1240, 720]]} /></L><Embers n={22} />
    </Stage>
  );
};
/** Ezra counts; the window is Benno's. `q` ages him, `n` is the number of the summer. */
const Desk: React.FC<{ q: number; n?: number; talk?: boolean; asks?: boolean; coins?: number; sky?: string }> = ({ q, n = 0, talk, asks = true, coins = 8, sky = "#8FD0E4" }) => {
  const f = useCurrentFrame();
  return <><Room wall="#7A5A78" floor="#54384A" y={870} /><L d={0.6}><Paper d={rr(1000, 110, 660, 600, 16)} fill="#FFF3DC" lift={12} dir={1} /><clipPath id="bw"><rect x={1030} y={140} width={600} height={540} /></clipPath><g clipPath="url(#bw)"><rect x={1030} y={140} width={600} height={540} fill={sky} /><circle cx={1540} cy={230} r={48} fill="#FFE08A" /><Mountain x={1200} y={690} w={620} h={360} c="#8FA4C4" seed="bm" />
      <Benno x={1340} y={985} s={1.42} q={q} look={-0.8} talk={talk} mood={asks ? "happy" : "calm"} l={[128 + osc(f, 22, 9), 10]} holdL={<g transform="translate(0 -40)"><Ticket x={26} y={-6} s={0.42} r={14} /><Ticket s={0.42} r={-8} /></g>} /></g><rect x={1030} y={140} width={600} height={540} fill="none" stroke="#FFF3DC" strokeWidth={14} /><path d="M970 704H1690" stroke="#E6D0A8" strokeWidth={26} strokeLinecap="round" /><path d="M980 96q40 320 -34 590h90q40 -300 60 -590zM1680 96q-40 320 34 590h-90q-40 -300 -60 -590z" fill="#C94A5A" /></L>
    <L><Star who="young" x={520} y={1000} s={1.5} feel="calm" look={talk ? 0.8 : -0.2} pose={{ l: [50, 60], r: [44 + osc(f, 26, 7), 60] }} /><Paper d={rr(230, 800, 700, 44, 12)} fill="#A5653F" lift={14} dir={1} /><path d="M290 844V1300M870 844V1300" stroke="#7B4A34" strokeWidth={36} />{range(coins).map((i) => <Coin key={i} x={330 + (i % 4) * 46} y={782 - Math.floor(i / 4) * 30} s={0.8} />)}
      {n > 0 ? <g transform="translate(330 250)"><Paper d={rr(-150, -110, 300, 230, 14)} fill="#FFF8E6" lift={8} dir={1} /><rect x={-150} y={-110} width={300} height={62} rx={12} fill={RED} /><T y={-78} size={38} fill="#fff">summer</T><T y={40} size={130} font="head">{n}</T></g> : null}</L></>;
};
export const AtWindow: React.FC<SceneP> = ({ dur }) => { const f = useCurrentFrame(); return <Stage z={kf(f, [0, dur], [1.0, 1.16])} x={kf(f, [0, dur], [-40, 130])}><Desk q={0} talk={f > dur * 0.5} /></Stage>; };
const Peak: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 1080, y = 900, s = 1 }) => <g transform={at(x, y, s)}><Paper d="M-900 60L-520 -260L-400 -200L-60 -640L40 -540L110 -590L420 -190L520 -250L900 60Z" fill="#5E6FA8" lift={16} /><path d="M-60 -640L40 -540L110 -590L230 -434L150 -470L90 -400L20 -470L-60 -380L-120 -450L-190 -470Z" fill="#F4F8FF" /><path d="M-520 -260L-400 -200L-340 -278L-420 -120L-480 -160L-590 -200ZM420 -190L520 -250L610 -180L540 -150L500 -110Z" fill="#DCE6FA" opacity={0.9} /></g>;
export const SkyTrain: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const night = R(f, c[4] - 26, 26), x = kf(f, [0, dur], [300, 1500]);
  return (
    <Stage z={kf(f, [0, c[4], dur], [1.12, 1.0, 1.06])} y={kf(f, [0, c[4], dur], [60, 0, -20])}>
      <L d={0}><Sky c={[mix("#3F8FC8", NIGHT[0], night), mix("#9AD3E2", NIGHT[1], night), mix("#FFEBC0", "#5A6EA8", night)]} /><g opacity={night}><Stars n={90} /></g></L><L d={0.1}><Aurora on={night} /></L>
      <L d={0.35}><Peak x={1240} y={880} s={1.2} /></L><L d={0.6}><CloudBank y={860} c={mix("#FFF7EA", "#6E7FB8", night)} seed="za" n={14} r={130} /></L>
      <L><path d="M-300 1012L2300 332" stroke="#5A4048" strokeWidth={30} /><path d="M-300 996L2300 316" stroke="#D8D2E2" strokeWidth={8} />{range(16).map((i) => <path key={i} d={`M${-200 + i * 160} ${986 - i * 42}V1500`} stroke="#5A4048" strokeWidth={17} />)}<g transform={`translate(${x} ${996 - (x + 300) * 0.2615}) rotate(-14.6) scale(.66)`}><Train x={0} y={0} s={1} v={6} load={0.2} night={night > 0.5} wave /></g></L>
      <L d={1.3}><CloudBank y={1080} c={mix("#FFFFFF", "#8894C8", night)} seed="zb" n={12} r={170} /></L>
    </Stage>
  );
};
export const Someday: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, c[7], dur], [1.0, 1.1, 1.18])}>
      <Room wall="#7A5A78" floor="#54384A" y={860} /><L><Glow x={1180} y={700} r={620} o={0.5} flicker /><Star who="young" x={520} y={1000} s={1.55} feel={f > c[7] - 8 ? "smug" : "calm"} look={0.8} pose={{ l: [30, 40], r: [86, 16] }} />
        <Chest x={1200} y={920} s={2.1} open={f < c[7] - 14 ? 1 : 1 - R(f, c[7] - 14, 8)} gold={0.4} />{f < c[7] - 14 ? <Flow4 to={[1200, 700]} /> : null}
        {f > c[7] - 6 ? <g transform={at(1200, 480, S(f, c[7] - 6), -4)}><Paper d={rr(-250, -80, 500, 160, 14)} fill="#FFF3DC" lift={10} dir={1} /><T size={110} font="hand" fill={RED}>Someday</T></g> : null}</L>
    </Stage>
  );
};
const Flow4: React.FC<{ to: [number, number] }> = ({ to }) => { const f = useCurrentFrame(); return <>{range(4).map((i) => { const q = ((f + i * 9) % 36) / 36; return <Coin key={i} x={760 + (to[0] - 760) * q} y={660 + (to[1] - 660) * q - Math.sin(q * Math.PI) * 220} s={1} spin={q * 2} />; })}</>; };

/* ================= 2. seven summers ================= */
export const Seven: React.FC<SceneP> = ({ dur }) => {
  const f = useCurrentFrame();
  const n = Math.min(7, 1 + Math.floor((f / (dur - 16)) * 7)), skies = ["#8FD0E4", "#F2C28A", "#9FC8E8", "#E8B0C0", "#8FD0E4", "#F2B27A", "#B8C0D8"];
  return <Stage z={kf(f, [0, dur], [1.02, 1.12])} x={kf(f, [0, dur], [0, 80])}><Desk q={(n - 1) / 6} n={n} coins={4 + n * 4} sky={skies[n - 1]} asks={n < 6} /></Stage>;
};
export const FullChest: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = S(f, c[2] - 10, 12);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.12])}>
      <Room wall="#7A5A78" floor="#54384A" y={860} /><L><Glow x={1180} y={640} r={900} o={0.85} flicker /><Chest x={1200} y={930} s={2.3} open={R(f, 4, 12)} gold={1} />{range(26).map((i) => { const q = Math.min(1, Math.max(0, (f - c[1] + 6 - i * 1.2) / 24)); return q <= 0 ? null : <Coin key={i} x={1200 + rnd("fx" + i, -430, 430) * q} y={700 + 230 * q * q - Math.sin(q * Math.PI) * rnd("fy" + i, 160, 420)} s={0.95} spin={q * 2} />; })}
        <Star who="young" x={500} y={1000} s={1.6} feel="joy" look={0.8} pose={{ l: [134, 10], r: [118, 10] }} holdR={g > 0 ? <g transform={`translate(96 -70) scale(${g})`}><Ticket x={34} y={-12} s={0.62} r={14} gold /><Ticket s={0.62} r={-8} gold /></g> : undefined} /><Glints t={c[1]} at={[[980, 620], [1400, 640], [1200, 500], [760, 330]]} s={1.3} /></L>
    </Stage>
  );
};
const Station: React.FC<{ children?: React.ReactNode }> = ({ children }) => <><Bay sky={DAY} quay={860} sun={[380, 190]} town={0} /><L d={0.35}><Peak x={1240} y={850} s={0.86} /></L><L><g transform="translate(1520 862) scale(.9)"><Train x={0} y={0} s={1} v={0} load={0} riders={[null, null, null]} /></g><Paper d="M-400 862H2300V1300H-400Z" fill="#A9836E" lift={10} /><path d="M-400 892H2300" stroke="#F2E0C0" strokeWidth={13} strokeDasharray="70 26" />{children}</L></>;
export const Platform: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const stop = c[3] + 24, x = kf(f, [0, stop], [-240, 480]), sad = f > c[4] - 4;
  return (
    <Stage z={kf(f, [0, stop, c[4], dur], [1.0, 1.02, 1.16, 1.24])} x={kf(f, [0, stop, c[4], dur], [0, 0, 90, 120])} y={kf(f, [0, c[4], dur], [0, 20, 40])}>
      <Station><Star who="young" x={x} y={1010} s={1.45} feel={sad ? "worry" : "joy"} look={0.9} pose={{ walk: f < stop ? 2.4 : 0, l: [40, 60], r: sad ? [40, 30] : [120, 10] }} holdR={<g transform="translate(16 -36)"><Ticket x={24} y={-8} s={0.42} r={12} gold /><Ticket s={0.42} r={-8} gold /></g>} />
        <Benno x={1210} y={1010} s={1.42} q={1} look={-0.8} mood={sad ? "calm" : "happy"} l={[42, 20]} holdL={Cane} r={[20, 20]} /></Station>
    </Stage>
  );
};
/** The way up: a zigzag of steps to a tiny hut on the summit. */
const ZIG: [number, number][] = [[620, 900], [1220, 760], [820, 640], [1290, 520], [960, 410], [1180, 310], [1070, 240]];
export const ThreeHundred: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const k = c[5] + 64, close = f > k;
  return close ? (
    <Stage z={kf(f, [k, dur], [1.0, 1.12])}><Bay sky={DUSK} quay={870} sun={[960, 230]} /><L><Star who="young" x={520} y={1040} s={1.75} feel="sad" look={0.7} pose={{ l: [20, 10], r: [20, 16] }} holdR={<g transform="translate(6 40)"><Ticket s={0.4} r={70} gold /></g>} /><Benno x={1330} y={1040} s={1.72} q={1} mood="calm" look={-0.8} talk={f > k + 20 && f < dur - 30} l={[46, 16]} holdL={Cane} r={[40, 80]} />{f > c[6] - 6 ? <Tag t={c[6] - 6} x={930} y={250} size={56} font="hand" r={-3}>six summers ago...</Tag> : null}</L><L d={1.4}><Drift kind="leaf" c={["#E8A35A", "#D2703A"]} n={12} /></L></Stage>
  ) : (
    <Stage z={kf(f, [0, k], [1.3, 1.0])} y={kf(f, [0, k], [-180, 0])}>
      <L d={0}><Sky c={DAY} /></L><L d={0.4}><CloudBank y={640} c="#FFF7EA" seed="zc" n={12} r={120} /></L><L><Paper d="M200 1300L560 880L700 760L820 560L960 330L1070 210L1190 330L1330 540L1460 740L1640 900L1900 1300Z" fill="#7F8FC0" lift={18} /><path d="M960 330L1070 210L1190 330L1240 410L1150 380L1080 440L1010 370L920 400Z" fill="#fff" />
        {ZIG.slice(1).map((b, i) => { const a = ZIG[i], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 24); return range(n).map((j) => { const q = j / n, on = R(f, 6 + (i * 14 + q * 14), 5); return on > 0 ? <rect key={`${i}-${j}`} x={a[0] + (b[0] - a[0]) * q - 17} y={a[1] + (b[1] - a[1]) * q - 5} width={34} height={12} rx={3} fill="#FFF3DC" stroke="#5A5A88" strokeWidth={3} opacity={on} /> : null; }); })}
        <g transform="translate(1070 216) scale(.2)"><House x={0} y={0} roof="#A5432F" lit={1} /></g><Pine x={420} y={1010} s={0.9} /><Pine x={1560} y={1010} s={1} /><Pine x={300} y={1040} s={1.1} /><Tag t={c[5] - 6} x={440} y={330} size={66} font="head" r={-4} fill={SUN}>300 stairs</Tag></L>
    </Stage>
  );
};

/* ================= 3. four stamps ================= */
export const Stamps: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const col = [RED, TEAL, "#7C52D9", "#E0932A"], names = ["Like", "Comment", "Share", "Subscribe"], last = c[4];
  const ic = [<path key="l" d="M-40 -6H-16L4 -48Q26 -46 20 -10H44Q58 -4 50 38Q46 46 36 46H-16V-2H-20V46H-40Z" />, <path key="c" d="M-46 -38H46V24H-6L-30 46V24H-46Z" />, <path key="s" d="M4 -44L54 -4L4 36V12Q-34 10 -50 42Q-50 -16 4 -20Z" />, <g key="b"><path d="M-40 28Q-28 14 -28 -10Q-28 -44 0 -44Q28 -44 28 -10Q28 14 40 28Z" /><path d="M-12 34Q0 50 12 34Z" /></g>];
  const hit = c.slice(1, 5).reduce((a, t) => a + (f >= t && f < t + 8 ? (1 - (f - t) / 8) * 9 : 0), 0);
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.0])} y={hit}>
      <Bay sky={DAY} quay={860} sun={[1640, 180]} town={0} /><L d={0.5}><g transform={`translate(${kf(f, [0, dur], [1500, 1700])} 862) scale(.8)`}><Train x={0} y={0} s={1} v={f > last ? 5 : 0} load={0.2} wave /></g></L>
      <L><g transform="translate(1130 480) rotate(-2)"><Paper d="M-690 -270H690V-60A60 60 0 0 0 690 60V270H-690V60A60 60 0 0 0 -690 -60Z" fill="#FFF3CF" lift={20} dir={1} /><path d="M-650 -232H650V232H-650Z" fill="none" stroke={SUN} strokeWidth={13} strokeDasharray="30 16" /><T y={-170} size={62} font="head" fill="#7A3A3A">Ticket to the lighthouse</T>
        {ic.map((k, i) => { const t = c[i + 1], q = R(f, t - 8, 8, (v) => v * v), big = i === 3, x = [-460, -170, 120, 450][i]; return <g key={i} transform={`translate(${x} 60)`}><circle r={big ? 150 : 118} fill="none" stroke="#D9C49A" strokeWidth={6} strokeDasharray="14 12" />{q > 0 ? <g opacity={Math.min(1, q * 2)} transform={`rotate(${[-9, 6, -5, 7][i]}) scale(${(big ? 1.34 : 1.05) * (2.2 - 1.2 * q)})`}><circle r={104} fill="none" stroke={col[i]} strokeWidth={11} /><circle r={90} fill={col[i]} /><g transform="translate(0 -20) scale(.95)" fill="#fff">{k}</g><T y={52} size={[36, 27, 34, 27][i]} font="head" fill="#fff">{names[i]}</T></g> : null}<Burst x={0} y={0} q={R(f, t, 22)} c={col[i]} n={14} s={1.1} /></g>; })}</g>
        <Star who="otto" x={250} y={1000} s={1.15} feel={f > last ? "happy" : "calm"} look={0.9} /><g transform="translate(250 598)"><Paper d="M-92 0Q-90 -62 0 -66Q90 -62 92 0Z" fill="#27385F" lift={6} dir={1} /><Paper d="M-108 -8H108Q120 22 60 20H-60Q-120 22 -108 -8Z" fill="#1C2A4A" lift={3} dir={1} /><circle cy={-32} r={17} fill={SUN} /></g></L>
      {f > last ? <Drift kind="petal" c={[SUN, RED, "#8FD0E4", "#fff"]} n={32} /> : null}
    </Stage>
  );
};

/* ================= 4. up the mountain ================= */
export const MyTurn: React.FC<SceneP> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.16])} x={kf(f, [0, dur], [-30, 70])}>
      <Bay sky={MORNING} quay={880} sun={[420, 200]} town={0} />
      <L><Paper d={rr(1000, -100, 1200, 1000, 0)} fill="#E9D2A8" lift={14} dir={-1} /><Paper d="M940 60H2200V-120H1000Z" fill="#A5432F" /><Paper d={rr(1150, 250, 470, 450, 14)} fill="#FFF8EA" lift={8} dir={1} /><clipPath id="mt"><rect x={1176} y={276} width={418} height={398} /></clipPath><g clipPath="url(#mt)"><rect x={1176} y={276} width={418} height={398} fill="#5A4560" /><Glow x={1500} y={320} r={300} o={0.7} /><Benno x={1400} y={960} s={1.3} q={1} look={-0.9} mood={f > dur * 0.55 ? "wow" : "calm"} /></g><path d="M1110 712H1660" stroke="#C9A878" strokeWidth={26} strokeLinecap="round" /><Bush x={1240} y={960} s={0.9} fl="#F2B0A0" /><Bush x={1540} y={960} s={0.9} fl="#fff" />
        <Star who="young" x={660} y={1000} s={1.55} feel="joy" look={0.9} pose={{ l: [30, 60], r: [128 + osc(f, 18, 8), 8] }} holdR={<g transform="translate(20 -40)"><Ticket x={26} y={-8} s={0.5} r={12} /><Ticket s={0.5} r={-8} /></g>} /></L><Drift kind="petal" c={["#FFB7C5", "#fff"]} n={18} />
    </Stage>
  );
};
/** A chair with two poles. `rider` sits at the seat. */
const Litter: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => <g transform={at(x, y, s, r)}><Paper d="M-110 -330Q0 -370 110 -330L92 -60H-92Z" fill="#8C3A4A" lift={8} dir={1} /><path d="M-110 -330Q0 -370 110 -330" stroke={SUN} strokeWidth={14} fill="none" /><g>{children}</g><Paper d={rr(-120, -80, 240, 56, 20)} fill="#B5525A" lift={8} dir={1} /><path d="M-100 -28V60M100 -28V60" stroke="#6B3F28" strokeWidth={18} strokeLinecap="round" /><path d="M-430 -30H430" stroke="#A5713F" strokeWidth={22} strokeLinecap="round" /></g>;
export const Spend: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const n = Math.round(11 * R(f, dur - 74, 40));
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])}>
      <Room wall="#7A5A78" floor="#54384A" y={860} /><L><Glow x={440} y={700} r={600} o={0.7 * (1 - R(f, c[2], 60) * 0.6)} flicker /><Chest x={400} y={930} s={1.8} open={R(f, c[1] - 8, 12)} gold={kf(f, [c[2], dur], [1, 0.1])} />
        {f > c[1] && f < dur - 20 ? range(5).map((i) => { const q = ((f + i * 9) % 45) / 45; return <Coin key={i} x={400 + 860 * q} y={720 - Math.sin(q * Math.PI) * 330 + 40 * q} s={1} spin={q * 2} />; }) : null}
        <Star who="young" x={820} y={1010} s={1.4} feel="joy" look={0.6} pose={{ l: [100, 30], r: [100, 30] }} />{f > c[2] - 8 ? <g transform={at(1420, 900, S(f, c[2] - 8, 12))}><Shadow y={66} rx={190} /><Litter x={0} y={0} s={1.05} /></g> : null}
        {range(n).map((i) => <Ticket key={i} x={1110 + (i % 4) * 190} y={190 + Math.floor(i / 4) * 116} s={0.44} r={rnd("tk" + i, -9, 9)} />)}<Glints t={c[2]} at={[[1260, 600], [1600, 640]]} /></L>
    </Stage>
  );
};
export const Climb: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const a = -20, go = (f * 2.2) % 96, step = (p: number) => Math.abs(osc(f, 15, 9, p)), up = (x: number) => 865 - (x - 960) * 0.364;
  const grump = f > c[6] - 10;
  return (
    <Stage z={kf(f, [0, c[6], dur], [1.12, 1.0, 1.14])} x={kf(f, [0, c[6], dur], [-120, 0, 40])}>
      <L d={0}><Sky c={[mix(MORNING[0], DUSK[0], R(f, 60, dur - 60)), mix(MORNING[1], DUSK[1], R(f, 60, dur - 60)), mix(MORNING[2], DUSK[2], R(f, 60, dur - 60))]} /></L><L d={0.3}><Peak x={1560} y={760} s={0.8} /></L><L d={0.5}><g transform={`translate(${-f * 0.6} 0)`}><CloudBank y={830} c="#FFF1E0" seed="zd" n={18} r={130} /></g></L>
      <L><g transform={`translate(${-go} ${go * 0.364})`}>{range(28).map((i) => { const x = -400 + i * 96; return <g key={i}><Paper d={`M${x} ${up(x)}H${x + 97}V1500H${x}Z`} fill={i % 2 ? "#8A94C0" : "#7F8AB8"} lift={3} /><path d={`M${x} ${up(x)}h96`} stroke="#FFF3DC" strokeWidth={13} /></g>; })}</g>
        <Goat x={1690} y={up(1690) - 4 - step(0.2)} s={0.72} walk={1.4} />
        <g transform={`translate(0 ${-step(0.1)})`}><Star who="young" x={560} y={up(560) + 10} s={1.0} feel="grit" look={0.8} pose={{ walk: 1.4, l: [60, 70], r: [78, 30] }} /></g>
        <Litter x={905} y={up(905) - 158 - step(0)} s={0.92} r={a}><g transform="translate(0 10) rotate(20)"><Benno x={0} y={26} s={0.98} q={1} sit mood={grump ? "worry" : "happy"} look={-0.4} talk={grump} l={grump ? [128, 20] : [30, 90]} r={grump ? [120 + osc(f, 12, 16), 20] : [30, 90]} /></g></Litter>
        <g transform={`translate(0 ${-step(0.6)})`}><Folk who="baker" x={1260} y={up(1260) + 10} s={0.98} feel="grit" look={-0.4} pose={{ walk: 1.4, l: [84, 20], r: [40, 40] }} /></g><g transform={`translate(0 ${-step(0.35)})`}><Folk who="tam" x={250} y={up(250) + 14} s={0.86} feel="happy" look={0.8} pose={{ walk: 1.2, l: [30, 40], r: [40, 60] }} /></g>
        {grump ? range(3).map((i) => <Pop key={i} t={c[6] - 6 + i * 16} x={[600, 980, 760][i]} y={[190, 170, 310][i]} r={[-6, 4, -2][i]}><Paper d={rr(-150, -46, 300, 92, 40)} fill="#fff" lift={6} dir={1} /><T size={50} font="hand">{["mind the step!", "too fast!", "too slow!"][i]}</T></Pop>) : null}</L>
    </Stage>
  );
};
const Ledge: React.FC<{ children?: React.ReactNode; on: number; dusk?: number }> = ({ children, on, dusk = 1 }) => <><L d={0}><Sky c={[mix(DUSK[0], "#080C28", dusk), mix(DUSK[1], "#152358", dusk), mix(DUSK[2], "#2C4A88", dusk)]} /><g opacity={dusk}><Stars n={130} /></g></L><L d={0.1}><Aurora on={on} y={420} /></L><L d={0.4}><CloudBank y={780} c={mix("#F2B0A0", "#3E5590", dusk)} seed="ze" n={16} r={130} /></L><L><Paper d="M-400 1300V900Q300 850 960 866Q1600 850 2320 900V1300Z" fill={mix("#7A6A98", "#2C3664", dusk)} lift={14} />{children}</L></>;
const Band: React.FC<{ wow: boolean; play: boolean; bow?: number }> = ({ wow, play, bow = 0 }) => <>
  <Folk who="tam" x={330} y={985} s={0.92} feel={wow ? "wow" : "calm"} look={0.5} /><Folk who="baker" x={1620} y={985} s={1.02} feel={wow ? "wow" : "happy"} look={-0.5} /><Goat x={1370} y={1010} s={0.72} flip /><Star who="young" x={640} y={1000} s={1.2} feel={play ? "joy" : wow ? "wow" : "calm"} look={0.6} pose={wow && !play ? { l: [40, 60], r: [112, 10] } : { l: [30, 60], r: [30, 60] }} />
  <Litter x={1010} y={940} s={0.95}><g transform="translate(0 10)"><Benno x={0} y={26} s={1.02} q={1} sit mood={wow ? "happy" : "calm"} look={play ? -0.4 : 0} l={play ? [100, 60] : [30, 90]} r={play ? [70 + bow * 0.12, 90] : [30, 90]} />{play ? <g transform="translate(-66 -190) rotate(-58)"><Fiddle s={0.62} bow={bow} /></g> : null}</g></Litter></>;
export const Summit: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const dusk = R(f, c[8] - 14, 40), on = R(f, c[9] - 6, 30), play = f > c[10] - 14, bow = osc(f, 26, 46);
  return (
    <Stage z={kf(f, [0, c[9], c[10], dur], [1.2, 1.0, 1.1, 1.3])} y={kf(f, [0, c[9], c[10], dur], [60, -20, 10, 60])} x={kf(f, [0, c[10], dur], [0, 0, 40])}>
      <Ledge on={on} dusk={dusk}><Band wow={on > 0.2} play={play} bow={bow} />{play ? range(6).map((i) => { const q = ((f - c[10] + 14 + i * 17) % 102) / 102; return <T key={i} x={960 - 40 + Math.sin(q * 6 + i) * 60 + (i % 2 ? 1 : -1) * q * 260} y={640 - q * 420} size={72} fill={["#FFE27A", "#8FF0D0", "#fff"][i % 3]} o={Math.sin(q * Math.PI)}>{i % 2 ? "♪" : "♫"}</T>; }) : null}</Ledge><Embers n={16} />
    </Stage>
  );
};
/** The painting on the wall that still pays him. */
export const Dividend: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const lit = S(f, c[12] - 4, 12);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])} x={kf(f, [0, dur], [40, -20])}>
      <Room wall="#4E3F5E" floor="#3A2A3E" y={880} /><L><Glow x={1240} y={420} r={800} o={0.35 + 0.35 * lit} c="#7FF0C8" /><g transform="translate(1240 400)"><Paper d={rr(-440, -290, 880, 580, 14)} fill="#C98F3E" lift={18} dir={1} /><clipPath id="pic"><rect x={-400} y={-250} width={800} height={500} /></clipPath><g clipPath="url(#pic)"><g transform="translate(-430 -270) scale(.45)"><rect width={1920} height={1200} fill="#152358" /><Stars n={60} /><Aurora on={1} y={420} /><path d="M-100 1300V900Q960 830 2020 900V1300Z" fill="#2C3664" /><Band wow play bow={osc(f, 26, 46)} /></g></g></g>
        {f > c[12] - 6 ? range(7).map((i) => { const q = ((f - c[12] + 6 + i * 13) % 91) / 91, w = f - c[12] + 6 > (6 - i) * 13 ? 1 : 0; return <g key={i} opacity={w * Math.min(1, (1 - q) * 5)}><Coin x={900 - q * 330} y={660 + q * 180 - Math.sin(q * Math.PI) * 190} s={1} spin={q * 2} /></g>; }) : null}
        <Star who="ezra" x={440} y={1010} s={1.5} feel="happy" look={0.8} pose={{ l: [30, 30], r: [70, 70] }} holdL={<Lantern s={0.95} lit={lit} />} />{f < c[12] - 6 ? <Tag t={c[11] - 6} x={1240} y={780} size={58} font="head" fill={SUN} r={-2}>60 coins</Tag> : <Tag t={c[12] - 6} x={1240} y={780} size={58} font="head" fill={SUN} r={2} sub="and still paying">40 years</Tag>}</L><Embers n={18} />
    </Stage>
  );
};

/* ================= 5. somebody at the window ================= */
export const SoftTicket: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const up = S(f, c[1] - 12, 14);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.0, 1.1, 1.24])} x={kf(f, [0, c[1], dur], [0, 20, 60])} y={kf(f, [0, dur], [0, 20])}>
      <Bay sky={NIGHT} night quay={880} sun={[1560, 190]} /><L><Star who="ezra" x={760} y={1040} s={1.72} feel="calm" look={0.6} talk={f < dur - 16} pose={{ l: [20, 20], r: [24 + up * 62, 20 + up * 46] }} />{up > 0.02 ? <><Glow x={1240} y={560} r={420 * up} o={0.6} /><Ticket x={1240} y={580 + (1 - up) * 160} s={1.25 * up} r={7} worn={1} /></> : null}</L><Embers n={12} />
    </Stage>
  );
};
export const Knock: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const n = f % 40 < 14 ? Math.abs(osc(f, 7, 12)) : 0;
  return (
    <Stage z={kf(f, [0, c[3], dur], [1.0, 1.1, 1.3])} y={kf(f, [0, dur], [0, -30])}>
      <Room wall="#3E3458" floor="#2C2440" y={900} /><L><Glow x={960} y={470} r={900} o={0.8} /><Paper d={rr(560, 110, 800, 720, 18)} fill="#FFF3DC" lift={14} dir={1} /><rect x={596} y={146} width={728} height={648} fill="#FFD890" /><circle cx={1130} cy={300} r={74} fill="#FFF3C0" /><clipPath id="kw"><rect x={596} y={146} width={728} height={648} /></clipPath><g clipPath="url(#kw)"><Mountain x={960} y={810} w={900} h={420} c="#C98A6A" seed="kn" snow="#FFF3DC" /><g transform={`translate(880 ${820 - n})`} opacity={0.95}><path d="M-190 260V20Q-180 -110 -60 -120V-160Q-130 -210 -110 -300Q-80 -390 10 -386Q110 -380 118 -290Q124 -210 56 -160V-120Q180 -110 190 20V260Z" fill="#4A2F4E" /><path d="M150 -60Q250 -130 270 -260" stroke="#4A2F4E" strokeWidth={70} strokeLinecap="round" fill="none" /><g transform="translate(276 -330)"><Ticket x={26} y={-8} s={0.62} r={14} gold /><Ticket s={0.62} r={-8} gold /></g></g></g><path d="M960 146V794M596 470H1324" stroke="#FFF3DC" strokeWidth={18} /><path d="M520 836H1400" stroke="#D9C09A" strokeWidth={30} strokeLinecap="round" />
        {n > 0 ? <g stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8}><path d="M1380 300l60 -30M1390 380h70M1380 460l60 30" /></g> : null}</L><L d={1.4}><Drift kind="dust" c={["#FFE9A8"]} n={26} /></L>
    </Stage>
  );
};
export const TicketThumb: React.FC = () => (
  <Stage z={1.02}><Ledge on={1}><Star who="young" x={440} y={1370} s={2.2} feel="sad" look={0.9} pose={{ l: [30, 20], r: [84, 60] }} shadow={false} /><Benno x={1500} y={1340} s={2.25} q={1} mood="calm" look={-0.8} l={[40, 60]} r={[30, 60]} /><Ticket x={960} y={800} s={1.6} r={-9} worn={0.35} /></Ledge></Stage>
);
export const planArt = { buckets: <g>{[RED, TEAL, "#7C52D9"].map((k, i) => <path key={k} d={`M${-64 + i * 44} -22h38l-6 48h-26z`} fill={k} stroke={dark(k)} strokeWidth={3} />)}</g>, date: <g><Paper d={rr(-46, -44, 92, 92, 10)} fill="#fff" lift={4} dir={1} /><path d="M-46 -44H46V-18H-46Z" fill={RED} /><Heart s={0.5} y={16} /></g>, floor: <g>{range(6).map((i) => <rect key={i} x={-56 + (i % 3) * 38} y={2 - Math.floor(i / 3) * 28} width={35} height={25} rx={3} fill={i < 3 ? "#8A8098" : "#D98A5A"} />)}</g>, give: <Heart s={0.95} /> };
