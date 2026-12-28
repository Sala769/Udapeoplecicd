import { useCurrentFrame } from "remotion";
import type { Film } from ".";
import type { SceneP } from "../Film";
import { Lantern, Star } from "../cast";
import { Cuts, Glints } from "../cuts";
import { Elephant } from "../elephant";
import { OpenBook } from "../harbor";
import { Big, L, Paper, Pop, R, S, Shadow, Stage, T, Tag, at, dark, kf, light, mix, osc, range, rnd, rr } from "../lib";
import { Glow } from "../light";
import { Outfit, Person } from "../people";
import { Bag, Book, Bush, Car, City, Clouds, Coin, Drift, Flow, Heart, Hill, House, Mountain, Note, Palm, Room, Sea, Shop, Sky, Stack, Stars, Sun, Table, Tree, Window } from "../props";
import { Lamproom } from "./ezra";
import { DoorRoom } from "./intelligent-bay";
import { Notebook, Point, Steps } from "./psychology";
import { Night } from "./psychology-bay";
import { AskHer, Boast, Gardeners, Gift, HayField, HayMath, HowMuch, InOut, InTheStraw, LoveIt, MoveBoats, Needs, OldLady, Peanut, Pocket, Poorer, Push, Rides, RoofEaten, StableLit, Stuck, WhichWay } from "./richdad-bay";

/** Rich Dad Poor Dad, told by Ezra. Fortuna the elephant is in richdad-bay.tsx. */
const poor: Outfit = { skin: "#C98B62", hair: "#2B1C18", style: "part", top: "#7F93A8", wear: "shirt", tie: "#4A5B78", legs: "#4A4F63", glasses: true };
const rich: Outfit = { skin: "#B97B52", hair: "#241815", style: "hat", top: "#E2653F", wear: "aloha", legs: "#E9D8B4", extra: "#FFF0D0", stache: true };
const boy: Outfit = { skin: "#D39A70", hair: "#3A231B", style: "messy", top: "#F2B632", wear: "tee", legs: "#2F6F73", kid: true };
const mike: Outfit = { skin: "#B97B52", hair: "#1E1412", style: "curly", top: "#3FA08C", wear: "tee", legs: "#7A4A3A", kid: true };
const worker: Outfit = { skin: "#D9A27A", hair: "#5A3524", style: "short", top: "#6C7FA6", wear: "shirt", tie: "#B5433A" };
const DAY: [string, string, string] = ["#2F9FB0", "#8FD6CE", "#FFE6B0"];
const SUNSET: [string, string, string] = ["#5B2A62", "#EE6C52", "#FFD07A"];

/** The island the whole film lives on. */
const Island: React.FC<{ sky?: [string, string, string]; sea?: string; sand?: string; sun?: [number, number]; palms?: boolean; ground?: number; night?: boolean }> = ({ sky = DAY, sea = "#1E8C97", sand = "#F2CF92", sun = [1480, 240], palms = true, ground = 800, night }) => (
  <>
    <L d={0}><Sky c={sky} />{night ? <Stars /> : null}</L>
    <L d={0.08}><Sun x={sun[0]} y={sun[1]} c={night ? "#FFF1C9" : "#FFD36B"} moon={night} rays={!night} /></L>
    <L d={0.15}><Clouds c={mix("#FFF7EA", sky[1], night ? 0.6 : 0.15)} y={170} /></L>
    <L d={0.22}><Mountain x={420} y={690} w={980} h={330} c={mix("#4F7F7A", sky[1], 0.35)} snow={mix("#6FA08C", sky[1], 0.2)} seed="v1" /><Mountain x={1240} y={690} w={760} h={220} c={mix("#4F7F7A", sky[1], 0.5)} snow={mix("#6FA08C", sky[1], 0.4)} seed="v2" /></L>
    <L d={0.3}><Sea y={650} c={sea} n={4} /></L>
    <L d={0.75}><Hill y={ground - 30} amp={18} c={mix(sand, "#8FB06A", 0.55)} seed="isl" /></L>
    <L><Hill y={ground} amp={10} c={sand} seed="sand" grass />{palms ? <><Palm x={110} y={ground + 40} s={1.25} /><Palm x={1840} y={ground + 50} s={1.35} flip /></> : null}</L>
  </>
);
const Front: React.FC<{ c?: string }> = ({ c = "#1F5F55" }) => <L d={1.5}><Bush x={20} y={1110} s={2} c={c} fl="#F26B4E" /><Bush x={1930} y={1120} s={2.1} c={dark(c, 0.15)} fl="#F2B632" /></L>;


/* ================= the book's island ================= */
const Fathers: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage x={kf(f, [0, c[1] - 10, c[1] + 25, c[2] - 10, c[2] + 25, dur], [0, 0, -330, -300, 330, 300])} z={kf(f, [0, c[1] - 10, c[1] + 25, dur], [0.98, 1.04, 1.18, 1.2])} y={30}>
      <Island sun={[960, 270]} palms={false} />
      <L>
        <Palm x={960} y={850} s={1.15} />
        {/* government office */}
        <g transform={at(330, 830, 1.1)}><Shadow rx={250} /><Paper d="M-230 0V-250H230V0Z" fill="#D8CDB8" /><Paper d="M-260 -246L0 -350L260 -246Z" fill="#B9AB92" /><g fill="#F4ECD9">{range(5).map((i) => <rect key={i} x={-196 + i * 90} y={-240} width={30} height={236} />)}</g><T y={-282} size={28} fill="#5b4c3c">DEPARTMENT</T></g>
        <Shop x={1590} y={830} s={1.02} name="MIKE & CO" wall="#E08A54" awn="#16808A"><Stack x={-50} y={0} n={3} s={0.7} /><Stack x={30} y={0} n={5} s={0.7} /></Shop>
        <Person x={960} y={905} s={1.1} o={boy} mood={f > c[2] ? "wow" : "happy"} look={f < c[1] ? 0 : f < c[2] ? -1 : 1} pose={{ l: [20, 20], r: [20, 20] }} />
        <Person x={600} y={890} s={1.12} t={c[1] - 6} o={poor} mood="worry" look={0.8} pose={{ l: [14, 80], r: [30, 60] }} holdL={<g transform="rotate(-10)"><Paper d={rr(-32, -52, 64, 80, 5)} fill="#8A4B3A" lift={4} /></g>} id="poor" />
        <Person x={1320} y={890} s={1.12} t={c[2] - 6} o={rich} mood="happy" look={-0.8} flip pose={{ l: [30, 95], r: [40, 100] }} id="rich" />
        <Tag t={c[1] + 8} x={560} y={330} size={50} font="head" sub="degrees, title, no cash">Poor dad</Tag>
        <Tag t={c[2] + 8} x={1330} y={330} size={50} r={2} font="head" fill="#F2B632" sub="eighth grade, many shops">Rich dad</Tag>
        <Tag t={c[0]} x={960} y={205} size={56} font="hand" out={c[1] - 16} r={-3}>Hawaii, 1956</Tag>
      </L>
      <Front />
      <L d={1.8}><Drift kind="petal" c={["#F26B4E", "#FFC9B8"]} n={14} /></L>
    </Stage>
  );
};
const Advice: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const second = f > c[2] - 10;
  const bulb = S(f, c[3]);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])} x={osc(f, 500, 40)}>
      <Island sky={SUNSET} sun={[960, 420]} sea="#7A3F6E" sand="#D98A5E" />
      <L>
        <path d="M700 840L960 560L1220 840L1160 1200H760Z" fill="#8A4A4A" opacity={0.25} />
        {/* signpost */}
        <Paper d={rr(944, 330, 32, 520, 8)} fill="#7B4A34" />
        {!second ? <><Pop t={c[0]} x={960} y={400}><Paper d="M-20 -62H-420L-480 0L-420 62H-20Z" fill="#7F93A8" /><T x={-235} y={2} size={38} fill="#fff" max={18}>Find a good company to work for</T></Pop><Pop t={c[1]} x={960} y={560}><Paper d="M20 -62H420L480 0L420 62H20Z" fill="#E2653F" /><T x={235} y={2} size={38} fill="#fff" max={18}>Find a good company to buy</T></Pop></> : <><Pop t={c[2]} x={960} y={400}><Paper d="M-20 -62H-420L-480 0L-420 62H-20Z" fill="#7F93A8" /><T x={-235} y={2} size={44} fill="#fff" max={26}>I can't afford it.</T></Pop><Pop t={c[3]} x={960} y={560}><Paper d="M20 -62H420L480 0L420 62H20Z" fill="#E2653F" /><T x={235} y={2} size={40} fill="#fff" max={26}>How can I afford it?</T></Pop></>}
        <Person x={330} y={900} s={1.25} o={poor} mood={second ? "sad" : "calm"} talk={f < c[1] || (f > c[2] - 5 && f < c[3])} look={0.9} pose={{ r: [70, 40], l: [12, 14] }} />
        <Person x={1590} y={900} s={1.25} o={rich} mood="happy" talk={(f > c[1] && f < c[2] - 10) || f > c[3]} look={0.9} flip pose={{ r: [75, 50], l: [40, 100] }} />
        <Person x={960} y={925} s={1.12} o={boy} mood={bulb > 0.2 ? "wow" : "calm"} look={f < c[1] ? -1 : f < c[2] ? 1 : f < c[3] ? -1 : 1} />
        {bulb > 0 ? <g transform={at(1130, 720, bulb)}>{range(8).map((i) => <path key={i} d="M0 -62V-86" stroke="#FFE27A" strokeWidth={8} strokeLinecap="round" transform={`rotate(${i * 45 + f})`} />)}<Paper d="M0 -46a40 40 0 0 1 22 74v16h-44v-16a40 40 0 0 1 22 -74z" fill="#FFE27A" lift={6} dir={1} /><rect x={-18} y={46} width={36} height={14} rx={4} fill="#8c8794" /></g> : null}
      </L>
      <Front c="#5A2F4E" />
    </Stage>
  );
};
const Store: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const angry = f > c[1] - 60;
  return (
    <Stage z={kf(f, [0, c[1] - 70, c[1] - 30, dur], [1, 1.06, 1.2, 1.24])} x={kf(f, [0, c[1] - 70, c[1] - 30, dur], [-160, -120, 170, 190])} y={kf(f, [0, c[1] - 70, c[1] - 30], [0, 0, 50])}>
      <Room wall="#F0B97A" floor="#A5653F" y={830}>
        {[0, 1, 2].map((r) => <g key={r}><rect x={60} y={250 + r * 170} width={760} height={22} fill="#7B4A34" />{range(11).map((i) => { const h = rnd(`b${r}${i}`, 60, 120); const col = ["#16808A", "#F26B4E", "#F2B632", "#7F5AA0", "#FFF3DC", "#3FA08C"][(i + r * 2) % 6]; return <g key={i} transform={`translate(${82 + i * 67} ${250 + r * 170})`}><Paper d={rr(0, -h, 50, h, i % 3 ? 7 : 16)} fill={col} lift={5} /><rect x={4} y={-h * 0.62} width={42} height={h * 0.3} fill={light(col, 0.6)} /></g>; })}</g>)}
      </Room>
      <L><Window x={1280} y={390} w={300} h={330}><Sun x={210} y={90} r={36} /><Hill y={230} c="#3FA08C" seed="wv" amp={12} /><g transform="translate(70 300) scale(.6)"><Palm x={0} y={0} /></g></Window>
        <Person x={470} y={900} s={1.18} o={{ ...boy, wear: "apron", extra: "#FFF3DC" }} mood={angry ? "angry" : "sad"} look={angry ? 1 : -0.4} pose={{ l: angry ? [30, 110] : [120 + osc(f, 14, 16), 20], r: angry ? [70, 40] : [12, 12] }} holdL={!angry ? <g transform="rotate(-150)"><path d="M0 0V54" stroke="#7B4A34" strokeWidth={8} />{range(9).map((i) => <path key={i} d="M0 54q0 26 0 34" stroke={i % 2 ? "#F26B4E" : "#FFC9B8"} strokeWidth={12} strokeLinecap="round" transform={`rotate(${-48 + i * 12} 0 54)`} />)}</g> : undefined} id="bb" />
        {f > c[0] ? <g><Pop t={c[0]} x={790} y={300} out={c[1] - 70}><Coin s={1.6} spin={f / 12} /></Pop><Tag t={c[0] + 5} x={790} y={420} size={46} out={c[1] - 70}>10 cents an hour</Tag></g> : null}
        <Table x={1290} y={905} w={520} c="#8A5236" />
        <Person x={1330} y={860} s={1.25} o={rich} mood="happy" talk={angry && f % 80 > 12} flip look={0.8} pose={{ r: [60 + osc(f, 50, 10), 50], l: [30, 90] }} />
        <Paper d={rr(1040, 762, 500, 34, 8)} fill="#8A5236" />
        <Paper d="M1060 796H1520V910H1060Z" fill="#74432C" />
        <Bag x={1130} y={764} s={0.6} /><Stack x={1220} y={760} n={6} s={0.7} />
        <Tag t={c[1]} x={820} y={300} size={48} r={-3} out={c[2] - 20}>You sound like my workers!</Tag>
        <Tag t={c[2]} x={850} y={290} size={66} font="head" fill="#16808A" ink="#FFF3DC" r={3} max={16}>Now work for nothing.</Tag>
      </L>
      <L d={1.4}><Drift c={["#FFF3DC"]} n={18} /></L>
    </Stage>
  );
};
const Wheel: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const v = f < c[3] ? 1.5 + R(f, c[2], 30) * 0.8 : 3.4;
  const spin = (f < c[3] ? f * v : c[3] * 2.3 + (f - c[3]) * 5) * 1.0;
  return (
    <Stage z={kf(f, [0, dur], [1, 1.1])} x={osc(f, 400, 30)}>
      <L d={0}><Sky c={["#3A2350", "#8A3F62", "#F28A5E"]} /></L><L d={0.2}><City y={760} c="#4A2A5A" seed="rr" h={420} lit={0.5} /></L><L d={0.4}><City y={860} c="#351D48" seed="r2" h={260} lit={0.35} w={150} /></L>
      <L><Paper d="M-300 890H2220V1300H-300Z" fill="#2B1A3E" />
        <g transform="translate(960 560)">
          <path d="M-330 370L0 0L330 370" stroke="#8c5a3a" strokeWidth={34} fill="none" strokeLinejoin="round" /><Shadow y={376} rx={380} o={0.3} />
          <circle r={318} fill="#FFE2A0" opacity={0.1} />
          <g transform={`rotate(${-spin})`}><circle r={318} fill="none" stroke="#F2B632" strokeWidth={30} /><circle r={318} fill="none" stroke="#B9812A" strokeWidth={6} />{range(24).map((i) => <rect key={i} x={-9} y={-318} width={18} height={44} rx={5} fill="#D99A32" transform={`rotate(${i * 15})`} />)}{range(6).map((i) => <path key={i} d="M0 0V-306" stroke="#D99A32" strokeWidth={9} opacity={0.35} transform={`rotate(${i * 60})`} />)}</g>
          <Person y={286} s={1.04} o={worker} mood={f > c[3] ? "wow" : "worry"} look={1} pose={{ walk: v * 0.8, lean: 7 }} />
        </g>
        {/* fear and desire */}
        <Pop t={c[0]} x={330} y={620} s={1.2}><g transform={`rotate(${osc(f, 34, 4)})`}><Paper d="M0 -170Q130 -170 130 -30V130L88 96L44 134L0 96L-44 134L-88 96L-130 130V-30Q-130 -170 0 -170Z" fill="#5B6FA8" /><circle cx={-42} cy={-54} r={22} fill="#fff" /><circle cx={42} cy={-54} r={22} fill="#fff" /><circle cx={-34} cy={-50} r={10} fill="#1a1030" /><circle cx={50} cy={-50} r={10} fill="#1a1030" /><path d="M-40 20Q0 -14 40 20" stroke="#1a1030" strokeWidth={10} fill="none" strokeLinecap="round" /></g><T y={176} size={56} fill="#C9D4FF" font="head">Fear</T></Pop>
        <Pop t={c[1]} x={1590} y={620} s={1.2}><g transform={`translate(0 ${osc(f, 44, 14)})`}><g transform="rotate(8)"><Paper d="M0 -170Q130 -170 130 -30V130L88 96L44 134L0 96L-44 134L-88 96L-130 130V-30Q-130 -170 0 -170Z" fill="#F26B4E" /><Heart x={-42} y={-54} s={0.6} c="#FFE27A" /><Heart x={42} y={-54} s={0.6} c="#FFE27A" /><path d="M-44 6Q0 60 44 6Z" fill="#6b1f2a" /></g></g><T y={176} size={56} fill="#FFD2B8" font="head">Desire</T></Pop>
        <Big y={115} t={c[3]} size={100}>The rat race</Big>
        {f > c[2] && f < c[3] ? <Pop t={c[2]} x={960} y={140}><Note s={1.6} r={-5} /><T y={2} x={210} size={54} fill="#FFE27A">+ raise</T></Pop> : null}
        {f > c[2] ? <Flow t={c[2]} from={[1010, 420]} to={[1560, 520]} arc={160} n={8} v={34} s={0.7} /> : null}
      </L>
    </Stage>
  );
};
const Comics: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const comic = (i: number) => <g><Paper d={rr(-30, -42, 60, 84, 4)} fill={["#F26B4E", "#16808A", "#F2B632", "#7F5AA0"][i % 4]} lift={4} /><path d="M0 -26L6 -10L22 -10L10 0L15 16L0 7L-15 16L-10 0L-22 -10L-6 -10Z" fill="#FFF3DC" /><rect x={-22} y={24} width={44} height={8} fill="#FFF3DC" /></g>;
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.14])} x={kf(f, [0, c[2], dur], [-90, 0, 30])} y={20}>
      <Room wall="#4F7F86" floor="#8A5A44" y={830} stripe={false}>{range(60).map((i) => <rect key={i} x={rnd("bx" + i, -200, 2100)} y={Math.floor(rnd("by" + i, 0, 12)) * 58} width={84} height={34} rx={4} fill="#3F6A72" opacity={0.6} />)}</Room>
      <L>
        <path d="M1000 -20V170" stroke="#2a2432" strokeWidth={6} /><path d="M930 210Q940 160 1000 160Q1060 160 1070 210Z" fill="#F2B632" /><path d="M940 210L420 1000H1580L1060 210Z" fill="#FFE9A8" opacity={0.15} />
        {/* shelves of comics */}
        <Paper d={rr(170, 280, 560, 560, 10)} fill="#6B432F" />{[0, 1, 2].map((r) => <g key={r}><rect x={190} y={300 + r * 178} width={520} height={160} fill="#4A2C22" />{range(7).map((i) => <Pop key={i} t={c[0] + (r * 7 + i) * 2.4} x={230 + i * 73} y={410 + r * 178} r={rnd("cr" + r + i, -7, 7)}>{comic(i + r)}</Pop>)}</g>)}
        <Tag t={c[1]} x={450} y={200} size={56} font="head" r={-3} fill="#F2B632" out={c[3] - 8}>Comic library</Tag>
        {/* readers on the rug */}
        <Paper d="M640 880a420 60 0 1 0 840 0a420 60 0 1 0 -840 0z" fill="#C8553D" lift={4} /><ellipse cx={1060} cy={880} rx={330} ry={40} fill="none" stroke="#FFD9A8" strokeWidth={6} />
        {[{ x: 850, o: { ...boy, top: "#E9826A", style: "pony", hair: "#6b3a22" } as Outfit }, { x: 1040, o: { ...mike, top: "#7F5AA0", style: "cap", extra: "#F26B4E" } as Outfit }, { x: 1230, o: { ...boy, skin: "#8A5A3C", style: "curly", top: "#FFF3DC" } as Outfit }].map((k, i) => <g key={i}><Person x={k.x} y={900 + (i % 2) * 14} s={1.15} t={c[2] - 40 + i * 8} o={k.o} mood="happy" look={0} pose={{ sit: true, l: [18, -60], r: [18, -60] }} />{f > c[2] - 20 ? <g transform={`translate(${k.x} ${800 + (i % 2) * 14}) scale(1.15)`}>{comic(i + 1)}</g> : null}</g>)}
        {/* sister at the desk */}
        <Person x={1610} y={880} s={1.05} o={{ skin: "#B97B52", hair: "#1E1412", style: "bun", top: "#F2B632", wear: "dress" }} flip mood="happy" look={0.6} pose={{ r: [50, 50], l: [20, 70] }} />
        <Paper d={rr(1460, 760, 330, 150, 8)} fill="#7B4A34" /><rect x={1500} y={800} width={250} height={70} rx={6} fill="#FFF3DC" /><T x={1625} y={837} size={38}>ADMISSION</T>
        <Flow t={c[2]} from={[1260, 640]} to={[1520, 740]} arc={200} n={5} v={50} s={0.8} /><Stack x={1550} y={760} n={kf(f, [c[2], dur], [0, 11])} s={0.75} />
        <Big y={110} t={c[3]} size={76} max={40}>Paid, even when you're not there</Big>
      </L>
      <L d={1.5}><Drift c={["#FFE9A8"]} n={22} /></L>
    </Stage>
  );
};
const Pipes: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const lvl = f < c[1] ? kf(f, [c[0], c[1]], [0.25, 0.9]) : kf(f, [c[1], c[1] + 130], [0.9, 0.2]);
  const water = "#F2B632";
  return (
    <Stage z={kf(f, [0, dur], [1, 1.07])}>
      <Island sky={["#0F6E7C", "#57BDB8", "#FFE6B0"]} palms={false} sun={[960, 200]} />
      <L>
        {/* the pocket: a giant jar of coins on the beach */}
        <Paper d="M690 420H1230V460Q1290 500 1280 600L1260 850Q1250 900 1200 900H720Q670 900 660 850L640 600Q630 500 690 460Z" fill="#CFEFEA" lift={18} /><clipPath id="jar"><path d="M690 460H1230Q1280 500 1270 600L1250 850Q1240 890 1200 890H720Q680 890 670 850L650 600Q640 500 690 460Z" /></clipPath>
        <g clipPath="url(#jar)"><rect x={640} y={890 - 420 * lvl} width={640} height={440} fill={dark(water, 0.2)} />{range(90).map((i) => { const row = Math.floor(i / 10); const y = 880 - row * 44; return y > 890 - 420 * lvl - 10 ? <Coin key={i} x={670 + (i % 10) * 64 + (row % 2) * 30} y={y} s={0.95} spin={rnd("js" + i, -0.8, 0.8)} /> : null; })}</g>
        <path d="M720 520Q700 660 730 820" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.5} /><rect x={670} y={400} width={580} height={46} rx={16} fill="#E7F8F4" /><T x={960} y={680} size={64} font="head" fill="#4A1F3D">Your pocket</T>
        {/* asset pipe */}
        <g transform={`translate(${-700 * (1 - S(f, c[0] - 12))} 0)`}><Paper d="M-60 270H640Q740 270 740 370V396H670V380Q670 345 630 345H-60Z" fill="#2E9C79" /><rect x={655} y={384} width={100} height={28} rx={8} fill="#1F6E55" />{range(4).map((i) => <rect key={i} x={40 + i * 160} y={262} width={22} height={92} rx={5} fill="#1F6E55" />)}<T x={270} y={308} size={52} font="head" fill="#fff">Asset</T></g>
        {f > c[0] && f < c[1] + 14 ? <Flow t={c[0]} from={[706, 410]} to={[760, 760]} n={8} v={18} s={0.7} /> : null}
        {/* liability pipe */}
        <g transform={`translate(${800 * (1 - S(f, c[1] - 12))} 0)`}><Paper d="M1240 740H1560Q1640 740 1640 820V900H1570V840Q1570 815 1545 815H1240Z" fill="#C8402F" /><rect x={1556} y={888} width={98} height={26} rx={8} fill="#8E2B1C" /><rect x={1232} y={730} width={26} height={96} rx={6} fill="#8E2B1C" /><T x={1420} y={778} size={50} font="head" fill="#fff">Liability</T></g>
        {f > c[1] ? <Flow t={c[1]} from={[1605, 905]} to={[1640, 1090]} n={8} v={16} s={0.7} /> : null}
        {f < c[2] ? null : <g>{["Poor|expenses", "Middle class|liabilities", "Rich|assets"].map((q, i) => { const [a, b] = q.split("|"); return <Tag key={q} t={c[2] + i * 26} x={400 + i * 560} y={140} size={44} r={i - 1} fill={["#FFF3DC", "#FFC9B8", "#BFE8C8"][i]} sub={i ? `buy ${b}` : `pay ${b}`}>{a}</Tag>; })}</g>}
      </L>
      <Front />
    </Stage>
  );
};
const HouseOpen: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const open = R(f, 40, 40);
  const leak = f > c[3];
  return (
    <Stage z={kf(f, [0, 60, dur], [1, 1.1, 1.18])} y={kf(f, [0, 60], [0, -10])}>
      <Island sky={leak ? ["#51607F", "#8FA3B8", "#D8D3C4"] : DAY} sun={[300, 200]} palms={false} />
      <L>
        <Bush x={440} y={880} s={1.1} fl="#F26B4E" /><Bush x={1480} y={880} s={1.2} fl="#F2B632" />
        <House x={960} y={870} s={1.95} open={open} inside={<g>
          <rect x={-194} y={-122} width={388} height={8} fill="#8A5A3C" /><rect x={-4} y={-242} width={8} height={234} fill="#D9B98A" />
          {/* bedroom, bath, living, kitchen */}
          <rect x={-180} y={-160} width={90} height={38} rx={6} fill="#5B7FC7" /><rect x={-184} y={-184} width={14} height={62} fill="#8A5A3C" /><rect x={-172} y={-170} width={28} height={16} rx={5} fill="#fff" /><rect x={-70} y={-226} width={42} height={50} fill="#9FD3E6" stroke="#fff" strokeWidth={5} />
          <path d="M50 -150H140V-140Q136 -122 124 -122H66Q54 -122 50 -140Z" fill="#fff" /><path d="M60 -150V-186H76" stroke="#8c8794" strokeWidth={5} fill="none" /><rect x={150} y={-214} width={30} height={40} rx={14} fill="#BFE0E8" stroke="#D9B98A" strokeWidth={4} />
          <path d="M-172 -46q0 -20 16 -20h70q16 0 16 20v34h-102z" fill="#E2653F" /><rect x={-60} y={-64} width={6} height={52} fill="#6b432a" /><path d="M-74 -62h34l-8 -26h-18z" fill="#FFE27A" /><rect x={-166} y={-108} width={44} height={30} fill="#F2B632" stroke="#7B4A34" strokeWidth={4} />
          <rect x={40} y={-54} width={90} height={42} fill="#16808A" /><rect x={36} y={-60} width={98} height={8} fill="#FFF3DC" /><rect x={144} y={-86} width={40} height={74} rx={4} fill="#E8E4DC" /><path d="M150 -52v20M150 -76v12" stroke="#8c8794" strokeWidth={4} />
          {leak ? <g>{range(4).map((i) => <circle key={i} cx={110} cy={-236 + ((f * 4 + i * 26) % 100)} r={4} fill="#4FA8C9" />)}</g> : null}
        </g>} />
        <Person x={870} y={846} s={0.52} o={worker} mood={leak ? "wow" : "calm"} pose={{ l: leak ? [140, 20] : [12, 12], r: leak ? [140, 20] : [12, 12] }} />
        {["Mortgage", "Property tax", "Insurance", "Repairs"].map((n, i) => { const left = i % 2 === 0; const y = i < 2 ? 380 : 640; const x = left ? 370 : 1545; return <g key={n}>{f > c[i] ? <Flow t={c[i] + 6} from={[left ? 660 : 1260, y + 60]} to={[x, y + 60]} arc={90} n={4} v={40} s={0.62} /> : null}<Tag t={c[i]} x={x} y={y} size={46} r={left ? -4 : 4} fill={i === 3 ? "#C8402F" : undefined} ink={i === 3 ? "#fff" : undefined} string={i < 2 ? 200 : undefined}>{n}</Tag></g>; })}
        <Big y={110} t={c[4]} size={96}>Cash flows out</Big>
      </L>
      {leak ? <g stroke="#CFE4F0" strokeWidth={3} opacity={0.55}>{range(60).map((i) => { const y = (rnd("ry" + i, 0, 1080) + f * 26) % 1120; const x = rnd("rx" + i, 0, 1980); return <path key={i} d={`M${x} ${y - 40}l-10 40`} />; })}</g> : null}
      <Front />
    </Stage>
  );
};
const Rental: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])} x={kf(f, [0, 40, dur], [-420, 60, 100])}>
      <Island sun={[1500, 220]} palms={false} />
      <L>
        <House x={330} y={850} s={1.25} roof="#7C6A78" wall="#E8D2B0" />
        <House x={1150} y={860} s={1.6} wall="#BFE3C8" roof="#16808A" door="#F26B4E" lit={0.8} smoke />
        <g transform={at(700, 880)}><rect x={-6} y={-150} width={12} height={150} fill="#7B4A34" /><Paper d={rr(-86, -196, 172, 84, 8)} fill="#FFF3DC" lift={8} /><T y={-154} size={44} font="head">TO LET</T></g>
        <Person x={1600} y={900} s={1.08} o={{ skin: "#8A5A3C", hair: "#1E1412", style: "bob", top: "#7F5AA0", wear: "sweater", legs: "#35506E" }} flip mood="happy" look={0.7} pose={{ r: [75, 40], l: [14, 20] }} holdR={<Note s={0.55} r={-20} />} />
        <Person x={860} y={915} s={1.08} o={worker} mood="happy" look={0.9} pose={{ r: [60, 60], l: [40, 110] }} />
        <Flow t={c[0]} from={[1540, 640]} to={[940, 690]} arc={420} n={10} v={56} s={0.85} />
        <Flow t={20} from={[1100, 330]} to={[700, 120]} arc={40} n={3} v={60} s={0.45} />
        <Tag t={c[0]} x={1590} y={360} size={56} font="head" fill="#F2B632" r={4}>Rent in</Tag>
        <Tag t={c[1]} x={620} y={350} size={44} r={-3} sub="bills, repairs, empty months">Covers every cost</Tag>
        <Big y={115} t={c[2]} size={84} max={36}>Same bricks, different direction</Big>
      </L>
      <Front />
    </Stage>
  );
};
const Burgers: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const peel = R(f, c[2] - 10, 40);
  return (
    <Stage z={kf(f, [0, c[2] - 10, c[2] + 40, dur], [1.05, 1.14, 1, 1.04])} y={kf(f, [0, c[2] - 10, c[2] + 40], [0, 0, 40])}>
      <Island sky={SUNSET} sun={[1420, 330]} sea="#8A4470" sand="#E0A066" palms ground={840} />
      <L>
        <g transform={`translate(0 ${-peel * 190})`}>
          <Paper d="M470 836L560 700H1360L1450 836Z" fill="#8FA35E" lift={14 + peel * 40} dir={1} />{peel > 0 ? <path d="M470 836H1450V876H470Z" fill="#7B4A34" /> : null}
          <Shop x={960} y={800} name="BURGERS" w={520} h={400} wall="#F2B632" awn="#D8432F" s={1}>{range(3).map((i) => <g key={i} transform={at(-110 + i * 110, -20, 0.7)}><path d="M-60 0q0 14 14 14h92q14 0 14 -14z" fill="#D99A4E" /><rect x={-64} y={-20} width={128} height={20} rx={8} fill="#6b3a22" /><path d="M-66 -20q16 -14 33 0q16 -14 33 0q16 -14 33 0q16 -14 33 0z" fill="#6FB05A" /><path d="M-60 -30Q-56 -80 0 -80Q56 -80 60 -30Z" fill="#E0A050" /></g>)}</Shop>
        </g>
        {peel > 0 ? <g opacity={peel}><Paper d="M480 800H1440V900H480Z" fill="#6B3F2C" lift={20} />{range(16).map((i) => <Coin key={i} x={530 + i * 58} y={850 + (i % 2) * 14} s={0.8} spin={rnd("lc" + i, -0.6, 0.6)} />)}</g> : null}
        {[0, 1, 2].map((i) => <Person key={i} x={250 + i * 120} y={910 + (i % 2) * 16} s={0.98} o={[{ ...worker, style: "bob", hair: "#8a4a2a", top: "#5B7FC7", wear: "sweater" }, { ...worker, skin: "#8A5A3C", style: "curly", top: "#7F5AA0", wear: "tee" }, { ...worker, style: "messy", top: "#3FA08C", wear: "hoodie" }][i] as Outfit} mood={f > c[2] ? "wow" : "happy"} look={0.9} talk={f > c[1] - 10 && f < c[1] + 50} pose={{ r: [i === 1 ? 120 : 20, 30], l: [15, 20] }} />)}
        <Person x={1640} y={910} s={1.12} flip o={{ skin: "#E8B48C", hair: "#8c8794", style: "part", top: "#35506E", wear: "suit", tie: "#D8432F" }} mood="smug" talk={f > c[2] - 40} look={0.8} pose={{ r: [70, 40], l: [15, 20] }} />
        <Tag t={c[0]} x={360} y={390} size={56} r={-5} out={c[2]} font="hand">Hamburgers!</Tag>
        <Big y={115} t={c[2]} size={90} max={34}>The real business: the land</Big>
      </L>
      <Front c="#6A3A4A" />
    </Stage>
  );
};

/* ================= Ezra's shots ================= */
const Cover: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => <Book x={x} y={y} s={s} r={r} c="#6A3F8C" title={"Rich\u00a0Dad Poor\u00a0Dad"} by="Robert T. Kiyosaki" art={<g transform="scale(.42)"><Person x={-90} y={200} o={poor} /><Person x={100} y={200} o={rich} /></g>} />;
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
const Fable: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const p = f > c[5] - 14;
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])}>
      <Lamproom warm={1.05}><L><Glow x={1180} y={640} r={560} o={0.8} /><OpenBook x={1220} y={800} s={1.5} turn={0} /><Pop t={c[3] - 10} x={1010} y={730}><Person x={0} y={120} s={0.72} o={boy} mood="happy" look={0.8} /></Pop><Pop t={c[3] + 4} x={1180} y={720}><g transform="scale(.5)"><Palm x={0} y={220} /></g></Pop><Pop t={c[4] - 8} x={1400} y={690}><g transform="scale(.36)"><Elephant x={0} y={240} trunk={150} curl={4} mood="happy" /></g></Pop><Star who="ezra" x={470} y={1050} s={1.6} feel={p ? "smug" : "happy"} look={0.7} talk pose={{ l: [24, 40], r: [p ? 118 : 80, p ? 40 : 24] }} />{p ? <g transform={`translate(${900 + osc(f, 12, 14)} 400) rotate(150)`}><Paper d="M-46 -60H46L58 70H-58Z" fill="#BFE0EC" lift={7} dir={1} /><Paper d="M-50 -62Q0 -120 50 -62Z" fill="#8FA0B8" lift={4} dir={1} /><T y={14} size={40} font="head" fill="#33264F" >Salt</T></g> : null}{p ? range(16).map((i) => { const q = ((f + i * 5) % 34) / 34; return <circle key={i} cx={930 + rnd("sa" + i, -40, 140) * q + 30} cy={480 + q * 260} r={6} fill="#fff" />; }) : null}<Tag t={c[4]} x={1240} y={300} size={62} font="hand">A fable</Tag></L></Lamproom>
    </Stage>
  );
};
const Doors: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const shut = 1 - S(f, c[8] - 6, 9), open = S(f, c[9] - 10, 11);
  const door = (x: number, q: number, sky: string, col: string, key: string) => <g key={key} transform={`translate(${x} 960)`}><Paper d="M-190 0V-600H190V0Z" fill="#5E3E3A" lift={12} dir={1} /><rect x={-164} y={-574} width={328} height={574} fill={sky} />{key === "b" && q > 0.1 ? <g opacity={q}><circle cx={20} cy={-360} r={70} fill="#FFE27A" />{range(10).map((i) => <path key={i} d="M0 -92V-128" stroke="#FFE27A" strokeWidth={12} strokeLinecap="round" transform={`translate(20 -360) rotate(${i * 36 + f})`} />)}</g> : null}<g transform={`translate(-164 0) scale(${1 - q * 0.86} 1)`}><Paper d="M0 0V-574H328V0Z" fill={col} lift={7} dir={1} /><path d="M40 -534H288V-320H40ZM40 -270H288V-40H40Z" fill="none" stroke="#1a1030" strokeOpacity={0.25} strokeWidth={10} /><circle cx={292} cy={-296} r={15} fill="#E9B44C" /></g></g>;
  return (
    <Stage z={kf(f, [0, c[9] - 10, dur], [1.02, 1.02, 1.14])} x={kf(f, [0, c[9] - 20, dur], [-50, -30, 90])}>
      <Room wall="#3E4A86" floor="#4A3A5E" y={940} /><L>{open > 0 ? <Glow x={1420} y={620} r={700 * open} o={0.9} /> : null}{door(500, shut, "#1C2550", "#7F93A8", "a")}{door(1420, open, "#BFE0DC", "#E2653F", "b")}<Person x={960} y={1010} s={1.35} o={boy} mood={open > 0.4 ? "wow" : f > c[8] ? "sad" : "calm"} look={open > 0.2 ? 0.9 : -0.8} pose={{ l: [24, 20], r: [open > 0.3 ? 90 : 20, 30] }} /><Tag t={c[8] - 20} x={500} y={250} size={54} font="head">I can't afford it.</Tag><Tag t={c[9] - 24} x={1420} y={250} size={54} font="head" fill="#F2C14A">How can I afford it?</Tag></L>
    </Stage>
  );
};
const WarmCoin: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, c[3] - 22, 34);
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.14])}>
      <L d={0}><Sky c={["#3A2350", "#8A3F62", "#F28A5E"]} /></L><L d={0.2}><City y={880} c="#4A2A5A" seed="wc" h={420} lit={0.6} /></L><L><Paper d="M-300 900H2220V1300H-300Z" fill="#2B1A3E" /><Shop x={1400} y={920} s={1.3} name="TREATS" wall="#C2577E" awn="#F2C14A" w={440}><Heart x={-90} y={-40} s={1.1} c="#F26B4E" /><Heart x={20} y={-60} s={0.8} c="#F2B632" /><Heart x={110} y={-30} s={1} c="#F26B4E" /></Shop><Person x={560} y={1030} s={1.45} o={worker} mood={q > 0.5 ? "wow" : "happy"} look={0.9} pose={{ l: [20, 20], r: [84, 14] }} />{range(5).map((i) => { const k = Math.max(0, Math.min(1, q * 1.7 - i * 0.16)); return k < 1 ? <Coin key={i} x={760 + i * 6 + k * 620} y={680 - i * 16 - Math.sin(k * 3.14) * 260 + k * 60} s={1.15} spin={k * 6} /> : null; })}<Tag t={c[2]} x={1390} y={250} size={66} font="head" fill="#F26B4E" ink="#fff">Desire</Tag><Tag t={c[3]} x={560} y={330} size={58} font="hand">Still warm...</Tag></L>
    </Stage>
  );
};
const Beach: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])} x={kf(f, [0, dur], [-30, 30])}>
      <Island ground={820} /><L>{[[620, boy], [1120, mike]].map(([x, o], i) => <g key={i}><g transform={`translate(${x} 960)`}><path d="M130 0V-420" stroke="#FFF3DC" strokeWidth={14} /><Paper d="M-70 -390Q130 -560 330 -390Q290 -416 230 -390Q180 -420 130 -390Q80 -420 30 -390Q-20 -416 -70 -390Z" fill={i ? "#16808A" : "#E2653F"} lift={9} dir={1} /><Paper d="M-150 0L-110 -40H210L240 0Z" fill={i ? "#F2C14A" : "#7C52D9"} lift={5} dir={1} /></g><Person x={(x as number)} y={985} s={1.25} o={o as Outfit} mood="happy" look={0.4} pose={{ sit: true, l: [i ? 130 : 40, 30], r: [i ? 40 : 130, 30] }} /></g>)}<Flow t={0} from={[1880, 380]} to={[880, 900]} arc={260} n={9} v={52} s={0.95} /><Tag t={c[5]} x={1560} y={330} size={62} font="head" fill="#F2C14A">Every week</Tag><Tag t={c[6]} x={560} y={260} size={58} font="hand">Nobody at the shop!</Tag></L><Front /><L d={1.4}><Drift kind="petal" c={["#F26B4E", "#FFC9B8"]} n={16} /></L>
    </Stage>
  );
};
const Bookkeeper: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const e = f > c[4] - 40;
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.1])}>
      {!e ? <><Room wall="#3F6A5E" floor="#6B4632" y={880} /><L><Glow x={960} y={500} r={700} o={0.6} /><Person x={1060} y={960} s={1.55} o={{ skin: "#E8B48C", hair: "#8C8794", style: "bald", top: "#4A5B78", wear: "vest", tie: "#7A2436", glasses: true, stache: true }} mood="worry" look={-0.4} pose={{ l: [60, 90], r: [70, 70] }} /><Paper d={rr(620, 790, 880, 300, 12)} fill="#8A5433" lift={12} dir={1} />{range(5).map((i) => <Paper key={i} d={rr(700, 758 - i * 34, 230, 36, 5)} fill={["#A5432F", "#16808A", "#E9B44C", "#7F5AA0", "#2E9A66"][i]} lift={3} dir={1} />)}<Tag t={c[3]} x={1330} y={260} size={66} font="hand">That is not how...</Tag></L></>
        : <Lamproom warm={1.05}><L><Star who="ezra" x={470} y={1050} s={1.6} feel="smug" look={0.8} talk pose={{ l: [24, 40], r: [84, 30] }} /><Glow x={1300} y={600} r={500} o={0.8} /><Paper d={rr(900, 250, 800, 600, 12)} fill="#8A5433" lift={14} dir={1} /><rect x={934} y={284} width={732} height={532} fill="#BFE0DC" /><Elephant x={1240} y={806} s={0.72} trunk={150} curl={4} mood="happy" /><path d="M1100 250L1300 130L1500 250" stroke="#8a5a2a" strokeWidth={7} fill="none" /><Tag t={c[4]} x={1300} y={880} size={48} font="hand">Fortuna and me</Tag></L></Lamproom>}
    </Stage>
  );
};
const RichElse: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const b = S(f, c[6] - 10, 12);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.06])}>
      <Island palms={false} sun={[960, 200]} ground={840} /><L><g><House x={330} y={860} s={0.85} wall="#BFE3C8" roof="#16808A" lit={0.6} /><Shop x={690} y={870} s={0.72} name="SHOP" /><Person x={520} y={960} s={1.2} o={rich} mood="smug" look={0} pose={{ l: [70, 30], r: [70, 30] }} /><Flow t={c[5]} from={[330, 560]} to={[520, 740]} arc={120} n={5} v={44} s={0.75} /><Flow t={c[5]} from={[700, 560]} to={[540, 740]} arc={120} n={5} v={44} s={0.75} /></g>{b > 0 ? <g transform={`translate(${(1 - b) * 900} 0)`}><Car x={1660} y={940} s={0.95} c="#C8402F" kind="lux" /><Person x={1330} y={960} s={1.2} o={worker} mood="smug" look={0.8} pose={{ l: [60, 90], r: [84, 20] }} /><Flow t={c[6] + 10} from={[1340, 720]} to={[1680, 780]} arc={170} n={6} v={40} s={0.8} /></g> : null}<Tag t={c[5]} x={520} y={290} size={62} font="head" fill="#BFE8C8">Buy assets</Tag>{f > c[6] ? <Tag t={c[6] + 6} x={1420} y={320} size={56} font="head" fill="#FFC9B8" sub="and call them assets">Buy liabilities</Tag> : null}</L><Front />
    </Stage>
  );
};
const Plant: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const g = 0.55 + 0.45 * R(f, c[7] - 20, 60), items: [string, string][] = [["Shares", "#5B7FC7"], ["A small business", "#E2653F"], ["A room to rent", "#16808A"]];
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.08])} x={kf(f, [0, dur], [-40, 40])}>
      <Island palms={false} ground={800} sand="#C9A05E" sun={[1560, 190]} /><L><Paper d="M300 850Q1000 810 1800 850L1900 1010Q1000 970 200 1010Z" fill="#7B4A34" lift={8} />{items.map(([n, col], i) => { const e = S(f, c[4 + i] - 6, 11), x = 760 + i * 440; return e > 0 ? <g key={n}><Tree x={x} y={920} s={e * g * 1.75} c={mix("#4FA35E", col, 0.12)} />{f > c[8] - 14 ? range(6).map((k) => <Pop key={k} t={c[8] - 14 + k * 3 + i * 4} x={x + rnd("fx" + i + k, -110, 110)} y={560 + rnd("fy" + i + k, -50, 90)}><Coin s={0.85} spin={f / 24 + k} /></Pop>) : null}<Tag t={c[4 + i]} x={x} y={330 - (i % 2) * 90} size={48} font="head" fill={["#D8E4FF", "#FFD9C8", "#CDEDE8"][i]}>{n}</Tag></g> : null; })}<Star who="young" x={330} y={1040} s={1.35} feel="happy" look={0.8} pose={{ l: [24, 14], r: [84, 14] }} holdR={<g transform={`rotate(${18 + osc(f, 40, 6)}) scale(.72)`}><Paper d="M-50 -20H50V70Q0 86 -50 70Z" fill="#5C86B8" lift={6} dir={1} /><path d="M50 40L130 -20L140 -6L56 66Z" fill="#47709E" /></g>} />{f > c[7] - 6 ? <Tag t={c[7]} x={420} y={250} size={56} font="hand">Luxuries last</Tag> : null}</L><Front />
    </Stage>
  );
};
const WhoWasHe: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.12])}>
      <L d={0}><rect x={-100} y={-100} width={2200} height={1300} fill="#2B1430" /></L><L d={0.4}>{range(22).map((i) => <Paper key={i} d={`M${-150 + i * 105} -100q34 560 0 1200h105q34 -640 0 -1200z`} fill={i % 2 ? "#7A2436" : "#8E2E40"} lift={8} />)}<path d={range(12).map((i) => `M${-60 + i * 180} -60q90 190 180 0`).join("")} fill="#A83A4A" stroke="#F2B632" strokeWidth={8} /></L>
      <L><Paper d="M-200 890H2120V1300H-200Z" fill="#6B3F2C" /><path d="M1180 -80L780 940H1580Z" fill="#FFF0C0" opacity={0.2} /><ellipse cx={1180} cy={930} rx={400} ry={44} fill="#FFF0C0" opacity={0.35} /><g style={{ filter: "brightness(0)" }} opacity={0.8}><Person x={1180} y={930} s={1.6} o={rich} /></g><Big x={1180} y={560} t={c[1] - 6} size={240}>?</Big><Star who="ezra" x={430} y={1040} s={1.55} feel="calm" look={0.8} talk pose={{ l: [24, 40], r: [78, 24] }} /><Tag t={c[0]} x={860} y={150} size={64} font="head">To be fair...</Tag></L><L d={1.3}><Drift c={["#FFF0C0"]} n={30} /></L>
    </Stage>
  );
};
const RoofOver: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.1])}>
      <L d={0}><Sky c={["#0E1436", "#23356B", "#4E6E9C"]} /><Stars n={90} /></L><L d={0.4}><Hill y={760} amp={36} c="#2F3E72" seed="ro" trees="round" tc="#24305E" ts={0.5} /></L><L><Hill y={880} amp={8} c="#3E5A6E" seed="ro2" /><Glow x={760} y={680} r={620} o={0.7} /><House x={760} y={940} s={1.75} lit={1} smoke /><Star who="young" x={1420} y={1040} s={1.35} feel="happy" look={-0.7} pose={{ l: [70, 30], r: [24, 14] }} /><Tag t={c[2]} x={760} y={200} size={62} font="hand">Zzz...</Tag><Tag t={c[3]} x={1420} y={260} size={60} font="head" fill="#BFE8C8">Saves the rent</Tag><Tag t={c[4]} x={1470} y={430} size={60} font="head" fill="#F2C14A" r={3}>Loan: paid off</Tag></L>
    </Stage>
  );
};
const Borrowed: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const k = f > c[6] - 40, o = R(f, c[6] - 34, 24);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.12])} x={kf(f, [0, dur], [0, 40])}>
      <DoorRoom open={o} sky={["#1A2140", "#3B4A70", "#7F8CA8"]} knock={k ? 0 : 1}><g opacity={o}><g transform={`translate(1375 ${900 + osc(f, 30, 6)})`}><Paper d="M-130 0V-330Q-130 -470 0 -470Q130 -470 130 -330V0L88 -34L44 0L0 -34L-44 0L-88 -34Z" fill="#6A7FA8" lift={10} dir={1} /><circle cx={-42} cy={-330} r={26} fill="#fff" /><circle cx={42} cy={-330} r={26} fill="#fff" /><circle cx={-50} cy={-326} r={12} fill="#1a1030" /><circle cx={34} cy={-326} r={12} fill="#1a1030" /><path d="M-46 -250Q0 -210 46 -250" stroke="#1a1030" strokeWidth={10} fill="none" strokeLinecap="round" /><g transform="translate(-30 -130) rotate(-6)"><Paper d={rr(-90, -60, 180, 120, 8)} fill="#FFF9EA" lift={6} dir={1} /><T y={-14} size={42} font="head" fill="#D2402F">You owe</T><T y={32} size={36} font="hand">with love</T></g></g></g><Star who="young" x={600} y={1050} s={1.5} feel={k ? "wow" : "worry"} look={0.9} pose={k ? { l: [60, 100], r: [60, 100] } : { l: [24, 14], r: [50, 60] }} /><Tag t={c[5]} x={620} y={210} size={62} font="head">Borrowed money</Tag><Tag t={c[6] - 26} x={1360} y={150} size={60} font="hand" r={3}>Good evening!</Tag></DoorRoom>
    </Stage>
  );
};
const KeepIt: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.12])}>
      <Lamproom warm={1.1}><L><Star who="ezra" x={500} y={1050} s={1.6} feel="happy" look={0.7} talk pose={{ l: [24, 40], r: [92, 20] }} /><Glow x={1180} y={560} r={600} o={0.95} flicker /><Pocket x={1220} y={740} s={0.95} flow={1} label="In?" /><Glints t={c[7]} at={[[960, 480], [1440, 460], [1220, 380]]} s={1.5} /><Tag t={c[7]} x={1210} y={230} size={70} font="head" fill="#F2C14A">Keep the question</Tag></L></Lamproom>
    </Stage>
  );
};
const ICONS = [<g key="a"><Paper d={rr(-52, -50, 104, 100, 8)} fill="#fff" lift={5} dir={1} /><path d="M0 -44V44" stroke="#33264F" strokeWidth={6} /><path d="M-26 -24V20M-38 8L-26 22L-14 8" stroke="#2E9A66" strokeWidth={8} fill="none" /><path d="M26 22V-22M14 -10L26 -24L38 -10" stroke="#D2402F" strokeWidth={8} fill="none" /></g>, <g key="b" transform="translate(-6 46) scale(.17)"><Elephant x={0} y={0} trunk={150} curl={4} mood="happy" shadow={false} /></g>, <g key="c"><Paper d={rr(-52, -44, 104, 92, 12)} fill="#fff" lift={5} dir={1} /><path d="M-52 -18V-32Q-52 -44 -40 -44H40Q52 -44 52 -32V-18Z" fill="#D2402F" /><Coin y={18} s={0.6} /></g>, <g key="d"><path d="M-30 34L30 -34" stroke="#7B4A34" strokeWidth={14} strokeLinecap="round" /><Paper d="M4 -44L44 -4L58 -20L20 -58Z" fill="#6A6F88" lift={4} dir={1} /></g>];
const STEPS: Steps = [["Draw a line", "left: money in, right: money out", ICONS[0]], ["Find your elephant", "can it work, or must it go?", ICONS[1]], ["One asset on payday", "one you really understand", ICONS[2]], ["Learn one skill", "work to learn, not only to earn", ICONS[3]]];
const pick = (q: SceneP, ...c: number[]): SceneP => ({ ...q, c });

const film: Film = {
  elephant: (p) => <Cuts {...p} shots={[[0, RoofEaten], [p.c[2] - 24, Gift], [p.c[7] - 24, Boast]]} />,
  hay: (p) => <Cuts {...p} shots={[[0, HayMath], [p.c[2] - 50, Needs], [p.c[5] - 30, InTheStraw], [p.c[9] - 76, Poorer]]} />,
  cta: Peanut,
  fireside: (p) => <Cuts {...p} shots={[[0, Fireside], [p.c[3] - 60, Fable]]} />,
  fathers: (p) => <Cuts {...p} shots={[[0, (q) => <Fathers {...pick(q, q.c[0], q.c[1], q.c[3])} />], [p.c[6] - 60, (q) => <Advice {...pick(q, -999, -999, q.c[6] - 30, q.c[7])} />], [p.c[8] - 40, Doors]]} />,
  store: (p) => <Store {...pick(p, p.c[1], p.c[3], p.c[5])} />,
  wheel: (p) => <Cuts {...p} shots={[[0, (q) => <Wheel {...pick(q, q.c[0], 9999, 9999, 9999)} />], [p.c[2] - 14, WarmCoin], [p.c[4] - 24, (q) => <Wheel {...pick(q, -99, -99, q.c[4], q.c[5])} />]]} />,
  comics: (p) => <Cuts {...p} shots={[[0, (q) => <Comics {...pick(q, q.c[0], q.c[2], q.c[3], 9999)} />], [p.c[5] - 24, Beach]]} />,
  pocket: (p) => <Cuts {...p} shots={[[0, (q) => <Pipes {...pick(q, q.c[1], q.c[2], 9999)} />], [p.c[3] - 14, Bookkeeper], [p.c[5] - 16, RichElse]]} />,
  house: (p) => <Cuts {...p} shots={[[0, (q) => <HouseOpen {...pick(q, q.c[2], q.c[3], q.c[4], q.c[5], q.c[5] + 50)} />], [p.c[6] - 22, (q) => <Rental {...pick(q, q.c[8], q.c[8] + 44, q.c[7])} />], [p.c[9] - 70, (q) => <WhichWay {...q} a={q.c[9]} b={q.c[10] - 26} />]]} />,
  burgers: (p) => <Cuts {...p} shots={[[0, (q) => <Burgers {...pick(q, q.c[1], q.c[1], q.c[2])} />], [p.c[3] - 80, Plant]]} />,
  trial: (p) => <Cuts {...p} shots={[[0, WhoWasHe], [p.c[2] - 34, RoofOver], [p.c[5] - 34, Borrowed], [p.c[7] - 14, KeepIt]]} />,
  out: (p) => <Cuts {...p} shots={[[0, AskHer], [p.c[3] - 40, Stuck], [p.c[5] - 22, Push], [p.c[7] - 16, HowMuch], [p.c[8] - 50, MoveBoats], [p.c[9] - 44, Rides], [p.c[10] - 60, Gardeners], [p.c[11] - 14, InOut], [p.c[14] - 24, HayField], [p.c[16] - 84, StableLit]]} />,
  turn: (p) => <Cuts {...p} shots={[[0, Point], [p.c[1] - 14, (q) => <Notebook {...q} steps={STEPS} />], [p.c[5] - 110, LoveIt]]} />,
  close: (p) => <Cuts {...p} shots={[[0, OldLady], [p.c[3] - 60, (q) => <WhichWay {...q} old a={q.c[3]} b={q.c[4] - 26} A="What is it worth?" />], [p.c[5] - 30, (q) => <Night {...q} />]]} />,
  thumb: () => (
    <Stage z={1.02}>
      <L d={0}><Sky c={["#3A8FD8", "#9ADCF0", "#FFF0B8"]} /></L><L><Glow x={960} y={620} r={900} o={0.9} /><Hill y={960} amp={8} c="#E8C46A" seed="tb" /><Elephant x={470} y={1180} s={1.56} trunk={112} curl={3} mood="happy" look={0.5} hold={<g><Paper d="M-90 0L-60 90L-20 60L20 110L56 66L96 90L80 -10Z" fill="#D9A94E" lift={8} dir={1} />{range(12).map((i) => <path key={i} d={`M${-70 + i * 13} 10l${(i % 3) * 8 - 8} 60`} stroke="#A8792E" strokeWidth={7} strokeLinecap="round" />)}</g>} /><Star who="young" x={1640} y={1350} s={1.85} feel="wow" look={-0.8} pose={{ l: [60, 110], r: [60, 110] }} shadow={false} /><Big x={960} y={125} t={-99} size={165} max={30} fill="#FFE27A" world>She ate my roof</Big></L>
    </Stage>
  ),
};
export default film;
