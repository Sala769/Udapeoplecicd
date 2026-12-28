import { useCurrentFrame } from "remotion";
import type { Film } from ".";
import { Big, L, Paper, Pop, R, S, Shadow, Stage, T, Tag, at, dark, kf, light, mix, osc, range, rnd, rr } from "../lib";
import { Outfit, Person } from "../people";
import { Bag, Book, Bucket, Bush, City, Clock, Clouds, Coin, Drift, Flow, Heart, Hill, House, Mountain, Note, Palm, Paperwork, Piggy, Room, Sea, Shop, Sky, Stack, Stars, Sun, Table, Tree, Window } from "../props";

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

const film: Film = {
  hook: function HookScene({ c, dur }) {
    const f = useCurrentFrame();
    const inn = f > c[0] && f < c[1];
    return (
      <Stage z={kf(f, [0, dur], [1, 1.16])} x={kf(f, [0, dur], [-60, 40])} y={kf(f, [0, dur], [40, 20])}>
        <Island />
        <L>
          <House x={1010} y={840} s={1.45} smoke lit={0.2} />
          <Person x={420} y={890} s={1.15} o={worker} pose={{ r: [f > 50 ? 95 : 20, 20], l: [20, 40] }} mood={f > c[1] ? "worry" : "calm"} look={1} />
          {inn ? <Flow t={c[0]} from={[960, 640]} to={[500, 690]} arc={170} n={7} v={42} s={0.8} until={c[1]} /> : null}
          {f >= c[1] ? <Flow t={c[1]} from={[480, 700]} to={[990, 560]} arc={230} n={10} v={36} s={0.8} /> : null}
          <Tag t={c[2]} x={1010} y={250} size={74} r={-4} fill="#F26B4E" ink="#FFF3DC" font="head" out={c[2] + 75}>ASSET?</Tag>
          {f > c[2] + 70 ? <Pop t={c[2] + 78} x={1010} y={330}><Book x={0} y={-20} s={0.92} r={-3} c="#16808A" title="Rich Dad Poor Dad" by="Robert Kiyosaki" art={<g transform="scale(.42)"><Person x={-90} y={200} o={poor} /><Person x={100} y={200} o={rich} /></g>} /></Pop> : null}
          {f < c[2] - 20 ? <Big y={105} t={14} size={82} max={40} out={c[2] - 34}>Do you pay me, or do I pay you?</Big> : null}
        </L>
        <Front />
      </Stage>
    );
  },
  fathers: function FathersScene({ c, dur }) {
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
  },
  advice: function AdviceScene({ c, dur }) {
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
  },
  nickels: function NickelsScene({ c, dur }) {
    const f = useCurrentFrame();
    const caught = f > c[3];
    return (
      <Stage z={kf(f, [0, c[2], c[3], c[3] + 25, dur], [1.05, 1.18, 1.18, 1.02, 1.06])} x={kf(f, [0, c[2], c[3], c[3] + 25], [-40, 60, 60, 0])} y={30}>
        <Island sky={["#1B2B5A", "#6B4A86", "#F2936B"]} sea="#2A4F7C" sand="#A9795E" sun={[380, 230]} night palms />
        <L>
          <House x={1560} y={830} s={1.05} wall="#C9B08A" roof="#6B4A5E" lit={1} />
          {/* fire and pot */}
          <circle cx={900} cy={800} r={330 + osc(f, 13, 12)} fill="#FF9A4A" opacity={0.13} /><circle cx={900} cy={800} r={200 + osc(f, 9, 9)} fill="#FFC36B" opacity={0.16} />
          <g transform={at(900, 880)}><Shadow rx={150} /><path d="M-90 0L90 -26M-90 -26L90 0" stroke="#5b3a2a" strokeWidth={24} strokeLinecap="round" />{range(5).map((i) => <path key={i} d={`M${-62 + i * 31} -14Q${-84 + i * 31 + osc(f, 11 + i, 10)} ${-64 - (i % 2) * 20} ${-60 + i * 30} ${-104 - (i % 3) * 18 + osc(f, 8 + i, 12)}Q${-34 + i * 31 + osc(f, 10 + i, 8)} -60 ${-40 + i * 31} -14Z`} fill={["#F26B4E", "#FFB347", "#F2B632", "#FFB347", "#F26B4E"][i]} />)}<Paper d="M-84 -176H84L66 -92Q0 -74 -66 -92Z" fill="#3b3645" lift={8} /><ellipse cy={-176} rx={84} ry={15} fill={f > c[1] ? "#D5D8E0" : "#57505f"} /></g>
          {/* tubes hop into the pot */}
          {range(6).map((i) => { const q = R(f, c[0] + i * 11, 26); return q > 0 && q < 1 ? <g key={i} transform={at(500 + 400 * q, 700 + 20 * q - Math.sin(q * Math.PI) * 240, 1, q * 400)}><Paper d="M-14 -44H14L22 40H-22Z" fill="#F6F2E6" lift={5} /><rect x={-9} y={-60} width={18} height={17} fill="#C8402F" /><rect x={-17} y={-14} width={34} height={20} fill="#16808A" /></g> : null; })}
          <Person x={560} y={905} s={1.2} o={boy} mood={caught ? "worry" : "happy"} look={caught ? 1 : 0.8} pose={{ r: [f < c[1] ? 70 + osc(f, 16, 24) : 60, 30], l: [15, 30] }} />
          <Person x={1230} y={905} s={1.2} o={mike} flip mood={caught ? "wow" : "happy"} look={caught ? -1 : 0.6} pose={{ r: [60 + osc(f, 22, 8), 40] }} />
          {range(7).map((i) => <Pop key={i} t={c[2] + i * 4} x={760 + i * 48} y={300 + Math.abs(i - 3) * 22 + osc(f, 60, 8, i / 7)}><Coin s={0.85} c="#C9CDD6" spin={f / 14 + i} /></Pop>)}
          <Person x={1450} y={895} s={1.22} t={c[3] - 26} o={poor} mood="calm" flip talk={f > c[3] - 20} pose={{ r: [85, 30], l: [10, 10] }} look={0.8} />
          <Tag t={c[3]} x={960} y={200} size={84} font="head" fill="#C8402F" ink="#FFF3DC" r={-4}>Counterfeiting!</Tag>
        </L>
        <L d={1.3}><Drift kind="fly" c={["#FFB347"]} n={24} /></L><Front c="#22304F" />
      </Stage>
    );
  },
  store: function StoreScene({ c, dur }) {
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
          <Tag t={c[1]} x={820} y={300} size={48} r={-3} out={c[2] - 20}>My employees are furious too.</Tag>
          <Tag t={c[2]} x={850} y={290} size={66} font="head" fill="#16808A" ink="#FFF3DC" r={3} max={16}>Now work for nothing.</Tag>
        </L>
        <L d={1.4}><Drift c={["#FFF3DC"]} n={18} /></L>
      </Stage>
    );
  },
  ratrace: function RatraceScene({ c, dur }) {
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
  },
  comics: function ComicsScene({ c, dur }) {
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
  },
  pipes: function PipesScene({ c, dur }) {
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
  },
  house: function HouseScene({ c, dur }) {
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
          {["Mortgage", "Property tax", "Insurance", "Repairs"].map((n, i) => { const left = i % 2 === 0; const y = i < 2 ? 380 : 640; const x = left ? 290 : 1630; return <g key={n}>{f > c[i] ? <Flow t={c[i] + 6} from={[left ? 660 : 1260, y + 60]} to={[x, y + 60]} arc={90} n={4} v={40} s={0.62} /> : null}<Tag t={c[i]} x={x} y={y} size={46} r={left ? -4 : 4} fill={i === 3 ? "#C8402F" : undefined} ink={i === 3 ? "#fff" : undefined} string={i < 2 ? 200 : undefined}>{n}</Tag></g>; })}
          <Big y={110} t={c[4]} size={96}>Cash flows out</Big>
        </L>
        {leak ? <g stroke="#CFE4F0" strokeWidth={3} opacity={0.55}>{range(60).map((i) => { const y = (rnd("ry" + i, 0, 1080) + f * 26) % 1120; const x = rnd("rx" + i, 0, 1980); return <path key={i} d={`M${x} ${y - 40}l-10 40`} />; })}</g> : null}
        <Front />
      </Stage>
    );
  },
  rental: function RentalScene({ c, dur }) {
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
  },
  burgers: function BurgersScene({ c, dur }) {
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
  },
  garden: function GardenScene({ c, dur }) {
    const f = useCurrentFrame();
    const items: [string, string][] = [["Businesses", "#E2653F"], ["Shares & funds", "#5B7FC7"], ["Property", "#16808A"], ["Royalties", "#A05A9C"]];
    const grow = 0.45 + 0.55 * R(f, c[4], 60);
    return (
      <Stage z={kf(f, [0, dur], [1, 1.08])} x={kf(f, [0, dur], [-70, 50])}>
        <Island palms={false} ground={790} sand="#C9A05E" sun={[1560, 190]} />
        <L>
          <Paper d="M240 820Q960 780 1700 820L1800 1000Q960 960 140 1000Z" fill="#7B4A34" lift={8} />
          {items.map(([n, col], i) => { const e = S(f, c[i], 10); const x = 560 + i * 330; const s = e * grow; return e > 0 ? <g key={n}><Shadow x={x} y={850} rx={80 * s} /><g transform={at(x, 850, s * 1.3)}><Tree x={0} y={0} c={mix("#4E9B57", col, 0.35)} />{f > c[5] ? range(7).map((k) => <Pop key={k} t={c[5] + k * 4 + i * 3} x={rnd(`fr${i}${k}`, -72, 72)} y={rnd(`fs${i}${k}`, -262, -150)} s={0.4}><Coin spin={osc(f, 60, 0.7, k / 7)} /></Pop>) : null}</g><Tag t={c[i] + 4} x={x} y={902} size={34} fill={col} ink="#fff" r={i % 2 ? 2 : -2}>{n}</Tag></g> : null; })}
          <Person x={160 + kf(f, [c[4] - 10, dur], [0, 110])} y={930} s={1.05} o={{ ...worker, style: "hat", extra: "#E9C98A", wear: "tee" }} mood="happy" look={1} pose={{ r: [78, 10], l: [15, 25], walk: f > c[4] ? 0.7 : 0 }} holdR={<g transform="translate(14 10)"><Paper d="M-30 -24H26V30H-30Z" fill="#8FA8B8" lift={4} /><path d="M26 10L66 -22" stroke="#8FA8B8" strokeWidth={10} />{f > c[4] - 6 ? range(6).map((i) => <circle key={i} cx={70 + ((f * 3 + i * 14) % 60)} cy={-18 + (((f * 3 + i * 14) % 60) ** 2) / 30} r={4} fill="#4FA8C9" />) : null}</g>} />
          <Big y={115} t={6} size={86} max={36}>Plant something of your own</Big>
        </L>
        <Front />
        <L d={1.3}><Drift kind="petal" c={["#FFD9E0", "#FFF3DC"]} n={16} /></L>
      </Stage>
    );
  },
  taxes: function TaxesScene({ c, dur }) {
    const f = useCurrentFrame();
    const Belt = ({ y, order, col, t }: { y: number; order: string[]; col: string; t: number }) => <g transform={`translate(${(1 - S(f, t)) * -900} ${y})`}><Paper d={rr(150, 0, 1620, 44, 20)} fill="#5B4A58" />{range(27).map((i) => <circle key={i} cx={180 + ((i * 60 + f * 2) % 1580)} cy={22} r={8} fill="#8c7a88" />)}{order.map((n, i) => <g key={n} transform={`translate(${520 + i * 430} 0)`}><Paper d="M-110 2V-150Q-110 -180 -80 -180H80Q110 -180 110 -150V2H60V-60H-60V2Z" fill={n === "Tax" ? "#C8402F" : col} /><T y={-118} size={42} fill="#fff" font="head">{n}</T></g>)}{range(6).map((i) => { const x = 180 + ((f * 4 + i * 270) % 1580); const passed = order.indexOf("Tax") * 430 + 520; const live = order.indexOf("Spend") * 430 + 520; return <Bag key={i} x={x} y={2} s={(0.42 - (x > passed ? (order.indexOf("Tax") < order.indexOf("Spend") ? 0.14 : 0.08) : 0) - (x > live ? 0.08 : 0))} />; })}</g>;
    return (
      <Stage z={kf(f, [0, dur], [1, 1.05])}>
        <Room wall="#D9A36B" floor="#7B4A34" y={890}><Window x={300} y={210} w={240} h={220}><Sun x={170} y={60} r={24} /><Hill y={160} c="#3FA08C" seed="tx" amp={8} /></Window><g transform="translate(1660 210)"><Clock x={0} y={0} s={0.9} v={4} /></g></Room>
        <L><Belt y={500} t={c[0]} col="#6C7FA6" order={["Earn", "Tax", "Spend"]} /><Belt y={810} t={c[3]} col="#2E9C79" order={["Earn", "Spend", "Tax"]} />
          <Tag t={c[0]} x={960} y={235} size={46} r={-1} out={c[4] - 6}>An employee</Tag>
          <Tag t={c[3] + 4} x={960} y={578} size={46} r={1} fill="#BFE8C8">A company</Tag>
          {f > c[4] - 4 ? <><Tag t={c[4]} x={960} y={180} size={66} font="head" fill="#C8402F" ink="#fff" r={-2} max={30}>Rules differ. Ask an accountant.</Tag></> : null}
        </L>
      </Stage>
    );
  },
  learn: function LearnScene({ c, dur }) {
    const f = useCurrentFrame();
    return (
      <Stage z={kf(f, [0, c[2], dur], [1, 1.14, 1.06])} x={kf(f, [0, c[2], dur], [-80, 60, 0])}>
        <Room wall="#8FC1B5" floor="#A5653F" y={840}>
          <g><Window x={960} y={370} w={420} h={420} sky="#FFD9A0"><Sun x={300} y={120} r={46} /><g transform="translate(0 40)"><City y={340} c="#C9785E" seed="ln" h={170} w={90} lit={0.2} /></g></Window></g>
          {range(8).map((i) => <rect key={i} x={120 + i * 52} y={340 - rnd("bk" + i, 0, 40)} width={44} height={170} rx={3} fill={["#16808A", "#F26B4E", "#F2B632", "#7F5AA0"][i % 4]} />)}<rect x={100} y={508} width={450} height={20} fill="#7B4A34" />
        </Room>
        <L>
          <Table x={960} y={920} w={760} />
          <Person x={620} y={905} s={1.22} o={{ skin: "#F0C4A0", hair: "#8a3a22", style: "bun", top: "#3F6A72", wear: "sweater", legs: "#4A3A4A", glasses: true }} look={0.9} mood={f > c[1] && f < c[3] ? "angry" : f > c[3] ? "happy" : "calm"} pose={{ r: [30, 70], l: f > c[1] ? [40, 110] : [15, 20] }} />
          <Person x={1310} y={905} s={1.22} o={{ ...worker, style: "part", top: "#E2653F", wear: "suit", tie: undefined }} flip look={0.9} mood="happy" talk={f > c[1] - 20 && f % 90 > 10} pose={{ r: [f > c[2] - 20 ? 80 : 40, 40], l: [12, 14] }} />
          {f > c[0] ? <g>{range(5).map((i) => <Pop key={i} t={c[0] + i * 4} x={800} y={764 - i * 17} r={rnd("ms" + i, -5, 5)}><rect x={-75} y={-8} width={150} height={16} rx={2} fill="#FFFBF0" stroke="#d9caa6" /></Pop>)}</g> : null}
          <Pop t={c[2] - 14} x={1000} y={560} s={0.8}><Book x={0} y={0} c="#C8402F" title="A best selling author" art={<g><T y={40} size={28} fill="#F2B632">not best writing</T></g>} /></Pop>
          <Big y={115} t={c[3]} size={92} max={34}>Choose work for what it teaches</Big>
          {f > c[3] ? [["Writing", 210], ["Selling", 480], ["Speaking", 1440], ["Accounts", 1720]].map(([n, x], i) => <Tag key={n} t={c[3] + 14 + i * 8} x={x as number} y={300 + (i % 2) * 90} size={42} fill={["#F2B632", "#F26B4E", "#5B7FC7", "#2E9C79"][i]} ink="#fff" string={180}>{n as string}</Tag>) : null}
        </L>
        <L d={1.4}><Drift c={["#FFE9A8"]} n={16} /></L>
      </Stage>
    );
  },
  cta: function CtaScene({ c, dur }) {
    const f = useCurrentFrame();
    const roll = S(f, c[0] + 34, 16);
    return (
      <Stage z={kf(f, [0, dur], [1, 1.08])} y={osc(f, 160, 10)}>
        <L d={0}><Sky c={SUNSET} /></L><L d={0.1}><Sun x={960} y={430} r={140} rays /></L><L d={0.15}><Clouds c="#FFC9A8" y={170} /></L>
        <L d={0.4}><Sea y={560} c="#A84A6A" n={3} /></L>
        <L>
          <g transform={`translate(${kf(f, [0, c[0] + 30], [-300, 400])} ${790 + osc(f, 70, 16)}) rotate(${-24 + osc(f, 80, 7)})`}><Paper d="M-210 -70H70Q110 -70 130 -34H210V34H130Q110 70 70 70H-210Q-240 70 -240 0Q-240 -70 -210 -70Z" fill="#BFE8DC" /><rect x={206} y={-30} width={46} height={60} rx={8} fill="#A5653F" /><rect x={-170} y={-34} width={210} height={68} rx={30} fill="#FFF3DC" /><path d="M-200 -48H60" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.7} /></g>
          <Sea y={850} c="#8A3A66" n={3} />
          {roll > 0 ? <g transform={at(1150, 440)}><g transform={`scale(1 ${roll})`}><Paper d={rr(-520, -290, 1040, 580, 10)} fill="#FFF0CF" lift={20} dir={1} />{range(10).map((i) => <path key={i} d={`M${rnd("ox" + i, -500, 440)} ${rnd("oy" + i, -270, 270)}q30 -8 60 0`} stroke="#E0C48E" strokeWidth={4} fill="none" />)}</g><Paper d={rr(-560, -290 * roll - 26, 1120, 46, 23)} fill="#C98F4E" /><Paper d={rr(-560, 290 * roll - 20, 1120, 46, 23)} fill="#C98F4E" />
            {[["Like: costs nothing", "#E8604C"], ["Comment: is your home an asset?", "#16808A"], ["Share it with a house hunter", "#F2B632"], ["Subscribe: a weekly payout", "#C8402F"]].map(([n, col], i) => <Pop key={n} t={c[i + 1]} x={-400} y={-195 + i * 130}><circle r={48} fill={col} /><g transform="scale(.62)">{i === 0 ? <Heart c="#fff" /> : i === 1 ? <path d="M-44 -34H44V22H4L-20 46V22H-44Z" fill="#fff" /> : i === 2 ? <path d="M-42 20Q-34 -26 10 -26V-50L50 -10L10 30V6Q-22 4 -42 20Z" fill="#fff" /> : <path d="M-20 -32L34 0L-20 32Z" fill="#fff" stroke="#fff" strokeWidth={10} strokeLinejoin="round" />}</g><T x={76} y={2} size={46} anchor="start" font={i === 3 ? "head" : "body"}>{n}</T></Pop>)}</g> : null}
        </L>
        <L d={1.4}><Drift kind="fly" c={["#FFE27A"]} n={16} /></L>
      </Stage>
    );
  },
  real: function RealScene({ c, dur }) {
    const f = useCurrentFrame();
    const q = f < c[1];
    return (
      <Stage z={kf(f, [0, dur], [1, 1.1])}>
        <L d={0}><rect x={-100} y={-100} width={2200} height={1300} fill="#2B1430" /></L>
        <L d={0.4}>{range(22).map((i) => <Paper key={i} d={`M${-150 + i * 105} -100q34 560 0 1200h105q34 -640 0 -1200z`} fill={i % 2 ? "#7A2436" : "#8E2E40"} lift={8} />)}<path d={range(12).map((i) => `M${-60 + i * 180} -60q90 190 180 0`).join("")} fill="#A83A4A" stroke="#F2B632" strokeWidth={8} /></L>
        <L><Paper d="M-200 890H2120V1300H-200Z" fill="#6B3F2C" /><path d="M960 -80L560 940H1360Z" fill="#FFF0C0" opacity={0.2} /><ellipse cx={960} cy={930} rx={400} ry={44} fill="#FFF0C0" opacity={0.35} />
          {q ? <g opacity={1 - R(f, c[1] - 10, 10)}><g style={{ filter: "brightness(0)" }} opacity={0.8}><Person x={960} y={930} s={1.6} o={rich} /></g><Big x={960} y={560} t={c[0]} size={260}>?</Big></g> : <Person x={960} y={930} s={1.6} t={c[1]} o={rich} mood="smug" pose={{ l: [30, 100], r: [30, 100] }} />}
          <Tag t={c[1] + 60} x={440} y={420} size={42} r={-4} max={20} sub="named later as the mentor">Richard Kimi, hotel developer</Tag>
          <Pop t={c[2]} x={1500} y={440}><Paperwork x={0} y={0} s={1.25} r={5} title="The critics" rows={["Often vague", "Sometimes wrong", "Reads like a fable"]} stamp="FAIR" stampAt={c[2] + 40} /></Pop>
          <Big y={115} t={c[3]} size={84} max={34}>Read it as a parable, not a manual</Big>
        </L>
        <L d={1.3}><Drift c={["#FFF0C0"]} n={30} /></L>
      </Stage>
    );
  },
  scales: function ScalesScene({ c, dur }) {
    const f = useCurrentFrame();
    const tilt = kf(f, [c[0], c[2] + 20, c[3], c[3] + 30], [8, -7, -7, 3]) + osc(f, 90, 0.8);
    const arm = (a: number, x: number) => [x * Math.cos((a * Math.PI) / 180), x * Math.sin((a * Math.PI) / 180)];
    const l = arm(tilt, -470), r = arm(tilt, 470);
    return (
      <Stage z={kf(f, [0, dur], [1.02, 1.1])}>
        <Island sun={[960, 230]} palms />
        <L>
          <g transform="translate(960 380)">
            <Shadow y={500} rx={230} /><Paper d="M-22 -20H22L34 470H-34Z" fill="#D99A32" /><Paper d="M-170 500Q-150 450 0 450Q150 450 170 500Z" fill="#B9812A" />
            <g transform={`rotate(${tilt})`}><Paper d={rr(-490, -14, 980, 28, 14)} fill="#F2B632" lift={8} /></g><circle r={36} fill="#B9812A" /><circle r={18} fill="#FFE27A" />
            {[l, r].map((q, i) => <g key={i} transform={`translate(${q[0]} ${q[1]})`}><path d="M0 0L-170 270M0 0L170 270" stroke="#8a6020" strokeWidth={6} /><Paper d="M-200 270H200Q170 340 0 340Q-170 340 -200 270Z" fill="#E0A83A" lift={12} dir={1} />{i === 0 ? <House x={0} y={270} s={0.62} smoke /> : <><House x={-20} y={270} s={0.55} wall="#BFE3C8" roof="#16808A" /></>}</g>)}
          </g>
          <T x={490} y={900} size={46} font="head">Your home</T><T x={1430} y={900} size={46} font="head">A rental</T>
          {["Saves rent", "Builds ownership", "May gain value"].map((n, i) => <Tag key={n} t={c[i]} x={300 + (i % 2) * 80} y={250 + i * 105} size={42} fill="#BFE8C8" r={-3 + i * 2}>{n}</Tag>)}
          {["Empty months", "Floods", "Falling prices"].map((n, i) => <Tag key={n} t={c[2] + 40 + i * 14} x={1620 - (i % 2) * 80} y={250 + i * 105} size={42} fill="#FFC9B8" r={3 - i * 2}>{n}</Tag>)}
          <Big y={115} t={c[3]} size={80} max={30}>Debt magnifies both ways</Big>
        </L>
        <Front />
      </Stage>
    );
  },
  verdict: function VerdictScene({ c, dur }) {
    const f = useCurrentFrame();
    return (
      <Stage z={kf(f, [0, dur], [1, 1.07])} x={kf(f, [0, c[3] - 10, c[3] + 20], [-40, -40, 50])}>
        <Island sky={["#2B6E8A", "#7CC3C0", "#FFE0A8"]} sun={[960, 200]} />
        <L>
          {/* a suitcase to keep, a wave to take the rest */}
          <g transform="translate(560 860)"><Shadow rx={330} /><Paper d={rr(-320, -400, 640, 210, 20)} fill="#A5562F" /><rect x={-296} y={-380} width={592} height={176} rx={12} fill="#FFE0B8" /><Paper d={rr(-330, -200, 660, 200, 22)} fill="#C0692F" /><path d="M-240 -200V0M240 -200V0" stroke="#8a4a22" strokeWidth={26} /><rect x={-40} y={-214} width={80} height={36} rx={8} fill="#F2B632" /></g>
          <Tag t={c[1]} x={540} y={560} size={46} fill="#BFE8C8" r={-3} max={20}>Which way does money flow?</Tag><Tag t={c[2]} x={590} y={430} size={46} fill="#FFF3DC" r={3} max={24}>Assets before luxuries</Tag>
          <Big x={560} y={220} t={c[0]} size={100}>Keep</Big>
          {f > c[3] - 10 ? <Big x={1370} y={220} t={c[3]} size={100} fill="#FFC9B8">Leave</Big> : null}
          {[["Jobs and school are for fools", 1300, 480], ["Borrow big, hope nothing breaks", 1430, 650]].map(([n, x, y], i) => { const go = R(f, c[3 + i] + 140, 100); return <g key={n} transform={`translate(${go * 700} ${go * 160}) rotate(${go * 12} ${x} ${y})`}><Tag t={c[3 + i]} x={x as number} y={y as number} size={46} fill="#E9B7A8" r={i ? 4 : -4} max={18}>{n as string}</Tag></g>; })}
          <Person x={960} y={920} s={1.18} o={worker} mood="happy" look={f > c[3] ? 0.9 : -0.9} pose={{ l: f > c[3] ? [14, 14] : [70, 30], r: f > c[3] ? [78, 26] : [14, 14] }} />
        </L>
        <Front />
      </Stage>
    );
  },
  plan: function PlanScene({ c, dur }) {
    const f = useCurrentFrame();
    const steps: [string, React.ReactNode][] = [["Sort: money in, money out", <g key="a"><Paper d={rr(-60, -70, 120, 140, 8)} fill="#FFFBF0" lift={6} /><path d="M0 -60V60M-50 -36H50" stroke="#4A1F3D" strokeWidth={5} /><Coin x={-28} y={6} s={0.5} /><Coin x={28} y={24} s={0.5} c="#C8402F" /></g>], ["Close one leak", <g key="b"><Bucket x={0} y={74} s={0.75} c="#16808A" fill={0.6} /></g>], ["Automate one asset", <g key="c"><Piggy x={0} y={62} s={0.72} /></g>], ["Book one lesson", <g key="d"><Book x={0} y={0} s={0.34} c="#7F5AA0" title="SKILL" /></g>]];
    const px = kf(f, [0, c[0], c[1], c[2], c[3], dur], [60, 140, 560, 960, 1360, 1770]);
    return (
      <Stage z={kf(f, [0, dur], [1, 1.05])}>
        <Island sky={["#2F9FB0", "#A8E0D0", "#FFEBC0"]} sun={[1620, 170]} palms={false} ground={860} />
        <L>
          <path d="M100 850Q330 740 560 830T1020 830T1480 820T1880 800" stroke="#FFF3DC" strokeWidth={16} strokeDasharray="4 34" strokeLinecap="round" fill="none" />
          {steps.map(([n, art], i) => <Pop key={n} t={c[i]} x={360 + i * 400} y={500}><Paper d={rr(-175, -200, 350, 400, 26)} fill={["#FFF3DC", "#FFE0B8", "#D8F0E0", "#FFD5C8"][i]} lift={16} dir={1} /><circle cx={-125} cy={-150} r={36} fill="#F26B4E" /><T x={-125} y={-148} size={44} fill="#fff">{i + 1}</T><g transform="translate(20 -50)">{art}</g><T y={122} size={42} max={15}>{n}</T></Pop>)}
          <Person x={px} y={930} s={0.8} o={worker} mood="happy" look={1} pose={{ walk: 0.9, r: [30, 40] }} />
          <Big y={115} t={4} size={92}>This week</Big>
        </L>
        <Front />
      </Stage>
    );
  },
  close: function CloseScene({ c, dur }) {
    const f = useCurrentFrame();
    return (
      <Stage z={kf(f, [0, dur], [1.16, 1])} y={kf(f, [0, dur], [50, 0])}>
        <Island sky={SUNSET} sun={[960, 480]} sea="#8A3F6A" sand="#C9785A" ground={830} />
        <L>
          <House x={1500} y={850} s={1.05} lit={R(f, 60, 90)} smoke wall="#E8B58A" roof="#7A3044" />
          <Person x={780} y={920} s={1.22} o={poor} mood="happy" look={0.6} pose={{ r: [24, 6], l: [12, 14] }} /><Person x={960} y={925} s={1.2} o={boy} mood="happy" look={osc(f, 160, 0.9)} pose={{ l: [58, 40], r: [58, 40] }} /><Person x={1140} y={920} s={1.22} o={rich} mood="happy" look={0.6} flip pose={{ r: [24, 6], l: [12, 14] }} />
          <Big y={115} t={c[0]} size={92} max={30} out={c[1] - 8}>Keep both fathers</Big>
          <Big y={120} t={c[1]} size={80} max={36}>Which way does the money flow?</Big>
          <Tag t={dur - 72} x={960} y={262} size={42} font="hand">Thank you for watching</Tag>
        </L>
        <L d={1.4}><Drift kind="fly" c={["#FFE27A"]} n={26} /></L><Front c="#5A2F4E" />
      </Stage>
    );
  },
  thumb: () => (
    <Stage z={1.02}>
      <Island sun={[1500, 230]} palms={false} />
      <L><House x={1370} y={930} s={1.95} lit={0.4} /><Flow from={[760, 700]} to={[1270, 560]} arc={230} n={7} s={1.3} v={60} /><Person x={600} y={1040} s={1.4} o={worker} mood="wow" look={0.9} pose={{ r: [110, 30], l: [110, 30] }} />
        <Big x={560} y={230} t={-99} size={170} max={12} fill="#FFE27A" world>Is this an asset?</Big></L>
    </Stage>
  ),
};
export default film;
