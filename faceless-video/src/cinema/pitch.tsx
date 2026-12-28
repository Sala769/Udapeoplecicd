import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Bulb, Feel, Lantern, LuckyCoin, Notebook, Stance, Star, Who } from "./cast";
import { Big, L, Look, LookCtx, Paper, Pop, R, S, Shadow, Stage, T, Tag, VH, VW, at, dark, kf, light, osc, range, rnd, rr } from "./lib";
import { LOOKS } from "./looks";
import { Bucket, Card, City, Clouds, Drift, Flow, Hill, Note, Room, Sea, Shop, Sky, Stars, Sun, Window } from "./props";

/** Pitch material for the channel's main character. Hosts: everyone but `young`, who is Ezra in his stories. */
type Host = Exclude<Who, "young">;
type Act = { who: Host };
const LOOK: Record<Host, Look> = { ezra: LOOKS.island, otto: LOOKS.alpine, rufus: LOOKS.mall, penny: LOOKS.journey };

const Frame: React.FC<{ look: Look; children: React.ReactNode }> = ({ look, children }) => (
  <LookCtx.Provider value={look}>
    <AbsoluteFill style={{ fontFamily: look.body, background: look.ink }}>
      {children}
      <Img src={staticFile("paper.png")} style={{ position: "absolute", width: VW, height: VH }} />
    </AbsoluteFill>
  </LookCtx.Provider>
);

/* ================= story scenes: the problem, then the way out ================= */
const Crate: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = "#B98046" }) => (
  <g transform={at(x, y, s, r)}><Paper d={rr(-50, -90, 100, 90, 5)} fill={c} lift={5} dir={1} /><path d="M-50 -66H50M-50 -24H50M-38 -66L38 -24" stroke={dark(c, 0.3)} strokeWidth={6} /></g>
);
const Boat: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; sail?: string; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, c = "#A5432F", sail, children }) => (
  <g transform={at(x, y, s, r)}>
    {sail ? <><rect x={-6} y={-360} width={12} height={320} fill="#6b432a" /><Paper d="M12 -350Q130 -220 120 -90L12 -80Z" fill={sail} lift={6} dir={1} /><Paper d="M-12 -330Q-90 -210 -100 -96L-12 -84Z" fill={dark(sail, 0.12)} lift={6} dir={1} /></> : null}
    {children}
    <Paper d="M-250 -60Q0 -24 250 -70Q226 40 150 62H-150Q-226 44 -250 -60Z" fill={c} lift={8} dir={1} /><path d="M-246 -44Q0 -8 246 -54" stroke={light(c, 0.6)} strokeWidth={12} fill="none" /><path d="M-220 6Q0 30 218 0" stroke={dark(c, 0.35)} strokeWidth={5} fill="none" opacity={0.6} />
  </g>
);
const EzraTrouble: React.FC = () => {
  const f = useCurrentFrame();
  const flash = [26, 30, 88].some((k) => f >= k && f < k + 3);
  const roll = osc(f, 74, 9), up = osc(f, 74, 26, 0.2);
  return (
    <Stage z={1.02 + f * 0.0006}>
      <L d={0}><Sky c={flash ? ["#8fa3c9", "#a9b8d4", "#6f86a8"] : ["#161B3A", "#2C3B66", "#4A6286"]} /></L>
      <L d={0.2}><g opacity={0.95}><Clouds c="#3D4A73" y={130} n={7} seed="storm" /><Clouds c="#54628C" y={40} n={6} seed="storm2" /></g></L>
      {f >= 26 && f < 36 ? <L d={0.2}><path d="M1480 150L1400 330L1470 330L1380 540L1560 290L1490 290L1560 150Z" fill="#FFF3B8" /></L> : null}
      <L d={0.6}><Sea y={650} c="#2F5C7E" n={2} /></L>
      <L>
        <Boat x={1010} y={840 + up} s={1.45} r={roll} sail="#EADCC0">
          {[[-170, -50, 1], [-172, -128, 0.85], [152, -54, 1], [150, -132, 0.8]].map(([x, y, s], i) => <Crate key={i} x={x} y={y} s={s} c={i % 2 ? "#CF9A58" : "#B98046"} />)}
          <Star who="young" x={-52} y={-20} s={0.8} feel={f > 24 ? "wow" : "worry"} look={0.9} wind={1} pose={{ l: [112, 26], r: [96, 34] }} shadow={false} />
        </Boat>
        {range(4).map((i) => { const q = ((f + i * 22) % 88) / 88; return <Crate key={i} x={1430 + i * 70 + q * 160} y={720 - Math.sin(q * Math.PI) * 170 + q * 220} s={0.6} r={q * 240} />; })}
      </L>
      <L d={1.15}><Sea y={905} c="#244A6B" n={3} /></L>
      <L d={0}><g stroke="#DCE8F4" strokeWidth={4} strokeLinecap="round" opacity={0.42}>{range(80).map((i) => { const v = rnd("rv" + i, 26, 40); const y = (rnd("ry" + i, 0, VH) + f * v) % (VH + 80) - 40; return <path key={i} d={`M${(rnd("rx" + i, 0, VW + 300) - y * 0.25)} ${y}l-14 54`} />; })}</g></L>
    </Stage>
  );
};
const EzraWay: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage z={1.08 - f * 0.0005} x={-20}>
      <L d={0}><Sky c={["#3E5C94", "#F0A07A", "#FFD9A0"]} /></L>
      <L d={0.1}><Sun x={1330} y={560} r={105} rays /></L>
      <L d={0.25}><Clouds c="#FFE3CC" y={170} n={5} seed="dawn" /></L>
      <L d={0.5}><Sea y={640} c="#3C7F9A" n={5} /></L>
      <L d={0.7}>{[[1080, 740, 0.42, "#D2402F"], [1390, 800, 0.52, "#1F8A83"], [1700, 730, 0.4, "#E9A23B"]].map(([x, y, s, c], i) => <Boat key={i} x={(x as number) + f * 0.25} y={(y as number) + osc(f, 80, 7, i / 3)} s={s as number} r={osc(f, 90, 3, i / 3)} c={c as string} sail="#FFF4DC" />)}</L>
      <L>
        <Paper d="M-200 890H860V950H-200Z" fill="#8A5A3B" lift={14} dir={1} />{range(9).map((i) => <path key={i} d={`M${-60 + i * 104} 890V950`} stroke="#6b432a" strokeWidth={6} />)}{[120, 480, 800].map((x) => <rect key={x} x={x} y={950} width={44} height={260} fill="#6b432a" />)}
        <g transform="translate(745 890)"><Paper d="M-92 0V-96Q-92 -146 0 -146Q92 -146 92 -96V0Z" fill="#9C5F35" lift={8} dir={1} /><path d="M-92 -84H92" stroke="#E9B44C" strokeWidth={12} /><rect x={-17} y={-100} width={34} height={40} rx={6} fill="#E9B44C" /><path d="M-66 -140V0M66 -140V0" stroke="#E9B44C" strokeWidth={9} /></g>
        <Tag t={22} x={800} y={680} size={46} fill="#FFF3DC">Safe on shore</Tag><Tag t={44} x={1410} y={440} size={46} r={2} fill="#FFE2A0">Small bets at sea</Tag>
        <Star who="ezra" x={330} y={890} s={1.5} feel="happy" talk={f > 16 && f < 96} look={0.8} pose={{ l: [18, 6], r: [74, 12] }} holdR={<Lantern lit={S(f, 8)} s={1.1} />} />
      </L>
      <Drift c={["#FFF0C8"]} n={16} />
    </Stage>
  );
};

const Parcel: React.FC<{ x: number; y: number; w?: number; h?: number; c?: string; r?: number }> = ({ x, y, w = 150, h = 110, c = "#C99358", r = 0 }) => (
  <g transform={at(x, y, 1, r)}><Paper d={rr(-w / 2, -h, w, h, 6)} fill={c} lift={7} dir={1} /><rect x={-w * 0.09} y={-h} width={w * 0.18} height={h} fill={light(c, 0.4)} opacity={0.7} /><path d={`M${w * 0.2} ${-h * 0.32}h${w * 0.2}M${w * 0.2} ${-h * 0.2}h${w * 0.13}`} stroke={dark(c, 0.45)} strokeWidth={5} /></g>
);
const HILL: [number, number, number, number, string][] = [[420, 930, 230, 160, "#C99358"], [650, 935, 210, 130, "#E2B679"], [1290, 935, 230, 150, "#C99358"], [1520, 930, 220, 180, "#D7A05F"], [470, 770, 190, 140, "#EF7F8E"], [1470, 750, 210, 130, "#6FB7C9"], [1300, 785, 150, 110, "#E2B679"], [640, 805, 160, 120, "#D7A05F"], [500, 630, 160, 110, "#E2B679"], [1500, 620, 150, 120, "#EF7F8E"], [520, 520, 120, 90, "#6FB7C9"], [1480, 500, 130, 90, "#C99358"]];
const OttoTrouble: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage z={1 + f * 0.0008}>
      <Room wall="#5E7FB5" floor="#8A5F48" y={820}><Window x={960} y={330} w={420} h={330} sky="#26345F"><Stars n={24} h={330} /><circle cx={320} cy={90} r={44} fill="#FFE9B0" /></Window></Room>
      <L>
        <Star who="otto" x={960} y={950} s={1.32} feel={f > 70 ? "wow" : "worry"} look={osc(f, 60, 0.9)} pose={{ l: [84, 20], r: [96, 24] }} holdR={<g transform="translate(10 -10) rotate(14)"><Card s={0.62} c="#EC3F5C" label="OTTO" /></g>} />
        {HILL.map(([x, y, w, h, c], i) => { const e = S(f, i * 7 - 8, 12); return e > 0 ? <g key={i} transform={`translate(0 ${(1 - e) * -900})`}><Parcel x={x} y={y} w={w} h={h} c={c} r={rnd("pr" + i, -4, 4)} /></g> : null; })}
        <Tag t={60} x={1580} y={250} size={56} fill="#E5484D" ink="#fff" r={6}>Balance: $0</Tag>
      </L>
    </Stage>
  );
};
const OttoWay: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage z={1.02 + f * 0.0004}>
      <Room wall="#F2C879" floor="#8A5F48" y={820} />
      <L>
        <Paper d={rr(760, 130, 1000, 600, 16)} fill="#8A5A3B" lift={14} dir={1} /><rect x={786} y={156} width={948} height={548} fill="#234B46" />
        <T x={1260} y={236} size={62} font="hand" fill="#FFF3D0">What does it cost in hours?</T>
        <g transform="translate(930 480)"><Parcel x={0} y={60} w={190} h={150} c="#EF7F8E" /><T y={120} size={64} font="hand" fill="#fff">$60</T></g>
        <Pop t={20} x={1120} y={450}><T size={120} font="hand" fill="#FFE27A">=</T></Pop>
        {range(4).map((i) => <Pop key={i} t={32 + i * 9} x={1240 + i * 124} y={450} spin={-90}><circle r={54} fill="#FFFBEF" /><circle r={54} fill="none" stroke="#E5484D" strokeWidth={9} /><path d={`M0 0V-34M0 0L${20 + i * 2} ${12 - i * 4}`} stroke="#2b2140" strokeWidth={8} strokeLinecap="round" /></Pop>)}
        <Pop t={72} x={1425} y={610}><T size={62} font="hand" fill="#fff">4 hours of Otto's life</T></Pop>
        <Star who="otto" x={420} y={950} s={1.45} feel={f > 76 ? "happy" : "calm"} talk={f > 10 && f < 74} look={0.95} pose={{ l: [16, 8], r: [f > 20 ? 98 : 30, 16] }} lit={S(f, 66, 9)} />
        <T x={1260} y={775} size={30} fill="#6b432a">Example: Otto keeps $15 for each hour he works</T>
      </L>
    </Stage>
  );
};

const RufusTrouble: React.FC = () => {
  const f = useCurrentFrame();
  const tip = R(f, 78, 40);
  return (
    <Stage z={1.02 + f * 0.0007}>
      <L d={0}><Sky c={["#1B1240", "#4A2470", "#C2457E"]} /><Stars n={60} /></L>
      <L d={0.4}><City y={820} c="#3A2163" seed="fair" h={420} /></L>
      <L d={0.7}><g transform="translate(330 470)"><circle r={270} fill="none" stroke="#F0C24B" strokeWidth={14} /><g transform={`rotate(${f * 0.4})`}>{range(8).map((i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M0 0V-270" stroke="#F0C24B" strokeWidth={6} /><circle cy={-270} r={32} fill={["#FF4F81", "#12B5B0", "#FFE27A"][i % 3]} /></g>)}</g><path d="M0 0L-120 430M0 0L120 430" stroke="#C98B30" strokeWidth={16} /></g></L>
      <L d={0.9}><Paper d="M-300 900H2300V1300H-300Z" fill="#5A2E78" lift={12} /></L>
      <L>
        <Pop t={4} x={1010} y={140}><Paper d={rr(-420, -82, 840, 164, 24)} fill="#1c1530" lift={12} dir={1} /><rect x={-404} y={-66} width={808} height={132} rx={16} fill="none" stroke="#FF4F81" strokeWidth={6} opacity={f % 41 < 3 ? 0.3 : 1} /><T size={76} font="head" fill="#FFE27A">Certified genius</T>{range(18).map((i) => <circle key={i} cx={-392 + i * 46} cy={-84} r={9} fill={(i + Math.floor(f / 8)) % 2 ? "#FFF3B8" : "#FF9D4D"} />)}</Pop>
        <g transform={`translate(1010 960) rotate(${tip * 13})`}>
          {range(11).map((i) => <g key={i} transform={`translate(${rnd("tw" + i, -12, 12)} ${-i * 25})`}><path d="M-170 -24V2A170 24 0 0 0 170 2V-24Z" fill="#C98B1E" /><path d="M-120 -4v14M-60 4v16M0 6v16M60 4v16M120 -4v14" stroke="#8f5e12" strokeWidth={6} opacity={0.6} /><ellipse cy={-24} rx={170} ry={24} fill="#F7CB5A" stroke="#C98B1E" strokeWidth={4} /></g>)}
          <Star who="rufus" x={0} y={-286} s={0.96} feel={tip > 0.12 ? "wow" : "smug"} look={tip > 0.12 ? 0.9 : 0.3} pose={tip > 0.12 ? { l: [120, 20], r: [100, 34], lean: tip * -9 } : { l: [44, -96], r: [104, 30] }} />
        </g>
        {tip < 0.12 ? <g transform={`translate(1150 ${470 - Math.abs(Math.sin(f / 13)) * 130})`}><LuckyCoin spin={f / 3} /></g> : range(6).map((i) => <g key={i} transform={`translate(${1190 + i * 74 + tip * 90} ${520 + i * 24 + tip * tip * 420}) rotate(${i * 40})`}><LuckyCoin spin={f / 5 + i} s={0.9} /></g>)}
        {range(5).map((i) => <Pop key={i} t={10 + i * 8} x={1370 + i * 92} y={410} spin={180}><LuckyCoin s={1.15} /></Pop>)}<Tag t={52} x={1554} y={500} size={40} fill="#FFE27A">5 heads in a row!</Tag>
      </L>
    </Stage>
  );
};
const MiniFox: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={at(x, y, s)} opacity={o}><path d="M-38 -14L-42 -62L-14 -38H14L42 -62L38 -14L52 12Q22 38 0 38Q-22 38 -52 12Z" fill="#E8702A" /><path d="M-52 12Q-24 0 0 8Q24 0 52 12Q22 38 0 38Q-22 38 -52 12Z" fill="#FFF0D6" /><circle cx={-16} cy={-10} r={6} fill="#2F2233" /><circle cx={16} cy={-10} r={6} fill="#2F2233" /><ellipse cy={13} rx={8} ry={6} fill="#2F2233" /></g>
);
const RufusWay: React.FC = () => {
  const f = useCurrentFrame();
  const round = Math.max(0, Math.min(5, Math.floor((f - 14) / 14) + 1));
  const alive = 32 / 2 ** (f < 14 ? 0 : round);
  const order = range(32).sort((a, b) => rnd("o" + a) - rnd("o" + b));
  return (
    <Stage z={1.01 + f * 0.0004}>
      <L d={0}><Sky c={["#12908C", "#35B7A8", "#A9E2C4"]} /></L>
      <L d={0.9}><Paper d="M-300 900H2300V1300H-300Z" fill="#0F6E6C" lift={12} /></L>
      <L>
        <Paper d={rr(690, 90, 1130, 700, 26)} fill="#FFF6E3" lift={14} dir={1} />
        {range(32).map((i) => { const rank = order.indexOf(i); const on = rank < alive; const win = on && alive === 1; return <g key={i}><MiniFox x={790 + (i % 8) * 132} y={350 + Math.floor(i / 8) * 118} s={win ? 1.15 + osc(f, 24, 0.06) : 0.92} o={on ? 1 : 0.13} />{win ? <path d="M-34 0L-40 -36L-16 -18L0 -44L16 -18L40 -36L34 0Z" fill="#F2B632" stroke="#C98B1E" strokeWidth={4} transform={`translate(${790 + (i % 8) * 132} ${350 + Math.floor(i / 8) * 118 - 56})`} /> : null}</g>; })}
        <T x={1255} y={172} size={58} font="head" fill="#2A1548">{alive === 32 ? "32 foxes flip a coin" : alive === 1 ? "5 flips: one \"genius\" left" : `Flip ${round}: ${alive} still winning`}</T>
        <Star who="rufus" x={390} y={960} s={1.58} feel={alive === 1 ? "sad" : "calm"} look={0.95} pose={{ l: [14, 6], r: alive === 1 ? [22, 118] : [70, 40] }} holdR={alive === 1 ? null : <g transform="translate(6 -30)"><LuckyCoin s={0.8} spin={f / 6} /></g>} />
      </L>
    </Stage>
  );
};

const PennyTrouble: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage z={1.02 + f * 0.0004} x={kf(f, [0, 130], [-30, 40])}>
      <L d={0}><Sky c={["#5B6FB5", "#B98BC4", "#FFC7A8"]} /></L>
      <L d={0.3}><City y={800} c="#8C7FBF" seed="town" h={430} lit={0.5} /></L>
      <L d={0.8}><Shop x={280} y={890} name="Snacks" wall="#D9785F" awn="#C8324A" h={520} w={440} /><Shop x={760} y={890} name="Gadgets" wall="#5F86B8" awn="#27385F" h={560} w={440} /><Shop x={1240} y={890} name="Shoes" wall="#6FA58A" awn="#1F6B57" h={510} w={440} /><Shop x={1720} y={890} name="Apps" wall="#B87AA8" awn="#7A2E68" h={550} w={440} /></L>
      <L><Paper d="M-300 890H2300V1300H-300Z" fill="#6E6390" lift={10} /><path d="M-300 960H2300" stroke="#59507a" strokeWidth={6} opacity={0.6} />
        {[[200, 640], [700, 620], [1230, 640], [1660, 620]].map(([x, y], i) => <Flow key={i} from={[960, 770]} to={[x, y]} arc={210} n={4} v={58} t={i * 6} s={0.75} item={(k) => <Note r={osc(f, 30, 24, k / 4 + i / 5)} />} />)}
        <Star who="penny" x={960} y={1010} s={1.62} feel={f > 60 ? "wow" : "worry"} look={osc(f, 70, 0.9)} pose={{ l: [44, -90], r: [44, -90] }} />
        <g transform={at(960, 790, 1.15)}><Paper d="M-84 -14Q0 -44 84 -14L76 52Q0 66 -76 52Z" fill="#8A4A2E" lift={6} dir={1} /><path d="M-84 -14Q0 14 84 -14" stroke="#5e2f1c" strokeWidth={9} fill="none" /><circle cy={20} r={9} fill="#F2C14E" /><g fill="#A8683F"><circle cx={-76} cy={16} r={22} /><circle cx={76} cy={16} r={22} /></g></g>
        <Tag t={26} x={960} y={150} size={64} r={-2} fill="#FFF5E4">Monday, 9:04</Tag>
      </L>
    </Stage>
  );
};
const PennyWay: React.FC = () => {
  const f = useCurrentFrame();
  const J: [number, string, string][] = [[780, "Bills", "#5B7FC7"], [1070, "Invest", "#1F8A6B"], [1360, "Save", "#D98046"], [1650, "Fun", "#D83A7A"]];
  return (
    <Stage z={1.02 + f * 0.0004}>
      <L d={0}><Sky c={["#6FB6D9", "#BFE3E0", "#FFF0C8"]} /></L><L d={0.1}><Sun x={300} y={190} r={80} rays /></L><L d={0.2}><Clouds y={110} n={4} seed="pw" /></L>
      <L d={0.5}><Hill y={780} c="#86BE8C" seed="ph" trees="round" n={11} tc="#4E8B6B" ts={0.6} /></L>
      <L d={0.9}><Hill y={890} amp={12} c="#5FA377" seed="pg" grass /></L>
      <L>
        <Paper d={rr(690, 330, 1050, 62, 30)} fill="#F28C5B" lift={10} dir={1} /><path d="M1215 330V200" stroke="#F28C5B" strokeWidth={62} /><Paper d="M1090 90H1340L1262 214H1168Z" fill="#E37445" lift={8} dir={1} />
        <T x={1215} y={362} size={40} fill="#fff">Splits itself every payday</T>
        {range(4).map((i) => <g key={i} transform={`translate(${1150 + i * 44} ${((f * 5 + i * 60) % 210) - 60})`} opacity={((f * 5 + i * 60) % 210) > 175 ? 0 : 1}><Note s={0.7} r={i * 25} /></g>)}
        {J.map(([x, name, c], i) => <g key={name}><Flow from={[x, 400]} to={[x, 640]} n={3} v={30} t={14 + i * 8} s={0.55} /><path d={`M${x} 380V420`} stroke="#F28C5B" strokeWidth={50} /><Bucket x={x} y={900} s={1.5} c={c} fill={R(f, 24 + i * 8, 80)} water="#F2B632" label={name} /></g>)}
        <Star who="penny" x={360} y={970} s={1.66} feel={f > 88 ? "joy" : "happy"} look={0.8} pose={{ l: f > 88 ? [140, 20] : [20, 8], r: [60, 66] }} holdR={<Notebook s={1.05} r={6} />} />
      </L>
      <Drift kind="petal" c={["#FFB7C5", "#FFF"]} n={14} />
    </Stage>
  );
};

/* ================= per character ================= */
type Card = {
  name: string;
  role: string;
  bg: string;
  disc: string;
  colours: string[];
  hero: React.ReactNode;
  feels: [Feel, string][];
  moves: [string, Partial<React.ComponentProps<typeof Star>> & { who: Who; pose: Stance }][];
  prop: [string, React.ReactNode];
  trouble: [React.FC, string];
  way: [React.FC, string];
  thumb: React.FC;
};
const CARDS: Record<Host, Card> = {
  ezra: {
    name: "Ezra Wick", role: "The old storyteller with a lantern", bg: "#1E5F74", disc: "#F3C98B",
    colours: ["#27385F", "#D2402F", "#E9B44C", "#EFECE6", "#C98B62"],
    hero: <Star who="ezra" x={340} y={985} s={1.62} feel="calm" look={0.5} pose={{ l: [18, 6], r: [62, 26] }} holdR={<Lantern s={1.1} />} />,
    feels: [["calm", "Wise"], ["happy", "Amused"], ["worry", "Troubled"], ["wow", "Shocked"], ["sad", "Regret"], ["smug", "Told you so"]],
    moves: [["Tells the story", { who: "ezra", feel: "happy", pose: { l: [70, 40], r: [20, 6] } }], ["Walks ahead", { who: "ezra", feel: "calm", look: 1, pose: { walk: 0.9 } }], ["Young Ezra, too sure", { who: "young", feel: "smug", pose: { l: [44, -96], r: [44, -96] } }], ["Young Ezra, in trouble", { who: "young", feel: "wow", pose: { l: [120, 30], r: [120, 30] } }]],
    prop: ["The lantern lights when the lesson lands", <Lantern key="p" s={1.25} />],
    trouble: [EzraTrouble, "I put everything I owned in one boat."],
    way: [EzraWay, "Keep most of it safe. Risk only a little."],
    thumb: () => (
      <Stage z={1.02}>
        <L d={0}><Sky c={["#161B3A", "#2C3B66", "#7A8FB0"]} /></L><L d={0.2}><Clouds c="#3D4A73" y={110} n={7} seed="storm" /></L>
        <L><path d="M960 0L900 210L990 210L850 520L1110 170L1010 170L1080 0Z" fill="#FFF3B8" /><Sea y={760} c="#2F5C7E" n={2} /><Boat x={560} y={860} s={1.15} r={-24} sail="#EADCC0"><Crate x={-150} y={-50} /><Crate x={130} y={-60} /></Boat><Sea y={900} c="#244A6B" n={2} />
          <Star who="young" x={1470} y={1560} s={3} feel="wow" look={-0.9} wind={1} pose={{ l: [118, 40], r: [118, 40] }} shadow={false} />
          <Big x={590} y={270} t={-99} size={186} max={9} fill="#FFE27A" world>One boat. All gone.</Big></L>
      </Stage>
    ),
  },
  otto: {
    name: "Otto Quill", role: "The owl who has read everything", bg: "#3D2C86", disc: "#8FD3CF",
    colours: ["#7C52D9", "#EC3F5C", "#F6DDB0", "#15858A", "#F5A12B"],
    hero: <Star who="otto" x={345} y={960} s={1.5} feel="happy" look={0.5} pose={{ l: [16, 8], r: [104, 20] }} lit={1} />,
    feels: [["calm", "Knows it all"], ["happy", "Delighted"], ["worry", "Uh-oh"], ["wow", "Shocked"], ["sad", "Ashamed"], ["grit", "Determined"]],
    moves: [["Explains", { who: "otto", feel: "happy", pose: { l: [14, 8], r: [98, 20] } }], ["Waddles", { who: "otto", feel: "calm", look: 1, pose: { walk: 1.1 } }], ["Panics", { who: "otto", feel: "wow", pose: { l: [128, 20], r: [128, 20] } }], ["Celebrates", { who: "otto", feel: "joy", pose: { l: [142, 10], r: [142, 10] } }]],
    prop: ["The bulb lights when he finally gets it", <g key="p" transform="translate(0 112)"><Bulb s={1.3} /></g>],
    trouble: [OttoTrouble, "Otto read every money book. Then he got a credit card."],
    way: [OttoWay, "Now he asks what each thing costs in hours."],
    thumb: () => (
      <Stage z={1.02}>
        <L d={0}><rect width={VW} height={VH} fill="#F6B63C" />{range(16).map((i) => <path key={i} d="M-50 0L-190 -1900H190L50 0Z" fill="#FFD271" opacity={0.6} transform={`translate(1400 640) rotate(${i * 22.5})`} />)}</L>
        <L><Star who="otto" x={1390} y={1190} s={2.45} feel="wow" look={-0.8} pose={{ l: [92, 30], r: [104, 30] }} />
          {[[1080, 1090, 330, 210, "#C99358"], [1730, 1090, 340, 240, "#EF7F8E"], [1410, 1120, 330, 170, "#E2B679"], [1800, 850, 230, 160, "#6FB7C9"]].map(([x, y, w, h, c], i) => <Parcel key={i} x={x as number} y={y as number} w={w as number} h={h as number} c={c as string} r={i % 2 ? 4 : -5} />)}
          <Big x={540} y={390} t={-99} size={210} max={8} fill="#fff" back="#3D2C86" world>$0 left. How?</Big><g transform={at(500, 900, 1.9, -9)}><Card c="#EC3F5C" label="OTTO" /></g></L>
      </Stage>
    ),
  },
  rufus: {
    name: "Rufus Gamble", role: "The fox who is sure he is a genius", bg: "#7A2A5E", disc: "#FFD08A",
    colours: ["#E8702A", "#1F6B57", "#F0C24B", "#C8324A", "#2F2233"],
    hero: <Star who="rufus" x={370} y={985} s={1.78} feel="smug" look={0.4} pose={{ l: [44, -96], r: [84, 52] }} holdR={<g transform="translate(6 -66)"><LuckyCoin spin={0.4} /></g>} />,
    feels: [["smug", "Too confident"], ["happy", "Charming"], ["grit", "Scheming"], ["wow", "It's gone"], ["sad", "Humbled"], ["joy", "Winning"]],
    moves: [["Shows off", { who: "rufus", feel: "smug", pose: { l: [44, -96], r: [110, 20] } }], ["Struts", { who: "rufus", feel: "happy", look: 1, pose: { walk: 1 } }], ["Loses it all", { who: "rufus", feel: "wow", pose: { l: [120, 30], r: [120, 30] } }], ["Learns", { who: "rufus", feel: "sad", pose: { l: [14, 4], r: [22, 118] } }]],
    prop: ["The lucky coin he trusts far too much", <g key="p" transform="translate(0 62)"><LuckyCoin s={1.8} /></g>],
    trouble: [RufusTrouble, "Five lucky wins, and Rufus calls it talent."],
    way: [RufusWay, "With 32 players, luck alone can crown one genius."],
    thumb: () => (
      <Stage z={1.02}>
        <L d={0}><Sky c={["#1B1240", "#5A2680", "#E0487F"]} /><Stars n={50} /></L><L d={0.4}><City y={860} c="#3A2163" seed="fair" h={420} /></L>
        <L><Star who="rufus" x={1390} y={1330} s={2.75} feel="smug" look={-0.5} pose={{ l: [100, 54], r: [44, -96] }} shadow={false} /><g transform="translate(985 290)"><circle r={190} fill="#FFE27A" opacity={0.22} /><LuckyCoin s={3.1} spin={0.35} /></g>
          <Big x={450} y={600} t={-99} size={172} max={8} fill="#FFE27A" world>Genius or lucky?</Big></L>
      </Stage>
    ),
  },
  penny: {
    name: "Penny Marlowe", role: "The young woman figuring money out", bg: "#1C6E78", disc: "#FFC9B0",
    colours: ["#F6B92C", "#168A86", "#D83A4A", "#D98046", "#3A1D22"],
    hero: <Star who="penny" x={345} y={985} s={1.72} feel="happy" look={0.5} pose={{ l: [20, 8], r: [58, 72] }} holdR={<Notebook s={1.05} r={6} />} />,
    feels: [["happy", "Hopeful"], ["grit", "Determined"], ["worry", "Worried"], ["wow", "Shocked"], ["sad", "Fed up"], ["joy", "Proud"]],
    moves: [["Takes notes", { who: "penny", feel: "calm", pose: { l: [20, 8], r: [40, 92] }, holdR: <Notebook s={0.95} /> }], ["Walks on", { who: "penny", feel: "happy", look: 1, pose: { walk: 1 } }], ["Panics", { who: "penny", feel: "wow", pose: { l: [54, 104], r: [54, 104] } }], ["Celebrates", { who: "penny", feel: "joy", pose: { l: [112, 34], r: [112, 34] } }]],
    prop: ["The red notebook where each lesson goes", <g key="p" transform="translate(0 62)"><Notebook s={1.35} /></g>],
    trouble: [PennyTrouble, "Payday was Friday. By Monday it was gone."],
    way: [PennyWay, "Now her pay sorts itself before she can spend it."],
    thumb: () => (
      <Stage z={1.02}>
        <L d={0}><rect width={VW} height={VH} fill="#19A3A0" />{range(16).map((i) => <path key={i} d="M-50 0L-190 -1900H190L50 0Z" fill="#4CC3B8" opacity={0.55} transform={`translate(1400 640) rotate(${i * 22.5 + 8})`} />)}</L>
        <L>{[[1010, 210, -24], [1790, 190, 20], [960, 800, 18], [1840, 640, -30], [1700, 60, 40]].map(([x, y, r], i) => <Note key={i} x={x} y={y} r={r} s={1.5} />)}<Star who="penny" x={1400} y={1400} s={2.75} feel="wow" look={-0.8} pose={{ l: [54, 104], r: [54, 104] }} shadow={false} />
          <Big x={520} y={450} t={-99} size={210} max={8} fill="#FFE27A" back="#3A1D3A" world>Broke by Monday</Big></L>
      </Stage>
    ),
  },
};

/** The design sheet: hero pose, faces, movements, signature prop and colours. */
export const Sheet: React.FC<Act> = ({ who }) => {
  const k = CARDS[who];
  const crop = who === "otto" ? "-150 -425 300 300" : who === "ezra" ? "-145 -520 290 300" : who === "rufus" ? "-140 -472 280 280" : "-140 -478 280 280";
  return (
    <Frame look={LOOK[who]}>
      <Sequence from={-200}>
        <Stage>
          <rect width={VW} height={VH} fill={k.bg} /><Paper d="M0 0H700Q640 280 690 560T660 1080H0Z" fill={k.disc} lift={18} dir={1} />
          <circle cx={350} cy={560} r={290} fill="#fff" opacity={0.28} /><Shadow x={345} y={985} rx={230} o={0.1} />
          {k.hero}
          <Big x={1290} y={98} t={-99} size={104}>{k.name}</Big><T x={1290} y={188} size={40} fill="#fff">{k.role}</T>
          {k.feels.map(([feel, label], i) => (
            <g key={feel} transform={`translate(${800 + i * 200} 345)`}>
              <circle r={92} fill="#1a1030" opacity={0.18} cy={7} /><circle r={92} fill={light(k.disc, 0.35)} />
              <clipPath id={`disc${i}`}><circle r={92} /></clipPath><g clipPath={`url(#disc${i})`}><svg x={-84} y={-92} width={168} height={172} viewBox={crop} overflow="visible"><Star who={who} feel={feel} look={0.2} shadow={false} /></svg></g>
              <T y={122} size={28} fill="#fff">{label}</T>
            </g>
          ))}
          <Paper d={rr(716, 520, 1168, 396, 26)} fill={light(k.bg, 0.16)} lift={8} dir={1} />
          {k.moves.map(([label, p], i) => <g key={label}><Star x={862 + i * 292} y={852} s={who === "otto" ? 0.66 : 0.6} {...p} /><T x={862 + i * 292} y={884} size={24} fill="#fff" max={30}>{label}</T></g>)}
          <g transform="translate(770 940) scale(.62)">{k.prop[1]}</g><T x={850} y={995} size={31} fill="#fff" anchor="start">{k.prop[0]}</T>
          {k.colours.map((c, i) => <circle key={c} cx={1575 + i * 68} cy={995} r={28} fill={c} stroke="#fff" strokeWidth={4} />)}
        </Stage>
      </Sequence>
    </Frame>
  );
};
/** All four side by side. */
export const Lineup: React.FC = () => (
  <Frame look={LOOKS.island}>
    <Sequence from={-200}>
      <Stage>
        <rect width={VW} height={VH} fill="#1C6E78" />{range(18).map((i) => <path key={i} d="M-40 0L-170 -1900H170L40 0Z" fill="#2B8790" opacity={0.6} transform={`translate(960 900) rotate(${i * 20})`} />)}
        <Paper d="M-50 890Q960 830 1970 890V1200H-50Z" fill="#F3C98B" lift={16} />
        <Star who="ezra" x={330} y={985} s={1.42} feel="happy" look={0.6} pose={{ l: [18, 6], r: [62, 26] }} holdR={<Lantern s={1.05} />} />
        <Star who="rufus" x={1640} y={985} s={1.42} feel="smug" look={-0.4} pose={{ l: [44, -96], r: [70, 60] }} holdR={<g transform="translate(6 -66)"><LuckyCoin spin={0.4} /></g>} />
        <Star who="otto" x={800} y={985} s={1.2} feel="happy" look={0} pose={{ l: [16, 8], r: [30, 10] }} lit={1} />
        <Star who="penny" x={1230} y={990} s={1.42} feel="happy" look={-0.3} pose={{ l: [118, 24], r: [58, 72] }} holdR={<Notebook r={6} />} />
      </Stage>
    </Sequence>
  </Frame>
);
export const Still: React.FC<Act> = ({ who }) => { const V = CARDS[who].thumb; return <Frame look={LOOK[who]}><Sequence from={-200}><V /></Sequence></Frame>; };

const Line: React.FC<{ children: string; look: Look }> = ({ children, look }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: 0, right: 0, bottom: 36, display: "flex", justifyContent: "center", opacity: R(f, 8, 8) }}><div style={{ padding: "12px 34px", borderRadius: 18, background: dark(look.ink, 0.35), color: "#FFF8EA", fontSize: 48, fontWeight: 800 }}>{children}</div></div>;
};
export const HALF = 135;
/** Nine silent seconds: the character's problem, then what the book changed. */
export const Clip: React.FC<Act> = ({ who }) => {
  const f = useCurrentFrame();
  const { trouble, way } = CARDS[who];
  const look = LOOK[who];
  const A = trouble[0], B = way[0];
  const r = R(f, HALF, 18);
  return (
    <Frame look={look}>
      <Sequence durationInFrames={HALF + 18}><AbsoluteFill><A /><Line look={look}>{trouble[1]}</Line></AbsoluteFill></Sequence>
      <Sequence from={HALF}><AbsoluteFill style={{ clipPath: `circle(${r * 1250}px at 960px 540px)` }}><B /><Line look={look}>{way[1]}</Line></AbsoluteFill></Sequence>
    </Frame>
  );
};
