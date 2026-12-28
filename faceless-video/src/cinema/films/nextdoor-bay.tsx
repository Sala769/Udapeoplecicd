import { useCurrentFrame } from "remotion";
import type { SceneP } from "../Film";
import { Horse } from "../carriage";
import { Lantern, Star } from "../cast";
import { Burst, Glints } from "../cuts";
import { Goat } from "../goat";
import { Boat, Lamp } from "../harbor";
import { Draw, L, Paper, Pop, R, S, Shadow, Stage, T, Tag, at, dark, kf, osc, range, rnd, rr } from "../lib";
import { Embers, Glow, Grade } from "../light";
import { Outfit, Person } from "../people";
import { Bag, Coin, Drift, House, Room, Snow, Window } from "../props";
import { DAY, TEAL } from "./commonsense-bay";
import { GOOD, PLUM, SUN } from "./intelligent-bay";
import { Bay, DUSK, MORNING, NIGHT, RED } from "./psychology-bay";

/** The story half of The Millionaire Next Door: Agnes, her sugar, and a Count who was only a front. */
const agnes: Outfit = { skin: "#EDB99A", hair: "#EDE9E2", style: "bun", top: "#4C8A5E", wear: "coat", extra: "#F2DDA8", legs: "#6B4A3A", shoes: "#8A5A33", glasses: true };
const count: Outfit = { skin: "#EBC0A0", hair: "#2B1C26", style: "part", top: PLUM, wear: "suit", tie: SUN, legs: "#231B33", stache: true };
type FeelA = "happy" | "calm" | "wow" | "smug";
const Agnes: React.FC<{ x: number; y: number; s?: number; mood?: FeelA; look?: number; talk?: boolean; walk?: number; l?: [number, number]; r?: [number, number]; holdL?: React.ReactNode; holdR?: React.ReactNode }> = ({ x, y, s = 1.3, mood = "happy", look = 0.6, talk, walk, l = [18, 20], r = [18, 20], holdL, holdR }) => <Person x={x} y={y} s={s} o={agnes} mood={mood} look={look} talk={talk} pose={{ l, r, walk }} holdL={holdL} holdR={holdR} />;
/** The Count's hat, as wide as a door. */
const BigHat: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => <g transform={at(x, y, s, r)}><Paper d="M-210 0Q-120 34 0 32Q120 34 210 0Q150 60 0 58Q-150 60 -210 0Z" fill="#F4F0E6" lift={8} dir={1} /><path d="M-78 34Q-84 -110 -40 -112Q0 -82 40 -112Q84 -110 78 34Q0 50 -78 34Z" fill="#FFFBF0" /><path d="M-79 -4Q0 18 79 -4V26Q0 44 -79 26Z" fill={RED} /><path d="M60 0Q120 -130 196 -120Q170 -40 78 14Z" fill={SUN} /></g>;
const Bowl: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><Paper d="M-52 -34H52Q48 28 22 30H-22Q-48 28 -52 -34Z" fill="#5C86B8" lift={5} dir={1} /><path d="M-48 -34Q-20 -84 0 -80Q26 -82 48 -34Z" fill="#fff" /></g>;
const GoldBag: React.FC<{ x: number; y: number; s?: number; label?: boolean; glow?: number }> = ({ x, y, s = 1, label, glow = 1 }) => <g transform={at(x, y, s)}>{glow > 0 ? <Glow x={0} y={-90} r={430 * glow} o={0.9} flicker /> : null}<Shadow rx={120} /><Paper d="M-52 -160Q-130 -80 -116 -20Q-110 6 0 6Q110 6 116 -20Q130 -80 52 -160Z" fill="#C98F4E" lift={10} dir={1} /><path d="M-60 -168Q0 -142 60 -168L78 -206Q40 -196 0 -204Q-40 -196 -78 -206Z" fill="#B87C3E" /><path d="M-56 -164Q0 -140 56 -164" stroke={RED} strokeWidth={13} fill="none" />{range(5).map((i) => <Coin key={i} x={-44 + i * 22} y={-206 - (i % 2) * 12} s={0.5} />)}{label ? <g transform="rotate(-5) translate(0 -66)"><Paper d={rr(-94, -40, 188, 84, 8)} fill="#FFF8E6" lift={4} dir={1} /><T y={-12} size={30} font="hand">for the</T><T y={22} size={36} font="hand">lamps</T></g> : null}</g>;
const Fence: React.FC<{ x0: number; n: number; y: number }> = ({ x0, n, y }) => <g>{range(n).map((i) => <path key={i} d={`M${x0 + i * 74} ${y}v-120l26 -28l26 28v120z`} fill="#FFF8EA" stroke="#D9C9A8" strokeWidth={4} />)}<path d={`M${x0 - 20} ${y - 92}H${x0 + n * 74}M${x0 - 20} ${y - 36}H${x0 + n * 74}`} stroke="#E6D8BC" strokeWidth={13} /></g>;

/* ================= 1. the neighbour ================= */
export const SugarFence: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const give = R(f, c[1] - 26, 26);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.0, 1.1, 1.16])} y={kf(f, [0, dur], [0, 14])}>
      <Bay sky={MORNING} quay={870} sun={[960, 210]} />
      <L><House x={280} y={900} s={1.25} wall="#E9D2A8" roof="#A5432F" door={TEAL} lit={0.4} smoke /><House x={1620} y={900} s={0.98} wall="#C9BBA0" roof="#6B5A4A" door="#4C8A5E" lit={0.4} />
        <Star who="young" x={690} y={985} s={1.4} feel="happy" look={0.9} pose={{ l: [20, 20], r: [60 + give * 26, 24] }} holdR={give < 0.95 ? <g transform="translate(0 -20)"><Bowl s={1.1} /></g> : undefined} />
        <Agnes x={1230} y={985} s={1.38} look={-0.9} mood={f > c[1] ? "happy" : "calm"} l={[60 + give * 24, 24]} holdL={give >= 0.95 ? <g transform="translate(0 -20)"><Bowl s={1.1} /></g> : undefined} /><Fence x0={860} n={3} y={1000} />
        {f > c[0] - 6 && f < c[1] - 26 ? <g opacity={0.9}><Glints t={c[0] - 6} at={[[1130, 470], [1340, 520], [1240, 400], [1390, 700]]} s={1.3} /></g> : null}
      </L><Drift kind="petal" c={["#FFB7C5", "#fff"]} n={18} />
    </Stage>
  );
};
export const GoatCart: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const x = kf(f, [c[2] - 30, dur], [330, 1130]), j = Math.abs(osc(f, 7, 9));
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.12])} x={kf(f, [0, dur], [-40, 60])}>
      <Bay sky={DAY} quay={860} sun={[1300, 210]} town={0.7} />
      <L><g transform={`translate(${x} ${1000 - j}) rotate(${osc(f, 9, 1.6)})`}><Shadow y={10} rx={260} /><Agnes x={-10} y={-120} s={1.12} look={0.8} r={[70, 20]} />
        <Paper d="M-230 -200H210L186 -70H-206Z" fill="#A5713F" lift={12} dir={1} /><path d="M-222 -156H202M-214 -112H194" stroke="#7B4A34" strokeWidth={7} /><g transform="translate(-150 -206)"><path d="M-40 0V-60Q-38 -80 -16 -78V-34Q30 -30 34 0Z" fill="#6B3F28" /></g><g transform="translate(120 -206)"><path d="M-40 0V-60Q-38 -80 -16 -78V-34Q30 -30 34 0Z" fill="#8C2743" /></g>
        {[-130, 120].map((w) => <g key={w} transform={`translate(${w} -46) rotate(${x * 1.2})`}><circle r={56} fill="none" stroke="#5A3A2A" strokeWidth={15} /><path d="M-50 0H50M0 -50V50" stroke="#5A3A2A" strokeWidth={9} /></g>)}<path d="M205 -130L420 -150" stroke="#5A3A2A" strokeWidth={12} strokeLinecap="round" /></g>
        <Goat x={x + 540} y={1005} s={0.95} walk={1.5} />
        {range(3).map((i) => { const q = ((f + i * 14) % 42) / 42; return <g key={i} opacity={1 - q} transform={at(x - 215 - i * 30, 930 - q * 190, 0.7 + q * 0.6)}><T size={70} font="hand" fill="#fff">{["squeak!", "clonk!", "eeek!"][i]}</T></g>; })}
        {f < c[3] - 6 ? <Tag t={c[2] - 6} x={1420} y={280} size={52} r={3}>Agnes mends shoes</Tag> : <Tag t={c[3] - 6} x={1420} y={280} size={52} r={-3} fill={SUN}>one coat, one goat</Tag>}
      </L>
    </Stage>
  );
};
/** Every winter: a bag of gold on the quay, and lamps that stay lit. */
export const WinterGold: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = S(f, c[5] - 8, 12), q = S(f, c[7] - 6);
  return (
    <Stage z={kf(f, [0, c[5], dur], [1.0, 1.12, 1.06])} x={kf(f, [0, dur], [-30, 20])}>
      <Bay sky={NIGHT} night ice={1} quay={870} sun={[300, 190]} />
      <L>{[260, 620, 1300, 1660].map((x, i) => <Lamp key={x} x={x} y={930} s={1.05} lit={S(f, c[6] - 10 + i * 6)} />)}{g > 0 ? <GoldBag x={960} y={985} s={1.15 * g} glow={g} /> : null}
        {range(9).map((i) => <g key={i} opacity={0.55} transform={`translate(${1040 + i * 96} ${1010 + (i % 2) * 22})`}><ellipse rx={20} ry={9} fill="#9DB0D8" /></g>)}
        {q > 0 ? <g transform={at(960, 460, q, osc(f, 50, 5))}><Paper d="M-90 -90a90 90 0 1 1 138 77q-36 26 -36 66h-42q0 -64 45 -93a48 48 0 1 0 -67 -48z" fill={SUN} lift={10} dir={1} /><circle cx={-9} cy={104} r={27} fill={SUN} /></g> : null}
        {f > c[8] - 14 ? <Star who="young" x={380} y={1030} s={1.35} feel="wow" look={0.9} pose={{ l: [30, 100], r: [70, 60] }} /> : null}
      </L><L d={1.5}><Snow n={90} /></L><Embers n={12} />
    </Stage>
  );
};

/* ================= 2. the Count ================= */
const Front: React.FC<{ fall?: number }> = ({ fall = 0 }) => (
  <g transform={`translate(0 0) scale(1 ${Math.max(0.04, Math.cos(fall * 1.5))}) `}><Paper d="M-520 0V-380H-430V-470H-310V-380H-150V-540L0 -640L150 -540V-380H310V-470H430V-380H520V0Z" fill="#F0DFF2" lift={16} dir={1} /><path d="M-520 -380H-150M150 -380H520M-520 -200H520" stroke="#C9A8D2" strokeWidth={9} />
    {range(40).map((i) => { const x = -480 + (i % 10) * 106.6, y = -340 + Math.floor(i / 10) * 82; return Math.abs(x) < 90 && y > -190 ? null : <rect key={i} x={x - 20} y={y - 6} width={40} height={52} rx={20} fill="#FFD98A" stroke="#C9A8D2" strokeWidth={5} />; })}
    <path d="M-80 0V-150Q0 -240 80 -150V0Z" fill={PLUM} /><path d="M-150 -540L0 -640L150 -540Z" fill={RED} /><path d="M0 -640V-730" stroke="#7B4A34" strokeWidth={9} /><Paper d="M0 -730L90 -706L0 -680Z" fill={SUN} /></g>
);
export const CountIntro: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const hat = S(f, c[1] - 6, 12);
  return (
    <Stage z={kf(f, [0, c[1], c[2], dur], [1.3, 1.2, 1.0, 1.04])} x={kf(f, [0, c[2], dur], [60, 0, 0])} y={kf(f, [0, c[1], c[2]], [-90, -70, 0])}>
      <Bay sky={DAY} quay={880} sun={[300, 200]} />
      <L><g transform="translate(1130 890) scale(.98)"><Front /></g>{range(6).map((i) => { const q = R(f, c[2] - 24 + i * 6, 34); return q > 0 ? <Horse key={i} x={-700 + q * (1880 + i * 118)} y={975 + (i % 2) * 26} s={0.56} walk={q < 1 ? 2 : 0} plume /> : null; })}
        <Person x={960} y={985} s={1.42} o={count} mood="smug" look={-0.4} pose={{ l: [30, 110], r: [126 + osc(f, 20, 8), 12] }} /><g transform={`translate(960 ${442 - hat * 52 + osc(f, 50, 3)}) scale(${0.45 + hat * 0.85})`}><BigHat /></g>
        {f < c[2] - 10 ? <Tag t={c[0] - 4} x={560} y={330} size={64} font="head" r={-4} fill={SUN}>Count Valdemar!</Tag> : null}
        {f > c[3] - 4 ? <Tag t={c[3] - 4} x={1560} y={250} size={50} r={3}>40 windows</Tag> : null}<Glints t={c[0]} at={[[760, 380], [1180, 400], [1400, 480], [1620, 620]]} s={1.2} />
      </L>
    </Stage>
  );
};
const Boot: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; shine?: number }> = ({ x, y, s = 1, r = 0, c = "#5A2F28", shine = 0 }) => <g transform={at(x, y, s, r)}><Paper d="M-56 0V-150Q-54 -168 -30 -166H14Q28 -166 26 -148V-64Q84 -56 90 0Z" fill={c} lift={6} dir={1} /><rect x={-60} y={-10} width={154} height={16} rx={6} fill="#231B26" /><path d="M-36 -140V-50" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.15 + shine * 0.7} /></g>;
export const Boots: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const m = Math.min(12, 1 + Math.floor(R(f, 0, c[5] - 10, (t) => t) * 11.9));
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.14])}>
      <Room wall="#6B4A78" floor="#4A3148" y={860}><Window x={300} y={330} w={300} h={320} sky={["#8FD0E4", "#F2C28A", "#8FA2D8"][Math.floor(m / 4) % 3]} /></Room>
      <L><g transform="translate(700 230)"><Paper d={rr(-130, -100, 260, 200, 12)} fill="#FFF8E6" lift={8} dir={1} /><rect x={-130} y={-100} width={260} height={50} rx={10} fill={RED} /><T y={-74} size={32} fill="#fff">month</T><T y={34} size={120} font="head">{m}</T></g>
        {range(22).map((i) => { const row = i < 7 ? 0 : i < 13 ? 1 : i < 18 ? 2 : 3, k = i - [0, 7, 13, 18][row]; return i < 4 + m * 1.6 ? <Boot key={i} x={1130 + k * 104 + row * 52} y={960 - row * 128} s={0.84} c={["#5A2F28", "#2F2A4A", "#7A3A2A"][i % 3]} shine={0.6} r={rnd("bt" + i, -5, 5)} /> : null; })}
        <Star who="young" x={600} y={1000} s={1.5} feel={f > c[5] - 6 ? "sad" : "grit"} look={0.8} pose={{ l: [70, 60], r: [66 + osc(f, 9, 12), 50] }} holdL={<g transform="translate(40 40)"><Boot x={0} y={0} s={0.8} r={-20} shine={1} /></g>} holdR={<Paper d={rr(-40, -16, 80, 34, 10)} fill={SUN} />} />
        {f > c[5] - 6 ? <Tag t={c[5] - 6} x={1360} y={270} size={56} font="head" r={3} fill="#FFF3D6">What I learned: boots</Tag> : null}<Glints at={[[1200, 850], [1500, 740], [1420, 620]]} /></L>
    </Stage>
  );
};
export const Topple: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const fall = R(f, c[7] - 4, 26, (t) => t * t);
  return (
    <Stage z={kf(f, [0, c[7], c[8], dur], [1.02, 1.06, 1.14, 1.2])} x={kf(f, [0, dur], [-20, 40])} y={fall >= 1 ? osc(f, 4, 10 * Math.max(0, 1 - (f - c[7] - 22) / 14)) : 0}>
      <Bay sky={["#5A6788", "#A8B2C4", "#E9D8C0"]} quay={880} sun={[1500, 240]} />
      <L>
        {fall > 0.3 ? <g><path d="M700 890L860 560M1560 890L1400 560M860 560H1400" stroke="#8A5A3B" strokeWidth={22} strokeLinecap="round" fill="none" />{range(26).map((i) => <g key={i} transform={at(1130 + rnd("vx" + i, -330, 330), 890 - rnd("vy" + i, 0, 190) * (1 - Math.abs(rnd("vx" + i, -1, 1)) * 0.5), 0.8, rnd("vr" + i, -50, 50))}><Paper d={rr(-62, -42, 124, 84, 6)} fill="#FFF8E6" lift={4} dir={1} /><rect x={-62} y={-42} width={124} height={20} rx={5} fill={RED} /><T y={10} size={36} font="head">owed</T></g>)}</g> : null}
        <g transform={`translate(1130 ${890 + fall * 60})`}>{fall < 1 ? <Front fall={fall} /> : <g transform="translate(0 10) scale(1 .07)"><Front /></g>}</g>
        {fall > 0.9 ? <Burst x={1130} y={900} q={R(f, c[7] + 20, 34)} c="#D9C9B0" n={26} s={2} /> : null}
        <Star who="young" x={390} y={1010} s={1.45} feel={f > c[7] ? "wow" : "worry"} look={0.9} wind={f > c[7] - 30 ? 1 : 0} pose={f > c[7] ? { l: [120, 60], r: [120, 60] } : { l: [30, 60], r: [60, 80] }} />
        {f < c[7] - 4 && f > c[6] - 20 ? <g transform={`translate(${1500 + (f - c[6] + 20) * 9} ${1030}) scale(.8)`}><Person x={0} y={0} s={1.2} o={count} mood="worry" look={0.9} pose={{ walk: 2.6, l: [30, 40], r: [30, 40] }} holdR={<Bag s={0.8} />} /><BigHat y={-470} s={0.9} /></g> : null}
        <g stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.6}>{range(5).map((i) => { const x = ((f * 26 + i * 520) % 2600) - 400; return <path key={i} d={`M${x} ${250 + i * 120}h210q46 0 40 -34`} />; })}</g>
      </L>
    </Stage>
  );
};
/** He wonders, and Agnes walks past behind him with something heavy. */
export const ThenWho: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const x = kf(f, [0, dur], [1980, 960]);
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.14])}>
      <Bay sky={DUSK} quay={860} sun={[1450, 240]} />
      <L><g transform={`translate(${x} ${930 - Math.abs(osc(f, 13, 6))})`}><Agnes x={0} y={0} s={1.05} look={-0.8} walk={1} l={[50, 40]} r={[50, 40]} /><g transform="translate(0 -60) scale(.75)"><GoldBag x={0} y={0} glow={0.5} /></g></g>
        <Star who="young" x={560} y={1030} s={1.66} feel="worry" look={-0.6} pose={{ l: [30, 60], r: [40, 118] }} /><g transform="translate(250 330)"><Lantern s={0} lit={0} /></g>
        <Pop t={c[9] - 8} x={330} y={330}><T size={230} font="head" fill="#fff">?</T></Pop></L>
    </Stage>
  );
};

/* ================= 3. four little things to borrow ================= */
export const Borrow: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const col = [RED, TEAL, "#7C52D9", "#E0932A"], names = ["Like", "Comment", "Share", "Subscribe"], last = c[4];
  const ic = [<path key="l" d="M-40 -6H-16L4 -48Q26 -46 20 -10H44Q58 -4 50 38Q46 46 36 46H-16V-2H-20V46H-40Z" fill="#fff" />, <path key="c" d="M-46 -38H46V24H-6L-30 46V24H-46Z" fill="#fff" />, <path key="s" d="M4 -44L54 -4L4 36V12Q-34 10 -50 42Q-50 -16 4 -20Z" fill="#fff" />, <g key="b" fill="#fff"><path d="M-40 28Q-28 14 -28 -10Q-28 -44 0 -44Q28 -44 28 -10Q28 14 40 28Z" /><path d="M-12 34Q0 50 12 34Z" /></g>];
  const kn = f > c[0] - 6 && f < c[0] + 16 ? Math.abs(osc(f, 7, 14)) : 0;
  return (
    <Stage z={kf(f, [0, dur], [1.05, 1.0])}>
      <Bay sky={MORNING} quay={880} sun={[960, 190]} />
      <L><Agnes x={300} y={1000} s={1.46} look={0.9} talk={f < c[1]} r={[86 - kn, 40]} l={[24, 40]} />
        <Paper d={rr(520, 800, 1300, 40, 12)} fill="#FFF8EA" lift={12} dir={1} />{range(17).map((i) => <path key={i} d={`M${540 + i * 76} 1080V850l26 -24l26 24V1080z`} fill="#FFF8EA" stroke="#D9C9A8" strokeWidth={4} />)}
        {ic.map((k, i) => { const t = c[i + 1] - 7, e = S(f, t, 11), big = i === 3, x = [680, 965, 1250, 1580][i], n = big ? 1.34 : 1; return e <= 0 ? null : <g key={i} transform={`translate(${x} ${800 - (1 - Math.min(1, e)) * 320 - (f > last + 14 ? Math.abs(osc(f + i * 7, 26, 14)) : 0)}) scale(${n * Math.min(1.1, e)}) rotate(${big && f > last ? osc(f, 5, 4) : 0})`}>
          <Paper d="M-116 -10V-190Q-116 -214 -92 -216H92Q116 -214 116 -190V-10Q116 6 96 6H-96Q-116 6 -116 -10Z" fill={col[i]} lift={12} dir={1} /><rect x={-126} y={-246} width={252} height={42} rx={12} fill={dark(col[i], 0.18)} /><circle cy={-256} r={18} fill={dark(col[i], 0.18)} /><g transform="translate(0 -136) scale(1.15)">{k}</g><Paper d={rr(-104, -66, 208, 54, 8)} fill="#FFF9EA" lift={3} dir={1} /><T y={-37} size={40} font="head" fill="#33264F">{names[i]}</T></g>; })}
        <Burst x={1580} y={640} q={R(f, last, 28)} c="#FFE27A" n={26} s={1.8} /></L>
      {f > last ? <Drift kind="petal" c={["#F2C14A", RED, "#8FD0E4", "#fff"]} n={32} /> : null}
    </Stage>
  );
};

/* ================= 4. the bag on the table ================= */
const Kitchen: React.FC<{ children?: React.ReactNode }> = ({ children }) => <><Room wall="#7A6A58" floor="#5A4032" y={870}><Window x={330} y={330} w={300} h={320} sky="#1B2550"><circle cx={90} cy={90} r={34} fill="#F4EBCB" /></Window><g transform="translate(1560 260)"><rect x={-190} y={0} width={380} height={16} fill="#5A4032" />{range(5).map((i) => <Boot key={i} x={-150 + i * 76} y={0} s={0.42} c={["#5A2F28", "#2F2A4A", "#8C2743", "#4C8A5E", "#7A3A2A"][i]} />)}</g></Room><L>{children}</L></>;
const Plank: React.FC<{ y?: number }> = ({ y = 800 }) => <g><Paper d={rr(420, y, 1100, 48, 12)} fill="#A5653F" lift={14} dir={1} /><path d={`M500 ${y + 48}V1300M1440 ${y + 48}V1300`} stroke="#7B4A34" strokeWidth={40} /></g>;
export const OpenDoor: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const x = kf(f, [0, c[0] + 10], [-160, 210]);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.0, 1.1, 1.3])} x={kf(f, [0, c[1], dur], [-40, 20, 40])} y={kf(f, [0, c[1], dur], [0, 10, 60])}>
      <Kitchen><Star who="young" x={x} y={1000} s={1.45} feel={f > c[1] - 6 ? "wow" : "happy"} look={0.9} pose={{ l: [30, 40], r: [f > c[1] ? 30 : 60, 40], walk: f < c[0] + 10 ? 1.2 : 0 }} holdR={f > c[1] + 4 ? undefined : <g transform="translate(0 -14)"><Bowl /></g>} />{f > c[1] + 4 ? <g transform={`translate(330 ${Math.min(980, 760 + (f - c[1]) * 16)}) rotate(${Math.min(120, (f - c[1]) * 8)})`}><Bowl /></g> : null}
        <Plank /><GoldBag x={1000} y={800} s={1.5} label glow={0.7 + 0.5 * R(f, c[1] - 6, 16)} /><Glints t={c[1]} at={[[860, 560], [1160, 520], [1010, 420]]} s={1.3} /></Kitchen>
    </Stage>
  );
};
export const ItWasYou: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const calm = f > c[3] + 24;
  return (
    <Stage z={kf(f, [0, c[3], c[3] + 10, dur], [1.02, 1.04, 1.12, 1.16])}>
      <Kitchen><Star who="young" x={470} y={1020} s={1.62} feel={calm ? "worry" : "wow"} look={0.9} talk={!calm} pose={calm ? { l: [30, 40], r: [30, 40] } : { l: [120, 40], r: [92, 10] }} />
        <GoldBag x={960} y={800} s={1.05} label glow={0.8} /><Agnes x={1420} y={1010} s={1.55} mood={calm ? "smug" : "calm"} look={-0.8} talk={calm} l={calm ? [70, 60] : [40, 100]} r={[40, 100]} /><Plank y={830} />
        {calm ? <Tag t={c[3] + 26} x={1000} y={250} size={56} font="hand" r={-3}>sit down, dear</Tag> : null}</Kitchen>
    </Stage>
  );
};
export const GreenBook: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const rows: [string, string, string, number][] = [["came in", "9", TEAL, c[5]], ["went out", "6", RED, c[6]], ["kept", "3", GOOD, c[7]]];
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.14])} x={kf(f, [0, dur], [-40, 30])}>
      <L d={0}><rect x={-200} y={-200} width={2400} height={1500} fill="#7A4E36" />{range(9).map((i) => <path key={i} d={`M-200 ${i * 150 + 20}H2200`} stroke="#5E3A28" strokeWidth={7} />)}<Glow x={1600} y={120} r={1300} o={0.75} flicker /></L>
      <L><g transform="translate(960 500) rotate(-2)"><Paper d={rr(-740, -400, 1480, 800, 26)} fill="#3E7A52" lift={24} dir={1} /><Paper d="M-700 -366Q-340 -400 0 -366V366Q-340 334 -700 366Z" fill="#FFFBEF" lift={4} /><Paper d="M700 -366Q340 -400 0 -366V366Q340 334 700 366Z" fill="#FFF6E0" lift={4} /><path d="M0 -366V366" stroke="#D9C9A0" strokeWidth={7} />
        {range(11).map((r) => <g key={r} opacity={R(f, c[4] - 16 + r * 4, 6)}><T x={-650} y={-300 + r * 60} size={34} font="hand" anchor="start" fill="#8A7A68">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][r % 7]}</T><path d={`M-540 ${-296 + r * 60}q40 -14 80 0t80 0t${50 + (r * 37) % 70} 0`} stroke="#6A7FA8" strokeWidth={6} fill="none" /><T x={-90} y={-300 + r * 60} size={42} font="hand" fill={GOOD}>{`+${1 + (r * 5) % 4}`}</T></g>)}
        {rows.map(([a, b, col, t], i) => <g key={a} opacity={R(f, t - 6, 8)}><T x={90} y={-210 + i * 170} size={84} font="hand" anchor="start" fill={col}>{a}</T><T x={620} y={-210 + i * 170} size={118} font="hand" anchor="end" fill={col}>{b}</T></g>)}{f > c[7] ? <Draw d="M86 224Q330 260 640 214" t={c[7] + 6} len={12} stroke={SUN} w={18} /> : null}<T x={350} y={310} size={40} font="hand" fill="#8A7A68">30 years, one line a day</T></g></L><Embers n={12} />
    </Stage>
  );
};
export const SheOwned: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])}>
      <Bay sky={MORNING} quay={800} sun={[960, 180]} town={0.7} />
      <L><Paper d="M960 870H2300V1300H960Z" fill={f > c[10] - 6 ? SUN : "#A9836E"} /><path d="M960 870H2300M960 950H2300M960 1030H2300M1160 870V950M1400 950V1030M1600 870V950M1800 950V1030" stroke="#7B5A48" strokeWidth={6} />
        {range(3).map((i) => <Pop key={i} t={c[8] - 6 + i * 6} x={260 + i * 260} y={690}><Boat x={0} y={0} s={0.62} c={["#A5432F", "#4C8A5E", "#3E86C8"][i]} sail="#FFF3DC" /></Pop>)}
        <Pop t={c[9] - 6} x={1180} y={860}><Shadow rx={150} /><Paper d="M-150 0V-150Q-150 -270 0 -270Q150 -270 150 -150V0Z" fill="#B9654A" lift={12} dir={1} /><path d="M-80 0V-90Q-80 -160 0 -160Q80 -160 80 -90V0Z" fill="#3A2430" /><path d="M-50 0Q-60 -60 -20 -84Q-14 -40 0 -100Q24 -60 34 -80Q60 -40 50 0Z" fill="#F2873A" /><path d="M-26 0Q-24 -40 0 -54Q26 -36 26 0Z" fill="#FFD36B" /></Pop>
        <Agnes x={960} y={1010} s={1.24} mood="smug" look={0} l={[30, 100]} r={[30, 100]} />
        <Tag t={c[8]} x={420} y={300} size={50} r={-3}>3 boats</Tag><Tag t={c[9]} x={1180} y={480} size={50} r={2}>the oven</Tag><Tag t={c[10]} x={1610} y={740} size={56} font="head" fill={SUN} r={-3}>half the quay</Tag></L>
    </Stage>
  );
};
export const WhatDidYouKeep: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const sad = f > c[12] - 30;
  return (
    <Stage z={kf(f, [0, c[11], dur], [1.02, 1.08, 1.22])} x={kf(f, [0, c[12], dur], [40, -20, -120])}>
      <Kitchen><Agnes x={1420} y={1010} s={1.5} mood="calm" look={-0.8} talk={f < c[12] - 30} l={[70, 60]} /><Star who="young" x={560} y={1020} s={1.6} feel={sad ? "sad" : "calm"} look={sad ? 0.2 : 0.9} pose={{ l: [30, 60], r: [30, 60] }} /><g transform={`translate(${sad ? 700 : 558} ${sad ? 790 : 385}) rotate(${sad ? 14 : 0})`}><BigHat s={1.05} /></g>
        <Tag t={c[11] + 6} x={990} y={215} size={58} font="hand" r={-2} out={c[12] - 4}>What did you keep?</Tag>{f > c[12] - 4 ? <Tag t={c[12] - 4} x={1080} y={300} size={62} font="head" fill={RED} ink="#fff" r={4} sub="and nothing else">1 hat</Tag> : null}</Kitchen>
    </Stage>
  );
};
export const TeaTime: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const tea = f > c[14] - 10;
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])}>
      <Room wall="#8A7A62" floor="#5A4032" y={870}><Window x={960} y={320} w={440} h={340} sky={f > c[13] + 30 ? "#8FD0E4" : "#2C3E7A"} /></Room>
      <L><Glow x={960} y={620} r={900} o={0.4} flicker /><Star who="young" x={560} y={990} s={1.45} feel={tea ? "wow" : "happy"} look={0.7} pose={{ l: [40, 60], r: tea ? [70, 110] : [60 + osc(f, 12, 6), 50] }} holdR={tea ? <g transform="scale(.9)"><Paper d="M-34 -30H34V20Q30 34 0 34Q-30 34 -34 20Z" fill="#fff" lift={4} dir={1} /><ellipse cy={-28} rx={32} ry={7} fill="#6E8A3E" /></g> : <path d="M0 14L24 -54" stroke={SUN} strokeWidth={12} strokeLinecap="round" />} />
        <Agnes x={1370} y={985} s={1.42} look={-0.7} mood="smug" l={[50, 70]} r={[40, 60]} /><Plank y={810} />
        <g transform="translate(720 808)"><path d="M-110 0L-90 -34Q-40 -48 0 -34Q40 -48 90 -34L110 0Z" fill="#FFFBEF" stroke={RED} strokeWidth={9} strokeLinejoin="round" /></g><g transform="translate(1160 808)"><path d="M-110 0L-90 -34Q-40 -48 0 -34Q40 -48 90 -34L110 0Z" fill="#FFFBEF" stroke="#3E7A52" strokeWidth={9} strokeLinejoin="round" /></g>
        <g transform="translate(940 806)"><Paper d="M-70 0Q-92 -90 0 -96Q92 -90 70 0Z" fill="#E9D2A8" lift={6} dir={1} /><path d="M66 -56Q120 -80 124 -100" stroke="#E9D2A8" strokeWidth={18} fill="none" strokeLinecap="round" /><circle cy={-104} r={12} fill={RED} />{range(3).map((i) => { const q = (f / 60 + i / 3) % 1; return <path key={i} d="M0 0q18 -20 0 -40q-18 -20 0 -40" transform={`translate(${-20 + i * 22} ${-124 - q * 70})`} stroke="#B9D08A" strokeWidth={9} fill="none" strokeLinecap="round" opacity={(1 - q) * 0.7} />; })}</g>
        {f > c[13] - 6 && !tea ? <Tag t={c[13] - 6} x={560} y={230} size={52} font="head" r={-3}>one line a day</Tag> : null}{tea ? <Tag t={c[14] - 10} x={1380} y={230} size={52} font="head" fill="#C9DE9A" r={3}>terrible tea</Tag> : null}</L>
    </Stage>
  );
};
export const KeptMore: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const lit = S(f, c[17] - 2, 12);
  const pile = (x: number, n: number, t: number) => range(n).map((i) => { const e = R(f, t - 6 + i * 1.4, 10); return e > 0 ? <Coin key={i} x={x - 80 + (i % 5) * 40 + (Math.floor(i / 5) % 2) * 14} y={905 - Math.floor(i / 5) * 34 - (1 - e) * 340} s={0.86} /> : null; });
  return (
    <Stage z={kf(f, [0, c[17], dur], [1.02, 1.04, 1.12])} x={kf(f, [0, c[17], dur], [-60, 0, 50])}>
      <Bay sky={f > c[17] - 20 ? DUSK : MORNING} quay={840} sun={[960, 230]} />
      <L><Glow x={420} y={760} r={560 * lit} o={0.8} flicker /><Star who="young" x={330} y={1015} s={1.45} feel={f > c[17] - 6 ? "joy" : "happy"} look={0.9} pose={{ l: [30, 20], r: f > c[17] - 6 ? [136, 10] : [60, 20] }} holdL={<Lantern s={0.95} lit={lit} />} />
        {pile(760, 5, c[15])}{pile(1080, 20, c[16])}{f > c[17] - 10 ? <g transform={at(1530, 880 + osc(f, 50, 6), S(f, c[17] - 10, 14))}><Boat x={0} y={0} s={1.05} c={RED} sail="#FFF3DC" /></g> : null}
        <Tag t={c[15]} x={760} y={680} size={50} font="head">5</Tag><Tag t={c[16]} x={1080} y={600} size={56} font="head" r={3}>20</Tag><Burst x={1530} y={640} q={R(f, c[17], 32)} c="#FFE27A" n={28} s={1.8} /></L><Embers n={18} />
    </Stage>
  );
};

/* ================= 5. nobody knows ================= */
export const StillThere: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = S(f, c[1] - 10, 12), wink = f > c[3] - 8;
  return (
    <Stage z={kf(f, [0, c[1], c[3], dur], [1.0, 1.06, 1.14, 1.2])} x={kf(f, [0, c[3], dur], [30, 0, -40])}>
      <Bay sky={NIGHT} night ice={1} quay={870} sun={[1500, 190]} />
      <L>{[180, 1180, 1720].map((x, i) => <Lamp key={x} x={x} y={930} s={1.05} lit={S(f, c[1] + 10 + i * 6)} />)}{g > 0 ? <GoldBag x={1430} y={990} s={1.05 * g} glow={g} /> : null}
        {range(7).map((i) => <ellipse key={i} cx={760 + i * 86} cy={1018 + (i % 2) * 20} rx={22} ry={9} fill="#8FA2CE" opacity={0.7} />)}
        <Star who="ezra" x={560} y={1025} s={1.55} feel={wink ? "smug" : "calm"} look={wink ? -0.9 : 0.7} talk={f < dur - 14} pose={{ l: [20, 14], r: wink ? [40, 116] : [20, 20] }} />
        {wink ? <Pop t={c[3] - 8} x={880} y={420}><T size={100} font="hand" fill="#fff">shhh...</T></Pop> : null}</L>
      <L d={1.5}><Snow n={90} /></L>
    </Stage>
  );
};
export const HatThumb: React.FC = () => (
  <Stage z={1.02}><Bay sky={NIGHT} night quay={940} sun={[1720, 180]} /><L><Glow x={960} y={760} r={700} o={0.9} /><Star who="young" x={420} y={1340} s={2.2} feel="wow" look={0.9} pose={{ l: [110, 60], r: [70, 100] }} shadow={false} /><Agnes x={1500} y={1330} s={2.3} mood="smug" look={-0.8} l={[50, 80]} r={[40, 60]} /><GoldBag x={960} y={1050} s={1.75} /></L><Grade c="#2A2F70" o={0.1} /></Stage>
);
