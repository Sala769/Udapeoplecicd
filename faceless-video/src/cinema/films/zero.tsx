import { interpolateColors, useCurrentFrame } from "remotion";
import type { Film } from ".";
import { Big, Draw, L, Paper, Pop, R, S, Shadow, Stage, T, Tag, at, dark, kf, mix, osc, range, rnd, rr } from "../lib";
import { Outfit, Person } from "../people";
import { Bag, Book, Bucket, Bush, City, Clouds, Coin, Drift, Flow, Heart, Hill, House, Mountain, Note, Pine, Room, Sky, Stack, Stars, Sun, Table, Tree, Window, hillY } from "../props";

// The whole film is one day on one train: `p` runs from sunrise (0) to starlight (1).
const P = [0, 0.18, 0.45, 0.68, 0.84, 1];
const tone = (p: number, c: string[]) => interpolateColors(p, P, c);
const skyAt = (p: number): [string, string, string] => [
  tone(p, ["#6E6AA8", "#6FA6D0", "#4F9BD0", "#6B7DB8", "#4A3A78", "#14163A"]),
  tone(p, ["#F0A08A", "#F4CFA8", "#A8D4E4", "#F0B080", "#B0587A", "#2E2A60"]),
  tone(p, ["#FFDDA0", "#FFF0CE", "#EAF4E4", "#FFDC9A", "#F29A6A", "#6A4A86"]),
];
const landAt = (p: number) => [
  tone(p, ["#A98AB0", "#8FB0C0", "#8FBAC4", "#A898B8", "#6E5088", "#2C2E5E"]),
  tone(p, ["#9A9A98", "#86B08A", "#7DB57A", "#B0A46A", "#6A5880", "#272C54"]),
  tone(p, ["#8A9A6A", "#74A860", "#66A852", "#A8944C", "#5E4C70", "#1F2648"]),
];
const YOU: Outfit = { skin: "#D9A27A", hair: "#4A2A1E", style: "messy", top: "#F28C5B", wear: "hoodie", legs: "#3E4A78", scarf: "#5B7FC7" };
const PAL: Outfit = { skin: "#8A5A3C", hair: "#1E1412", style: "curly", top: "#5B7FC7", wear: "shirt", legs: "#5A4A5E" };
const GRAN: Outfit = { skin: "#E8B48C", hair: "#EDE6F2", style: "bun", top: "#A06AA8", wear: "sweater", legs: "#5A4A5E", old: true, glasses: true };
const KID: Outfit = { skin: "#D9A27A", hair: "#4A2A1E", style: "bob", top: "#F2C14E", wear: "tee", legs: "#3E4A78", kid: true };
const BOSS: Outfit = { skin: "#D9A27A", hair: "#3B2A2A", style: "part", top: "#2F2A5A", wear: "suit", tie: "#F28C5B", legs: "#2A2650" };

/** One scrolling ridge; the land slides past at `v` px per frame. */
const Ridge: React.FC<{ y: number; amp: number; c: string; seed: string; v: number; trees?: "pine" | "round"; n?: number; ts?: number }> = ({ y, amp, c, seed, v, trees, n = 9, ts = 0.5 }) => {
  const off = useCurrentFrame() * v;
  let d = "M-420 1500";
  for (let x = -420; x <= 2340; x += 40) d += `L${x} ${hillY(x + off, y, amp, seed).toFixed(1)}`;
  return <>{trees ? range(n).map((i) => { const w = 2900; const x = ((((i + rnd(seed + i)) * w) / n - off) % w + w) % w - 480; const g = { x, y: hillY(x + off, y, amp, seed) + 14, s: ts * rnd(seed + "s" + i, 0.7, 1.25), c: dark(c, 0.2) }; return trees === "pine" ? <Pine key={i} {...g} /> : <Tree key={i} {...g} />; }) : null}<Paper d={d + "L2340 1500Z"} fill={c} lift={20} /></>;
};
const Land: React.FC<{ p: number; v?: number; rails?: boolean; sun?: [number, number]; hills?: boolean; y?: number }> = ({ p, v = 6, rails = true, sun, hills = true, y = 860 }) => {
  const f = useCurrentFrame();
  const [a, b, c] = landAt(p);
  const night = p > 0.86;
  const [sx, sy] = sun ?? [300 + p * 1250, 520 - Math.sin(Math.min(1, p / 0.88) * Math.PI) * 330];
  return <>
    <L d={0}><Sky c={skyAt(p)} />{p > 0.76 ? <Stars n={110} o={(p - 0.76) * 4} /> : null}</L>
    <L d={0.06}>{night ? <Sun x={sun?.[0] ?? 1450} y={sun?.[1] ?? 220} moon c="#FFF1C9" /> : <Sun x={sx} y={sy} rays c={tone(p, ["#FFC27A", "#FFE08A", "#FFE79A", "#FFC46A", "#FF9A5A", "#FFF1C9"])} />}</L>
    <L d={0.12}><Clouds c={mix("#FFF7EA", skyAt(p)[1], night ? 0.75 : 0.25)} y={190} n={5} /></L>
    {hills ? <><L d={0.22}><Ridge y={y - 260} amp={90} c={a} seed="z1" v={v * 0.08} /></L><L d={0.4}><Ridge y={y - 150} amp={46} c={b} seed="z2" v={v * 0.28} trees="round" n={16} ts={0.38} /></L><L d={0.7}><Ridge y={y - 40} amp={18} c={mix(b, c, 0.5)} seed="z3" v={v * 0.6} trees="pine" n={9} ts={0.5} /></L></> : null}
    <L><Ridge y={y + 30} amp={4} c={c} seed="z4" v={v} />{rails ? <g><path d={`M-420 ${y + 46}H2340V${y + 92}H-420Z`} fill={mix("#8A7460", skyAt(p)[0], 0.35)} />{range(36).map((i) => <rect key={i} x={-440 + i * 80 - ((f * v) % 80)} y={y + 34} width={44} height={20} rx={3} fill="#5A3E38" />)}<path d={`M-420 ${y + 30}H2340`} stroke="#C9C4D2" strokeWidth={9} /></g> : null}</L>
  </>;
};
const Wheel: React.FC<{ x: number; r?: number; v: number }> = ({ x, r = 38, v }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${-r}) rotate(${(f * v * 57) / r})`}><circle r={r} fill="#2B2350" /><circle r={r * 0.72} fill="#F2B24E" /><circle r={r * 0.58} fill="#2B2350" /><path d={`M${-r * 0.66} 0H${r * 0.66}M0 ${-r * 0.66}V${r * 0.66}`} stroke="#F2B24E" strokeWidth={6} /></g>; };
/** Rails sit at y = 0. Order from the right: engine, passenger car, luggage car full of coins. */
const Train: React.FC<{ x: number; y?: number; s?: number; v?: number; load?: number; night?: boolean; riders?: (Outfit | null)[]; cars?: boolean; wave?: boolean }> = ({ x, y = 890, s = 1, v = 6, load = 0.6, night, riders = [YOU, PAL, GRAN], cars = true, wave }) => {
  const f = useCurrentFrame();
  const jog = osc(f, 11, v ? 2 : 0);
  const glass = night ? "#FFE08A" : "#CFE9EE";
  return <g transform={at(x, y, s)}>
    <ellipse cx={cars ? -300 : 110} cy={6} rx={cars ? 760 : 230} ry={cars ? 16 : 8} fill="#1a1030" opacity={0.25} />
    {range(9).map((i) => { const a = (f * 0.9 + i * 14) % 126; return <circle key={i} cx={196 - a * (v ? 3.4 : 0.5)} cy={-335 - a * 1.5} r={14 + a * 0.42} fill={night ? "#8F86B8" : "#FFF7EA"} opacity={0.75 * (1 - a / 126)} />; })}
    <g transform={`translate(0 ${jog})`}>
      <Paper d="M-60 -46V-128H250Q286 -128 286 -92V-46Z" fill="#D9503F" lift={10} /><Paper d="M-80 -46V-268H72V-46Z" fill="#B53C3E" lift={8} /><Paper d="M-104 -262H96L82 -296H-90Z" fill="#2B2350" lift={6} />
      <rect x={-52} y={-240} width={96} height={86} rx={10} fill={glass} /><Person x={0} y={-60} s={0.52} o={{ skin: "#E8B48C", hair: "#8C8794", style: "cap", extra: "#2F2A5A", top: "#2F2A5A", wear: "coat", stache: true }} mood="happy" look={0.8} /><path d="M-52 -154H44V-120H-52Z" fill="#B53C3E" />
      <Paper d="M166 -126L158 -214H140L148 -240H230L238 -214H220L214 -126Z" fill="#2B2350" lift={6} /><path d="M96 -126V-150Q112 -172 130 -150V-126Z" fill="#F2B24E" /><path d="M120 -128V-46M200 -128V-46" stroke="#F2B24E" strokeWidth={8} /><circle cx={284} cy={-104} r={20} fill="#FFE9A8" stroke="#F2B24E" strokeWidth={6} />{night ? <path d="M296 -118L900 -230V60L296 -90Z" fill="#FFE9A8" opacity={0.18} /> : null}
      <Paper d="M280 -50L342 -8H272Z" fill="#2B2350" lift={3} /><rect x={-90} y={-54} width={380} height={18} fill="#2B2350" />
      {cars ? <>
        <path d="M-130 -56H-80" stroke="#2B2350" strokeWidth={12} /><Paper d={rr(-590, -256, 460, 210, 18)} fill="#4F7FC4" lift={10} /><Paper d="M-612 -248Q-600 -300 -560 -300H-160Q-120 -300 -108 -248Z" fill="#FFF0D6" lift={6} /><rect x={-590} y={-92} width={460} height={14} fill="#F2B24E" />
        {[0, 1, 2].map((i) => <g key={i}><rect x={-566 + i * 144} y={-226} width={122} height={114} rx={12} fill={glass} />{riders[i] ? <g><clipPath id={"tw" + i}><rect x={-566 + i * 144} y={-226} width={122} height={114} rx={12} /></clipPath><g clipPath={`url(#tw${i})`}><Person x={-505 + i * 144} y={42} s={0.7} o={riders[i]!} mood="happy" look={osc(f, 150, 0.8, i / 3)} pose={wave ? { r: [150 + osc(f, 15, 16), 10] } : {}} id={"rd" + i} /></g></g> : null}<rect x={-566 + i * 144} y={-226} width={122} height={114} rx={12} fill="none" stroke="#FFF0D6" strokeWidth={8} /></g>)}
        <path d="M-640 -56H-590" stroke="#2B2350" strokeWidth={12} />
        <clipPath id="lug"><rect x={-1040} y={-420} width={396} height={360} /></clipPath><g clipPath="url(#lug)">{range(Math.round(60 * load)).map((i) => { const row = Math.floor(i / 10); return <Coin key={i} x={-1008 + (i % 10) * 37 + (row % 2) * 12} y={-74 - row * 27} s={0.72} spin={rnd("lc" + i, -0.5, 0.5)} />; })}</g>
        <rect x={-1046} y={-60} width={408} height={16} fill="#2B2350" />{range(4).map((i) => <Paper key={i} d={rr(-1046, -88 - i * 34, 408, 20, 4)} fill={i % 2 ? "#A5653F" : "#B87848"} lift={3} />)}{[-1046, -850, -654].map((q) => <rect key={q} x={q} y={-210} width={16} height={160} fill="#7A4A36" />)}
        {[-985, -700, -530, -190].map((q) => <Wheel key={q} x={q} r={32} v={v} />)}</> : null}
      <Wheel x={-20} r={44} v={v} /><Wheel x={92} r={44} v={v} /><Wheel x={214} r={34} v={v} /><path d={`M${-20 + osc(f, v ? 46 : 1e9, 20)} -44H${92 + osc(f, v ? 46 : 1e9, 20)}`} stroke="#C9C4D2" strokeWidth={11} strokeLinecap="round" />
    </g></g>;
};
/** Inside the carriage, with the world going by the window. */
const Cabin: React.FC<{ p: number; children?: React.ReactNode; wall?: string }> = ({ p, children, wall = "#7A4A56" }) => {
  const f = useCurrentFrame(); const [a, b, c] = landAt(p); const s = skyAt(p);
  return <><L d={0.35}><rect x={-300} y={-200} width={2520} height={1500} fill={wall} />{range(26).map((i) => <rect key={i} x={-280 + i * 100} y={-200} width={46} height={1300} fill="#fff" opacity={0.035} />)}<path d="M-300 700H2220V1300H-300Z" fill={dark(wall, 0.25)} /><rect x={-300} y={690} width={2520} height={18} fill="#D9A44E" />
    <clipPath id="cab"><rect x={280} y={110} width={1360} height={500} rx={40} /></clipPath><g clipPath="url(#cab)"><rect x={280} y={110} width={1360} height={500} fill={s[1]} /><rect x={280} y={110} width={1360} height={210} fill={s[0]} opacity={0.6} />{p > 0.8 ? <g transform="translate(200 60)"><Stars n={60} h={300} /></g> : <circle cx={1330} cy={260} r={70} fill="#FFE08A" />}<Ridge y={430} amp={40} c={a} seed="q1" v={1} /><Ridge y={510} amp={26} c={b} seed="q2" v={3} trees="round" ts={0.4} n={12} /><Ridge y={580} amp={6} c={c} seed="q3" v={9} />{range(3).map((i) => <rect key={i} x={2100 - ((f * 26 + i * 900) % 2700)} y={100} width={20} height={520} fill={dark(c, 0.3)} />)}</g>
    <rect x={280} y={110} width={1360} height={500} rx={40} fill="none" stroke="#D9A44E" strokeWidth={22} /><path d="M220 80H1700" stroke="#D9A44E" strokeWidth={14} /><path d="M236 86h150q-8 300 -120 520h-30zM1684 86h-150q8 300 120 520h30z" fill="#C94A5A" /></L>{children}</>;
};
const Seat: React.FC<{ x: number; y: number; flip?: boolean }> = ({ x, y, flip }) => <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}><Paper d={rr(-190, -330, 90, 330, 30)} fill="#4F6FB0" lift={8} /><Paper d={rr(-160, -96, 300, 96, 26)} fill="#5B7FC7" lift={8} /></g>;
const Ant: React.FC<{ x: number; y: number; s?: number; sad?: boolean; walk?: boolean }> = ({ x, y, s = 1, sad, walk }) => { const f = useCurrentFrame(); const w = walk ? osc(f, 10, 12) : 0; return <g transform={at(x, y, s)}><Shadow rx={130} /><g stroke="#3A1E28" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M-30 -70L${-60 + w} -34L${-70 + w} 0M10 -66L${14 - w} -30L${10 - w} 0M44 -72L${74 + w} -36L${84 + w} 0`} /><path d="M86 -190q10 -50 44 -54M66 -194q-4 -50 20 -70" /></g><Paper d="M-150 -90a72 52 0 1 0 144 0a72 52 0 1 0 -144 0Z" fill="#8A3A40" lift={8} /><Paper d="M-22 -88a38 34 0 1 0 76 0a38 34 0 1 0 -76 0Z" fill="#A5484A" lift={5} /><Paper d="M20 -150a56 52 0 1 0 112 0a56 52 0 1 0 -112 0Z" fill="#B5525A" lift={6} /><g fill="#fff"><circle cx={64} cy={-158} r={15} /><circle cx={102} cy={-158} r={15} /></g><circle cx={68} cy={-155} r={7} fill="#2B1C28" /><circle cx={106} cy={-155} r={7} fill="#2B1C28" /><path d={sad ? "M68 -118q16 -14 32 0" : "M68 -126q16 18 32 0"} stroke="#3A1E28" strokeWidth={5} fill="none" strokeLinecap="round" /><Paper d="M14 -186Q76 -236 136 -186L148 -178H6Z" fill="#F2C14E" lift={4} /></g>; };
const Hopper: React.FC<{ x: number; y: number; s?: number; sad?: boolean; flip?: boolean; fiddle?: boolean }> = ({ x, y, s = 1, sad, flip, fiddle = true }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><Shadow rx={110} /><path d="M-60 -90L-120 -190L-96 0M-20 -90L10 0M30 -100L56 0" stroke="#3E7A3E" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /><Paper d="M-170 -76Q-60 -170 60 -130Q70 -76 0 -66Q-90 -56 -170 -76Z" fill="#6DAE52" lift={8} /><Paper d="M-150 -86Q-60 -160 30 -130Q-40 -84 -150 -86Z" fill="#8CC46A" lift={3} /><path d="M80 -220q30 -60 90 -50M64 -224q0 -60 50 -86" stroke="#3E7A3E" strokeWidth={7} fill="none" strokeLinecap="round" /><Paper d="M20 -170a54 58 0 1 0 108 0a54 58 0 1 0 -108 0Z" fill="#7DBB5E" lift={6} /><g fill="#fff"><circle cx={62} cy={-182} r={16} /><circle cx={102} cy={-182} r={16} /></g><circle cx={67} cy={-180} r={7} fill="#24382A" /><circle cx={107} cy={-180} r={7} fill="#24382A" /><path d={sad ? "M66 -136q18 -16 36 0" : "M66 -146q18 22 36 0"} stroke="#24382A" strokeWidth={5} fill="none" strokeLinecap="round" />{fiddle ? <g transform={`rotate(-20 40 -90)`}><Paper d="M20 -110q30 -20 50 0q12 10 0 22q14 14 0 26q-22 20 -50 0q-14 -14 0 -26q-12 -12 0 -22Z" fill="#B5653A" lift={4} /><rect x={66} y={-92} width={70} height={9} fill="#5A3428" /><g transform={`translate(${osc(f, 16, 22)} 0)`}><path d="M46 -150V-20" stroke="#F4E9D2" strokeWidth={6} /></g></g> : null}</g>; };
const Photo: React.FC<{ x: number; y: number; t?: number; r?: number; s?: number; children: React.ReactNode; c?: string }> = ({ x, y, t = -99, r = 0, s = 1, children, c = "#A8D4E4" }) => <Pop t={t} x={x} y={y} r={r}><g transform={`scale(${s})`}><Paper d={rr(-120, -130, 240, 270, 6)} fill="#FFFBF2" lift={9} dir={1} /><rect x={-102} y={-112} width={204} height={186} fill={c} /><clipPath id={`ph${x}${y}`}><rect x={-102} y={-112} width={204} height={186} /></clipPath><g clipPath={`url(#ph${x}${y})`}>{children}</g></g></Pop>;
const Eiffel: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#8A5A5A" }) => <g transform={at(x, y, s)}><Paper d="M-110 0Q-40 -130 -16 -420L0 -470L16 -420Q40 -130 110 0H62Q0 -110 -62 0Z" fill={c} lift={10} /><path d="M-62 -130H62M-34 -250H34" stroke={dark(c, 0.25)} strokeWidth={16} /></g>;

const film: Film = {
  hook: function HookScene({ c, dur }) {
    const f = useCurrentFrame();
    const stop = kf(f, [0, c[2] - 6, dur], [0, 0, 60]);
    return <Stage z={kf(f, [0, c[1], c[1] + 40, dur], [1.1, 1.16, 1, 1.05])} y={kf(f, [0, c[1]], [-60, 0])}>
      <Land p={kf(f, [0, dur], [0, 0.12])} />
      <L><Train x={kf(f, [c[1] - 60, c[1] + 40, dur], [-800, 1220, 1290])} load={0.25 + 0.6 * R(f, c[1] + 40, 150)} />{f < c[1] - 40 ? <g>{range(10).map((i) => <Pop key={i} t={10 + i * 7} x={430 + i * 118} y={600}><Paper d={rr(-48, -150 - (i % 3) * 22, 96, 300 + (i % 3) * 22, 8)} fill={["#1F8C8C", "#3F72C4", "#C93F74", "#C96A2E", "#5E4FA8"][i % 5]} lift={7} dir={1} /><T y={0} size={34} fill="#fff" font="head">{String(i + 1)}</T><rect x={-48} y={-90} width={96} height={8} fill="#fff" opacity={0.4} /></Pop>)}<Paper d={rr(330, 744, 1260, 30, 6)} fill="#A5653F" lift={12} dir={1} /></g> : null}
        {f > c[1] + 60 && f < dur - 100 ? <Flow t={c[1] + 60} until={dur - 100} from={[60, 300]} to={[420, 640]} arc={130} n={5} v={34} s={0.9} /> : null}
        <Big t={c[0]} size={120} out={c[1] - 44}>Save. Save. Save.</Big><Big t={c[2]} size={92} out={dur - 106}>The luggage stays on the train</Big>
        {f > dur - 100 ? <Pop t={dur - 98} x={960} y={420 + stop * 0}><Book x={0} y={0} s={1.02} r={-3} c="#5E4FA8" title="Die With Zero" by="Bill Perkins" art={<g transform="translate(-6 80) scale(.32)"><Train x={0} y={0} cars={false} /></g>} /></Pop> : null}
      </L><L d={1.5}><Drift c={["#FFE9B0"]} n={16} /></L>
    </Stage>;
  },
  waste: function WasteScene({ c, dur }) {
    const f = useCurrentFrame();
    const drain = R(f, c[2], 50);
    return <Stage z={kf(f, [0, dur], [1, 1.12])}>
      <Land p={0.14} v={0} rails={false} />
      <L><Person x={480} y={940} s={1.25} o={BOSS} mood={f > c[2] ? "worry" : "happy"} look={0.7} talk pose={{ r: [70, 40], l: [18, 20] }} />
        <g transform="translate(980 900)"><Shadow rx={190} /><Paper d="M-170 -560H170V-520H-170Z" fill="#A5653F" lift={6} /><Paper d="M-170 0H170V-40H-170Z" fill="#A5653F" lift={6} /><path d="M-140 -520V-450Q-140 -340 -20 -280Q-140 -220 -140 -110V-40H140V-110Q140 -220 20 -280Q140 -340 140 -450V-520Z" fill="#E6F4F6" opacity={0.75} /><clipPath id="hg"><path d="M-130 -520V-450Q-130 -346 -12 -280Q-130 -216 -130 -110V-40H130V-110Q130 -216 12 -280Q130 -346 130 -450V-520Z" /></clipPath><g clipPath="url(#hg)"><path d={`M-140 ${kf(f, [0, dur], [-490, -330])}H140V-280H-140Z`} fill="#F7B267" /><rect x={-5} y={-290} width={10} height={250} fill="#F7B267" />{range(40).map((i) => { const k = R(f, 10 + i * 8, 16); return k > 0 ? <Coin key={i} x={-104 + (i % 7) * 34} y={-60 - Math.floor(i / 7) * 24 - (1 - k) * 180} s={0.62} spin={rnd("w" + i, -0.4, 0.4)} /> : null; })}</g></g>
        <Tag t={c[0]} x={980} y={260} size={42} r={-2} out={c[2] - 6}>Hours in, money out</Tag>
        {f > c[1] ? <g transform={`translate(1500 0)`}><g opacity={1 - drain * 0.55}><g transform="translate(0 930)">{range(4).map((i) => <Stack key={i} x={-150 + i * 100} y={0} n={12} s={1} />)}</g></g><Tag t={c[1]} x={0} y={560} size={56} font="head" out={c[2]}>$1,000,000</Tag></g> : null}
        {f > c[2] ? [["#FFD59A", "Mornings"], ["#F2B0A0", "Dinners"], ["#A8D4E4", "Journeys"]].map(([col, n], i) => <g key={n} opacity={1 - R(f, c[2] + 90 + i * 18, 50) * 0.85} transform={`translate(0 ${-R(f, c[2] + 90 + i * 18, 60) * 90})`}><Photo x={1120 + i * 260} y={390 + (i % 2) * 40} r={-6 + i * 6} t={c[2] + 12 + i * 12} c={col} s={0.95}>{i === 0 ? <circle cy={40} r={60} fill="#FFF1B8" /> : i === 1 ? <g><path d="M-90 40H90V80H-90Z" fill="#8A5A3C" /><circle cy={20} r={34} fill="#fff" /><circle cy={20} r={20} fill="#C94A5A" /></g> : <Eiffel x={0} y={70} s={0.36} />}</Photo><T x={1120 + i * 260} y={500 + (i % 2) * 40} size={32} font="hand">{n}</T></g>) : null}
      </L>
    </Stage>;
  },
  ant: function AntScene({ c, dur }) {
    const f = useCurrentFrame();
    const w = R(f, c[2] - 10, 40) * (1 - R(f, c[3] - 40, 40));
    return <Stage z={kf(f, [0, c[2], dur], [1.05, 1, 1.12])}>
      <L d={0}><Sky c={[mix("#5BA8D8", "#6A7AA0", w), mix("#BFE4E8", "#B8C4D8", w), mix("#FFF2C8", "#E4EAF4", w)]} /></L><L d={0.08}><Sun x={960} y={220} rays={w < 0.5} c={mix("#FFE08A", "#F4F0E0", w)} /></L><L d={0.3}><Hill y={690} amp={50} c={mix("#8CC47A", "#D4DEEC", w)} seed="a1" /></L>
      <L d={0.7}>{range(15).map((i) => <path key={i} d={`M${-160 + i * 165} 1100Q${-150 + i * 165 + osc(f, 90, 26, i / 6)} 600 ${-110 + i * 165 + osc(f, 90, 44, i / 6)} ${rnd("gr" + i, 260, 460)}Q${-90 + i * 165} 650 ${-84 + i * 165} 1100Z`} fill={mix(["#5E9E4E", "#74B25C", "#4F8C48"][i % 3], "#B4C4DC", w)} />)}</L>
      <L><Hill y={880} amp={10} c={mix("#7DB55A", "#F2F6FC", w)} seed="a2" />
        <g transform="translate(330 900)"><Paper d="M-190 10Q-110 -230 0 -240Q120 -230 200 10Z" fill="#A5784A" lift={12} /><path d="M-46 10V-60Q0 -116 46 -60V10Z" fill="#4A2A28" />{range(5).map((i) => <circle key={i} cx={-90 + i * 44} cy={-120 - (i % 2) * 50} r={9} fill="#7A5434" />)}</g>
        <Pop t={c[0] - 8}><Ant x={kf(f, [c[0] - 8, dur], [640, 760])} y={950} s={1.25} walk={f < c[3]} sad={f > c[3]} /><g transform={`translate(${kf(f, [c[0] - 8, dur], [560, 680])} 800)`}><Coin s={1.7} /></g></Pop>
        <Pop t={c[1] - 6}><Hopper x={1390} y={950} s={1.35} sad={w > 0.4} fiddle={w < 0.4} flip /></Pop>
        {w < 0.4 && f > c[1] ? range(4).map((i) => { const a = (f * 2 + i * 40) % 160; return <T key={i} x={1180 - a * 0.7 + osc(f, 30, 12, i)} y={620 - a} size={70} fill="#5E4FA8" o={1 - a / 160}>{i % 2 ? "♪" : "♫"}</T>; }) : null}
        <Big t={c[3] - 4} size={92}>When does the ant get to play?</Big>
      </L>{w > 0.02 ? <L d={1.3}><g opacity={w}><Drift c={["#fff"]} n={70} /></g></L> : null}
    </Stage>;
  },
  trip: function TripScene({ c, dur }) {
    const f = useCurrentFrame();
    const go = R(f, c[4] - 4, 60);
    return <Stage z={kf(f, [0, c[1], dur], [1.12, 1, 1.05])} x={kf(f, [0, c[1], dur], [-160, 0, 50])}>
      <Land p={0.24} v={1.5} hills={false} rails={false} />
      <L d={0.35}><Mountain x={1560} y={840} w={900} h={480} c="#8FA4C4" seed="al" /><Hill y={800} amp={30} c="#86B884" seed="tr" trees="round" ts={0.4} n={16} /></L>
      <L d={0.7}><Pop t={c[1]}><Eiffel x={1230} y={850} s={1.12} /></Pop><Pop t={c[1] + 8}><g transform="translate(1610 850)"><Paper d="M-150 0V-150H150V0Z" fill="#E9D3AE" /><Paper d="M-150 -146Q-150 -290 0 -300Q150 -290 150 -146Z" fill="#C9705A" /><path d="M0 -300v-50" stroke="#D9A44E" strokeWidth={9} />{range(4).map((i) => <path key={i} d={`M${-124 + i * 70} 0V-70q18 -30 36 0V0Z`} fill="#8A5A4A" />)}</g></Pop></L>
      <L><Hill y={850} amp={8} c="#7DB55A" seed="tr2" grass /><path d="M-400 960Q700 900 2300 970V1040Q700 980 -400 1040Z" fill="#E9D3A0" />
        <Person x={620} y={965} s={1.3} o={PAL} mood={f > c[3] || f < c[2] ? "happy" : "worry"} look={0.8} pose={{ walk: 1.1, l: [20, 30], r: [36, 40] }} /><g transform={`translate(${505} ${640 + osc(f, 16, 4)})`}><Paper d={rr(-70, -60, 118, 190, 34)} fill="#C94A5A" lift={8} /><rect x={-60} y={30} width={92} height={62} rx={12} fill="#A83848" /><Paper d={rr(-76, -100, 130, 44, 20)} fill="#F2C14E" lift={4} /></g>
        <Person x={250} y={965} s={1.15} o={BOSS} mood={f > c[4] ? "sad" : "calm"} look={0.9} t={c[0] - 40} />
        <Tag t={c[0]} x={620} y={330} size={50} r={-3} out={c[2] - 6}>Jason</Tag>
        {f > c[2] - 5 && f < c[3] ? <g><Pop t={c[2]} x={960} y={600}><Paper d="M-150 20Q-120 -90 40 -90Q150 -80 190 -10Q130 70 -10 66Q-110 64 -150 20Z" fill="#6E86A8" lift={10} dir={1} /><Paper d="M0 -88L60 -160L84 -76Z" fill="#6E86A8" /><Paper d="M-146 16L-220 -60L-214 80Z" fill="#6E86A8" /><circle cx={120} cy={-34} r={10} fill="#fff" /><path d="M96 22l18 14l16 -18l16 14l14 -20" stroke="#fff" strokeWidth={9} fill="none" /><T x={0} y={4} size={46} fill="#fff" font="head">$10,000</T></Pop><Tag t={c[2] + 8} x={960} y={730} size={38} fill="#C94A5A" ink="#fff">Do not copy the loan</Tag></g> : null}
        <Big t={c[3]} size={100} out={c[4] - 8}>"A bargain"</Big><Big t={c[4]} size={88}>At thirty, the train had passed</Big>
        {go > 0 ? <Train x={kf(f, [c[4], c[4] + 130], [-300, 3400])} y={800} s={0.62} /> : null}
      </L>
    </Stage>;
  },
  dividend: function DividendScene({ c, dur }) {
    const f = useCurrentFrame();
    const Memory = () => <><path d="M-110 30Q0 -40 110 30V90H-110Z" fill="#7DB55A" /><circle cx={60} cy={-66} r={22} fill="#FFE08A" /><Person x={-30} y={76} s={0.34} o={YOU} mood="happy" pose={{ l: [140, 10], r: [140, 10] }} /><Person x={34} y={76} s={0.34} o={PAL} mood="happy" pose={{ l: [140, 10] }} /></>;
    return <Stage z={kf(f, [0, dur], [1.02, 1.1])}>
      <Cabin p={0.3} /><L><Seat x={420} y={940} /><Seat x={1500} y={940} flip /><Person x={420} y={930} s={1.25} o={f > c[2] ? { ...YOU, old: true, hair: "#EDE6F2" } : f > c[1] ? { ...YOU, hair: "#8C6A5A", glasses: true } : YOU} mood="happy" look={0.8} talk pose={{ sit: true, r: [60, 50] }} /><Person x={1500} y={930} s={1.25} o={f > c[2] ? { ...PAL, old: true, hair: "#EDE6F2" } : PAL} mood="happy" look={-0.8} pose={{ sit: true, l: [40, 60] }} />
        <Paper d={rr(700, 830, 520, 34, 10)} fill="#A5653F" lift={14} dir={1} /><rect x={940} y={860} width={40} height={180} fill="#7A4A36" />
        <Photo x={960} y={650} t={c[0]} r={-4} s={1.15}><Memory /></Photo>
        {[1, 2].map((k) => <Photo key={k} x={960 + (k === 1 ? -300 : 300)} y={560} t={c[k]} r={k === 1 ? -10 : 9} s={0.85} c={k === 1 ? "#F4CFA8" : "#E8B0C0"}><Memory /></Photo>)}
        {f > c[3] ? <><Flow t={c[3]} from={[960, 520]} to={[480, 740]} arc={200} n={6} v={44} /><Flow t={c[3] + 8} from={[960, 520]} to={[1440, 740]} arc={200} n={6} v={44} /></> : null}
        <Tag t={c[1]} x={660} y={390} size={38} out={c[3] - 5}>Told at dinner</Tag><Tag t={c[2]} x={1260} y={390} size={38} out={c[3] - 5}>Twenty years later</Tag><Big t={c[3]} size={104}>The memory dividend</Big>
      </L>
    </Stage>;
  },
  three: function ThreeScene({ c, dur }) {
    const f = useCurrentFrame();
    const age = f > c[4] - 6 ? 2 : f > c[3] - 6 ? (f > (c[3] + c[4]) / 2 ? 1 : 0) : -1;
    const on = age < 0 ? [f > c[0], f > c[1], f > c[2]] : [[true, true, false], [true, false, true], [false, true, true]][age];
    const who: Outfit = age === 2 ? { ...YOU, old: true, hair: "#EDE6F2" } : age === 1 ? BOSS : YOU;
    return <Stage z={kf(f, [0, dur], [1, 1.06])}>
      <Land p={0.36} v={0} />
      <L>{[["Health", "#C94A5A"], ["Time", "#4F7FC4"], ["Money", "#D9A02E"]].map(([n, col], i) => { const a = R(f, c[i] - 10, 26); const x = 480 + i * 480 + (1 - a) * 1700; return <g key={n} transform={`translate(${x} 890)`} opacity={on[i] || age < 0 ? 1 : 0.32}><ellipse cy={6} rx={200} ry={14} fill="#1a1030" opacity={0.25} /><Paper d={rr(-190, -250, 380, 206, 24)} fill={col} lift={12} /><Paper d="M-206 -240Q-190 -292 -150 -292H150Q190 -292 206 -240Z" fill="#FFF0D6" lift={5} /><circle cy={-160} r={62} fill="#FFF7EA" /><g transform="translate(0 -160)">{i === 0 ? <Heart s={0.95 + osc(f, 22, 0.08)} c="#C94A5A" /> : i === 1 ? <g><path d="M0 0V-38M0 0L24 16" stroke="#2B2350" strokeWidth={9} strokeLinecap="round" /><circle r={48} fill="none" stroke="#4F7FC4" strokeWidth={7} /></g> : <Coin s={1.5} />}</g><T y={-66} size={40} fill="#fff" font="head">{n}</T><Wheel x={-110} r={30} v={0} /><Wheel x={110} r={30} v={0} />{!on[i] && age >= 0 ? <g transform="translate(130 -270)"><Pop t={0}><Paper d={rr(-80, -28, 170, 58, 10)} fill="#2B2350" /><T x={5} size={32} fill="#fff">delayed</T></Pop></g> : null}</g>; })}
        {age >= 0 ? <Person x={960} y={590} s={0.86} o={who} mood={age === 0 ? "happy" : age === 1 ? "worry" : "calm"} look={0} pose={{ l: [30, 100], r: [30, 100] }} /> : null}
        <Big t={6} size={92} out={c[3] - 8}>You need all three at once</Big>{f > c[3] ? <Tag t={c[3]} x={620} y={330} size={48} r={-3}>{["Young", "In the middle", "Older"][Math.max(0, age)]}</Tag> : null}{age === 2 ? <Tag t={c[4] + 60} x={1380} y={330} size={40} r={3} sub="buys less adventure at eighty">The same dollar</Tag> : null}
      </L>
    </Stage>;
  },
  buckets: function BucketsScene({ c, dur }) {
    const f = useCurrentFrame();
    const names = ["20s", "30s", "40s-50s", "60s+"];
    const items: [number, React.ReactNode, string][] = [[0, <g key="h"><Paper d="M-50 26L-10 -46L14 -12L32 -40L62 26Z" fill="#6E86A8" lift={4} /><path d="M-22 -24L-10 -46L2 -28Z" fill="#fff" /></g>, "Hiking"], [0, <g key="d"><circle r={36} fill="#C9C4E8" /><path d="M-36 0H36M0 -36V36M-26 -24Q0 -6 26 -24M-26 24Q0 6 26 24" stroke="#7A6FB0" strokeWidth={4} fill="none" /></g>, "Dancing"], [1, <g key="k" transform="translate(0 44) scale(.4)"><Person x={0} y={0} o={KID} mood="happy" pose={{ l: [150, 10], r: [150, 10] }} /></g>, "Children"], [2, <g key="p" transform="scale(.17) translate(0 210)"><Eiffel x={0} y={0} /></g>, "That trip"], [3, <Bush key="b" x={0} y={30} s={0.4} fl="#F2B0A0" />, "Garden"]];
    return <Stage z={kf(f, [0, dur], [1, 1.07])}>
      <Land p={0.44} v={0} rails={false} />
      <L><Paper d={rr(160, 880, 1600, 40, 10)} fill="#A5653F" lift={14} dir={1} />
        {names.map((n, i) => <Pop key={n} t={c[i]} x={360 + i * 400} y={885}><Bucket x={0} y={0} s={1.65} c={["#F28C5B", "#D9A02E", "#5B9F86", "#5E4FA8"][i]} label={n} fill={0.2 + R(f, c[3] + 40, 60) * (i === 3 ? 0.2 : 0.7)} water="#FFE9A8" /></Pop>)}
        {items.map(([b, art, n], i) => { const t0 = c[3] + 50 + i * 16; const k = S(f, t0); const x = 360 + b * 400 + (i === 1 ? 74 : i === 0 ? -74 : 0); const wrong = i < 3 && f > c[4] ? Math.sin(Math.min(1, Math.max(0, f - c[4] - i * 22) / 60) * Math.PI) : 0; return f > t0 ? <g key={n} transform={`translate(${x + (1560 - x) * wrong} ${kf(f, [t0, t0 + 24], [150, 520]) - wrong * 170}) rotate(${wrong * 24}) scale(${Math.min(1, k)})`}><Paper d={rr(-70, -66, 140, 156, 18)} fill="#FFFBF2" lift={8} dir={1} />{art}<T y={68} size={24} max={16}>{n}</T></g> : null; })}
        <Big t={6} size={96} out={c[4] - 6}>Time buckets</Big><Big t={c[4]} size={96}>They have a date on them</Big>
      </L>
    </Stage>;
  },
  deaths: function DeathsScene({ c, dur }) {
    const f = useCurrentFrame();
    const shut = R(f, c[2], 60);
    const hall = c[1] + (c[2] - c[1]) * 0.42;
    return <Stage z={kf(f, [0, hall - 20, hall + 20, dur], [1.06, 1.12, 1, 1.06])}>
      {f < hall ? <><Room wall="#4A4478" floor="#5A3E56" y={860} /><L><Paper d={rr(1010, 250, 700, 420, 18)} fill="#2B2350" lift={16} dir={1} /><rect x={1036} y={276} width={648} height={368} rx={6} fill={f > c[1] ? "#6A6A80" : "#8FD0E0"} /><g opacity={f > c[1] ? 0.35 : 1}><path d="M1036 560Q1240 470 1684 570V644H1036Z" fill="#7DB55A" /><circle cx={1560} cy={350} r={40} fill="#FFE08A" /><g transform={`translate(${1290 + osc(f, 70, 70)} ${560 - Math.abs(osc(f, 24, 50))})`}><path d="M-46 0a46 46 0 1 1 92 0z" fill="#F28C5B" /><circle cx={-14} cy={-20} r={7} fill="#2B2350" /><circle cx={16} cy={-20} r={7} fill="#2B2350" /></g></g><path d="M980 200L1360 200" opacity={0} /><path d="M1040 690L560 1000H1700Z" fill="#8FD0E0" opacity={0.08} />
        <Paper d={rr(230, 690, 620, 240, 40)} fill="#C96A5A" lift={12} /><Paper d={rr(190, 750, 90, 190, 30)} fill="#B55A50" /><Paper d={rr(800, 750, 90, 190, 30)} fill="#B55A50" /><Person x={420} y={940} s={1.25} o={BOSS} mood={f > c[1] ? "sad" : "happy"} look={0.9} pose={{ sit: true, r: [30, 40] }} />{f < c[1] ? <Person x={660} y={940} s={1.35} o={KID} mood="happy" look={0.9} pose={{ sit: true, l: [50, 80], r: [50, 80] }} /> : <Person x={kf(f, [c[1], c[1] + 80], [900, 2100])} y={960} s={1.2} o={{ ...KID, kid: false, top: "#5B9F86" }} mood="calm" look={0.9} pose={{ walk: 1.2 }} />}
        <Big t={c[1]} size={88} out={hall - 8}>Nobody announced the last time</Big></L></>
        : <><Room wall="#4A4478" floor="#5A3E56" y={880} /><L>{[["Toddler", "#F2B0A0"], ["Football", "#8CC46A"], ["Best friends", "#8FD0E0"]].map(([n, col], i) => { const k = R(f, c[2] - 6 + i * 9, 24); return <g key={n} transform={`translate(${440 + i * 520} 880)`}><Paper d={rr(-170, -600, 340, 600, 8)} fill="#D9B98A" lift={10} /><rect x={-140} y={-570} width={280} height={570} fill={col} /><circle cy={-430} r={70} fill="#FFF6D8" opacity={0.7} /><g transform="translate(0 -20)">{i === 0 ? <><Person x={-10} y={-300} s={0.75} o={KID} mood="happy" pose={{ sit: true, l: [110, 20], r: [110, 20] }} /><Person x={-10} y={0} s={0.95} o={YOU} mood="happy" pose={{ r: [150, 10], l: [150, 10] }} /></> : i === 1 ? <><Person x={-20} y={0} s={1} o={{ ...PAL, wear: "tee", top: "#C94A5A" }} mood="happy" pose={{ walk: 1.4 }} /><circle cx={84} cy={-26 - Math.abs(osc(f, 30, 60))} r={28} fill="#fff" stroke="#2B2350" strokeWidth={5} /></> : <><Person x={-60} y={0} s={0.9} o={PAL} mood="happy" look={0.8} pose={{ r: [140, 10] }} /><Person x={64} y={0} s={0.9} o={{ ...YOU, style: "bob", top: "#D9A02E" }} mood="happy" look={-0.8} pose={{ l: [140, 10] }} /></>}</g><g transform={`translate(-140 0) scale(${0.05 + k * 0.95} 1)`}><rect x={0} y={-570} width={280} height={570} fill="#8A5A3C" /><rect x={34} y={-530} width={212} height={210} rx={8} fill="#7A4A30" /><rect x={34} y={-280} width={212} height={230} rx={8} fill="#7A4A30" /><circle cx={248} cy={-290} r={13} fill="#F2B24E" /></g><Tag t={hall + 12 + i * 24} x={0} y={-640} size={38}>{n}</Tag></g>; })}<rect x={-300} y={-200} width={2520} height={1500} fill="#14163A" opacity={shut * 0.18} /><Big t={c[2]} size={88}>The doors close quietly</Big></L></>}
    </Stage>;
  },
  cta: function CtaScene({ c, dur }) {
    const f = useCurrentFrame();
    const stamp = R(f, c[1] - 5, 8);
    return <Stage z={kf(f, [0, dur], [1.03, 1.08])}>
      <Land p={0.56} v={0} /><L><g transform="translate(330 890)"><Paper d="M-260 0V-420H260V0Z" fill="#F4DDB0" lift={16} /><Paper d="M-310 -410L0 -560L310 -410Z" fill="#C9584A" lift={8} /><rect x={-210} y={-330} width={420} height={190} fill="#5A3E56" /><Person x={0} y={-6} s={0.74} o={{ ...GRAN, top: "#4F7FC4" }} mood="happy" look={0.8} talk pose={{ r: [50, 40], l: [20, 20] }} /><Paper d={rr(-230, -150, 460, 34, 8)} fill="#A5653F" lift={8} dir={1} /><path d="M-230 -116H230V0H-230Z" fill="#D9B07A" /><Paper d={rr(-190, -404, 380, 60, 8)} fill="#2B2350" lift={3} /><T y={-372} size={36} fill="#FFF0D6" font="head">POSTCARDS</T></g><Train x={1720} s={0.9} v={0} load={0.8} cars={false} />
        <Pop t={c[0]} x={1080} y={500} r={-2}><Paper d={rr(-380, -230, 760, 460, 14)} fill="#FFFBF2" lift={16} dir={1} /><path d="M20 -190V190" stroke="#D8CBB0" strokeWidth={4} /><g><rect x={210} y={-196} width={134} height={154} fill="none" stroke="#C9BCA0" strokeWidth={4} strokeDasharray="10 8" /></g>
          {f > c[1] - 5 ? <g transform={`translate(277 -119) scale(${2.4 - stamp * 1.4}) rotate(${6 * stamp})`} opacity={stamp}><Paper d={rr(-60, -70, 120, 140, 3)} fill="#C94A5A" lift={5} /><rect x={-50} y={-60} width={100} height={120} fill="#FFF0D6" /><Heart s={0.8} y={-8} c="#C94A5A" /><T y={46} size={20}>LIKE</T></g> : null}
          {f > c[2] ? <g><T x={-180} y={-150} size={40} font="hand">Dear train,</T><T x={-180} y={-84} size={40} font="hand">while I still can,</T><T x={-180} y={-24} size={40} font="hand">I want to...</T><Draw d="M-330 50q30 -24 60 0t60 0t60 0t60 0M-330 110q30 -24 60 0t60 0t60 0" t={c[2] + 30} len={60} stroke="#4F7FC4" w={6} /></g> : null}
          {f > c[3] ? <g><T x={190} y={40} size={34} font="hand">To: someone you</T><T x={190} y={84} size={34} font="hand">would take along</T><path d="M60 122H330M60 166H270" stroke="#C9BCA0" strokeWidth={4} /></g> : null}</Pop>
        <Tag t={c[2]} x={820} y={780} size={44} fill="#F2C14E">Comment</Tag><Tag t={c[3]} x={1290} y={780} size={44} fill="#A8D4E4">Share</Tag>
        {f > c[4] ? <Pop t={c[4]} x={1060} y={160}><path d="M-200 -190V-60M200 -190V-60" stroke="#2B2350" strokeWidth={8} /><Paper d={rr(-330, -62, 660, 124, 20)} fill="#C94A5A" lift={14} dir={1} /><T size={64} font="head" fill="#fff">Subscribe</T></Pop> : null}
      </L><L d={1.5}><Drift kind="petal" c={["#FFF0D6", "#F2B0A0"]} n={14} /></L>
    </Stage>;
  },
  peak: function PeakScene({ c, dur }) {
    const f = useCurrentFrame();
    const u = kf(f, [0, c[0], c[2], dur], [0.05, 0.42, 0.56, 0.95]);
    const Y = (q: number) => 850 - Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, q))), 1.5) * 520;
    const X = (q: number) => 180 + q * 1560;
    const path = "M" + range(61).map((i) => `${X(i / 60)} ${Y(i / 60)}`).join("L");
    const sl = (Math.atan2(Y(u + 0.02) - Y(u - 0.02), X(u + 0.02) - X(u - 0.02)) * 180) / Math.PI;
    return <Stage z={kf(f, [0, c[0], dur], [1.08, 1, 1.04])}>
      <Land p={0.64} v={0} rails={false} /><L><Paper d={path + "L1740 1300L180 1300Z"} fill="#5B9F86" lift={20} /><Paper d={"M" + range(61).filter((i) => Y(i / 60) < 520).map((i) => `${X(i / 60)} ${Y(i / 60)}`).join("L") + "L1090 560L1020 520L950 570L880 520L800 555Z"} fill="#F2C14E" lift={3} /><path d={path} stroke="#5A3E38" strokeWidth={14} fill="none" /><path d={path} stroke="#E9E4F0" strokeWidth={5} fill="none" />
        <g transform={`translate(${X(u)} ${Y(u)}) rotate(${sl})`}><g transform="translate(0 0) scale(.55)"><Train x={0} y={-4} v={5} cars={false} /></g></g><g transform={`translate(${X(u - 0.085)} ${Y(u - 0.085)}) rotate(${sl})`}><g transform="scale(.6)"><Paper d={rr(-90, -90, 180, 66, 8)} fill="#A5653F" lift={5} />{range(Math.round(kf(f, [0, c[2], dur], [2, 12, 3]))).map((i) => <Coin key={i} x={-64 + (i % 5) * 32} y={-100 - Math.floor(i / 5) * 28} s={0.7} />)}<Wheel x={-50} r={22} v={5} /><Wheel x={50} r={22} v={5} /></g></g>
        <Tag t={c[1]} x={650} y={560} size={56} font="head" r={-3} string={0}>45</Tag><Tag t={c[2]} x={1270} y={560} size={56} font="head" r={3}>60</Tag>
        {f > c[3] ? range(4).map((i) => <Pop key={i} t={c[3] + i * 14} x={1330 + i * 130} y={400 + i * 90}><g transform={`translate(0 ${osc(f, 36, 10, i / 4)})`}>{[<Eiffel key="e" x={0} y={50} s={0.2} />, <Heart key="h" s={0.9} />, <Note key="n" s={0.7} />, <Bush key="b" x={0} y={30} s={0.4} fl="#fff" />][i]}</g></Pop>) : null}
        <Big t={c[0]} size={92} out={c[3] - 6}>The peak is a date</Big><Big t={c[3]} size={92}>Then spend it down, on purpose</Big>
      </L>
    </Stage>;
  },
  enough: function EnoughScene({ c, dur }) {
    const f = useCurrentFrame();
    return <Stage z={kf(f, [0, dur], [1, 1.07])}>
      <Land p={0.68} v={0} rails={false} />
      <L><Paper d={rr(250, 830, 1420, 110, 8)} fill="#8A8098" lift={18} />{range(12).map((i) => <path key={i} d={`M${250 + i * 119} 830v110`} stroke="#6E6480" strokeWidth={4} />)}
        <Pop t={c[0]} x={960} y={884}><T size={52} fill="#fff" font="head">THE FLOOR</T></Pop>
        <Person x={400} y={830} s={1.2} o={{ ...YOU, extra: "#F2C14E", style: "cap" }} mood={f > c[2] ? "worry" : "happy"} look={0.8} pose={{ r: [70, 30], l: [18, 18] }} />
        {f < c[3] - 44 ? [["70%", "of a year's spending"], ["× years", "you expect to have left"]].map(([a, b], i) => <Pop key={a} t={c[1] + i * 24} x={860 + i * 480} y={560}><Paper d={rr(-215, -130, 430, 260, 22)} fill={i ? "#FFFBF2" : "#F2C14E"} lift={14} dir={1} /><T y={-28} size={86} font="head">{a}</T><T y={66} size={34}>{b}</T></Pop>) : range(3).map((r) => range(6 - r).map((i) => <Pop key={`${r}${i}`} t={c[3] - 44 + (r * 6 + i) * 3} x={760 + i * 150 + r * 75} y={790 - r * 86}><Paper d={rr(-70, -40, 140, 78, 6)} fill={["#C9705A", "#D98A5A", "#F2C14E"][r]} lift={5} /></Pop>))}
        {f > c[2] - 40 && f < c[3] - 44 ? <g><Tag t={c[2] - 40} x={840} y={330} size={40} fill="#E8A0A0">A crash in the wrong year</Tag><Tag t={c[2]} x={1420} y={330} size={40} fill="#E8A0A0" r={3}>Care homes</Tag></g> : null}
        <Big t={c[0]} size={92} out={c[3] - 6}>First, survive</Big><Big t={c[3]} size={92}>A floor, so build above it</Big>
      </L>
    </Stage>;
  },
  gifts: function GiftsScene({ c, dur }) {
    const f = useCurrentFrame();
    const early = f > c[1] - 16;
    return <Stage z={kf(f, [0, c[1] - 16, c[1], dur], [1, 1.08, 1, 1.08])}>
      <Land p={0.72} v={0} rails={false} />
      <L>{!early ? <><House x={1450} y={900} s={1.1} wall="#D9B8A0" roof="#6A5A8A" lit={0.6} /><Person x={760} y={950} s={1.25} o={{ ...YOU, old: true, hair: "#D8D0E0", wear: "sweater" }} mood="worry" look={0.7} pose={{ r: [70, 20], l: [16, 18] }} /><Pop t={c[0] - 20} x={1010} y={730}><Paper d={rr(-90, -70, 180, 130, 8)} fill="#C94A5A" lift={8} dir={1} /><rect x={-14} y={-70} width={28} height={130} fill="#F2C14E" /><path d="M0 -70Q-60 -130 -64 -80Q-40 -60 0 -70Q60 -130 64 -80Q40 -60 0 -70Z" fill="#F2C14E" /></Pop><Tag t={c[0]} x={760} y={290} size={52} r={-3} sub="long after it mattered most">Around 60</Tag></>
        : <><Person x={330} y={950} s={1.2} o={GRAN} mood="happy" look={0.9} pose={{ r: [60, 40], l: [18, 18] }} t={c[1] - 16} /><Person x={560} y={950} s={1.2} o={{ ...BOSS, old: true, hair: "#EDE6F2", wear: "sweater", top: "#5B9F86" }} mood="happy" look={0.9} pose={{ r: [75, 10] }} t={c[1] - 12} />
          <Pop t={c[1]} x={1050} y={905}><House x={0} y={0} s={0.72} wall="#F4DDB0" roof="#C9584A" lit={0.8} smoke /></Pop><Pop t={c[1] + 22} x={1390} y={940}><Person x={0} y={0} s={1.05} o={{ ...PAL, wear: "sweater", top: "#D9A02E" }} mood="happy" look={-0.6} pose={{ l: [60, 80], r: [60, 80] }} /><g transform="translate(-6 -205)"><Paper d="M-50 0Q-46 -40 0 -40Q52 -40 52 0Q40 36 0 36Q-42 36 -50 0Z" fill="#FFF0F4" lift={4} dir={1} /><circle cx={30} cy={-10} r={22} fill="#D9A27A" /><path d="M22 -10h5M34 -10h5" stroke="#2B2350" strokeWidth={3} /></g></Pop><Pop t={c[2]} x={1690} y={905}><g transform="scale(.62)"><Paper d="M-190 0V-300H190V0Z" fill="#8FBAC4" lift={10} /><path d="M-210 -230H210L190 -300H-190Z" fill="#C94A5A" /><rect x={-150} y={-190} width={180} height={150} fill="#FFE9A8" /><rect x={60} y={-190} width={90} height={190} fill="#5A3E56" /><T y={-264} size={44} fill="#fff" font="head">OPEN</T></g></Pop>
          <Flow t={c[1]} from={[660, 700]} to={[980, 720]} arc={150} n={5} v={40} />
          <Tag t={c[1]} x={1120} y={300} size={64} font="head" r={-2} sub="the best years to receive it">26 to 35</Tag><Tag t={c[3]} x={420} y={400} size={44} font="hand" r={-4}>You get to see it</Tag></>}
      </L><L d={1.4}><Drift kind="fly" c={["#FFE9A8"]} n={16} /></L>
    </Stage>;
  },
  sweater: function SweaterScene({ c, dur }) {
    const f = useCurrentFrame();
    return <Stage z={kf(f, [0, c[3], dur], [1, 1.04, 1.1])}>
      <Room wall="#8A6A8E" floor="#7A4A42" y={860}><Window x={1500} y={320} w={340} h={330} sky="#F0A07A" /><Photo x={360} y={300} s={0.8} c="#F4CFA8"><Person x={0} y={86} s={0.5} o={BOSS} mood="happy" /></Photo></Room>
      <L><Paper d={rr(540, 600, 700, 220, 40)} fill="#C9705A" lift={12} /><Paper d={rr(500, 700, 120, 210, 34)} fill="#B55A50" /><Paper d={rr(1160, 700, 120, 210, 34)} fill="#B55A50" /><Paper d={rr(590, 780, 600, 110, 24)} fill="#D98A6A" lift={6} />
        <Pop t={c[0] - 10}><Person x={880} y={920} s={1.35} o={f > c[2] ? { ...GRAN, top: "#F2C14E" } : { ...GRAN, wear: "shirt" }} mood="happy" look={-0.3} pose={{ sit: true, l: [36, 60], r: [36, 60] }} /></Pop>
        <g opacity={R(f, c[3] - 6, 20)}><path d="M480 920V700Q490 580 600 575H1190Q1290 580 1300 700V920Z" fill="#E4F2F8" opacity={0.38} stroke="#fff" strokeWidth={6} /><path d="M540 640L620 900M700 600L740 760M1130 610L1210 880M1010 600L1040 700" stroke="#fff" strokeWidth={9} opacity={0.7} strokeLinecap="round" /></g>
        <Person x={330} y={950} s={1.25} o={BOSS} mood={f > c[2] ? "wow" : "happy"} look={0.8} pose={{ r: [70, 20], l: [16, 16] }} />
        {f > c[1] ? <><g transform="translate(1560 930)">{range(4).map((i) => <Stack key={i} x={-130 + i * 86} y={0} n={10 - (f > c[2] && i === 3 ? 1 : 0)} s={0.9} />)}</g><Tag t={c[1]} x={1560} y={600} size={50} font="head" sub="given">$10,000</Tag></> : null}
        <Pop t={c[2]} x={880} y={360}><Paper d={rr(-150, -52, 300, 104, 14)} fill="#FFFBF2" lift={8} dir={1} /><T size={48} font="head">$50 spent</T></Pop>
        <Big t={c[3]} size={88}>Saved for a special day</Big>
      </L>
    </Stage>;
  },
  trial: function TrialScene({ c, dur }) {
    const f = useCurrentFrame();
    const fall = R(f, c[2] - 4, 40);
    return <Stage z={kf(f, [0, dur], [1, 1.07])}>
      <Land p={0.84} v={0} hills={false} rails={false} /><L d={0.4}><Hill y={760} amp={60} c="#5E4A78" seed="tt" trees="pine" ts={0.5} /></L>
      <L><path d="M-400 790H900L860 900L910 1000L850 1100V1500H-400Z" fill="#3E3260" /><path d="M-400 792H900" stroke="#C9C4D2" strokeWidth={10} />{range(16).map((i) => <rect key={i} x={-380 + i * 82} y={800} width={44} height={18} fill="#5A3E38" />)}
        <g transform={`translate(${kf(f, [0, c[0], dur], [420, 640, 660])} 0)`}><Train x={0} y={788} s={0.82} v={f < c[0] ? 5 : 0} load={kf(f, [0, c[1], c[3], dur], [0.4, 0.3, 0.1, 0.02])} /></g>
        <g opacity={R(f, c[1] - 4, 20)}><path d="M960 792H1900" stroke="#C9C4D2" strokeWidth={8} strokeDasharray="34 24" /></g>
        <Pop t={c[0]} x={880} y={470}><path d="M0 0V322" stroke="#5A3E38" strokeWidth={16} /><Paper d={rr(-150, -76, 300, 152, 16)} fill="#FFF0D6" lift={10} dir={1} /><T y={-26} size={34}>Last stop</T><T y={30} size={58} font="head">{f > c[1] ? "97?" : "85?"}</T></Pop>
        <Pop t={c[2]} x={1430} y={400}><Paper d={rr(-240, -150, 480, 290, 16)} fill="#FFFBF2" lift={12} dir={1} /><path d="M-200 100H200" stroke="#C9BCA0" strokeWidth={5} /><Draw d="M-190 -20L-120 -60L-50 -40L10 -100L60 20L110 10L180 84" t={c[2]} len={40} stroke="#C94A5A" w={12} /><T y={122} size={32}>Bad market</T></Pop>
        <g opacity={fall}><Tag t={c[3]} x={1440} y={640} size={42} fill="#E8A0A0" r={-3}>Care is expensive</Tag></g>
        <Big t={c[0]} size={96}>Nobody knows the date</Big>
      </L>
    </Stage>;
  },
  privilege: function PrivilegeScene({ c, dur }) {
    const f = useCurrentFrame();
    return <Stage z={kf(f, [0, dur], [1.02, 1.08])}>
      <Land p={0.88} v={0} /><L d={0.4}><City y={820} c="#2C2A58" seed="pv" h={260} lit={0.5} /></L>
      <L><Paper d="M-400 880H2320V1500H-400Z" fill="#3A3364" lift={14} /><path d="M-400 892H2320" stroke="#C9C4D2" strokeWidth={9} />{[0, 1].map((k) => { const x = k ? 1420 : 520; return <g key={k} transform={`translate(${x} 890)`}><ellipse cy={6} rx={270} ry={16} fill="#1a1030" opacity={0.3} />{k === 0 ? range(44).map((i) => <Coin key={i} x={-204 + (i % 11) * 41} y={-90 - Math.floor(i / 11) * 28} s={0.78} />) : f > c[3] ? range(5).map((i) => <Pop key={i} t={c[3] + i * 6} x={-160 + i * 80} y={-140 - (i % 2) * 40}><Heart s={0.9} c={["#C94A5A", "#F28C5B", "#F2C14E", "#8FD0E0", "#A06AA8"][i]} /></Pop>) : null}{range(4).map((i) => <Paper key={i} d={rr(-240, -88 - i * 30, 480, 18, 4)} fill={k ? "#8A6A5A" : "#B87848"} lift={3} />)}<rect x={-250} y={-60} width={500} height={18} fill="#2B2350" /><Wheel x={-160} r={34} v={0} /><Wheel x={160} r={34} v={0} /></g>; })}
        <Pop t={c[0] - 10}><Person x={870} y={950} s={1.2} o={BOSS} mood="smug" look={-0.8} pose={{ l: [30, 110], r: [16, 16] }} /></Pop><Pop t={c[0] + 20}><Person x={1080} y={950} s={1.2} o={{ ...PAL, style: "bun", wear: "shirt", top: "#5B9F86" }} mood={f > c[3] ? "happy" : "calm"} look={0.8} pose={{ r: [50, 20], l: [16, 16] }} holdR={<path d="M0 -60V170M-26 170H26L34 210H-34Z" stroke="#C98F4E" strokeWidth={10} fill="#F2C14E" />} /></Pop>
        <Tag t={c[1]} x={520} y={480} size={46} r={-3}>Already filling up</Tag><Tag t={c[2]} x={1530} y={480} size={40} r={3} out={c[3] - 5}>Empty? Books 1 to 10 first</Tag><Tag t={c[3]} x={1530} y={480} size={40} fill="#F2C14E">People who need you</Tag>
        <Big t={c[0]} size={88} out={c[3] - 5}>Remember who is talking</Big><Big t={c[3]} size={88}>Purpose pays a dividend too</Big>
      </L>
    </Stage>;
  },
  balance: function BalanceScene({ c, dur }) {
    const f = useCurrentFrame();
    const bulb = (i: number) => { const t = (i % 4) / 4; return 244 + 260 * t * (1 - t); };
    return <Stage z={kf(f, [0, c[2], dur], [1.08, 1, 1.08])}>
      <Land p={0.93} v={0} rails={false} /><L>{range(16).map((i) => <g key={i}><circle cx={i * 135 - 20} cy={bulb(i)} r={34} fill="#FFE08A" opacity={0.2} /><circle cx={i * 135 - 20} cy={bulb(i)} r={13} fill="#FFE9A8" /></g>)}<path d={`M-20 236${range(4).map(() => "q270 130 540 0").join("")}`} stroke="#2B2350" strokeWidth={5} fill="none" />
        <Table x={960} y={940} w={860} /><Paper d={rr(500, 800, 920, 34, 8)} fill="#A5653F" lift={12} dir={1} /><rect x={500} y={826} width={920} height={40} fill="#C94A5A" opacity={0.85} />
        <Ant x={kf(f, [c[2] - 40, c[2] + 10], [-300, 400])} y={960} s={1.35} walk={f < c[2] + 10} /><Hopper x={kf(f, [c[2] - 40, c[2] + 10], [2300, 1520])} y={960} s={1.35} flip fiddle={false} />
        <Pop t={c[0]} x={720} y={795}><Paper d="M-90 0Q-90 -40 0 -44Q90 -40 90 0Z" fill="#5B9F86" lift={5} /><path d="M-80 -8L80 -30M-60 -30L70 -2M-30 -40L40 0" stroke="#FFF0D6" strokeWidth={4} /><T y={-76} size={34} fill="#fff">Safety net</T></Pop><Pop t={c[0] + 26} x={960} y={795}><Stack x={0} y={0} n={6} s={0.8} /><T y={-126} size={34} fill="#fff">Index fund</T></Pop><Pop t={c[0] + 52} x={1200} y={795}><Bag s={0.7} /><T y={-126} size={34} fill="#fff">Emergency fund</T></Pop>
        {f > c[1] ? <Pop t={c[1]} x={960} y={420}><Paper d={rr(-430, -64, 860, 128, 24)} fill="#FFFBF2" lift={12} dir={1} /><T size={46}>What can't I do later?</T></Pop> : null}
        <Big t={6} size={92} out={c[2] - 6}>Zero is a direction</Big><Big t={c[2]} size={92}>They can share a table</Big>
      </L><L d={1.4}><Drift kind="fly" c={["#FFE9A8"]} n={26} /></L>
    </Stage>;
  },
  plan: function PlanScene({ c, dur }) {
    const f = useCurrentFrame();
    const items: [string, React.ReactNode][] = [["Ten experiences in their buckets", <g key="a" transform="translate(0 66)"><Bucket x={-52} y={0} s={0.5} c="#F28C5B" fill={0.8} water="#FFE9A8" /><Bucket x={52} y={0} s={0.5} c="#5E4FA8" fill={0.4} water="#FFE9A8" /></g>], ["Pick one and set a date", <g key="b"><Paper d={rr(-60, -56, 120, 116, 10)} fill="#fff" lift={4} dir={1} /><path d="M-60 -56H60V-24H-60Z" fill="#C94A5A" /><Heart s={0.7} y={20} /></g>], ["Know your floor", <g key="c">{range(3).map((r) => range(3).map((i) => <rect key={`${r}${i}`} x={-78 + i * 54 - (r % 2) * 14} y={20 - r * 32} width={50} height={28} rx={3} fill={r ? "#D98A5A" : "#8A8098"} />))}</g>], ["Give a little this year", <g key="d"><Paper d={rr(-56, -30, 112, 86, 6)} fill="#5B9F86" lift={4} dir={1} /><rect x={-10} y={-30} width={20} height={86} fill="#F2C14E" /><path d="M0 -30Q-44 -72 -46 -38Q-26 -22 0 -30Q44 -72 46 -38Q26 -22 0 -30Z" fill="#F2C14E" /></g>]];
    return <Stage z={kf(f, [0, dur], [1, 1.04])}>
      <Land p={0.96} v={4} /><L><g transform="translate(0 0)"><Train x={1560} s={0.62} v={4} night load={0.5} /></g>
        {items.map(([n, art], i) => <Pop key={n} t={c[i]} x={300 + i * 440} y={430} r={i % 2 ? 1.5 : -1.5}><Paper d="M-195 -190H195V-20A22 22 0 0 0 195 24V200H-195V24A22 22 0 0 0 -195 -20Z" fill={["#F28C5B", "#F2C14E", "#A8D4E4", "#E8B0C0"][i]} lift={14} dir={1} /><path d="M-170 2H170" stroke="#2B2350" strokeWidth={4} strokeDasharray="10 10" opacity={0.4} /><g transform="translate(20 -92)">{art}</g><T x={-152} y={-148} size={52} font="head">{String(i + 1)}</T><T y={100} size={40} max={16}>{n}</T></Pop>)}
        <Big t={4} size={84} y={112}>Your ticket for this year</Big>
      </L>
    </Stage>;
  },
  close: function CloseScene({ c, dur }) {
    const f = useCurrentFrame();
    return <Stage z={kf(f, [0, dur], [1.16, 0.98])} y={kf(f, [0, dur], [40, -10])}>
      <Land p={1} v={kf(f, [0, c[2], dur], [5, 5, 5])} /><L d={0.1}>{range(3).map((i) => { const k = (f - c[0] - i * 70) / 26; return k > 0 && k < 1 ? <path key={i} d={`M${500 + i * 420 + k * 260} ${90 + i * 40 + k * 120}l-110 -50`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={1 - k} /> : null; })}</L>
      <L><Train x={kf(f, [0, dur], [1180, 1330])} night load={0.45} wave={f > c[1]} riders={[{ ...YOU, old: true, hair: "#EDE6F2" }, { ...PAL, old: true, hair: "#EDE6F2" }, GRAN]} />
        <Big t={c[0]} size={92} out={c[1] - 6}>Eleven books, one shelf</Big><Big t={c[1]} size={92} out={c[2] - 6}>Look out of the window</Big><Big t={c[2]} size={92}>Get off at a station</Big><Tag t={dur - 72} x={960} y={270} size={44} font="hand">Thank you for travelling with us</Tag>
      </L><L d={1.4}><Drift kind="fly" c={["#FFE9A8"]} n={24} /></L>
    </Stage>;
  },
  thumb: () => <Stage><Land p={0.8} sun={[1380, 430]} /><L><Train x={1290} y={920} s={1.3} load={1} /><Big x={960} y={190} t={-99} size={168} max={22} fill="#FFE27A" world>Die with zero?</Big></L></Stage>,
};
export default film;
