import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import type { Film } from ".";
import type { SceneP } from "../Film";
import { Lantern, Star } from "../cast";
import { Big, Check, Draw, L, Paper, Pop, R, S, Shadow, Stage, T, Tag, VH, VW, at, kf, light, mix, osc, range, rnd, rr } from "../lib";
import { Beam, CloudBank, Embers, Glow, Grade, Haze, flash, shake } from "../light";
import { Bag, Book, Clouds, Coin, Drift, Flow, Hill, House, Mountain, Pine, Room, Shop, Sky, Snow, Stars, Sun, Window } from "../props";
import { Folk, Villager } from "../villagers";

/** Three-minute sample of The Total Money Makeover, told by Ezra: the winter he owed a whole village. */
type C3 = [string, string, string];
const NIGHT: C3 = ["#0C1233", "#22346F", "#5D6FAE"];
const DAY: C3 = ["#4C86CC", "#A8D2EF", "#FFE6CB"];
const SPRING: C3 = ["#4FA9DB", "#B9E6E6", "#FFF1C2"];
const DUSK: C3 = ["#262A66", "#8A5C9E", "#FFB27A"];
const GOLD = "#FFC46B";
const [NAVY, RED, BRASS] = ["#27385F", "#D2402F", "#E9B44C"];
/** What he owes, smallest first. The amounts stay the same in every scene. */
const DEBTS: { who: Villager; name: string; owed: number; c: string }[] = [
  { who: "baker", name: "Baker", owed: 6, c: "#E8A24A" },
  { who: "smith", name: "Blacksmith", owed: 24, c: "#5C86B8" },
  { who: "inn", name: "Innkeeper", owed: 90, c: "#3F9A76" },
];

/** Hard cuts inside a scene. Each shot gets the cues counted from its own first frame. */
const Cuts: React.FC<SceneP & { shots: [number, React.FC<SceneP>][] }> = ({ c, dur, shots }) => (
  <>
    {shots.map(([from, View], i) => {
      const end = shots[i + 1]?.[0] ?? dur + 20;
      return end > from ? <Sequence key={i} from={from} durationInFrames={end - from}><AbsoluteFill><Punch on={i > 0}><View c={c.map((t) => t - from)} dur={end - from} /></Punch></AbsoluteFill></Sequence> : null;
    })}
  </>
);
const Punch: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ transform: on ? `scale(${1.07 - 0.07 * R(f, 0, 9)})` : undefined }}>{children}</AbsoluteFill>;
};

/* ================= places and things ================= */
const Alps: React.FC<{ sky: C3; night?: boolean; ground?: number; sun?: [number, number]; trees?: boolean; bare?: boolean }> = ({ sky, night, ground = 830, sun = [1480, 210], trees = true, bare }) => {
  const m = mix(night ? "#2B3C78" : "#6C86B8", sky[1], 0.3);
  const snow = mix("#F6FAFF", sky[1], night ? 0.55 : 0.12);
  return (
    <>
      <L d={0}><Sky c={sky} />{night ? <Stars /> : null}</L>
      <L d={0.06}><Glow x={sun[0]} y={sun[1]} r={620} c={night ? "#BFD0FF" : "#FFE3A0"} o={night ? 0.45 : 0.75} /><Sun x={sun[0]} y={sun[1]} r={night ? 74 : 86} c={night ? "#F4F1DC" : "#FFE08A"} moon={night} rays={!night} /></L>
      <L d={0.12}><Clouds c={mix("#FFFFFF", sky[1], night ? 0.72 : 0.1)} y={170} n={5} o={0.9} /></L>
      <L d={0.22}>{([[180, 1050, 470, "a"], [1720, 1100, 540, "b"], [980, 1150, 640, "c"]] as const).map(([x, w, h, sd]) => <Mountain key={sd} x={x} y={ground} w={w} h={h} c={m} snow={snow} seed={"tmm" + sd} />)}</L>
      <Haze y={ground - 90} c={sky[2]} o={0.7} />
      {bare ? null : <><L d={0.45}><Hill y={ground - 80} amp={34} c={mix(snow, sky[1], 0.4)} seed="tm1" trees={trees ? "pine" : "none"} tc={mix("#24505A", sky[1], 0.3)} ts={0.45} n={24} /></L><Haze y={ground - 10} h={260} c={sky[2]} o={0.45} /></>}
      <L><Hill y={ground} amp={9} c={snow} seed="tm3" /></L>
    </>
  );
};
const Fore: React.FC<{ c?: string }> = ({ c = "#0B1530" }) => <L d={1.6}><Pine x={-10} y={1230} s={2.7} c={c} /><Pine x={1940} y={1250} s={2.9} c={c} /></L>;
/** A bill with one big number on it. `paid` tears it in half. */
const Bill: React.FC<{ x?: number; y?: number; s?: number; r?: number; n?: number; c?: string; paid?: number }> = ({ x = 0, y = 0, s = 1, r = 0, n = 1, c = "#C8402F", paid = 0 }) => {
  const face = <><Paper d="M-56 -74H42L56 -58V74H-56Z" fill="#FFF8E6" lift={7} dir={1} /><rect x={-56} y={-74} width={112} height={26} fill={c} /><path d="M-36 34H36M-36 50H14" stroke="#cdbfa2" strokeWidth={6} strokeLinecap="round" /><T y={-8} size={58} font="head" fill="#4A2A2E">{n}</T></>;
  const half = (k: 1 | -1) => (
    <g key={k} transform={`translate(${k * paid * 90} ${paid * paid * 150}) rotate(${k * paid * 48})`} opacity={1 - Math.max(0, paid - 0.6) / 0.4}>
      <clipPath id={`bl${k}${n}`}><path d={k < 0 ? "M-80 -100H6L-8 -50L8 0L-6 50L6 100H-80Z" : "M80 -100H6L-8 -50L8 0L-6 50L6 100H80Z"} /></clipPath>
      <g clipPath={`url(#bl${k}${n})`}>{face}</g>
    </g>
  );
  return <g transform={at(x, y, s, r)}>{paid > 0 ? [half(-1), half(1)] : face}</g>;
};
const Ball: React.FC<{ x: number; y: number; r: number; rot?: number }> = ({ x, y, r, rot = 0 }) => (
  <g transform={at(x, y)}>
    <Paper d={`M${-r} 0a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0z`} fill="#FDFEFF" lift={Math.min(12, r * 0.2)} dir={1} />
    <path d={`M${r * 0.2} ${-r * 0.97}A${r} ${r} 0 1 1 ${-r * 0.75} ${r * 0.66}A${r * 1.1} ${r * 1.1} 0 0 0 ${r * 0.2} ${-r * 0.97}Z`} fill="#6F8ACB" opacity={0.38} />
    <g transform={`rotate(${rot})`} fill="none" stroke="#A9BDE2" strokeWidth={Math.max(3, r * 0.05)} strokeLinecap="round"><path d={`M${-r * 0.5} ${-r * 0.3}q${r * 0.3} ${-r * 0.35} ${r * 0.7} ${-r * 0.1}M${-r * 0.2} ${r * 0.4}q${r * 0.35} ${r * 0.2} ${r * 0.65} ${-r * 0.1}M${-r * 0.7} ${r * 0.15}q${r * 0.12} ${r * 0.2} ${r * 0.24} ${r * 0.18}`} /></g>
  </g>
);
/** Snow or ice bursting outward from (x,y); q runs 0 to 1. */
const Burst: React.FC<{ x: number; y: number; q: number; c?: string; n?: number; s?: number }> = ({ x, y, q, c = "#FFFFFF", n = 22, s = 1 }) => q <= 0 || q >= 1 ? null : (
  <g transform={at(x, y, s)} opacity={1 - q * q}>{range(n).map((i) => { const a = rnd("ba" + i, -Math.PI, 0.2), v = rnd("bv" + i, 120, 430) * (1 - (1 - q) ** 2); return <path key={i} d="M-20 12L-8 -20L18 -10L14 16Z" fill={mix(c, "#9DB4E0", rnd("bc" + i, 0, 0.6))} transform={at(Math.cos(a) * v, Math.sin(a) * v + q * q * 330, rnd("bs" + i, 0.5, 1.5) * (1 - q * 0.5), q * 400 * (i % 2 ? 1 : -1))} />; })}</g>
);
/** A debt as a block of ice with the price frozen inside. `hit` 0 to 1 shatters it. */
const Ice: React.FC<{ x: number; y: number; s: number; label: string; n: string; c: string; hit?: number; shine?: number }> = ({ x, y, s, label, n, c, hit = 0, shine = 0 }) => hit > 0 ? <Burst x={x} y={y - 90 * s} q={hit} c={light(c, 0.5)} n={30} s={s} /> : (
  <g transform={at(x, y, s)}><Shadow rx={120} /><Paper d="M-104 0L-116 -160L-70 -206H76L116 -150L106 0Z" fill={mix(c, "#CFE6FA", 0.42)} lift={12} dir={1} /><path d="M76 -206L116 -150L106 0H60L70 -150Z" fill="#1a1030" opacity={0.16} /><path d="M-116 -160L-70 -206H76L70 -152Q-20 -142 -116 -160Z" fill="#fff" opacity={0.75} /><path d="M-84 -124L-50 -28M-64 -130L-42 -70" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.55} />{shine ? <path d="M-104 0L-116 -160L-70 -206H76L116 -150L106 0Z" fill="none" stroke={GOLD} strokeWidth={9} opacity={shine} /> : null}<T x={-20} y={-92} size={n.length > 4 ? 48 : 66} font="head" fill="#fff">{n}</T><T x={-20} y={-36} size={28} fill="#fff">{label}</T></g>
);
const Sled: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-130 0H120Q170 0 160 -46" stroke="#5b3a2a" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-90 0V-44M10 0V-44M90 0V-44" stroke="#5b3a2a" strokeWidth={11} /><Paper d={rr(-134, -64, 272, 24, 8)} fill={RED} lift={7} dir={1} /><path d="M-124 -54H126" stroke={light(RED, 0.4)} strokeWidth={5} opacity={0.6} /></g>;
const Loaf: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><Paper d="M-70 24Q-84 -34 -34 -36H38Q84 -34 70 24Q0 38 -70 24Z" fill="#D98E45" lift={7} dir={1} /><path d="M-36 -26l16 26M-6 -28l16 26M24 -28l16 26" stroke="#FFE0A8" strokeWidth={9} strokeLinecap="round" /></g>;
const Steam: React.FC<{ x: number; y: number; n?: number }> = ({ x, y, n = 3 }) => { const f = useCurrentFrame(); return <g transform={at(x, y)} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round">{range(n).map((i) => { const q = ((f / 46 + i / n) % 1); return <path key={i} d={`M${(i - (n - 1) / 2) * 26} ${-q * 64}q12 -14 0 -28t0 -28`} opacity={Math.sin(q * Math.PI) * 0.55} />; })}</g>; };
/** The wall of a room with a doorway in it; the outside is whatever lies behind. */
const DoorWall: React.FC<{ c: string; x?: number; w?: number; top?: number }> = ({ c, x = 960, w = 1240, top = 130 }) => (
  <>
    <Paper d={`M-300 -300H2220V${top}H-300Z`} fill={c} lift={16} dir={1} /><Paper d={`M-300 -300H${x - w / 2}V1400H-300Z`} fill={c} lift={16} dir={1} /><Paper d={`M2220 -300H${x + w / 2}V1400H2220Z`} fill={c} lift={16} dir={1} />
    <path d={`M${x - w / 2} 1400V${top}H${x + w / 2}V1400`} fill="none" stroke="#6B4129" strokeWidth={46} /><path d={`M${x - w / 2 + 16} 1400V${top + 16}H${x + w / 2 - 16}V1400`} fill="none" stroke="#8F5B3A" strokeWidth={10} />
  </>
);

/* ================= 1. the night they knocked ================= */
const StormOut: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const l = Math.max(flash(f, 6), flash(f, c[0]) * 0.6);
  const sh = shake(f, 9, 14);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.62])} x={kf(f, [0, dur], [-40, 88]) + sh} y={kf(f, [0, dur], [-30, 175])}>
      <L d={0}><Sky c={l > 0.3 ? ["#6E82C0", "#AFC0EC", "#D9E3FF"] : ["#0A0F2B", "#1D2C60", "#46599A"]} /></L>
      <L d={0.15}>{f >= 6 && f < 15 ? <path d="M560 60L500 250L556 246L470 470L640 212L580 218L650 60Z" fill="#FFF6CF" /> : null}{f >= c[0] && f < c[0] + 8 ? <path d="M1530 40L1480 200L1526 196L1456 400L1590 170L1544 174L1600 40Z" fill="#FFF6CF" /> : null}</L>
      <L d={0.22}>{([[180, 1050, 470, "a"], [1720, 1100, 560, "b"], [980, 1200, 690, "c"]] as const).map(([x, w, h, sd]) => <Mountain key={sd} x={x} y={860} w={w} h={h} c={mix("#22326A", "#8FA2DC", l * 0.7)} snow={mix("#7F93CC", "#FFFFFF", l * 0.8)} seed={"tmm" + sd} />)}</L>
      <L d={0.3}><CloudBank y={-20} c={mix("#2A3568", "#8C9BD0", l * 0.6)} lit={mix("#4A5A9A", "#F2F6FF", l)} seed="st1" flip v={1.1} r={210} /></L>
      <Haze y={730} c="#7E93D6" o={0.5} />
      <L d={0.6}><Hill y={770} amp={34} c="#8297D0" seed="tm1" trees="pine" tc="#1C3560" ts={0.55} n={20} /></L><Haze y={820} h={300} c="#A9B9EA" o={0.4} />
      <L>
        <Hill y={870} amp={12} c={mix("#B9C8EE", "#FFFFFF", l * 0.7)} seed="tm3" />
        <Glow x={1010} y={790} r={420} o={0.75} flicker /><House x={1010} y={890} s={0.95} wall="#7A5238" roof="#4E3040" door="#3A2A44" lit={1} snow smoke />
        {f > c[1] - 24 ? range(3).map((i) => <g key={i} transform={`translate(${830 + i * 62 - (1 - R(f, c[1] - 24, 26)) * 190} ${914 + (i % 2) * 12})`}><path d="M-22 0L-26 -66Q-24 -84 0 -84Q24 -84 26 -66L22 0Z" fill="#131A3C" /><circle cy={-100} r={22} fill="#131A3C" />{i === 0 ? <path d="M-20 -112Q-34 -140 0 -138Q34 -140 20 -112Z" fill="#131A3C" /> : null}</g>) : null}
      </L>
      <Fore /><L d={1.4}><Snow n={150} wind={6} s={1.2} /></L><L d={2.2}><Snow n={40} wind={11} s={2.4} /></L>
      <Grade c="#FFFFFF" o={l * 0.35} blend="screen" />
    </Stage>
  );
};
const Doorway: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const t = [c[2], c[3], c[4]];
  const l = Math.max(...t.map((q) => flash(f, q - 3))) * 0.7;
  const n = t.filter((q) => f >= q - 3).length;
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])} x={kf(f, [0, t[0], t[1], t[2], dur], [-30, -60, 0, 60, 20])} y={-10}>
      <L d={0}><Sky c={l > 0.25 ? ["#7F93D2", "#C0CEF4", "#E9EFFF"] : ["#0E1538", "#27397A", "#5A6DB0"]} /></L>
      <L d={0.25}><Mountain x={620} y={880} w={1000} h={560} c={mix("#2B3C78", "#9FB1E6", l)} snow={mix("#8FA2D8", "#fff", l)} seed="tmma" /><Mountain x={1380} y={880} w={1000} h={620} c={mix("#2B3C78", "#9FB1E6", l)} snow={mix("#8FA2D8", "#fff", l)} seed="tmmc" /></L>
      <Haze y={800} c="#8CA0E0" o={0.6} /><L d={0.7}><Snow n={110} wind={6} s={1.3} /></L><L d={0.9}><Hill y={900} amp={6} c="#A9B9E6" seed="dw" /></L>
      <L>
        {DEBTS.map((d, i) => {
          const on = f >= t[i] - 3;
          const e = S(f, t[i] - 3, 10);
          return (
            <g key={d.who} transform={`translate(${580 + i * 380} ${1035 - e * 14})`}>
              <g style={{ filter: on ? `brightness(${1.12 + flash(f, t[i] - 3) * 0.35})` : "brightness(0.13)" }}>
                <Folk who={d.who} s={1.52} feel={on ? "grit" : "calm"} look={on ? 0 : 0.2} pose={{ l: [30, 80], r: on ? [58, 96] : [20, 10] }} />
              </g>
              {on ? <g transform="translate(150 -470)"><Pop t={t[i] - 1} spin={40}><Bill n={d.owed} c={d.c} s={1.25} r={5} /></Pop></g> : null}
            </g>
          );
        })}
        <Grade c="#4A5AA8" o={0.2} />
        <DoorWall c="#3B2738" w={1330} top={120} />
        <Glow x={-60} y={950} r={760} o={0.5} flicker /><Glow x={1980} y={950} r={760} o={0.5} flicker />
      </L>
      <L d={1.3}><Snow n={46} wind={7} s={2} /></L>
      {n === 3 ? <L d={1}><Tag t={t[2] + 26} x={960} y={880} size={54} max={40} fill={BRASS}>120 coins, all of it due</Tag></L> : null}
    </Stage>
  );
};
const Shock: React.FC<SceneP> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, 12, dur], [1.3, 1.02, 1.1])}>
      <L d={0}><rect x={-100} y={-100} width={VW + 200} height={VH + 200} fill="#33213A" />{range(18).map((i) => <path key={i} d="M-40 0L-190 -1900H190L40 0Z" fill={i % 2 ? "#452B4C" : "#3B2543"} transform={`translate(960 620) rotate(${i * 20 + f * 0.3})`} />)}<Glow x={960} y={560} r={900} o={0.5} /></L>
      <L>{range(9).map((i) => { const d = DEBTS[i % 3]; const e = S(f, i * 3); return <Bill key={i} x={960 + Math.cos(i * 0.7 + f / 60) * (690 - i * 8) * e} y={430 + Math.sin(i * 0.7 + f / 60) * 370 * e} r={i * 40 + f * 1.4} s={1.15 * e} n={d.owed} c={d.c} />; })}
        <Star who="young" x={960} y={1450} s={2.35} feel="wow" look={osc(f, 34, 0.8)} pose={{ l: [58, 100], r: [58, 100] }} shadow={false} /></L>
    </Stage>
  );
};

/* ================= 2. how it piled up ================= */
const Strut: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const x = kf(f, [0, c[0] - 8], [330, 790]);
  const there = f > c[0] - 8;
  return (
    <Stage z={kf(f, [0, c[0], dur], [1.05, 1.1, 1.36])} x={kf(f, [0, c[0], dur], [-200, 0, 130])} y={kf(f, [0, dur], [0, 70])}>
      <Alps sky={DAY} ground={850} />
      <L><Shop x={1450} y={880} name="Bakery" wall="#E3A05F" awn="#D96C4C" w={560} h={520} lit={0.9} /><House x={340} y={872} s={0.9} snow smoke wall="#C98A5E" roof="#5E4470" lit={0.4} /><path d="M1170 372Q1450 330 1730 372Q1720 344 1660 336Q1450 310 1220 338Z" fill="#fff" />
        <Folk who="baker" x={1215} y={935} s={1.12} feel="happy" look={-0.7} flip={false} pose={{ l: there ? [78, 14] : [24, 20], r: [24, 40] }} holdL={<g transform="translate(-6 -22) rotate(6)"><Loaf s={0.9} /></g>} />
        <Star who="young" x={x} y={940} s={1.18} feel={there ? "happy" : "smug"} look={0.8} pose={there ? { l: [44, -96], r: [74, 20] } : { walk: 1.15, lean: -3 }} />
        <Pop t={c[0] + 14} x={1010} y={350}><Bill n={6} c={DEBTS[0].c} s={1.15} r={-7} /></Pop>
      </L><L d={1.5}><Pine x={40} y={1210} s={2.2} c="#23525A" snow /></L><L d={1.5}><Snow n={40} /></L>
    </Stage>
  );
};
const SledRide: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const v = f * 26;
  return (
    <Stage z={1.08} y={osc(f, 9, 5)}>
      <L d={0}><Sky c={DAY} /></L><L d={0.06}><Glow x={420} y={200} r={600} c="#FFE3A0" /><Sun x={420} y={200} r={80} c="#FFE08A" rays /></L>
      {range(3).map((i) => <L key={i} d={0.2}><Mountain x={((i * 900 - v * 0.12) % 2700 + 2700) % 2700 - 300} y={860} w={1000} h={520} c="#87A3D2" seed={"sr" + i} /></L>)}
      <Haze y={760} c="#FFE6CB" o={0.6} />
      <g transform="rotate(9 960 700)">
        {range(9).map((i) => <Pine key={i} x={((i * 330 - v * 0.8) % 2970 + 2970) % 2970 - 420} y={770} s={0.95} c="#2F6660" snow />)}
        <Paper d="M-400 760H2400V1700H-400Z" fill="#F3F8FF" lift={18} />{range(12).map((i) => <path key={i} d="M0 0h170" stroke="#BFD2EE" strokeWidth={9} strokeLinecap="round" transform={`translate(${((i * 260 - v * 1.5) % 3120 + 3120) % 3120 - 420} ${800 + (i % 4) * 66})`} />)}
        <g transform={`translate(${kf(f, [0, 24, dur], [500, 900, 990])} ${835 - Math.abs(osc(f, 26, 26))}) rotate(${osc(f, 26, 5)})`}><Sled s={1.35} /><Star who="young" x={-20} y={-34} s={1.12} feel="joy" look={1} wind={1} pose={{ l: [146, 8], r: [146, 8], lean: -7 }} shadow={false} /></g>
        {range(16).map((i) => { const q = ((f / 15 + i / 16) % 1); return <circle key={i} cx={760 - q * 560} cy={830 - Math.sin(q * 2.6) * rnd("sp" + i, 30, 190)} r={rnd("sq" + i, 7, 20) * (1 - q)} fill="#fff" />; })}
      </g>
      <Pop t={c[1] + 20} x={1540} y={330}><Bill n={24} c={DEBTS[1].c} s={1.35} r={7} /></Pop>
      <g stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.5}>{range(9).map((i) => <path key={i} d={`M${1950 - ((f * 60 + i * 300) % 2400)} ${120 + i * 74}h190`} />)}</g>
    </Stage>
  );
};
const WarmRoom: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.03, 1.16])} x={kf(f, [0, dur], [30, -40])}>
      <Room wall="#7E4A3E" floor="#5E3628" y={850}><Window x={1480} y={350} w={300} h={320} sky="#1B2A5E"><Stars n={18} h={300} /><Snow n={26} /></Window></Room>
      <L><g transform="translate(330 860)"><Paper d="M-170 0V-330H170V0Z" fill="#8F6656" lift={12} dir={1} /><Paper d={rr(-200, -366, 400, 44, 8)} fill="#5B3426" lift={8} dir={1} /><path d="M-106 0V-160Q0 -240 106 -160V0Z" fill="#241019" />{range(4).map((i) => <path key={i} d={`M${-62 + i * 34} 0q${-22 + osc(f, 9 + i, 12)} -56 ${6 + osc(f, 13 + i, 10)} -112q32 56 14 112z`} fill={["#E5484D", "#F2B632", "#F28C3B", "#FFD36B"][i]} />)}</g>
        <Glow x={330} y={790} r={900} o={0.75} flicker />
        <g transform="translate(1230 905)"><Paper d="M-330 -60H330V20H-330Z" fill="#6B3F2C" lift={8} dir={1} /><Paper d="M-350 0V-230H-310V40H-350ZM310 0V-150H350V40H310Z" fill="#83502F" lift={8} dir={1} /><Paper d="M-306 -60Q-300 -120 -240 -124H250Q306 -120 306 -60V-26H-306Z" fill="#3F7A9A" lift={8} dir={1} /><Paper d={rr(-296, -170, 150, 64, 28)} fill="#FFF8EA" lift={5} dir={1} /><path d="M-110 -122V-28M10 -122V-28M130 -122V-28" stroke="#5E9AB8" strokeWidth={9} /></g>
        <Star who="young" x={1180} y={828} s={1.05} feel="happy" look={-0.8} pose={{ l: [58, 104], r: [58, 104] }} shadow={false} />
        <Folk who="inn" x={730} y={960} s={1.2} feel="happy" look={0.8} pose={{ l: [20, 16], r: [82, 18] }} holdR={<g transform="translate(16 0) rotate(-20)" stroke={BRASS} strokeWidth={11} fill="none"><circle cx={0} cy={0} r={20} /><path d="M20 0H92M72 0v22M88 0v22" /></g>} />
        <Pop t={c[2] + 26} x={960} y={270}><Bill n={90} c={DEBTS[2].c} s={1.35} r={-5} /></Pop>
      </L><Embers n={24} x={150} w={800} />
    </Stage>
  );
};
const Pile: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const h = kf(f, [c[4] - 20, c[4] + 30, dur], [0, 0.6, 1]);
  return (
    <Stage z={kf(f, [0, c[4] - 12, c[4] + 20, dur], [1.5, 1.42, 1.02, 1.06])} y={kf(f, [0, c[4] - 12, c[4] + 20], [70, 70, 0])}>
      <Alps sky={DUSK} ground={860} sun={[420, 330]} />
      <L>
        {h > 0 ? <g transform={`translate(0 ${(1 - h) * 330})`}>{range(80).map((i) => { const q = i / 80; const a = rnd("pa" + i, -1, 1); return <Bill key={i} x={960 + a * (780 - q * 560)} y={1080 - q * 470} r={rnd("pr" + i, -70, 70)} s={0.95} n={DEBTS[i % 3].owed} c={DEBTS[i % 3].c} />; })}</g> : null}
        <Star who="young" x={960} y={975 - h * 60} s={1.5} feel={h > 0.2 ? "worry" : "smug"} look={h > 0.2 ? osc(f, 26, 0.9) : 0.7} pose={h > 0.2 ? { l: [100, 40], r: [100, 40] } : { l: [44, -96], r: [70, 64] }} shadow={h === 0} />
        {h > 0 ? <g transform={`translate(0 ${(1 - h) * 420})`}>{range(46).map((i) => <Bill key={i} x={960 + rnd("qa" + i, -760, 760)} y={1090 - (1 - Math.abs(rnd("qa" + i, -1, 1))) * 190 + rnd("qy" + i, -20, 40)} r={rnd("qr" + i, -80, 80)} s={1.05} n={DEBTS[(i + 1) % 3].owed} c={DEBTS[(i + 1) % 3].c} />)}</g> : null}
        {/* the debts drift down like snow */}
        {range(h > 0 ? 26 : 9).map((i) => { const v = h > 0 ? 9 : 2.6; const y = ((rnd("fy" + i, 0, 1200) + f * v * rnd("fv" + i, 0.8, 1.3)) % 1300) - 140; return <Bill key={i} x={(h > 0 ? rnd("fx" + i, 520, 1400) : i % 2 ? rnd("fx" + i, 520, 700) : rnd("fx" + i, 1230, 1420)) + osc(f, 70, 40, i / 5)} y={y} r={osc(f, 80, 30, i / 4)} s={h > 0 ? 0.75 : 0.42} n={DEBTS[i % 3].owed} c={DEBTS[i % 3].c} />; })}
      </L>
      <L d={1.5}><Snow n={60} /></L><Grade c="#5A3A78" o={0.16} />
    </Stage>
  );
};
const Avalanche: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = kf(f, [c[5] - 16, dur], [0, 1]);
  return (
    <Stage z={1.08 + g * 0.18} x={shake(f % 14, 0, 12) + osc(f, 5, 5)} y={osc(f, 7, 7) - 20}>
      <L d={0}><Sky c={DUSK} /></L><L d={0.1}><Mountain x={960} y={960} w={2300} h={880} c="#7A6BB0" seed="av" /></L>
      <Haze y={740} c="#FFB27A" o={0.5} />
      <L d={0.8}>{range(3).map((k) => <g key={k}>{range(17).map((i) => { const x = i * 130 - 80; const y = 260 + g * (420 + k * 130) + Math.abs(i - 8) * 26 + k * 70; return <circle key={i} cx={x + osc(f, 16, 14, i / 4)} cy={y + osc(f, 11, 16, i / 3)} r={rnd(`ar${k}${i}`, 90, 150) * (0.5 + g * 0.8)} fill={["#B9C6EE", "#DCE6FB", "#FFFFFF"][k]} />; })}</g>)}
        {range(18).map((i) => <Bill key={i} x={rnd("abx" + i, 120, 1800)} y={300 + g * rnd("aby" + i, 330, 640) - Math.abs(osc(f, 22, 90, i / 5))} r={f * 9 + i * 50} s={0.95} n={DEBTS[i % 3].owed} c={DEBTS[i % 3].c} />)}</L>
      <L><Paper d="M-300 930Q960 880 2220 930V1400H-300Z" fill="#E6ECFB" lift={18} /><Star who="young" x={960 + osc(f, 40, 60)} y={965} s={1.4} feel="wow" look={-0.2} wind={1} pose={{ walk: 3, l: [130, 20], r: [130, 20] }} /></L>
    </Stage>
  );
};

/* ================= 3. the short reminder ================= */
const Icon: Record<string, React.ReactNode> = {
  Like: <path d="M-34 -4H-14V38H-34ZM-8 -4L8 -40Q24 -40 20 -18L17 -6H36Q44 -4 42 6L34 34Q32 40 24 40H-8Z" fill="#fff" />,
  Comment: <path d="M-42 -34H42V20H-4L-24 42V20H-42Z" fill="#fff" />,
  Share: <path d="M4 -40L46 -4L4 32V12Q-26 10 -42 36Q-40 -16 4 -20Z" fill="#fff" />,
  Subscribe: <path d="M0 -44Q-28 -40 -28 -6Q-28 16 -42 24H42Q28 16 28 -6Q28 -40 0 -44ZM-12 30H12Q10 44 0 44T-12 30Z" fill="#fff" />,
};
const Dig: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const signs: [string, number, number, number, string][] = [["Like", 260, 650, -9, "#E5484D"], ["Comment", 620, 490, -3, "#E8A24A"], ["Share", 1300, 490, 4, "#3E8FB8"], ["Subscribe", 1660, 650, 9, "#2E9A66"]];
  const out = S(f, c[3] + 4, 9);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.1])}>
      <Alps sky={DAY} ground={860} sun={[960, 230]} />
      <L>
        {signs.map(([name, x, y, r, col], i) => { const e = S(f, c[i], 10); return e > 0 ? <g key={name} transform={`translate(${x} ${y + (1 - e) * 620}) rotate(${r + osc(f, 50, 2, i / 4)})`}><rect x={-13} y={60} width={26} height={430} fill="#7B4A34" /><circle cx={0} cy={250} r={22} fill="#C98B62" /><path d="M-16 256V330H16V256Z" fill="#F3E3C2" /><Paper d={rr(-152, -112, 304, 196, 26)} fill={col} lift={14} dir={1} /><g transform="translate(0 -40) scale(1.05)">{Icon[name]}</g><T y={48} size={44} fill="#fff" font="head">{name}</T></g> : null; })}
        <g transform={`translate(960 ${1200 - out * 160})`}>{out > 0 ? <Star who="young" y={40} s={1.5} feel="joy" look={0} pose={{ l: [60, 60], r: [60, 60] }} shadow={false} /> : null}</g>
        <g transform={`translate(${f < c[0] ? osc(f, 7, 5) : 0} 0)`}><Paper d="M-200 1200Q100 940 420 900Q700 800 960 820Q1240 800 1500 900Q1820 940 2120 1200Z" fill="#FFFFFF" lift={20} /><path d="M420 940Q700 850 960 868M1100 900Q1300 900 1460 960" stroke="#C5D5EE" strokeWidth={12} strokeLinecap="round" fill="none" />
          {out < 0.1 ? <path d={`M930 830Q${900 + osc(f, 20, 26)} 760 ${860 + osc(f, 20, 40)} 700L${916 + osc(f, 20, 40)} 690Q${950 + osc(f, 20, 26)} 760 990 826Z`} fill={RED} /> : null}
          <Bill x={560} y={905} r={-24} s={0.7} n={24} c={DEBTS[1].c} /><Bill x={1370} y={900} r={30} s={0.7} n={90} c={DEBTS[2].c} /></g>
        {c.slice(0, 4).map((t, i) => <Burst key={i} x={signs[i][1]} y={900} q={R(f, t, 26)} n={14} s={0.7} />)}<Burst x={960} y={820} q={R(f, c[3] + 4, 30)} />
      </L><L d={1.5}><Snow n={50} /></L>
    </Stage>
  );
};

/* ================= title card ================= */
const Cover: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => <Book x={x} y={y} s={s} r={r} c="#2F5FA8" title="The Total Money Makeover" by="Dave Ramsey" art={<g transform="translate(0 6)"><path d="M-90 70L-20 -50L10 -10L40 -40L100 70Z" fill="#7FA6DE" /><path d="M-20 -50L-40 -14L-22 -20L-8 0L10 -10Z" fill="#fff" /><Ball x={24} y={46} r={36} /></g>} />;
const Title: React.FC<SceneP> = ({ dur }) => {
  const f = useCurrentFrame();
  const e = S(f, 4, 14);
  return (
    <Stage z={kf(f, [0, dur], [1, 1.1])}>
      <Alps sky={NIGHT} night ground={930} />
      <L><Glow x={960} y={450} r={900} o={0.8 * e} flicker /><g transform={`translate(520 ${500 + (1 - e) * 500}) rotate(${(1 - e) * -30})`}><Cover s={1.25} r={-6} /></g>
        <Big x={1230} y={400} t={8} size={118} max={12} world>The Total Money Makeover</Big>
        <g opacity={R(f, 34, 12)}><T x={1230} y={655} size={44} fill="#FFE2A0">A story by Ezra Wick</T></g>
        <g transform="translate(1720 640)"><Lantern s={1.5} lit={S(f, 22)} /></g></L>
      <Fore /><L d={1.5}><Snow n={70} /></L><Embers n={18} />
    </Stage>
  );
};

/* ================= 4. Ezra by the fire, and the pop-up book ================= */
const Library: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Room wall="#3A2B4E" floor="#5A3527" y={880} stripe={false}><g>{range(4).map((r) => <g key={r}><rect x={-120} y={200 + r * 170} width={900} height={18} fill="#5B3A2A" />{range(19).map((i) => { const h = rnd(`lk${r}${i}`, 90, 140); return <rect key={i} x={-110 + i * 47} y={200 + r * 170 - h} width={41} height={h} rx={3} fill={["#8A3A3E", "#B98A3E", "#2F5F6B", "#C9B99A", "#5E4A86"][(i * 3 + r) % 5]} />; })}</g>)}</g><Window x={1500} y={340} w={330} h={390} sky="#16245A"><Stars n={26} h={380} /><circle cx={250} cy={90} r={34} fill="#F4F1DC" /><Snow n={24} /></Window></Room>
      <L d={0.9}><g transform="translate(1010 885)"><Paper d="M-150 0V-300H150V0Z" fill="#7A5A62" lift={12} dir={1} /><Paper d={rr(-180, -336, 360, 42, 8)} fill="#4A2C22" lift={8} dir={1} /><path d="M-96 0V-150Q0 -220 96 -150V0Z" fill="#1c0d18" />{range(4).map((i) => <path key={i} d={`M${-56 + i * 32} 0q${-20 + osc(f, 9 + i, 11)} -52 ${6 + osc(f, 13 + i, 9)} -104q30 52 13 104z`} fill={["#E5484D", "#F2B632", "#F28C3B", "#FFD36B"][i]} />)}</g><Glow x={1010} y={810} r={1000} o={0.75} flicker /></L>
      {children}<Embers n={22} x={700} w={620} />
    </>
  );
};
const Fireside: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const up = S(f, c[1] - 6, 12);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.02, 1.1, 1.24])} x={kf(f, [0, c[1], dur], [80, -40, -130])} y={kf(f, [0, dur], [0, 30])}>
      <Library>
        <L><Star who="otto" x={1290} y={905} s={0.72} feel={f > c[1] ? "happy" : "calm"} look={-0.9} />
          <Star who="ezra" x={640} y={985} s={1.5} feel="happy" talk={f < dur - 24} look={0.7} pose={{ l: [30, 42], r: [22 + up * 74, 20 + up * 26] }} holdR={up > 0.02 ? <g transform={`translate(96 -84) scale(${up})`}><Cover s={0.62} r={5} /></g> : null} />
          {up > 0.3 ? <Glow x={860} y={560} r={360 * up} o={0.6} /> : null}
          <g transform="translate(230 720)"><path d="M0 -720V0" stroke="#8a5a2a" strokeWidth={6} /><Lantern s={1.3} /></g>
          <Tag t={c[0]} x={1075} y={330} size={64} font="head" fill={RED} ink="#fff" out={c[1] + 60}>Ezra Wick</Tag></L>
      </Library>
    </Stage>
  );
};
/** Ramsey's own rise and fall, as a pop-up book whose houses hang on the bank's strings. */
const PopUp: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const pull = R(f, c[3] - 6, 20), down = R(f, c[4] - 14, 16, (t) => t * t);
  const homes: [number, number, number, string, string][] = [[560, 640, 0.52, "#F3D9A8", "#B5533C"], [800, 600, 0.68, "#BFD8E8", "#3F5F9A"], [1080, 600, 0.76, "#F2C76B", "#7A3B54"], [1340, 640, 0.56, "#CFE0B8", "#2F6F73"], [690, 740, 0.5, "#E9B7A8", "#5B3F78"], [1220, 745, 0.5, "#E3C5DD", "#B5533C"]];
  return (
    <Stage z={kf(f, [0, c[2], c[3], dur], [1.15, 1.02, 1.08, 1.12])} y={kf(f, [0, c[2], dur], [60, 0, 10]) + shake(f, c[4], 14)} x={shake(f, c[3] + 8, 10)}>
      <L d={0}><rect x={-200} y={-200} width={2400} height={1500} fill="#4A2C2A" />{range(9).map((i) => <path key={i} d={`M-200 ${i * 150 + 20}H2200`} stroke="#3B2122" strokeWidth={7} />)}<Glow x={960} y={480} r={1150} o={0.75} flicker /></L>
      <L><Shadow x={960} y={950} rx={860} ry={60} o={0.2} />
        <Paper d="M960 860Q600 770 130 850V960Q600 890 960 965Q1320 890 1790 960V850Q1320 770 960 860Z" fill="#FFF6E0" lift={16} dir={1} /><path d="M960 862V964" stroke="#c9b48a" strokeWidth={6} /><path d="M230 900Q500 860 800 902M1120 902Q1420 860 1690 900" stroke="#d9c79f" strokeWidth={7} fill="none" />
        {/* the bank, and the strings that hold everything up */}
        {f > c[2] + 14 ? <g transform={`translate(960 ${250 - pull * 60 + (1 - S(f, c[2] + 14)) * -500})`}><Paper d="M-190 40V-60H190V40Z" fill="#8896B8" lift={12} dir={1} /><Paper d="M-220 -56L0 -160L220 -56Z" fill="#6E7DA4" lift={10} dir={1} />{range(5).map((i) => <rect key={i} x={-160 + i * 72} y={-50} width={30} height={84} fill="#D5DDF0" />)}<rect x={-206} y={36} width={412} height={22} fill="#5B6890" /><T y={-88} size={42} font="head" fill="#fff">BANK</T></g> : null}
        {homes.map(([x, y, s, wall, roof], i) => { const e = S(f, c[2] - 40 + i * 9, 10); const top = y + 130 - 405 * s, hang = 960 + (x - 960) * 0.4; const k = down > 0 ? 0 : 1; return e > 0 ? <g key={i}>{f > c[2] + 24 && k ? <path d={`M${x} ${top - pull * 40}Q${(x + hang) / 2} ${(top + 330) / 2 + 20 - pull * 60} ${hang} ${306 - pull * 60}`} stroke={RED} strokeWidth={5} fill="none" /> : null}<g transform={`translate(${x + (down ? (i % 2 ? 60 : -60) * down : 0)} ${y + 130 - pull * 44 * (1 - down) + down * 40}) rotate(${(pull * (i % 2 ? 5 : -5) + osc(f, 9, pull * (1 - down) * 2)) + down * (i % 2 ? 84 : -84)}) scale(1 ${e * (1 - down * 0.35)})`}><House x={0} y={0} s={s} wall={wall} roof={roof} lit={1 - down} /></g></g> : null; })}
        {f > c[3] - 4 && !down ? <Tag t={c[3]} x={1530} y={330} size={60} font="head" fill={RED} ink="#fff" r={6}>Pay now</Tag> : null}
        {down > 0 ? <><Burst x={960} y={760} q={R(f, c[4], 34)} c="#E9D9B4" n={34} s={1.5} /><Big t={c[4]} size={170} y={430} fill="#FFD5C8" back="#4A1420">Bankrupt</Big></> : null}
      </L><Embers n={16} />
    </Stage>
  );
};

/* ================= 5. behaviour, steps, starter fund ================= */
const Seesaw: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const tilt = kf(f, [0, c[0] - 2, c[0] + 10, c[0] + 20, c[0] + 30], [13, 13, -17, -13, -15]);
  const fall = R(f, c[0] - 16, 16, (t) => t * t);
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.13])} y={shake(f, c[0], 16)}>
      <Alps sky={DAY} ground={900} sun={[960, 240]} />
      <L><Paper d="M890 940L960 760L1030 940Z" fill="#7B4A34" lift={12} dir={1} />
        <g transform={`rotate(${tilt} 960 760)`}><Paper d={rr(420, 742, 1080, 36, 14)} fill={RED} lift={12} dir={1} />
          <g transform="translate(1330 742)"><Paper d={rr(-86, -216, 172, 216, 18)} fill={NAVY} lift={9} dir={1} /><rect x={-64} y={-194} width={128} height={50} rx={6} fill="#CFEBD2" /><T y={-168} size={38} fill="#24413a">2+2</T>{range(9).map((i) => <rect key={i} x={-62 + (i % 3) * 45} y={-126 + Math.floor(i / 3) * 38} width={34} height={28} rx={6} fill="#F6E7C5" />)}</g>
          {fall > 0 ? <g transform={`translate(590 ${742 - (1 - fall) * 900})`}><path d="M-120 0V-190Q-118 -214 -88 -214H-14Q0 -212 -2 -190V-100Q20 -84 76 -72Q116 -58 112 0Z" fill="#6B3F28" /><Paper d="M-120 -8V-190Q-118 -214 -88 -214H-14Q0 -212 -2 -190V-100Q20 -84 76 -72Q116 -58 112 -8Z" fill="#8A5433" lift={10} dir={1} /><rect x={-126} y={-14} width={244} height={24} rx={8} fill="#3A2430" /><path d="M-60 -176L-4 -164M-60 -142L-4 -130M-58 -108L6 -96" stroke="#FFE2A0" strokeWidth={8} strokeLinecap="round" /></g> : null}
        </g>
        <Tag t={8} x={1440} y={kf(tilt, [-15, 13], [370, 540])} size={46} fill="#fff">What you know</Tag><Tag t={c[0] + 4} x={430} y={545} size={62} font="head" fill={BRASS} r={-4}>What you do</Tag>
        <Star who="young" x={960} y={760} s={0.72} feel={f > c[0] ? "wow" : "calm"} look={f > c[0] ? -0.9 : 0.8} pose={f > c[0] ? { l: [100, 20], r: [100, 20] } : { l: [30, 90], r: [30, 90] }} shadow={false} />
        <Burst x={560} y={900} q={R(f, c[0], 26)} />
      </L><L d={1.5}><Snow n={50} /></L>
    </Stage>
  );
};
const STEPS: [number, number][] = range(7).map((i) => [360 + i * 200, 900 - i * 92]);
const Stairs: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = kf(f, [c[1] - 6, dur], [0, 2.6]);
  const i0 = Math.min(6, Math.floor(q)), hop = q - i0;
  return (
    <Stage z={kf(f, [0, dur], [1, 1.08])} x={kf(f, [0, dur], [0, -40])}>
      <Alps sky={NIGHT} night ground={940} sun={[130, 240]} trees={false} />
      <L>{STEPS.map(([x, y], i) => { const e = S(f, c[1] - 12 + i * 5); return e > 0 ? <g key={i} transform={`translate(0 ${(1 - e) * 400})`}><Paper d={`M${x - 100} ${y}H${x + 101}V1300H${x - 100}Z`} fill={mix("#C6D4F4", "#7E94D0", i / 8)} lift={10} /><rect x={x - 100} y={y} width={200} height={20} fill="#fff" /><T x={x} y={y + 74} size={62} font="head" fill="#22346F" o={0.75}>{i + 1}</T><g transform={`translate(${x + 60} ${y - 82}) scale(.72)`}><Lantern lit={q >= i ? S(f, c[1] - 2 + i * 38) : 0} /></g>{q >= i ? <Glow x={x + 60} y={y - 40} r={170} o={0.6} /> : null}</g> : null; })}
        <Star who="young" x={STEPS[i0][0] - 26 + hop * 200} y={STEPS[i0][1] - hop * 92 - Math.sin(hop * Math.PI) * 44} s={0.82} feel="happy" look={0.9} pose={{ walk: 1.5, lean: 4 }} />
        <Big t={c[1] - 8} x={800} y={130} size={92}>Small steps, in order</Big></L>
      <L d={1.5}><Snow n={60} /></L>
    </Stage>
  );
};
const Jar: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const n = R(f, c[2] - 44, 70);
  const fly = R(f, c[3] - 12, 20, (t) => t);
  const v = Math.round((n * 1000) / 50) * 50;
  return (
    <Stage z={kf(f, [0, c[3], dur], [1.03, 1.08, 1.16])} x={shake(f, c[3] + 8, 18) + kf(f, [0, dur], [40, -20])}>
      <Alps sky={DUSK} ground={890} sun={[1560, 260]} />
      <L><Glow x={900} y={650} r={700} o={0.3 + n * 0.45} />
        <Star who="young" x={500} y={965} s={1.35} feel={f > c[3] - 10 && f < c[3] + 16 ? "wow" : "happy"} look={0.8} pose={f > c[3] + 16 ? { l: [140, 10], r: [140, 10] } : { l: [18, 8], r: [f < c[2] + 26 ? 78 + osc(f, 14, 14) : 50, 30] }} />
        <g transform="translate(900 950)"><Shadow rx={230} /><path d="M-190 -20V-470Q-190 -520 -140 -530H140Q190 -520 190 -470V-20Q190 0 160 0H-160Q-190 0 -190 -20Z" fill="#DDF1FF" opacity={0.35} />
          <clipPath id="jar"><path d="M-176 -20V-470H176V-20Q176 -12 150 -12H-150Q-176 -12 -176 -20Z" /></clipPath><g clipPath="url(#jar)">{range(120).map((i) => { const e = Math.min(1, Math.max(0, n * 132 - i)); return e > 0 ? <Coin key={i} x={-150 + (i % 8) * 43 + rnd("jx" + i, -9, 9)} y={-44 - Math.floor(i / 8) * 26 - (1 - e) * 420} s={0.78} c={i % 5 ? "#F2B632" : "#FFD36B"} /> : null; })}</g>
          <path d="M-190 -20V-470Q-190 -520 -140 -530H140Q190 -520 190 -470V-20Q190 0 160 0H-160Q-190 0 -190 -20Z" fill="none" stroke="#fff" strokeWidth={9} opacity={0.8} /><path d="M-150 -450V-120" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.55} /><Paper d={rr(-160, -560, 320, 44, 12)} fill={BRASS} lift={6} dir={1} /></g>
        {f < c[2] + 40 ? <Flow from={[650, 660]} to={[900, 390]} arc={150} n={5} v={24} s={0.8} until={c[2] + 20} /> : null}
        <Tag t={6} x={900} y={250} size={92} font="head" fill="#fff" ink="#8A5A12">{`$${v.toLocaleString("en-US")}`}</Tag><Tag t={c[2] + 6} x={900} y={760} size={42} fill="#FFF3DC">Starter fund</Tag>
        {fly > 0 && fly < 1 ? <g transform={`translate(${1960 - fly * 850} ${240 + fly * 390})`}><Ball x={0} y={0} r={120} rot={-f * 16} /><T size={36} fill="#22346F" font="head">Surprise!</T></g> : null}
        <Burst x={1090} y={640} q={R(f, c[3] + 8, 34)} n={36} s={1.4} />
        {f > c[3] + 16 ? <Tag t={c[3] + 30} x={1450} y={560} size={58} font="head" fill="#2E9A66" ink="#fff" r={4}>No new debt</Tag> : null}
      </L><L d={1.5}><Snow n={60} /></L>
    </Stage>
  );
};

/* ================= 6. the debt snowball ================= */
const Palm: React.FC<{ r: number; y?: number }> = ({ r, y = 0 }) => <g transform={`translate(960 ${780 + y})`}><path d="M-900 700Q-560 260 -330 190L-150 420Q-420 560 -560 900Z" fill={NAVY} /><path d="M-350 180L-140 430" stroke={BRASS} strokeWidth={26} /><Paper d="M-330 230Q-210 60 0 70Q170 66 300 -10Q350 -22 352 20Q330 74 250 116Q340 96 392 92Q430 100 410 134Q330 176 240 190Q320 184 372 188Q400 206 372 230Q270 268 180 270Q30 350 -150 400Z" fill="#C98B62" lift={14} dir={1} /><path d="M-60 140Q80 150 200 110M-40 190Q100 200 220 176" stroke="#9A6544" strokeWidth={9} fill="none" strokeLinecap="round" /><Ball x={40} y={86 - r} r={r} /></g>;
const HandBall: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1, 1.12])}>
      <Alps sky={NIGHT} night ground={1010} sun={[1540, 220]} />
      <L><Glow x={1000} y={600} r={760} o={0.6} c="#CFE0FF" /><Palm r={70 + S(f, c[0]) * 70} y={kf(f, [0, 22], [320, 0])} /><Big t={c[0]} y={225} size={124}>The debt snowball</Big></L>
      <L d={1.6}><Snow n={70} s={1.4} /></L><Embers n={14} c="#CFE0FF" />
    </Stage>
  );
};
const ICE = [["Store card", "$500", "#E8A24A", 0.95], ["Credit card", "$2,000", "#5C86B8", 1.4], ["Car loan", "$6,000", "#3F9A76", 1.95]] as const;
const LineUp: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const from = [1470, 720, 1060], to = [720, 1050, 1490];
  const q = R(f, c[1] - 6, 26);
  const hit = R(f, c[4] - 2, 34);
  return (
    <Stage z={kf(f, [0, c[3], c[4], dur], [1.02, 1.05, 1.13, 1.1])} x={kf(f, [0, c[3], c[4], dur], [30, 0, -50, 10]) + shake(f, c[4], 16)} y={-14}>
      <Alps sky={DAY} ground={890} sun={[1500, 200]} />
      <L>{ICE.map(([name, n, col, s], i) => <Ice key={name} x={from[i] + (to[i] - from[i]) * q} y={930 - Math.sin(q * Math.PI) * (i === 0 ? 260 : 0)} s={s * S(f, i * 5)} label={name} n={n} c={col} hit={i === 0 ? hit : 0} shine={i === 0 && f > c[3] - 10 ? 0.6 + osc(f, 14, 0.4) : 0} />)}
        {f > c[2] - 4 && f < c[3] - 6 ? <>{[1, 2].map((i) => <g key={i}><g transform={`translate(${to[i]} ${kf(f, [c[2] - 4 + i * 6, c[2] + 14 + i * 6], [200, 930 - 200 * ICE[i][3] - 30])})`}><Coin s={1.1} spin={f / 6} /></g><Tag t={c[2] + i * 5} x={to[i]} y={930 - 250 * ICE[i][3]} size={42} fill="#fff">minimum</Tag></g>)}</> : null}
        <Star who="young" x={330} y={965} s={1.35} feel={f > c[4] ? "joy" : "grit"} look={0.9} pose={f > c[4] ? { l: [146, 8], r: [146, 8] } : { l: [30, 30], r: [f > c[3] - 6 ? 90 + osc(f, 12, 26) : 40, 20], lean: f > c[3] - 6 ? 5 : 0 }} />
        {f > c[3] - 4 && f < c[4] ? range(12).map((i) => { const p = ((f - c[3] + 4) / 15 - i / 6); const a = ((p % 2) + 2) % 2; return p > 0 && a < 1 ? <g key={i} transform={`translate(${460 + a * 260} ${690 + a * 130 - Math.sin(a * Math.PI) * (80 + (i % 3) * 40)})`}>{i % 2 ? <Coin s={0.95} spin={f / 4 + i} /> : <Ball x={0} y={0} r={30} />}</g> : null; }) : null}
        {f > c[3] && f < c[4] ? <Burst x={690} y={850} q={((f - c[3]) % 16) / 16} n={9} s={0.6} /> : null}
        {f > c[4] + 6 ? <Tag t={c[4] + 6} x={720} y={690} size={76} font="head" fill="#2E9A66" ink="#fff">Gone!</Tag> : null}
      </L><L d={1.5}><Snow n={50} /></L>
    </Stage>
  );
};
const RollOn: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const hits = [c[5] - 26, c[5] + 34];
  const v = f * 21;
  const r = kf(f, [0, hits[0], hits[0] + 12, hits[1], hits[1] + 12, dur + 14], [84, 108, 152, 178, 236, 262]);
  const gx = (t: number) => 860 + (t - f) * 21;
  return (
    <Stage z={kf(f, [0, dur], [1.12, 0.98])} y={shake(f, hits[0], 16) + shake(f, hits[1], 24)}>
      <L d={0}><Sky c={DAY} /></L><L d={0.06}><Glow x={1500} y={190} r={640} c="#FFE3A0" /><Sun x={1500} y={190} c="#FFE08A" rays /></L>
      {range(3).map((i) => <L key={i} d={0.2}><Mountain x={((i * 900 - v * 0.1) % 2700 + 2700) % 2700 - 300} y={860} w={1050} h={540} c="#87A3D2" seed={"ro" + i} /></L>)}<Haze y={740} c="#FFE6CB" o={0.6} />
      <g transform="rotate(7 960 760)">
        {range(10).map((i) => <Pine key={i} x={((i * 330 - v * 0.8) % 3300 + 3300) % 3300 - 420} y={800} s={1.05} c="#2F6660" snow />)}
        <Paper d="M-500 800H2500V1800H-500Z" fill="#F3F8FF" lift={18} />{range(12).map((i) => <path key={i} d="M0 0h170" stroke="#BFD2EE" strokeWidth={9} strokeLinecap="round" transform={`translate(${((i * 270 - v) % 3240 + 3240) % 3240 - 420} ${880 + (i % 4) * 60})`} />)}
        {hits.map((t, i) => <Ice key={i} x={gx(t) + r * 0.7} y={880} s={[1.4, 1.95][i]} label={ICE[i + 1][0]} n={ICE[i + 1][1]} c={ICE[i + 1][2]} hit={R(f, t, 36)} />)}
        <Ball x={860} y={880 - r * 0.96} r={r} rot={(v / r) * 57} />
        {range(7).map((i) => { const a = ((v / r) + i * 0.9); return i < (f > hits[1] ? 7 : f > hits[0] ? 5 : 3) ? <Coin key={i} x={860 + Math.cos(a) * r * 0.66} y={880 - r * 0.96 + Math.sin(a) * r * 0.66} s={r / 190} /> : null; })}
        <Star who="young" x={860 - r - 150} y={895} s={1.12} feel="joy" look={1} wind={1} pose={{ walk: 2.2, r: [84, 4], l: [70, 10], lean: 8 }} />
      </g>
      <L d={1.5}><Snow n={60} wind={-8} /></L>
    </Stage>
  );
};

/* ================= 7. the honest objection ================= */
const Board: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, c[0], dur], [1.02, 1.12, 1.04])} x={kf(f, [0, c[0], c[1], dur], [-60, -110, 60, 70])}>
      <Library>
        <L><Paper d={rr(780, 130, 980, 610, 18)} fill="#7B4A34" lift={16} dir={1} /><rect x={806} y={156} width={928} height={558} fill="#1F4A48" /><path d="M900 714L820 960M1640 714L1720 960" stroke="#7B4A34" strokeWidth={24} />
          <T x={1270} y={225} size={62} font="hand" fill="#FFF3D0">Which debt first?</T>
          <g opacity={R(f, c[1] - 8, 10)}><path d="M900 620V400H1060V620ZM1110 620V480H1270V620Z" fill="none" stroke="#FFF3D0" strokeWidth={6} /><T x={980} y={350} size={92} font="hand" fill="#FF9D7A">24%</T><T x={1190} y={430} size={76} font="hand" fill="#FFF3D0">9%</T><T x={1085} y={665} size={44} font="hand" fill="#FFF3D0">interest rate</T></g>
          <Draw d="M890 330Q980 260 1080 330Q1100 400 990 412Q880 410 890 330" t={c[1] + 6} stroke="#FFE27A" w={8} />
          {f > c[1] + 34 ? <><g opacity={R(f, c[1] + 34, 10)}><T x={1520} y={420} size={68} font="hand" fill="#BFF0C8" max={10}>Costs less in total</T></g><Check x={1520} y={590} t={c[1] + 74} s={1.2} /></> : null}
          <Star who="otto" x={510} y={975} s={1.42} feel={f > c[1] + 74 ? "happy" : f > c[0] - 4 ? "grit" : "calm"} look={0.8} pose={{ l: [18, 10], r: [f > c[1] - 10 ? 98 : 34, 14] }} holdR={<path d="M0 0L70 -74" stroke="#E2B679" strokeWidth={11} strokeLinecap="round" />} />
        </L>
      </Library>
    </Stage>
  );
};
const TwoPaths: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const camps: [number, number][] = [[1200, 800], [1420, 690], [1260, 570], [1450, 450], [1380, 320]];
  const a = kf(f, [0, c[2], c[3], dur], [0, 1, 2.6, 4]);
  const i0 = Math.min(3, Math.floor(a)), h = a - i0;
  const px = camps[i0][0] + (camps[i0 + 1][0] - camps[i0][0]) * h, py = camps[i0][1] + (camps[i0 + 1][1] - camps[i0][1]) * h;
  const b = kf(f, [0, dur], [0, 0.42]);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])} x={kf(f, [0, c[2], dur], [0, 20, 90])} y={kf(f, [0, dur], [20, -40])}>
      <Alps sky={NIGHT} night ground={940} sun={[960, 170]} bare />
      <L><Paper d="M20 1000L330 330L470 470L620 270L960 1000Z" fill="#4A5EA4" lift={18} /><path d="M620 270L500 430L590 400L650 460L700 440Z" fill="#DCE6FB" /><Paper d="M940 1000L1130 620L1240 640L1390 230L1560 470L1640 440L1900 1000Z" fill="#5E74BC" lift={18} /><path d="M1390 230L1310 440L1380 390L1440 450L1530 430Z" fill="#fff" />
        <path d="M200 960L600 330" stroke="#C6D4F4" strokeWidth={8} strokeDasharray="3 22" strokeLinecap="round" opacity={0.7} /><path d={"M" + camps.map((p) => p.join(" ")).join("L")} stroke="#FFE2A0" strokeWidth={9} strokeDasharray="3 22" strokeLinecap="round" fill="none" />
        <g transform="translate(620 262) scale(.7)"><Lantern lit={0} /></g>
        {camps.slice(1).map(([x, y], i) => { const t = i === 0 ? c[2] : a >= i + 1 ? 0 : 1e9; const e = i === 0 ? S(f, t) : a >= i + 1 ? 1 : 0; return <g key={i}>{e > 0.05 ? <Glow x={x + 52} y={y - 40} r={230 * e} o={0.8} flicker /> : null}<g transform={`translate(${x + 52} ${y - 86}) scale(.72)`}><Lantern lit={e} /></g></g>; })}
        <g transform={`translate(${200 + 400 * b} ${960 - 630 * b})`} opacity={0.95}><path d="M-22 0L-26 -72Q-24 -92 0 -92Q24 -92 26 -72L22 0Z" fill="#1A2350" /><circle cy={-108} r={23} fill="#1A2350" /></g>
        <Star who="young" x={px} y={py + 6} s={0.62} feel={f > c[2] ? "joy" : "grit"} look={h > 0 && camps[i0 + 1][0] < camps[i0][0] ? -0.8 : 0.8} pose={{ walk: 1.7, lean: 4 }} />
        <Tag t={6} x={450} y={200} size={44} fill="#C6D4F4" out={c[3] + 10}>Cheapest route</Tag><Tag t={c[2]} x={1690} y={560} size={56} font="head" fill={BRASS} r={4} out={c[3] + 10}>First win!</Tag></L>
      <Fore /><L d={1.5}><Snow n={70} /></L>
    </Stage>
  );
};

/* ================= 8. how he got out ================= */
/** One long street: bakery, smithy, inn. The winter thaws as he pays his way along it. */
const Street: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const stops = [900, 2300, 3700];
  const x = kf(f, [0, c[0] - 10, c[1] + 36, c[2] - 6, c[2] + 46, c[3] - 4], [-160, 690, 690, 2050, 2090, 3420]);
  const cam = kf(f, [0, c[0], c[1] + 36, c[2], c[2] + 46, c[3], dur], [-420, -140, -110, 1290, 1330, 2720, 2790]);
  const walking = f < c[0] - 10 || (f > c[1] + 36 && f < c[2] - 6) || (f > c[2] + 46 && f < c[3] - 4);
  const thaw = R(f, c[1], c[3] + 60 - c[1], (t) => t);
  const paid = [c[1], c[2] + 18, c[3] + 22];
  const lit = S(f, c[1] + 4, 12);
  const bag = 0.55 + 0.4 * R(f, c[1] + 20, 20) + 0.55 * R(f, c[2] + 30, 20);
  const ground = mix("#F4F8FF", "#9CCB84", thaw);
  return (
    <Stage x={cam} z={kf(f, [0, c[0], c[1], c[1] + 40], [1.02, 1.08, 1.16, 1.06])}>
      <L d={0}><Sky c={[mix(DAY[0], SPRING[0], thaw), mix(DAY[1], SPRING[1], thaw), mix(DAY[2], SPRING[2], thaw)]} /></L>
      <L d={0.05}><Glow x={1450} y={210} r={640} c="#FFE3A0" /><Sun x={1450} y={210} c="#FFE08A" rays /></L>
      <L d={0.15}>{range(4).map((i) => <Mountain key={i} x={200 + i * 760} y={860} w={1050} h={i % 2 ? 620 : 500} c="#83A0D0" seed={"vi" + i} />)}</L><Haze y={760} c="#FFE9CC" o={0.6} />
      <L d={0.5}>{range(20).map((i) => <Pine key={i} x={-200 + i * 190} y={800 + (i % 3) * 12} s={0.6 + (i % 4) * 0.08} c={mix("#4B7F88", "#4E9A62", thaw)} snow={thaw < 0.5} />)}<rect x={-600} y={790} width={4800} height={700} fill={mix("#D9E6F7", "#B4D995", thaw)} /></L>
      <L><Paper d="M-900 885H5200V1700H-900Z" fill={ground} lift={16} /><path d="M-900 985H5200" stroke={mix("#C9D8EF", "#7FB56C", thaw)} strokeWidth={52} opacity={0.6} />
        {DEBTS.map((d, i) => <Shop key={d.who} x={stops[i] + 330} y={905} name={["Bakery", "Smithy", "The Inn"][i]} wall={["#E3A05F", "#8C7F92", "#C98A5E"][i]} awn={["#D96C4C", "#3F5F8A", "#2F7A5E"][i]} w={620} h={[520, 480, 580][i]} lit={0.9} />)}
        {[[-60, 0.95], [1790, 0.95], [3190, 0.9]].map(([hx, s], i) => <House key={i} x={hx} y={895} s={s} snow={thaw < 0.4} smoke wall={["#C98A5E", "#D9B98A", "#B98A9A"][i]} roof={["#5E4470", "#8A4A3E", "#3F5F8A"][i]} lit={0.5} />)}
        <Glow x={2560} y={800} r={380} c="#FF8A3C" o={0.7} flicker />
        <g transform="translate(2800 940)"><Paper d="M-90 -70H70Q100 -66 120 -44Q60 -36 30 -20V20H60V44H-70V20H-40V-20Q-80 -30 -90 -70Z" fill="#4A4658" lift={8} dir={1} /></g>
        {DEBTS.map((d, i) => { const done = R(f, paid[i], 26), near = f > paid[i]; return <g key={d.who}><Folk who={d.who} x={stops[i] + 110} y={962} s={1.18} feel={near ? "joy" : "calm"} look={-0.8} pose={near ? { l: [70, 50], r: [128, 20] } : { l: [40, 60], r: [22, 20] }} /><g transform={`translate(${stops[i] - 40} ${330 + osc(f, 60, 6)})`}>{done < 1 ? <Bill n={d.owed} c={d.c} s={1.6} r={-4} paid={done} /> : null}{near ? <Check x={0} y={0} t={paid[i] + 14} s={1.5} /> : null}</g>{near ? <Burst x={stops[i] - 40} y={330} q={R(f, paid[i] + 8, 26)} c="#FFE27A" n={14} s={0.7} /> : null}</g>; })}
        {lit > 0.05 ? <Glow x={x - 50} y={840} r={330 * lit} o={0.75} flicker /> : null}
        <Star who="young" x={x} y={968} s={1.24} feel={f > c[1] ? "happy" : "calm"} look={0.8} pose={walking ? { walk: 1.5, l: [20, 10], r: [30, 20] } : { l: [18, 10], r: [74, 20] }} holdR={<g transform="translate(6 60)"><Bag s={bag} /></g>} holdL={<Lantern s={0.85} lit={lit} />} />
        {f > c[0] - 6 && f < c[1] ? <Flow from={[800, 760]} to={[960, 700]} arc={70} n={3} v={22} s={0.7} /> : null}
        {thaw > 0.35 ? range(40).map((i) => { const fx = 1700 + i * 78, e = R(thaw, 0.35 + (i / 40) * 0.5, 0.15); return e > 0 ? <g key={i} transform={at(fx, 1010 + (i % 3) * 22, e)}><path d="M0 0V-24" stroke="#4E8B57" strokeWidth={5} /><circle cy={-28} r={9} fill={["#FF8FA3", "#FFE27A", "#fff"][i % 3]} /><circle cy={-28} r={4} fill="#F28C3B" /></g> : null; }) : null}
      </L>
      {thaw < 0.5 ? <g opacity={1 - thaw * 2}><Snow n={60} /></g> : <Drift kind="petal" c={["#FFB7C5", "#FFF"]} n={20} />}
    </Stage>
  );
};
/** The same doorway as the first scene, in spring. */
const Welcome: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])} y={-10} x={kf(f, [0, dur], [-30, 20])}>
      <L d={0}><Sky c={SPRING} /></L><L d={0.06}><Glow x={960} y={300} r={900} c="#FFF0B8" o={0.9} /></L>
      <L d={0.25}><Mountain x={620} y={880} w={1000} h={560} c="#8FB0DC" seed="tmma" /><Mountain x={1380} y={880} w={1000} h={620} c="#8FB0DC" seed="tmmc" /></L><Haze y={800} c="#FFF1C2" o={0.7} />
      <L d={0.7}><Hill y={840} amp={16} c="#8CC67C" seed="wl" trees="round" tc="#5FA362" ts={0.6} n={9} /></L><L d={0.9}><Hill y={920} amp={6} c="#A9D68C" seed="dw" grass /></L>
      <L>{DEBTS.map((d, i) => <Folk key={d.who} who={d.who} x={580 + i * 380} y={1020 - Math.abs(osc(f, 24, 9, i / 3))} s={1.52} feel="happy" look={0} pose={i === 0 ? { l: [40, 80], r: [40, 80] } : i === 1 ? { l: [130 + osc(f, 14, 12), 10], r: [20, 16] } : { l: [20, 16], r: [60, 96] }} />)}
        <g transform="translate(580 790)"><Loaf s={1.5} /><Steam x={0} y={-50} /></g><g transform="translate(1490 610)">{range(5).map((i) => <g key={i} transform={`rotate(${-36 + i * 18})`}><path d="M0 30V-66" stroke="#4E8B57" strokeWidth={6} /><circle cy={-74} r={17} fill={["#FF8FA3", "#FFE27A", "#fff", "#FF8FA3", "#C9A0E0"][i]} /><circle cy={-74} r={7} fill="#F28C3B" /></g>)}</g>
        <DoorWall c="#8A5548" w={1330} top={120} /><g transform="translate(330 330)"><Lantern s={1.4} /></g><Glow x={330} y={420} r={420} o={0.7} flicker /></L>
      <Drift kind="petal" c={["#FFB7C5", "#FFF"]} n={26} />
    </Stage>
  );
};
const Supper: React.FC<SceneP> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.1])}>
      <Room wall="#8A5548" floor="#5E3628" y={860}><Window x={960} y={300} w={460} h={300} sky="#F2A07A"><circle cx={230} cy={210} r={70} fill="#FFE08A" /><Mountain x={240} y={320} w={520} h={180} c="#8A5C9E" /></Window></Room>
      <L><Glow x={970} y={620} r={1000} o={0.75} flicker /><Folk who="baker" x={330} y={960} s={1.35} feel="joy" look={0.6} pose={{ l: [30, 40], r: [90, 50] }} /><Folk who="smith" x={1240} y={960} s={1.35} feel="happy" look={-0.5} talk pose={{ l: [80, 50], r: [30, 50] }} /><Folk who="inn" x={1620} y={960} s={1.35} feel="joy" look={-0.6} pose={{ l: [90, 50], r: [30, 40] }} />
        <Star who="young" x={780} y={960} s={1.35} feel="happy" look={osc(f, 60, 0.8)} pose={{ l: [96, 40], r: [96, 40] }} />
        <Paper d={rr(110, 770, 1700, 60, 14)} fill="#A5653F" lift={16} dir={1} /><path d="M190 830V1200M1730 830V1200" stroke="#7B4A34" strokeWidth={46} /><Paper d="M480 770H1430V850L1360 826L1290 850L1220 826L1150 850L1080 826L1010 850L940 826L870 850L800 826L730 850L660 826L590 850L520 826L480 842Z" fill="#FFF6E3" lift={5} dir={1} />
        <g transform="translate(560 742)"><Loaf s={1.1} /></g><g transform="translate(1160 768)"><Paper d="M-80 -60H80Q76 0 40 0H-40Q-76 0 -80 -60Z" fill="#5C86B8" lift={7} dir={1} /><ellipse cy={-60} rx={80} ry={14} fill="#E8A24A" /><Steam x={0} y={-80} /></g>{[330, 780, 1430, 1660].map((x) => <g key={x} transform={`translate(${x} 768)`}><ellipse cy={-4} rx={62} ry={12} fill="#fff" /><ellipse cy={-6} rx={40} ry={7} fill="#E3D5BC" /></g>)}
        <g transform="translate(970 610)"><Lantern s={1.45} /></g><Glow x={970} y={700} r={330} o={0.45} flicker /></L>
      <Embers n={26} />
    </Stage>
  );
};

/* ================= 9. your turn ================= */
const Point: React.FC<SceneP> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.14])}>
      <Library><L><Star who="ezra" x={820} y={1210} s={2.05} feel="happy" talk look={0} pose={{ l: [20, 8], r: [70, 60] }} holdR={<g transform="translate(20 -60) rotate(18)"><path d="M0 70L0 -90" stroke="#F2B632" strokeWidth={22} /><path d="M-11 70L0 104L11 70Z" fill="#F6E0B8" /><path d="M-4 92L0 104L4 92Z" fill="#231a2b" /><rect x={-11} y={-112} width={22} height={24} fill="#E8879A" /></g>} shadow={false} /><g transform="translate(1540 300)"><path d="M0 -500V0" stroke="#8a5a2a" strokeWidth={6} /><Lantern s={1.6} /></g><Glow x={1540} y={400} r={520} o={0.7} flicker /></L></Library>
    </Stage>
  );
};
const List: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const y = [420, 590, 760];
  const wr = (i: number) => R(f, c[0] + 34 + i * 24, 22);
  const done = f > c[3] - 2;
  const px = kf(f, [c[0], ...range(3).flatMap((i) => [c[0] + 34 + i * 24, c[0] + 56 + i * 24])], [500, 430, 1000, 430, 1000, 430, 1000]), py = kf(f, [c[0], c[0] + 56, c[0] + 60, c[0] + 80, c[0] + 84, c[0] + 104], [420, 420, 590, 590, 760, 760]);
  return (
    <Stage z={kf(f, [0, c[1], c[2], dur], [1.12, 1.02, 1.05, 1.12])} y={kf(f, [0, c[1], c[2], dur], [30, 0, -30, -50])}>
      <L d={0}><rect x={-200} y={-200} width={2400} height={1500} fill="#6B412C" />{range(9).map((i) => <path key={i} d={`M-200 ${i * 150 + 20}H2200`} stroke="#573322" strokeWidth={7} />)}<Glow x={1650} y={150} r={1300} o={0.8} flicker /></L>
      <L><g transform="rotate(-1.5 860 540)"><Paper d="M300 130H1420V1010H300Z" fill="#FFF9EA" lift={22} dir={1} /><path d="M410 130V1010" stroke="#F0B0A8" strokeWidth={5} />{range(5).map((i) => <path key={i} d={`M300 ${300 + i * 170}H1420`} stroke="#D8E3EE" strokeWidth={4} />)}
        <T x={870} y={225} size={84} font="hand" fill="#4A2A2E">My debts, smallest first</T>
        {ICE.map(([name, n, col], i) => { const w = wr(i); return <g key={name}><clipPath id={`wr${i}`}><rect x={300} y={y[i] - 90} width={130 + w * 1000} height={170} /></clipPath>{w > 0 ? <g clipPath={`url(#wr${i})`}><circle cx={480} cy={y[i]} r={20} fill={col} /><T x={540} y={y[i]} size={84} font="hand" anchor="start" fill={done && i === 0 ? "#A79C90" : "#33304E"}>{name}</T><T x={1190} y={y[i]} size={92} font="hand" anchor="end" fill={done && i === 0 ? "#A79C90" : "#33304E"}>{n}</T></g> : null}
          {i > 0 && f > c[1] ? <Pop t={c[1] + i * 8} x={1310} y={y[i]}><Paper d={rr(-76, -36, 152, 72, 36)} fill="#2E9A66" lift={6} dir={1} /><circle cx={-76 + 38 + R(f, c[1] + 10 + i * 8, 10) * 76} r={27} fill="#fff" /></Pop> : null}</g>; })}
        {f > c[2] - 4 && !done ? <><rect x={436} y={345} width={790} height={150} rx={26} fill="none" stroke={GOLD} strokeWidth={12} opacity={0.7 + osc(f, 16, 0.3)} /></> : null}
        <Draw d="M450 440Q640 390 820 426T1210 398" t={c[3] - 2} len={10} stroke={RED} w={20} /></g>
        {f > c[2] - 4 && f < c[3] ? <Flow from={[1700, 900]} to={[1230, 430]} arc={190} n={9} v={26} s={1.05} t={c[2] - 4} /> : null}
        <Pop t={c[1] + 26} x={1610} y={675} out={c[2] - 8}><Paper d={rr(-140, -58, 280, 116, 20)} fill="#2E9A66" lift={8} dir={1} /><T size={42} fill="#fff" max={12}>minimum on autopilot</T></Pop>
        {f < c[1] ? <g transform={`translate(${px + 20} ${py + 20 + osc(f, 6, 7)}) rotate(38)`}><Paper d="M-16 -40H16V-420H-16Z" fill="#F2B632" lift={16} dir={1} /><path d="M-16 -40L0 6L16 -40Z" fill="#F6E0B8" /><path d="M-6 -12L0 6L6 -12Z" fill="#231a2b" /><rect x={-16} y={-454} width={32} height={36} fill="#E8879A" /></g> : null}
        {done ? <><Burst x={860} y={420} q={R(f, c[3] + 6, 32)} c="#FFE27A" n={30} s={1.5} /><Tag t={c[3] + 10} x={1540} y={300} size={62} font="head" fill={RED} ink="#fff" r={7}>One down!</Tag></> : null}
      </L><Embers n={16} />
    </Stage>
  );
};

/* ================= 10. goodnight ================= */
const LetGo: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const go = R(f, c[1] - 8, dur - c[1] + 8, (t) => t * t);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1, 1.08, 1.02])} y={kf(f, [0, c[1], dur], [0, 0, -50])}>
      <Alps sky={DUSK} ground={940} sun={[1450, 380]} />
      <L><Paper d="M-300 620Q300 640 800 800T1700 960L2300 990V1500H-300Z" fill="#EDF1FF" lift={22} /><path d={`M560 760Q800 800 ${560 + go * 1300} ${760 + go * 210}`} stroke="#B9C6EE" strokeWidth={20 + go * 80} fill="none" strokeLinecap="round" opacity={0.6} />
        <Star who="ezra" x={420} y={760} s={1.25} feel="happy" talk={f < c[1] + 30} look={0.8} pose={{ l: [18, 8], r: f < c[1] - 8 ? [66, 44] : [96, 10] }} />
        {f < c[1] - 8 ? <Ball x={420 + 152} y={kf(f, [0, 12], [380, 446])} r={34 + 14 * S(f, c[0])} /> : <Ball x={575 + go * 1330} y={kf(go, [0, 0.06, 1], [446, 716, 810])} r={48 + go * 150} rot={go * 1500} />}
        <Glow x={575} y={450} r={280} o={f < c[1] ? 0.5 : 0} c="#fff" />
      </L><Fore c="#2A2350" /><L d={1.5}><Snow n={60} /></L>
    </Stage>
  );
};
const Goodnight: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const on = S(f, c[2] - 2, 12);
  return (
    <Stage z={kf(f, [0, dur], [1.16, 1])} y={kf(f, [0, dur], [40, 0])}>
      <L d={0}><Sky c={NIGHT} /><Stars n={90} /></L><L d={0.1}><Glow x={420} y={200} r={500} c="#BFD0FF" o={0.4} /><Sun x={420} y={200} r={66} c="#F4F1DC" moon /></L>
      <L d={0.22}><Mountain x={300} y={860} w={1100} h={480} c="#2F4080" snow="#8FA2D8" seed="gn1" /><Mountain x={1050} y={860} w={1000} h={400} c="#2F4080" snow="#8FA2D8" seed="gn2" /></L><Haze y={780} c="#7E93D6" o={0.6} />
      <L>{on > 0 ? <><Beam x={1430} y={290} a={180 + osc(f, 240, 16)} o={0.6 * on} w={210} /><Beam x={1430} y={290} a={osc(f, 240, 16)} o={0.5 * on} w={210} /></> : null}
        <Hill y={880} amp={16} c="#8FA2DC" seed="gn3" /><g transform="translate(1430 900)"><Paper d="M-120 0L-78 -520H78L120 0Z" fill="#F2E6D2" lift={16} dir={1} /><path d="M-110 -120L-96 -290H96L110 -120Z" fill={RED} /><path d="M78 -520L120 0H50L34 -520Z" fill="#1a1030" opacity={0.16} /><Paper d={rr(-104, -548, 208, 32, 8)} fill={NAVY} lift={6} dir={1} /><rect x={-58} y={-664} width={116} height={118} fill={mix("#5a6a80", "#FFE9A0", on)} /><path d="M-58 -664V-546M0 -664V-546M58 -664V-546" stroke={NAVY} strokeWidth={9} /><Paper d="M-84 -660L0 -740L84 -660Z" fill={RED} lift={6} dir={1} /><path d="M-34 0V-86Q0 -124 34 -86V0Z" fill="#5B3A2A" /></g>
        <Glow x={1430} y={290} r={520 * on} o={0.9} flicker />
        <Glow x={985} y={800} r={560 * on} o={0.8} flicker />
        <Star who="ezra" x={840} y={985} s={1.35} feel="calm" look={0.5} pose={{ l: [18, 8], r: [f > c[2] - 10 ? 108 : 40, 14] }} holdR={<Lantern s={1.15} lit={on} />} /><Star who="otto" x={560} y={985} s={0.8} feel="happy" look={0.8} bare={false} />
        <g opacity={R(f, c[2] + 34, 14)}><T x={960} y={70} size={34} fill="#C6D4F4">This is education, not personal financial advice.</T></g></L>
      <Fore /><L d={1.5}><Snow n={70} /></L><Embers n={24} />
    </Stage>
  );
};

const film: Film = {
  storm: (p) => <Cuts {...p} shots={[[0, StormOut], [p.c[2] - 26, Doorway], [p.c[5] - 6, Shock]]} />,
  credit: (p) => <Cuts {...p} shots={[[0, Strut], [p.c[1] - 14, SledRide], [p.c[2] - 14, WarmRoom], [p.c[3] - 44, Pile], [p.c[5] - 34, Avalanche]]} />,
  cta: Dig,
  title: Title,
  fireside: (p) => <Cuts {...p} shots={[[0, Fireside], [p.c[2] - 60, PopUp]]} />,
  starter: (p) => <Cuts {...p} shots={[[0, Seesaw], [p.c[1] - 14, Stairs], [p.c[2] - 62, Jar]]} />,
  snowball: (p) => <Cuts {...p} shots={[[0, HandBall], [p.c[1] - 34, LineUp], [p.c[4] + 40, RollOn]]} />,
  maths: (p) => <Cuts {...p} shots={[[0, Board], [p.c[2] - 26, TwoPaths]]} />,
  village: (p) => <Cuts {...p} shots={[[0, Street], [p.c[4] - 62, Welcome], [p.c[5] - 26, Supper]]} />,
  turn: (p) => <Cuts {...p} shots={[[0, Point], [p.c[0] - 14, List]]} />,
  close: (p) => <Cuts {...p} shots={[[0, LetGo], [p.c[2] - 34, Goodnight]]} />,
  thumb: () => (
    <Stage z={1.02}>
      <Alps sky={NIGHT} night ground={980} sun={[1700, 160]} />
      <L><Glow x={1380} y={560} r={900} o={0.5} />
        {range(4).map((k) => range(15).map((i) => <circle key={`${k}${i}`} cx={i * 150 - 60} cy={700 + k * 110 + Math.abs(i - 9) * 16} r={rnd(`th${k}${i}`, 90, 140)} fill={["#8FA2DC", "#B9C6EE", "#DCE6FB", "#fff"][k]} />))}
        {range(9).map((i) => <Bill key={i} x={rnd("tx" + i, 60, 1860)} y={rnd("ty" + i, 700, 990)} r={rnd("tr" + i, -50, 50)} s={1.4} n={DEBTS[i % 3].owed} c={DEBTS[i % 3].c} />)}
        <Star who="young" x={1400} y={1420} s={2.75} feel="wow" look={-0.8} wind={1} pose={{ l: [118, 40], r: [118, 40] }} shadow={false} />
        <Big x={520} y={360} t={-99} size={186} max={9} fill="#FFE27A" world>He owed everyone</Big></L>
      <L d={1.6}><Snow n={60} /></L>
    </Stage>
  ),
};
export default film;
