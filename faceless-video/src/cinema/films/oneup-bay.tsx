import { useCurrentFrame } from "remotion";
import type { SceneP } from "../Film";
import { Lantern, Star } from "../cast";
import { Burst, Glints } from "../cuts";
import { Water } from "../harbor";
import { Draw, L, Paper, Pop, R, S, Shadow, Stage, T, Tag, at, dark, kf, light, osc, range, rnd, rr } from "../lib";
import { Embers, Glow, Grade } from "../light";
import { Outfit, Person } from "../people";
import { Bag, Drift, Flow, Hill, House, Room, Shop, Sky, Stack, Sun, Window } from "../props";
import { DAY, Finch, TEAL } from "./commonsense-bay";
import { GOOD, PLUM, SUN } from "./intelligent-bay";
import { shopper, suit } from "./one-up-street";
import { Bay, DUSK, MORNING, NIGHT, RED } from "./psychology-bay";
import { Hat, Pot } from "./simple-bay";

/** The story half of One Up On Wall Street: a crate of invisible fish, and Pearl's dumplings. */
const pearl: Outfit = { skin: "#E9B690", hair: "#2B1C26", style: "bun", top: "#C2577E", wear: "dress", extra: "#FFF6E3" };
const ICE = "#BFF0FF";
/** A fish that is not there: a dotted outline, which fills with colour as `real` goes from 0 to 1. */
const Ghost: React.FC<{ x: number; y: number; s?: number; r?: number; real?: number; c?: string; o?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, real = 0, c = "#FFC46B", o = 1, children }) => {
  const f = useCurrentFrame();
  const body = "M-110 0Q-70 -84 16 -76Q84 -66 110 -8L176 -66Q160 0 176 62L110 14Q80 72 12 76Q-70 82 -110 0Z";
  return (
    <g transform={at(x, y, s, r)} opacity={o}>
      {real > 0 ? <g opacity={real}><Paper d={body} fill={c} lift={10} dir={1} /><path d="M-6 -76Q30 -120 74 -92L56 -58Z" fill={dark(c, 0.15)} /></g> : null}
      <path d={body} fill={ICE} fillOpacity={0.14 * (1 - real)} stroke={real > 0.5 ? dark(c, 0.3) : ICE} strokeWidth={real > 0.5 ? 0 : 7} strokeDasharray="18 15" strokeDashoffset={-f * 0.6} strokeLinecap="round" />
      <circle cx={-62} cy={-16} r={13} fill={real > 0.5 ? "#fff" : "none"} stroke={real > 0.5 ? "none" : ICE} strokeWidth={6} /><circle cx={-64} cy={-15} r={6} fill={real > 0.5 ? "#231B33" : ICE} />
      {children}
    </g>
  );
};
/** The crate, seen from the front. `lid` opens it. */
const Box: React.FC<{ x: number; y: number; s?: number; lid?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, lid = 0, r = 0, children }) => (
  <g transform={at(x, y, s, r)}><Shadow rx={230} /><path d="M-200 -200H200V-150H-200Z" fill="#3A2430" />{children}
    <Paper d={rr(-210, -186, 420, 186, 10)} fill="#C48A50" lift={12} dir={1} /><path d="M-210 -124H210M-210 -62H210" stroke="#8A5A33" strokeWidth={7} /><rect x={-210} y={-186} width={34} height={186} fill="#A5713F" /><rect x={176} y={-186} width={34} height={186} fill="#A5713F" />
    <g transform="rotate(-3)"><Paper d={rr(-140, -140, 280, 96, 8)} fill="#FFF3D6" lift={4} dir={1} /><T y={-110} size={40} font="head">FRESH FISH</T><T y={-68} size={28}>(invisible)</T></g>
    <g transform={`translate(-210 -190) rotate(${-lid * 112})`}><Paper d={rr(0, -30, 424, 32, 8)} fill="#D9A06C" lift={6} dir={1} /></g></g>
);
/** Pearl's dumpling stall. */
const Stall: React.FC<{ x: number; y: number; s?: number; glow?: number; who?: boolean; mini?: boolean }> = ({ x, y, s = 1, glow = 0, who = true, mini }) => {
  const f = useCurrentFrame();
  return (
    <g transform={at(x, y, s)}><Shadow rx={330} />{glow > 0 ? <Glow x={0} y={-260} r={620 * glow} o={0.8} flicker /> : null}
      <path d="M-280 -40V-470M280 -40V-470" stroke="#7B4A34" strokeWidth={26} />{who ? <Person x={-70} y={10} s={1.05} o={pearl} mood="happy" look={0.6} pose={{ l: [30, 80], r: [60, 60 + osc(f, 30, 16)] }} /> : null}
      <g transform="translate(150 -150)"><Pot x={0} y={0} s={0.8} fire={false} /></g>
      <Paper d={rr(-310, -200, 620, 200, 12)} fill="#A5563F" lift={14} dir={1} /><rect x={-326} y={-216} width={652} height={34} rx={10} fill="#7B4A34" />
      {range(9).map((i) => <g key={i} transform={`translate(${-262 + (i % 5) * 44 + (i > 4 ? 22 : 0)} ${-222 - (i > 4 ? 28 : 0)})`}><path d="M-26 4Q-24 -30 0 -34Q24 -30 26 4Z" fill="#FFF4DC" stroke="#D9C39A" strokeWidth={3} /><path d="M-10 -26l6 12M0 -32v16M10 -26l-6 12" stroke="#D9C39A" strokeWidth={3} /></g>)}
      {mini ? null : <><Paper d={rr(-190, -150, 380, 104, 14)} fill="#FFF3D6" lift={5} dir={1} /><T y={-96} size={62} font="head" fill={RED}>{"Pearl's"}</T></>}
      {range(8).map((i) => <Paper key={i} d={`M${-344 + i * 86} -520h86l${i > 3 ? 6 : -6} 96q-43 34 -${86} 0z`} fill={i % 2 ? "#FFF6E3" : RED} lift={5} dir={1} />)}<rect x={-350} y={-536} width={700} height={26} rx={8} fill="#7B4A34" /></g>
  );
};
const Queue: React.FC<{ x: number; y: number; n: number; gap?: number; s?: number; mood?: "happy" | "wow"; from?: number }> = ({ x, y, n, gap = 132, s = 0.98, mood = "happy", from = 0 }) => <>{range(n).map((i) => <Person key={i} x={x + i * gap} y={y + (i % 2) * 10} s={s} o={shopper(i + from)} mood={mood} look={-0.8} pose={{ l: [18, 30], r: [16, 20 + (i % 3) * 30] }} id={"pq" + i + from} />)}</>;

/* ================= 1. the crate ================= */
export const OpenCrate: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const lid = S(f, 6, 12);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.12, 1.04, 1.16])} x={kf(f, [0, dur], [-30, 40])}>
      <Bay sky={DUSK} quay={870} sun={[420, 260]} />
      <L><Glow x={1180} y={620} r={620 * lid} c={ICE} o={0.55} />
        <Star who="young" x={600} y={1000} s={1.62} feel={f > c[1] + 50 ? "joy" : "smug"} look={0.9} pose={{ l: [30, 100], r: [86 + osc(f, 40, 6), 24] }} />
        <Box x={1230} y={990} s={1.36} lid={lid}>{range(5).map((i) => { const e = S(f, c[0] - 8 + i * 5); return e > 0 ? <Ghost key={i} x={-120 + (i % 3) * 120 + osc(f, 60 + i * 9, 14, i / 4)} y={-190 - e * (70 + (i % 2) * 110 + (i > 2 ? 90 : 0)) + osc(f, 50, 10, i / 3)} s={0.5} r={osc(f, 70, 8, i / 5)} /> : null; })}</Box>
        {f > c[1] ? <Tag t={c[1]} x={1480} y={300} size={60} font="head" r={4} fill="#FFF3D6">Contents: 0</Tag> : null}
      </L><Drift kind="dust" c={[ICE, "#fff"]} n={26} />
    </Stage>
  );
};
/** Behind the harbour wall, at night. */
export const Whisper: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const face = (t: number, x: number, y: number, name: string, hat: React.ReactNode) => <Pop t={t} x={x} y={y}><Paper d="M-120 0a120 120 0 1 0 240 0a120 120 0 1 0 -240 0z" fill="#F4EEDC" lift={10} dir={1} /><path d="M-62 96Q-66 20 0 16Q66 20 62 96Q0 128 -62 96Z" fill="#3B4270" /><circle cy={-22} r={42} fill="#3B4270" />{hat}<T y={168} size={44} fill="#fff" font="head">{name}</T></Pop>;
  return (
    <Stage z={kf(f, [0, c[5], dur], [1.02, 1.12, 1.2])} y={kf(f, [0, dur], [0, 24])} x={kf(f, [0, dur], [20, -20])}>
      <Bay sky={NIGHT} night quay={890} sun={[260, 190]} />
      <L><Paper d="M-300 1300V560H760V1300Z" fill="#4A4A72" lift={18} /><g stroke="#33335A" strokeWidth={7} fill="none">{range(8).map((r) => <path key={r} d={`M-300 ${640 + r * 80}H760M${-200 + (r % 2) * 90} ${560 + r * 80}v80M${20 + (r % 2) * 90} ${560 + r * 80}v80M${240 + (r % 2) * 90} ${560 + r * 80}v80M${460 + (r % 2) * 90} ${560 + r * 80}v80M${660 + (r % 2) * 60} ${560 + r * 80}v80`} />)}</g><Paper d={rr(-300, 530, 1090, 46, 10)} fill="#6B6B98" lift={8} dir={1} />
        <Star who="young" x={960} y={1010} s={1.5} feel={f > c[5] - 10 ? "wow" : "calm"} look={-0.9} pose={{ l: [24, 60], r: f > c[5] - 10 ? [50, 110] : [20, 20] }} />
        <Finch x={620 + osc(f, 60, 6)} y={1015} s={1.5} feel="smug" look={0.9} talk l={[20, 20]} r={[66, 104]} />
        <Pop t={c[2] - 6} x={1270} y={440} out={c[3] - 8}><T size={120} font="hand" fill={ICE}>psst...</T></Pop>
        {face(c[3] - 4, 1310, 250, "his cousin", <path d="M-60 -40Q-50 -86 0 -88Q50 -86 60 -40Z" fill="#7A3F8F" />)}{face(c[4] - 4, 1660, 400, "a captain", <path d="M-56 -46H56L70 -90H-70Z" fill="#fff" stroke="#27385F" strokeWidth={10} />)}
        <Draw d="M840 350Q1000 240 1170 250" t={c[3] - 10} len={14} stroke={ICE} w={9} dash /><Draw d="M1436 270Q1500 290 1540 340" t={c[4] - 10} len={12} stroke={ICE} w={9} dash />
        {f > c[5] - 4 ? <Tag t={c[5] - 4} x={1500} y={760} size={76} font="head" fill={RED} ink="#fff" r={-5}>Hurry!</Tag> : null}
        <g transform="translate(1150 640)"><Lantern s={0} lit={0} /></g></L><Grade c="#2A2F70" o={0.18} />
    </Stage>
  );
};
export const Certificate: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const d = S(f, c[7] - 14, 14);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])}>
      <Bay sky={NIGHT} night quay={890} sun={[260, 190]} />
      <L><Star who="young" x={360} y={1010} s={1.45} feel="joy" look={0.9} pose={{ l: [30, 40], r: [84, 20] }} /><Finch x={1620} y={1010} s={1.45} feel="joy" look={-0.9} flip r={[84, 20]} l={[30, 110]} />
        <Flow t={c[6] - 8} until={c[6] + 60} from={[520, 620]} to={[1470, 640]} arc={260} n={12} v={34} s={1.1} />{f > c[6] - 8 ? <Tag t={c[6] - 8} x={960} y={860} size={62} font="head" fill={SUN}>40 coins</Tag> : null}
        {d > 0 ? <g transform={at(960, 470 - (1 - d) * 700, 1, -3 + osc(f, 80, 1.5))}><Paper d={rr(-400, -260, 800, 520, 16)} fill="#FFF6DC" lift={20} dir={1} /><rect x={-370} y={-230} width={740} height={460} rx={10} fill="none" stroke="#C99A3F" strokeWidth={9} /><rect x={-352} y={-212} width={704} height={424} rx={8} fill="none" stroke="#C99A3F" strokeWidth={3} /><T y={-140} size={54} font="head" fill="#5A3524">The Invisible Fish Company</T><T y={-76} size={34}>one piece, very real</T>
          <g><path d="M-120 60Q-76 -20 16 -14Q84 -6 108 52L170 0Q154 62 170 122L108 74Q80 130 12 134Q-76 138 -120 60Z" fill="none" stroke="#7F93B8" strokeWidth={6} strokeDasharray="15 12" /></g><g transform="translate(280 130) rotate(-12)"><circle r={58} fill={RED} /><T size={30} fill="#fff" font="head">HONEST</T></g></g> : null}
      </L><Grade c="#2A2F70" o={0.12} />
    </Stage>
  );
};

/* ================= 2. the line he walked through ================= */
export const PassBy: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const x = kf(f, [0, c[1], c[3] - 12, dur], [-140, 330, 760, 1900]);
  const push = f > c[3] - 12;
  return (
    <Stage z={kf(f, [0, c[2], dur], [1.1, 1.02, 1.08])} x={kf(f, [0, c[1], c[3], dur], [-60, -30, 40, 90])}>
      <Bay sky={MORNING} quay={850} sun={[1500, 230]} town={0.8} />
      <L><Stall x={520} y={900} s={1.02} glow={0.5 * R(f, c[0], 14)} /><Queue x={960} y={940} n={7} />
        {f > c[2] - 4 ? range(6).map((i) => <Pop key={i} t={c[2] - 4 + i * 4} x={1010 + i * 134} y={480 - (i % 2) * 40}><path d="M0 18C-44 -14 -22 -46 0 -24C22 -46 44 -14 0 18Z" fill="#FF7F92" transform="scale(1.3)" /></Pop>) : null}
        {f > c[4] - 6 ? <Tag t={c[4] - 6} x={kf(f, [c[4], dur], [1180, 1360])} y={250} size={58} font="hand" r={-4} fill={ICE}>the next BIG thing...</Tag> : null}
        <g transform={`translate(0 ${push ? -Math.abs(osc(f, 9, 10)) : 0})`}><Star who="young" x={x} y={1030} s={1.4} feel={push ? "grit" : "smug"} look={1} pose={{ walk: push ? 2.2 : 1.3, l: [70, 60], r: [70, 60], lean: push ? 10 : 3 }} /><g transform={`translate(${x + 60} 850) scale(.62) rotate(${osc(f, 18, 4)})`}><Box x={0} y={0} /></g></g>
        {push ? range(3).map((i) => <path key={i} d={`M${x - 220 - i * 40} ${700 + i * 90}h-110`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />) : null}
      </L>
    </Stage>
  );
};
export const StillNothing: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const lid = S(f, c[5] - 6, 12), go = R(f, c[6] - 20, dur - c[6] + 20, (t) => t);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])}>
      <Room wall="#6E5A78" floor="#4E3340" y={870}><Window x={1470} y={350} w={520} h={400} sky="#8FA2D8"><rect y={270} width={560} height={160} fill="#7F93B8" /><g transform={`translate(${120 + go * 420} 330) scale(.42)`}><Finch x={0} y={0} s={1.3} feel="joy" look={0.9} walk={f > c[6] - 20 ? 2 : 0} holdR={<Bag s={0.9} />} l={[20, 10]} r={[20, 10]} /></g></Window></Room>
      <L><g transform="translate(300 260) rotate(-4)"><Paper d={rr(-140, -110, 280, 240, 12)} fill="#FFF8E6" lift={8} dir={1} /><rect x={-140} y={-110} width={280} height={54} rx={10} fill={RED} /><T y={-82} size={34} fill="#fff">later</T><T y={36} size={62} font="head">3 weeks</T></g>
        <Star who="young" x={470} y={1010} s={1.5} feel={f > c[6] ? "sad" : f > c[5] ? "worry" : "calm"} look={f > c[6] ? 0.9 : 0.6} pose={{ l: [30, 60], r: [60, 40] }} />
        <Box x={1150} y={1000} s={1.15} lid={lid}>{lid > 0.6 ? range(2).map((i) => <path key={i} d={`M${-40 + i * 90} -${210 + (f * 1.6 + i * 60) % 150}q14 -10 0 -22q-14 10 0 22M${-54 + i * 90} -${222 + (f * 1.6 + i * 60) % 150}h28`} stroke="#E6DDF0" strokeWidth={6} fill="none" strokeLinecap="round" />) : null}</Box>
        <g transform="translate(150 720)"><Lantern s={1} lit={0} /></g>
      </L>
    </Stage>
  );
};
/** He looks for the fish with a spyglass, and stands with his back to the line. */
export const MissedIt: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])} x={kf(f, [0, dur], [40, -40])}>
      <Bay sky={DUSK} quay={850} sun={[300, 240]} />
      <L><Stall x={1620} y={900} s={0.84} glow={0.8} mini /><g opacity={0.96}>{range(5).map((i) => <Person key={i} x={1250 - i * 118} y={930 + (i % 2) * 8} s={0.86} o={shopper(i)} mood="happy" look={0.8} id={"mi" + i} />)}</g>
        <Star who="young" x={430} y={1035} s={1.62} feel="worry" look={-0.9} pose={{ l: [92, 14], r: [30, 60] }} holdL={<g transform="rotate(-90) translate(0 -10)"><Paper d="M-20 40L-26 -110H26L20 40Z" fill={SUN} lift={6} dir={1} /><rect x={-32} y={-128} width={64} height={24} rx={6} fill="#7B4A34" /></g>} />
        <Ghost x={130} y={300 + osc(f, 70, 16)} s={0.95} o={R(f, c[7] - 40, 20) * (0.55 + osc(f, 40, 0.3))} />
        <Tag t={c[7] - 4} x={1080} y={280} size={62} font="head" fill="#FFF3D6" r={3}>Behind you!</Tag>
      </L>
    </Stage>
  );
};

/* ================= 3. four fish, free ================= */
export const FourFish: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const col = [RED, TEAL, "#7C52D9", "#E0932A"], names = ["Like", "Comment", "Share", "Subscribe"], last = c[4];
  const ic = [<path key="l" d="M-40 -6H-16L4 -48Q26 -46 20 -10H44Q58 -4 50 38Q46 46 36 46H-16V-2H-20V46H-40Z" fill="#fff" />, <path key="c" d="M-46 -38H46V24H-6L-30 46V24H-46Z" fill="#fff" />, <path key="s" d="M4 -44L54 -4L4 36V12Q-34 10 -50 42Q-50 -16 4 -20Z" fill="#fff" />, <g key="b" fill="#fff"><path d="M-40 28Q-28 14 -28 -10Q-28 -44 0 -44Q28 -44 28 -10Q28 14 40 28Z" /><path d="M-12 34Q0 50 12 34Z" /></g>];
  return (
    <Stage z={kf(f, [0, c[0], dur], [1.12, 1.04, 1])}>
      <Bay sky={DAY} quay={900} sun={[960, 180]} />
      <L><Star who="young" x={250} y={1030} s={1.35} feel="joy" look={0.8} pose={{ l: [40, 50], r: [100 + osc(f, 16, 10), 20] }} />
        <Box x={960} y={1010} s={1.25} lid={1} />
        {ic.map((k, i) => { const t = c[i + 1] - 8, wait = f < t, q = R(f, t, 18, (x) => x), e = S(f, t, 12), big = i === 3; const tx = [560, 860, 1180, 1530][i], ty = [420, 260, 400, 520][i], x0 = 800 + i * 105; return <g key={i} transform={wait ? `translate(${x0} ${690 + osc(f, 40, 10, i / 4)}) scale(${0.42 * S(f, c[0] - 10 + i * 4)})` : `translate(${x0 + (tx - x0) * q} ${690 + (ty - 690) * q - Math.sin(q * 3.14) * 200}) rotate(${(1 - q) * -200 + osc(f + i * 11, 60, 4)}) scale(${0.42 + (big ? 1.28 : 1.0) * e})`}>
          <Ghost x={0} y={0} real={wait ? 0 : 1} c={col[i]}><g transform="translate(12 -4) scale(.72)" opacity={wait ? 0 : 1}>{k}</g></Ghost>{wait ? null : <g transform="translate(0 116)"><Paper d={rr(-104, -28, 208, 56, 10)} fill="#FFF9EA" lift={6} dir={1} /><T y={2} size={38} font="head" fill="#33264F">{names[i]}</T></g>}</g>; })}
        {[1, 2, 3, 4].map((i) => <Burst key={i} x={760 + i * 100} y={740} q={R(f, c[i] - 8, 24)} c="#8FD0E4" n={14} s={0.9} />)}
      </L>{f > last ? <Drift kind="petal" c={["#F2C14A", RED, "#8FD0E4", "#fff"]} n={32} /> : null}
    </Stage>
  );
};
/** Ordinary people see the line. The experts are reading about it, much later. */
export const EyesFirst: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const on = R(f, c[3] - 10, 22);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])} x={kf(f, [0, c[3], dur], [-60, 10, 40])}>
      <Bay sky={MORNING} quay={850} sun={[960, 200]} />
      <L><Stall x={330} y={910} s={0.9} glow={0.5} />{range(3).map((i) => <Person key={i} x={760 + i * 170} y={950 + (i % 2) * 8} s={1.12} o={shopper(i + 2)} mood={i === 0 ? "wow" : "happy"} look={-0.9} pose={{ l: [84 - i * 20, 20], r: [18, 20] }} id={"ey" + i} />)}
        <Tag t={c[2] - 6} x={920} y={350} size={58} font="head" fill={SUN} r={-3}>Look at that!</Tag>
        <g transform={`translate(${(1 - on) * 900} 0)`}>{range(3).map((i) => <Person key={i} x={1400 + i * 170} y={960} s={1.1} o={suit(i)} mood="calm" look={-0.4} pose={{ l: [40, 110], r: [40, 110] }} holdL={i % 2 ? undefined : <Paper d={rr(-52, -76, 120, 90, 6)} fill="#F4F1E8" lift={4} />} id={"ex" + i} />)}<Tag t={c[3]} x={1570} y={400} size={44} r={3}>Page 47 says...</Tag></g>
      </L>
    </Stage>
  );
};

/* ================= 4. what he did about it ================= */
export const InLine: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const day2 = f > c[3] - 24;
  const n = day2 ? Math.round(60 * R(f, c[3] - 20, 40)) : Math.round(60 * R(f, c[1], Math.max(30, c[2] - c[1] + 10), (t) => t));
  const brk = R(f, c[0] - 2, 24);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.12, 1.02, 1.08])} x={kf(f, [0, c[1], dur], [120, 0, -20])}>
      <Bay sky={day2 ? DAY : MORNING} quay={850} sun={[day2 ? 1250 : 1560, 220]} town={0.7} />
      <L><Stall x={400} y={910} s={0.96} glow={0.5} /><Queue x={800} y={945} n={3} from={day2 ? 0 : 0} />
        <Star who="young" x={1240} y={1010} s={1.36} feel={f > c[2] ? "joy" : f > c[1] ? "happy" : "grit"} look={f > c[1] - 6 ? -0.9 : 0.7} pose={f < c[1] - 6 ? { l: [40, 60], r: [f < c[0] ? 140 : 40, 20] } : { l: [40, 100], r: [50, 90 + osc(f, 10, 12)] }} holdL={f > c[1] ? <Paper d={rr(-46, -60, 92, 112, 6)} fill="#FFF8E6" lift={4} dir={1} /> : undefined} /><Queue x={1450} y={945} n={3} from={3} />
        {f < c[1] + 6 ? <g>{brk <= 0 ? <Box x={1560} y={1040} s={0.95} /> : brk < 1 ? range(12).map((i) => <g key={i} transform={at(1560 + rnd("bk" + i, -1, 1) * 420 * brk, 930 - Math.sin(brk * 3) * rnd("bh" + i, 120, 420), 1, brk * rnd("br" + i, -500, 500))}><Paper d="M-70 -14H70V14H-70Z" fill={i % 2 ? "#C48A50" : "#A5713F"} lift={4} dir={1} /></g>) : null}</g> : null}
        {f > c[1] ? <g transform="translate(1300 300)"><Paper d={rr(-250, -130, 500, 250, 22)} fill="#27385F" lift={14} dir={1} /><T y={-76} size={42} fill="#BFD6EE">{day2 ? "the next day" : "before noon"}</T><T y={34} size={150} font="head" fill={SUN}>{n}</T></g> : null}
      </L>
    </Stage>
  );
};
export const AskPearl: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.1])} x={kf(f, [0, c[5], dur], [-40, 20, 40])}>
      <Bay sky={DAY} quay={850} sun={[960, 180]} />
      <L><Stall x={640} y={940} s={1.24} glow={0.5} mini /><Star who="young" x={1180} y={1020} s={1.42} feel="happy" look={-0.9} talk={f < c[4]} pose={{ l: [50, 80], r: [20, 20] }} />
        <g transform="translate(1580 440)"><path d="M-160 220L-210 480M160 220L210 480" stroke="#7B4A34" strokeWidth={24} strokeLinecap="round" /><Paper d={rr(-270, -270, 540, 510, 18)} fill="#7B4A34" lift={14} dir={1} /><rect x={-244} y={-244} width={488} height={458} fill="#1F4A48" />
          {([["price", "3", c[4] - 60], ["flour, fire", "- 2", c[4] - 34], ["she earns", "1", c[4]]] as const).map(([a, b, t], i) => <g key={a} opacity={R(f, t, 8)}><T x={-210} y={-176 + i * 86} size={58} font="hand" anchor="start" fill={i === 2 ? "#FFE27A" : "#FFF3D0"}>{a}</T><T x={200} y={-176 + i * 86} size={66} font="hand" anchor="end" fill={i === 2 ? "#FFE27A" : "#FFF3D0"}>{b}</T></g>)}
          <path d="M-210 -50H206" stroke="#FFF3D0" strokeWidth={4} opacity={R(f, c[4] - 6, 8)} />{f > c[5] - 6 ? <g transform={at(0, 130, S(f, c[5] - 6), -5)}><Paper d={rr(-190, -52, 380, 104, 14)} fill={GOOD} lift={8} dir={1} /><T size={60} font="head" fill="#fff">owes: 0</T></g> : null}</g>
      </L>
    </Stage>
  );
};
/** The coast, seen from above: one stall, and all the harbours without one. */
const PORTS: [number, number][] = [[960, 560], [620, 430], [1310, 440], [330, 590], [1600, 600], [470, 800], [790, 770], [1130, 790], [1430, 810], [1720, 380]];
const Coast: React.FC<{ n: number; children?: React.ReactNode }> = ({ n, children }) => {
  const f = useCurrentFrame();
  return <><L d={0.3}><rect x={-400} y={-300} width={2800} height={1800} fill="#3E92B0" />{range(26).map((i) => <path key={i} d="M-40 0q20 -16 40 0t40 0" stroke="#8FD0E4" strokeWidth={6} fill="none" transform={`translate(${rnd("wv" + i, -100, 2020) + osc(f, 90, 14, i / 7)} ${rnd("ww" + i, 0, 1080)})`} opacity={0.6} />)}</L>
    <L><Paper d="M-60 330Q180 260 330 440Q470 260 640 300Q800 280 960 400Q1120 270 1320 310Q1500 380 1600 460Q1660 240 1990 260V1300H-60Z" fill="#A9CF86" lift={26} /><path d="M-60 330Q180 260 330 440Q470 260 640 300Q800 280 960 400Q1120 270 1320 310Q1500 380 1600 460Q1660 240 1990 260" stroke="#F2DDA8" strokeWidth={24} fill="none" />
      {range(18).map((i) => <circle key={i} cx={rnd("tx" + i, 60, 1860)} cy={rnd("ty" + i, 700, 1050)} r={rnd("tz" + i, 16, 30)} fill="#6FAE6A" opacity={0.6} />)}
      {PORTS.map(([x, y], i) => i < Math.floor(n) ? null : <g key={i} transform={`translate(${x} ${y})`}><circle r={26} fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="12 9" /></g>)}
      {PORTS.map(([x, y], i) => { const e = Math.min(1, Math.max(0, n - i)); return e > 0 ? <g key={i} transform={at(x, y + 20, e * 0.33)}><Stall x={0} y={0} who={false} mini /></g> : null; })}{children}</L></>;
};
export const Crayon: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const t = c[6] - 10, d = (s: string, k: number, col: string, w = 16) => <Draw d={s} t={t + k} len={16} stroke={col} w={w} />;
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.14])} x={kf(f, [0, dur], [-30, 40])}>
      <L d={0}><rect x={-200} y={-200} width={2400} height={1500} fill="#8A5A3B" />{range(9).map((i) => <path key={i} d={`M-200 ${i * 150 + 20}H2200`} stroke="#6E452C" strokeWidth={7} />)}<Glow x={300} y={150} r={1200} o={0.7} flicker /></L>
      <L><g transform="rotate(-2 960 500)"><Paper d="M280 110H1640V890H280Z" fill="#FFFDF4" lift={22} dir={1} />
        {d("M380 400Q560 440 740 400Q750 620 660 640H460Q370 620 380 400", 0, RED)}{d("M470 350q24 -34 0 -70M560 340q24 -34 0 -70M650 350q24 -34 0 -70", 14, "#8C98B8", 12)}
        {range(5).map((i) => <g key={i}>{d(`M${860 + i * 90} 440a26 26 0 1 1 1 0M${860 + i * 90} 442V560M${830 + i * 90} 490H${890 + i * 90}M${860 + i * 90} 560l-24 60M${860 + i * 90} 560l24 60`, 34 + i * 6, [TEAL, "#7C52D9", "#E0932A", GOOD, "#C2577E"][i], 11)}</g>)}
        {d("M1350 520H1430M1404 490L1434 520L1404 550", 66, "#33264F", 13)}{range(4).map((i) => <g key={i}>{d(`M${1470 + (i % 2) * 86} ${430 + Math.floor(i / 2) * 110}q30 10 60 0q2 56 -14 58h-32q-16 -2 -14 -58`, 84 + i * 8, RED, 9)}</g>)}
        {f > t + 116 ? <g opacity={R(f, t + 116, 10)}><T x={960} y={770} size={84} font="hand" fill="#33264F">and room for more!</T></g> : null}</g>
        <g transform={`translate(${kf(f, [t, t + 34, t + 66, t + 110, dur], [520, 860, 1240, 1560, 1620])} ${kf(f, [t, t + 34, t + 66, t + 110, dur], [560, 520, 560, 560, 820]) + osc(f, 7, 14)}) rotate(34)`}><Paper d="M-24 -30H24V-300H-24Z" fill={RED} lift={14} dir={1} /><path d="M-24 -30L0 14L24 -30Z" fill={light(RED, 0.2)} /><rect x={-24} y={-250} width={48} height={150} fill={dark(RED, 0.2)} /></g>
      </L><Embers n={12} />
    </Stage>
  );
};
export const SmallPiece: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const map = f > c[8] - 40;
  if (map) return <Stage z={kf(f, [c[8] - 40, dur], [1.16, 1.04])}><Coast n={1 + S(f, c[8] - 6) + S(f, c[8] + 34)}>{f > c[8] - 6 ? <Tag t={c[8] - 6} x={620} y={250} size={50} fill="#FFF3D6">second stall</Tag> : null}{f > c[8] + 34 ? <Tag t={c[8] + 34} x={1310} y={250} size={50} fill="#FFF3D6" r={3}>third stall</Tag> : null}</Coast></Stage>;
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.16])}>
      <Bay sky={DAY} quay={850} sun={[960, 180]} />
      <L><Stall x={620} y={940} s={1.24} glow={0.6} /><Star who="young" x={1300} y={1020} s={1.5} feel="happy" look={-0.9} pose={{ l: [84, 20], r: [20, 20] }} /><Flow t={c[7] - 14} from={[1140, 660]} to={[640, 560]} arc={220} n={9} v={30} s={1} /><Tag t={c[7] - 8} x={960} y={250} size={64} font="head" fill={SUN}>For a small piece</Tag></L>
    </Stage>
  );
};
export const HatShop: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const shut = f > c[9] + 26;
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])}>
      <Bay sky={DUSK} quay={850} sun={[380, 240]} />
      <L><Shop x={1120} y={910} s={1.5} name="HATS" wall={PLUM} awn={SUN} lit={shut ? 0 : 1}>{range(3).map((i) => <Hat key={i} i={i} x={-90 + i * 90} y={-20} s={0.6} />)}</Shop>
        <Star who="young" x={540} y={1015} s={1.45} feel={shut ? "sad" : "happy"} look={0.9} pose={shut ? { l: [20, 10], r: [30, 60] } : { l: [30, 60], r: [70, 20] }} /><g transform="translate(541 440)">{shut ? null : <Hat i={3} s={1.2} />}</g>
        {shut ? <g transform={at(1120, 640, S(f, c[9] + 26), -8)}><path d="M-150 -70L0 -150L150 -70" stroke="#7B4A34" strokeWidth={9} fill="none" /><Paper d={rr(-230, -78, 460, 156, 16)} fill="#FFF3D6" lift={12} dir={1} /><T size={100} font="head" fill={RED}>CLOSED</T></g> : null}
        {shut ? <Tag t={c[9] + 34} x={560} y={260} size={48} r={-4}>one small mistake</Tag> : null}</L>
    </Stage>
  );
};
export const TenStalls: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const n = 3 + 7 * R(f, c[10] - 40, 46, (t) => t), won = f > c[11] - 40;
  const lit = S(f, c[11] - 2, 12);
  if (!won) return <Stage z={kf(f, [0, dur], [1.1, 1])}><Coast n={n}><Tag t={c[10]} x={960} y={150} size={80} font="head" fill={RED} ink="#fff">10 stalls</Tag></Coast></Stage>;
  return (
    <Stage z={kf(f, [c[11] - 40, dur], [1.02, 1.12])}>
      <Bay sky={DUSK} quay={870} sun={[1540, 260]} lit={0.9} town={0.7} />
      <L><Glow x={760} y={620} r={700 * lit} o={0.8} flicker /><Star who="young" x={620} y={1015} s={1.55} feel="joy" look={0.8} pose={{ l: [30, 20], r: [130, 10] }} holdL={<Lantern s={1} lit={lit} />} />
        {range(10).map((i) => <Stack key={i} x={1010 + (i % 5) * 150} y={900 + (i > 4 ? 84 : 0)} n={1 + 11 * R(f, c[11] - 34 + i * 3, 26)} s={0.95} />)}
        <Tag t={c[11] - 30} x={1310} y={330} size={104} font="head" fill={SUN}>{f > c[11] - 4 ? "400 coins" : "40 coins"}</Tag><Burst x={1310} y={480} q={R(f, c[11] - 4, 32)} c="#FFE27A" n={30} s={1.6} /><Glints t={c[11]} at={[[1040, 560], [1560, 590], [1660, 760]]} /></L><Embers n={24} />
    </Stage>
  );
};

/* ================= 5. the board above the door ================= */
export const OldBoard: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const e = S(f, c[0] - 20);
  return (
    <Stage z={kf(f, [0, c[0], dur], [1.12, 1.04, 1.14])} y={kf(f, [0, dur], [-20, 0])}>
      <L d={0}><Sky c={DUSK} /></L><L d={0.08}><Glow x={1560} y={300} r={700} /><Sun x={1560} y={300} c="#FFD08A" /></L><L d={0.4}><Water y={720} c={["#6E7FB8", "#3E4A86"]} /></L><L d={0.8}><Hill y={880} amp={10} c="#7E8F6A" seed="ob" grass /></L>
      <L><House x={1020} y={930} s={1.9} wall="#E9D2A8" roof="#A5432F" door={TEAL} lit={0.9} smoke />
        <g transform={at(1020, 560, e, -2)}><Paper d={rr(-300, -54, 600, 108, 8)} fill="#C48A50" lift={14} dir={1} /><path d="M-280 -20H280M-280 24H280" stroke="#A5713F" strokeWidth={5} opacity={0.6} /><T size={62} font="head" fill="#4A2A1E">INVISIBLE FISH</T><circle cx={-276} r={8} fill="#4A2A1E" /><circle cx={276} r={8} fill="#4A2A1E" /></g>
        <Star who="ezra" x={440} y={1020} s={1.45} feel="happy" talk look={0.9} pose={{ l: [18, 10], r: [96, 24] }} /><Star who="otto" x={1560} y={1010} s={0.9} feel="happy" look={-0.8} />
        {f > c[1] - 6 ? <Tag t={c[1] - 6} x={500} y={250} size={56} font="head" fill={SUN} r={-3}>1. Open your eyes</Tag> : null}{f > c[2] - 6 ? <Tag t={c[2] - 6} x={560} y={370} size={56} font="head" fill="#FFF3D6" r={2}>2. Do your homework</Tag> : null}</L>
    </Stage>
  );
};
export const FishThumb: React.FC = () => (
  <Stage z={1.02}><Bay sky={NIGHT} night quay={940} sun={[1700, 200]} /><L><Glow x={1330} y={560} r={760} c="#7FD6FF" o={0.55} /><Glow x={440} y={700} r={700} o={0.45} /><Star who="young" x={440} y={1330} s={2.35} feel="joy" look={0.9} pose={{ l: [60, 90], r: [92, 20] }} shadow={false} /><Box x={1370} y={1090} s={1.75} lid={1}>{range(4).map((i) => <Ghost key={i} x={-130 + (i % 2) * 230} y={-270 - Math.floor(i / 2) * 130} s={0.74} r={i % 2 ? 8 : -10} />)}</Box></L></Stage>
);
