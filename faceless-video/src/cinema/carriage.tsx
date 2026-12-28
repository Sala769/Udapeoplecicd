import { useCurrentFrame } from "remotion";
import { P2, Tube, seg } from "./cast";
import { Paper, Shadow, at, dark, light, mix, osc, range, rr } from "./lib";
import { Glow } from "./light";

const Wheel: React.FC<{ x: number; r: number; rot: number; c: string; bell?: number }> = ({ x, r, rot, c, bell = 0 }) => (
  <g transform={`translate(${x} ${-r})`}>
    <g transform={`rotate(${rot})`}><circle r={r - 7} fill="none" stroke={dark(c, 0.45)} strokeWidth={20} /><circle r={r - 8} fill="none" stroke={c} strokeWidth={10} />{range(5).map((i) => <path key={i} d={`M0 ${-r + 10}V${r - 10}`} stroke={c} strokeWidth={8} transform={`rotate(${i * 36})`} />)}</g>
    <circle r={16} fill={light(c, 0.3)} stroke={dark(c, 0.4)} strokeWidth={4} />
    {bell ? <g transform={`translate(0 14) rotate(${bell * 22})`}><path d="M-13 22Q-13 0 0 -4Q13 0 13 22Z" fill="#FFE27A" stroke="#A8701E" strokeWidth={3} /><circle cy={25} r={5} fill="#A8701E" /></g> : null}
  </g>
);
/**
 * Ezra's carriage, about 480 wide and 400 tall, wheels on (0,0), heading right.
 * `gold` 1 is the show-off version, 0 is bare wood. `run` is the distance it has rolled.
 * `cargo` replaces the cabin with a flat load. `inside` is drawn behind the window.
 */
export const Carriage: React.FC<{ x?: number; y?: number; s?: number; gold?: number; run?: number; velvet?: boolean; bells?: number; inside?: React.ReactNode; cargo?: React.ReactNode; snow?: boolean; lamps?: number }> = ({ x = 0, y = 0, s = 1, gold = 1, run = 0, velvet = true, bells = 0, inside, cargo, snow, lamps = 0 }) => {
  const f = useCurrentFrame();
  const body = mix("#8C5A3A", "#F0B531", gold), trim = mix("#6B432A", "#FFE596", gold), wheel = mix("#7A4F34", "#D9952B", gold);
  const jog = run ? Math.sin(run / 26) * 3 : 0;
  return (
    <g transform={at(x, y, s)}>
      <Shadow rx={270} ry={22} />
      <path d="M-190 -92Q-60 -44 120 -84L240 -96" stroke={dark(wheel, 0.35)} strokeWidth={15} fill="none" strokeLinecap="round" />
      <g transform={`translate(0 ${jog})`}>
        {cargo ? <><Paper d="M-220 -168H170L150 -92H-196Z" fill={body} lift={8} dir={1} /><path d="M-212 -146H164" stroke={trim} strokeWidth={8} />{cargo}</> : (
          <>
            <Paper d="M-196 -330Q-190 -372 -140 -376H96Q150 -372 156 -330L150 -316H-190Z" fill={dark(body, 0.12)} lift={7} dir={1} />
            <Paper d="M-186 -318H146Q152 -220 118 -146Q100 -100 40 -94H-84Q-150 -100 -166 -156Q-190 -230 -186 -318Z" fill={body} lift={10} dir={1} />
            <path d="M146 -318Q152 -220 118 -146Q100 -100 40 -94H0Q80 -120 100 -200Q110 -260 104 -318Z" fill="#1a1030" opacity={0.14} />
            <rect x={-94} y={-300} width={132} height={112} rx={14} fill={velvet ? "#8E1F2E" : "#3A2430"} />
            {velvet ? <path d="M-94 -300h132v18q-16 16 -33 0q-16 16 -33 0q-16 16 -33 0q-16 16 -33 0z" fill="#D2402F" /> : null}
            <svg x={-94} y={-300} width={132} height={112} viewBox="-94 -300 132 112">{inside}</svg>
            <rect x={-94} y={-300} width={132} height={112} rx={14} fill="none" stroke={trim} strokeWidth={9} />
            <rect x={-102} y={-318} width={148} height={218} rx={14} fill="none" stroke={trim} strokeWidth={5} opacity={0.8} /><circle cx={28} cy={-160} r={7} fill={trim} />
            <path d="M-160 -280q-12 60 14 110M66 -300q50 46 16 132M66 -168q34 -8 44 -44" stroke={trim} strokeWidth={6} fill="none" strokeLinecap="round" />
            {gold > 0.4 ? <g opacity={gold}><path d="M-178 -380Q-20 -412 134 -380" stroke={trim} strokeWidth={11} fill="none" strokeLinecap="round" />{[-120, -20, 80].map((q) => <path key={q} d={`M${q} -392l-10 -30l10 10l0 -20l0 20l10 -10z`} fill={trim} stroke={trim} strokeWidth={5} strokeLinejoin="round" />)}</g> : null}
          </>
        )}
        <Paper d="M150 -214H236L246 -126H172Z" fill={dark(body, 0.18)} lift={6} dir={1} /><Paper d={rr(150, -232, 92, 26, 10)} fill={velvet ? "#B02A3A" : "#5E4030"} lift={5} dir={1} />
        {[-204, 160].map((q) => <g key={q} transform={`translate(${q} -262)`}><path d="M0 34V-4" stroke={trim} strokeWidth={6} /><Paper d="M-13 -40H13L9 0H-9Z" fill={mix("#5a6a80", "#FFE9A0", lamps)} lift={3} dir={1} /><path d="M-17 -40L0 -56L17 -40Z" fill={trim} />{lamps ? <Glow x={0} y={-20} r={150 * lamps} o={0.6} flicker /> : null}</g>)}
        {snow ? <path d="M-204 -372Q-200 -410 -120 -406Q-20 -424 80 -406Q160 -410 164 -372Q130 -384 96 -374Q40 -392 -20 -376Q-90 -390 -130 -374Q-170 -388 -204 -372ZM146 -230Q196 -256 248 -230Z" fill="#fff" /> : null}
      </g>
      {[[-140, 78], [150, 60]].map(([q, r]) => <Wheel key={q} x={q} r={r} rot={(run / r) * 57.3} c={wheel} bell={bells ? osc(f, 11, bells) || 0.01 : 0} />)}
    </g>
  );
};
/** A white cart horse heading right, hooves on (0,0), about 380 tall. */
export const Horse: React.FC<{ x?: number; y?: number; s?: number; walk?: number; plume?: boolean; c?: string }> = ({ x = 0, y = 0, s = 1, walk = 0, plume, c = "#F4EDE2" }) => {
  const f = useCurrentFrame();
  const p = (f / 30) * walk * Math.PI * 2;
  const mane = mix(c, "#9A8494", 0.6);
  const nod = walk ? Math.sin(p) * 3 : osc(f, 110, 2);
  const leg = (q: number, ph: number, back: boolean): P2[] => {
    const a = walk ? Math.sin(p + ph) * 24 : 0, lift = walk ? Math.max(0, Math.cos(p + ph)) * 34 : 0;
    const k = seg(q, -168, a, 82);
    return [[q, -168], k, seg(k[0], k[1], back ? a + lift * 0.6 - 4 : a - lift, 82)];
  };
  const drawLeg = (q: number, ph: number, back: boolean, col: string) => { const A = leg(q, ph, back); return <g><Tube p={A} w={30} c={col} /><path d="M-18 -8H16L22 12H-20Z" fill="#4A3B45" transform={`translate(${A[2][0]} ${A[2][1] - 6})`} /></g>; };
  return (
    <g transform={at(x, y, s)}>
      <Shadow rx={170} ry={16} />
      {drawLeg(-78, 2.2, true, dark(c, 0.2))}{drawLeg(84, 5.2, false, dark(c, 0.2))}
      <path d={`M-126 -226Q-178 -220 ${-176 + osc(f, 50, 8)} -110Q${-156 + osc(f, 50, 8)} -150 -120 -176Z`} fill={mane} />
      <g transform={`translate(0 ${walk ? -Math.abs(Math.sin(p)) * 5 : 0})`}>
        <Paper d="M-132 -196Q-138 -256 -84 -262Q0 -262 70 -250Q118 -244 126 -200Q122 -146 66 -144Q-10 -134 -78 -146Q-126 -150 -132 -196Z" fill={c} lift={9} dir={1} />
        <g transform={`rotate(${nod} 90 -230)`}>
          <Paper d="M52 -236Q86 -300 122 -352Q146 -386 184 -376L240 -326Q256 -306 236 -294Q206 -292 180 -306Q160 -262 122 -186Q80 -180 52 -236Z" fill={c} lift={7} dir={1} />
          <path d="M140 -372L144 -412L166 -378Z" fill={c} stroke={dark(c, 0.15)} strokeWidth={3} /><path d="M150 -374Q104 -366 82 -312Q58 -268 40 -246Q70 -244 86 -262Q92 -300 118 -318Q124 -350 150 -374Z" fill={mane} />
          <circle cx={180} cy={-342} r={8} fill="#2A1F2B" /><circle cx={183} cy={-345} r={2.6} fill="#fff" /><path d="M226 -314q8 0 8 -6" stroke="#7a6470" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M202 -362L188 -302M168 -372Q150 -330 184 -304" stroke="#8A3A3E" strokeWidth={8} fill="none" />
          {plume ? <path d="M148 -396Q120 -470 176 -486Q160 -452 184 -436Q168 -420 164 -396Z" fill="#D2402F" /> : null}
        </g>
        <path d="M96 -248Q60 -200 74 -146M-60 -262Q-70 -200 -56 -146M80 -190L-230 -150" stroke="#8A3A3E" strokeWidth={11} fill="none" strokeLinecap="round" />
      </g>
      {drawLeg(-100, 5.4, true, c)}{drawLeg(98, 2, false, c)}
    </g>
  );
};
/** A broom held at (0,0); `r` turns it, bristles down. */
export const Broom: React.FC<{ s?: number; r?: number }> = ({ s = 1, r = 0 }) => (
  <g transform={`scale(${s}) rotate(${r})`}><path d="M0 -130V130" stroke="#8C5A3A" strokeWidth={13} strokeLinecap="round" /><Paper d="M-20 118H20L44 220Q0 234 -44 220Z" fill="#E3B45C" lift={5} dir={1} /><path d="M-22 136H22" stroke="#B5433A" strokeWidth={9} /><path d="M-24 216L-10 150M0 222V150M24 216L10 150" stroke="#A8792E" strokeWidth={4} /></g>
);
