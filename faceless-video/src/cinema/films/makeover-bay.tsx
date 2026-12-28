import { useCurrentFrame } from "remotion";
import type { SceneP } from "../Film";
import { Lantern, Star } from "../cast";
import { Burst } from "../cuts";
import { Draw, L, Paper, Pop, R, S, Shadow, Stage, T, Tag, at, kf, osc, range, rnd, rr } from "../lib";
import { Glow, Grade, Rain, flash, shake } from "../light";
import { Bag, Coin, Flow, House, Pine, Room, Snow, Window } from "../props";
import { Folk } from "../villagers";
import { Alps, Bill, Sled } from "./makeover-sample";

/** How Ezra begins to climb out: a jar of ten coins, a hole in the roof, and the sale of the sled. */
const Glass: React.FC<{ n: number }> = ({ n }) => (
  <g>
    <path d="M-92 0V-196Q-92 -224 -66 -230H66Q92 -224 92 -196V0Q92 12 76 12H-76Q-92 12 -92 0Z" fill="#DDF1FF" opacity={0.4} />
    {range(10).map((i) => { const e = Math.min(1, Math.max(0, n - i)); return e > 0 ? <Coin key={i} x={-50 + (i % 3) * 50 + (Math.floor(i / 3) % 2) * 12} y={-18 - Math.floor(i / 3) * 40 - (1 - e) * 300} s={0.82} /> : null; })}
    <path d="M-92 0V-196Q-92 -224 -66 -230H66Q92 -224 92 -196V0Q92 12 76 12H-76Q-92 12 -92 0Z" fill="none" stroke="#fff" strokeWidth={8} opacity={0.85} />
    <path d="M-68 -180V-60" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.6} />
  </g>
);
const Bowl: React.FC = () => <g><Paper d="M-84 -56H84Q78 4 40 6H-40Q-78 4 -84 -56Z" fill="#5C86B8" lift={7} dir={1} /><ellipse cy={-56} rx={84} ry={15} fill="#E8D9A8" />{[-34, 6, 40].map((x, i) => <circle key={x} cx={x} cy={-60 + (i % 2) * 6} r={13} fill={i % 2 ? "#F7EFE0" : "#C9A0C8"} />)}</g>;
const Plank: React.FC<{ y: number }> = ({ y }) => <g><Paper d={rr(110, y, 1700, 58, 14)} fill="#A5653F" lift={16} dir={1} /><path d={`M200 ${y + 58}V1300M1720 ${y + 58}V1300`} stroke="#7B4A34" strokeWidth={46} /></g>;

/** Three weeks at the kitchen table. */
export const JarHome: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const n = R(f, c[1] - 4, Math.max(40, c[2] - c[1] - 20), (t) => t) * 10;
  const week = Math.min(3, 1 + Math.floor((n / 10) * 3));
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.14])} x={kf(f, [0, dur], [-30, 30])}>
      <Room wall="#6E5A78" floor="#4E3340" y={860}><Window x={1530} y={310} w={330} h={300} sky="#2C3E7A"><Snow n={26} /></Window></Room>
      <L><Glow x={960} y={600} r={800} o={0.45} flicker />
        <g transform="translate(330 290) rotate(-3)"><Paper d={rr(-120, -110, 240, 250, 12)} fill="#FFF8E6" lift={8} dir={1} /><rect x={-120} y={-110} width={240} height={56} rx={10} fill="#D2402F" /><T y={-80} size={36} fill="#fff">week</T><T y={42} size={130} font="head">{week}</T></g>
        <Star who="young" x={960} y={985} s={1.5} feel={f > c[2] - 24 ? "grit" : f > c[1] ? "happy" : "calm"} look={f > c[2] - 24 ? 0.7 : -0.6} pose={{ l: [54 + osc(f, 22, 8), 54], r: f > c[2] - 24 ? [44, 100 + osc(f, 26, 10)] : [30, 60] }} holdR={f > c[2] - 24 ? <path d="M0 10L34 -50M34 -50q16 -22 26 -10t-18 24z" stroke="#D9DDE8" strokeWidth={9} fill="#D9DDE8" strokeLinecap="round" /> : undefined} />
        <Plank y={770} />
        <g transform={at(570, 758, S(f, c[0] - 4, 14))}><Shadow rx={100} /><Glass n={n} /></g>
        {f > c[1] ? <Tag t={c[1]} x={570} y={470} size={56} font="head" fill="#E9B44C">10 coins</Tag> : null}
        <Pop t={c[2] - 26} x={1340} y={764}><Bowl /></Pop>
        {f > c[2] - 10 ? <Tag t={c[2] - 10} x={1500} y={620} size={42} r={4} fill="#FFF3DC">turnip soup, again</Tag> : null}
      </L>
    </Stage>
  );
};
/** The storm takes a piece of the roof, and this time there is a jar. */
export const Leak: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const open = R(f, c[4] - 4, 9), fix = R(f, c[6] + 34, 26), hole = open;
  const bolt = Math.max(flash(f, c[3]), flash(f, c[4] - 4) * 0.8);
  const n = 10 - R(f, c[6], 34, (t) => t) * 10;
  return (
    <Stage z={kf(f, [0, c[4], c[4] + 12, dur], [1.02, 1.05, 1.1, 1.04])} x={shake(f, c[4] - 2, 20)}>
      <Room wall="#54486A" floor="#3E2B3C" y={860}><Window x={1600} y={330} w={300} h={280} sky="#182250"><Rain o={0.6} />{bolt > 0.1 ? <rect x={-20} y={-20} width={400} height={400} fill="#DCE6FF" opacity={bolt} /> : null}</Window></Room>
      <L>
        {hole > 0 ? <g transform={at(960, 0, hole)}><path d="M-330 -80H340L300 60L230 40L190 130L110 90L40 170L-40 110L-120 150L-170 70L-260 96Z" fill="#101A44" /><path d="M-60 -60L20 20L-20 34L50 120" stroke="#FFF3B0" strokeWidth={10} fill="none" opacity={bolt} /><path d="M-330 -80H340L300 60L230 40L190 130L110 90L40 170L-40 110L-120 150L-170 70L-260 96Z" fill="none" stroke="#8A5A3B" strokeWidth={16} strokeLinejoin="round" /></g> : null}
        {hole > 0 && fix < 1 ? <g stroke="#9DBBF0" strokeWidth={6} strokeLinecap="round" opacity={0.75 * (1 - fix)}>{range(34).map((i) => { const y = ((rnd("lk" + i, 0, 900) + f * 34) % 900) + 40; return <path key={i} d={`M${960 + rnd("lx" + i, -220, 220)} ${y}v46`} />; })}</g> : null}
        {range(7).map((i) => { const q = R(f, c[4] - 2, 30, (t) => t); return q > 0 && q < 1 ? <g key={i} transform={at(960 + rnd("pk" + i, -1, 1) * 420 * q, 60 + q * q * 800, 1, q * 300 * (i % 2 ? 1 : -1))}><Paper d="M-60 -12H60V12H-60Z" fill={i % 2 ? "#8A5A3B" : "#A5653F"} /></g> : null; })}
        <Glow x={360} y={560} r={520} o={0.35} flicker />
        <Star who="young" x={f > c[6] - 6 ? 760 : 900} y={985} s={1.42} feel={f > c[6] + 30 ? "happy" : f > c[5] - 6 ? "grit" : f > c[4] - 4 ? "wow" : "calm"} look={f > c[5] - 6 ? 0.8 : 0.1} pose={f > c[6] - 6 ? { l: [20, 20], r: [84, 24] } : f > c[4] - 4 && f < c[5] - 6 ? { l: [150, 10], r: [150, 10] } : { l: [30, 60], r: [30, 60] }} />
        {f > c[6] - 4 ? <Folk who="tam" x={kf(f, [c[6] - 4, c[6] + 16], [2100, 1330])} y={985} s={1.36} feel="happy" look={-0.8} pose={{ l: f > c[6] + 34 ? [88, 44 + osc(f, 9, 24)] : [80, 24], r: [20, 20] }} holdL={f > c[6] + 30 ? <g transform="rotate(20)"><path d="M0 30V-70" stroke="#8A5A3B" strokeWidth={13} strokeLinecap="round" /><Paper d={rr(-44, -96, 88, 38, 8)} fill="#7F8CA8" lift={4} dir={1} /></g> : undefined} /> : null}
        {fix > 0 ? <g>{[-1, 0, 1].map((i) => { const e = S(f, c[6] + 34 + (i + 1) * 9); return e > 0 ? <g key={i} transform={at(960 + i * 40, 30 + (i + 1) * 54, e, i * 3)}><Paper d={rr(-380, -28, 760, 56, 8)} fill={["#C98F5E", "#B87C4C", "#D9A06C"][i + 1]} lift={8} dir={1} />{[-340, 340].map((x) => <circle key={x} cx={x} r={8} fill="#5b3a2a" />)}</g> : null; })}</g> : null}
        {f > c[5] - 6 && f < c[6] - 4 ? <Pop t={c[5] - 6} x={1330} y={470}><Bill s={2.2} n={10} c="#C8402F" r={-5} /><T y={-196} size={46} fill="#fff" font="head">On credit?</T><Draw d="M-130 -150L130 150M130 -150L-130 150" t={c[5] + 12} len={10} stroke="#E5484D" w={24} /></Pop> : null}
        <Paper d={rr(140, 790, 500, 46, 12)} fill="#A5653F" lift={12} dir={1} /><path d="M200 836V1300M580 836V1300" stroke="#7B4A34" strokeWidth={36} />
        <g transform={at(360, 778)}><Shadow rx={100} /><Glass n={n} /></g>
        {f > c[6] ? <Flow t={c[6]} until={c[6] + 44} from={[420, 580]} to={[1220, 640]} arc={170} n={5} v={24} s={0.8} /> : null}
        {f > c[6] + 40 ? <Tag t={c[6] + 40} x={360} y={440} size={56} font="head" fill="#2E9A66" ink="#fff">No new debt</Tag> : null}
      </L>
      <Grade c="#3A3A80" o={0.22} />{bolt > 0.1 ? <rect x={-300} y={-300} width={2600} height={1700} fill="#E6EDFF" opacity={bolt * 0.45} /> : null}
    </Stage>
  );
};
/** The sled goes to a better home, down the hill and out of the story. */
export const SellSled: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const go = R(f, c[8] + 14, Math.max(30, dur - c[8] - 8), (t) => t * t);
  const sold = f > c[8] - 2;
  return (
    <Stage z={kf(f, [0, dur], [1.12, 1.02])} x={kf(f, [0, dur], [-20, 40])}>
      <Alps sky={["#4C86CC", "#A8D2EF", "#FFE6CB"]} ground={890} sun={[1560, 220]} />
      <L><House x={230} y={895} s={1} snow smoke wall="#C98A5E" roof="#5E4470" lit={0.6} />
        <Star who="young" x={680} y={975} s={1.3} feel={sold ? (f > c[8] + 40 ? "happy" : "sad") : "sad"} look={0.9} pose={sold ? { l: [20, 10], r: [118 + osc(f, 16, 18), 14] } : { l: [30, 60], r: [74, 10] }} holdL={sold ? <g transform="translate(0 40)"><Bag s={0.62} /></g> : undefined} />
        <g transform={`translate(${1180 + go * 1100} ${985 + go * 60}) rotate(${go * 9})`}>
          <Shadow rx={220} />{sold ? <Folk who="duke" x={0} y={-84} s={1.05} feel="joy" look={0.6} pose={{ l: [140, 10], r: [140, 10] }} /> : null}
          <Sled s={1.6} />
          {!sold ? <><Pop t={c[7]} x={0} y={-150}><Paper d="M-14 0Q-90 -60 -96 -10Q-80 34 -14 8ZM14 0Q90 -60 96 -10Q80 34 14 8Z" fill="#E9B44C" lift={5} dir={1} /><circle r={20} fill="#C98F2E" /></Pop></> : null}
        </g>
        {!sold ? <Folk who="duke" x={1600} y={975} s={1.25} feel="wow" look={-0.9} pose={{ l: [80, 30], r: [20, 20] }} /> : null}
        {sold ? <><Flow t={c[8] - 2} until={c[8] + 30} from={[1180, 560]} to={[720, 720]} arc={180} n={6} v={20} s={0.9} /><Burst x={1180} y={940} q={R(f, c[8] + 14, 26)} n={18} /><Pop t={c[8]} x={960} y={330}><g transform="rotate(-8)"><Paper d={rr(-190, -72, 380, 144, 20)} fill="#D2402F" lift={10} dir={1} /><T size={110} fill="#fff" font="head">SOLD</T></g></Pop></> : null}
        <g transform="translate(118 610)"><Lantern s={0.7} lit={0} /></g>
        <Pine x={1830} y={900} s={1.4} snow c="#2F6660" />
      </L><L d={1.5}><Snow n={60} /></L>
    </Stage>
  );
};
