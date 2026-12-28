import { useCurrentFrame } from "remotion";
import { AbsoluteFill } from "remotion";
import { Paper, R, at, dark, light, mix, osc, range, rnd, rr } from "./lib";
import { Beam, Glow } from "./light";

/** Lantern Bay, the harbour town where Ezra's stories happen. */
export const Crate: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = "#B98046" }) => (
  <g transform={at(x, y, s, r)}><Paper d={rr(-50, -90, 100, 90, 5)} fill={c} lift={5} dir={1} /><path d="M-50 -66H50M-50 -24H50M-38 -66L38 -24" stroke={dark(c, 0.3)} strokeWidth={6} /></g>
);
export const Boat: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; sail?: string; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, c = "#A5432F", sail, children }) => (
  <g transform={at(x, y, s, r)}>
    {sail ? <><rect x={-6} y={-360} width={12} height={320} fill="#6b432a" /><Paper d="M12 -350Q130 -220 120 -90L12 -80Z" fill={sail} lift={6} dir={1} /><Paper d="M-12 -330Q-90 -210 -100 -96L-12 -84Z" fill={dark(sail, 0.12)} lift={6} dir={1} /></> : null}
    {children}
    <Paper d="M-250 -60Q0 -24 250 -70Q226 40 150 62H-150Q-226 44 -250 -60Z" fill={c} lift={8} dir={1} /><path d="M-246 -44Q0 -8 246 -54" stroke={light(c, 0.6)} strokeWidth={12} fill="none" /><path d="M-220 6Q0 30 218 0" stroke={dark(c, 0.35)} strokeWidth={5} fill="none" opacity={0.6} />
  </g>
);
/** Height of the sea at x. `a` is the wave height, `sharp` 0 (swell) to 1 (peaked storm waves). */
export const seaY = (x: number, f: number, a: number, k = 0, sharp = 0) => {
  const p = x / 300 + f / 26 + k * 1.7;
  const swell = Math.sin(p) + 0.4 * Math.sin(x / 131 - f / 21 + k);
  const peak = 1.3 - 2.4 * Math.abs(Math.sin(p / 2)) + 0.35 * Math.sin(x / 90 - f / 15 + k);
  return -a * (swell * (1 - sharp) + peak * sharp);
};
/** Layers of water. Give each `from`/`to` layer range its own <L> to put a boat between them. */
export const Water: React.FC<{ y: number; a?: number; sharp?: number; c?: [string, string]; crest?: string; n?: number; gap?: number; k0?: number }> = ({ y, a = 8, sharp = 0, c = ["#3C7F9A", "#1D3A5C"], crest = "#BFE3EE", n = 4, gap = 52, k0 = 0 }) => {
  const f = useCurrentFrame();
  return (
    <>
      {range(n).map((i) => {
        const k = k0 + i, yy = y + i * gap + i * i * 5, amp = a * (1 + i * 0.22);
        const pts = range(76).map((q) => { const x = -500 + q * 40; return `${x} ${(yy + seaY(x, f, amp, k, sharp)).toFixed(1)}`; });
        const col = mix(c[0], c[1], n > 1 ? i / (n - 1) : 0);
        return (
          <g key={k}>
            <Paper d={`M-500 1700L${pts.join("L")}L2500 1700Z`} fill={col} lift={9} edge={0} />
            <path d={`M${pts.join("L")}`} stroke={crest} strokeWidth={3 + sharp * 5} fill="none" opacity={0.35 + sharp * 0.3} strokeLinejoin="round" />
            <g fill={crest} opacity={0.3}>{range(9).map((j) => { const x = rnd(`wx${k}${j}`, -300, 2200) + osc(f, 160, 30, j / 4); return <rect key={j} x={x} y={yy + seaY(x, f, amp, k, sharp) + rnd(`wy${k}${j}`, 16, 44)} width={rnd(`wl${k}${j}`, 34, 120)} height={4} rx={2} />; })}</g>
          </g>
        );
      })}
    </>
  );
};
/** Light lying on the water under a moon or a lamp. */
export const Shine: React.FC<{ x: number; y: number; c?: string; n?: number; w?: number }> = ({ x, y, c = "#FFE9B8", n = 15, w = 130 }) => {
  const f = useCurrentFrame();
  return <g fill={c}>{range(n).map((i) => { const q = w * (0.35 + i / n) * (1 + osc(f, 40 + i * 3, 0.28, i / 3)); return <rect key={i} x={x - q + osc(f, 70, 12, i / 4)} y={y + i * 21} width={q * 2} height={7} rx={3.5} opacity={0.55 * (1 - i / n) + 0.08} />; })}</g>;
};
export const Bolt: React.FC<{ x: number; y: number; s?: number; o: number }> = ({ x, y, s = 1, o }) =>
  o > 0.02 ? <g transform={at(x, y, s)} opacity={o}><path d="M20 -160L-46 90L14 74L-60 300L-6 282L-90 540L96 214L34 230L112 40L52 58L96 -160Z" fill="#FFF6CE" /><path d="M34 230L120 330L104 336L190 450" stroke="#FFF6CE" strokeWidth={10} fill="none" /></g> : null;
export const Lighthouse: React.FC<{ x: number; y: number; s?: number; lit?: number; a?: number; door?: number }> = ({ x, y, s = 1, lit = 1, a, door = 0 }) => {
  const f = useCurrentFrame();
  const turn = a ?? osc(f, 260, 26) + 176;
  return (
    <g transform={at(x, y, s)}>
      {lit ? <Beam x={0} y={-616} a={turn} o={0.55 * lit} /> : null}
      <Paper d="M-190 20Q-150 -50 -90 -44Q0 -78 96 -42Q160 -44 196 20Z" fill="#3D3F57" lift={10} />
      <Paper d="M-92 -30L-58 -560H58L92 -30Z" fill="#F4E9D6" lift={12} dir={1} />
      {[0, 1, 2].map((i) => { const t = 0.12 + i * 0.32, b = t + 0.16, wx = (q: number) => 58 + 34 * q; return <path key={i} d={`M${-wx(t)} ${-560 + 530 * t}H${wx(t)}L${wx(b)} ${-560 + 530 * b}H${-wx(b)}Z`} fill="#D2402F" />; })}
      <path d="M20 -560H58L92 -30H42Z" fill="#1a1030" opacity={0.2} />
      {[-440, -270].map((q) => <g key={q}><rect x={-15} y={q} width={30} height={46} rx={15} fill={lit ? "#FFD98A" : "#26304f"} /></g>)}
      <Paper d="M-36 -30V-112Q-36 -146 0 -146Q36 -146 36 -112V-30Z" fill={mix("#5B3A28", "#FFD98A", door)} lift={4} />{door ? null : <circle cx={20} cy={-84} r={5} fill="#E9B44C" />}
      <Paper d={rr(-84, -580, 168, 22, 6)} fill="#2B2F4C" lift={5} dir={1} /><path d="M-78 -580V-608M-39 -580V-608M39 -580V-608M78 -580V-608M-80 -606H80" stroke="#2B2F4C" strokeWidth={6} />
      <rect x={-42} y={-652} width={84} height={72} fill={lit ? "#FFE9A8" : "#3a456a"} /><path d="M-42 -652V-580M-14 -652V-580M14 -652V-580M42 -652V-580" stroke="#2B2F4C" strokeWidth={6} />
      <Paper d="M-58 -650Q-40 -706 0 -712Q40 -706 58 -650Z" fill="#D2402F" lift={6} dir={1} /><circle cy={-718} r={9} fill="#2B2F4C" />
      {lit ? <Glow x={0} y={-616} r={260} c="#FFD98A" o={0.75 * lit} /> : null}
    </g>
  );
};
/** The row of harbour houses. `lit` is how many windows glow. */
export const Town: React.FC<{ y: number; c?: string; lit?: number; seed?: string; s?: number; x?: number; n?: number }> = ({ y, c = "#5C4A7E", lit = 0.6, seed = "bay", s = 1, x = -200, n = 15 }) => (
  <g transform={at(x, y, s)}>
    {range(n).map((i) => {
      const w = rnd(seed + "w" + i, 120, 175), h = rnd(seed + "h" + i, 170, 330), px = i * 152;
      const wall = mix(c, ["#D98A6A", "#8FA6C8", "#E0B878", "#A77BA8"][i % 4], 0.42), roof = dark(mix(c, "#B5533C", 0.35), 0.25);
      return (
        <g key={i} transform={`translate(${px} 0)`}>
          <Paper d={`M0 40V${-h}H${w}V40Z`} fill={wall} lift={9} /><rect x={w * 0.66} y={-h} width={w * 0.34} height={h + 40} fill="#1a1030" opacity={0.14} />
          <Paper d={i % 3 ? `M-14 ${-h + 6}L${w / 2} ${-h - 86}L${w + 14} ${-h + 6}Z` : `M-10 ${-h + 6}L10 ${-h - 60}H${w - 10}L${w + 10} ${-h + 6}Z`} fill={roof} lift={7} dir={1} /><rect x={w * 0.7} y={-h - 82} width={20} height={50} fill={dark(roof, 0.2)} />
          {range(Math.floor(h / 78)).map((r) => [0.2, 0.6].map((q) => { const on = rnd(`${seed}l${i}${r}${q}`) < lit; return <g key={`${r}${q}`}><rect x={w * q} y={-h + 26 + r * 74} width={30} height={42} rx={4} fill={on ? "#FFD98A" : dark(wall, 0.45)} /><path d={`M${w * q + 15} ${-h + 26 + r * 74}v42M${w * q} ${-h + 46 + r * 74}h30`} stroke={dark(wall, 0.3)} strokeWidth={3.5} /></g>; }))}
        </g>
      );
    })}
  </g>
);
export const Quay: React.FC<{ y: number; x0?: number; x1?: number; c?: string }> = ({ y, x0 = -500, x1 = 2500, c = "#6B5470" }) => (
  <g>
    <Paper d={`M${x0} ${y}H${x1}V1700H${x0}Z`} fill={c} lift={12} />
    <rect x={x0} y={y} width={x1 - x0} height={26} fill={light(c, 0.3)} />
    <g fill={dark(c, 0.22)} opacity={0.6}>{range(34).map((i) => <rect key={i} x={x0 + ((i * 97 + (Math.floor(i / 12) % 2) * 50) % (x1 - x0 - 90))} y={y + 46 + (i % 5) * 52} width={78} height={34} rx={6} />)}</g>
  </g>
);
/** Street lamp, lit from 0 to 1. */
export const Lamp: React.FC<{ x: number; y: number; s?: number; lit: number }> = ({ x, y, s = 1, lit }) => (
  <g transform={at(x, y, s)}>
    <rect x={-8} y={-330} width={16} height={330} rx={5} fill="#262844" /><path d="M-26 0H26L16 -30H-16ZM-30 -330H30" fill="#262844" stroke="#262844" strokeWidth={9} />
    <path d="M-28 -334L-38 -408H38L28 -334Z" fill={mix("#47507a", "#FFE3A0", lit)} /><path d="M-46 -406Q0 -462 46 -406Z" fill="#262844" /><path d="M0 -408V-334" stroke="#262844" strokeWidth={5} />
    {lit > 0.02 ? <Glow x={0} y={-370} r={290} o={0.8 * lit} flicker /> : null}
  </g>
);
export const Chest: React.FC<{ x: number; y: number; s?: number; open?: number; gold?: number }> = ({ x, y, s = 1, open = 0, gold = 1 }) => (
  <g transform={at(x, y, s)}>
    <g transform={`translate(0 -96) rotate(${-open * 58} -92 0)`}><Paper d="M-92 0Q-92 -50 0 -50Q92 -50 92 0Z" fill="#8A5230" lift={6} dir={1} /><path d="M-66 -40V0M66 -40V0" stroke="#E9B44C" strokeWidth={9} /></g>
    {open > 0.2 ? <><path d="M-84 -92H84V-70H-84Z" fill="#3a2018" />{gold > 0.03 ? <path d={`M-80 -84Q-40 ${-84 - 46 * gold} 0 ${-84 - 40 * gold}Q44 ${-84 - 52 * gold} 80 -84Z`} fill="#F2B632" /> : null}</> : null}
    <Paper d="M-92 0V-94H92V0Z" fill="#9C5F35" lift={7} dir={1} /><path d="M-66 -94V0M66 -94V0M-92 -84H92" stroke="#E9B44C" strokeWidth={9} /><rect x={-17} y={-96} width={34} height={38} rx={6} fill="#E9B44C" /><circle cy={-78} r={6} fill="#5B3A28" />
  </g>
);
export const Gull: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  const w = Math.sin((f + seed * 9) / 5) * 16;
  return <g transform={at(x, y, s)}><path d={`M-62 ${-18 - w}Q-30 ${-30 - w * 0.4} 0 0Q30 ${-30 - w * 0.4} 62 ${-18 - w}Q32 ${-10 - w * 0.2} 4 14Q-32 ${-10 - w * 0.2} -62 ${-18 - w}Z`} fill="#FFFDF6" /><path d={`M46 ${-20 - w * 0.8}L62 ${-18 - w}L50 ${-13 - w * 0.6}ZM-46 ${-20 - w * 0.8}L-62 ${-18 - w}L-50 ${-13 - w * 0.6}Z`} fill="#4a4a63" /></g>;
};
/** Rows of books on a wall. */
export const Shelves: React.FC<{ x: number; y: number; w: number; rows: number; seed?: string; wood?: string }> = ({ x, y, w, rows, seed = "sh", wood = "#5A3A33" }) => (
  <g transform={`translate(${x} ${y})`}>
    <Paper d={rr(-16, -20, w + 32, rows * 150 + 36, 10)} fill={wood} lift={12} dir={1} /><rect width={w} height={rows * 150} fill={dark(wood, 0.45)} />
    {range(rows).map((r) => {
      const books: React.ReactNode[] = [];
      let px = 8, i = 0;
      while (px < w - 40) {
        const bw = rnd(`${seed}w${r}${i}`, 20, 44), bh = rnd(`${seed}h${r}${i}`, 82, 126), tilt = rnd(`${seed}t${r}${i}`) > 0.9 ? 8 : 0;
        const c = ["#C8553D", "#3F7D8C", "#E0A83E", "#6B4E8E", "#4E8B6B", "#C97B9A", "#EADBBE", "#27547A"][Math.floor(rnd(`${seed}c${r}${i}`, 0, 8))];
        books.push(<g key={i} transform={`translate(${px} ${r * 150 + 140}) rotate(${tilt})`}><rect y={-bh} width={bw - 3} height={bh} rx={3} fill={c} /><rect x={bw - 10} y={-bh} width={7} height={bh} fill="#1a1030" opacity={0.2} /><path d={`M4 ${-bh + 16}H${bw - 8}M4 ${-20}H${bw - 8}`} stroke="#FFE9B8" strokeWidth={4} opacity={0.65} /></g>);
        px += bw + (tilt ? 14 : 0); i++;
      }
      return <g key={r}>{books}<rect x={-8} y={r * 150 + 138} width={w + 16} height={14} fill={light(wood, 0.12)} /></g>;
    })}
  </g>
);
export const Fireplace: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const flame = (k: number, w: number, h: number, c: string) => <path d={`M${-w} 0Q${-w * 1.2} ${-h * 0.5} ${-w * 0.3 + osc(f, 17, 9, k)} ${-h * (0.72 + osc(f, 11, 0.07, k))}Q${-w * 0.1} ${-h * 0.5} ${osc(f, 19, 12, k)} ${-h * (1 + osc(f, 13, 0.1, k))}Q${w * 0.5} ${-h * 0.6} ${w * 0.55 + osc(f, 15, 8, k)} ${-h * 0.62}Q${w * 1.25} ${-h * 0.35} ${w} 0Z`} fill={c} />;
  return (
    <g transform={at(x, y, s)}>
      <Paper d="M-210 0V-330H210V0Z" fill="#6D5A66" lift={12} dir={1} />
      <g fill="#5a4855">{range(22).map((i) => <rect key={i} x={-200 + (i % 6) * 68 + (Math.floor(i / 6) % 2) * 26} y={-316 + Math.floor(i / 6) * 84} width={58} height={34} rx={7} opacity={0.7} />)}</g>
      <path d="M-138 0V-170Q-138 -236 0 -236Q138 -236 138 -170V0Z" fill="#241527" /><Paper d={rr(-240, -362, 480, 42, 8)} fill="#7A4A34" lift={8} dir={1} />
      <Glow x={0} y={-80} r={210} c="#FF9A3C" o={0.7} flicker />
      <g transform="translate(0 -22)">{flame(0, 78, 170, "#E8582A")}{flame(0.3, 54, 124, "#F6962E")}{flame(0.6, 30, 78, "#FFE07A")}</g>
      <g stroke="#4a2c20" strokeWidth={26} strokeLinecap="round"><path d="M-92 -14L70 -26M-70 -28L92 -12" /></g>
    </g>
  );
};
/** An open book seen from the front; children are drawn on its pages (left page centred at -170, right at 170). */
export const OpenBook: React.FC<{ x: number; y: number; s?: number; turn?: number; children?: React.ReactNode }> = ({ x, y, s = 1, turn = 0, children }) => (
  <g transform={at(x, y, s)}>
    <Paper d="M-372 -214Q-180 -250 0 -202Q180 -250 372 -214V238Q180 206 0 246Q-180 206 -372 238Z" fill="#7A2F2A" lift={16} dir={1} />
    {[10, 5, 0].map((k) => <path key={k} d={`M${-350 - k} ${-216 + k}Q-170 -248 0 -194Q170 -248 ${350 + k} ${-216 + k}V${214 + k}Q170 184 0 ${230}Q-170 184 ${-350 - k} ${214 + k}Z`} fill={k ? "#E2D2AE" : "#FFF6E0"} stroke="#d8c69c" strokeWidth={1.5} />)}
    <path d="M0 -194V230" stroke="#c9b384" strokeWidth={5} /><path d="M0 -194Q-50 -214 -96 -218V196Q-46 200 0 230Q46 200 96 196V-218Q50 -214 0 -194Z" fill="#b89a60" opacity={0.2} />
    {children}
    {turn > 0 && turn < 1 ? <path d={`M0 -194Q${170 * Math.cos(turn * Math.PI)} ${-248 - 90 * Math.sin(turn * Math.PI)} ${350 * Math.cos(turn * Math.PI)} ${-216 - 70 * Math.sin(turn * Math.PI)}V${214 - 70 * Math.sin(turn * Math.PI)}Q${170 * Math.cos(turn * Math.PI)} ${184 - 60 * Math.sin(turn * Math.PI)} 0 230Z`} fill="#FFFBEF" stroke="#d8c69c" strokeWidth={2} /> : null}
  </g>
);
/** Several camera shots inside one scene: [first frame, picture]. Each flies into the next. */
export const Shots: React.FC<{ list: [number, React.ReactNode][] }> = ({ list }) => {
  const f = useCurrentFrame();
  return (
    <>
      {list.map(([t, el], i) => {
        const end = list[i + 1]?.[0] ?? 1e9;
        if ((i && f < t) || f >= end + 10) return null;
        const into = i ? R(f, t, 10) : 1, out = R(f, end, 10);
        return <AbsoluteFill key={i} style={{ opacity: Math.min(1, into * 1.5), transform: `scale(${1.12 - 0.12 * into + 0.2 * out})` }}>{el}</AbsoluteFill>;
      })}
    </>
  );
};
