import { useCurrentFrame } from "remotion";
import type { Film } from ".";
import type { SceneP } from "../Film";
import { EZ, Lantern, Star } from "../cast";
import { Boat, Bolt, Chest, Crate, Gull, Lighthouse, OpenBook, Shelves, Shine, Shots, Water } from "../harbor";
import { Big, L, Paper, Pop, R, S, Shadow, Stage, T, Tag, VW, at, kf, mix, osc, range, rnd, rr } from "../lib";
import { CloudBank, Embers, Glow, Grade, Haze, Rain, flash, shake } from "../light";
import { Bag, Sky, Stars, Sun } from "../props";
import { Follower, Loaded, MiniStorm, Moon, NIGHT, PaintRock, STORM } from "./ezra";

/**
 * A short in which Ezra invites people to the channel. Tall: the camera sees x 420 to 1500 and
 * y -420 to 1500. Keep what matters between y -200 and 900; captions sit at about y 950.
 */

/** Something meant for the wide films, moved up to fill the top of a tall one. */
export const Up: React.FC<{ y?: number; children: React.ReactNode }> = ({ y = -420, children }) => <g transform={`translate(0 ${y})`}>{children}</g>;
const TallRain: React.FC<{ v?: number; o?: number; slant?: number }> = (p) => <><Up><Rain {...p} /></Up><Up y={660}><Rain {...p} /></Up></>;
export const White: React.FC<{ o: number; c?: string }> = ({ o, c = "#EAF0FF" }) => (o > 0 ? <L d={0}><rect y={-480} width={VW} height={2040} fill={c} opacity={o} /></L> : null);

/** The lighthouse library, floor at y 880. */
export const Library: React.FC<{ children?: React.ReactNode; warm?: number }> = ({ children, warm = 1 }) => (
  <>
    <L d={0.5}><rect x={-500} y={-900} width={3000} height={2600} fill="#4A3B5E" /><Shelves x={300} y={-540} w={370} rows={9} seed="v1" /><Shelves x={1250} y={-540} w={370} rows={9} seed="v2" />
      <g transform="translate(960 40) scale(1.1)"><Paper d="M-170 220V-60Q-170 -220 0 -220Q170 -220 170 -60V220Z" fill="#7A5A4A" lift={10} dir={1} /><path d="M-144 196V-56Q-144 -194 0 -194Q144 -194 144 -56V196Z" fill="#1C2A55" /><circle cx={50} cy={-90} r={34} fill="#F6EBCB" /><path d="M-144 110Q-60 94 0 110T144 110V196H-144Z" fill="#2C5686" /><path d="M0 -194V196M-144 0H144" stroke="#7A5A4A" strokeWidth={11} /></g></L>
    <L d={0.8}><Paper d="M-500 880H2500V1900H-500Z" fill="#4F3538" lift={12} />{range(6).map((i) => <path key={i} d={`M-500 ${940 + i * 100}H2500`} stroke="#38222a" strokeWidth={6} opacity={0.6} />)}</L>
    <L d={0}><Grade c="#2B1B4A" o={0.34} /></L>
    <L d={0.9}><Glow x={960} y={760} r={1200} c="#FF9A4C" o={0.45 * warm} flicker /></L>
    {children}
    <L d={0}><Embers n={24} x={420} w={1080} y={-300} h={1700} v={1.4} /></L>
  </>
);
const Volume: React.FC<{ c: string; s?: number }> = ({ c, s = 1 }) => <g transform={`scale(${s})`}><path d="M-34 -46H40V52H-34Z" fill="#FFF8E8" /><Paper d="M-40 -50H34V48H-40Z" fill={c} lift={5} dir={1} /><rect x={-40} y={-50} width={12} height={98} fill="#1a1030" opacity={0.2} /><path d="M-14 -26H22M-14 -8H12" stroke="#FFE9B8" strokeWidth={6} /></g>;
const COVERS = ["#C8553D", "#3F7D8C", "#E0A83E", "#6B4E8E", "#4E8B6B", "#C97B9A"];

/* ================= 1. one boat ================= */
const BoatScene: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const hit = c[1] + 24, w = R(f, c[1] - 26, 46), fall = R(f, hit - 10, 18), fl = Math.max(flash(f, 5) * 0.45, flash(f, c[1] + 2));
  const a = 34;
  return (
    <Stage z={kf(f, [0, c[0], c[1], hit], [1.0, 1.16, 1.16, 0.98])} x={osc(f, 50, 12) + shake(f, c[1], 26)} y={kf(f, [0, c[0], c[1]], [0, 50, 30]) + osc(f, 37, 10) + shake(f, hit, 40)}>
      <L d={0}><Sky c={STORM} /><Bolt x={620} y={-190} s={1.1} o={flash(f, 5)} /><Bolt x={1260} y={-200} s={1.3} o={flash(f, c[1] + 2)} /></L>
      <L d={0.2}><Up y={-360}><CloudBank y={90} c="#1C2443" lit={fl > 0.3 ? "#DCE6FF" : "#4C5E92"} seed="h" flip r={170} v={3} /><CloudBank y={-40} c="#12182F" lit="#33416C" seed="i" flip r={200} v={4.5} /></Up></L>
      <L d={0.4}><Haze y={520} c="#7F9ABB" o={0.45} /></L>
      <L d={0.6}><Water y={500} a={a * 0.7} sharp={0.7} n={3} c={["#2E4E6B", "#264360"]} /></L>
      {w > 0 ? <L d={0.8}><g transform={`translate(${-560 + w * 640 + fall * 560} ${700 * (1 - w) - 200 + fall * 260}) rotate(${fall * 22} 400 900) scale(1.12)`}>
        <path d="M-900 1900V200Q-300 -330 330 -120Q640 0 700 250Q560 120 430 170Q260 260 330 560Q400 860 900 1000V1900Z" fill="#1E4561" /><path d="M-900 1900V420Q-300 -100 240 -10Q90 200 190 560Q300 900 900 1040V1900Z" fill="#2F6685" /><path d="M-900 1900V700Q-360 220 90 240Q0 420 90 700Q240 980 800 1090V1900Z" fill="#4488A0" opacity={0.8} />
        <g stroke="#CFE9F0" strokeWidth={9} fill="none" opacity={0.6} strokeLinecap="round"><path d="M-300 170Q30 -40 230 60M-420 470Q-80 210 80 330M150 560Q230 840 620 980" /></g>
        <g fill="#F3FBFC">{range(26).map((i) => { const q = i / 25; return <circle key={i} cx={-260 + q * 960 + osc(f, 14, 9, i / 5)} cy={-70 - Math.sin(q * Math.PI * 0.9) * 90 + q * q * 330 + osc(f, 11, 8, i / 3)} r={rnd("fo" + i, 26, 60)} />; })}</g>
      </g></L> : null}
      <L><Loaded x={985} y={760} s={1.42} a={a} sharp={0.7} k={3} r={-w * 12}><Star who="young" x={-20} y={-26} s={0.8} shadow={false} feel={w > 0.25 ? "wow" : "smug"} look={w > 0.25 ? -0.9 : 0.4} wind={1} pose={w > 0.25 ? { l: [124, 30], r: [124, 30] } : { l: [44, -96], r: [44, -96] }} /></Loaded></L>
      <L d={1.1}><Water y={815} a={a} sharp={0.7} n={5} gap={90} k0={3} c={["#20405C", "#0E1733"]} /></L>
      <L d={0}><TallRain v={1.3} o={0.65} slant={0.5} /></L>
      <L><Tag t={c[0]} x={960} y={-60} size={82} max={10} r={-4} string={520} out={c[1] + 4} font="head">Everything I owned</Tag></L>
      <White o={fl * 0.55} />
      {fall > 0 ? <L d={0}><g fill="#F3FBFC">{range(54).map((i) => <circle key={i} cx={rnd("sx" + i, 380, 1540)} cy={rnd("sy" + i, -460, 1540)} r={Math.max(0, R(f, dur - 14 + rnd("sd" + i, 0, 6), 10)) * rnd("sr" + i, 210, 340)} />)}</g></L> : null}
    </Stage>
  );
};

/* ================= 2. do not do that ================= */
const Dont: React.FC<SceneP> = ({ c }) => {
  const f = useCurrentFrame();
  return (
    <Stage z={kf(f, [0, c[0] + 12, c[0] + 16], [1.0, 1.03, 1.14]) + f * 0.0005} y={-20}>
      <Library>
        <L><Star who="ezra" x={960} y={1290} s={2.35} shadow={false} feel="smug" look={0} talk={f > c[0] && f < c[0] + 32} pose={{ l: [24, 10], r: [62, 34] }} holdR={<Lantern s={0.95} />} />
          {range(6).map((i) => { const q = (f / 26 + i / 6) % 1; return <path key={i} d="M0 -16Q13 4 0 12Q-13 4 0 -16Z" fill="#9FD6EA" opacity={1 - q} transform={at(690 + i * 108, 330 + (i % 2) * 24 + q * q * 420, 1.3)} />; })}
          <Pop t={c[0] + 14} x={775} y={785} r={-4}><Paper d={rr(-240, -68, 480, 136, 20)} fill="#FFF3DC" lift={14} dir={1} /><T y={2} size={86} font="head" fill={EZ.coat}>Ezra Wick</T></Pop></L>
      </Library>
      <White o={1 - R(f, 0, 8)} c="#F3FBFC" />
    </Stage>
  );
};

/* ================= 3. three more mistakes ================= */
const Mistakes: React.FC<SceneP> = ({ c }) => {
  const f = useCurrentFrame();
  const load = S(f, c[0] - 4, 9), paint = R(f, c[4] - 8, 26), inB = c[1] - 14, inC = c[3] - 18;
  return (
    <Shots list={[
      [0, <Stage key="a" z={1 + f * 0.0014}>
        <L d={0}><Sky c={["#3A4A86", "#8C86B8", "#E6C0B0"]} /></L>
        <L d={0.35}><Paper d="M-600 600L300 160L560 420L900 -20L1240 380L1560 120L2500 660V1700H-600Z" fill="#6A6C9E" lift={10} /></L><L d={0.5}><Haze y={620} c="#F2D8D0" o={0.6} /></L>
        <L d={0.8}><Paper d="M-600 1110L2500 560V1900H-600Z" fill="#4F5282" lift={14} /></L>
        <L><g transform="rotate(-10 960 840)"><g transform={`translate(${1070 + f * 1.2} 860) scale(1.2)`}><path d={`M40 -170Q-60 ${-150 - load * 60} -240 ${-135 - load * 262}`} stroke="#6b432a" strokeWidth={11} fill="none" strokeLinecap="round" /><g transform={`translate(-240 8) rotate(${osc(f, 30, 2)}) scale(${0.55 + 1.2 * load})`}><Bag s={1.7} c="#7C6A8E" />{load > 0.02 ? <g transform={`translate(0 -96) rotate(-5) scale(${load})`}><Paper d={rr(-86, -36, 172, 72, 10)} fill="#FFF3DC" lift={5} dir={1} /><T size={46} fill="#D2402F" font="head">OWED</T></g> : null}</g><Star who="young" x={70} y={0} s={1.2} feel={f < c[0] ? "smug" : "grit"} look={0.8} pose={{ walk: 0.8, lean: f < c[0] ? 4 : 17 }} /></g></g></L>
      </Stage>],
      [inB, <Stage key="b" z={1.02 + (f - inB) * 0.001}>
        <L d={0}><Sky c={["#F08A5C", "#F8B878", "#FFE6B0"]} /></L><L d={0.1}><Sun x={960} y={90} r={150} c="#FFF0C0" rays /></L>
        <L d={0.5}><Water y={760} a={12} n={6} gap={80} c={["#3E93A0", "#1E5C78"]} crest="#FFF0D0" /></L>
        <L><Paper d="M-600 620H1190V670H-600Z" fill="#7A4F38" lift={12} />{[500, 820, 1120].map((x) => <rect key={x} x={x} y={668} width={42} height={900} fill="#5E3A2A" />)}
          {range(7).map((i) => { const x = 1330 - i * 215 + (f - inB) * 4; const over = Math.max(0, x - 1190); const y = 620 + over * over * 0.03; return y < 1100 ? <g key={i} transform={`translate(${x} ${y}) rotate(${over * 0.4}) scale(1.35)`}>{i === 2 ? <Star who="young" s={0.86} feel="happy" look={0.9} pose={{ walk: 1.2 }} shadow={over < 1} /> : <Follower i={i} />}</g> : null; })}</L>
        <L d={1.05}><Water y={870} a={14} n={5} gap={90} k0={4} c={["#2B7488", "#174C68"]} crest="#FFF0D0" /></L>
        <L>{f > inB + 22 ? range(9).map((i) => { const q = ((f - inB) / 20 + i / 9) % 1; return <circle key={i} cx={1360 + (i - 4) * 26 * (0.4 + q)} cy={880 - Math.sin(q * Math.PI) * (90 + (i % 3) * 46)} r={13 * (1 - q * 0.5)} fill="#E8FAFC" opacity={1 - q * 0.6} />; }) : null}</L>
      </Stage>],
      [inC, <Stage key="c" z={kf(f, [inC, c[4], c[4] + 10], [1.0, 1.06, 1.14])}>
        <L d={0}><rect y={-480} width={VW} height={2040} fill="#24304F" />{range(18).map((i) => <path key={i} d="M-40 0L-210 -2100H210L40 0Z" fill="#33456E" opacity={0.6 * (1 - paint)} transform={`translate(1120 480) rotate(${i * 20 + f * 0.3})`} />)}</L>
        <L><Paper d="M-500 860Q900 815 2500 860V1900H-500Z" fill="#3D3F63" lift={12} /><Glow x={1130} y={500} r={820} o={0.75 * (1 - paint)} />
          <Shadow x={1130} y={890} rx={330} /><g transform="translate(1165 890) scale(1.06 1.5)"><PaintRock paint={paint} /></g>
          <Star who="young" x={700} y={930} s={1.72} feel={paint > 0.2 ? "wow" : "joy"} look={0.9} pose={paint > 0.2 ? { l: [54, 104], r: [54, 104] } : { l: [118, 30], r: [100, 30] }} /></L>
      </Stage>],
    ]} />
  );
};

/* ================= 4. the book ================= */
const Book: React.FC<SceneP> = ({ c }) => {
  const f = useCurrentFrame();
  const fly = R(f, 2, Math.max(16, c[1] - 14)), lit = S(f, c[1], 9);
  const turn = f < c[1] ? (f / 11) % 1 : 0;
  return (
    <Stage z={kf(f, [0, c[1], c[1] + 14], [1.0, 1.05, 1.14]) + f * 0.0004} y={kf(f, [0, c[1]], [30, -10])}>
      <L d={0.3}><rect x={-500} y={-900} width={3000} height={2800} fill="#241A3C" /><Shelves x={340} y={-520} w={1240} rows={13} seed="v3" wood="#3A2838" /></L><L d={0}><Grade c="#140E2C" o={0.7 - lit * 0.35} /></L>
      <L><Glow x={960} y={240} r={1150} o={0.35 + 0.6 * lit} flicker />
        <g transform="translate(960 240)" opacity={lit}>{range(16).map((i) => <path key={i} d="M-14 0L-80 -1300H80L14 0Z" fill="#FFE27A" opacity={0.15} transform={`rotate(${i * 22.5 + f * 0.4})`} />)}</g>
        <g transform={`translate(0 ${osc(f, 80, 12) + (1 - fly) * -700}) rotate(${(1 - fly) * -25} 960 240)`}><OpenBook x={960} y={150} s={0.7 + 0.5 * fly} turn={turn}><g transform="translate(-176 -10)"><MiniStorm s={1.1} /></g><g transform="translate(176 -70)"><Lantern s={1.7} lit={lit} /></g></OpenBook></g>
        <Star who="young" x={960} y={1480} s={2.3} shadow={false} feel={f < c[1] ? "wow" : "joy"} look={0} pose={{ l: [138, 14], r: [138, 14] }} /></L>
      <L d={0}><Embers n={46} x={420} w={1080} y={-420} h={1900} c="#FFD27A" v={1 + 2 * lit} s={1.3} /></L>
    </Stage>
  );
};

/* ================= 5. a lighthouse, and one owl ================= */
const Owl: React.FC<SceneP> = ({ c }) => {
  const f = useCurrentFrame();
  const inB = c[1] - 18, land = S(f, c[1] - 6, 9), cap = S(f, c[2] - 5, 9);
  return (
    <Shots list={[
      [0, <Stage key="a" z={1 + f * 0.0012}>
        <L d={0}><Sky c={NIGHT} /><Up><Stars n={170} h={1200} /></Up></L><L d={0.1}><Moon x={640} y={-120} r={95} /></L>
        <L d={0.4}><Haze y={760} c="#8FB0DC" /></L><L d={0.7}><Water y={760} a={9} n={5} gap={80} c={["#31608E", "#14264E"]} /></L>
        <L><Lighthouse x={1010} y={920} s={1.55} a={200 - f * 0.5} door={1} />
          <Paper d="M-500 960Q700 880 1010 896T2600 940V1900H-500Z" fill="#23264A" lift={12} /><Glow x={1010} y={840} r={330} o={0.8} flicker />
          {range(16).map((i) => { const q = (f / 58 + i / 16) % 1, turn = q * 7 + 0.6, r = 420 * (1 - q) + 30; return <g key={i} transform={`translate(${1010 + Math.cos(turn) * r} ${-60 + q * 850 + Math.sin(turn) * 40}) rotate(${osc(f, 30, 16, i / 5)}) scale(${(1.35 - q * 0.8) * Math.min(1, q * 8)})`}><Volume c={COVERS[i % 6]} /></g>; })}</L>
        <L d={0}><Embers n={20} x={420} w={1080} y={-300} h={1600} v={0.5} /></L>
      </Stage>],
      [inB, <Stage key="b" z={kf(f, [inB, c[2], c[2] + 12], [1.0, 1.03, 1.08])} x={kf(f, [inB, c[2], c[2] + 12], [0, 0, 20])} y={kf(f, [inB, c[2]], [0, -10])}>
        <Library><L>
          <Star who="ezra" x={680} y={930} s={1.62} feel={f > c[2] ? "smug" : "happy"} talk={f < c[2] + 6} look={0.9} pose={{ l: [18, 6], r: [34, 20] }} holdR={null} />
          <g transform="translate(1190 930)">{[330, 290, 345, 300, 320].map((w, i) => <g key={i} transform={`translate(${(i % 2) * 16 - 8} ${-i * 50})`}><Paper d={rr(-w / 2, -50, w, 48, 8)} fill={COVERS[i]} lift={6} dir={1} /><rect x={-w / 2 + 12} y={-39} width={w - 40} height={26} fill="#FFF3DC" opacity={0.85} /></g>)}</g>
          <g transform={`translate(1190 ${682 - (1 - land) * 900}) scale(1.3)`}><Star who="otto" shadow={false} feel={f < c[1] + 14 ? "wow" : f < c[2] ? "calm" : "smug"} look={f > c[2] ? 0 : -0.6} pose={f < c[1] + 8 ? { l: [120, 20], r: [120, 20] } : f > c[2] - 6 ? { l: [40, 40], r: [40, 40] } : { l: [16, 8], r: [16, 8] }} />
            {f > c[2] - 6 ? <g transform={`translate(0 ${-376 - (1 - cap) * 420}) rotate(-6)`}><Paper d="M-92 0Q-104 -66 0 -78Q104 -66 92 0Z" fill="#FFFDF6" lift={6} dir={1} /><path d="M-94 -2Q0 -26 94 -2L90 26Q0 4 -90 26Z" fill={EZ.coat} /><circle cy={-6} r={13} fill={EZ.brass} /></g> : null}</g>
        </L></Library>
      </Stage>],
    ]} />
  );
};

/* ================= 6. how it works ================= */
const How: React.FC<SceneP> = ({ c }) => {
  const f = useCurrentFrame();
  const panel = (i: number, glow: string, label: string, art: React.ReactNode) => {
    const e = S(f, c[i] - 6, 12);
    if (f < c[i] - 6) return null;
    const last = i === 2 || f < c[i + 1] - 6;
    return (
      <g transform={`translate(${960 + (i % 2 ? 1 : -1) * (1 - e) * 1200} ${-120 + i * 372}) rotate(${(i - 1) * 1.4 * (i % 2 ? -1 : 1)}) scale(${last ? 1.03 : 0.98})`}>
        <Glow x={0} y={0} r={620} c={glow} o={last ? 0.6 : 0.2} /><Paper d={rr(-436, -172, 872, 344, 18)} fill="#B8843E" lift={18} dir={1} />
        <svg x={-414} y={-150} width={828} height={300} viewBox="-414 -150 828 300">{art}</svg>
        <g transform="translate(-196 -158) rotate(-3)"><Paper d={rr(-210, -44, 420, 88, 14)} fill="#FFF3DC" lift={8} dir={1} /><T y={2} size={56} font="head">{label}</T></g>
      </g>
    );
  };
  return (
    <Stage z={1.0 + f * 0.0005}>
      <Library>
        <L d={0}><Grade c="#1A1030" o={0.45} /></L>
        <L>
          {panel(0, "#8FB8FF", "My trouble", <><rect x={-414} y={-150} width={828} height={300} fill="#22335C" /><g transform="translate(-480 -150) scale(.5)"><CloudBank y={0} c="#141A34" lit="#55669A" seed="p" flip r={110} n={18} /></g><Bolt x={270} y={-110} s={0.42} o={0.4 + flash(f, c[0] + 2) * 0.6} /><Boat x={60} y={82 + osc(f, 40, 8)} s={0.62} r={osc(f, 50, 10)} sail="#EADCC0"><Star who="young" x={-90} y={-20} s={0.56} shadow={false} feel="wow" wind={1} pose={{ l: [120, 20], r: [120, 20] }} /></Boat><g transform="translate(-480 0) scale(.5)"><Water y={200} a={24} sharp={0.5} n={3} /></g></>)}
          {panel(1, "#FFC46B", "The book", <><rect x={-414} y={-150} width={828} height={300} fill="#5A2F4A" />{range(13).map((i) => <path key={i} d="M-8 0L-46 -620H46L8 0Z" fill="#FFD98A" opacity={0.28} transform={`translate(60 70) rotate(${-96 + i * 16 + osc(f, 90, 4)})`} />)}<g transform="translate(60 14)"><OpenBook x={0} y={0} s={0.58} turn={f < c[1] + 24 ? ((f - c[1] + 6) / 15) % 1 : 0}><g transform="translate(-176 0)"><MiniStorm /></g><g transform="translate(176 -40)"><Lantern s={1.6} /></g></OpenBook></g></>)}
          {panel(2, "#8FE0A8", "Your lesson", <><rect x={-414} y={-150} width={828} height={300} fill="#2F7F86" /><Sun x={290} y={-70} r={40} rays /><path d="M-414 96Q0 40 414 96V150H-414Z" fill="#5FA377" /><g transform="translate(-60 126) scale(.86)"><Chest x={0} y={0} open={1} gold={R(f, c[2], 22)} /></g><g transform={`translate(190 116) scale(${0.3 + 0.75 * S(f, c[2] + 4, 9)})`}><path d="M0 0Q-6 -80 0 -150" stroke="#2F6B45" strokeWidth={13} fill="none" /><path d="M0 -70Q-66 -80 -74 -130Q-14 -130 0 -70ZM0 -104Q56 -112 68 -166Q10 -166 0 -104Z" fill="#8CD08A" /></g></>)}
        </L>
      </Library>
    </Stage>
  );
};

/* ================= 7. lose a boat, or subscribe ================= */
const BELL = "M0 -52Q36 -48 36 -6Q36 18 50 30H-50Q-36 18 -36 -6Q-36 -48 0 -52ZM-14 38H14Q10 54 0 54Q-10 54 -14 38Z";
export const Subscribe: React.FC<{ t: number; press: number; s?: number }> = ({ t, press, s = 1 }) => {
  const f = useCurrentFrame();
  const down = f >= press && f < press + 5 ? 0.9 : 1, done = R(f, press, 6);
  const ring = f > press ? osc(f, 9, 16) * Math.exp(-(f - press) / 26) : 0;
  return (
    <Pop t={t} s={s * down}>
      <Glow x={0} y={0} r={520} c="#FFB36B" o={0.55} />
      <Paper d={rr(-360, -80, 720, 160, 80)} fill={mix(EZ.scarf, EZ.brass, done)} lift={16} dir={1} />
      <T x={-54} y={3} size={88} font="head" fill={done > 0.5 ? EZ.coat : "#FFF8EA"}>Subscribe</T>
      <g transform={`translate(262 0) rotate(${ring} 0 -46)`}><path d={BELL} fill={done > 0.5 ? EZ.coat : "#FFF8EA"} /></g>
      {f > press ? range(12).map((i) => { const q = R(f, press, 22); return <path key={i} d="M0 -10V-54" stroke="#FFE27A" strokeWidth={12} strokeLinecap="round" opacity={1 - q} transform={`rotate(${i * 30}) translate(0 ${-130 - q * 170}) scale(1 ${1 - q * 0.5})`} />; }) : null}
    </Pop>
  );
};
const Choice: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const split = R(f, c[2] - 26, 20), edge = 1560 - split * 1200, crash = c[1] + 8, sink = R(f, crash, 40);
  return (
    <>
      <Stage z={1.02 + f * 0.0005} x={shake(f, crash, 22)} y={split * 290 + shake(f, crash, 18)}>
        <L d={0}><Sky c={STORM} /><Bolt x={1290} y={-160} o={flash(f, crash)} /></L>
        <L d={0.2}><Up y={-330}><CloudBank y={60} c="#1C2443" lit="#4C5E92" seed="q" flip r={170} v={2} /></Up></L>
        <L d={0.6}><Water y={470} a={26} sharp={0.6} n={3} c={["#2E4E6B", "#264360"]} /></L>
        <L><g transform={`translate(${kf(f, [0, crash], [-190, 40])} ${sink * 130}) rotate(${sink * -24} 960 700)`}><Loaded x={900} y={690} s={1.16} a={26} sharp={0.6} k={3} lit={1 - sink} crates={6 - Math.round(sink * 4)}><Star who="young" x={-20} y={-26} s={0.8} shadow={false} feel={f < c[1] - 6 ? "smug" : "wow"} look={0.8} wind={1} pose={f < c[1] - 6 ? { l: [44, -96], r: [110, 10] } : { l: [124, 30], r: [124, 30] }} /></Loaded></g>
          <Paper d="M1120 980L1200 700L1270 640L1330 440L1420 560L1480 520L1620 980Z" fill="#10172F" lift={14} /><path d="M1330 440L1420 560L1480 520L1620 980H1440L1390 640Z" fill="#26345A" />
          {sink > 0 ? range(6).map((i) => <Crate key={i} x={1000 + (i - 2) * 90 * sink} y={600 - Math.sin(sink * Math.PI) * (200 + i * 40) + sink * 60} s={0.6} r={sink * 260 + i * 40} />) : null}</L>
        <L d={1.05}><Water y={760} a={28} sharp={0.6} n={6} gap={90} k0={3} c={["#20405C", "#0E1733"]} /></L>
        <L d={0}><TallRain o={0.55} slant={0.4} /></L><White o={flash(f, crash) * 0.5} />
      </Stage>
      {split > 0 ? (
        <div style={{ position: "absolute", inset: 0, clipPath: `polygon(0 ${edge + 420 + 50}px, 100% ${edge + 420 - 50}px, 100% 100%, 0 100%)` }}>
          <Stage z={1.02}>
            <L d={0}><g transform="translate(0 330)"><Sky c={["#1E9AC0", "#6CD0D2", "#FFF0C0"]} /></g></L><L d={0.1}><Sun x={1290} y={600} r={78} rays /></L>
            <L d={0.6}><Water y={760} a={6} n={3} c={["#38B6BE", "#1C8FA6"]} crest="#E8FFFA" /><Shine x={1290} y={780} n={6} /></L>
            <L d={0.8}><Gull x={620 + (f - c[2]) * 2} y={560 + osc(f, 60, 16)} s={0.9} /></L>
            <L><g transform={`translate(${kf(f, [c[2] - 26, dur], [-160, 60])} 0)`}><Loaded x={930} y={880} s={0.98} a={7} k={3} sail="#FFF6E0" crates={6}><Star who="ezra" x={-60} y={-26} s={0.74} shadow={false} feel="joy" look={0.5} pose={{ l: [140, 14 + osc(f, 12, 16)], r: [30, 20] }} /><g transform="translate(150 -160)"><Star who="otto" s={0.42} shadow={false} feel="joy" pose={{ l: [130, 12], r: [130, 12] }} /></g></Loaded></g></L>
            <L d={1.05}><Water y={905} a={8} n={6} gap={90} k0={3} c={["#1C8FA6", "#125A78"]} crest="#E8FFFA" /></L>
          </Stage>
        </div>
      ) : null}
      <Stage><L><g transform="translate(960 360) rotate(-4)"><Subscribe t={c[2] - 6} press={c[2] + 16} s={1.08} /></g></L></Stage>
    </>
  );
};

/* ================= 8. come on in ================= */
const Door: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const open = R(f, c[0] - 4, 14), lamp = S(f, c[1], 12), away = c[1] - 10;
  const into = R(f, dur - 12, 12);
  return (
    <Stage z={kf(f, [0, away, away + 26], [2.15, 2.3, 1.0])} y={kf(f, [0, away, away + 26], [250, 250, 0])} x={kf(f, [away, away + 26], [-20, 0])}>
      <L d={0}><Sky c={NIGHT} /><Up><Stars n={170} h={1200} /></Up></L><L d={0.4}><Haze y={760} c="#8FB0DC" /></L>
      <L d={0.7}><Water y={770} a={9} n={5} gap={80} c={["#31608E", "#14264E"]} /></L>
      <L><Lighthouse x={960} y={930} s={1.2} lit={lamp} a={214 - R(f, c[1], dur - c[1]) * 70} door={open} />
        <Paper d="M-500 960Q600 890 960 902T2600 940V1900H-500Z" fill="#23264A" lift={12} /><Glow x={960} y={820} r={420} o={0.95 * open} flicker />
        <Star who="ezra" x={830} y={930} s={0.6} feel="happy" look={0} talk={f < c[1] + 24} pose={{ l: [130, 18 + osc(f, 16, 18)], r: [40, 30] }} holdR={<Lantern s={1.05} />} />
        <g transform="translate(1086 930)"><Star who="otto" s={0.44} feel="joy" look={0} pose={{ l: [130, 12], r: [130, 12 + osc(f, 14, 14)] }} /></g></L>
      <L d={0}><Embers n={34} x={420} w={1080} y={-420} h={1900} /></L>
      {f > away + 12 ? <L d={0}>
        <Big x={960} y={-240} t={away + 14} size={80} fill="#FFE7B0">Exquisitenlightenment</Big>
        <g opacity={R(f, away + 26, 12)}><T x={960} y={-150} size={64} font="hand" fill="#FFF3DC">Money books, told as stories</T></g>
        <g transform="translate(960 -42)"><Subscribe t={away + 34} press={away + 58} s={0.72} /></g>
      </L> : null}
      <White o={into} c={STORM[0]} />
    </Stage>
  );
};

const film: Film = { boat: BoatScene, dont: Dont, mistakes: Mistakes, book: Book, owl: Owl, how: How, choice: Choice, door: Door };
export default film;
