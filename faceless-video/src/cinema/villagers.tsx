import { useCurrentFrame } from "remotion";
import { Cheeks, Eye, Feel, Mouth, P2, Skull, Stance, Tube, seg } from "./cast";
import { Paper, Shadow, dark, light, osc, range, rnd } from "./lib";

/** The people around young Ezra, on the same skeleton as him: the three he owes in the village above
 * Lantern Bay, Marta, who sweeps the quay ("sweep"), Mr. Market, who shouts prices ("market") and whose hat
 * stands tall on a good day and crumples on a bad one, Silas Finch, who picks boats for a fee ("finch"), the Duke, who rings the golden bell ("duke"),
 *  * old Tam, who mends nets and eats beans ("tam"), Tobias, the thief who feels sorry for Ezra ("thief"),
 * and the tailor, who loves Ezra's paydays ("tailor"). */
export type Villager = "baker" | "smith" | "inn" | "sweep" | "market" | "finch" | "duke" | "tam" | "thief" | "tailor";
type Kit = { skin: string; iris: string; brow: string; top: string; front: string; leg: string; shoe: string; sleeve: string; sh: number; hip: number; hem: number };
const KIT: Record<Villager, Kit> = {
  baker: { skin: "#EDB08C", iris: "#6B4A2E", brow: "#7A4526", top: "#F6EFE2", front: "#FFFFFF", leg: "#6E7FA6", shoe: "#4A3B45", sleeve: "#F6EFE2", sh: 66, hip: 84, hem: 34 },
  smith: { skin: "#8A5436", iris: "#3B2418", brow: "#22161A", top: "#4E6B8C", front: "#7A4A2C", leg: "#3B3148", shoe: "#2B2230", sleeve: "#8A5436", sh: 74, hip: 56, hem: 44 },
  inn: { skin: "#F0C3A0", iris: "#4B7A4E", brow: "#A9A4A0", top: "#F4EBDC", front: "#2F7A5E", leg: "#54425E", shoe: "#3A2A30", sleeve: "#F4EBDC", sh: 54, hip: 52, hem: 14 },
  sweep: { skin: "#B97F5C", iris: "#4A6B3E", brow: "#8F8892", top: "#5F7F6A", front: "#EAD9B4", leg: "#54425E", shoe: "#3B2A33", sleeve: "#5F7F6A", sh: 56, hip: 82, hem: 62 },
  market: { skin: "#F2B596", iris: "#7A4FA3", brow: "#B5522E", top: "#7A3F8F", front: "#F2C14A", leg: "#3E3560", shoe: "#231B33", sleeve: "#7A3F8F", sh: 74, hip: 82, hem: 22 },
  finch: { skin: "#EDBE9A", iris: "#3E7A5A", brow: "#2B2433", top: "#2E8A5C", front: "#F6EFE2", leg: "#F1E8D6", shoe: "#3A2A30", sleeve: "#2E8A5C", sh: 60, hip: 72, hem: 26 },
  duke: { skin: "#F2C4AC", iris: "#5B5F8E", brow: "#8E8794", top: "#8C2743", front: "#F2C14A", leg: "#F1E8D6", shoe: "#2B2033", sleeve: "#8C2743", sh: 66, hip: 96, hem: 76 },
  tam: { skin: "#A86E4C", iris: "#4A7A78", brow: "#F1EDE6", top: "#D9A02E", front: "#EDE6D6", leg: "#4E5A78", shoe: "#5A3A2A", sleeve: "#D9A02E", sh: 58, hip: 66, hem: 40 },
  thief: { skin: "#E8B48C", iris: "#5F8F6A", brow: "#B5622E", top: "#F1E8D6", front: "#33304E", leg: "#33304E", shoe: "#231F36", sleeve: "#F1E8D6", sh: 60, hip: 56, hem: 26 },
  tailor: { skin: "#C98F66", iris: "#6B4A2E", brow: "#2B2433", top: "#C2577E", front: "#F6EFE2", leg: "#3E3560", shoe: "#231B33", sleeve: "#F6EFE2", sh: 52, hip: 52, hem: 22 },
};

const Head: React.FC<{ who: Villager; feel: Feel; look: number; talk?: boolean; seed: number }> = ({ who, feel, look, talk, seed }) => {
  const k = KIT[who];
  const lx = look * 10;
  const eyes = <>{([-1, 1] as const).map((s) => <Eye key={s} x={s * 29} y={-4} side={s} feel={feel} look={look} skin={k.skin} iris={k.iris} brow={k.brow} bw={who === "inn" ? 9 : 11} seed={seed} />)}</>;
  const nose = (r: number) => <><circle cx={lx * 0.5} cy={22} r={r} fill={dark(k.skin, 0.16)} /><circle cx={lx * 0.5 - r * 0.3} cy={22 - r * 0.35} r={r * 0.3} fill="#fff" opacity={0.35} /></>;
  if (who === "baker")
    return (
      <g>
        <path d="M-80 -30Q-94 20 -70 40V-40ZM80 -30Q94 20 70 40V-40Z" fill={k.brow} />
        <Skull skin={k.skin} />
        <g transform={`translate(${lx} 0)`}><Cheeks y={30} x={50} /><Cheeks y={30} x={50} />{eyes}<g transform="translate(0 56)"><Mouth y={2} feel={feel} talk={talk} s={0.8} seed={seed} /></g>
          <Paper d="M0 32Q-24 22 -46 38Q-60 50 -74 38Q-64 66 -34 60Q-10 56 0 44Q10 56 34 60Q64 66 74 38Q60 50 46 38Q24 22 0 32Z" fill={k.brow} lift={4} dir={1} />{nose(14)}</g>
        <g transform="translate(0 -14) rotate(-4)"><Paper d="M-66 -52Q-116 -84 -92 -128Q-72 -160 -36 -146Q-6 -182 36 -150Q78 -164 94 -128Q112 -84 68 -52Z" fill="#FFFDF6" lift={6} dir={1} /><path d="M-34 -66Q-42 -104 -34 -130M4 -64V-136M40 -66Q48 -104 42 -128" stroke="#cfc6d6" strokeWidth={5} strokeLinecap="round" fill="none" /><Paper d="M-72 -74Q0 -56 72 -74V-38Q0 -20 -72 -38Z" fill="#F3EADB" lift={4} dir={1} /></g>
      </g>
    );
  if (who === "smith")
    return (
      <g>
        {[[-54, -92, 34], [0, -118, 42], [54, -92, 34]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i === 1 ? "#33232b" : "#22161A"} />)}
        <Skull skin={k.skin} />
        <g transform={`translate(${lx} 0)`}><Cheeks />{eyes}<path d="M-8 24Q0 32 10 23" stroke={dark(k.skin, 0.45)} strokeWidth={6} strokeLinecap="round" fill="none" /><Mouth y={50} feel={feel} talk={talk} seed={seed} /><path d="M38 24l22 -8M42 34l16 -6" stroke="#2b1a1c" strokeWidth={7} strokeLinecap="round" opacity={0.4} /></g>
        <Paper d="M-82 -28Q-84 -92 0 -92Q84 -92 82 -28Q40 -62 0 -62Q-40 -62 -82 -28Z" fill="#E09A2F" lift={5} dir={1} /><g fill="#FFF3D0" opacity={0.85}>{[-50, -22, 8, 38].map((x, i) => <circle key={x} cx={x} cy={-74 + Math.abs(i - 1.5) * 7} r={4.5} />)}</g>
        <path d="M78 -36l30 -14l-6 22zM78 -34l26 18l-22 6z" fill="#C07F1E" />
        <circle cx={-78} cy={26} r={6} fill="#E9B44C" /><circle cx={78} cy={26} r={6} fill="#E9B44C" />
      </g>
    );
  if (who === "sweep")
    return (
      <g>
        <Skull skin={k.skin} />
        <path d="M-78 -8Q-84 -66 -30 -70Q-6 -60 0 -44Q6 -60 30 -70Q84 -66 78 -8Q64 -44 34 -50Q14 -48 0 -36Q-14 -48 -34 -50Q-64 -44 -78 -8Z" fill="#BDB6C0" />
        <g transform={`translate(${lx} 0)`}><Cheeks y={30} x={48} /><Cheeks y={30} x={48} />{eyes}<path d="M-60 12l-10 -5M-61 19l-10 2M60 12l10 -5M61 19l10 2" stroke={dark(k.skin, 0.35)} strokeWidth={3.5} strokeLinecap="round" />{nose(12)}<Mouth y={51} feel={feel} talk={talk} s={0.88} seed={seed} /></g>
        <Paper d="M-86 34Q-108 -112 0 -114Q108 -112 86 34Q74 26 72 0Q74 -58 0 -66Q-74 -58 -72 0Q-74 26 -86 34Z" fill="#F0B84A" lift={6} dir={1} />
        <g fill="#C9642F" opacity={0.85}>{[[-74, -34], [-50, -78], [-8, -92], [38, -84], [72, -44], [-84, 4], [84, 0]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={6} />)}</g>
        <path d="M-22 82Q0 70 22 82L34 108L6 96L-20 112Z" fill="#D99A2E" />
      </g>
    );
  if (who === "market") {
    const low = feel === "sad" || feel === "worry", up = feel === "joy" || feel === "happy";
    const h = low ? 62 : up ? 142 : 116, c = "#5B2E70";
    return (
      <g>
        <path d="M-82 -40Q-104 -6 -88 40Q-74 58 -62 40V-44ZM82 -40Q104 -6 88 40Q74 58 62 40V-44Z" fill={k.brow} />
        <Skull skin={k.skin} />
        <g transform={`translate(${lx} 0)`}><Cheeks y={30} x={50} /><Cheeks y={30} x={50} /><Cheeks y={30} x={50} />{eyes}<Mouth y={62} feel={feel} talk={talk} s={0.95} seed={seed} />
          <path d={low ? "M0 38Q-30 32 -50 56Q-60 78 -52 88M0 38Q30 32 50 56Q60 78 52 88" : "M0 38Q-30 30 -52 44Q-76 48 -76 28Q-68 18 -60 26M0 38Q30 30 52 44Q76 48 76 28Q68 18 60 26"} stroke={k.brow} strokeWidth={15} strokeLinecap="round" fill="none" />{nose(16)}</g>
        <g transform={`translate(0 -56) rotate(${low ? 9 : -5})`}><Paper d={`M-62 0L${low ? -76 : -70} ${-h * 0.5}L-66 ${-h}Q0 ${-h - 16} 66 ${-h}L${low ? 54 : 70} ${-h * 0.5}L62 0Z`} fill={c} lift={6} dir={1} />{low ? <path d="M-72 -34Q0 -14 58 -32M-60 -50Q10 -36 60 -48" stroke={dark(c, 0.4)} strokeWidth={6} fill="none" /> : <path d={`M-50 -30L-54 ${-h + 14}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.2} />}
          <path d="M-64 -6L-68 -30Q0 -14 68 -30L64 -6Q0 8 -64 -6Z" fill="#F2C14A" /><Paper d="M-112 4Q0 -22 112 4Q100 24 0 18Q-100 24 -112 4Z" fill={c} lift={4} dir={1} /></g>
      </g>
    );
  }
  if (who === "finch")
    return (
      <g>
        <path d="M-78 -40Q-90 0 -74 26L-62 20V-44ZM78 -40Q90 0 74 26L62 20V-44Z" fill={k.brow} />
        <Skull skin={k.skin} />
        <g transform={`translate(${lx} 0)`}><Cheeks y={32} x={48} />{eyes}<circle cx={29} cy={-3} r={29} fill="#EAF6FF" fillOpacity={0.2} stroke="#E9B44C" strokeWidth={6} /><path d="M56 6Q70 60 52 98" stroke="#E9B44C" strokeWidth={4} fill="none" /><path d="M0 18L15 32Q4 38 -6 33Z" fill={dark(k.skin, 0.2)} />
          <path d="M0 42Q-24 34 -42 46Q-56 52 -58 36M0 42Q24 34 42 46Q56 52 58 36" stroke={k.brow} strokeWidth={8} strokeLinecap="round" fill="none" /><Mouth y={60} feel={feel} talk={talk} s={0.8} seed={seed} /></g>
        <g transform="translate(0 -50) rotate(-6)"><Paper d="M-86 -10Q-112 -74 0 -80Q112 -74 86 -10Q0 -30 -86 -10Z" fill="#FFFDF6" lift={6} dir={1} /><path d="M-86 -12Q0 -34 86 -12V10Q0 -10 -86 10Z" fill="#27385F" /><Paper d="M-70 8Q0 -14 78 8Q70 34 0 26Q-56 24 -70 8Z" fill="#1C2340" lift={4} dir={1} /><circle cy={-26} r={15} fill="#E9B44C" /><path d="M0 -36V-17M-7 -23Q0 -12 7 -23" stroke="#8A5A1E" strokeWidth={4} fill="none" strokeLinecap="round" /></g>
      </g>
    );
  if (who === "duke")
    return (
      <g>
        {([-1, 1] as const).map((d) => <g key={d} fill="#E9E4EA">{[[-6, 30], [18, 33], [46, 31], [72, 25]].map(([y, r]) => <circle key={y} cx={d * 82} cy={y} r={r} />)}<g fill="none" stroke="#C6BECC" strokeWidth={5}>{[-2, 24, 50].map((y) => <path key={y} d={`M${d * 70} ${y}q${d * 14} -16 ${d * 28} 0`} />)}</g></g>)}
        <Skull skin={k.skin} />
        <path d="M-80 -14Q-88 -92 0 -94Q88 -92 80 -14Q58 -58 0 -60Q-58 -58 -80 -14Z" fill="#E9E4EA" />
        <g transform={`translate(${lx} 0)`}><Cheeks y={32} x={48} /><Cheeks y={32} x={48} />{eyes}<path d="M-2 6Q-8 30 -14 32Q2 42 14 32Q6 24 6 6Z" fill={dark(k.skin, 0.18)} /><Mouth y={56} feel={feel} talk={talk} s={0.72} seed={seed} /><path d="M0 40Q-20 34 -38 46M0 40Q20 34 38 46" stroke={k.brow} strokeWidth={9} strokeLinecap="round" fill="none" /><path d="M-13 74Q0 84 13 74L2 116Z" fill={k.brow} /></g>
        <g transform="translate(0 -76) rotate(5)"><Paper d="M-50 6L-60 -52L-30 -22L0 -66L30 -22L60 -52L50 6Q0 18 -50 6Z" fill="#E9B44C" lift={5} dir={1} />{[[-60, -54], [0, -68], [60, -54]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={8} fill="#D2402F" />)}<circle cy={-14} r={9} fill="#4F8FA8" /></g>
      </g>
    );
  if (who === "thief")
    return (
      <g>
        <path d="M-78 -10Q-92 30 -70 46L-60 -20ZM78 -10Q92 30 70 46L60 -20Z" fill={k.brow} />
        <Skull skin={k.skin} />
        <path d="M-66 26Q-60 74 0 80Q60 74 66 26Q40 44 0 44Q-40 44 -66 26Z" fill={k.brow} opacity={0.28} />
        <g transform={`translate(${lx} 0)`}><Cheeks y={34} x={48} /><path d="M-78 -26Q-40 -40 0 -22Q40 -40 78 -26L76 12Q46 30 14 12Q0 4 -14 12Q-46 30 -76 12Z" fill="#33304E" />{eyes}<Mouth y={56} feel={feel} talk={talk} s={0.9} seed={seed} />{nose(12)}</g>
        <g transform="translate(0 -44) rotate(4)"><Paper d="M-80 0Q-90 -80 0 -88Q90 -80 80 0Z" fill="#33304E" lift={6} dir={1} /><path d="M-60 -8Q-64 -50 -30 -70M0 -10V-80M60 -8Q64 -50 30 -70" stroke="#454266" strokeWidth={6} fill="none" /><Paper d="M-86 -14Q0 -32 86 -14V12Q0 -6 -86 12Z" fill="#454266" lift={4} dir={1} /></g>
      </g>
    );
  if (who === "tailor")
    return (
      <g>
        <Skull skin={k.skin} />
        <Paper d="M-80 -6Q-92 -84 -20 -96Q70 -110 82 -10Q70 -56 30 -58Q-40 -50 -58 -58Q-76 -40 -80 -6Z" fill={k.brow} lift={5} dir={1} /><path d="M-20 -96Q-40 -124 -8 -126Q22 -122 8 -98Z" fill={k.brow} />
        <g transform={`translate(${lx} 0)`}><Cheeks />{eyes}<g fill="none" stroke="#E9B44C" strokeWidth={6}><circle cx={-29} cy={-4} r={25} /><circle cx={29} cy={-4} r={25} /><path d="M-4 -4H4" /></g><path d="M0 40Q-24 30 -40 44Q-50 42 -48 32M0 40Q24 30 40 44Q50 42 48 32" stroke={k.brow} strokeWidth={8} fill="none" strokeLinecap="round" /><Mouth y={56} feel={feel} talk={talk} s={0.8} seed={seed} />{nose(13)}</g>
      </g>
    );
  if (who === "tam")
    return (
      <g>
        <Skull skin={k.skin} />
        <g transform={`translate(${lx} 0)`}><Cheeks y={30} x={48} />{eyes}<path d="M-60 12l-11 -5M-61 19l-11 2M60 12l11 -5M61 19l11 2" stroke={dark(k.skin, 0.35)} strokeWidth={3.5} strokeLinecap="round" /></g>
        <path d="M-79 0Q-82 62 -44 88Q0 108 44 88Q82 62 79 0Q68 34 40 40Q0 26 -40 40Q-68 34 -79 0Z" fill="#F1EDE6" /><path d="M-56 52l4 14M-32 66l4 14M-6 78v13M22 72l-3 13M48 56l-6 12" stroke="#C9C2B8" strokeWidth={5} strokeLinecap="round" />
        <g transform={`translate(${lx} 0)`}><path d="M0 38Q26 34 30 50Q22 70 0 70Q-22 70 -30 50Q-26 34 0 38Z" fill={k.skin} /><Mouth y={54} feel={feel} talk={talk} s={0.8} seed={seed} />{nose(14)}</g>
        <g transform="translate(0 -44) rotate(-5)"><Paper d="M-80 0Q-92 -84 -14 -92Q88 -92 80 0Z" fill="#1F7F86" lift={6} dir={1} /><g stroke="#17626A" strokeWidth={6} fill="none">{[-48, -16, 16, 48].map((x) => <path key={x} d={`M${x} -10Q${x * 0.9} -50 ${x * 0.5} -80`} />)}</g><Paper d={`M-86 -16Q0 -34 86 -16V12Q0 -6 -86 12Z`} fill="#2B9AA0" lift={4} dir={1} /><circle cx={-6} cy={-98} r={18} fill="#F2C14A" /></g>
      </g>
    );
  return (
    <g>
      <path d="M-78 -44Q-112 -30 -96 22Q-88 42 -66 40ZM78 -44Q112 -30 96 22Q88 42 66 40Z" fill="#CFCBC6" />
      <Skull skin={k.skin} />
      <path d="M-46 -74Q-10 -92 34 -78" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.35} />
      <g transform={`translate(${lx} 0)`}><Cheeks />{eyes}
        <g fill="#EAF6FF" fillOpacity={0.18} stroke="#C98B30" strokeWidth={5.5}><circle cx={-30} cy={-2} r={27} /><circle cx={30} cy={-2} r={27} /></g><path d="M-3 -4Q0 -8 3 -4M-57 -6L-76 -12M57 -6L76 -12" stroke="#C98B30" strokeWidth={5.5} fill="none" />
        {nose(12)}<Mouth y={52} feel={feel} talk={talk} s={0.9} seed={seed} /></g>
    </g>
  );
};

export const Folk: React.FC<{ who: Villager; x?: number; y?: number; s?: number; flip?: boolean; feel?: Feel; look?: number; talk?: boolean; pose?: Stance; holdL?: React.ReactNode; holdR?: React.ReactNode; shadow?: boolean }> = ({ who, x = 0, y = 0, s = 1, flip, feel = "calm", look = 0, talk, pose = {}, holdL, holdR, shadow = true }) => {
  const f = useCurrentFrame();
  const k = KIT[who];
  const seed = Math.floor(rnd(who, 0, 60));
  const w = pose.walk ? Math.sin((f / 30) * pose.walk * Math.PI * 2) : 0;
  const hy = -112, sy = -236 + osc(f + seed, 90, 1.8);
  const arm = (d: 1 | -1): P2[] => {
    const [a, b] = (d < 0 ? pose.l : pose.r) ?? [18, 6];
    const sw = pose.walk ? -d * w * 24 : osc(f + seed, 70, 2);
    const p0: P2 = [d * (k.sh - 10), sy + 16];
    const e = seg(p0[0], p0[1], d * a + sw, 60);
    return [p0, e, seg(e[0], e[1], d * (a + b) + sw, 54)];
  };
  const drawArm = (d: 1 | -1, held: React.ReactNode) => {
    const A = arm(d);
    return (
      <g>
        {held ? <g transform={`translate(${A[2][0]} ${A[2][1]})`}>{held}</g> : null}
        <Tube p={A} w={who === "smith" ? 40 : 32} c={k.sleeve} />
        {who === "smith" ? <circle cx={A[0][0]} cy={A[0][1]} r={25} fill={k.top} /> : null}
        <circle cx={A[2][0]} cy={A[2][1]} r={who === "smith" ? 20 : 17} fill={k.skin} /><path d="M-13 -5Q-22 -14 -14 -20Q-5 -20 -5 -10Z" fill={k.skin} transform={`translate(${A[2][0]} ${A[2][1]}) scale(${d} 1)`} />
      </g>
    );
  };
  const torso = `M${-k.sh} ${sy + 8}Q${-k.sh + 16} ${sy - 22} 0 ${sy - 22}Q${k.sh - 16} ${sy - 22} ${k.sh} ${sy + 8}L${k.hip} ${hy + k.hem}Q0 ${hy + k.hem + 16} ${-k.hip} ${hy + k.hem}Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {shadow ? <Shadow rx={84} o={0.14} /> : null}
      <g transform={`rotate(${pose.lean ?? 0}) translate(0 ${-Math.abs(w) * 7})`}>
        {([-1, 1] as const).map((d) => {
          const a = d * w * 28;
          const kn = seg(d * 24, hy + 6, a, 52), an = seg(kn[0], kn[1], a, 46);
          return <g key={d}><Tube p={[[d * 24, hy + 6], kn, an]} w={36} c={k.leg} /><path d="M-22 12Q-24 -12 0 -13Q30 -11 38 8Q39 17 30 17H-15Q-22 17 -22 12Z" fill={k.shoe} transform={`translate(${an[0]} ${an[1] - 4})`} /></g>;
        })}
        {drawArm(-1, holdL)}
        <rect x={-18} y={sy - 40} width={36} height={40} fill={dark(k.skin, 0.2)} />
        <Paper d={torso} fill={k.top} lift={6} dir={1} />
        {who === "baker" ? (
          <><path d={`M-40 ${sy + 30}Q0 ${sy + 44} 40 ${sy + 30}L64 ${hy + 30}Q0 ${hy + 44} -64 ${hy + 30}Z`} fill={k.front} /><path d={`M-76 ${hy - 12}Q0 ${hy + 6} 76 ${hy - 12}`} stroke="#C96F4A" strokeWidth={9} fill="none" /><path d={`M-36 ${sy - 14}Q0 ${sy + 16} 36 ${sy - 14}L20 ${sy + 20}L0 ${sy + 8}L-20 ${sy + 20}Z`} fill="#C96F4A" />{range(5).map((i) => <circle key={i} cx={-28 + i * 14} cy={hy + 6 + (i % 2) * 9} r={4} fill="#EDE3D3" />)}</>
        ) : who === "smith" ? (
          <><path d={`M-36 ${sy + 18}H36L50 ${hy + 42}Q0 ${hy + 56} -50 ${hy + 42}Z`} fill={k.front} /><path d={`M-36 ${sy + 18}L-46 ${sy - 14}M36 ${sy + 18}L46 ${sy - 14}`} stroke={dark(k.front, 0.2)} strokeWidth={10} /><path d={`M-24 ${hy - 16}h48v30h-48z`} fill={dark(k.front, 0.22)} /><circle cx={-36} cy={sy + 24} r={5} fill="#E9B44C" /><circle cx={36} cy={sy + 24} r={5} fill="#E9B44C" /></>
        ) : who === "sweep" ? (
          <><path d={`M-34 ${sy + 34}H34L58 ${hy + 48}Q0 ${hy + 62} -58 ${hy + 48}Z`} fill={k.front} /><path d={`M-62 ${sy + 70}Q0 ${sy + 86} 62 ${sy + 70}`} stroke="#8C5A3A" strokeWidth={9} fill="none" /><path d={`M8 ${hy - 6}h34v30h-34z`} fill="#C9853A" /><path d={`M-26 ${sy - 16}L0 ${sy + 10}L26 ${sy - 16}`} stroke="#EAD9B4" strokeWidth={9} fill="none" strokeLinejoin="round" /></>
        ) : who === "market" ? (
          <><path d={`M-40 ${sy - 14}L0 ${sy + 8}L40 ${sy - 14}L56 ${hy + 24}Q0 ${hy + 40} -56 ${hy + 24}Z`} fill={k.front} /><g stroke="#C9622E" strokeWidth={9}>{[-30, -10, 10, 30].map((x) => <path key={x} d={`M${x} ${sy + 12}L${x * 1.3} ${hy + 30}`} />)}</g><path d={`M-56 ${sy - 6}L-24 ${sy + 60}L-40 ${sy + 14}ZM56 ${sy - 6}L24 ${sy + 60}L40 ${sy + 14}Z`} fill={light(k.top, 0.18)} /><path d={`M0 ${sy + 4}l-40 -20v42zM0 ${sy + 4}l40 -20v42z`} fill="#D2402F" /><circle cy={sy + 4} r={9} fill={dark("#D2402F", 0.2)} /><path d={`M6 ${hy - 14}Q30 ${hy + 8} 52 ${hy - 10}`} stroke="#E9B44C" strokeWidth={5} fill="none" /></>
        ) : who === "duke" ? (
          <><path d={`M-20 ${sy + 16}H20L34 ${hy + 86}Q0 ${hy + 94} -34 ${hy + 86}Z`} fill={k.front} />{range(4).map((i) => <path key={i} d={`M0 ${sy + 60 + i * 36}l12 14l-12 14l-12 -14z`} fill="#C9862E" />)}<path d={`M-34 ${sy + 20}L-54 ${hy + 84}M34 ${sy + 20}L54 ${hy + 84}`} stroke="#FFF8EE" strokeWidth={22} strokeLinecap="round" /><path d={`M-78 ${sy + 16}Q-62 ${sy - 26} 0 ${sy - 24}Q62 ${sy - 26} 78 ${sy + 16}Q46 ${sy + 48} 0 ${sy + 42}Q-46 ${sy + 48} -78 ${sy + 16}Z`} fill="#FFF8EE" /><g fill="#33263B">{[[-52, 14], [-24, 24], [8, 22], [40, 18], [-38, -4], [32, -4]].map(([x, y]) => <path key={x} d={`M${x} ${sy + y}q5 8 0 18q-5 -10 0 -18z`} />)}</g><circle cy={sy + 44} r={13} fill="#E9B44C" /><circle cy={sy + 44} r={6} fill="#D2402F" /></>
        ) : who === "thief" ? (
          <>{range(5).map((i) => <path key={i} d={`M${-k.sh + 5} ${sy + 14 + i * 27}Q0 ${sy + 26 + i * 27} ${k.sh - 5} ${sy + 14 + i * 27}`} stroke={k.front} strokeWidth={13} fill="none" />)}<path d={`M-34 ${sy - 14}Q0 ${sy + 14} 34 ${sy - 14}L18 ${sy + 24}L0 ${sy + 12}L-18 ${sy + 24}Z`} fill="#5F8F6A" /></>
        ) : who === "tailor" ? (
          <><path d={`M-22 ${sy - 18}L0 ${sy + 34}L22 ${sy - 18}Z`} fill={k.front} />{range(3).map((i) => <circle key={i} cy={sy + 54 + i * 22} r={5} fill="#E9B44C" />)}<path d={`M-34 ${sy - 14}Q-44 ${sy + 40} -36 ${hy + 4}M34 ${sy - 14}Q46 ${sy + 30} 38 ${hy - 26}`} stroke="#F2C14A" strokeWidth={15} fill="none" strokeLinecap="round" />{range(6).map((i) => <path key={i} d={`M${-44 + (i > 3 ? 1 : 0)} ${sy + 6 + i * 20}h10M${34} ${sy + 4 + i * 14}h10`} stroke="#3E2350" strokeWidth={3} />)}<circle cx={-18} cy={sy + 60} r={11} fill="#D2402F" /><path d={`M-22 ${sy + 54}l-6 -12M-16 ${sy + 52}l3 -13`} stroke="#fff" strokeWidth={3} /></>
        ) : who === "tam" ? (
          <><path d={`M-30 ${sy - 18}L-24 ${hy + 44}Q0 ${hy + 52} 24 ${hy + 44}L30 ${sy - 18}Z`} fill={k.front} />{range(5).map((i) => <path key={i} d={`M-28 ${sy + 16 + i * 30}H28`} stroke="#3E6E96" strokeWidth={11} />)}<path d={`M28 ${hy - 6}h30v30h-32z`} fill="#C8653D" /><path d={`M-56 ${sy + 62}h26v26h-28z`} fill="#5F8F6A" /><path d={`M-60 ${sy + 66}l34 4M-58 ${sy + 82}l32 2`} stroke="#FFF3DC" strokeWidth={3} strokeDasharray="6 5" /></>
        ) : who === "finch" ? (
          <><path d={`M-26 ${sy - 18}L0 ${sy + 8}L26 ${sy - 18}L34 ${hy + 34}Q0 ${hy + 42} -34 ${hy + 34}Z`} fill={k.front} /><path d={`M-54 ${sy - 6}L-20 ${sy + 66}L-42 ${sy + 18}ZM54 ${sy - 6}L20 ${sy + 66}L42 ${sy + 18}Z`} fill={light(k.top, 0.25)} />{range(3).map((i) => <g key={i} fill="#E9B44C"><circle cx={-46} cy={sy + 60 + i * 26} r={6} /><circle cx={46} cy={sy + 60 + i * 26} r={6} /></g>)}<path d={`M0 ${sy - 6}l-26 -12l6 34l20 -12l20 12l6 -34z`} fill="#F2C14A" /></>
        ) : (
          <><path d={`M${-k.sh} ${sy + 8}Q-44 ${sy - 14} -24 ${sy - 20}L0 ${sy + 44}L24 ${sy - 20}Q44 ${sy - 14} ${k.sh} ${sy + 8}L${k.hip} ${hy + 14}Q0 ${hy + 30} ${-k.hip} ${hy + 14}Z`} fill={k.front} />{range(3).map((i) => <circle key={i} cy={sy + 62 + i * 20} r={5} fill="#E9B44C" />)}<path d={`M0 ${sy - 4}l-22 -13v26zM0 ${sy - 4}l22 -13v26z`} fill="#8E5BA6" /><g transform={`translate(38 ${hy + 14}) rotate(${osc(f, 40, 6)})`} stroke="#E9B44C" strokeWidth={5} fill="none"><circle r={9} /><path d="M-3 9L-8 34h7M4 9L10 30h-7" /></g></>
        )}
        <path d={`M${k.sh} ${sy + 8}L${k.hip} ${hy + k.hem}Q${k.hip * 0.6} ${hy + k.hem + 9} 16 ${hy + k.hem + 14}Q${k.hip * 0.7} ${sy + 60} 28 ${sy - 18}Z`} fill={dark(light(k.front, 0.1), 0.5)} opacity={0.18} />
        <g transform={`translate(${look * 3} ${sy - 92}) rotate(${osc(f + seed, 110, 1.6)})`}><Head who={who} feel={feel} look={look} talk={talk} seed={seed} /></g>
        {drawArm(1, holdR)}
      </g>
    </g>
  );
};
