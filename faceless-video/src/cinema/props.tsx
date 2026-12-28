import { useCurrentFrame, useVideoConfig } from "remotion";
import { L, Paper, S, Shadow, T, VH, VW, at, dark, light, mix, osc, range, rnd, rr, useLook } from "./lib";

/* ================= backdrops ================= */
export const Sky: React.FC<{ c: [string, string, string]; }> = ({ c }) => {
  const h = Math.max(VH, useVideoConfig().height) + 120;
  const id = "sky" + c.join("").replace(/[^a-z0-9]/gi, "");
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c[0]} />
          <stop offset="0.55" stopColor={c[1]} />
          <stop offset="1" stopColor={c[2]} />
        </linearGradient>
      </defs>
      <rect x={-60} y={(VH - h) / 2} width={VW + 120} height={h} fill={`url(#${id})`} />
    </>
  );
};
/** Sun or moon as stacked paper discs. */
export const Sun: React.FC<{ x: number; y: number; r?: number; c?: string; moon?: boolean; rays?: boolean }> = ({ x, y, r = 95, c = "#FFD36B", moon, rays }) => {
  const f = useCurrentFrame();
  return (
    <g transform={at(x, y)}>
      {rays ? <g opacity={0.16} transform={`rotate(${f * 0.08})`}>{range(14).map((i) => <path key={i} d="M-26 0L-90 -1500H90L26 0Z" fill={c} transform={`rotate(${(i * 360) / 14})`} />)}</g> : null}
      {[2.5, 1.95, 1.45].map((k, i) => <circle key={k} r={r * (k + osc(f, 140, 0.05, i / 3))} fill={c} opacity={0.11 + i * 0.05} />)}
      <circle r={r} fill={c} />
      <circle r={r * 0.84} fill={light(c, 0.35)} opacity={0.6} cx={-r * 0.07} cy={-r * 0.07} />
      {moon ? <g fill={dark(c, 0.14)} opacity={0.55}><circle cx={r * 0.3} cy={-r * 0.25} r={r * 0.17} /><circle cx={-r * 0.32} cy={r * 0.2} r={r * 0.23} /><circle cx={r * 0.25} cy={r * 0.42} r={r * 0.11} /></g> : null}
    </g>
  );
};
export const Stars: React.FC<{ n?: number; o?: number; h?: number }> = ({ n = 70, o = 1, h = 620 }) => {
  const f = useCurrentFrame();
  return <g fill="#FFF6D8" opacity={o}>{range(n).map((i) => { const r = rnd(`st${i}`, 1.5, 4.5); return <path key={i} d={`M0 ${-r * 1.8}L${r * 0.5} ${-r * 0.5}L${r * 1.8} 0L${r * 0.5} ${r * 0.5}L0 ${r * 1.8}L${-r * 0.5} ${r * 0.5}L${-r * 1.8} 0L${-r * 0.5} ${-r * 0.5}Z`} transform={`translate(${rnd(`sx${i}`, 0, VW)} ${rnd(`sy${i}`, 0, h)})`} opacity={0.55 + osc(f, 60 + i, 0.4, i / 7)} />; })}</g>;
};
export const Cloud: React.FC<{ x: number; y: number; s?: number; c?: string; v?: number }> = ({ x, y, s = 1, c = "#FFF7EA", v = 0.25 }) => {
  const f = useCurrentFrame();
  const px = ((x + f * v + 400) % (VW + 800)) - 400;
  return <g transform={at(px, y, s)}><Paper d="M-130 30Q-160 -14 -108 -26Q-98 -74 -44 -60Q-14 -104 36 -74Q88 -82 98 -34Q150 -26 134 18Q130 34 106 34H-106Q-124 34 -130 30Z" fill={c} lift={14} dir={1} /><path d="M-116 22Q-60 34 120 20Q122 30 106 34H-106Z" fill="#6a5a8a" opacity={0.12} /></g>;
};
export const Clouds: React.FC<{ c?: string; y?: number; n?: number; seed?: string; o?: number }> = ({ c, y = 150, n = 5, seed = "c", o = 1 }) => (
  <g opacity={o}>{range(n).map((i) => <Cloud key={i} x={(i + rnd(seed + i, 0.1, 0.8)) * (2500 / n)} y={y + rnd(seed + "y" + i, -90, 130)} s={rnd(seed + "s" + i, 0.55, 1.15)} c={c} v={rnd(seed + "v" + i, 0.12, 0.4)} />)}</g>
);
/** Rolling hill silhouette with optional trees along its crest. */
export const hillY = (x: number, y: number, amp: number, seed: string, len = 520) =>
  y + Math.sin(x / len + rnd(seed, 0, 9)) * amp + Math.sin(x / (len * 0.43) + rnd(seed + "b", 0, 9)) * amp * 0.35;
export const Hill: React.FC<{ y: number; amp?: number; c: string; seed: string; len?: number; trees?: "pine" | "round" | "palm" | "bare" | "none"; n?: number; tc?: string; ts?: number; lift?: number; grass?: boolean }> = ({ y, amp = 50, c, seed, len = 520, trees = "none", n = 14, tc, ts = 0.5, lift = 22, grass }) => {
  let d = `M-420 1500L-420 ${hillY(-420, y, amp, seed, len)}`;
  for (let x = -380; x <= VW + 420; x += 40) d += `L${x} ${hillY(x, y, amp, seed, len).toFixed(1)}`;
  d += `L${VW + 420} 1500Z`;
  const col = tc ?? dark(c, 0.18);
  return (
    <>
      {trees !== "none" ? range(n).map((i) => { const x = -300 + ((i + rnd(seed + "tx" + i)) * (VW + 600)) / n; const s = ts * rnd(seed + "ts" + i, 0.7, 1.25); const yy = hillY(x, y, amp, seed, len) + 14; return trees === "pine" ? <Pine key={i} x={x} y={yy} s={s} c={col} /> : trees === "palm" ? <Palm key={i} x={x} y={yy} s={s} c={col} /> : <Tree key={i} x={x} y={yy} s={s} c={trees === "bare" ? undefined : mix(col, light(col, 0.4), rnd(seed + "tc" + i, 0, 0.5))} />; }) : null}
      <Paper d={d} fill={c} lift={lift} />
      {grass ? <g stroke={dark(c, 0.2)} strokeWidth={4} strokeLinecap="round" opacity={0.45}>{range(46).map((i) => { const x = rnd(seed + "g" + i, -200, VW + 200); const yy = hillY(x, y, amp, seed, len) + rnd(seed + "h" + i, 30, 260); return <path key={i} d={`M${x} ${yy}l-5 -13M${x + 5} ${yy}l0 -17M${x + 10} ${yy}l6 -12`} fill="none" />; })}</g> : null}
    </>
  );
};
export const Mountain: React.FC<{ x: number; y: number; w: number; h: number; c: string; snow?: string; seed?: string }> = ({ x, y, w, h, c, snow = "#F6FAFF", seed = "m" }) => {
  const j = (k: string, a: number) => rnd(seed + k, -a, a);
  const px = x + j("p", w * 0.08);
  const top = y - h;
  return (
    <>
      <Paper d={`M${x - w / 2} ${y}L${x - w * 0.28 + j("a", 20)} ${y - h * 0.42}L${x - w * 0.18} ${y - h * 0.5}L${px} ${top}L${x + w * 0.16} ${y - h * 0.58}L${x + w * 0.27} ${y - h * 0.47}L${x + w / 2} ${y}Z`} fill={c} lift={20} />
      <path d={`M${px} ${top}L${x + w * 0.16} ${y - h * 0.58}L${x + w * 0.27} ${y - h * 0.47}L${x + w / 2} ${y}H${x + w * 0.06}L${x + w * 0.03} ${y - h * 0.4}L${px - w * 0.01} ${y - h * 0.66}Z`} fill="#1a1030" opacity={0.16} />
      <path d={`M${px} ${top}L${px - w * 0.115} ${top + h * 0.3}L${px - w * 0.06} ${top + h * 0.25}L${px - w * 0.025} ${top + h * 0.36}L${px + w * 0.02} ${top + h * 0.25}L${px + w * 0.06} ${top + h * 0.33}L${px + w * 0.1} ${top + h * 0.27}Z`} fill={snow} />
      <path d={`M${px} ${top}L${px + w * 0.005} ${top + h * 0.28}L${px + w * 0.02} ${top + h * 0.25}L${px + w * 0.06} ${top + h * 0.33}L${px + w * 0.1} ${top + h * 0.27}Z`} fill="#4a5a90" opacity={0.22} />
    </>
  );
};
export const Sea: React.FC<{ y: number; c: string; n?: number }> = ({ y, c, n = 5 }) => {
  const f = useCurrentFrame();
  return <>{range(n).map((k) => { const yy = y + k * k * 14 + k * 26; let d = `M-300 1500L-300 ${yy}`; const w = 90 + k * 34; const sh = (osc(f, 170 + k * 30, 36, k / 4) + k * 57) % w; for (let x = -300; x < VW + 400; x += w) d += `q${w / 2} ${-13 - k * 5} ${w} 0`; d += `V1500Z`; return <g key={k} transform={`translate(${sh} ${osc(f, 120, 5, k / 5)})`}><Paper d={d} fill={mix(c, dark(c, 0.35), k / n)} lift={10} /><g fill="#fff" opacity={0.3}>{range(7).map((i) => <rect key={i} x={rnd(`w${k}${i}`, -100, VW)} y={yy + rnd(`v${k}${i}`, 12, 40)} width={rnd(`l${k}${i}`, 30, 90)} height={4} rx={2} />)}</g></g>; })}</>;
};
/** City skyline with lit windows. */
export const City: React.FC<{ y: number; c: string; seed: string; h?: number; lit?: number; w?: number; glow?: string }> = ({ y, c, seed, h = 330, lit = 0.4, w = 120, glow = "#FFD98A" }) => (
  <>{range(Math.ceil(2600 / w)).map((i) => { const bh = h * rnd(seed + i, 0.45, 1); const x = -340 + i * w; const bw = w - rnd(seed + "g" + i, -6, 16); const cc = mix(c, light(c, 0.3), rnd(seed + "c" + i, 0, 0.5)); const cols = Math.floor((bw - 24) / 24), rows = Math.floor((bh - 40) / 34); const cap = rnd(seed + "r" + i); return <g key={i}><Paper d={`M${x} 1500V${y - bh}${cap > 0.7 ? `L${x + bw / 2} ${y - bh - 44}L${x + bw} ${y - bh}` : cap > 0.4 ? `H${x + bw * 0.25}V${y - bh - 26}H${x + bw * 0.75}V${y - bh}H${x + bw}` : `H${x + bw}`}V1500Z`} fill={cc} lift={10} />{cap < 0.2 ? <path d={`M${x + bw / 2} ${y - bh}v-56`} stroke={cc} strokeWidth={5} /> : null}{range(rows * cols).map((k) => rnd(seed + i + "w" + k) < lit + 0.25 ? <rect key={k} x={x + 14 + (k % cols) * 24} y={y - bh + 22 + Math.floor(k / cols) * 34} width={13} height={19} rx={2} fill={rnd(seed + i + "w" + k) < lit ? glow : dark(cc, 0.25)} opacity={0.85} /> : null)}</g>; })}</>
);
export const Snow: React.FC<{ n?: number; wind?: number; c?: string; s?: number }> = ({ n = 90, wind = 0.6, c = "#fff", s = 1 }) => {
  const f = useCurrentFrame();
  return <g fill={c}>{range(n).map((i) => { const v = rnd(`fv${i}`, 1.1, 3.6); return <circle key={i} cx={(((rnd(`fx${i}`, 0, VW) + f * wind * v + osc(f, 90, 22, i / 9)) % VW) + VW) % VW} cy={(rnd(`fy${i}`, 0, VH) + f * v) % VH} r={v * 1.7 * s} opacity={0.35 + v * 0.16} />; })}</g>;
};
/** Drifting motes: petals, leaves, fireflies or dust. */
export const Drift: React.FC<{ kind?: "petal" | "leaf" | "fly" | "dust"; c?: string[]; n?: number }> = ({ kind = "dust", c = ["#fff"], n = 24 }) => {
  const f = useCurrentFrame();
  return <>{range(n).map((i) => { const v = rnd(`dv${i}`, 0.5, 1.6); const up = kind === "fly" || kind === "dust"; const x = (rnd(`dx${i}`, 0, VW) + f * v * 0.9 + osc(f, 110, 40, i / 5)) % (VW + 60); const y0 = rnd(`dy${i}`, 0, VH); const y = up ? y0 + osc(f, 150, 40, i / 3) : (y0 + f * v * 1.1) % (VH + 40); const col = c[i % c.length]; const o = up ? 0.35 + osc(f, 70, 0.3, i / 4) : 0.9; return <g key={i} transform={at(x, y, rnd(`ds${i}`, 0.6, 1.3), kind === "petal" || kind === "leaf" ? f * v * 1.6 + i * 40 : 0)} opacity={o}>{kind === "leaf" ? <path d="M0 -15Q15 -2 0 17Q-15 -2 0 -15Z" fill={col} /> : kind === "petal" ? <ellipse rx={6} ry={12} fill={col} /> : kind === "fly" ? <><circle r={13} fill={col} opacity={0.25} /><circle r={4} fill={col} /></> : <circle r={3} fill={col} />}</g>; })}</>;
};

/* ================= plants ================= */
export const Pine: React.FC<{ x: number; y: number; s?: number; c?: string; snow?: boolean }> = ({ x, y, s = 1, c = "#2F5D50", snow }) => (
  <g transform={at(x, y, s)}>
    <rect x={-10} y={-40} width={20} height={44} fill="#5b4032" />
    {[0, 1, 2].map((k) => <g key={k}><Paper d={`M0 ${-250 + k * 26}L${52 + k * 22} ${-150 + k * 58}Q${26 + k * 8} ${-162 + k * 58} 0 ${-146 + k * 58}Q${-26 - k * 8} ${-162 + k * 58} ${-52 - k * 22} ${-150 + k * 58}Z`} fill={mix(c, light(c, 0.3), k * 0.12)} lift={7} dir={1} edge={0.2} />{snow ? <path d={`M0 ${-250 + k * 26}L${26 + k * 11} ${-200 + k * 42}Q10 ${-214 + k * 42} 0 ${-196 + k * 42}Q-12 ${-214 + k * 42} ${-26 - k * 11} ${-200 + k * 42}Z`} fill="#fff" opacity={0.92} /> : null}</g>)}
  </g>
);
export const Tree: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c }) => {
  const f = useCurrentFrame();
  return <g transform={at(x, y, s)}><path d="M-13 4Q-6 -70 -9 -120L-44 -170M-7 -110L0 -190M-5 -90L40 -165M13 4Q6 -70 9 -120" stroke="#6a4632" strokeWidth={14} fill="#6a4632" strokeLinecap="round" />{c ? <g transform={`rotate(${osc(f, 130, 1.2, x / 500)})`}>{[[-48, -186, 56], [50, -180, 52], [0, -236, 66], [-4, -170, 54]].map(([a, b, r], i) => <Paper key={i} d={`M${a - r} ${b}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`} fill={mix(c, light(c, 0.35), i * 0.13)} lift={8} dir={1} edge={0.2} />)}<g fill={light(c, 0.5)} opacity={0.4}>{range(9).map((i) => <ellipse key={i} cx={rnd(`lf${i}`, -70, 70)} cy={rnd(`lg${i}`, -270, -150)} rx={9} ry={5} transform={`rotate(-25)`} />)}</g></g> : null}</g>;
};
export const Palm: React.FC<{ x: number; y: number; s?: number; c?: string; flip?: boolean }> = ({ x, y, s = 1, c = "#2C7A5C", flip }) => {
  const f = useCurrentFrame();
  const w = osc(f, 110, 3, x / 600);
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><path d="M-16 6Q4 -170 52 -330L70 -326Q34 -160 18 6Z" fill="#8a5a3c" />{range(9).map((i) => <path key={i} d={`M${-10 + i * i * 0.72} ${-20 - i * 34}q12 7 27 1`} stroke="#5f3b28" strokeWidth={4} fill="none" opacity={0.6} />)}<g transform={`translate(61 -330) rotate(${w})`}>{[-168, -140, -105, -62, -22, 8, 40, 160].map((a, i) => <g key={a} transform={`rotate(${a + osc(f, 90, 2, i / 5)})`}><Paper d="M0 0Q70 -52 172 -4Q150 0 158 14Q132 6 134 24Q106 10 104 30Q78 12 70 30Q36 12 0 0Z" fill={mix(c, light(c, 0.35), (i % 3) * 0.2)} lift={6} dir={1} edge={0.25} /></g>)}<circle cx={-8} cy={14} r={13} fill="#7a4a2c" /><circle cx={16} cy={16} r={13} fill="#643a22" /></g></g>;
};
export const Bush: React.FC<{ x: number; y: number; s?: number; c?: string; fl?: string }> = ({ x, y, s = 1, c = "#4E8B57", fl }) => (
  <g transform={at(x, y, s)}><Paper d="M-90 6Q-110 -40 -62 -50Q-48 -88 -6 -72Q38 -92 56 -50Q104 -40 88 6Z" fill={c} lift={8} /><path d="M-70 -8q14 -18 28 0M-10 -30q14 -18 28 0M30 -8q14 -18 28 0" stroke={dark(c, 0.2)} strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />{fl ? range(6).map((i) => <circle key={i} cx={-66 + i * 26} cy={-24 - (i % 3) * 16} r={8} fill={fl} />) : null}</g>
);

/* ================= buildings ================= */
export type HouseP = { x: number; y: number; s?: number; wall?: string; roof?: string; door?: string; lit?: number; grand?: boolean; open?: number; inside?: React.ReactNode; smoke?: boolean; snow?: boolean };
/** 420 wide, 300 tall body plus roof. `open` lifts the front wall to show the rooms. */
export const House: React.FC<HouseP> = ({ x, y, s = 1, wall = "#F3D9A8", roof = "#B5533C", door = "#2F6F73", lit = 0, grand, open = 0, inside, smoke, snow }) => {
  const f = useCurrentFrame();
  const W = grand ? 620 : 420, H = grand ? 330 : 250;
  const win = (wx: number, wy: number, w = 66, h = 76) => <g key={`${wx}${wy}`} transform={at(wx, wy)}><rect x={-w / 2 - 7} y={-h / 2 - 7} width={w + 14} height={h + 14} rx={5} fill="#fffaf0" /><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={mix("#7FA6B8", "#FFD27A", lit)} />{lit > 0 ? <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#FFB347" opacity={0.25 * lit} /> : <path d={`M${-w / 2} ${h / 2}L${w / 6} ${-h / 2}H${w / 2.4}L${-w / 4} ${h / 2}Z`} fill="#fff" opacity={0.22} />}<path d={`M0 ${-h / 2}V${h / 2}M${-w / 2} 0H${w / 2}`} stroke="#fffaf0" strokeWidth={5} /><rect x={-w / 2 - 28} y={-h / 2 - 5} width={18} height={h + 10} rx={3} fill={door} /><rect x={w / 2 + 10} y={-h / 2 - 5} width={18} height={h + 10} rx={3} fill={door} /><rect x={-w / 2 - 12} y={h / 2 + 5} width={w + 24} height={9} rx={3} fill={dark(wall, 0.25)} /></g>;
  return (
    <g transform={at(x, y, s)}>
      <Shadow rx={W * 0.6} ry={22} y={4} />
      <g>
        <rect x={W * 0.2} y={-H - (grand ? 190 : 150)} width={46} height={120} fill={dark(roof, 0.25)} /><rect x={W * 0.2 - 6} y={-H - (grand ? 200 : 160)} width={58} height={16} rx={3} fill={dark(roof, 0.4)} />
        {smoke ? range(5).map((i) => { const q = ((f / 90 + i / 5) % 1); return <circle key={i} cx={W * 0.2 + 23 + Math.sin(q * 5 + i) * 16 + q * 40} cy={-H - 170 - q * 170} r={12 + q * 26} fill="#fff" opacity={0.42 * (1 - q)} />; }) : null}
      </g>
      {/* interior */}
      {open > 0 ? <g><rect x={-W / 2 + 6} y={-H} width={W - 12} height={H} fill="#5a3c3a" /><rect x={-W / 2 + 16} y={-H + 8} width={W - 32} height={H - 18} fill="#F9E3B8" /><g opacity={Math.min(1, open * 1.5)}>{inside}</g></g> : null}
      {/* front wall */}
      <g transform={`translate(0 ${-open * (H + 260)}) rotate(${open * -7})`} opacity={1 - Math.max(0, open - 0.55) / 0.45}>
        <Paper d={`M${-W / 2} 0V${-H}H${W / 2}V0Z`} fill={wall} lift={10} />
        {range(Math.floor(H / 26)).map((i) => <path key={i} d={`M${-W / 2} ${-i * 26 - 20}H${W / 2}`} stroke={dark(wall, 0.18)} strokeWidth={2.5} opacity={0.45} />)}
        <rect x={W * 0.28} y={-H} width={W * 0.22} height={H} fill="#1a1030" opacity={0.07} />
        {grand ? <>{[-230, -115, 115, 230].map((a) => win(a, -235, 56, 66))}{[-230, -120, 120, 230].map((a) => win(a, -95, 56, 80))}<g fill="#fffaf0">{[-62, 62].map((a) => <rect key={a} x={a - 9} y={-190} width={18} height={190} />)}<path d="M-88 -186L0 -248L88 -186Z" stroke={dark(wall, 0.3)} strokeWidth={4} /></g></> : <>{win(-120, -140)}{win(120, -140)}</>}
        <Paper d={rr(-37, -132, 74, 132, 8)} fill={door} lift={5} /><rect x={-24} y={-118} width={48} height={42} rx={5} fill={mix(dark(door, 0.25), "#FFD27A", lit * 0.8)} /><circle cx={23} cy={-58} r={5} fill="#F2C14E" /><rect x={-52} y={-8} width={104} height={12} rx={3} fill={dark(wall, 0.35)} />
        {!grand ? <g><path d="M-160 -78h80l-8 26h-64zM80 -78h80l-8 26h-64z" fill="#9b5c3c" />{range(10).map((i) => <circle key={i} cx={(i < 5 ? -154 : 86) + (i % 5) * 17} cy={-82 - (i % 2) * 8} r={8} fill={["#E8604C", "#F2B632", "#F5E6C8"][i % 3]} />)}</g> : null}
      </g>
      {/* roof */}
      <Paper d={grand ? `M${-W / 2 - 34} ${-H + 8}L${-W / 2 + 80} ${-H - 150}H${W / 2 - 80}L${W / 2 + 34} ${-H + 8}Z` : `M${-W / 2 - 40} ${-H + 12}L0 ${-H - 160}L${W / 2 + 40} ${-H + 12}Z`} fill={roof} lift={12} dir={1} />
      <g stroke={dark(roof, 0.3)} strokeWidth={4} opacity={0.4} fill="none">{range(5).map((i) => { const q = (i + 1) / 6; const half = grand ? (W / 2 + 34) - (114 * (1 - q)) : (W / 2 + 40) * q; const yy = grand ? -H - 150 + 158 * q : -H - 160 + 172 * q; return <path key={i} d={`M${-half + 12} ${yy}H${half - 12}`} strokeDasharray="26 7" strokeDashoffset={i % 2 ? 16 : 0} />; })}</g>
      {!grand ? <g><circle cy={-H - 52} r={27} fill="#fffaf0" /><circle cy={-H - 52} r={20} fill={mix("#7FA6B8", "#FFD27A", lit)} /><path d={`M0 ${-H - 72}v40M-20 ${-H - 52}h40`} stroke="#fffaf0" strokeWidth={4} /></g> : null}
      {snow ? <path d={`M${-W / 2 - 40} ${-H + 12}L0 ${-H - 164}L${W / 2 + 40} ${-H + 12}Q${W / 2 + 16} ${-H + 2} ${W / 2 - 20} ${-H - 26}Q${W / 4} ${-H - 50} ${W / 5} ${-H - 78}Q0 ${-H - 100} ${-W / 5} ${-H - 66}Q${-W / 4} ${-H - 30} ${-W / 2 + 20} ${-H - 22}Q${-W / 2} ${-H + 4} ${-W / 2 - 40} ${-H + 12}Z`} fill="#fff" /> : null}
    </g>
  );
};
export const Shop: React.FC<{ x: number; y: number; s?: number; wall?: string; awn?: string; name: string; w?: number; h?: number; lit?: number; children?: React.ReactNode; neon?: string }> = ({ x, y, s = 1, wall = "#D9785F", awn = "#fff", name, w = 380, h = 440, lit = 1, children, neon }) => {
  const f = useCurrentFrame();
  const flick = neon ? (f % 97 < 3 ? 0.4 : 1) : 1;
  return (
    <g transform={at(x, y, s)}>
      <Paper d={`M${-w / 2} 0V${-h}h30v-26h${w - 60}v26h30V0Z`} fill={wall} lift={14} />
      <g fill={dark(wall, 0.18)} opacity={0.5}>{range(26).map((i) => <rect key={i} x={rnd(name + i, -w / 2 + 14, w / 2 - 50)} y={-rnd(name + "y" + i, 30, h - 10)} width={34} height={12} rx={2} />)}</g>
      <rect x={-w / 2} y={-h} width={w} height={10} fill={light(wall, 0.4)} />
      <Paper d={rr(-w / 2 + 26, -h + 34, w - 52, 82, 12)} fill={neon ? "#1c1530" : "#FFF3D6"} lift={8} dir={1} />
      <g opacity={flick}><T y={-h + 77} size={Math.min(54, (w - 80) / (name.length * 0.56))} font="head" fill={neon ?? "#3b2130"}>{name}</T></g>
      <rect x={-w / 2 + 30} y={-222} width={w - 150} height={180} rx={6} fill="#2b2140" /><rect x={-w / 2 + 38} y={-214} width={w - 166} height={164} fill={mix("#4a5a78", "#FFE0A0", lit)} />
      <svg x={-w / 2 + 38} y={-214} width={w - 166} height={164} viewBox={`${-(w - 166) / 2} -164 ${w - 166} 164`}>{children}</svg>
      <path d={`M${-w / 2 + 38} -50L${-w / 2 + 120} -214h40L${-w / 2 + 78} -50z`} fill="#fff" opacity={0.18} />
      <Paper d={rr(w / 2 - 106, -206, 80, 206, 6)} fill={dark(wall, 0.45)} lift={6} /><rect x={w / 2 - 95} y={-194} width={58} height={120} rx={4} fill={mix("#4a5a78", "#FFE0A0", lit)} /><circle cx={w / 2 - 92} cy={-60} r={5} fill="#F2C14E" />
      {range(8).map((i) => { const a = (w - 20) / 8; const ax = -w / 2 + 10 + i * a; return <Paper key={i} d={`M${ax} -290h${a}l${a * 0.08} 60q${-a * 0.54} 26 ${-a * 1.08} 0z`} fill={i % 2 ? "#FFF6E3" : awn} lift={6} dir={1} edge={0.15} />; })}
    </g>
  );
};

/* ================= vehicles ================= */
export const Car: React.FC<{ x: number; y: number; s?: number; c?: string; kind?: "sedan" | "pickup" | "lux" | "van"; flip?: boolean; go?: number }> = ({ x, y, s = 1, c = "#3E7CB1", kind = "sedan", flip, go = 0 }) => {
  const f = useCurrentFrame();
  const j = go ? osc(f, 7, 1.6) : 0;
  const body = { sedan: "M-190 -36Q-196 -86 -150 -92L-104 -98Q-70 -156 -20 -158H40Q86 -156 116 -98L166 -88Q196 -80 192 -36Z", lux: "M-214 -32Q-222 -74 -172 -80L-96 -88Q-54 -136 6 -138Q70 -138 118 -88L180 -80Q218 -72 212 -32Z", pickup: "M-200 -38V-96H-20V-168H64Q96 -166 118 -104L176 -94Q202 -88 200 -38Z", van: "M-200 -38V-170Q-198 -186 -180 -186H70Q110 -184 138 -110L180 -100Q202 -92 200 -38Z" }[kind];
  const glass = { sedan: "M-88 -100Q-62 -144 -22 -146H0V-100ZM14 -146H38Q74 -144 98 -100H14Z", lux: "M-76 -90Q-42 -126 4 -128V-90ZM16 -128Q64 -126 98 -90H16Z", pickup: "M-6 -156H60Q84 -154 100 -106H-6Z", van: "M20 -174H68Q98 -172 122 -114H20Z" }[kind];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Shadow rx={200} ry={16} y={2} />
      <g transform={`translate(0 ${j})`}>
        <Paper d={body} fill={c} lift={8} /><path d={glass} fill="#BFE0E8" stroke={dark(c, 0.4)} strokeWidth={5} /><path d="M-60 -104l24 -36h14l-24 36zM40 -104l14 -36h12l-8 36z" fill="#fff" opacity={0.35} />
        <path d="M-188 -58H190" stroke={dark(c, 0.3)} strokeWidth={5} opacity={0.5} /><path d="M10 -96V-42M-86 -92V-42" stroke={dark(c, 0.35)} strokeWidth={3} opacity={0.6} /><rect x={-6 + 28} y={-84} width={22} height={6} rx={3} fill={kind === "lux" ? "#FFE9A8" : dark(c, 0.4)} />
        <path d="M176 -76q18 4 16 20h-14z" fill="#FFE9A8" /><rect x={-196} y={-74} width={12} height={20} rx={4} fill="#D8432F" /><rect x={-204} y={-42} width={408} height={11} rx={5} fill={kind === "lux" ? "#E8E4DC" : "#5b5563"} />
        {kind === "pickup" ? <path d="M-190 -92H-24" stroke={dark(c, 0.4)} strokeWidth={6} /> : null}
      </g>
      {[-116, 116].map((wx) => <g key={wx} transform={at(wx, -30, 1, f * go * 4)}><circle r={35} fill="#2a2432" /><circle r={19} fill={kind === "lux" ? "#E8E4DC" : "#8c8794"} />{range(5).map((i) => <rect key={i} x={-2.5} y={-17} width={5} height={17} fill="#4b4555" transform={`rotate(${i * 72})`} />)}<circle r={5} fill="#2a2432" /></g>)}
    </g>
  );
};

/* ================= money and objects (centred on 0,0 unless noted) ================= */
export const Coin: React.FC<{ x?: number; y?: number; s?: number; spin?: number; c?: string }> = ({ x = 0, y = 0, s = 1, spin = 0, c = "#F2B632" }) => {
  const k = Math.cos(spin);
  return <g transform={`translate(${x} ${y}) scale(${s})`}><g transform={`scale(${Math.max(0.12, Math.abs(k))} 1)`}><circle cx={3} cy={5} r={38} fill={dark(c, 0.42)} /><circle r={38} fill={c} /><circle r={29} fill="none" stroke={dark(c, 0.25)} strokeWidth={4} /><path d="M12 -13Q0 -22 -11 -13Q-15 0 0 1Q16 3 12 14Q0 23 -13 13M0 -25V25" stroke={dark(c, 0.4)} strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-24 -20Q-12 -34 6 -33" stroke="#FFF3C4" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} /></g></g>;
};
/** n coins stacked upward from (x,y); grows with `n` (fractional allowed). */
export const Stack: React.FC<{ x: number; y: number; n: number; s?: number; c?: string }> = ({ x, y, n, s = 1, c = "#F2B632" }) => (
  <g transform={at(x, y, s)}><Shadow rx={56} ry={10} />{range(Math.ceil(Math.max(0, n))).map((i) => <g key={i} transform={`translate(${rnd(`sk${i}`, -4, 4)} ${-i * 15 - (i + 1 > n ? (1 - (n - i)) * 60 : 0)})`} opacity={i + 1 > n ? n - i : 1}><path d="M-44 -8V4A44 11 0 0 0 44 4V-8Z" fill={dark(c, 0.3)} /><path d="M-30 5v7M-14 8v7M2 9v7M18 8v7M33 4v7" stroke={dark(c, 0.5)} strokeWidth={3} opacity={0.5} /><ellipse cy={-8} rx={44} ry={11} fill={light(c, 0.15)} stroke={dark(c, 0.25)} strokeWidth={2} /></g>)}</g>
);
export const Note: React.FC<{ x?: number; y?: number; s?: number; r?: number; c?: string }> = ({ x = 0, y = 0, s = 1, r = 0, c = "#7FB58A" }) => <g transform={at(x, y, s, r)}><Paper d={rr(-70, -34, 140, 68, 6)} fill={c} lift={6} dir={1} /><rect x={-60} y={-25} width={120} height={50} rx={4} fill="none" stroke={dark(c, 0.3)} strokeWidth={3} /><circle r={18} fill={light(c, 0.35)} stroke={dark(c, 0.3)} strokeWidth={3} /><path d="M6 -7Q0 -11 -6 -6Q-7 0 0 1Q8 2 6 8Q0 12 -7 7M0 -13V13" stroke={dark(c, 0.45)} strokeWidth={3} fill="none" /></g>;
export const Bag: React.FC<{ x?: number; y?: number; s?: number; c?: string }> = ({ x = 0, y = 0, s = 1, c = "#C98F4E" }) => <g transform={at(x, y, s)}><Shadow rx={74} ry={12} y={2} /><Paper d="M-28 -122Q-84 -78 -80 -28Q-78 2 0 2Q78 2 80 -28Q84 -78 28 -122Z" fill={c} lift={8} /><path d="M-28 -122Q-46 -150 -24 -152Q0 -140 24 -152Q46 -150 28 -122Z" fill={dark(c, 0.1)} /><rect x={-34} y={-128} width={68} height={12} rx={6} fill="#7c4a2a" /><path d="M16 -74Q0 -86 -15 -74Q-19 -58 0 -56Q20 -54 16 -38Q0 -26 -17 -38M0 -92V-20" stroke="#5e381f" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-62 -50Q-56 -86 -34 -104" stroke={light(c, 0.5)} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} /></g>;
export const Card: React.FC<{ x?: number; y?: number; s?: number; r?: number; c?: string; label?: string }> = ({ x = 0, y = 0, s = 1, r = 0, c = "#7A4FA3", label = "CREDIT" }) => <g transform={at(x, y, s, r)}><Paper d={rr(-95, -60, 190, 120, 14)} fill={c} lift={10} dir={1} /><path d="M-95 20Q0 -60 95 -20V46q0 14 -14 14H-81q-14 0 -14 -14Z" fill={light(c, 0.3)} opacity={0.35} /><rect x={-78} y={-26} width={34} height={26} rx={5} fill="#F2C76B" /><T x={-78} y={-43} size={18} fill="#fff" anchor="start">{label}</T><g fill="#fff" opacity={0.85}>{range(4).map((i) => <rect key={i} x={-78 + i * 40} y={22} width={30} height={7} rx={3} />)}</g></g>;
export const Book: React.FC<{ x: number; y: number; s?: number; r?: number; c: string; band?: string; title: string; by?: string; art?: React.ReactNode }> = ({ x, y, s = 1, r = 0, c, band = "#F6E7C5", title, by, art }) => (
  <g transform={at(x, y, s, r)}>
    <path d="M-150 -216L176 -216V232H-150Z" fill="#1a1030" opacity={0.2} transform="translate(12 18)" />
    <path d="M-150 -210H172V224H-150Z" fill="#FFF8E8" /><g stroke="#d9caa6" strokeWidth={2}>{range(6).map((i) => <path key={i} d={`M${154 + i * 3} -208V222`} />)}</g>
    <Paper d={rr(-160, -218, 316, 440, 10)} fill={c} lift={6} dir={1} /><rect x={-160} y={-218} width={26} height={440} fill="#1a1030" opacity={0.18} /><rect x={-118} y={-196} width={256} height={396} rx={6} fill="none" stroke={band} strokeWidth={4} opacity={0.7} />
    <g transform="translate(10 40)">{art}</g><T x={10} y={-126} size={38} max={13} font="head" fill={band}>{title}</T>{by ? <T x={10} y={172} size={22} max={24} fill={band}>{by}</T> : null}
  </g>
);
export const Piggy: React.FC<{ x?: number; y?: number; s?: number; c?: string; flip?: boolean }> = ({ x = 0, y = 0, s = 1, c = "#F29CA3", flip }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><Shadow rx={100} ry={13} /><g fill={dark(c, 0.2)}><rect x={-62} y={-34} width={28} height={36} rx={8} /><rect x={36} y={-34} width={28} height={36} rx={8} /></g><path d="M-104 -84q-26 -6 -20 -24q14 -8 12 10" stroke={dark(c, 0.15)} strokeWidth={7} fill="none" strokeLinecap="round" /><Paper d="M-106 -78Q-104 -148 -8 -150Q50 -150 74 -122L96 -138Q104 -116 98 -98Q112 -92 116 -78H130Q138 -62 130 -46H112Q88 -14 -8 -14Q-104 -16 -106 -78Z" fill={c} lift={8} /><path d="M54 -138Q64 -166 88 -154Q86 -132 74 -122Z" fill={dark(c, 0.14)} /><circle cx={84} cy={-92} r={7} fill="#2b1f2e" /><path d="M118 -68v10M127 -68v10" stroke={dark(c, 0.4)} strokeWidth={5} strokeLinecap="round" /><rect x={-34} y={-148} width={52} height={9} rx={4} fill="#5c2f3b" /><path d="M-78 -92Q-66 -126 -30 -132" stroke={light(c, 0.6)} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} /></g>;
export const Bucket: React.FC<{ x: number; y: number; s?: number; c?: string; fill?: number; water?: string; label?: string }> = ({ x, y, s = 1, c = "#D9843B", fill = 0, water = "#4FA8C9", label }) => { const f = useCurrentFrame(); const w = 74; return <g transform={at(x, y, s)}><Shadow rx={84} ry={12} /><path d="M-88 -150Q0 -260 88 -150" stroke="#6f6a78" strokeWidth={7} fill="none" /><ellipse cy={-150} rx={92} ry={20} fill={dark(c, 0.45)} />{fill > 0 ? <ellipse cy={-150 + (1 - fill) * 14} rx={w + 14 * fill} ry={15 + osc(f, 40, 1.5)} fill={water} /> : null}<Paper d="M-92 -150Q0 -118 92 -150L68 -6Q0 14 -68 -6Z" fill={c} lift={6} /><path d="M-84 -108Q0 -80 84 -108L81 -92Q0 -62 -81 -92Z" fill={dark(c, 0.2)} opacity={0.6} />{label ? <T y={-46} size={38} fill="#fff" max={10}>{label}</T> : null}</g>; };
export const Heart: React.FC<{ x?: number; y?: number; s?: number; c?: string }> = ({ x = 0, y = 0, s = 1, c = "#E8604C" }) => <g transform={at(x, y, s)}><Paper d="M0 44Q-58 4 -46 -28Q-28 -56 0 -24Q28 -56 46 -28Q58 4 0 44Z" fill={c} lift={6} dir={1} /><path d="M-32 -22q4 -12 14 -12" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} /></g>;
export const Clock: React.FC<{ x: number; y: number; s?: number; v?: number; c?: string }> = ({ x, y, s = 1, v = 2, c = "#B5533C" }) => { const f = useCurrentFrame(); return <g transform={at(x, y, s)}><Paper d="M-100 0a100 100 0 1 1 200 0a100 100 0 1 1 -200 0z" fill={c} lift={12} dir={1} /><circle r={82} fill="#FFF8E8" />{range(12).map((i) => <rect key={i} x={-3} y={-74} width={6} height={i % 3 ? 10 : 18} rx={3} fill="#4a3a4a" transform={`rotate(${i * 30})`} />)}<rect x={-5} y={-46} width={10} height={52} rx={5} fill="#3b2130" transform={`rotate(${(f * v) / 12})`} /><rect x={-3.5} y={-66} width={7} height={72} rx={3} fill={c} transform={`rotate(${f * v})`} /><circle r={9} fill="#3b2130" /></g>; };
export const Paperwork: React.FC<{ x: number; y: number; s?: number; r?: number; title: string; rows?: string[]; c?: string; stamp?: string; stampAt?: number }> = ({ x, y, s = 1, r = 0, title, rows = [], c = "#FFFBF0", stamp, stampAt = 0 }) => { const f = useCurrentFrame(); const h = 96 + rows.length * 54; const e = S(f, stampAt, 10); return <g transform={at(x, y, s, r)}><Paper d={`M-160 ${-h / 2}H130L160 ${-h / 2 + 30}V${h / 2}H-160Z`} fill={c} lift={12} dir={1} /><path d={`M130 ${-h / 2}V${-h / 2 + 30}H160Z`} fill={dark(c, 0.16)} /><T y={-h / 2 + 44} size={34} font="head" fill="#3b2130" max={24}>{title}</T>{rows.map((t, i) => <g key={i}><path d={`M-134 ${-h / 2 + 76 + i * 54}H134`} stroke="#d9caa6" strokeWidth={2} /><T x={-134} y={-h / 2 + 106 + i * 54} size={26} fill="#4a3a4a" anchor="start">{t}</T></g>)}{stamp && e > 0 ? <g transform={at(70, h / 2 + 4, 2.4 - 1.4 * e, -14)} opacity={Math.min(1, e)}><rect x={-stamp.length * 13 - 14} y={-28} width={stamp.length * 26 + 28} height={56} rx={8} fill="none" stroke="#C8402F" strokeWidth={6} /><T size={36} fill="#C8402F">{stamp}</T></g> : null}</g>; };
export const Arrow: React.FC<{ d: string; t: number; len?: number; c?: string; w?: number; head: [number, number, number] }> = ({ d, t, len = 20, c, w = 12, head }) => { const f = useCurrentFrame(); const k = useLook(); const col = c ?? k.accent; const e = Math.min(1, Math.max(0, (f - t) / len)); if (e <= 0) return null; return <g><path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - e} stroke={col} strokeWidth={w} fill="none" strokeLinecap="round" />{e >= 1 ? <path d="M-26 -22L8 0L-26 22" transform={at(head[0], head[1], 1, head[2])} stroke={col} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}</g>; };
/** Coins or drops travelling along a straight or arced path. */
export const Flow: React.FC<{ from: [number, number]; to: [number, number]; arc?: number; n?: number; t?: number; v?: number; until?: number; item?: (i: number) => React.ReactNode; s?: number }> = ({ from, to, arc = 0, n = 6, t = 0, v = 60, until = 1e9, item, s = 0.5 }) => { const f = useCurrentFrame(); if (f < t) return null; return <>{range(n).map((i) => { const born = t + (i * v) / n; if (f < born) return null; const cyc = Math.floor((f - born) / v); if (born + cyc * v > until) return null; const q = ((f - born) % v) / v; const x = from[0] + (to[0] - from[0]) * q; const y = from[1] + (to[1] - from[1]) * q - Math.sin(q * Math.PI) * arc; return <g key={i} transform={at(x, y, s * Math.min(1, q * 8, (1 - q) * 8))}>{item ? item(i) : <Coin spin={f / 7 + i} />}</g>; })}</>; };
export const Table: React.FC<{ x: number; y: number; w?: number; c?: string }> = ({ x, y, w = 420, c = "#9B6A45" }) => <g transform={at(x, y)}><Shadow rx={w * 0.52} ry={14} y={2} /><rect x={-w / 2 + 24} y={-120} width={20} height={120} fill={dark(c, 0.25)} /><rect x={w / 2 - 44} y={-120} width={20} height={120} fill={dark(c, 0.25)} /><Paper d={rr(-w / 2, -140, w, 30, 8)} fill={c} lift={7} dir={1} /></g>;
/** Interior wall and floor for indoor scenes. */
export const Room: React.FC<{ wall: string; floor: string; y?: number; stripe?: boolean; children?: React.ReactNode }> = ({ wall, floor, y = 800, stripe = true, children }) => <><L d={0.35}><rect x={-300} y={-200} width={2520} height={1400} fill={wall} />{stripe ? range(28).map((i) => <rect key={i} x={-300 + i * 92} y={-200} width={46} height={1200} fill={light(wall, 0.25)} opacity={0.35} />) : null}<rect x={-300} y={y - 96} width={2520} height={18} fill={light(wall, 0.45)} />{children}</L><L d={0.8}><rect x={-300} y={y - 26} width={2520} height={30} fill={dark(floor, 0.3)} /><Paper d={`M-300 ${y}H2220V1400H-300Z`} fill={floor} lift={10} />{range(9).map((i) => <path key={i} d={`M-300 ${y + 14 + i * i * 6 + i * 16}H2220`} stroke={dark(floor, 0.2)} strokeWidth={3} opacity={0.35} />)}</L></>;
export const Window: React.FC<{ x: number; y: number; w?: number; h?: number; children?: React.ReactNode; sky?: string }> = ({ x, y, w = 340, h = 380, children, sky = "#9FD3E6" }) => <g transform={at(x, y)}><Paper d={rr(-w / 2 - 20, -h / 2 - 20, w + 40, h + 40, 8)} fill="#FFFAF0" lift={12} dir={1} /><svg x={-w / 2} y={-h / 2} width={w} height={h} viewBox={`0 0 ${w} ${h}`}><rect width={w} height={h} fill={sky} />{children}</svg><path d={`M0 ${-h / 2}V${h / 2}M${-w / 2} 0H${w / 2}`} stroke="#FFFAF0" strokeWidth={12} /><Paper d={`M${-w / 2 - 50} ${-h / 2 - 30}q30 ${h * 0.6} 0 ${h + 40}h62q30 ${-h * 0.5} 26 ${-h - 40}z`} fill="#D9785F" lift={8} dir={1} /><Paper d={`M${w / 2 + 50} ${-h / 2 - 30}q-30 ${h * 0.6} 0 ${h + 40}h-62q-30 ${-h * 0.5} -26 ${-h - 40}z`} fill="#D9785F" lift={8} dir={1} /></g>;
