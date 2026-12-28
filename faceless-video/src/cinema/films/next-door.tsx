import { useCurrentFrame } from "remotion";
import type { Film } from ".";
import { Big, Draw, L, Paper, Pop, R, S, Shadow, Stage, T, Tag, at, kf, mix, osc, range, rnd, rr } from "../lib";
import { Outfit, Person } from "../people";
import { Bag, Book, Bush, Car, Clock, Clouds, Coin, Drift, Flow, Heart, Hill, House, Note, Paperwork, Room, Sky, Stack, Stars, Sun, Table, Tree, Window } from "../props";

type C3 = [string, string, string];
const FALL: C3 = ["#6FA8B8", "#F2D3A0", "#FBE9CC"];
const GOLD: C3 = ["#7A4A6A", "#E8935A", "#FFD590"];
const NIGHT: C3 = ["#1F1B3E", "#4A3A68", "#C97A5E"];
const flash: Outfit = { skin: "#E8B48C", hair: "#3B2418", style: "part", top: "#2F2A4A", wear: "suit", tie: "#D9A441", legs: "#241F3A" };
const plain: Outfit = { skin: "#D9A27A", hair: "#8A5A3C", style: "cap", extra: "#4C7A5E", top: "#B8553A", wear: "vest", legs: "#46597A", stache: true };
const wife: Outfit = { skin: "#C98B62", hair: "#4A2A1E", style: "bun", top: "#4C7A5E", wear: "sweater", legs: "#5A4A5E", extra: "#FFE9C0" };
const LEAF = ["#D9763A", "#E8A33D", "#B8452E", "#C9923A"];

const Lane: React.FC<{ sky?: C3; sun?: [number, number]; ground?: number; night?: boolean; back?: boolean; fence?: boolean; road?: boolean }> = ({ sky = FALL, sun = [1500, 230], ground = 830, night, back = true, fence = true, road = true }) => <>
  <L d={0}><Sky c={sky} />{night ? <Stars /> : null}</L>
  <L d={0.08}><Sun x={sun[0]} y={sun[1]} c={night ? "#FFF1C9" : "#FFDD8A"} moon={night} rays={!night} /></L>
  <L d={0.14}><Clouds c={mix("#FFF8EA", sky[1], night ? 0.6 : 0.2)} y={170} n={4} /></L>
  <L d={0.28}><Hill y={ground - 150} amp={50} c={mix("#A8A05E", sky[1], 0.45)} seed="n1" trees="round" tc={mix("#C97A3A", sky[1], 0.35)} ts={0.42} n={24} /></L>
  {back ? <L d={0.5}><Hill y={ground - 60} amp={18} c={mix("#9BA35A", sky[1], 0.25)} seed="n2" />{range(5).map((i) => <House key={i} x={120 + i * 430} y={ground - 40} s={0.42} wall={["#E9D3AE", "#D9B8A0", "#CFD8C0", "#E5C99A", "#D0C4D8"][i]} roof={["#8A4A3C", "#5A5A72", "#7A5A3C"][i % 3]} lit={night ? 1 : 0.1} />)}<Hill y={ground - 26} amp={12} c={mix("#8C9A52", sky[1], 0.2)} seed="n3" trees="round" tc="#C9682E" ts={0.45} n={9} /></L> : null}
  <L><Hill y={ground} amp={6} c={mix("#A9A85A", sky[2], 0.12)} seed="n4" grass />{fence ? <g>{range(34).map((i) => <path key={i} d={`M${-380 + i * 84} ${ground + 16}v-66l12 -14l12 14v66z`} fill="#FFF8EA" />)}<path d={`M-400 ${ground - 32}H2320M-400 ${ground - 4}H2320`} stroke="#EADFC8" strokeWidth={9} /></g> : null}
    {road ? <><path d={`M-400 ${ground + 128}H2320V1500H-400Z`} fill="#5C5568" /><path d={`M-400 ${ground + 120}H2320`} stroke="#D8CDB8" strokeWidth={20} /></> : null}</L>
</>;
const Near: React.FC = () => <L d={1.5}><Bush x={10} y={1110} s={1.9} c="#A8502E" /><Bush x={1930} y={1120} s={2} c="#C27A2E" /></L>;
const Leaves: React.FC<{ n?: number }> = ({ n = 22 }) => <L d={1.4}><Drift kind="leaf" c={LEAF} n={n} /></L>;
/** Interiors, drawn in the house's own units (grand 620x330, plain 420x250). */
const GrandRooms: React.FC<{ tags?: number }> = ({ tags }) => { const f = useCurrentFrame(); return <g>
  <rect x={-294} y={-166} width={588} height={8} fill="#8A5A3C" /><rect x={-4} y={-322} width={8} height={314} fill="#D9B98A" />
  <path d="M-150 -322v24M-190 -276q40 -44 80 0z" stroke="#D9A441" strokeWidth={5} fill="#FFE27A" /><rect x={-270} y={-216} width={130} height={48} rx={10} fill="#7A4A8A" /><rect x={-280} y={-250} width={16} height={84} rx={6} fill="#5A3468" /><rect x={-80} y={-300} width={56} height={70} fill="#D9A441" /><rect x={-73} y={-293} width={42} height={56} fill="#5B7FC7" />
  <rect x={40} y={-290} width={150} height={96} rx={5} fill="#241F3A" /><rect x={48} y={-282} width={134} height={80} fill="#4A7FA8" /><rect x={210} y={-214} width={64} height={46} rx={6} fill="#B8553A" />
  <path d="M-280 -40q0 -36 24 -36h150q24 0 24 36v26h-198z" fill="#2F6F73" /><rect x={-62} y={-96} width={40} height={84} fill="#D9A441" /><circle cx={-42} cy={-70} r={14} fill="#FFF8EA" />
  <rect x={40} y={-70} width={150} height={58} fill="#F4F0E6" /><rect x={34} y={-78} width={162} height={12} fill="#8C8794" /><rect x={210} y={-120} width={62} height={108} rx={5} fill="#C9C4CE" />
  {tags !== undefined ? [[-205, -200], [115, -240], [-180, -46], [115, -40]].map(([x, y], i) => f > tags + i * 7 ? <g key={i} transform={at(x, y, S(f, tags + i * 7) * 0.9, i % 2 ? 6 : -6)}><path d="M-44 -17H34L48 0L34 17H-44Z" fill="#C8402F" /><T size={20} fill="#fff" x={-6}>OWED</T></g> : null) : null}
</g>; };
const PlainRooms: React.FC = () => <g><rect x={-194} y={-122} width={388} height={8} fill="#8A5A3C" /><rect x={-4} y={-242} width={8} height={234} fill="#D9B98A" /><rect x={-176} y={-160} width={96} height={38} rx={6} fill="#C98F4E" /><rect x={-180} y={-182} width={12} height={60} fill="#8A5A3C" /><rect x={40} y={-196} width={90} height={74} fill="#A5653F" />{range(6).map((i) => <rect key={i} x={46 + i * 13} y={-190 + (i % 2) * 6} width={10} height={30 - (i % 2) * 6} fill={LEAF[i % 4]} />)}<path d="M-172 -42q0 -20 16 -20h66q16 0 16 20v30h-98z" fill="#4C7A5E" /><path d="M-60 -12v-60h-14l10 -24h16l10 24h-14v60" fill="#FFE27A" stroke="#6b432a" strokeWidth={3} /><rect x={40} y={-52} width={130} height={40} fill="#D9B98A" /><rect x={34} y={-60} width={142} height={9} fill="#8A5A3C" /></g>;
const Vault: React.FC<{ x: number; y: number; w: number; n: number }> = ({ x, y, w, n }) => <g transform={at(x, y)}><Paper d={rr(-w / 2, 0, w, 190, 8)} fill="#4A3244" lift={6} /><rect x={-w / 2 + 14} y={12} width={w - 28} height={164} fill="#6B4A56" />{range(8).map((i) => <Stack key={i} x={-w / 2 + 62 + (i * (w - 120)) / 7} y={170} n={Math.max(0, n * rnd("vt" + i, 0.6, 1))} s={0.85} />)}</g>;

const film: Film = {
  hook: function HookScene({ c, dur }) {
    const f = useCurrentFrame();
    return <Stage x={kf(f, [0, c[0], c[1] - 12, c[1] + 16, c[2], dur], [0, -230, -230, 250, 0, 0])} z={kf(f, [0, c[0], c[2] - 14, c[2] + 14, dur], [1, 1.2, 1.2, 1, 1.05])} y={20}>
      <Lane sun={[960, 200]} fence={false} />
      <L><Tree x={960} y={850} s={1.5} c="#D9763A" /><House x={450} y={850} s={1.08} grand wall="#EFE3D2" roof="#4A4468" door="#7A2436" lit={0.5} /><House x={1470} y={850} s={1.15} wall="#E5C99A" roof="#8A4A3C" door="#4C7A5E" smoke lit={0.3} />
        <Car x={300} y={985} s={1.05} kind="lux" c="#7A2436" /><Car x={1620} y={985} s={1.05} kind="pickup" c="#5D8A6A" />
        <Person x={720} y={945} s={1} o={flash} mood="smug" look={0.8} pose={{ l: [30, 110], r: [30, 110] }} /><Person x={1240} y={945} s={1} o={plain} mood="happy" look={-0.8} pose={{ l: [140 + osc(f, 14, 12), 10], r: [14, 14] }} />
        {f > c[2] - 6 ? [450, 1470].map((x, i) => <g key={x} transform={`translate(${x} ${300 + osc(f, 40, 12, i / 2)})`}><Pop t={c[2] - 6}><Paper d="M-56 -56a56 56 0 1 1 86 48q-22 16 -22 40h-26q0 -40 28 -58a30 30 0 1 0 -42 -30z" fill="#D9A441" lift={8} dir={1} /><circle cx={-5} cy={62} r={17} fill="#D9A441" /></Pop></g>) : null}
        {f > dur - 118 ? <Pop t={dur - 116} x={960} y={510}><Book x={0} y={0} s={1.08} r={-3} c="#4C7A5E" title="The Millionaire Next Door" by="Stanley & Danko" art={<g transform="translate(0 60) scale(.34)"><House x={0} y={0} smoke /></g>} /></Pop> : null}
        {f < c[2] ? null : <Big t={c[2]} size={92} out={dur - 122}>Who is the millionaire?</Big>}
      </L><Near /><Leaves />
    </Stage>;
  },
  party: function PartyScene({ c, dur }) {
    const f = useCurrentFrame();
    return <Stage z={kf(f, [0, c[2], dur], [1, 1.1, 1.14])} x={kf(f, [0, c[2], dur], [-60, 30, 60])}>
      <Room wall="#6B3A4E" floor="#8A5A3C" y={840}><Window x={480} y={330} w={380} h={360} sky="#1F1B3E"><Stars n={24} h={360} /></Window><Window x={1440} y={330} w={380} h={360} sky="#1F1B3E"><Stars n={20} h={360} /></Window><path d="M960 -40V90M860 150Q960 60 1060 150" stroke="#D9A441" strokeWidth={9} fill="none" />{range(5).map((i) => <g key={i}><circle cx={860 + i * 50} cy={158} r={26} fill="#FFE27A" opacity={0.25} /><circle cx={860 + i * 50} cy={158} r={10} fill="#FFE9B0" /></g>)}</Room>
      <L>{[{ x: 330, o: plain, m: "worry" }, { x: 640, o: { ...plain, skin: "#8A5A3C", style: "bald", hair: "#8c8794", top: "#46597A", wear: "shirt", stache: false }, m: "worry" }, { x: 1290, o: { ...wife, style: "bob", top: "#C98F4E" }, m: "worry" }, { x: 1590, o: { ...plain, style: "cowboy", extra: "#C98F4E", top: "#7A9AB0", wear: "shirt" }, m: f > c[3] ? "happy" : "worry" }].map((q, i) => <Person key={i} x={q.x} y={880} s={1.2} o={q.o as Outfit} mood={(f > c[2] && i < 3 ? "happy" : q.m) as "happy"} look={i < 2 ? 0.8 : -0.8} pose={f > c[2] ? { r: [40, 90], l: [14, 14] } : { l: [18, 14], r: [18, 14] }} holdR={f > c[2] && i < 3 ? <rect x={-14} y={-22} width={28} height={28} rx={3} fill="#E8B96A" stroke="#B8853A" strokeWidth={3} /> : undefined} id={"g" + i} />)}
        <path d="M160 790H1760L1800 1100H120Z" fill="#FFF8EA" /><Paper d={rr(140, 768, 1640, 40, 10)} fill="#FFF8EA" lift={14} dir={1} />{range(16).map((i) => <path key={i} d={`M${170 + i * 102} 808q51 60 102 0`} fill="none" stroke="#E0CFA8" strokeWidth={5} />)}
        <Pop t={c[0]} x={470} y={768}><ellipse rx={96} ry={14} fill="#C9C4CE" /><path d="M-60 -6Q-56 -60 0 -60Q56 -60 60 -6Z" fill="#B87A5A" /><path d="M-30 -54l10 -16l10 16M10 -56l10 -16l10 16" stroke="#4C7A5E" strokeWidth={7} fill="none" /></Pop>
        <Pop t={c[1]} x={820} y={768}><path d="M-70 -46H70Q60 0 0 0Q-60 0 -70 -46Z" fill="#C9C4CE" />{range(22).map((i) => <circle key={i} cx={-54 + (i % 11) * 11} cy={-50 - Math.floor(i / 11) * 9} r={7} fill="#241F3A" />)}</Pop>
        <Pop t={c[2]} x={1130} y={768}><ellipse rx={90} ry={13} fill="#D9A441" />{range(5).map((i) => <rect key={i} x={-68 + i * 28} y={-42} width={26} height={36} rx={3} fill="#E8B96A" stroke="#B8853A" strokeWidth={3} transform={`rotate(${i * 5 - 10} ${-55 + i * 28} -20)`} />)}</Pop>
        <Pop t={c[3]} x={1440} y={768}><rect x={-34} y={-104} width={68} height={104} rx={8} fill="#C8402F" /><rect x={-34} y={-74} width={68} height={40} fill="#FFF8EA" /><T y={-54} size={24}>BEER</T><path d="M-30 -104Q-34 -126 -14 -120Q0 -136 14 -120Q34 -126 30 -104Z" fill="#fff" /></Pop>
        {[["Pate", 470, 620, c[0]], ["Caviar", 820, 620, c[1]], ["Crackers", 1130, 640, c[2]]].map(([n, x, y, t], i) => <Tag key={n as string} t={(t as number) + 4} x={x as number} y={y as number} size={36} r={i - 1} out={i < 2 ? c[2] - 4 : c[3]}>{n as string}</Tag>)}<Tag t={c[3]} x={1370} y={230} size={56} font="hand" r={-3} max={26}>Free, and Budweiser</Tag>
      </L><L d={1.4}><Drift c={["#FFE9B0"]} n={16} /></L>
    </Stage>;
  },
  who: function WhoScene({ c, dur }) {
    const f = useCurrentFrame();
    return <Stage z={kf(f, [0, c[2], dur], [1, 1.04, 1.12])} x={kf(f, [0, c[1], c[2], dur], [-40, 0, 40, 90])}>
      <Lane sky={GOLD} sun={[420, 260]} fence={false} />
      <L><House x={520} y={850} s={1.25} wall="#E5C99A" roof="#8A4A3C" door="#4C7A5E" smoke lit={0.6} />
        <g transform="translate(1390 850)"><Shadow rx={340} /><Paper d="M-320 0V-330H320V0Z" fill="#A8604A" lift={16} /><Paper d="M-350 -320L0 -420L350 -320Z" fill="#5A4A5E" /><Paper d={rr(-300, -310, 400, 64, 8)} fill="#FFF4E0" lift={5} /><T x={-100} y={-276} size={34} font="head">DIESEL REPAIRS</T><rect x={-250} y={-216} width={500} height={216} fill="#33283E" /><g transform="translate(-60 -10)"><Paper d="M-120 0V-90H-80V-130H60V-90H120V0Z" fill="#8C8794" /><circle cx={-60} cy={-50} r={28} fill="#5A5568" /><circle cx={20} cy={-50} r={28} fill="#5A5568" /><g transform={`rotate(${f * 4} -60 -50)`}><path d="M-60 -78v56M-88 -50h56" stroke="#C9C4CE" strokeWidth={7} /></g><rect x={-60} y={-156} width={18} height={30} fill="#5A5568" /></g></g>
        <Person x={1690} y={900} s={1.12} o={{ ...plain, style: "cowboy", extra: "#C98F4E" }} mood="happy" look={-0.7} pose={{ l: [70, 40], r: [14, 14] }} holdL={<path d="M-8 40V-20Q-24 -30 -18 -52L-4 -38H4L18 -52Q24 -30 8 -20V40Z" fill="#C9C4CE" />} /><Car x={960} y={990} s={0.95} kind="sedan" c="#8AA0A8" />
        <Tag t={c[0]} x={960} y={250} size={64} font="head" fill="#E8A33D" sub="first in the family to be rich">About 80%</Tag><Tag t={c[1]} x={420} y={440} size={44} r={-4} out={c[3] - 6}>Same house, 20+ years</Tag>
        {f > c[3] - 10 ? <><Person x={330} y={945} s={1.05} t={c[3] - 10} o={{ skin: "#8A5A3C", hair: "#1E1412", style: "hat", extra: "#C8402F", top: "#D9A441", wear: "coat", legs: "#33283E" }} mood="calm" look={0.9} /><Person x={560} y={945} s={1.05} t={c[3] - 30} o={{ ...wife, top: "#5B7FC7", wear: "shirt", style: "cap", extra: "#5B7FC7" }} mood="happy" look={0.9} /><Tag t={c[3]} x={450} y={430} size={46} font="hand" r={-3}>Him? Rich? No...</Tag></> : null}
      </L><Leaves />
    </Stage>;
  },
  hat: function HatScene({ c, dur }) {
    const f = useCurrentFrame();
    const show = R(f, c[1] - 6, 30);
    return <Stage z={kf(f, [0, dur], [1.04, 1.14])}>
      <L d={0}><Sky c={["#C9683A", "#F2AE62", "#FFE0A8"]} /></L><L d={0.08}><Sun x={960} y={430} r={150} rays /></L><L d={0.25}><Paper d="M-200 760H120V560H420V700H520V760H1420V520H1500V480H1700V760H2200V1300H-200Z" fill="#D98A52" lift={20} /></L><L d={0.5}><Hill y={800} amp={16} c="#E0A25E" seed="ds" /></L>
      <L><Hill y={850} amp={8} c="#D9954E" seed="dt" grass />
        <Person x={600} y={940} s={1.45} o={{ ...flash, style: "cowboy", extra: "#F4F0E6", top: "#C8402F", tie: "#F4F0E6" }} mood={show > 0.5 ? "worry" : "smug"} look={0.8} pose={{ l: [30, 110], r: [30, 110] }} />
        <g transform={`translate(600 ${372 + osc(f, 60, 4)}) scale(${1.35 + S(f, c[0]) * 1.2})`}><Paper d="M-92 -4Q-60 14 0 12Q60 14 92 -4Q70 26 0 24Q-70 26 -92 -4Z" fill="#E9DFCB" lift={8} /><path d="M-44 12Q-46 -54 -22 -54Q0 -38 22 -54Q46 -54 44 12Q0 22 -44 12Z" fill="#F4F0E6" /><path d="M-43 -6Q0 6 43 -6V8Q0 18 -43 8Z" fill="#C8402F" /></g>
        <g opacity={show}>{range(9).map((i) => { const x = 1080 + (i % 5) * 180 + (i > 4 ? 70 : 0), y = 760 + Math.floor(i / 5) * 130; return <g key={i} transform={`translate(${x + (1 - show) * 900} ${y + osc(f, 50, 3, i / 5)})`}><Shadow y={6} rx={64} /><path d="M-40 0V-40M-20 0V-40M26 0V-40M46 0V-40" stroke="#5A3A2C" strokeWidth={11} /><Paper d="M-62 -70Q-60 -96 -30 -94H40Q66 -94 64 -60Q62 -34 40 -34H-40Q-64 -36 -62 -70Z" fill={i % 2 ? "#8A5236" : "#F4F0E6"} lift={5} /><path d="M-30 -80q20 -10 30 10t-30 14zM20 -60q20 -12 26 6t-20 12z" fill={i % 2 ? "#F4F0E6" : "#5A3A2C"} /><Paper d="M-62 -84L-100 -92L-104 -62L-78 -52Z" fill={i % 2 ? "#6B3F2C" : "#E9DFCB"} lift={3} /><path d="M-90 -92l-10 -16M-74 -90l4 -16" stroke="#FFF8EA" strokeWidth={6} strokeLinecap="round" /></g>; })}</g>
        <Tag t={c[0]} x={600} y={150} size={60} font="head">Big hat</Tag><Tag t={c[1]} x={1400} y={520} size={66} font="head" r={3} fill="#E8A33D">Real cattle</Tag>
        {f > c[2] ? <><Tag t={c[2]} x={600} y={690} size={42} fill="#C8402F" ink="#fff" r={-4}>A costume</Tag></> : null}
      </L><L d={1.4}><Drift c={["#FFF1C9"]} n={26} /></L>
    </Stage>;
  },
  walls: function WallsScene({ c, dur }) {
    const f = useCurrentFrame();
    const o1 = R(f, c[0] - 6, 36), o2 = R(f, c[2] - 6, 36);
    return <Stage x={kf(f, [0, c[0], c[2] - 20, c[2] + 10, c[4] - 10, c[4] + 20, dur], [0, -330, -330, 380, 380, 0, 0])} z={kf(f, [0, c[0], c[4] - 10, c[4] + 20, dur], [1, 1.24, 1.24, 0.96, 0.98])} y={kf(f, [0, c[0], c[2], c[4], dur], [0, -10, 70, 80, 60])}>
      <Lane fence={false} road={false} ground={760} sun={[960, 190]} />
      <L><path d="M-400 800H2320V1600H-400Z" fill="#7B4A3A" />{range(26).map((i) => <circle key={i} cx={rnd("nr" + i, -200, 2100)} cy={rnd("ns" + i, 850, 1300)} r={rnd("nt" + i, 8, 24)} fill="#9A6A52" opacity={0.5} />)}
        <House x={520} y={775} s={1.12} grand wall="#EFE3D2" roof="#4A4468" door="#7A2436" open={o1} inside={<GrandRooms tags={c[1]} />} /><House x={1450} y={775} s={1.25} wall="#E5C99A" roof="#8A4A3C" door="#4C7A5E" open={o2} inside={<PlainRooms />} smoke />
        <g opacity={o1}><Vault x={520} y={792} w={640} n={0} />{f > c[1] ? <T x={520} y={890} size={44} fill="#E9C9A8" font="hand">a few weeks</T> : null}</g><g opacity={o2}><Vault x={1450} y={792} w={500} n={11 * R(f, c[3] - 20, 60)} /></g>
        {f > c[0] + 20 ? <><Flow t={c[0] + 20} until={c[2]} from={[80, 660]} to={[330, 700]} arc={60} n={5} v={32} s={0.7} /><Flow t={c[1] - 10} until={c[2]} from={[700, 700]} to={[1010, 640]} arc={120} n={7} v={28} s={0.7} /></> : null}
        <Person x={640} y={768} s={0.52} o={flash} mood={f > c[1] ? "worry" : "smug"} /><Person x={1400} y={768} s={0.55} o={plain} mood="happy" />
        {f > c[4] ? <><Tag t={c[4]} x={520} y={150} size={44} sub="what you make">Income</Tag><Tag t={c[4] + 10} x={1450} y={150} size={50} font="head" fill="#E8A33D" sub="what stays">Net worth</Tag></> : null}
      </L><Leaves n={12} />
    </Stage>;
  },
  words: function WordsScene({ c, dur }) {
    const f = useCurrentFrame();
    return <Stage z={kf(f, [0, dur], [1, 1.1])}>
      <Lane sky={GOLD} sun={[960, 330]} back={false} />
      <L><Person x={560} y={930} s={1.25} o={{ ...wife, glasses: true }} mood="happy" look={0.7} pose={{ l: [16, 20], r: [36, 90] }} holdR={<g transform="rotate(-8)"><Paper d={rr(-34, -50, 68, 84, 5)} fill="#C8402F" lift={4} /><path d="M0 -36q-16 -8 -20 8q0 18 20 26q20 -8 20 -26q-4 -16 -20 -8z" fill="#FFF8EA" /></g>} /><Person x={1360} y={930} s={1.25} o={{ skin: "#E8B48C", hair: "#3B2418", style: "short", top: "#7FB8B0", wear: "shirt", legs: "#7FB8B0", extra: "#fff" }} mood={f > c[1] ? "worry" : "smug"} look={-0.7} pose={{ l: [36, 100], r: [16, 20] }} />
        <g><Stack x={300} y={935} n={14 * R(f, c[0], 40)} s={1.2} /><Stack x={1650} y={935} n={2 * R(f, c[1], 20)} s={1.2} /></g>
        <Tag t={c[0]} x={560} y={290} size={52} font="head" fill="#BFD8B0" sub="keeps a lot of what they earn">Prodigious accumulator</Tag><Tag t={c[1]} x={1370} y={310} size={52} font="head" r={3} fill="#F2C0A8" sub="a teacher can beat a surgeon">Under accumulator</Tag>
        <Big t={c[2]} size={84}>High income is only a chance</Big>
      </L><Near /><Leaves />
    </Stage>;
  },
  formula: function FormulaScene({ c, dur }) {
    const f = useCurrentFrame();
    const num = f > c[3] - 4;
    const Box = ({ t, x, w, v, sub, c: col }: { t: number; x: number; w: number; v: string; sub: string; c: string }) => <Pop t={t} x={x} y={460}><Paper d={rr(-w / 2, -120, w, 240, 20)} fill={col} lift={14} dir={1} /><T y={-14} size={v.length > 7 ? 62 : 76} font="head">{v}</T><T y={76} size={34} o={0.8}>{sub}</T></Pop>;
    return <Stage z={kf(f, [0, dur], [1, 1.05])}>
      <Room wall="#5E7F6A" floor="#8A5A3C" y={870} stripe={false}>{range(24).map((i) => <path key={i} d={`M${rnd("wl" + i, -100, 1900)} ${rnd("wm" + i, 0, 760)}q20 -34 40 0q-20 34 -40 0z`} fill="#6F9079" />)}</Room>
      <L><Paper d={rr(110, 230, 1700, 470, 18)} fill="#8A5A3C" lift={18} dir={1} /><rect x={136} y={256} width={1648} height={418} rx={10} fill="#F6EBD2" />
        <Box t={c[0]} x={350} w={330} v={num ? "40" : "Age"} sub="your age" c="#FFFBF0" /><Box t={c[1]} x={860} w={440} v={num ? "$80,000" : "Income"} sub="yearly, before tax" c="#FFFBF0" /><Box t={c[2]} x={1290} w={200} v="10" sub="divide" c="#F2D3A0" />
        {f > c[1] ? <T x={576} y={455} size={90} font="head">×</T> : null}{f > c[2] ? <T x={1136} y={455} size={90} font="head">÷</T> : null}{f > c[4] - 30 ? <T x={1450} y={455} size={90} font="head">=</T> : null}
        {f > c[4] - 24 ? <Pop t={c[4] - 24} x={1630} y={460}><Paper d={rr(-140, -120, 280, 240, 20)} fill="#E8A33D" lift={12} dir={1} /><T y={-14} size={60} font="head">$320k</T><T y={76} size={34}>expected</T></Pop> : null}
        <Person x={420} y={935} s={0.9} o={plain} mood="happy" look={0.8} pose={{ r: [90, 20] }} />
        {f > c[5] - 10 ? <g>{[["Half", 5, "#F2C0A8"], ["On track", 10, "#FFFBF0"], ["Twice", 19, "#BFD8B0"]].map(([n, h, col], i) => <g key={n as string}><Stack x={920 + i * 290} y={905} n={(h as number) * R(f, c[5] - 10 + i * 10, 26)} s={0.72} /><Tag t={c[5] - 4 + i * 10} x={1050 + i * 290} y={870} size={36} fill={col as string}>{n as string}</Tag></g>)}</g> : null}
        <Big t={5} size={88}>The wealth formula</Big>
      </L>
    </Stage>;
  },
  unfair: function UnfairScene({ c, dur }) {
    const f = useCurrentFrame();
    return <Stage z={kf(f, [0, dur], [1.02, 1.12])} y={kf(f, [0, dur], [0, -10])}>
      <Lane sky={FALL} sun={[300, 210]} back={false} fence={false} />
      <L><Paper d="M1060 1100L1240 620L1330 560L1420 330L1500 260L1590 400L1680 470L1900 1100Z" fill="#B0705A" lift={20} /><T x={1500} y={640} size={76} fill="#FFF4E0" font="head">$125,000</T><T x={1500} y={716} size={38} fill="#FFF4E0">expected at 25</T><path d="M1500 260V170" stroke="#5a3a2c" strokeWidth={8} /><Paper d={`M1500 170L${1590 + osc(f, 26, 6)} 195L1500 222Z`} fill="#C8402F" lift={4} />
        <Person x={620} y={935} s={1.2} o={{ skin: "#D39A70", hair: "#2B1C18", style: "messy", top: "#E8A33D", wear: "hoodie", legs: "#46597A" }} mood={f > c[3] ? "happy" : f > c[1] ? "sad" : "wow"} look={0.9} pose={f > c[3] ? { r: [40, 90], l: [14, 14] } : { l: [20, 30], r: [20, 30] }} holdR={f > c[3] ? <g transform="scale(1.3)"><circle r={36} fill="#D9A441" /><circle r={28} fill="#FFFBF0" /><g transform={`rotate(${osc(f, 50, 24) + 30})`}><path d="M0 -24L7 0H-7Z" fill="#C8402F" /><path d="M0 24L7 0H-7Z" fill="#46597A" /></g></g> : undefined} />
        <Stack x={860} y={940} n={2} s={1.1} /><Tag t={c[0]} x={560} y={330} size={46} r={-3} sub="earning $50,000">Age 25</Tag><Tag t={c[2]} x={340} y={620} size={36} r={-6} fill="#F2C0A8">Paying for a degree</Tag>
        <Big t={c[1]} size={92} out={c[3] - 6}>Unfair to the young</Big><Big t={c[3]} size={92}>A compass, not a grade</Big>
      </L><Near /><Leaves />
    </Stage>;
  },
  defense: function DefenseScene({ c, dur }) {
    const f = useCurrentFrame();
    const sink = R(f, c[3], 60);
    return <Stage z={kf(f, [0, c[3] - 20, c[3] + 10, dur], [1, 1.05, 1.02, 1.08])}>
      {f < c[3] - 14 ? <><L d={0}><Sky c={["#3E6E5A", "#5C9470", "#8FBF82"]} /></L><L d={0.2}>{range(3).map((r) => range(22).map((i) => <circle key={`${r}${i}`} cx={i * 94 + (r % 2) * 46} cy={190 + r * 70 + osc(f, 28, 5, (i + r) / 6)} r={32} fill={LEAF[(i * 3 + r) % 4]} opacity={0.75} />))}</L>
        <L><Paper d="M-300 420H2220V1300H-300Z" fill="#6FA85E" />{range(7).map((i) => <path key={i} d={`M${240 + i * 240} 440L${90 + i * 290} 1100`} stroke="#fff" strokeWidth={7} opacity={0.6} />)}
          <Person x={480} y={880} s={1.2} o={{ ...plain, style: "cap", extra: "#E8A33D", wear: "tee", top: "#E8A33D" }} mood="happy" look={0.9} pose={{ walk: 1.4, r: [60, 50], lean: 6 }} holdR={<g transform="scale(1.3) rotate(-20)"><ellipse rx={28} ry={18} fill="#8A5236" /><path d="M-10 0H10M-5 -5V5M5 -5V5" stroke="#fff" strokeWidth={3} /></g>} />
          {range(4).map((i) => <Pop key={i} t={c[1] + i * 5} x={1130 + i * 165} y={880 + (i % 2) * 40}><Person x={0} y={0} s={1.15} o={{ ...[plain, wife, plain, wife][i], top: "#4C7A5E", wear: "tee", style: (["cap", "bun", "bald", "bob"] as const)[i], extra: "#2F5A48" }} mood="calm" look={-0.9} pose={{ l: [100, 10], r: [100, 10] }} /></Pop>)}
          <Tag t={c[0]} x={480} y={210} size={56} font="head" fill="#E8A33D" sub="earning">Offense</Tag><Tag t={c[1]} x={1370} y={210} size={56} font="head" fill="#C8402F" ink="#fff" sub="spending wisely">Defense wins</Tag><Pop t={c[2]} x={880} y={560}><Paperwork x={0} y={0} s={0.95} r={-4} title="Budget" rows={["Food", "Clothing", "Shelter"]} stamp="KEPT" stampAt={c[2] + 16} /></Pop></L></>
        : <><Lane sky={GOLD} sun={[960, 330]} back={false} fence={false} road={false} ground={600} /><L><path d="M-300 640H2220V1300H-300Z" fill="#4F8A98" />{range(8).map((k) => <path key={k} d={`M-300 ${660 + k * 56}${range(26).map(() => "q50 -16 100 0").join("")}`} stroke="#BFE0E0" strokeWidth={4} fill="none" opacity={0.4} transform={`translate(${osc(f, 90, 26, k / 4)} 0)`} />)}
          <g transform={`translate(960 ${800 + sink * 50 + osc(f, 60, 8)}) rotate(${osc(f, 80, 2) + sink * 5})`}><Person x={-210} y={30} s={1.15} o={plain} mood="happy" look={0.6} pose={{ sit: true, r: [50, 20], l: [20, 20] }} /><Person x={210} y={30} s={1.15} o={flash} mood="calm" look={-0.4} pose={{ sit: true, l: [20, 20], r: [36, 10] }} holdR={<g transform={`translate(0 ${osc(f, 4, 3)})`}><rect x={-16} y={-10} width={50} height={26} rx={6} fill="#C8402F" /><path d="M10 16v44" stroke="#8C8794" strokeWidth={8} /></g>} /><Paper d="M-440 -20H440L340 130H-340Z" fill="#A5653F" lift={14} /><path d="M-410 26H410M-380 70H380" stroke="#6b432a" strokeWidth={6} opacity={0.5} />{range(4).map((i) => <g key={i}><circle cx={90 + i * 66} cy={60} r={12} fill="#33283E" />{range(3).map((q) => <circle key={q} cx={90 + i * 66 + ((f * 3 + q * 14) % 40)} cy={60 + ((f * 3 + q * 14) % 40) * 1.3} r={6} fill="#BFE0E0" />)}</g>)}</g>
          <path d="M-300 880H2220V1300H-300Z" fill="#3E7484" opacity={0.85} /><Big t={c[3]} size={88}>It's a team sport</Big></L></>}
    </Stage>;
  },
  time: function TimeScene({ c, dur }) {
    const f = useCurrentFrame();
    return <Stage z={kf(f, [0, dur], [1, 1.09])}>
      <L d={0}><rect width={960} height={1080} fill="#4C7A5E" /><rect x={960} width={960} height={1080} fill="#7A4A5E" />{range(12).map((i) => <rect key={i} x={i * 160 + 20} y={0} width={70} height={1080} fill="#fff" opacity={0.05} />)}</L>
      <L><Paper d="M-300 860H2220V1300H-300Z" fill="#8A5A3C" /><rect x={950} y={-100} width={20} height={1300} fill="#FFF4E0" />
        <Person x={480} y={860} s={1.3} o={wife} mood="happy" look={-0.2} pose={{ l: [30, 60], r: [30, 60] }} /><Person x={1440} y={860} s={1.3} o={flash} mood={f > c[1] ? "wow" : "worry"} look={0.2} pose={{ l: [30, 60], r: [40, 100] }} /><Paper d={rr(180, 740, 600, 40, 10)} fill="#A5653F" lift={12} dir={1} /><Paper d={rr(1140, 740, 600, 40, 10)} fill="#A5653F" lift={12} dir={1} />
        <Paperwork x={320} y={690} s={0.42} r={-8} title="Plan" rows={["Save", "Invest"]} /><Stack x={650} y={740} n={7} s={0.8} /><g transform="translate(1440 520)"><Pop t={c[1]}><Paper d={rr(-250, -160, 500, 280, 12)} fill="#FFFBF0" lift={12} dir={1} /><path d="M0 -156V116" stroke="#d9caa6" strokeWidth={5} /><g transform="translate(0 60)"><Car x={0} y={0} s={0.98} kind="lux" c="#C8402F" /></g><T y={-116} size={34} font="head">CAR WEEKLY</T></Pop></g>
        <g transform="translate(210 420)"><Clock x={0} y={0} s={0.95} v={8} c="#E8A33D" /></g>
        <Tag t={c[0]} x={480} y={130} size={42}>Nearly twice the planning hours</Tag><Tag t={c[0] + 12} x={1440} y={130} size={42} fill="#F2C0A8">"Too busy"</Tag><Tag t={c[2]} x={960} y={800} size={48} font="head" fill="#E8A33D" r={0} max={40}>One hour a month pays best</Tag>
      </L>
    </Stage>;
  },
  cars: function CarsScene({ c, dur }) {
    const f = useCurrentFrame();
    const go = kf(f, [0, dur], [-200, 700]);
    return <Stage z={kf(f, [0, dur], [1.02, 1.1])} x={kf(f, [0, dur], [-80, 80])}>
      <Lane sky={GOLD} sun={[1350, 270]} />
      <L>{[["pickup", "#5D8A6A", 0], ["sedan", "#8AA0A8", 1], ["van", "#C98F4E", 2]].map(([k, col, i]) => <Car key={k as string} x={(((i as number) * 620 + go) % 2300) - 100} y={1000 + (i as number) * 6} s={1.05} kind={k as "sedan"} c={col as string} go={1.4} />)}
        <Person x={960} y={905} s={1.2} o={plain} mood="happy" look={osc(f, 140, 0.9)} pose={{ l: [30, 110], r: [140 + osc(f, 16, 10), 10] }} />
        <Tag t={c[0]} x={360} y={270} size={48} r={-4} string={200} out={c[3] - 5}>Ordinary makes</Tag><Tag t={c[1]} x={960} y={330} size={48} string={240} out={c[3] - 5}>1 in 3 bought used</Tag><Tag t={c[2]} x={1560} y={270} size={56} font="head" r={3} fill="#5B7FC7" ink="#fff" string={200} out={c[3] - 5}>Top badge: Ford</Tag>
        <Big t={c[3]} size={84}>A car is not a biography</Big>
      </L><Near /><Leaves />
    </Stage>;
  },
  cta: function CtaScene({ c, dur }) {
    const f = useCurrentFrame();
    return <Stage z={kf(f, [0, c[0], dur], [1.15, 1.02, 1.06])} x={kf(f, [0, c[0]], [120, 0])}>
      <Lane sky={FALL} sun={[330, 210]} fence={false} road={false} />
      <L><g transform="translate(1390 900)"><Paper d="M-420 0V-760H420V0Z" fill="#E5C99A" lift={18} />{range(26).map((i) => <path key={i} d={`M-420 ${-i * 30 - 10}H420`} stroke="#C9A878" strokeWidth={3} opacity={0.6} />)}<Paper d={rr(-150, -520, 300, 520, 12)} fill="#4C7A5E" lift={10} /><rect x={-100} y={-470} width={200} height={170} rx={10} fill="#FFE27A" /><circle cx={104} cy={-230} r={14} fill="#D9A441" /><rect x={-190} y={-16} width={380} height={30} fill="#A5653F" /><Paper d={rr(210, -380, 150, 110, 12)} fill="#C8402F" /><rect x={236} y={-350} width={98} height={12} rx={5} fill="#33283E" />{f > c[1] - 6 ? <g transform={`translate(285 ${-440 + Math.min(1, (f - c[1] + 6) / 16) * 78})`}><g opacity={1 - R(f, c[1] + 16, 10)}><Heart s={0.9} /></g></g> : null}</g>
        {range(12).map((i) => <path key={i} d={`M${20 + i * 78} 930v-190l28 -30l28 30v190z`} fill="#FFF8EA" stroke="#E0CFA8" strokeWidth={3} />)}<path d="M0 790H960M0 880H960" stroke="#E0CFA8" strokeWidth={14} />
        <Person x={870} y={945} s={1.35} o={plain} mood="happy" talk look={0.9} pose={{ r: [f < 50 ? 100 + osc(f, 9, 16) : 60, 20], l: [14, 16] }} />
        <Pop t={c[2]} x={400} y={690} r={-3}><Paper d={rr(-270, -90, 540, 170, 8)} fill="#FFE9A8" lift={10} dir={1} /><circle cy={-72} r={12} fill="#C8402F" /><T y={6} size={42} max={24} font="hand">Oldest thing you own that still works?</T></Pop>
        <g><Tag t={c[1]} x={1690} y={420} size={42} r={4}>Like</Tag><Tag t={c[2]} x={400} y={540} size={42} fill="#E8A33D">Comment</Tag>{f > c[3] ? <g transform={`translate(${kf(f, [c[3], c[3] + 70], [760, 60])} ${520 - Math.sin(R(f, c[3], 70) * Math.PI) * 190}) rotate(${-8 + osc(f, 20, 8)})`}><Paper d="M-70 -20L70 -50L20 40L0 6Z" fill="#fff" lift={8} /></g> : null}<Tag t={c[3]} x={640} y={330} size={42} r={-3} fill="#BFD8B0">Share over the wall</Tag></g>
        <Pop t={c[4]} x={1390} y={250}><Paper d={rr(-270, -66, 540, 132, 20)} fill="#C8402F" lift={14} dir={1} /><T size={72} font="head" fill="#fff">Subscribe</T></Pop>
      </L><Leaves />
    </Stage>;
  },
  outpatient: function OutpatientScene({ c, dur }) {
    const f = useCurrentFrame();
    return <Stage z={kf(f, [0, c[3], dur], [1, 1.08, 1.12])} x={kf(f, [0, dur], [-40, 40])}>
      <Lane sky={["#7FA8B0", "#E9D8B0", "#FBE9CC"]} sun={[960, 200]} fence={false} />
      <L><House x={390} y={850} s={1.05} wall="#EFE3D2" roof="#5A5A72" grand /><House x={1540} y={850} s={1.1} wall="#D9B8A0" roof="#7A5A3C" />
        <Person x={690} y={935} s={1.2} o={{ ...flash, old: true, wear: "sweater", top: "#7A5A8A" }} mood="happy" look={0.9} pose={{ r: [75, 10], l: [14, 14] }} /><Person x={560} y={935} s={1.15} o={{ ...wife, old: true }} mood="happy" look={0.9} pose={{ r: [50, 40] }} /><Person x={1260} y={935} s={1.2} o={{ skin: "#E8B48C", hair: "#8A5A3C", style: "short", top: "#5B7FC7", wear: "shirt", legs: "#46597A" }} mood={f > c[4] ? "happy" : f > c[3] ? "worry" : "happy"} look={-0.9} pose={{ l: [75, 20], r: f > c[4] ? [70, 60] : [30, 110] }} holdR={f > c[4] ? <path d="M0 10L150 -170" stroke="#6b432a" strokeWidth={9} strokeLinecap="round" /> : undefined} />
        {/* a drip bag of cash */}
        <g transform="translate(975 420)"><path d="M0 -120V430M-90 430H90M-60 -120H60" stroke="#8C8794" strokeWidth={12} strokeLinecap="round" /><Paper d={rr(-74, -108, 148, 200, 26)} fill="#DCEFE4" lift={10} dir={1} /><path d={`M-64 ${-60 + 90 * R(f, 0, dur)}H64V66q0 16 -16 16H-48q-16 0 -16 -16z`} fill="#7FB58A" /><T y={-6} size={64} font="head" fill="#2F5A48">$</T><path d="M0 92V170Q20 330 210 300" stroke="#7FB58A" strokeWidth={9} fill="none" /></g>
        {f > c[0] ? <Flow t={c[0]} until={c[3]} from={[790, 690]} to={[1150, 690]} arc={210} n={4} v={50} s={0.75} item={(i) => <Note r={osc(f, 30, 12, i / 4)} />} /> : null}
        <Tag t={c[1]} x={1580} y={300} size={42} r={3} out={c[3] - 8}>House deposit</Tag><Tag t={c[2]} x={1620} y={420} size={42} r={-3} out={c[3] - 8}>School fees</Tag>
        {f > c[3] ? <g transform="translate(1610 330)"><Pop t={c[3]}><Paper d={rr(-200, -130, 400, 260, 14)} fill="#FFFBF0" lift={12} dir={1} /><rect x={-130} y={-60} width={90} height={150} fill="#4C7A5E" /><rect x={40} y={10} width={90} height={80} fill="#C8402F" /><T x={-85} y={-88} size={30}>no gifts</T><T x={85} y={-20} size={30}>gifts</T></Pop></g> : null}
        <Big t={c[3]} size={84} out={c[4] - 8}>Often ended up with less</Big><Big t={c[4]} size={84}>Teach the fishing too</Big>
        {f > c[4] ? <g transform={`translate(1500 ${620 + osc(f, 30, 10)})`}><path d="M0 -20V30" stroke="#6b432a" strokeWidth={3} /><Paper d="M-6 50Q30 26 70 50L96 34V68L70 52Q30 78 -6 50Z" fill="#5B9FB0" lift={5} /></g> : null}
      </L><Leaves n={14} />
    </Stage>;
  },
  trial: function TrialScene({ c, dur }) {
    const f = useCurrentFrame();
    const drop = R(f, c[2] - 10, 40);
    return <Stage z={kf(f, [0, dur], [1, 1.08])}>
      <Lane sky={["#4A5A78", "#A8A8B8", "#E9D8C8"]} sun={[1560, 200]} back={false} fence={false} road={false} ground={880} />
      <L><Paper d="M250 860H1670L1600 1000H320Z" fill="#6b432a" lift={14} />
        {range(12).map((i) => { const win = [2, 6, 9].includes(i); const x = 330 + i * 115; return <g key={i} transform={`translate(${x} ${870 + (win ? 0 : drop * 26)})`} opacity={win ? 1 : 1 - drop * 0.72}><Person x={0} y={0} s={0.9} o={{ ...(i % 2 ? wife : plain), top: ["#B8553A", "#4C7A5E", "#5B7FC7", "#C98F4E"][i % 4], skin: ["#D9A27A", "#8A5A3C", "#E8B48C", "#C98B62"][i % 4], style: (["cap", "bun", "part", "bob"] as const)[i % 4] }} mood={win ? "happy" : drop > 0.4 ? "sad" : "happy"} look={0} id={"j" + i} /></g>; })}
        {[2, 6, 9].map((i) => <g key={i}><path d={`M${330 + i * 115} -40L${230 + i * 115} 890H${430 + i * 115}Z`} fill="#FFF1C0" opacity={0.28 * R(f, c[0] - 6, 14)} /><Pop t={c[0] + i} x={330 + i * 115} y={440}><Paper d="M-40 20L-50 -34L-20 -10L0 -46L20 -10L50 -34L40 20Z" fill="#E8A33D" lift={6} /></Pop></g>)}
        <Tag t={c[0]} x={560} y={260} size={46} r={-3} out={c[3] - 5}>Interviewed</Tag><Tag t={c[2]} x={1420} y={260} size={46} r={3} fill="#C9C4CE" out={c[3] - 5}>Never interviewed</Tag>
        {f > c[3] - 6 ? <g transform="translate(560 200)"><Draw d="M0 210Q300 190 460 120T800 -40" t={c[3] - 6} len={36} stroke="#4C7A5E" w={16} /><Tag t={c[3] + 16} x={210} y={110} size={44}>1996: a roaring market</Tag></g> : null}
        <Big t={c[2]} size={82} out={c[3] - 5}>We only met the winners</Big><Big t={c[3]} size={82}>Part discipline, part weather</Big>
      </L><Near />
    </Stage>;
  },
  today: function TodayScene({ c, dur }) {
    const f = useCurrentFrame();
    const g = R(f, c[0] - 10, 40), g2 = R(f, c[1] - 10, 40);
    return <Stage z={kf(f, [0, dur], [1.02, 1.08])}>
      <Lane sky={GOLD} sun={[1650, 200]} back={false} fence={false} />
      <L><g transform={`translate(420 860) scale(1 ${1})`}><House x={0} y={0} s={0.55 + g * 0.75} wall="#E9D3AE" roof="#8A4A3C" /></g><g transform="translate(1130 860)"><g transform={`scale(${0.6 + g2 * 0.7})`}><Shadow rx={230} /><Paper d="M-210 0V-220H210V0Z" fill="#E9DFCB" /><Paper d="M-240 -214L0 -320L240 -214Z" fill="#B0705A" /><g fill="#fff">{range(5).map((i) => <rect key={i} x={-182 + i * 82} y={-204} width={34} height={200} />)}</g><circle cy={-256} r={22} fill="#FFFBF0" /></g></g>
        <Person x={760} y={935} s={0.85} o={{ skin: "#D39A70", hair: "#2B1C18", style: "messy", top: "#E8A33D", wear: "hoodie", legs: "#46597A" }} mood={f > c[3] ? "happy" : "worry"} look={osc(f, 90, 0.9)} />
        <Tag t={c[0]} x={420} y={250} size={42} r={-3} string={200}>Houses</Tag><Tag t={c[1]} x={1130} y={250} size={42} r={2} string={200}>University</Tag>
        <Pop t={c[2]} x={1600} y={560}><circle r={150} fill="#1a1030" opacity={0.15} cx={6} cy={14} /><circle r={150} fill="#BFD8B0" /><path d="M0 0V-150A150 150 0 0 1 0 150Z" fill="#C8402F" /><circle r={56} fill="#FFFBF0" /><T size={34}>Pay</T><T x={102} size={30} fill="#fff">Rent</T></Pop>
        <Big t={c[3]} size={70} max={44}>The numbers aged, the habit didn't</Big>
      </L><Near /><Leaves />
    </Stage>;
  },
  joy: function JoyScene({ c, dur }) {
    const f = useCurrentFrame();
    const warm = R(f, c[1] - 16, 30);
    return <Stage z={kf(f, [0, c[1], dur], [1.06, 1.12, 1.02])}>
      <Room wall={mix("#4A5468", "#C97A5A", warm)} floor={mix("#4A4450", "#8A5A3C", warm)} y={850}><Window x={960} y={300} w={360} h={310} sky="#1F1B3E"><Stars n={20} h={300} /></Window></Room>
      <L>{warm < 0.5 ? <g opacity={1 - warm * 2}><Paper d="M480 930Q700 540 960 480Q1220 540 1440 930Z" fill="#D9A441" lift={18} />{range(70).map((i) => { const u = rnd("jm" + i, -1, 1), v = rnd("jn" + i, 0, 1); return <Coin key={i} x={960 + u * 430 * v} y={510 + v * 400} s={0.6} spin={rnd("jo" + i, -1, 1)} />; })}<Person x={960} y={500} s={0.95} o={{ ...plain, scarf: "#8C98B8", style: "beanie", extra: "#6A7899" }} mood="sad" look={0} pose={{ sit: true, l: [20, -50], r: [20, -50] }} /><g fill="#DCE8F6" opacity={0.6}>{range(5).map((i) => <circle key={i} cx={990 + ((f + i * 14) % 70)} cy={375 - ((f + i * 14) % 70) * 0.4} r={5 + ((f + i * 14) % 70) / 9} opacity={0.5} />)}</g></g>
        : <g opacity={warm * 2 - 1}><Table x={960} y={930} w={700} />{[plain, wife, { ...plain, kid: true, style: "messy", stache: false, top: "#E8A33D" }, { ...wife, old: true, top: "#7A5A8A" }].map((o, i) => <Person key={i} x={650 + i * 205} y={880} s={1.18} o={o as Outfit} mood="happy" look={i < 2 ? 0.8 : -0.8} talk={i === 1} pose={{ l: [30, 70], r: [i === 0 ? 110 : 30, 60] }} id={"d" + i} />)}<Paper d={rr(560, 780, 800, 34, 8)} fill="#A5653F" lift={10} dir={1} />{range(4).map((i) => <g key={i} transform={`translate(${650 + i * 205} 778)`}><ellipse rx={54} ry={9} fill="#FFF8EA" /><path d="M-30 -4Q0 -40 30 -4Z" fill={LEAF[i]} /></g>)}<rect x={1680} y={560} width={26} height={300} fill="#8A5236" /><Paper d="M1590 560Q1690 400 1800 560Z" fill="#E8A33D" /></g>}
        <Tag t={c[0]} x={960} y={150} size={52} fill="#C9C4CE" out={c[1] - 14}>Not this</Tag><Big t={c[1]} size={88} out={c[2] - 6}>Spend on what you love</Big><Big t={c[2]} size={92}>Nobody is looking</Big>
      </L><L d={1.4}><Drift kind="fly" c={["#FFE27A"]} n={14} /></L>
    </Stage>;
  },
  plan: function PlanScene({ c, dur }) {
    const f = useCurrentFrame();
    const items: [string, React.ReactNode][] = [["Net worth, one line", <Paperwork key="a" x={0} y={0} s={0.85} title="Own - Owe" rows={["= you"]} />], ["Formula as compass", <g key="b"><circle r={62} fill="#D9A441" /><circle r={48} fill="#FFFBF0" /><g transform={`rotate(${osc(f, 60, 26) + 20})`}><path d="M0 -42L11 0H-11Z" fill="#C8402F" /><path d="M0 42L11 0H-11Z" fill="#46597A" /></g></g>], ["Shrink one show-off cost", <g key="c" transform="scale(1.2)"><path d="M-70 14Q0 34 70 14Q50 44 0 42Q-50 44 -70 14Z" fill="#E9DFCB" /><path d="M-34 24Q-36 -34 -16 -34Q0 -22 16 -34Q36 -34 34 24Q0 34 -34 24Z" fill="#C98F4E" /></g>], ["One hour a month", <Clock key="d" x={0} y={0} s={0.72} v={6} />]];
    return <Stage z={kf(f, [0, dur], [1, 1.05])}>
      <Lane sky={FALL} sun={[960, 200]} fence={false} />
      <L>{items.map(([n, art], i) => { const x = 330 + i * 420; return <Pop key={n} t={c[i]} x={x} y={870}><path d="M0 0V-190" stroke="#6b432a" strokeWidth={22} /><Paper d={rr(-175, -590, 350, 420, 30)} fill={["#C8402F", "#4C7A5E", "#5B7FC7", "#E8A33D"][i]} lift={14} dir={1} /><rect x={-145} y={-560} width={290} height={210} rx={16} fill="#FFFBF0" /><g transform="translate(0 -455)">{art}</g><T y={-262} size={40} max={14} fill={i === 3 ? undefined : "#fff"}>{n}</T><circle cx={-150} cy={-580} r={40} fill="#35243B" /><T x={-150} y={-578} size={46} font="head" fill="#fff">{i + 1}</T></Pop>; })}
        <Car x={kf(f, [0, dur], [-100, 1950])} y={1010} s={0.85} kind="pickup" c="#5D8A6A" go={1.3} /><Big t={4} size={88} y={108}>Your street, your plan</Big>
      </L><Leaves n={16} />
    </Stage>;
  },
  close: function CloseScene({ c, dur }) {
    const f = useCurrentFrame();
    const lit = R(f, c[0] - 10, 40);
    return <Stage z={kf(f, [0, dur], [1.14, 1])} x={kf(f, [0, dur], [-60, 40])}>
      <Lane sky={NIGHT} night sun={[1500, 200]} fence={false} />
      <L><House x={360} y={850} s={0.95} grand wall="#A89AA8" roof="#33283E" door="#7A2436" lit={lit} /><House x={1040} y={850} s={1.05} wall="#A8927A" roof="#5A3438" door="#4C7A5E" lit={lit} smoke /><House x={1640} y={850} s={1} wall="#8FA08C" roof="#4A3A4A" lit={lit} />
        <Person x={760} y={945} s={1.05} o={wife} mood="happy" look={0.9} pose={{ r: [f > c[1] ? 140 + osc(f, 14, 14) : 20, 10], l: [14, 14] }} />
        <g transform={`translate(${kf(f, [0, c[1], dur], [-300, 900, 1560])} 0)`}><Car x={0} y={1005} s={1.05} kind="pickup" c="#5D8A6A" go={1} /><path d="M200 950L620 900V1020L200 975Z" fill="#FFE9A8" opacity={0.25} /></g>
        <Big t={c[0]} size={90} out={c[1] - 8}>Which one is rich?</Big><Big t={c[1]} size={90}>Give them a wave</Big><Tag t={dur - 72} x={960} y={250} size={42} font="hand">Thank you for watching</Tag>
      </L><L d={1.4}><Drift kind="fly" c={["#FFE27A"]} n={24} /></L>
    </Stage>;
  },
  thumb: () => <Stage><Lane sky={GOLD} sun={[960, 330]} fence={false} back={false} /><L><House x={430} y={900} s={1.15} grand wall="#EFE3D2" roof="#4A4468" door="#7A2436" lit={0.6} /><House x={1510} y={900} s={1.35} wall="#E5C99A" roof="#8A4A3C" door="#4C7A5E" smoke lit={0.6} /><Car x={420} y={1035} s={1.15} kind="lux" c="#7A2436" /><Car x={1540} y={1035} s={1.2} kind="pickup" c="#5D8A6A" /><Big x={960} y={170} t={-99} size={150} max={20} fill="#FFE27A" world>Which one is rich?</Big><Bag x={960} y={900} s={2} /></L></Stage>,
};
export default film;
