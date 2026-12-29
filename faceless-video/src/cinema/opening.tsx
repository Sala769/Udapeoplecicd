import { useCurrentFrame } from "remotion";
import { Lantern, Star } from "./cast";
import { Lighthouse, OpenBook, Shelves, Shots, Town, Water } from "./harbor";
import { L, LookCtx, Paper, R, S, Stage, T, kf, osc, range, rnd, useLook } from "./lib";
import { Embers, Glow, Grade, Haze } from "./light";
import { LOOKS } from "./looks";
import { Sky, Stars, Sun } from "./props";

/** Frames of the big moments. `signature()` in scripts/music.py plays to the same ones. */
const FULL = { MATCH: 8, LIT: 30, DIVE: 62, NAME: 120 };
/** The same moments in the 4.2 second version. */
const SHORT = { MATCH: 3, LIT: 16, DIVE: 36, NAME: 64 };
const NIGHT: [string, string, string] = ["#0E1436", "#23356B", "#4E6E9C"];

const Name: React.FC<{ x: number; y: number; size: number; NAME: number; children: string }> = ({ x, y, size, NAME, children }) => {
  const f = useCurrentFrame();
  const k = useLook();
  const p = { x, y, textAnchor: "middle" as const, dominantBaseline: "central" as const };
  const q = R(f, NAME - 14, 30), edge = x - 760 + q * 1520;
  const glow = R(f, NAME + 10, 14) * (1 - R(f, NAME + 26, 40));
  return (
    <g fontFamily={k.head} fontWeight={900} fontSize={size}>
      <clipPath id="opening-name"><rect x={x - 900} y={y - size} width={Math.max(0, edge - x + 900)} height={size * 2.2} /></clipPath>
      <g opacity={R(f, NAME - 34, 16) * 0.5}><text {...p} fill="#1B2550" stroke="#0B1030" strokeWidth={size * 0.13} strokeLinejoin="round">{children}</text></g>
      <g clipPath="url(#opening-name)">
        <text {...p} fill="#0B1030" stroke="#0B1030" strokeWidth={size * 0.13} strokeLinejoin="round" opacity={0.3} transform={`translate(${size * 0.05} ${size * 0.13})`}>{children}</text>
        <text {...p} fill="#0B1030" stroke="#0B1030" strokeWidth={size * 0.15} strokeLinejoin="round">{children}</text>
        <text {...p} fill="#FFE7B0">{children}</text><text {...p} fill="#fff" opacity={glow * 0.7}>{children}</text>
      </g>
      {q > 0 && q < 1 ? <Glow x={edge} y={y} r={260} c="#FFE9B0" o={0.95} /> : null}
    </g>
  );
};

/** The channel's opening: Ezra lights the lantern, the lighthouse wakes and the name lights up.
 * The same in every video; only `line`, under the name, changes. */
const Scene: React.FC<{ line: string; short?: boolean }> = ({ line, short }) => {
  const { MATCH, LIT, DIVE, NAME } = short ? SHORT : FULL;
  const f = useCurrentFrame();
  const flare = R(f, MATCH, 5) * (1 - R(f, LIT + 4, 12)), lit = S(f, LIT, 10), warm = Math.max(flare * 0.4, lit);
  const dive = R(f, DIVE - 16, 20);
  const wake = R(f, DIVE + 12, 20);
  return (
    <Shots list={[
      [0, <Stage key="a" z={1.05 + f * 0.0016 + dive * dive * 2.4} x={dive * 170} y={dive * 250}>
        <L d={0.3}><rect x={-500} y={-400} width={3000} height={2000} fill="#241A3C" /><Shelves x={-40} y={60} w={2000} rows={7} seed="op" wood="#3A2838" /></L>
        <L d={0}><Grade c="#0D0922" o={0.92 - warm * 0.5} /></L>
        <L>
          <Glow x={1130} y={760} r={300 + 850 * lit} o={0.9 * warm} flicker />
          <Star who="ezra" x={760} y={1390} s={2.4} shadow={false} feel={lit > 0.5 ? "happy" : "calm"} look={0.8} pose={{ l: [16, 8], r: [104, 38] }} holdR={<Lantern s={1.1} lit={lit} />} />
          <g transform={`translate(${1420 - R(f, MATCH + 6, LIT - MATCH - 8) * 230} ${900 - R(f, MATCH + 6, LIT - MATCH - 8) * 90 + R(f, LIT + 6, 14) * 700})`} opacity={R(f, 0, 6)}>
            <path d="M0 0L150 90" stroke="#C99A62" strokeWidth={13} strokeLinecap="round" /><circle r={13} fill="#7A2F2A" />
            {flare > 0 ? <g transform={`scale(${flare * (1 + osc(f, 5, 0.09))})`}><path d="M0 -92Q46 -30 26 6Q0 30 -26 6Q-46 -30 0 -92Z" fill="#FF9A3C" /><path d="M0 -52Q22 -14 12 6Q0 18 -12 6Q-22 -14 0 -52Z" fill="#FFF0B0" /></g> : null}
          </g>
        </L>
        <L d={0}><rect width={1920} height={1080} fill="#070518" opacity={0.62 * (1 - Math.max(flare * 0.75, lit))} /><Embers n={26} v={0.4 + 2 * lit} /><rect width={1920} height={1080} fill="#FFE9B0" opacity={R(f, DIVE - 8, 10)} /></L>
      </Stage>],
      [DIVE, <Stage key="b" z={kf(f, [DIVE, DIVE + 40, 230], [2.3, 1.06, 1])} x={kf(f, [DIVE, DIVE + 40], [560, 0])} y={kf(f, [DIVE, DIVE + 40], [-90, 0])}>
        <L d={0}><Sky c={NIGHT} /><Stars n={150} h={760} /></L>
        <L d={0.1}><Glow x={330} y={210} r={430} c="#BFD4FF" o={0.5} /><Sun x={330} y={210} r={76} c="#F6EBCB" moon /></L>
        <L d={0.35}><Town y={850} c="#2C2F5E" lit={0.25 + wake * 0.5} s={0.62} x={-120} n={22} /><Haze y={850} c="#8FB0DC" o={0.5} /></L>
        <L d={0.6}><Water y={846} a={8} n={3} c={["#31608E", "#1A3866"]} /></L>
        <L><Lighthouse x={1650} y={985} s={1.16} lit={wake} a={212 - R(f, DIVE + 14, 74) * 38 - (f - DIVE) * 0.03} /></L>
        <L>{range(short ? 3 : 6).map((i) => { const e = short ? R(f, DIVE + 2 + i * 4, 44) : R(f, DIVE + 24 + i * 7, 78); return e > 0 && e < 1 ? <g key={i} transform={`translate(${1600 - e * (1500 + i * 60)} ${640 - Math.sin(e * Math.PI) * (330 + rnd("ob" + i, -60, 90)) + i * 26}) rotate(${osc(f, 34, 12, i / 6)}) scale(${0.16 + 0.3 * Math.sin(e * Math.PI)}) scale(1 ${1 + osc(f, 11, 0.22, i / 6)})`}><Glow x={0} y={0} r={330} o={0.5} /><OpenBook x={0} y={0} /></g> : null; })}</L>
        <L>
          <Paper d="M-500 1000Q100 900 620 968Q820 1000 900 1130V1700H-500Z" fill="#171B3C" lift={12} />
          <Glow x={490} y={850} r={360} o={0.6} flicker />
          <Star who="ezra" x={360} y={972} s={0.72} feel="happy" look={0.9} pose={{ l: [18, 6], r: [112, 26] }} holdR={<Lantern s={1.05} />} />
          <Star who="otto" x={590} y={984} s={0.42} feel={f > NAME ? "joy" : "calm"} look={0.8} pose={f > NAME ? { l: [128, 12], r: [128, 12] } : { l: [16, 8], r: [16, 8] }} />
        </L>
        <L d={0}>
          <Glow x={800} y={400} r={900} o={0.4 * R(f, NAME, 20)} />
          <Name x={800} y={380} size={118} NAME={NAME}>Exquisitenlightenment</Name>
          <g opacity={R(f, NAME + 26, 14)} transform={`translate(0 ${(1 - R(f, NAME + 26, 14)) * 24})`}><T x={800} y={510} size={62} font="hand" fill="#FFF3DC">{line}</T></g>
          <Embers n={30} /><rect width={1920} height={1080} fill="#FFE9B0" opacity={1 - R(f, DIVE + 2, 18)} />
        </L>
      </Stage>],
    ]} />
  );
};

/** Always drawn in the harbor look, whatever the look of the film around it. */
export const Opening: React.FC<{ line?: string; short?: boolean }> = ({ line = "with Ezra Wick", short }) => (
  <LookCtx.Provider value={LOOKS.harbor}><Scene line={line} short={short} /></LookCtx.Provider>
);
