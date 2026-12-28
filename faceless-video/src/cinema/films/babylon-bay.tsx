import { useCurrentFrame } from "remotion";
import type { SceneP } from "../Film";
import { Lantern, Star } from "../cast";
import { Burst, Glints } from "../cuts";
import { Boat, Chest, Water } from "../harbor";
import { L, Paper, Pop, R, S, Stage, T, Tag, kf, mix, osc, range, rnd, rr } from "../lib";
import { Beam, Embers, Glow, Grade } from "../light";
import { Coin, Drift, Room, Table } from "../props";
import { Folk } from "../villagers";
import { DAY, TEAL } from "./commonsense-bay";
import { Moon } from "./ezra";
import { DoorRoom, GOOD, SUN } from "./intelligent-bay";
import { Bay, DUSK, MORNING, NIGHT, RED } from "./psychology-bay";

/** The story half of The Richest Man in Babylon: Ezra's cottage, Tobias the thief and the line on payday. */
/** A clay pot with a name on it. `n` coins stick out of the top. */
export const ClayPot: React.FC<{ x: number; y: number; s?: number; name?: string; n?: number }> = ({ x, y, s = 1, name = "Ezra", n = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={110} ry={13} fill="#1a1030" opacity={0.2} />{range(Math.min(9, Math.ceil(n))).map((i) => <Coin key={i} x={-52 + (i % 5) * 26} y={-222 - Math.floor(i / 5) * 24 - (i % 2) * 8} s={0.72} />)}<Paper d="M-62 -210H62L58 -178Q128 -140 112 -66Q100 0 60 0H-60Q-100 0 -112 -66Q-128 -140 -58 -178Z" fill="#C8704A" lift={9} dir={1} /><Paper d="M-74 -224H74V-198H-74Z" fill="#DB8A60" lift={4} dir={1} /><path d="M-106 -120Q0 -96 106 -120" stroke="#F3D9A8" strokeWidth={9} fill="none" strokeDasharray="3 20" strokeLinecap="round" /><T y={-62} size={58} font="head" fill="#FFF3DC">{name}</T></g>
);
/** Ezra's one room at night: window with the moon, chest, cupboard, bed. */
export const Cottage: React.FC<{ warm?: number; chest?: number; cup?: number; gold?: number; children?: React.ReactNode; bed?: boolean }> = ({ warm = 0, chest = 0, cup = 0, gold = 0, children, bed = true }) => (
  <>
    <Room wall={mix("#3A4472", "#7A5560", warm)} floor={mix("#3E3A5E", "#6B4632", warm)} y={880} />
    <L d={0.8}><Paper d={rr(760, 150, 340, 340, 16)} fill="#5E3E3A" lift={12} dir={1} /><rect x={784} y={174} width={292} height={292} fill="#16224E" /><circle cx={990} cy={270} r={54} fill="#F6EBCB" />{range(9).map((i) => <circle key={i} cx={800 + rnd("cw" + i, 0, 260)} cy={190 + rnd("cy" + i, 0, 260)} r={4} fill="#fff" />)}<path d="M930 174V466M784 320H1076" stroke="#5E3E3A" strokeWidth={15} /></L>
    <L><Beam x={930} y={320} a={62} len={1000} w={230} c="#BFD4FF" o={0.28 * (1 - warm)} />
      <g transform="translate(1310 880)"><Paper d="M-150 0V-430H150V0Z" fill="#7B4A34" lift={12} dir={1} /><rect x={-124} y={-404} width={248} height={376} fill="#2B1D2B" /><path d="M-124 -280H124M-124 -150H124" stroke="#6B3F28" strokeWidth={13} />{cup > 0.3 ? <g stroke="#CBBDD6" strokeWidth={3} fill="none" opacity={0.8}><path d="M-124 -404L-20 -300M-124 -340Q-80 -350 -64 -404M-124 -310Q-60 -320 -34 -404" /><circle cx={40} cy={-196} r={9} fill="#1a1030" /><path d="M40 -280V-204" /></g> : null}<g transform={`translate(-124 0) scale(${1 - cup * 0.9} 1)`}><Paper d="M0 -28V-404H248V-28Z" fill="#8A5433" lift={6} dir={1} /><path d="M30 -376H218V-230H30ZM30 -200H218V-56H30Z" fill="none" stroke="#6B3F28" strokeWidth={8} /><circle cx={222} cy={-216} r={11} fill="#E9B44C" /></g></g>
      <Chest x={960} y={890} s={1.35} open={chest} gold={gold} />
      {bed ? <g transform="translate(330 900)"><Paper d="M-290 0V-210H-250V0ZM250 0V-120H290V0Z" fill="#7B4A34" lift={8} dir={1} /><Paper d="M-250 -110H260V-30H-250Z" fill="#8A5433" lift={6} dir={1} /></g> : null}{children}</L>
  </>
);
const Dim: React.FC<{ o?: number }> = ({ o = 0.32 }) => <L d={0}><Grade c="#1B2458" o={o} /></L>;
const Quilt: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Paper d="M-250 10Q-240 -110 -120 -96Q60 -130 250 -84Q280 -20 262 60H-250Z" fill="#7E4B74" lift={9} dir={1} />{range(12).map((i) => <path key={i} d={`M${-210 + (i % 6) * 78} ${-66 + Math.floor(i / 6) * 62}h50v44h-50z`} fill={["#E9B44C", "#D2402F", "#3E86C8", "#F3E3C2", "#2E9A66", "#C2577E"][(i * 5) % 6]} opacity={0.75} />)}</g>;
export const Moth: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(), w = 0.35 + 0.65 * Math.abs(Math.sin(f / 2.2)); return <g transform={`translate(${x} ${y}) scale(${s})`}>{([-1, 1] as const).map((d) => <g key={d} transform={`scale(${d * w} 1)`}><Paper d="M4 -6Q50 -56 74 -30Q80 4 40 14Q60 34 36 46Q10 40 4 10Z" fill="#D9CBB4" lift={3} dir={1} /><circle cx={48} cy={-14} r={9} fill="#8A7460" /></g>)}<path d="M0 -22V32" stroke="#8A7460" strokeWidth={13} strokeLinecap="round" /><path d="M-3 -24Q-12 -46 -24 -48M3 -24Q12 -46 24 -48" stroke="#8A7460" strokeWidth={4} fill="none" /></g>; };
export const Purse: React.FC<{ x: number; y: number; s?: number; flip?: number }> = ({ x, y, s = 1, flip = 0 }) => <g transform={`translate(${x} ${y}) rotate(${flip * 180}) scale(${s})`}><Paper d="M-34 -70Q-74 -20 -60 26Q-40 56 0 56Q40 56 60 26Q74 -20 34 -70Z" fill="#A5653A" lift={6} dir={1} /><path d="M-40 -58Q0 -44 40 -58" stroke="#E9B44C" strokeWidth={9} fill="none" /><Paper d="M-44 -92Q0 -104 44 -92L30 -62Q0 -54 -30 -62Z" fill="#B97A4A" lift={3} dir={1} /></g>;

/* ================= 1. the thief ================= */
export const ComesIn: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const o = kf(f, [4, 34], [0, 1]);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.14])} x={kf(f, [0, dur], [-20, 70])}>
      <DoorRoom open={o} sky={NIGHT} outside={<><circle cx={1500} cy={350} r={54} fill="#F6EBCB" />{range(9).map((i) => <circle key={i} cx={1150 + i * 48} cy={290 + ((i * 53) % 150)} r={4} fill="#fff" />)}</>}><Folk who="thief" x={1360 - R(f, 26, dur - 30) * 420} y={960} s={1.4} feel="wow" look={osc(f, 34, 0.9)} pose={{ l: [70, 80], r: [60, 90], walk: 1, lean: -6 }} />{f > c[1] - 6 ? <Pop t={c[1] - 6} x={620} y={400}><Glow x={0} y={0} r={260} o={0.8} /><Coin s={2.4} spin={f / 40} /></Pop> : null}</DoorRoom><Dim o={0.3} />
      <L><Tag t={c[0] + 4} x={1360} y={130} size={66} font="head">A thief!</Tag><Tag t={c[1] + 6} x={620} y={610} size={56} font="hand">He left it for me</Tag></L>
    </Stage>
  );
};
export const UnderBlanket: React.FC<SceneP> = ({ dur }) => {
  const f = useCurrentFrame();
  const sx = kf(f, [0, dur], [1500, 900]);
  return (
    <Stage z={kf(f, [0, dur], [1.1, 1.24])}>
      <Room wall="#3A4472" floor="#3E3A5E" y={1100} /><L><Beam x={1700} y={-60} a={138} len={1900} w={420} c="#BFD4FF" o={0.35} /><g opacity={0.42} transform={`translate(${sx} 940) scale(2.1)`} fill="#0E1436"><circle cy={-300} r={78} /><path d="M-80 -330Q0 -440 80 -330Z" /><path d="M-70 -216Q0 -250 70 -216L90 0H-90Z" /><path d="M60 -190L150 -260L166 -240L90 -140Z" /></g>
        <Paper d="M100 1200V520Q110 480 200 480H260V1200Z" fill="#7B4A34" lift={12} dir={1} /><Paper d="M250 660Q540 560 900 650Q960 760 880 860H260Z" fill="#F3E3C2" lift={10} dir={1} /><g transform={`translate(${osc(f, 5, 3)} 0)`}><Star who="young" x={620} y={1310} s={1.9} feel="wow" look={0.9} shadow={false} /></g><g transform={`translate(${osc(f, 5, 3)} ${osc(f, 60, 6)})`}><Quilt x={760} y={960} s={2.6} />{([420, 820]).map((x) => <g key={x} transform={`translate(${x} 724)`}>{range(3).map((i) => <circle key={i} cx={-22 + i * 22} cy={Math.abs(i - 1) * 5} r={18} fill="#C98B62" />)}</g>)}</g></L><Dim o={0.25} />
    </Stage>
  );
};
export const Searching: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const x = kf(f, [0, c[4] + 14, c[5] - 4, c[6] + 12, c[7] - 20, dur], [760, 760, 1130, 1130, 1560, 1560]);
  const mv = (f > c[4] + 14 && f < c[5] - 4) || (f > c[6] + 12 && f < c[7] - 20), m = R(f, c[7] - 2, 46, (q) => q);
  return (
    <Stage z={kf(f, [0, dur], [1.08, 1.12])} x={kf(f, [0, c[4], c[6], c[7], dur], [-60, -30, 40, 110, 110])} y={20}>
      <Cottage chest={S(f, c[3] - 4, 10)} cup={S(f, c[5] - 4, 10)}><clipPath id="abed"><rect x={0} y={200} width={760} height={690} /></clipPath><g clipPath="url(#abed)"><Star who="young" x={330} y={990} s={0.95} feel="wow" look={0.9} shadow={false} /></g><Quilt x={350} y={866} s={0.98} /><Folk who="thief" x={x} y={1010} s={1.3} feel={f > c[7] ? "wow" : f > c[4] ? "worry" : "grit"} look={mv ? 0.8 : f > c[6] + 12 ? 0.5 : 0.8} pose={mv ? { l: [40, 60], r: [40, 60], walk: 1.6 } : { l: [24, 20], r: [f > c[7] - 20 ? 96 : 74, 14] }} />
        {f > c[7] - 24 ? <Purse x={1700} y={700} s={1.1} flip={R(f, c[7] - 18, 14)} /> : null}{m > 0 ? <Moth x={1700 - m * 260} y={660 - m * 400 + osc(f, 16, 26)} s={1.1} /> : null}</Cottage><Dim o={0.22} />
      <L><Tag t={c[4] - 2} x={930} y={560} size={64} font="hand" out={c[5]}>Empty</Tag><Tag t={c[6] - 2} x={1310} y={360} size={64} font="hand" out={c[7]}>Empty</Tag></L>
    </Stage>
  );
};
export const Pity: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, c[9] - 34, 34), go = f > c[10] - 30;
  return go ? (
    <Stage z={kf(f, [c[10] - 30, dur], [1.1, 1.0])}>
      <DoorRoom open={1 - R(f, c[10] - 6, 40)} sky={NIGHT}><g opacity={1 - R(f, c[10] + 24, 8)}><Folk who="thief" x={1390} y={940} s={1.15} feel="sad" look={-0.6} pose={{ l: [70, 40], r: [20, 14] }} /></g><Table x={560} y={1010} w={420} /><Glow x={560} y={860} r={280} o={0.9} /><Coin x={560} y={860} s={1.1} /></DoorRoom><Dim o={0.28} />
    </Stage>
  ) : (
    <Stage z={kf(f, [0, dur], [1.0, 1.14])} x={kf(f, [0, dur], [0, 20])}>
      <Room wall="#3A4472" floor="#3E3A5E" y={900} /><L><Moon x={420} y={230} r={70} /><Glow x={1240} y={760} r={460 * q} o={0.9} /><Folk who="thief" x={760} y={1160} s={2.1} feel="sad" look={0.7} pose={{ l: [20, 14], r: [40 + q * 44, 14] }} shadow={false} /><Table x={1290} y={1010} w={560} /><Coin x={1010 + q * 270} y={760 + q * 96} s={1.5} />{q >= 1 ? <Glints t={c[9]} at={[[1180, 760], [1390, 780], [1290, 700]]} s={1.2} /> : null}<Tag t={c[8] - 4} x={1250} y={300} size={70} font="hand">Oh dear...</Tag></L><Dim o={0.2} />
    </Stage>
  );
};
export const GoodMoney: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.06, 1.0])}>
      <Bay sky={DAY} quay={880} /><L>{range(12).map((i) => { const q = ((f + i * 9) % 44) / 44, a = q < 0.45; return <Coin key={i} x={1180 + (a ? rnd("gm" + i, -60, 60) * (1 - q) : rnd("gn" + i, -160, 160) * (q - 0.45) * 1.8)} y={a ? -40 + (q / 0.45) * 480 : 780 + ((q - 0.45) / 0.55) * 330} s={0.95} spin={q * 6} />; })}<Purse x={1180} y={600} s={2.6} /><Paper d="M1140 730L1176 746L1220 728L1206 764L1150 760Z" fill="#2B1D2B" lift={0} /><Star who="young" x={560} y={1040} s={1.6} feel="wow" look={0.8} pose={{ l: [110, 30], r: [104, 20] }} /><Tag t={c[11]} x={620} y={190} size={64} font="head" fill={SUN}>Good money!</Tag></L>
    </Stage>
  );
};

/* ================= 2. payday ================= */
export const PaintBoat: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, 0, dur - 20, (x) => x);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])} x={kf(f, [0, dur], [-30, 40])}>
      <Bay sky={MORNING} quay={900} /><L><g transform="translate(1120 900)"><path d="M-330 0L-290 -70M330 0L290 -70" stroke="#7B4A34" strokeWidth={24} strokeLinecap="round" /><Paper d="M-440 -330Q-300 -300 0 -300Q300 -300 460 -350Q420 -130 280 -60H-270Q-400 -130 -440 -330Z" fill="#F3E3C2" lift={13} dir={1} /><clipPath id="hull"><rect x={-450} y={-360} width={920 * q} height={320} /></clipPath><g clipPath="url(#hull)"><path d="M-440 -330Q-300 -300 0 -300Q300 -300 460 -350Q420 -130 280 -60H-270Q-400 -130 -440 -330Z" fill={RED} /><path d="M-428 -270Q0 -226 446 -290" stroke={SUN} strokeWidth={26} fill="none" /></g></g>
        <Star who="young" x={500 + q * 560} y={1050} s={1.35} feel="happy" look={0.7} pose={{ l: [30, 90], r: [96 + osc(f, 14, 16), 14], walk: 0.4 }} holdR={<g transform="rotate(70)"><path d="M0 10V-50" stroke="#7B4A34" strokeWidth={11} /><rect x={-16} y={-92} width={32} height={42} rx={7} fill={RED} /></g>} holdL={<g transform="translate(0 34)"><Paper d="M-34 -20H34L28 44H-28Z" fill="#8FA0B8" lift={4} dir={1} /><ellipse cy={-20} rx={34} ry={8} fill={RED} /></g>} />{f > c[1] - 6 ? range(10).map((i) => <Pop key={i} t={c[1] - 6 + i * 2} x={700 + i * 86} y={260 + (i % 2) * 14}><Coin s={0.95} /></Pop>) : null}<Tag t={c[1]} x={1090} y={390} size={56} font="head">10 a week</Tag></L>
    </Stage>
  );
};
export const TheLine: React.FC<SceneP & { calm?: boolean }> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const at = [c[2] - 20, c[3] - 6, c[4] - 6, c[5] - 6];
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])} x={kf(f, [0, dur], [-30, 30])}>
      <Bay sky={MORNING} town={1} quay={880} sun={[260, 230]} /><L><Star who="young" x={420} y={1040} s={1.45} feel={f > c[3] ? "worry" : "happy"} look={0.8} pose={{ l: [30, 14], r: [50, 90] }} holdR={<Purse x={0} y={0} s={0.8} />} />{(["baker", "tailor", "inn", "finch"] as const).slice(0, 3).map((w, i) => <Folk key={w} who={w} x={900 + i * 330 - 40 * S(f, at[i + 1], 8)} y={1040} s={1.3} feel="joy" look={-0.7} talk={f > at[i + 1]} pose={{ l: [f > at[i + 1] ? 96 : 40, 14], r: [30, 60] }} />)}{["Bread!", "Buttons!", "Soup!"].map((n, i) => <Tag key={n} t={at[i + 1] + 4} x={880 + i * 330} y={330 + (i ? 60 : 0)} size={58} font="hand" r={i % 2 ? 4 : -4}>{n}</Tag>)}<Tag t={at[0]} x={560} y={170} size={72} font="head" fill={SUN}>Payday!</Tag></L>
    </Stage>
  );
};
export const ExceptOne: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const e = S(f, c[7] - 8, 14);
  return (
    <Stage z={kf(f, [0, c[7] - 10, dur], [1.0, 1.02, 1.2])} y={kf(f, [0, c[7] - 10, dur], [0, 0, 30])}>
      <Bay sky={DUSK} town={1} quay={880} /><L>{(["baker", "tailor", "inn", "smith", "sweep"] as const).map((w, i) => <Folk key={w} who={w} x={[180, 480, 1440, 1700, 1960][i]} y={1000} s={1.15} feel="joy" look={i < 2 ? 0.4 : -0.4} pose={{ l: [100, 20], r: [100, 20] }} holdR={<Coin s={0.9} />} />)}</L><L d={0}><rect x={-300} y={-300} width={2600} height={1800} fill="#0E1436" opacity={0.72 * e} /></L><L>{e > 0 ? <><Paper d="M880 -100L700 1050H1220L1040 -100Z" fill="#FFE9B8" lift={0} edge={0} /><Glow x={960} y={800} r={460} o={0.5 * e} /></> : null}<Star who="young" x={960} y={1030} s={1.45} feel={e > 0.3 ? "wow" : "happy"} look={e > 0.3 ? 0 : 0.5} pose={e > 0.3 ? { l: [50, 110], r: [50, 110] } : { l: [80, 20], r: [80, 20] }} />{f < c[7] - 10 ? range(6).map((i) => { const q = ((f + i * 9) % 30) / 30, to = [180, 480, 1440, 1700, 320, 1560][i]; return <Coin key={i} x={960 + (to - 960) * q} y={760 - Math.sin(q * 3.14) * 260} s={0.85} spin={q * 6} />; }) : null}<Tag t={c[6] - 4} x={960} y={190} size={66} font="head" out={c[7] - 10}>Sunday: everybody paid</Tag><Tag t={c[7]} x={960} y={250} size={84} font="head" fill={RED} ink="#fff">Except me</Tag></L>
    </Stage>
  );
};
export const TenYears: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.2])} y={kf(f, [0, dur], [0, 60])} x={kf(f, [0, dur], [0, 30])}>
      <Cottage bed={false}><Table x={760} y={1030} w={620} /><Glow x={760} y={860} r={360} o={0.8} flicker /><Coin x={760} y={880} s={1.5} /><Star who="young" x={380} y={1060} s={1.5} feel="sad" look={0.7} pose={{ l: [20, 14], r: [40, 90] }} /></Cottage><Dim o={0.25} /><L><Tag t={c[8] - 2} x={560} y={210} size={66} font="head">10 years of work</Tag><Tag t={c[9]} x={900} y={640} size={56} font="hand" r={4}>from a thief</Tag></L>
    </Stage>
  );
};

/* ================= 3. treasures no thief can carry ================= */
export const Treasures: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const col = [RED, TEAL, "#7C52D9", "#E0932A"], names = ["Like", "Comment", "Share", "Subscribe"], pull = f > c[4] + 10;
  const ic = [<path key="l" d="M-40 -6H-16L4 -48Q26 -46 20 -10H44Q58 -4 50 38Q46 46 36 46H-16V-2H-20V46H-40Z" fill="#fff" />, <path key="c" d="M-46 -38H46V24H-6L-30 46V24H-46Z" fill="#fff" />, <path key="s" d="M4 -44L54 -4L4 36V12Q-34 10 -50 42Q-50 -16 4 -20Z" fill="#fff" />, <g key="b" fill="#fff"><path d="M-40 28Q-28 14 -28 -10Q-28 -44 0 -44Q28 -44 28 -10Q28 14 40 28Z" /><path d="M-12 34Q0 50 12 34Z" /></g>];
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.06])}>
      <Room wall="#4A3F7A" floor="#5B3E38" y={880} /><L><Glow x={960} y={620} r={900} o={0.9} flicker />{range(14).map((i) => <path key={i} d="M0 -200L-60 -1100H60Z" transform={`translate(960 800) rotate(${i * 26 + f * 0.3})`} fill="#FFE27A" opacity={0.1} />)}<Chest x={960} y={960} s={2.5} open={S(f, c[0], 10)} gold={1} />
        {ic.map((k, i) => { const t = c[i + 1] - 6, e = S(f, t, 10), big = i === 3, tx = [440, 800, 1180, 1540][i], ty = [430, 260, 260, 430][i]; return e <= 0 ? null : <g key={i} transform={`translate(${960 + (tx - 960) * e + (big && pull ? osc(f, 5, 7) : 0)} ${740 + (ty - 740) * e + osc(f + i * 15, 60, 8)}) rotate(${(big && pull ? osc(f, 5, 5) : osc(f + i * 9, 80, 3))}) scale(${e})`}><Paper d="M-120 0a120 120 0 1 0 240 0a120 120 0 1 0 -240 0z" fill={SUN} lift={14} dir={1} /><circle r={98} fill={col[i]} /><g transform="scale(1.35)">{k}</g><g transform="translate(0 156)"><Paper d={rr(-150, -36, 300, 74, 12)} fill="#FFF9EA" lift={8} dir={1} /><T y={2} size={50} font="head" fill="#33264F">{names[i]}</T></g></g>; })}
        <Folk who="thief" x={f > c[4] ? kf(f, [c[4], c[4] + 20], [2100, 1740]) : 2100} y={1055} s={1.02} feel="grit" look={-0.7} pose={{ l: [150, 14], r: [130, 60], lean: 10 }} /><Star who="young" x={210} y={1060} s={0.98} feel="joy" look={0.7} pose={{ l: [30, 14], r: [110, 20] }} /><Burst x={1540} y={430} q={R(f, c[4], 28)} c="#FFE27A" n={26} s={2.4} /></L>
      {f > c[4] ? <Drift kind="petal" c={["#F2C14A", RED, "#8FD0E4", "#fff"]} n={30} /> : null}
    </Stage>
  );
};

/* ================= 12. somebody before you ================= */
export const LineAgain: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const ex = f > c[2] - 16, q = R(f, c[4] - 20, 24, (x) => x);
  return (
    <Stage z={kf(f, [0, c[2] - 16, dur], [1.0, 1.02, 1.12])} x={kf(f, [0, c[2] - 16, dur], [30, 20, -40])}>
      <Bay sky={MORNING} town={1} quay={880} sun={[240, 230]} /><L>{(["baker", "tailor", "inn"] as const).map((w, i) => <Folk key={w} who={w} x={1160 + i * 290} y={1030} s={1.25} feel={ex ? "wow" : "joy"} look={-0.7} pose={{ l: [ex ? 60 : 96, ex ? 100 : 14], r: [30, 60] }} />)}<Glow x={870} y={820} r={340 * S(f, c[3] - 8, 10)} o={0.9} />{ex ? <Pop t={c[2] - 14} x={870} y={960}><ClayPot x={0} y={0} s={1.0} n={q >= 1 ? 2 : 0} /></Pop> : null}<Star who="young" x={470} y={1040} s={1.5} feel={ex ? "grit" : "calm"} look={0.8} talk={ex} pose={{ l: [30, 14], r: [ex ? 108 - q * 14 : 50, ex ? 16 : 90] }} />{q > 0 && q < 1 ? <Coin x={690 + q * 180} y={700 - Math.sin(q * 3.14) * 170 + q * 80} s={1.2} spin={q * 5} /> : null}{q >= 1 ? <Burst x={870} y={770} q={R(f, c[4] + 4, 24)} c="#FFE27A" n={18} s={1.5} /> : null}<Tag t={c[2]} x={700} y={190} size={70} font="head" fill={SUN}>Excuse me!</Tag><Tag t={c[3]} x={1330} y={330} size={54} font="hand" r={3}>Somebody is before you</Tag></L>
    </Stage>
  );
};
export const SameBread: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const t = f > c[6] - 22;
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])}>
      {!t ? <><Cottage warm={1} bed={false}><Glow x={760} y={700} r={600} o={0.7} flicker /><Star who="young" x={700} y={1000} s={1.45} feel="joy" look={0.3} pose={{ l: [60, 100], r: [60, 100] }} holdR={<g transform="rotate(-20)"><Paper d="M-70 20Q-80 -40 0 -44Q80 -40 70 20Z" fill="#D9A05A" lift={5} dir={1} /><path d="M-30 -26l14 30M4 -32l14 32" stroke="#8A5A2E" strokeWidth={8} strokeLinecap="round" /></g>} /><Table x={700} y={1040} w={760} /><ClayPot x={1010} y={918} s={0.62} n={4} /></Cottage><L><Tag t={c[5]} x={560} y={210} size={62} font="head">The same bread</Tag></L></>
        : <><Room wall="#7A3F5E" floor="#5A3A30" y={890} /><L><Glow x={900} y={460} r={700} o={0.5} />{range(5).map((i) => <g key={i} transform={`translate(${1190 + (i % 3) * 190} ${330 + Math.floor(i / 3) * 280})`}><Paper d="M-60 -70L-24 -92Q0 -76 24 -92L60 -70L80 -10L52 0L46 100H-46L-52 0L-80 -10Z" fill={[RED, SUN, TEAL, "#7C52D9", GOOD][i]} lift={8} dir={1} />{range(3).map((k) => <circle key={k} cy={-40 + k * 40} r={7} fill="#FFF3DC" />)}</g>)}<Folk who="tailor" x={640} y={1040} s={1.7} feel="sad" look={0.4} pose={{ l: [24, 14], r: [60, 90] }} /><Tag t={c[6]} x={620} y={190} size={60} font="hand">No new buttons?</Tag></L></>}
    </Stage>
  );
};
export const AskBuilder: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const own = S(f, c[9] + 6, 12);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])} x={kf(f, [0, dur], [-30, 30])}>
      <Bay sky={DAY} quay={900} /><L><g transform="translate(1260 900)"><Paper d="M-420 -330Q-280 -300 20 -300Q300 -300 440 -350Q400 -130 270 -60H-260Q-380 -130 -420 -330Z" fill="#D9A46A" lift={13} dir={1} />{range(5).map((i) => <path key={i} d={`M${-400 + i * 16} ${-270 + i * 46}Q0 ${-236 + i * 44} ${424 - i * 34} ${-286 + i * 48}`} stroke="#A9743E" strokeWidth={7} fill="none" />)}<path d="M20 -300V-640" stroke="#7B4A34" strokeWidth={22} strokeLinecap="round" />{own > 0 ? <g transform={`translate(-60 -190) scale(${own})`}><Paper d={rr(-140, -60, 280, 120, 12)} fill={SUN} lift={8} dir={1} /><T size={54} font="head" fill="#3E2350">1 part: Ezra</T></g> : null}</g>
        <ClayPot x={300} y={1040} s={0.95} n={9} /><Star who="young" x={560} y={1040} s={1.35} feel="happy" look={0.8} talk={f < c[8]} pose={{ l: [50, 30], r: [84, 30] }} /><Folk who="smith" x={940} y={1050} s={1.35} feel="joy" look={-0.7} talk={f > c[8]} pose={{ l: [50, 80], r: [100 + Math.max(0, osc(f, 12, 36)), 40] }} holdR={<g transform="rotate(20)"><path d="M0 30V-70" stroke="#7B4A34" strokeWidth={13} /><Paper d={rr(-46, -100, 92, 42, 7)} fill="#6A6F88" lift={4} dir={1} /></g>} /><Tag t={c[7] - 2} x={420} y={250} size={58} font="head" out={c[8] - 6}>The pot is full!</Tag><Tag t={c[8]} x={900} y={250} size={60} font="head">She builds them</Tag></L>
    </Stage>
  );
};
export const Springs: React.FC<SceneP> = ({ dur }) => {
  const f = useCurrentFrame();
  const n = 1 + Math.min(3, Math.floor(f / 34));
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.0])}>
      <Bay sky={DAY} quay={960} sun={[960, 200]} /><L>{range(4).map((i) => { const e = S(f, i * 34 - 8, 14); return e > 0 ? <g key={i} transform={`translate(${330 + i * 420} ${800 + osc(f + i * 17, 60, 8)}) scale(${e})`}><Boat x={0} y={0} s={0.62} c={[RED, "#E0A83E", "#7A3F8F", TEAL][i]} sail="#FFF6E0" /><Paper d="M40 -230h90l-22 26l22 26h-90z" fill={SUN} lift={4} dir={1} /></g> : null; })}{range(8).map((i) => { const q = ((f + i * 11) % 60) / 60, b = i % n; return <Coin key={i} x={kf(q, [0, 0.5, 1], [330 + b * 420, 960, 330 + ((b + 1) % n) * 420])} y={760 - Math.sin(q * 3.14) * 380} s={0.85} spin={q * 7} />; })}<Star who="young" x={960} y={1090} s={1.1} feel="joy" pose={{ l: [130, 20], r: [130, 20] }} /><Tag t={6} x={960} y={390} size={62} font="head" fill={SUN}>Back to work!</Tag></L><Drift kind="petal" c={["#F7C8D6", "#fff"]} n={26} />
    </Stage>
  );
};
export const Awake: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const a = S(f, c[13] - 6, 12);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])} x={kf(f, [0, dur], [40, -10])}>
      <DoorRoom open={R(f, c[12] - 8, 36)} sky={NIGHT} outside={<circle cx={1500} cy={350} r={54} fill="#F6EBCB" />}>{f > c[12] ? <Folk who="thief" x={1370} y={950} s={1.3} feel="wow" look={-0.8} pose={a > 0.4 ? { l: [120, 40], r: [120, 40] } : { l: [60, 90], r: [40, 40] }} /> : null}<Glow x={600} y={760} r={600 * a} o={0.9} flicker /><Table x={760} y={1050} w={360} /><Paper d="M752 930V860H768V930Z" fill="#F3E3C2" lift={3} dir={1} />{a > 0 ? <path d={`M760 ${800 - osc(f, 9, 5)}Q784 846 760 862Q736 846 760 ${800 - osc(f, 9, 5)}Z`} fill="#FFB347" opacity={a} /> : null}<Star who="young" x={470} y={1050} s={1.5} feel={a > 0.4 ? "smug" : "calm"} look={0.9} pose={{ l: [40, 90], r: [50, 80] }} /></DoorRoom><Dim o={0.34 * (1 - a * 0.8)} /><L><Tag t={c[13]} x={520} y={190} size={66} font="head">Good evening.</Tag></L>
    </Stage>
  );
};
export const TwoCoins: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const a = R(f, c[14] - 14, 26), b = R(f, c[15] - 14, 26), how = f > c[16] - 60;
  return (
    <Stage z={kf(f, [0, c[15], dur], [1.0, 1.08, 1.2])} y={kf(f, [0, dur], [0, 20])}>
      <Room wall="#7A5560" floor="#6B4632" y={900} /><L><Glow x={960} y={600} r={800} o={0.9} flicker /><Star who="young" x={500} y={1060} s={1.65} feel={how ? "happy" : "calm"} look={0.8} pose={{ l: [24, 14], r: [84, 14] }} /><Folk who="thief" x={1400} y={1060} s={1.6} feel={how ? "sad" : b > 0.5 ? "wow" : "worry"} look={how ? 0 : -0.7} talk={f > c[16] - 24} pose={{ l: [80, 14], r: [24, 14] }} />{a > 0 ? <Coin x={740 + a * 370} y={700 - Math.sin(a * 3.14) * 130 + a * 40} s={1.4} /> : null}{b > 0 ? <Coin x={740 + b * 340} y={670 - Math.sin(b * 3.14) * 190 + b * 26} s={1.4} spin={(1 - b) * 4} /> : null}{b >= 1 ? <Glints t={c[15] + 12} at={[[1000, 640], [1180, 620], [1090, 560]]} s={1.3} /> : null}<Tag t={c[14] + 8} x={500} y={190} size={58} font="head" out={c[16] - 60}>Yours</Tag><Tag t={c[15] + 8} x={930} y={330} size={54} font="head" fill={SUN} out={c[16] - 60}>And what it earned</Tag><Tag t={c[16]} x={1330} y={210} size={84} font="hand">How?</Tag></L><L d={0}><Embers n={20} /></L>
    </Stage>
  );
};
export const TillMorning: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const m = R(f, 0, c[17] - 10, (x) => x), on = S(f, c[17] - 4, 12);
  return (
    <Stage z={kf(f, [0, dur], [1.12, 1.0])}>
      <Room wall={mix("#4A3F6A", "#A8706A", m)} floor="#6B4632" y={900} /><L d={0.8}><Paper d={rr(700, 130, 520, 400, 16)} fill="#5E3E3A" lift={12} dir={1} /><rect x={728} y={158} width={464} height={344} fill={mix("#16224E", "#F2A07A", m)} /><circle cx={960} cy={560 - m * 200} r={62 * Math.min(1, m * 4)} fill="#FFE08A" opacity={R(f, c[17] * 0.42, 20)} /><path d="M728 440H1192V502H728Z" fill={mix("#1D3A5C", "#4F8FA8", m)} /><path d="M960 158V502M728 330H1192" stroke="#5E3E3A" strokeWidth={15} /></L>
      <L><Glow x={960} y={760} r={900 * on} o={0.95} flicker /><Star who="young" x={500} y={1050} s={1.5} feel="joy" look={0.7} talk={on < 0.4} pose={{ l: [40, 60], r: [80 + osc(f, 16, 14), 30] }} /><Folk who="thief" x={1420} y={1050} s={1.45} feel="joy" look={-0.7} pose={{ l: [50, 100], r: [50, 100] }} /><Table x={960} y={1050} w={520} /><ClayPot x={1100} y={928} s={0.56} n={6} /><g transform="translate(880 740)"><Lantern s={1.35} lit={on} /></g><Glints t={c[17]} at={[[760, 720], [1000, 700], [880, 620]]} s={1.3} /></L><L d={0}><Embers n={Math.round(8 + on * 30)} /></L>
    </Stage>
  );
};
/* ================= 14. Tobias ================= */
export const Tobias: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const n = f > c[3] - 50;
  return n ? (
    <Stage z={kf(f, [c[3] - 50, dur], [1.0, 1.12])}>
      <DoorRoom open={S(f, c[3] - 40, 10)} lamp={1} sky={DUSK} outside={<circle cx={1500} cy={420} r={54} fill="#FFE08A" />}><Folk who="thief" x={1360} y={960} s={1.35} feel="joy" look={-0.7} talk pose={{ l: [130, 20], r: [40, 40] }} /><Star who="ezra" x={620} y={1060} s={1.45} feel="wow" look={0.8} pose={{ l: [90, 40], r: [90, 40] }} />{f > c[3] ? <Tag t={c[3]} x={700} y={470} size={64} font="hand" r={-4}>Knock first!</Tag> : null}</DoorRoom>
    </Stage>
  ) : (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])} x={kf(f, [0, dur], [-30, 40])}>
      <Bay sky={DUSK} quay={1300} lit={0.6} /><L><g transform={`translate(${kf(f, [0, dur], [700, 1080])} ${860 + osc(f, 56, 14)}) rotate(${osc(f, 70, 3)})`}><Folk who="thief" x={-150} y={-50} s={0.8} feel="joy" look={0.6} pose={{ l: [30, 14], r: [130 + osc(f, 16, 14), 14] }} shadow={false} /><Boat x={0} y={0} s={1.25} c={GOOD} sail="#F3E3C2" /></g><Water y={900} n={3} /><Tag t={c[1]} x={960} y={180} size={84} font="head" fill={SUN}>Tobias</Tag></L>
    </Stage>
  );
};
