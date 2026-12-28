import { useCurrentFrame } from "remotion";
import type { Film } from ".";
import { Big, Count, Draw, L, Paper, Pop, R, S, Shadow, Stage, T, Tag, at, kf, light, mix, osc, range, rnd, rr } from "../lib";
import { Outfit, Person } from "../people";
import { Book, Car, Card, Clock, Cloud, Clouds, Coin, Drift, Flow, Heart, Hill, House, Mountain, Paperwork, Piggy, Pine, Room, Sky, Snow, Stack, Stars, Sun, Table, Window } from "../props";

const climber: Outfit = { skin: "#E9B78F", hair: "#7A3E22", style: "beanie", top: "#E5484D", wear: "coat", extra: "#F2B632", legs: "#2C3E66", scarf: "#F2B632", shoes: "#4A2F24" };
const guide: Outfit = { skin: "#E8B48C", hair: "#C9C4BC", style: "bald", top: "#2F6F73", wear: "vest", legs: "#4A4F63", beard: true, extra: "#FFF" };
const rival: Outfit = { skin: "#8A5A3C", hair: "#1E1412", style: "beanie", top: "#3E8FB8", wear: "coat", extra: "#8FD0E8", legs: "#2B2350", glasses: true, scarf: "#8FD0E8" };
type C3 = [string, string, string];
const MORN: C3 = ["#5B8FD0", "#B9DCF2", "#FFE9D6"];
const DUSK: C3 = ["#22305F", "#6F6BB0", "#F5A98F"];
const NIGHT: C3 = ["#131C42", "#2F4580", "#7C8CC8"];

/** Snowy range that every scene is staged on. */
const Alps: React.FC<{ sky?: C3; sun?: [number, number]; ground?: number; night?: boolean; pines?: boolean; far?: string }> = ({ sky = MORN, sun = [1500, 220], ground = 810, night, pines = true, far }) => {
  const m = far ?? mix("#4A6594", sky[1], 0.35);
  return <>
    <L d={0}><Sky c={sky} />{night ? <Stars /> : null}</L>
    <L d={0.08}><Sun x={sun[0]} y={sun[1]} c={night ? "#F4F1DC" : "#FFD98A"} moon={night} rays={!night} /></L>
    <L d={0.14}><Clouds c={mix("#FFFFFF", sky[1], night ? 0.55 : 0.12)} y={190} n={4} /></L>
    <L d={0.24}><Mountain x={250} y={800} w={1000} h={470} c={mix(m, sky[1], 0.4)} seed="q1" /><Mountain x={1650} y={800} w={1050} h={520} c={mix(m, sky[1], 0.4)} seed="q2" /><Mountain x={960} y={800} w={1050} h={600} c={mix(m, sky[1], 0.25)} seed="q3" /></L>
    <L d={0.45}><Hill y={ground - 90} amp={36} c={mix("#D9E6F5", sky[1], 0.35)} seed="al1" trees={pines ? "pine" : "none"} tc={mix("#2F5D60", sky[1], 0.25)} ts={0.42} n={22} /></L>
    <L d={0.75}><Hill y={ground - 34} amp={24} c={mix("#EAF2FB", sky[1], 0.2)} seed="al2" trees={pines ? "pine" : "none"} tc={mix("#2F5D50", sky[0], 0.15)} ts={0.6} n={9} /></L>
    <L><Hill y={ground} amp={10} c={mix("#F7FBFF", sky[2], 0.12)} seed="al3" /></L>
  </>;
};
const Fore: React.FC<{ s?: number }> = ({ s = 1 }) => <L d={1.5}><Pine x={30} y={1190} s={2.1 * s} c="#1E4744" snow /><Pine x={1910} y={1210} s={2.3 * s} c="#1E4744" snow /></L>;
const Ball: React.FC<{ x: number; y: number; r: number; rot?: number }> = ({ x, y, r, rot = 0 }) => <g transform={at(x, y)}><Shadow y={r} rx={r * 0.95} ry={r * 0.12 + 4} /><Paper d={`M${-r} 0a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0z`} fill="#FFFFFF" lift={10} /><path d={`M${r * 0.2} ${-r * 0.97}A${r} ${r} 0 1 1 ${-r * 0.75} ${r * 0.66}A${r * 1.1} ${r * 1.1} 0 0 0 ${r * 0.2} ${-r * 0.97}Z`} fill="#8FA9D8" opacity={0.35} /><g transform={`rotate(${rot})`} fill="none" stroke="#A9BDE2" strokeWidth={Math.max(3, r * 0.045)} strokeLinecap="round"><path d={`M${-r * 0.5} ${-r * 0.3}q${r * 0.3} ${-r * 0.35} ${r * 0.7} ${-r * 0.1}M${-r * 0.2} ${r * 0.4}q${r * 0.35} ${r * 0.2} ${r * 0.65} ${-r * 0.1}M${-r * 0.7} ${r * 0.15}q${r * 0.12} ${r * 0.2} ${r * 0.24} ${r * 0.18}`} /></g></g>;
const Boulder: React.FC<{ x: number; y: number; s: number; label: string; sub: string; c: string; hit?: number }> = ({ x, y, s, label, sub, c, hit = 0 }) => hit >= 1 ? null : <g>{hit > 0 ? null : <Shadow x={x} y={y} rx={100 * s} />}{hit > 0 ? range(9).map((i) => <path key={i} d="M-24 14L-8 -20L22 -10L18 18Z" fill={mix(c, light(c, 0.4), i / 9)} transform={at(x + (rnd("bo" + i, -1, 1) * 330 + 160) * hit, y - 70 * s - Math.sin(hit * Math.PI) * rnd("bp" + i, 80, 330), s * (1 - hit * 0.6), hit * 500)} />) : <g transform={at(x, y, s)}><Paper d="M-112 0L-124 -64L-78 -134L4 -158L82 -128L122 -58L108 0Z" fill={c} lift={10} /><path d="M4 -158L82 -128L122 -58L108 0H30L52 -72Z" fill="#1a1030" opacity={0.16} /><path d="M-78 -134L4 -158L82 -128Q44 -112 10 -124Q-30 -110 -78 -134Z" fill="#fff" opacity={0.9} /><T y={-74} size={33} fill="#fff" max={12}>{label}</T><T y={-26} size={30} fill="#FFE9A8">{sub}</T></g>}</g>;
const Hut: React.FC<{ x: number; y: number; s?: number; lit?: number; grand?: boolean }> = ({ x, y, s = 1, lit = 1, grand }) => <House x={x} y={y} s={s} wall="#A9683F" roof="#7A3B34" door="#3E5A78" lit={lit} snow={!grand} smoke grand={false} />;
/** The mountain of seven steps: camp positions along a switchback trail. */
const CAMPS: [number, number][] = [[430, 850], [760, 780], [1060, 700], [860, 590], [1090, 495], [920, 390], [985, 265]];
const Peak: React.FC = () => <><Paper d="M120 960L420 640L520 660L760 330L830 350L985 190L1130 350L1200 330L1400 600L1500 590L1820 960Z" fill="#6E88B8" lift={26} /><path d="M985 190L1130 350L1200 330L1400 600L1500 590L1820 960H1120L1190 640L1050 430Z" fill="#22305F" opacity={0.2} /><path d="M985 190L830 350L900 340L930 400L985 345L1040 410L1070 350L1130 350Z" fill="#fff" /><path d="M420 640L380 690L440 680L470 710L520 660ZM1400 600L1370 640L1430 630L1470 660L1500 590Z" fill="#fff" opacity={0.85} /></>;

const film: Film = {
  hook: function HookScene({ c, dur }) {
    const f = useCurrentFrame();
    const q = kf(f, [20, c[1] + 40], [0, 1]);
    const r = 24 + q * 150;
    return <Stage z={kf(f, [0, dur], [1.02, 1.12])} y={kf(f, [0, dur], [-30, 30])}>
      <Alps />
      <L><Paper d="M-300 470Q300 520 800 700T1500 850L2300 880V1400H-300Z" fill="#F4F9FF" lift={24} /><path d={`M150 520Q520 590 800 700T${800 + q * 420} ${700 + q * 110}`} stroke="#C5D5EE" strokeWidth={18 + q * 40} fill="none" strokeLinecap="round" opacity={0.6} />
        <Ball x={170 + q * 960} y={kf(q, [0, 0.35, 0.7, 1], [510, 590, 690, 770]) - r * 0.92} r={r} rot={f * 7} />
        <Person x={250} y={540} s={0.85} o={climber} mood="happy" look={1} pose={{ r: [80, 10], l: [100, 30] }} />
        <Person x={1560} y={900} s={1.15} flip o={{ ...rival, style: "short", wear: "suit", top: "#4A5B88", tie: "#E5484D", scarf: undefined, glasses: true }} mood={f > c[2] ? "wow" : "smug"} look={0.9} pose={{ r: [40, 100], l: [12, 14] }} holdR={<g transform="rotate(8)"><Paper d={rr(-34, -52, 68, 92, 8)} fill="#2B2350" lift={5} /><rect x={-25} y={-42} width={50} height={20} rx={3} fill="#BFE8C8" />{range(9).map((i) => <rect key={i} x={-24 + (i % 3) * 18} y={-14 + Math.floor(i / 3) * 16} width={12} height={10} rx={2} fill="#F7FBFF" />)}</g>} />
        <Tag t={c[1]} x={1500} y={390} size={54} font="head" fill="#E5484D" ink="#fff" out={c[2] - 6}>On paper: wrong</Tag>
        <Tag t={c[2]} x={1500} y={390} size={54} font="head" fill="#3FA66B" ink="#fff" r={3}>In life: it works</Tag>
        {f > dur - 105 ? <Pop t={dur - 104} x={760} y={400}><Book x={0} y={0} s={0.95} r={-5} c="#2F5FA8" title="The Total Money Makeover" by="Dave Ramsey" art={<g transform="scale(.5)"><Ball x={0} y={10} r={86} /></g>} /></Pop> : null}
      </L><Fore /><L d={1.7}><Snow n={60} /></L>
    </Stage>;
  },
  crash: function CrashScene({ c, dur }) {
    const f = useCurrentFrame();
    const fall = R(f, c[2] - 25, 55);
    return <Stage z={kf(f, [0, c[1], c[2], dur], [1, 1.08, 1.16, 1.02])} y={kf(f, [0, c[1], c[2] + 30, dur], [-60, -60, 60, 40])} x={kf(f, [c[1], c[2] + 30], [0, 60])}>
      <Alps sky={DUSK} sun={[400, 260]} />
      <L><Paper d="M480 1100L640 560H1300L1500 700L1800 1100Z" fill="#8FA5CE" lift={24} /><path d="M640 560H1300L1360 604Q1200 590 1060 604Q900 620 610 640Z" fill="#fff" />
        {range(6).map((i) => { const x = 740 + (i % 3) * 190; const y = 570 - Math.floor(i / 3) * 150; const e = S(f, c[0] - 40 + i * 9); return <g key={i} transform={`translate(${fall * (420 + i * 60)} ${fall * fall * (560 - i * 20)}) rotate(${fall * (50 + i * 26)} ${x} ${y})`}><House x={x} y={y} s={0.42 * e} wall={["#F3D9A8", "#E9B7A8", "#BFD8E8", "#F2C76B", "#CFE0B8", "#E3C5DD"][i]} roof={["#B5533C", "#2F6F73", "#5B3F78"][i % 3]} lit={0.7} /></g>; })}
        <g transform={`translate(${fall * 330} ${fall * fall * 300}) rotate(${fall * 24} 640 560)`}><Person x={650} y={566} s={0.8} o={{ ...guide, beard: false, hair: "#5a3a24", style: "part", wear: "suit", top: "#35506E", tie: "#E5484D" }} mood={f > c[1] ? "wow" : "smug"} pose={fall > 0.1 ? { l: [150, 10], r: [150, 10] } : { l: [30, 110], r: [30, 110] }} /></g>
        <Tag t={c[0]} x={960} y={150} size={46} r={-2} sub="on borrowed money" out={c[2] - 10}>Millions in property</Tag>
        <Pop t={c[1]} x={1560} y={380}><Paperwork x={0} y={0} s={1.15} r={6} title="From the new bank" rows={["All your loans", "Due now"]} stamp="PAY" stampAt={c[1] + 16} /></Pop>
        <Big t={c[2]} size={130} fill="#FFD5C8" y={130}>Bankrupt</Big>
      </L><Fore /><Snow n={90} wind={1.6} />
    </Stage>;
  },
  behaviour: function BehaviourScene({ c, dur }) {
    const f = useCurrentFrame();
    const g = R(f, c[1], 40);
    return <Stage z={kf(f, [0, c[2] - 10, c[2] + 40, dur], [1, 1.05, 1.18, 1.22])} x={kf(f, [c[2] - 10, c[2] + 40], [0, 260])} y={kf(f, [c[2] - 10, c[2] + 40], [0, 30])}>
      <Room wall="#C98B6A" floor="#7B4A34" y={850}><Window x={380} y={380} sky="#22305F"><Stars n={20} h={380} /><Mountain x={170} y={390} w={420} h={260} c="#6E88B8" /></Window>
        <g transform="translate(960 850)"><Paper d="M-190 0V-330H190V0Z" fill="#8B5A4A" /><Paper d={rr(-230, -360, 460, 44, 8)} fill="#6B3F2C" /><path d="M-120 0V-180Q0 -260 120 -180V0Z" fill="#2B1A22" />{range(4).map((i) => <path key={i} d={`M${-70 + i * 40} 0q${-24 + osc(f, 9 + i, 12)} -60 ${6 + osc(f, 13 + i, 10)} -120q34 60 16 120z`} fill={["#E5484D", "#F2B632", "#F28C3B", "#F2B632"][i]} />)}</g></Room>
      <L><circle cx={960} cy={760} r={300 + osc(f, 11, 9)} fill="#FFB347" opacity={0.12} />
        {/* 20 / 80 as two stacks of logs turned coins */}
        {f < c[2] ? <g opacity={1 - R(f, c[2] - 14, 12)}><Stack x={620} y={900} n={3 * S(f, c[0])} s={1.7} /><Stack x={1180} y={900} n={12 * g} s={1.7} c="#E5784D" /><Tag t={c[0]} x={620} y={700} size={50} sub="knowledge">20%</Tag><Tag t={c[1]} x={1160} y={470} size={64} fill="#F2B632" sub="behavior">80%</Tag></g> : null}
        <g transform="translate(1520 860)"><Shadow rx={170} /><Paper d={rr(-160, -640, 320, 640, 150)} fill="#8A5A3B" lift={18} /><rect x={-132} y={-612} width={264} height={584} rx={128} fill="#BFD8E8" /><clipPath id="mir"><rect x={-132} y={-612} width={264} height={584} rx={128} /></clipPath><g clipPath="url(#mir)"><Person x={0} y={-24} s={1.2} o={climber} mood={f > c[2] + 70 ? "happy" : "worry"} look={-0.6} pose={{ l: [20, 90] }} flip /><path d="M-90 -560L20 -30H60L-40 -600Z" fill="#fff" opacity={0.2} /></g></g>
        <Person x={1190} y={915} s={1.25} t={c[2] - 8} o={climber} mood={f > c[2] + 70 ? "happy" : "worry"} look={1} pose={{ r: [20, 90] }} />
        <Big t={c[2] + 20} size={80}>Meet the person who can fix it</Big>
      </L><L d={1.4}><Drift kind="fly" c={["#FFB347"]} n={18} /></L>
    </Stage>;
  },
  normal: function NormalScene({ c, dur }) {
    const f = useCurrentFrame();
    const n = c.filter((t) => f > t).length;
    return <Stage z={kf(f, [0, dur], [1, 1.12])} x={kf(f, [0, dur], [-80, 40])} y={20}>
      <Alps sky={["#7C9CC8", "#C3D6EA", "#F2E3DC"]} sun={[1600, 180]} />
      <L><Paper d="M-300 900Q400 860 960 800T2300 620V1400H-300Z" fill="#EEF5FD" lift={20} />
        <g transform={`translate(${kf(f, [0, dur], [700, 860])} ${kf(f, [0, dur], [860, 838])})`}>
          <g transform="translate(-62 -255)"><Paper d={rr(-120, -40 - n * 20, 130, 220 + n * 20, 34)} fill="#8A5A3B" lift={9} /><rect x={-104} y={60} width={98} height={80} rx={12} fill="#6B432F" />
            {[["#9AA7BD", -60, -60], ["#7F8CA8", -104, -84], ["#A9B4C8", -34, -100], ["#8793AC", -76, -136]].map(([col, a, b], i) => <Pop key={i} t={c[Math.min(i, 2)] + (i === 3 ? 30 : 0)} x={a as number} y={b as number}><Paper d="M-46 26L-54 -8L-26 -36L18 -38L48 -10L42 26Z" fill={col as string} lift={6} /></Pop>)}</g>
          <Person y={0} s={1.3} o={climber} mood={n > 2 ? "worry" : "calm"} look={1} pose={{ walk: 0.55 - n * 0.09, lean: 4 + n * 3, l: [30, 60], r: [30, 60] }} />
        </g>
        <Pop t={c[0]} x={330} y={360}><Car x={0} y={30} s={0.62} c="#3E8FB8" /><T y={72} size={40}>car loan</T></Pop>
        <Pop t={c[1]} x={300} y={600}><g transform="translate(0 20)"><Paper d="M-110 -20Q-112 -70 -80 -70H80Q112 -70 110 -20V24H-110Z" fill="#B4567A" /><Paper d={rr(-132, -34, 40, 60, 16)} fill="#94406A" lift={4} /><Paper d={rr(92, -34, 40, 60, 16)} fill="#94406A" lift={4} /><path d="M0 -66V-10M-92 -8H92" stroke="#7a3258" strokeWidth={4} /></g><T y={78} size={40}>sofa finance</T></Pop>
        <Pop t={c[2]} x={1450} y={330}><Paper d={rr(-44, -86, 88, 160, 16)} fill="#2B2350" /><rect x={-36} y={-70} width={72} height={124} rx={4} fill="#8FD0E8" /><T y={-14} size={34}>24x</T></Pop><Pop t={c[2] + 40} x={1690} y={350}><Card r={8} c="#E5484D" /></Pop>
        <Big t={c[3]} size={104} y={125}>Normal is heavy</Big>
      </L><Fore /><L d={1.6}><Snow n={60} /></L>
    </Stage>;
  },
  map: function MapScene({ c, dur }) {
    const f = useCurrentFrame();
    const names = ["Starter fund", "Kill the debts", "3 to 6 months", "Invest 15%", "College", "Pay off home", "Build & give"];
    const cur = c.filter((t) => f > t).length;
    const px = kf(f, [0, ...c.map((t) => t + 8)], [250, ...CAMPS.map((p) => p[0])]);
    const py = kf(f, [0, ...c.map((t) => t + 8)], [900, ...CAMPS.map((p) => p[1])]);
    return <Stage z={kf(f, [0, c[0], c[6], dur], [1, 1, 1.12, 1.05])} y={kf(f, [0, c[0], c[6], dur], [30, 40, -90, -20])}>
      <Alps pines={false} sun={[1600, 180]} ground={930} />
      <L><Peak /><path d={"M250 900" + CAMPS.map((p) => `L${p[0]} ${p[1]}`).join("")} stroke="#fff" strokeWidth={12} strokeDasharray="2 24" strokeLinecap="round" fill="none" />
        {CAMPS.map(([x, y], i) => <g key={i}><Pop t={c[i]} x={x} y={y}><path d="M0 0V-92" stroke="#5b3a2a" strokeWidth={8} strokeLinecap="round" /><Paper d={`M0 -92L${66 + osc(f, 30, 5, i / 7)} -72L0 -48Z`} fill={i === 6 ? "#F2B632" : "#E5484D"} lift={5} /><T x={20} y={-70} size={28} fill="#fff">{i + 1}</T></Pop>
          <Tag t={c[i] + 3} x={[420, 870, 1290, 610, 1340, 680, 1290][i]} y={[925, 850, 700, 575, 480, 370, 230][i]} size={36} r={i % 2 ? 2 : -2} fill={i === 6 ? "#F2B632" : undefined} out={i < 2 ? c[5] - 6 : undefined}>{names[i]}</Tag></g>)}
        <Person x={px - 34} y={py + 4} s={0.42} o={climber} mood={cur === 7 ? "happy" : "calm"} look={1} pose={cur === 7 ? { l: [155, 5], r: [155, 5] } : { walk: 1.4 }} />
        {f < c[0] - 4 ? <Big t={8} out={c[0] - 14} size={100}>Seven baby steps</Big> : null}
      </L><L d={1.7}><Snow n={50} /></L>
    </Stage>;
  },
  starter: function StarterScene({ c, dur }) {
    const f = useCurrentFrame();
    return <Stage z={kf(f, [0, c[3], dur], [1.02, 1.1, 1.2])} x={kf(f, [0, c[3], dur], [60, 0, -90])} y={30}>
      <Alps sky={NIGHT} sun={[1550, 210]} night />
      <L><Hut x={700} y={860} s={1.5} lit={kf(f, [c[0], c[0] + 30], [0.3, 1])} /><ellipse cx={700} cy={880} rx={430} ry={40} fill="#FFD27A" opacity={0.2} />
        <Pine x={260} y={870} s={1.3} snow /><Pine x={1130} y={850} s={1} snow />
        <Person x={1010} y={915} s={1.05} o={climber} mood={f > c[1] && f < c[3] ? "worry" : "happy"} look={f > c[3] ? -1 : 1} pose={{ l: [20, 40], r: [20, 40] }} />
        {f > c[1] - 10 ? <g transform={`translate(${kf(f, [c[1] - 10, c[1] + 30], [700, 0])} 0)`}><Car x={1450} y={910} s={0.95} c="#3E8FB8" flip /><g transform="translate(1565 905)"><ellipse rx={40} ry={16} fill="#2a2432" /></g></g> : null}
        {f > c[1] ? <Tag t={c[1]} x={1450} y={590} size={48} r={4} fill="#E5484D" ink="#fff">Flat tyre</Tag> : null}
        <Pop t={c[2]} x={1690} y={440} out={c[3]}><Card r={-10} s={1.2} /><Draw d="M-90 -90L90 90M90 -90L-90 90" t={c[2] + 14} stroke="#E5484D" w={18} /></Pop>
        {f > c[0] ? <Count t={c[0]} to={1000} pre="$" x={1400} y={250} size={120} fill="#FFE27A" /> : null}
        <Tag t={c[0] + 20} x={1400} y={400} size={42}>starter emergency fund</Tag>
      </L><Fore /><Snow n={150} wind={f > c[1] ? 2.4 : 0.8} />
    </Stage>;
  },
  budget: function BudgetScene({ c, dur }) {
    const f = useCurrentFrame();
    const jobs: [string, string][] = [["Food", "#F2B632"], ["Rent", "#3E8FB8"], ["Transport", "#8E6BB8"], ["Debt", "#E5484D"]];
    return <Stage z={kf(f, [0, dur], [1, 1.1])}>
      <Room wall="#8FB3C9" floor="#8A5A3B" y={850}><Window x={960} y={300} w={420} h={300} sky="#5B8FD0"><Mountain x={210} y={310} w={480} h={230} c="#8FA5CE" /><Snow n={30} /></Window><g transform="translate(1630 260)"><Clock x={0} y={0} s={1} v={3} c="#E5484D" /></g></Room>
      <L><Person x={960} y={880} s={1.3} o={{ ...climber, wear: "sweater", style: "messy", scarf: undefined }} mood="happy" look={osc(f, 120, 0.9)} pose={{ l: [60, 30], r: [60, 30] }} />
        <Paper d={rr(160, 780, 1600, 46, 10)} fill="#A5653F" lift={16} dir={1} /><path d="M230 826V1100M1690 826V1100" stroke="#7B4A34" strokeWidth={44} />
        {jobs.map(([n, col], i) => { const x = 390 + i * 380; return <Pop key={n} t={c[i + 1]} x={x} y={780}><Paper d="M-96 0V-190H96V0Z" fill={mix("#ffffff", col, 0.35)} lift={10} /><path d="M-96 0V-190H96V0Z" fill={col} opacity={0.12} />{range(4).map((k) => <Coin key={k} x={-48 + (k % 3) * 46} y={-34 - Math.floor(k / 3) * 44} s={0.62 * S(f, c[i + 1] + 10 + k * 5)} />)}<rect x={-106} y={-212} width={212} height={34} rx={8} fill={col} /><Paper d={rr(-80, -150, 160, 54, 8)} fill="#FFFBF0" lift={4} /><T y={-122} size={34}>{n}</T></Pop>; })}
        {jobs.map((_, i) => <Flow key={i} t={c[i + 1]} until={c[i + 1] + 50} from={[960, 640]} to={[390 + i * 380, 600]} arc={170} n={4} v={26} s={0.75} />)}
        <Big t={c[0]} size={92}>Give every dollar a job</Big>
      </L><L d={1.4}><Drift c={["#FFF"]} n={14} /></L>
    </Stage>;
  },
  snowball: function SnowballScene({ c, dur }) {
    const f = useCurrentFrame();
    const x = kf(f, [0, c[2] - 20, c[2] + 6, c[3], c[3] + 40, c[4], dur], [220, 260, 620, 640, 1030, 1060, 1480]);
    const r = kf(f, [0, c[2], c[3], c[3] + 40, c[4], dur], [44, 58, 92, 128, 150, 205]);
    const h = [R(f, c[2] - 2, 26), R(f, c[3] + 34, 28), R(f, c[4] + 18, 30)];
    const gy = (q: number) => 640 + (q - 200) * 0.135;
    return <Stage z={kf(f, [0, dur], [1.1, 1])} x={kf(f, [0, c[2], dur], [-150, -80, 60])} y={20}>
      <Alps sky={["#4F7FC4", "#A8D0F0", "#FFF0E0"]} sun={[1500, 170]} />
      <L><Paper d={`M-300 ${gy(-300)}L2300 ${gy(2300)}V1400H-300Z`} fill="#F4F9FF" lift={22} /><path d={`M120 ${gy(120) + 12}L${x} ${gy(x) + 12}`} stroke="#C5D5EE" strokeWidth={r * 0.7} strokeLinecap="round" opacity={0.55} />
        <Boulder x={690} y={gy(690) + 14} s={0.86} label="Smallest" sub="hit first" c="#7F8CA8" hit={h[0]} />
        <Boulder x={1140} y={gy(1140) + 14} s={1.25} label="Next" sub="minimum" c="#6A7899" hit={h[1]} />
        <Boulder x={1640} y={gy(1640) + 14} s={1.75} label="Largest" sub="minimum" c="#56648A" hit={h[2]} />
        <Ball x={x} y={gy(x) - r * 0.93} r={r} rot={x * 0.9} />
        <Person x={x - r - 110} y={gy(x - r - 110) + 6} s={1} o={climber} mood="happy" look={1} pose={{ walk: 1.3, r: [84, 4], l: [70, 10], lean: 8 }} />
        <Big t={c[0]} size={90} out={c[4] - 6}>Smallest balance first</Big><Big t={c[4]} size={104}>Bigger with every win</Big>
      </L><Fore s={0.8} /><L d={1.6}><Snow n={70} wind={1.2} /></L>
    </Stage>;
  },
  example: function ExampleScene({ c, dur }) {
    const f = useCurrentFrame();
    const d: [string, number, string, number][] = [["Store card", 500, "#8E6BB8", 0], ["Credit card", 2000, "#E5484D", 50], ["Car loan", 6000, "#3E8FB8", 250]];
    const pay = f > c[5] ? 400 : f > c[4] ? 150 : f > c[3] ? 100 : 0;
    const lvl = [1 - R(f, c[4] - 40, 34), 1 - R(f, c[5] - 60, 46), 1 - 0.45 * R(f, c[5], 90)];
    return <Stage z={kf(f, [0, dur], [1, 1.06])}>
      <Alps sky={DUSK} sun={[960, 250]} ground={870} />
      <L>{d.map(([n, v, col], i) => { const x = 400 + i * 480; const h = 150 + i * 130; return <Pop key={n} t={c[i]} x={x} y={890}><Shadow rx={150} /><Paper d={rr(-130, -h - 10, 260, h + 10, 20)} fill="#DCE8F6" lift={14} /><clipPath id={`tk${i}`}><path d={rr(-116, -h + 4, 232, h - 18, 14)} /></clipPath><g clipPath={`url(#tk${i})`}><rect x={-116} y={-h + 4 + (h - 18) * (1 - lvl[i])} width={232} height={h} fill={col} /><path d={`M-116 ${-h + 4 + (h - 18) * (1 - lvl[i])}q58 -16 116 0t116 0v30h-232z`} fill={light(col, 0.25)} transform={`translate(${osc(f, 50, 6)} 0)`} /></g><T y={-h / 2 - 16} size={42} fill="#fff" o={lvl[i] > 0.02 ? 1 : 0}>{n}</T><T y={-h / 2 + 34} size={46} fill="#fff" font="head" o={lvl[i] > 0.02 ? 1 : 0}>{`$${v.toLocaleString("en-US")}`}</T>{lvl[i] <= 0.02 ? <g transform="rotate(-10)"><rect x={-100} y={-h / 2 - 40} width={200} height={76} rx={10} fill="#3FA66B" /><T y={-h / 2} size={48} fill="#fff" font="head">GONE</T></g> : null}</Pop>; })}
        {pay ? <><Tag t={c[3]} x={960} y={270} size={70} font="head" fill="#F2B632">{`$${pay} a month`}</Tag><Flow t={c[3]} from={[960, 330]} to={[f > c[5] ? 1360 : f > c[4] ? 880 : 400, f > c[5] ? 470 : f > c[4] ? 600 : 730]} arc={90} n={pay === 400 ? 12 : pay === 150 ? 6 : 4} v={34} s={0.8} /></> : null}
        <Big t={4} size={84}>The payment rolls forward</Big>
      </L><Fore s={0.7} /><L d={1.6}><Snow n={60} /></L>
    </Stage>;
  },
  race: function RaceScene({ c, dur }) {
    const f = useCurrentFrame();
    const a = kf(f, [c[0], dur], [0, 0.55]), s = kf(f, [c[2] - 60, c[3], dur], [0, 0.5, 0.72]);
    return <Stage z={kf(f, [0, dur], [1.02, 1.1])} y={kf(f, [0, dur], [30, -20])}>
      <Alps pines={false} ground={960} sky={["#3F6FB8", "#9CC8EC", "#FFE9D6"]} sun={[960, 170]} />
      <L><Paper d="M-100 1010L420 420L560 470L700 250L880 480L960 1010Z" fill="#7C93C4" lift={22} /><path d="M700 250L620 370L690 350L740 390L800 380Z" fill="#fff" /><Paper d="M960 1010L1060 640L1230 560L1340 380L1520 300L1660 520L2020 1010Z" fill="#8FA5CE" lift={22} /><path d="M1520 300L1340 380L1420 390L1480 370L1560 410L1600 420Z" fill="#fff" />
        <path d="M180 930L640 330" stroke="#fff" strokeWidth={9} strokeDasharray="3 22" strokeLinecap="round" /><path d="M1110 930L1240 780L1160 690L1330 600L1290 510L1480 380" stroke="#fff" strokeWidth={9} strokeDasharray="3 22" strokeLinecap="round" fill="none" />
        <Boulder x={470} y={600} s={0.95} label="High rate" sub="huge" c="#56648A" />
        <Person x={150 + a * 460} y={960 - a * 600} s={0.72} o={rival} mood={f > c[3] ? "worry" : "calm"} look={1} pose={{ walk: 0.8, lean: 10, r: [70, 30] }} />
        <g>{[[1240, 800], [1190, 690], [1330, 610]].map(([x, y], i) => <g key={i}><Boulder x={x} y={y} s={0.38 + i * 0.12} label="" sub="" c="#7F8CA8" hit={R(f, c[3] - 20 + i * 40, 26)} /></g>)}</g>
        <Person x={kf(s, [0, 0.18, 0.32, 0.5, 0.62, 0.8], [1090, 1230, 1150, 1310, 1280, 1420])} y={kf(s, [0, 0.18, 0.32, 0.5, 0.62, 0.8], [950, 800, 705, 620, 530, 430])} s={0.72} o={climber} mood="happy" look={1} pose={{ walk: 1.2, r: [60, 30] }} />
        <Tag t={c[0]} x={430} y={250} size={52} font="head" fill="#3E8FB8" ink="#fff" sub="highest rate first">Avalanche</Tag><Tag t={c[2]} x={1230} y={270} size={52} font="head" fill="#E5484D" ink="#fff" r={3} sub="smallest first">Snowball</Tag>
        <Tag t={c[1]} x={640} y={780} size={42} r={-4} fill="#F2B632">Cheaper overall</Tag><Tag t={c[3]} x={1640} y={720} size={42} r={4} fill="#BFE8C8">First win early</Tag>
      </L><L d={1.6}><Snow n={70} /></L>
    </Stage>;
  },
  evidence: function EvidenceScene({ c, dur }) {
    const f = useCurrentFrame();
    return <Stage z={kf(f, [0, dur], [1, 1.1])} x={kf(f, [0, dur], [50, -40])}>
      <Room wall="#5B7A9C" floor="#7B4A34" y={860}>{range(3).map((r) => <g key={r}><rect x={1180} y={230 + r * 200} width={640} height={18} fill="#6B432F" />{range(13).map((i) => { const h = rnd(`k${r}${i}`, 90, 150); return <rect key={i} x={1190 + i * 48} y={230 + r * 200 - h} width={42} height={h} rx={3} fill={["#E5484D", "#F2B632", "#2F6F73", "#F7FBFF", "#8E6BB8"][(i * 3 + r) % 5]} />; })}</g>)}</Room>
      <L><Table x={1330} y={930} w={760} /><Person x={1180} y={905} s={1.2} o={{ skin: "#E9B78F", hair: "#3a241a", style: "short", top: "#F7FBFF", wear: "coat", legs: "#4A4F63", glasses: true, extra: "#8FA5CE" }} look={-0.8} mood="calm" talk={f % 100 < 60} pose={{ l: [80, 10], r: [20, 30] }} /><Person x={1560} y={905} s={1.2} o={{ skin: "#C98B62", hair: "#241815", style: "curly", top: "#F7FBFF", wear: "coat", legs: "#4A4F63", extra: "#8FA5CE" }} look={-0.6} mood="happy" pose={{ l: [40, 80], r: [20, 30] }} holdL={<Paper d={rr(-34, -56, 68, 84, 5)} fill="#F2B632" lift={4} />} />
        <Pop t={c[0]} x={540} y={540}><Paper d={rr(-400, -330, 800, 640, 22)} fill="#FFFBF0" lift={20} dir={1} />
          <T x={0} y={-275} size={42}>Did they finish the program?</T>
          <path d="M-300 210V-200M-300 210H320" stroke="#1D2C54" strokeWidth={6} strokeLinecap="round" />
          <g><rect x={-210} y={210 - 170 * R(f, c[1] - 30, 30)} width={170} height={170 * R(f, c[1] - 30, 30)} fill="#A9B9D6" /><rect x={90} y={210 - 340 * R(f, c[1], 40)} width={170} height={340 * R(f, c[1], 40)} fill="#E5484D" /></g>
          <T x={-125} y={252} size={32}>few closed</T><T x={175} y={252} size={32}>many closed</T><T x={0} y={290} size={24} o={0.65}>Illustration, not to scale</T>
          {f > c[2] ? <g transform={at(175, -190, S(f, c[2]))}><path d="M0 -44L13 -14L46 -12L20 9L29 41L0 23L-29 41L-20 9L-46 -12L-13 -14Z" fill="#F2B632" /></g> : null}
        </Pop>
        <Tag t={c[3]} x={1370} y={150} size={44} fill="#F2B632" max={26} r={2}>Best when rates are close together</Tag>
      </L><L d={1.4}><Drift c={["#FFF"]} n={16} /></L>
    </Stage>;
  },
  cta: function CtaScene({ c, dur }) {
    const f = useCurrentFrame();
    const drop = (t: number, y: number) => { const e = Math.min(1, Math.max(0, (f - t + 10) / 12)); return y - (1 - e * e) * 800; };
    return <Stage z={kf(f, [0, dur], [1, 1.1])} y={10}>
      <Alps sky={["#3B5BA8", "#8FB8EC", "#FFD9C8"]} sun={[340, 220]} />
      <L><Pine x={250} y={880} s={1.5} snow /><Pine x={1720} y={890} s={1.4} snow />
        {f > c[1] - 12 ? <Ball x={960} y={drop(c[1], 760)} r={150} /> : null}{f > c[2] - 12 ? <Ball x={960} y={drop(c[2], 550)} r={112} /> : null}
        {f > c[3] - 12 ? <g transform={`translate(0 ${drop(c[3], 390) - 390})`}><Ball x={960} y={390} r={80} /><circle cx={932} cy={375} r={9} fill="#1D2C54" /><circle cx={988} cy={375} r={9} fill="#1D2C54" /><path d="M960 392L1034 408L960 412Z" fill="#F28C3B" />{range(5).map((i) => <circle key={i} cx={930 + i * 15} cy={428 + Math.sin((i / 4) * Math.PI) * 9} r={5} fill="#1D2C54" />)}<path d="M890 462Q960 496 1030 462L1026 492Q960 524 894 492Z" fill="#E5484D" /></g> : null}
        {f > c[2] ? <><Draw d="M856 540L700 440L668 456M700 440L696 402" t={c[2] + 8} stroke="#6a4632" /><Draw d={`M1064 540L1220 ${430 + osc(f, 24, 26)}`} t={c[2] + 8} stroke="#6a4632" />{[520, 556, 592].map((y, i) => <circle key={y} cx={960} cy={y} r={9} fill={["#E5484D", "#F2B632", "#3E8FB8"][i]} />)}</> : null}
        {f > c[4] - 12 ? <g transform={`translate(960 ${drop(c[4], 325)})`}><rect x={-92} y={-12} width={184} height={20} rx={8} fill="#1D2C54" /><Paper d="M-58 -10V-112H58V-10Z" fill="#2B3E70" lift={6} dir={1} /><rect x={-58} y={-40} width={116} height={20} fill="#E5484D" /></g> : null}
        <Tag t={c[1]} x={1370} y={800} size={50} fill="#E5484D" ink="#fff" sub="the base">Like</Tag><Tag t={c[2]} x={530} y={590} size={50} fill="#F2B632" r={3} max={30} sub="smallest debt or highest rate?">Comment</Tag><Tag t={c[3]} x={1370} y={440} size={50} fill="#3E8FB8" ink="#fff" sub="with a fellow climber">Share</Tag><Tag t={c[4]} x={530} y={260} size={62} font="head" fill="#3FA66B" ink="#fff" r={-4} sub="that's the hat">Subscribe</Tag>
        <Person x={1580} y={920} s={1.05} o={climber} mood="happy" look={-1} flip pose={{ r: [140, 10], l: [140 + osc(f, 14, 12), 10] }} />
      </L><Snow n={110} />
    </Stage>;
  },
  net: function NetScene({ c, dur }) {
    const f = useCurrentFrame();
    const fall = R(f, c[2], 40, (t) => t * t);
    const by = 360 + fall * 330 - (f > c[2] + 40 ? Math.abs(Math.sin((f - c[2] - 40) / 7)) * 90 * Math.exp(-(f - c[2] - 40) / 26) : 0);
    return <Stage z={kf(f, [0, c[2], dur], [1, 1.06, 1.12])} y={kf(f, [0, dur], [0, 20])}>
      <Alps sky={["#4F7FC4", "#B4D6F0", "#FFEFE0"]} sun={[960, 190]} ground={900} />
      <L><Paper d="M-300 340H470L560 420L520 640L600 1200H-300Z" fill="#8FA5CE" lift={22} /><path d="M-300 340H470L540 402Q400 380 260 400Q80 420 -300 392Z" fill="#fff" /><Paper d="M2220 340H1450L1370 430L1410 640L1330 1200H2220Z" fill="#8FA5CE" lift={22} /><path d="M2220 340H1450L1386 410Q1540 384 1700 402Q1900 420 2220 392Z" fill="#fff" />
        <Hut x={210} y={352} s={0.72} /><House x={1730} y={352} s={0.95} wall="#B8784A" roof="#7A3B34" lit={1} snow smoke door="#3E5A78" />
        <path d={`M470 344Q960 ${372 + (fall > 0 && fall < 0.3 ? 40 : 0)} 1450 344`} stroke="#5b3a2a" strokeWidth={7} fill="none" />
        {/* the net */}
        <g transform={`translate(0 ${f > c[2] + 36 ? Math.max(0, by - 640) * 0.8 : 0})`} stroke="#F2B632" strokeWidth={6} fill="none" opacity={R(f, c[0], 20)}>{range(12).map((i) => <path key={i} d={`M${540 + i * 34} ${700 + Math.sin((i / 24) * Math.PI) * 60}L${880 + i * 42} ${730 + Math.cos((i / 24) * Math.PI) * 26}`} />)}<path d="M530 690Q960 830 1390 690M536 720Q960 866 1384 720M546 750Q960 900 1374 750" />{range(15).map((i) => { const x = 560 + i * 57; const s = Math.sin(((x - 530) / 860) * Math.PI) * 70; return <path key={`v${i}`} d={`M${x} ${690 + s}V${752 + s}`} />; })}</g>
        <Person x={kf(f, [0, c[2]], [560, 960])} y={by} s={0.85} o={climber} mood={fall > 0 && f < c[3] ? "wow" : "happy"} look={1} pose={fall > 0.05 && f < c[3] + 10 ? { l: [150, 10], r: [150, 10] } : { l: [88, 0], r: [88, 0], walk: f < c[2] ? 0.5 : 0 }} />
        <Tag t={c[0]} x={310} y={640} size={42} font="head" sub="of living costs">{f > c[1] ? "3 to 6 months" : "3 months"}</Tag>
        <Big t={c[3]} size={100}>Caught</Big>
      </L><Snow n={70} />
    </Stage>;
  },
  invest: function InvestScene({ c, dur }) {
    const f = useCurrentFrame();
    const done = f > c[3];
    return <Stage z={kf(f, [0, c[3], dur], [1, 1.03, 1.14])} y={kf(f, [0, c[3], dur], [30, 10, -80])} x={kf(f, [c[3], dur], [0, 130])}>
      <Alps sky={["#F2937A", "#FFD0A0", "#FFF0D0"]} sun={[1420, 260]} pines={false} ground={960} far="#8A6A9A" />
      <L><Paper d="M-200 1010L200 820L520 760L780 600L1060 540L1240 380L1400 300L1560 400L2100 1010Z" fill="#9A86B8" lift={24} /><path d="M1400 300L1240 380L1310 390L1370 366L1440 400L1500 380L1560 400Z" fill="#fff" />
        <Pop t={c[0]} x={330} y={790}><Pine x={0} y={0} s={0.9} c="#3FA66B" />{range(8).map((i) => <Coin key={i} x={rnd("ci" + i, -46, 46)} y={rnd("cj" + i, -170, -50)} s={0.42} spin={f / 14 + i} />)}</Pop><Tag t={c[0]} x={330} y={870} size={42} sub="for retirement" out={c[3] - 6}>15%</Tag>
        <Pop t={c[1]} x={700} y={650} s={1}><g transform="translate(0 -70)"><Paper d="M0 -50L120 -4L0 44L-120 -4Z" fill="#1D2C54" /><path d="M-62 22V66Q0 96 62 66V22" fill="#2B3E70" /><path d="M110 0V54" stroke="#F2B632" strokeWidth={7} /><circle cx={110} cy={62} r={9} fill="#F2B632" /></g></Pop><Tag t={c[1]} x={700} y={735} size={40} r={2}>Education</Tag>
        <Pop t={c[2]} x={1080} y={548}><House x={0} y={0} s={0.52} lit={1} /></Pop><Tag t={c[2]} x={1080} y={625} size={40}>Home, paid off</Tag>
        <g transform="translate(1400 306)"><path d="M0 0V-140" stroke="#5b3a2a" strokeWidth={9} /><Paper d={`M0 -140L${110 + osc(f, 26, 8)} -112L0 -80Z`} fill="#F2B632" lift={6} /></g>
        <Person x={done ? 1450 : kf(f, [0, c[0], c[1], c[2], c[3]], [160, 470, 850, 1230, 1340])} y={done ? 330 : kf(f, [0, c[0], c[1], c[2], c[3]], [850, 775, 585, 405, 340])} s={0.62} o={climber} mood="happy" look={1} pose={done ? { l: [150, 6], r: [70, 20] } : { walk: 1 }} />
        {done ? <Flow t={c[3]} from={[1490, 200]} to={[1800, 700]} arc={170} n={9} v={60} s={1} item={(i) => (i % 2 ? <Heart s={0.9} /> : <Coin />)} /> : null}
        <Big t={c[3]} size={84} x={720}>Build wealth, and give</Big>
      </L><L d={1.6}><Drift kind="petal" c={["#FFF", "#FFE0C8"]} n={26} /></L>
    </Stage>;
  },
  match: function MatchScene({ c, dur }) {
    const f = useCurrentFrame();
    return <Stage z={kf(f, [0, dur], [1, 1.09])}>
      <Room wall="#B9CDE0" floor="#8A5A3B" y={850}><Window x={960} y={330} w={460} h={350} sky="#5B8FD0"><Mountain x={230} y={360} w={520} h={270} c="#8FA5CE" /></Window></Room>
      <L><Person x={430} y={905} s={1.25} o={{ ...climber, style: "messy", wear: "hoodie", scarf: undefined }} mood={f > c[0] ? "happy" : "calm"} look={1} pose={{ r: [70, 20], l: [14, 16] }} /><Person x={1490} y={905} s={1.25} flip o={{ skin: "#C98B62", hair: "#241815", style: "bun", top: "#35506E", wear: "suit", legs: "#2B2350" }} mood="happy" look={1} pose={{ r: [70, 20], l: [14, 16] }} />
        <Table x={960} y={920} w={640} c="#8A5236" />
        <Stack x={840} y={778} n={kf(f, [20, c[0]], [0, 9])} s={1.2} c="#F2B632" /><Stack x={1080} y={778} n={kf(f, [c[0], c[0] + 45], [0, 9])} s={1.2} c="#3FA66B" />
        <Flow t={16} until={c[0]} from={[520, 650]} to={[840, 660]} arc={90} n={3} v={34} s={0.8} /><Flow t={c[0]} until={c[2]} from={[1400, 650]} to={[1080, 660]} arc={90} n={4} v={28} s={0.8} item={(i) => <Coin c="#3FA66B" spin={f / 8 + i} />} />
        <Tag t={20} x={760} y={500} size={42}>You</Tag><Tag t={c[0]} x={1170} y={500} size={42} fill="#BFE8C8" r={3}>Your employer</Tag>
        <Big t={c[1]} size={100}>Take the free money</Big>
        {f > c[2] ? <g opacity={R(f, c[2], 14)}>{range(8).map((i) => <Pop key={i} t={c[2] + i * 5} x={540 + i * 120} y={290}><Paper d={rr(-46, -46, 92, 92, 10)} fill="#FFFBF0" lift={7} dir={1} /><rect x={-46} y={-46} width={92} height={24} rx={8} fill="#E5484D" /><T y={14} size={32}>{`Yr ${i + 1}`}</T></Pop>)}</g> : null}
      </L><L d={1.4}><Drift c={["#FFF"]} n={14} /></L>
    </Stage>;
  },
  twelve: function TwelveScene({ c, dur }) {
    const f = useCurrentFrame();
    const line = (g: number, amp: number) => range(25).map((i) => `${i ? "L" : "M"}${i * 40} ${-(Math.pow(1 + g, i * 1.25) - 1) * 13 + Math.sin(i * 1.7) * amp * (i / 12)}`).join("");
    return <Stage z={kf(f, [0, dur], [1, 1.07])}>
      <Alps sky={NIGHT} sun={[1600, 180]} night pines={false} ground={930} />
      <L><g transform="translate(300 830)"><path d="M0 -600V0H1000" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
        <Draw d={line(0.12, 0)} t={c[0]} len={50} stroke="#F2B632" w={11} /><Draw d={line(0.1, 26)} t={c[1]} len={90} stroke="#8FD0E8" w={11} />
        <Tag t={c[0] + 36} x={870} y={-500} size={46} fill="#F2B632">12% plan</Tag><Tag t={c[1] + 60} x={1130} y={-210} size={46} fill="#8FD0E8" r={3} sub="and bumpy">Nearer 10%</Tag></g>
        {f > c[2] ? <g><Cloud x={760} y={250} s={0.9} c="#8C98B8" v={0.1} /><Draw d="M760 280L730 350H775L740 430" t={c[2]} len={8} stroke="#FFE27A" w={12} /></g> : null}
        <Pop t={c[3]} x={1600} y={760}><g transform={`translate(${-R(f, c[3] + 14, 24) * 40} ${R(f, c[3] + 14, 24) * 20}) rotate(-12)`}><clipPath id="cl"><path d="M-110 -80H0L16 -40L-12 0L16 40L0 80H-110Z" /></clipPath><g clipPath="url(#cl)"><Card s={1.3} c="#E5484D" /></g></g><g transform={`translate(${R(f, c[3] + 14, 24) * 60} ${R(f, c[3] + 14, 24) * 30}) rotate(10)`}><clipPath id="cr"><path d="M130 -80H0L16 -40L-12 0L16 40L0 80H130Z" /></clipPath><g clipPath="url(#cr)"><Card s={1.3} c="#E5484D" /></g></g></Pop>
        <Big t={6} size={88}>Plan with a smaller number</Big>
      </L><Snow n={80} wind={f > c[2] ? 2.2 : 0.7} />
    </Stage>;
  },
  which: function WhichScene({ c, dur }) {
    const f = useCurrentFrame();
    return <Stage z={kf(f, [0, dur], [1, 1.1])} y={kf(f, [0, dur], [10, 0])}>
      <Alps sky={["#4F7FC4", "#B9DCF2", "#FFE9D6"]} sun={[960, 200]} />
      <L><path d="M960 1000Q940 860 640 760T160 640M960 1000Q960 840 960 690M960 1000Q980 860 1280 760T1780 640" stroke="#C5D5EE" strokeWidth={70} fill="none" strokeLinecap="round" /><Paper d={rr(944, 300, 32, 560, 8)} fill="#6B432F" />
        {[["Payday loan? Now.", "#E5484D", 1, 320, c[0]], ["Rates close? Snowball.", "#F2B632", -1, 460, c[1]], ["Love spreadsheets? Avalanche.", "#3E8FB8", 1, 600, c[2]]].map(([n, col, d, y, t]) => <Pop key={n as string} t={t as number} x={960} y={y as number}><Paper d={`M${-(d as number) * 60} -56H${(d as number) * 560}L${(d as number) * 620} 0L${(d as number) * 560} 56H${-(d as number) * 60}Z`} fill={col as string} /><T x={(d as number) * 250} y={2} size={40} fill={col === "#F2B632" ? undefined : "#fff"} max={34}>{n as string}</T></Pop>)}
        <Person x={780} y={935} s={0.9} o={climber} mood={f > c[3] ? "happy" : "calm"} look={f > c[1] && f < c[2] ? -0.6 : 0.9} pose={{ l: [18, 100], r: f > c[3] ? [150, 6] : [14, 14] }} />
        <Big t={c[3]} size={88}>The best plan is the one you finish</Big>
      </L><Fore s={0.85} /><L d={1.6}><Snow n={60} /></L>
    </Stage>;
  },
  plan: function PlanScene({ c, dur }) {
    const f = useCurrentFrame();
    const flags: [string, React.ReactNode][] = [["List every debt", <Paperwork key="a" x={0} y={0} s={0.42} title="Debts" rows={["Balance", "Rate"]} />], ["Small safety fund", <Piggy key="b" y={56} s={0.68} />], ["Pick your order", <g key="c"><Ball x={-40} y={24} r={24} /><Ball x={26} y={8} r={40} /></g>], ["Hit number one", <g key="d"><Boulder x={0} y={56} s={0.6} label="" sub="" c="#7F8CA8" /><Draw d="M-60 -50L60 50M60 -50L-60 50" t={c[3] + 16} stroke="#E5484D" w={16} /></g>]];
    return <Stage z={kf(f, [0, dur], [1, 1.05])}>
      <Alps sky={["#5B8FD0", "#C3E0F4", "#FFF3E4"]} sun={[1650, 160]} ground={890} />
      <L><path d="M100 330Q960 250 1820 330" stroke="#5b3a2a" strokeWidth={9} fill="none" />
        {flags.map(([n, art], i) => { const x = 350 + i * 407; const y = 330 - Math.sin(((x - 100) / 1720) * Math.PI) * 42; const e = S(f, c[i], 10); return e > 0 ? <g key={n} transform={`translate(${x} ${y}) rotate(${osc(f, 80, 1.8, i / 4) + (1 - e) * 30})`} opacity={Math.min(1, e * 2)}><Paper d="M-170 0H170V390L0 440L-170 390Z" fill={["#FFFBF0", "#FFE9C8", "#D9ECF8", "#FFD9D4"][i]} lift={14} dir={1} /><path d="M-170 0H170V22H-170Z" fill="#E5484D" /><circle cy={76} r={38} fill="#1D2C54" /><T y={78} size={46} fill="#fff" font="head">{i + 1}</T><g transform="translate(0 205)">{art}</g><T y={342} size={40} max={13}>{n}</T></g> : null; })}
        <Person x={kf(f, [0, dur], [140, 1780])} y={945} s={0.6} o={climber} mood="happy" look={1} pose={{ walk: 0.9 }} /><Big t={4} size={92} y={110}>Start at the bottom</Big>
      </L><L d={1.6}><Snow n={60} /></L>
    </Stage>;
  },
  close: function CloseScene({ c, dur }) {
    const f = useCurrentFrame();
    const go = R(f, c[1] - 10, dur - c[1] - 30);
    const r = f < c[1] - 10 ? 34 : 34 + go * 240;
    return <Stage z={kf(f, [0, c[1], dur], [1.35, 1.25, 1])} x={kf(f, [0, c[1], dur], [-260, -230, 0])} y={kf(f, [0, c[1], dur], [10, 10, 0])}>
      <Alps sky={DUSK} sun={[1350, 330]} />
      <L><Paper d="M-300 560Q300 600 800 740T1500 880L2300 900V1400H-300Z" fill="#F0F3FF" lift={24} /><Hut x={1640} y={900} s={0.8} />
        <Person x={560} y={690} s={0.95} o={climber} mood="happy" look={1} pose={f > c[1] - 10 ? { r: [95, 5], l: [120, 10] } : { r: [60, 50], l: [14, 20] }} />
        {f < c[1] - 10 ? <Ball x={648} y={470} r={r} /> : <Ball x={660 + go * 560} y={kf(go, [0, 1], [690, 840]) - r * 0.95} r={r * 0.8} rot={go * 900} />}
        <Big t={c[0]} size={96} out={c[1] - 4}>Make the first one small</Big><Big t={c[1]} size={110}>Then let it roll</Big>
        <Tag t={dur - 72} x={960} y={260} size={42} font="hand">Thank you for watching</Tag>
      </L><Fore /><Snow n={110} />
    </Stage>;
  },
  thumb: () => <Stage><Alps sun={[1650, 160]} pines /><L><Paper d="M-300 560Q300 620 800 780T1500 960L2300 1000V1400H-300Z" fill="#F4F9FF" lift={24} /><Ball x={1330} y={600} r={330} rot={20} /><Boulder x={1790} y={1010} s={1.2} label="DEBT" sub="" c="#56648A" /><Person x={800} y={990} s={1.35} o={climber} mood="happy" look={1} pose={{ r: [85, 5], l: [70, 10], lean: 8 }} /><Big x={560} y={270} t={-99} size={165} max={12} fill="#FFE27A" world>Smallest debt first?</Big></L><L d={1.6}><Snow n={60} /></L></Stage>,
};
export default film;
