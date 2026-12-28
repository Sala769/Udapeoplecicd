import { useCurrentFrame } from "remotion";
import type { SceneP } from "../Film";
import { Broom, Carriage, Horse } from "../carriage";
import { Lantern, Star } from "../cast";
import { Burst, Glints } from "../cuts";
import { Boat, Chest, Crate, Gull, Lamp, Lighthouse, Quay, Shine, Town, Water } from "../harbor";
import { Big, Draw, L, Paper, Pop, R, S, Stage, T, Tag, at, dark, kf, mix, osc, range, rnd, rr } from "../lib";
import { Embers, Glow, Grade, Haze } from "../light";
import { Bag, Coin, Drift, Sky, Snow, Stack, Stars, Sun } from "../props";
import { Folk, Villager } from "../villagers";
import { Lamproom, Moon } from "./ezra";
import { Loaf, Steam } from "./makeover-sample";

/** The Psychology of Money, Ezra's half: the golden carriage, the long winter and Marta's broom. */
export type C3 = [string, string, string];
export const NIGHT: C3 = ["#0E1436", "#23356B", "#4E6E9C"];
export const DUSK: C3 = ["#33306E", "#B0588A", "#FFB37A"];
export const MORNING: C3 = ["#3F8FC8", "#9AD3E2", "#FFEBC0"];
export const WINTER: C3 = ["#33467E", "#7D97C6", "#D5DEEE"];
export const RED = "#D2402F", BRASS = "#E9B44C", GOLD = "#FFC46B";

/** The harbour front of Lantern Bay. `ice` runs from open water (0) to a frozen bay (1). */
export const Bay: React.FC<{ sky: C3; ice?: number; night?: boolean; lit?: number; sun?: [number, number]; quay?: number; light?: number; town?: number }> = ({ sky, ice = 0, night, lit = 0.4, sun = [1430, 300], quay = 850, light = 0, town = 0 }) => (
  <>
    <L d={0}><Sky c={sky} />{night ? <Stars n={110} h={560} /> : null}</L>
    <L d={0.08}>{night ? <Moon x={sun[0]} y={sun[1]} r={80} /> : <><Glow x={sun[0]} y={sun[1]} r={720} c="#FFE0A0" o={0.65} /><Sun x={sun[0]} y={sun[1]} r={82} c={ice > 0.5 ? "#F4F1DC" : "#FFE08A"} rays={ice < 0.5} /></>}</L>
    <L d={0.25}><Paper d="M-600 700L-160 470L60 590L380 430L700 640L1000 520L1360 660L1800 450L2100 560L2600 500V1500H-600Z" fill={mix(mix("#5B6EA8", sky[2], 0.35), "#E8EEF8", ice * 0.55)} lift={14} /></L>
    <Haze y={650} c={sky[2]} o={0.65} />
    <L d={0.4}><Lighthouse x={1740} y={720} s={0.42} lit={light} /></L>
    <L d={0.5}>{ice > 0.6 ? <><Paper d="M-600 690H2600V1500H-600Z" fill={mix("#DDE8F5", sky[1], 0.3)} lift={12} /><g stroke="#8FA8CC" strokeWidth={5} fill="none" opacity={0.7}>{range(9).map((i) => <path key={i} d={`M${-200 + i * 280} ${712 + (i % 3) * 22}l70 22l-24 26l96 30M${-130 + i * 280} ${734 + (i % 3) * 22}l60 -12`} />)}</g></> : <Water y={680} a={6} n={4} gap={34} c={night ? ["#31608E", "#1C3C6A"] : ["#4FA3B8", "#2B6F94"]} />}</L>
    {town ? <L d={0.55}><Town y={790} c={mix("#6B5A8E", sky[1], 0.25)} lit={lit} s={town} x={-240} n={9} /></L> : null}
    <L d={0.95}><Quay y={quay} c={ice > 0.5 ? "#8C93B8" : night ? "#4F4A74" : "#A9836E"} />{ice > 0.5 ? <path d={`M-500 ${quay - 8}Q300 ${quay - 34} 960 ${quay - 10}T2500 ${quay - 14}V${quay + 40}Q1500 ${quay + 22} 900 ${quay + 44}T-500 ${quay + 36}Z`} fill="#F4F8FF" /> : null}</L>
  </>
);
const CROWD: Villager[] = ["baker", "smith", "inn"];
export const Wealthy: React.FC<{ x?: number; s?: number; feel?: "smug" | "joy" | "worry" | "sad" }> = ({ x = -28, s = 0.4, feel = "smug" }) => <Star who="young" x={x} y={-190 + 105 * (s / 0.4)} s={s * 1.35} feel={feel} look={0.7} shadow={false} pose={{ l: [20, 20], r: [130 + osc(useCurrentFrame(), 22, 14), 10] }} />;

/* ================= 1. the golden carriage ================= */
export const Reveal: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const x = kf(f, [0, c[0] - 2], [-700, 830]);
  const go = f < c[0] - 2;
  const sweep = R(f, c[1] - 4, 30);
  return (
    <Stage z={kf(f, [0, c[0], c[1], c[2], c[3], dur], [1.0, 1.06, 1.34, 1.72, 1.5, 1.2])} x={kf(f, [0, c[0], c[1], c[2], c[3], dur], [-160, -40, -110, -150, -130, 0])} y={kf(f, [0, c[0], c[2], c[3], dur], [0, 20, 130, 220, 80])}>
      <Bay sky={DUSK} sun={[1330, 520]} town={0.8} lit={0.75} quay={870} />
      <L d={0.7}><Lamp x={260} y={880} s={0.95} lit={1} /><Lamp x={1620} y={880} s={0.95} lit={1} /></L>
      <L>
        <Glow x={x - 20} y={700} r={760} c="#FFD36B" o={0.55} />
        <Horse x={x + 500} y={950} s={1.05} walk={go ? 1.5 : 0} plume />
        <Carriage x={x} y={960} s={1.35} run={x} lamps={1} bells={f > c[3] - 3 ? 1.2 * Math.exp(-(f - c[3]) / 40) : go ? 0.6 : 0.15} inside={<Wealthy feel={f > c[0] - 6 ? "joy" : "smug"} />} />
        {sweep > 0 && sweep < 1 ? <path d={`M${x - 330 + sweep * 560} 440l70 0l-90 420l-70 0z`} fill="#FFF8D8" opacity={0.55 * Math.sin(sweep * Math.PI)} style={{ mixBlendMode: "screen" }} /> : null}
        {!go ? <Glints t={c[0]} at={[[x - 250, 560], [x - 60, 430], [x + 190, 610], [x + 60, 800], [x - 160, 780]]} s={1.2} /> : null}
        {f > c[3] ? range(8).map((i) => { const q = R(f, c[3] + (i % 4) * 5, 34); return q < 1 ? <path key={i} d="M-6 8V-22L12 -26V4" transform={at(x + (i < 4 ? -190 : 200) + Math.cos(i) * 70, 850 - q * 190, 1.2, i * 9 - 30)} stroke="#FFE27A" strokeWidth={6} fill="none" opacity={1 - q} /> : null; }) : null}
      </L>
      <L d={0}><Embers n={18} c="#FFD98A" v={0.5} /></L>
    </Stage>
  );
};
export const Parade: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const x = f * 5.2, happy = f > c[6] - 6;
  const people = range(11);
  return (
    <Stage x={x} z={kf(f, [0, c[5], c[6], dur], [1.12, 1.0, 1.0, 1.14])} y={kf(f, [0, c[6], dur], [20, 0, 40])}>
      <L d={0}><Sky c={DUSK} /></L><L d={0.03}><Glow x={1300} y={420} r={800} c="#FF9A5C" o={0.6} /><Sun x={1300} y={420} r={95} c="#FFD08A" /></L>
      <L d={0.2}><Water y={620} a={7} n={3} c={["#8A5C9E", "#4E4482"]} crest="#FFD0B0" /><Boat x={900} y={690} s={0.4} sail="#FFE6C0" /></L>
      <L d={0.55}><Town y={830} c="#6B4A86" lit={0.75} s={1} x={-300} n={26} /></L><Haze y={820} c="#FFB08A" o={0.4} />
      <L d={0.95}><Quay y={850} x0={-900} x1={5200} c="#6F5480" /></L>
      <L>
        {people.map((i) => { const px = 120 + i * 330; const rel = (x + 900 - px) / 500; const who = CROWD[i % 3]; return <Folk key={i} who={who} x={px} y={905} s={0.92} feel={Math.abs(rel) < 1.5 ? "wow" : "calm"} look={Math.max(-1, Math.min(1, rel * 1.6))} pose={Math.abs(rel) < 1 ? { l: [60, 95], r: [60, 95] } : { l: [18, 8], r: [18, 8] }} />; })}
        <Glow x={x + 860} y={760} r={700} c="#FFD36B" o={0.5} />
        <Horse x={x + 1370} y={1010} s={1.1} walk={1.2} plume /><Carriage x={x + 860} y={1020} s={1.42} run={f * 5.2} lamps={1} bells={0.5} inside={<Wealthy feel={happy ? "joy" : "smug"} />} />
        <Glints at={[[x + 620, 560], [x + 820, 470], [x + 1080, 650]]} s={1.1} />
        {happy ? range(26).map((i) => { const y = ((rnd("cf" + i, 0, 900) + (f - c[6]) * rnd("cv" + i, 5, 9)) % 1100) - 60; return <rect key={i} x={x + rnd("cx" + i, 100, 1850) + osc(f, 40, 24, i / 5)} y={y} width={16} height={24} rx={3} fill={["#FFE27A", RED, "#8FD0FF", "#FFF3DC"][i % 4]} transform={`rotate(${f * 6 + i * 40} ${x + rnd("cx" + i, 100, 1850)} ${y})`} />; }) : null}
      </L>
      <L d={1.35}>{range(6).map((i) => <g key={i} transform={`translate(${300 + i * 900} 1120)`}><path d="M-70 0V-170Q-60 -250 0 -250Q60 -250 70 -170V0Z" fill="#2B2048" /><circle cy={-300} r={58} fill="#2B2048" />{i % 2 ? <path d="M-86 -324H86L58 -346Q50 -400 0 -400Q-50 -400 -58 -346Z" fill="#2B2048" /> : null}</g>)}</L>
    </Stage>
  );
};
export const Purse: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const tip = R(f, c[8] - 22, 16);
  const moth = Math.max(0, f - c[8] + 4);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.16])} x={kf(f, [0, dur], [-30, 40])}>
      <Bay sky={["#23275E", "#6B4A86", "#E08A78"]} sun={[1500, 560]} town={0.8} lit={0.85} quay={840} />
      <L d={0.8}><Glow x={470} y={640} r={620} c="#FFD36B" o={0.5} /><Carriage x={430} y={900} s={1.3} lamps={1} /></L>
      <L>
        <Chest x={1510} y={985} s={1.45} open={R(f, 6, 14)} gold={0} />
        <Star who="young" x={1080} y={1300} s={2.3} feel={f > c[8] - 10 ? "worry" : "calm"} look={0.5} pose={{ l: [26, 14], r: [78, 24 + tip * 20] }} shadow={false} holdR={<g transform={`translate(6 6) rotate(${tip * 176}) scale(.9)`}><g transform="translate(0 128)"><Bag /></g></g>} />
        {moth > 0 ? <g transform={`translate(${1335 + moth * 1.6 + osc(f, 30, 40)} ${800 - moth * 3.4}) scale(1.5)`} fill="#D9CFC0"><path d={`M0 0Q${-34 + osc(f, 6, 12)} -34 -40 -6Q-34 20 0 6ZM0 0Q${34 - osc(f, 6, 12)} -34 40 -6Q34 20 0 6Z`} /><ellipse rx={5} ry={14} fill="#6B5A50" /></g> : null}
        {f > c[8] + 8 ? <Tag t={c[8] + 8} x={1500} y={330} size={66} font="head" fill={RED} ink="#fff" r={4}>Coins left: 0</Tag> : null}
      </L>
      <L d={0}><Embers n={10} v={0.4} /></L>
    </Stage>
  );
};

/* ================= 2. the long winter ================= */
export const IceBay: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const ice = R(f, c[1] - 8, 26), snow = R(f, 0, 40);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.02, 1.12, 1.24])} x={kf(f, [0, dur], [-70, 90])} y={kf(f, [0, dur], [0, 40])}>
      <L d={0}><Sky c={[mix("#33306E", "#1C2A58", snow), mix("#8A5C9E", "#4F689E", snow), mix("#E0A090", "#A9BBDD", snow)]} /></L>
      <L d={0.25}><Paper d="M-600 700L-160 470L60 590L380 430L700 640L1000 520L1360 660L1800 450L2100 560L2600 500V1500H-600Z" fill={mix("#6A6C9E", "#B9C8E6", snow)} lift={14} /></L><Haze y={650} c="#C6D4F0" o={0.6} />
      <L d={0.45}><Town y={730} c={mix("#6B5A8E", "#8FA0C8", snow * 0.6)} lit={0.35} s={0.6} x={-120} n={16} /></L>
      <L d={0.7}><g opacity={1 - ice}><Water y={735} a={8} n={5} gap={50} c={["#4A6E9C", "#22406C"]} /></g></L>
      <L d={0.7}><g opacity={ice}><Paper d="M-600 735H2600V1500H-600Z" fill="#D3E1F3" lift={12} /><path d="M-600 790Q400 760 2600 800V830Q500 800 -600 826Z" fill="#fff" opacity={0.7} /></g>
        {range(4).map((i) => <Draw key={i} d={`M${200 + i * 460} ${800 + i * 40}l90 40l-40 50l130 70l-60 60l120 90`} t={c[1] - 4 + i * 5} len={22} stroke="#7F9CC8" w={8} />)}
        {[[420, 850, 0.62, -7, RED], [1050, 830, 0.52, 5, "#27547A"], [1590, 890, 0.7, -4, "#E0A83E"]].map(([x, y, s, r, col], i) => <g key={i} transform={`translate(0 ${osc(f, 60, 6 * (1 - ice), i / 3)})`}><Boat x={x as number} y={y as number} s={s as number} r={(r as number) * ice} c={col as string} /><g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-7} y={-330} width={14} height={280} fill="#6b432a" /><path d="M-90 -250H90" stroke="#6b432a" strokeWidth={10} /><path d={`M-90 -250q90 ${40} 180 0l-6 26q-84 36 -168 0z`} fill="#EADCC0" /><g opacity={ice} fill="#fff"><path d="M-250 -62Q-120 -96 0 -70T250 -72Q120 -40 0 -46T-250 -62Z" /><path d="M-100 -258H100L90 -272H-90Z" /></g></g><path d={`M${(x as number) - 230 * (s as number)} ${(y as number) + 40 * (s as number)}h${460 * (s as number)}l-30 34h${-400 * (s as number)}z`} fill="#D3E1F3" opacity={ice} /></g>)}
      </L>
      <L><Paper d="M-500 990Q300 930 1000 980T2500 960V1700H-500Z" fill="#F4F8FF" lift={16} /><Star who="young" x={960} y={1010} s={0.94} feel={f > c[1] ? "wow" : "worry"} look={osc(f, 90, 0.7)} wind={1} pose={{ l: [30, 110], r: [30, 110] }} />
        <Crate x={330} y={1010} s={0.9} /><Crate x={430} y={1024} s={0.7} r={8} /><path d="M284 926q50 -22 96 0z" fill="#fff" /></L>
      <L d={1.4}><Snow n={120} wind={6} s={1.3} /></L><L d={2}><Snow n={34} wind={11} s={2.3} /></L><Grade c="#6F86C0" o={0.16} />
    </Stage>
  );
};
export const Burning: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const throwAt = c[3] - 2, q = R(f, throwAt, 22, (t) => t);
  const flare = f > throwAt + 20 ? Math.exp(-(f - throwAt - 20) / 26) : 0;
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.2])} x={kf(f, [0, dur], [-40, 30])} y={30}>
      <Lamproom warm={0.75 + flare * 0.7}>
        <L>
          <g transform="translate(1560 980)">{range(4).map((i) => <g key={i} transform={`translate(${(i % 2) * 40 - 10} ${-i * 62}) rotate(${(i % 2) * 6 - 3})`}><Paper d={rr(-150, -60, 300, 60, 24)} fill={i % 2 ? "#B02A3A" : "#D2402F"} lift={7} dir={1} /><path d="M-110 -30H110" stroke="#FFC46B" strokeWidth={5} strokeDasharray="4 16" strokeLinecap="round" /></g>)}</g>
          <Star who="young" x={560} y={990} s={1.55} feel={f > throwAt + 16 ? "smug" : "worry"} look={0.9} pose={{ l: [26, 104], r: f < throwAt ? [96, 40] : f < throwAt + 14 ? [130, 6] : [34, 100], lean: osc(f, 4, 0.7) }} holdR={f < throwAt ? <g transform="translate(20 -10) rotate(-12) scale(.62)"><Paper d={rr(-150, -30, 300, 66, 24)} fill={RED} lift={6} dir={1} /></g> : null} />
          {q > 0 && q < 1 ? <g transform={`translate(${760 + q * 220} ${560 + q * 220 - Math.sin(q * Math.PI) * 130}) rotate(${q * 220}) scale(.62)`}><Paper d={rr(-150, -30, 300, 66, 24)} fill={RED} lift={6} dir={1} /></g> : null}
          <Glow x={980} y={770} r={420 + flare * 700} c="#FF8A3C" o={0.4 + flare * 0.5} />
          <path d="M508 700q-120 60 -98 250q120 40 300 0q20 -190 -96 -250q-50 40 -106 0z" fill="#6A7FB0" opacity={0.92} /><path d="M430 800h260M420 870h284M560 720v240M480 730v230M640 730v230" stroke="#8FA4D0" strokeWidth={6} opacity={0.7} />
          <g transform="translate(300 940)"><Lantern s={1.1} lit={0} /></g>
        </L>
      </Lamproom>
      <L d={1.5}><Snow n={26} s={0.9} /></L>{flare > 0 ? <Embers n={40} x={760} w={460} v={4} /> : null}
    </Stage>
  );
};
export const Sale: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const mx = kf(f, [c[5] - 26, c[5] + 34], [2080, 1420]), here = f > c[5] - 26, purse = S(f, c[6] + 6, 11);
  return (
    <Stage z={kf(f, [0, c[5], dur], [1.0, 1.06, 1.24])} x={kf(f, [0, c[5], dur], [-150, 60, 170])} y={kf(f, [0, dur], [0, 50])}>
      <Bay sky={WINTER} ice={1} town={0.75} lit={0.5} sun={[620, 240]} quay={850} />
      <L><Carriage x={560} y={955} s={1.32} snow velvet={false} />
        <g transform={`translate(850 975) rotate(${-4 + osc(f, 60, 2)})`}><rect x={-8} y={-220} width={16} height={220} fill="#7B4A34" /><Paper d={rr(-150, -330, 300, 130, 12)} fill="#FFF3DC" lift={10} dir={1} /><T y={-264} size={64} font="head" fill={RED}>For sale</T><path d="M-156 -330Q-80 -362 0 -342T156 -330Z" fill="#fff" /></g>
        <Star who="young" x={1080} y={975} s={1.2} feel={f < c[5] - 10 ? "sad" : "wow"} look={here ? 0.9 : osc(f, 80, 0.9)} pose={{ l: [24, 100], r: [24, 100] }} />
        {here ? <><Folk who="sweep" x={mx} y={985} s={1.24} feel="happy" look={-0.8} pose={{ walk: mx > 1421 ? 1.3 : 0, l: mx > 1421 ? [24, 20] : [70, 34 * purse], r: [34, 40] }} holdL={purse > 0.02 ? <g transform={`translate(-10 60) scale(${0.72 * purse})`}><Bag /></g> : null} holdR={<g transform="translate(4 -30)"><Broom s={0.86} r={6} /></g>} />{purse > 0.3 ? <><Glow x={mx - 150} y={800} r={380 * purse} o={0.8} flicker /><Glints t={c[6] + 8} at={[[mx - 210, 720], [mx - 90, 690], [mx - 150, 880]]} /></> : null}</> : null}
      </L>
      <L d={1.4}><Snow n={80} wind={2} s={1.2} /></L><Grade c="#7F94CC" o={0.14} />
    </Stage>
  );
};
export const Memory: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const x = kf(f, [0, dur], [260, 1750]);
  const sweep = osc(f, 26, 1);
  return (
    <Stage z={1.08} x={kf(f, [0, dur], [-90, 90])}>
      <Bay sky={["#8A7A9E", "#D9B8A8", "#FFE8C8"]} town={0.8} lit={0.1} sun={[420, 300]} />
      <L><Gull x={1200 - f * 2} y={250} s={0.8} />
        <Folk who="sweep" x={1010} y={900} s={1.16} feel={f > c[7] - 14 ? "sad" : "happy"} look={x > 1010 ? 0.8 : -0.8} pose={{ l: [40, 60 + sweep * 14], r: [66 + sweep * 10, 40], lean: sweep * 3 }} holdR={<g transform={`translate(-10 10) rotate(${sweep * 14})`}><Broom s={0.9} r={-10} /></g>} />
        {range(7).map((i) => { const q = ((f / 26 + i / 7) % 1); return <path key={i} d="M0 -12Q12 -2 0 14Q-12 -2 0 -12Z" fill="#C9853A" transform={at(1090 + q * 180, 900 - Math.sin(q * 3) * rnd("lf" + i, 10, 60), 1.3, q * 300)} opacity={1 - q} />; })}
        <Star who="young" x={x} y={1000} s={1.42} feel="smug" look={1} pose={{ walk: 1.2, lean: -5, l: [44, -96] }} />
        {f > c[7] ? <g transform="translate(1010 390)"><Pop t={c[7]} x={0} y={0}><Paper d="M-100 -52H100Q114 -52 114 -36V24Q114 40 98 40H20L0 76L-16 40H-98Q-114 40 -114 24V-36Q-114 -52 -100 -52Z" fill="#FFF8EA" lift={8} dir={1} /><T size={58} font="hand" fill="#8C8794">. . .</T></Pop></g> : null}
      </L>
      <Grade c="#E8B080" o={0.32} /><L d={0}><rect x={-60} y={-60} width={2040} height={1200} fill="none" stroke="#3B2430" strokeWidth={190} opacity={0.18} /></L>
    </Stage>
  );
};
export const Question: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const a = R(f, 2, 10), b = R(f, 12, 12);
  const tilt = kf(f, [0, c[8] - 6, c[8] + 16, c[9] - 4, c[9] + 20], [0, 0, -7, -7, 12]);
  return (
    <Stage z={kf(f, [0, c[9], dur], [1, 1.05, 1.16])}>
      <L d={0}><rect x={-100} y={-100} width={2120} height={1280} fill="#1C2550" />{range(18).map((i) => <path key={i} d="M-40 0L-190 -1900H190L40 0Z" fill="#2A3670" opacity={0.7} transform={`translate(960 560) rotate(${i * 20 + f * 0.2})`} />)}<Glow x={960} y={480} r={900} o={0.4} /></L>
      <L><Paper d="M930 1010L950 300H970L990 1010Z" fill="#8C5A3A" lift={10} dir={1} /><Paper d="M800 1010H1120L1160 1060H760Z" fill="#6B432A" lift={10} dir={1} />
        <g transform={`translate(960 330) rotate(${tilt})`}><Paper d={rr(-640, -14, 1280, 28, 12)} fill={BRASS} lift={8} dir={1} /><circle r={30} fill={BRASS} stroke="#8A5A1E" strokeWidth={6} />
          {([-1, 1] as const).map((k) => <g key={k} transform={`translate(${k * 600} 0) rotate(${-tilt})`}><path d="M0 0L-230 430M0 0L230 430" stroke="#D9C79F" strokeWidth={6} /><Paper d="M-270 430H270Q250 500 130 510H-130Q-250 500 -270 430Z" fill={BRASS} lift={10} dir={1} />
            {k < 0 ? <g opacity={a}><Carriage x={10} y={428} s={0.78} snow /><Star who="young" x={-150} y={430} s={0.7} feel="worry" look={0.8} pose={{ l: [100, 40], r: [100, 40] }} /></g> : <g opacity={b}><Folk who="sweep" x={-40} y={430} s={0.94} feel="happy" look={-0.7} pose={{ l: [20, 14], r: [40, 40] }} holdR={<g transform="translate(0 -26)"><Broom s={0.8} r={4} /></g>} /><g transform={`translate(140 428) scale(${S(f, c[9] + 4)})`}><Bag s={1.15} /></g></g>}</g>)}
        </g>
        {f > c[9] ? <Burst x={1560} y={760} q={R(f, c[9] + 6, 30)} c="#FFE27A" n={18} /> : null}
        <Big t={c[8] - 60} x={960} y={150} size={96}>How?</Big></L>
      <L d={1.4}><Snow n={60} s={1.2} /></L>
    </Stage>
  );
};

/* ================= 3. the reminder: Marta sweeps four signs clear ================= */
const ICON: React.ReactNode[] = [
  <path key="l" d="M-46 -6H-20V40H-46ZM-12 36V-4L10 -48Q28 -48 24 -26L18 -8H44Q56 -4 50 10L40 36Q36 42 26 42H4Z" fill="#fff" />,
  <path key="c" d="M-50 -36H50V24H-4L-32 52V24H-50Z" fill="#fff" />,
  <path key="s" d="M-50 40Q-48 -14 6 -18V-48L56 -2L6 44V14Q-28 14 -50 40Z" fill="#fff" />,
  <path key="b" d="M0 -52Q36 -48 36 -6Q36 18 50 30H-50Q-36 18 -36 -6Q-36 -48 0 -52ZM-14 38H14Q10 54 0 54Q-10 54 -14 38Z" fill="#fff" />,
];
export const SweepSigns: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const X = [330, 750, 1170, 1590];
  const mx = kf(f, [0, c[1] - 6, c[2], c[3], c[4], c[4] + 18], [-160, 330, 750, 1170, 1590, 2200]);
  const stroke = osc(f, 12, 1);
  return (
    <Stage z={kf(f, [0, dur], [1.0, 1.07])}>
      <Bay sky={WINTER} ice={1} town={0.75} lit={0.6} sun={[960, 200]} quay={800} />
      <L d={0.85}><g transform={`translate(${-260 + f * 7} 0)`}><Carriage x={330} y={830} s={0.72} snow velvet={false} run={f * 7} /><Star who="young" x={70} y={836} s={0.72} feel="grit" look={0.9} pose={{ walk: 1.6, l: [80, 6], r: [80, 6], lean: 13 }} /></g></L>
      <L><Paper d="M-500 850Q600 820 1200 845T2500 840V1700H-500Z" fill="#EDF3FD" lift={14} />
        {X.map((x, i) => {
          const q = R(f, c[i + 1] - 3, 15), e = S(f, c[i + 1], 9), col = [RED, "#16808A", "#7C52D9", "#E0932A"][i];
          return (
            <g key={x} transform={`translate(${x} ${640 - e * 20}) scale(${1 + 0.1 * e * Math.exp(-Math.max(0, f - c[i + 1]) / 22)})`}>
              {q > 0.3 ? <Glow x={0} y={0} r={330} c={col} o={0.55} /> : null}
              <path d="M-90 150V250M90 150V250" stroke="#7B4A34" strokeWidth={24} /><Paper d={rr(-182, -165, 364, 330, 34)} fill={mix("#93A3C8", col, q)} lift={14} dir={1} /><rect x={-160} y={-143} width={320} height={286} rx={24} fill="none" stroke="#fff" strokeWidth={6} opacity={0.5} />
              <g transform={`translate(0 -34) scale(1.65) rotate(${i === 3 ? osc(f, 9, 14) * Math.exp(-Math.max(0, f - c[4]) / 26) * e : 0})`} opacity={0.2 + q * 0.8}>{ICON[i]}</g><T y={104} size={58} font="head" fill="#fff" o={0.2 + q * 0.8}>{["Like", "Comment", "Share", "Subscribe"][i]}</T>
              <g transform={`translate(${q * 330} ${q * q * 260}) rotate(${q * 30})`} opacity={1 - q}><Paper d="M-200 150Q-222 -60 -168 -130Q-110 -204 -30 -176Q60 -216 128 -160Q206 -120 196 150Q90 184 0 160Q-110 184 -200 150Z" fill="#FFFFFF" lift={10} dir={1} /><path d="M-140 40Q-40 0 60 30M-60 -90Q20 -120 90 -80" stroke="#C5D5EE" strokeWidth={11} strokeLinecap="round" fill="none" /></g>
              <Burst x={40} y={40} q={R(f, c[i + 1] - 2, 26)} n={16} s={0.9} />
            </g>
          );
        })}
        <Folk who="sweep" x={mx} y={1050} s={1.42} feel="joy" look={0.7} pose={{ walk: 1.7, l: [96, 20 + stroke * 14], r: [112, 16 + stroke * 18], lean: 4 }} holdR={<g transform={`translate(20 -70) rotate(${172 + stroke * 20})`}><Broom s={1.05} /></g>} />
      </L>
      <L d={1.5}><Snow n={60} s={1.2} /></L>
    </Stage>
  );
};

/* ================= 11. how he got out ================= */
export const Fish: React.FC<{ x: number; y: number; r?: number; s?: number; c?: string }> = ({ x, y, r = 0, s = 1, c = "#7FA6C8" }) => <g transform={at(x, y, s, r)}><Paper d="M-46 0Q-10 -34 40 0L66 -20V20L40 0Q-10 34 -46 0Z" fill={c} lift={4} dir={1} /><circle cx={-24} cy={-5} r={5} fill="#1C2540" /><path d="M-6 -14q12 14 0 28M10 -12q10 12 0 24" stroke={dark(c, 0.3)} strokeWidth={3} fill="none" /></g>;
export const FishCart: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const gold = 1 - R(f, c[1] - 6, 40), swap = f > c[2] - 12;
  const x = swap ? 760 + Math.max(0, f - c[2] - 20) * 3 : 760;
  return (
    <Stage z={kf(f, [0, c[1], c[2], dur], [1.0, 1.3, 1.1, 1.06])} x={kf(f, [0, c[1], c[2], dur], [-30, -120, 0, 90])} y={kf(f, [0, c[1], c[2]], [0, 80, 20])}>
      <Bay sky={WINTER} ice={1} town={0.75} lit={0.5} sun={[1500, 250]} />
      <L>
        {swap ? <><Horse x={x + 470} y={945} walk={f > c[2] + 20 ? 1 : 0} /><Carriage x={x} y={955} s={1.3} gold={0} velvet={false} run={x} cargo={<g>{range(16).map((i) => <g key={i} transform={`translate(0 ${-(1 - S(f, c[2] - 10 + i * 1.5, 11)) * 500})`}><Fish x={-160 + (i % 6) * 58 + (Math.floor(i / 6) % 2) * 26} y={-186 - Math.floor(i / 6) * 34} r={rnd("fr" + i, -30, 30)} s={0.95} c={["#7FA6C8", "#A9BDD6", "#E08A6A"][i % 3]} /></g>)}</g>} /></> : <Carriage x={x} y={955} s={1.3} gold={gold} velvet={false} />}
        {!swap ? <><Folk who="sweep" x={1180} y={975} s={1.25} feel="grit" look={-0.8} pose={{ l: [f > c[1] - 8 ? 96 + osc(f, 9, 22) : 40, 20], r: [30, 40] }} holdL={<path d="M0 0L-74 -20L-90 14L-20 24Z" fill="#8C93A8" stroke="#5c6480" strokeWidth={4} />} />{f > c[1] - 6 ? range(16).map((i) => { const q = ((f - c[1] + 6) / 34 + i / 16) % 1; return <path key={i} d="M-14 0Q0 -16 16 -2Q4 10 -14 0Z" fill="#FFD36B" transform={at(860 + rnd("gx" + i, -210, 120), 560 + rnd("gy" + i, 0, 180) + q * q * 330, 1.3, q * 420 + i * 40)} opacity={1 - q} />; }) : null}</> : <Folk who="sweep" x={x - 480} y={975} s={1.25} feel="joy" look={0.8} pose={{ walk: f > c[2] + 20 ? 1 : 0, l: [20, 10], r: [40, 60] }} />}
        <Star who="young" x={swap ? 1590 : 1500} y={985} s={1.2} feel={f > c[2] ? "wow" : "sad"} look={-0.8} pose={f > c[2] ? { l: [70, 90], r: [70, 90] } : { l: [18, 8], r: [18, 8] }} />
      </L>
      <L d={1.4}><Snow n={70} s={1.2} /></L>
    </Stage>
  );
};
export const Lesson: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const give = R(f, c[3] - 14, 18), k = osc(f, 28, 1);
  const done = f > c[3] + 20;
  return (
    <Stage z={kf(f, [0, dur], [1.04, 1.18])} x={kf(f, [0, dur], [-40, 30])} y={30}>
      <Bay sky={["#4C70B0", "#A9C4E4", "#FFE6C8"]} ice={1} town={0.75} lit={0.3} sun={[960, 270]} />
      <L><Folk who="sweep" x={640} y={980} s={1.42} feel="happy" look={0.8} talk={f < c[3] - 14} pose={{ l: [44, -96], r: done ? [30, 10] : [84, 6] }} />
        <Star who="young" x={1260} y={980} s={1.42} feel={done ? "grit" : give > 0.5 ? "wow" : "worry"} look={-0.8} pose={done ? { l: [70 + k * 10, 40], r: [44, 60 + k * 12], lean: k * 4 } : { l: [84, 6], r: [24, 20] }} holdL={done ? <g transform={`translate(0 6) rotate(${k * 16})`}><Broom s={1.05} r={8} /></g> : null} />
        {!done ? <g transform={`translate(${820 + give * 250} ${770}) rotate(${-8 + give * 16})`}><Broom s={1.1} /></g> : null}
        {done ? range(9).map((i) => { const q = ((f / 24 + i / 9) % 1); return <circle key={i} cx={1010 - q * 200} cy={1000 - Math.sin(q * 3) * rnd("sw" + i, 20, 90)} r={rnd("sr" + i, 10, 24) * (1 - q)} fill="#fff" />; }) : null}
      </L><L d={1.4}><Snow n={40} /></L>
    </Stage>
  );
};
/** His "enough", chalked on the wall by lantern light: a room, a table, a lamp. */
export const EnoughWall: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const lit = S(f, c[7] - 2, 10);
  return (
    <Stage z={kf(f, [0, c[5], c[7], dur], [1.14, 1.02, 1.06, 1.14])} x={kf(f, [0, c[5], c[7], dur], [-60, 0, 40, 70])}>
      <L d={0.4}><rect x={-300} y={-200} width={2600} height={1500} fill="#4A3B5E" />{range(40).map((i) => <rect key={i} x={-200 + (i % 8) * 300 + (Math.floor(i / 8) % 2) * 120} y={-60 + Math.floor(i / 8) * 190} width={210} height={110} rx={14} fill="#564668" opacity={0.6} />)}</L>
      <L d={0}><Grade c="#1B1238" o={0.55 - lit * 0.35} /></L>
      <L><Glow x={1560} y={560} r={1300} o={0.35 + lit * 0.55} flicker />
        <Paper d={rr(230, 120, 1110, 780, 22)} fill="#7B4A34" lift={16} dir={1} /><rect x={262} y={152} width={1046} height={716} fill="#233A4A" />
        <T x={785} y={250} size={104} font="hand" fill="#FFF3D0">{"My enough".slice(0, Math.max(0, Math.floor((f - c[4] + 14) / 2)))}</T>
        <Draw d="M560 316Q780 296 1010 318" t={c[4] + 6} stroke={BRASS} w={8} />
        <g fill="none" stroke="#FFF3D0" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round">
          <Draw d="M350 640V500L450 410L550 500V640ZM420 640V560H480V640M510 440V390H535V460" t={c[5] - 4} len={22} stroke="#FFF3D0" /><Draw d="M660 520H910M690 520V640M880 520V640M720 510Q720 460 785 460Q850 460 850 510M760 440q10 -20 0 -40M800 440q10 -20 0 -40" t={c[6] - 4} len={22} stroke="#FFF3D0" /><Draw d="M1070 480Q1070 410 1125 410Q1180 410 1180 480M1060 490H1190L1200 640H1050ZM1125 610Q1090 570 1125 525Q1160 570 1125 610" t={c[7] - 6} len={20} stroke="#FFE27A" />
        </g>
        {["A warm room", "A full table", "The lamp lit"].map((t, i) => <g key={t} opacity={R(f, c[5 + i], 10)}><T x={450 + i * 337} y={740} size={56} font="hand" fill={i === 2 ? "#FFE27A" : "#FFF3D0"}>{t}</T></g>)}
        <Star who="young" x={1600} y={1130} s={1.95} feel={lit > 0.4 ? "happy" : "calm"} look={-0.8} pose={{ l: [96 + osc(f, 14, 5), 22], r: [40, 60] }} shadow={false} holdR={<g transform="translate(16 0)"><Lantern s={1.1} lit={lit} /></g>} />
      </L><L d={0}><Embers n={14 + Math.round(lit * 16)} /></L>
    </Stage>
  );
};
export const Fifth: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const slide = R(f, c[8] + 4, 24), jar = S(f, c[9] - 14, 12), n = Math.max(0, Math.min(22, (f - c[9]) / 4));
  return (
    <Stage z={kf(f, [0, c[9], dur], [1.16, 1.04, 1.12])} x={kf(f, [0, c[9], dur], [-60, 40, 80])} y={kf(f, [0, dur], [40, 20])}>
      <Lamproom warm={0.8}><L>
        <Paper d="M-200 800H2120V860H-200Z" fill="#A5653F" lift={16} dir={1} /><path d="M-200 860H2120V1300H-200Z" fill="#7B4A34" /><path d="M-200 826H2120" stroke="#C98B5E" strokeWidth={6} opacity={0.6} />
        {range(5).map((i) => { const last = i === 4; return <g key={i} transform={`translate(${420 + i * 130 + (last ? slide * 500 : 0)} ${760 - (last ? Math.sin(slide * Math.PI) * 150 + slide * 0 : 0) - (1 - S(f, c[8] - 34 + i * 5)) * 400})`}>{last && slide >= 1 && jar > 0.5 ? null : <><Coin s={1.35} spin={last ? f / 10 : 0} />{last ? <Glow x={0} y={0} r={190} o={0.7} /> : null}</>}</g>; })}
        <Tag t={c[8] + 6} x={610} y={600} size={54} font="hand">4 to live on</Tag><Tag t={c[8] + 16} x={1440} y={330} size={58} font="head" fill={BRASS} r={4}>1 to keep</Tag>
        <g transform={`translate(1440 ${800 - (1 - jar) * -300})`} opacity={Math.min(1, jar * 2)}><Paper d="M-130 0V-280Q-130 -320 -96 -326H96Q130 -320 130 -280V0Z" fill="#BFE0EC" lift={8} dir={1} edge={0.6} />{range(Math.floor(n)).map((i) => <Coin key={i} x={-88 + (i % 5) * 44 + (Math.floor(i / 5) % 2) * 12} y={-34 - Math.floor(i / 5) * 48} s={0.75} spin={rnd("jc" + i, -0.8, 0.8)} />)}<path d="M-100 -290V-40" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.6} /><rect x={-116} y={-352} width={232} height={34} rx={10} fill="#8C5A3A" /><Paper d={rr(-104, -196, 208, 74, 10)} fill="#FFF3DC" lift={4} dir={1} /><T y={-158} size={42} font="hand" fill="#3B2A4A">Bad winter</T></g>
        <Star who="young" x={170} y={1130} s={1.9} feel="happy" look={0.9} pose={{ l: [20, 20], r: [66, 40] }} shadow={false} /></L></Lamproom>
    </Stage>
  );
};
export const ThreeBoats: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const dull = f > c[11] - 40;
  return (
    <Stage z={kf(f, [0, c[11] - 40, dur], [1.08, 1.0, 1.14])} x={kf(f, [0, dur], [-60, 60])} y={kf(f, [0, dur], [-20, 40])}>
      <Bay sky={MORNING} sun={[1480, 230]} quay={900} light={0} />
      <L d={0.7}>{[[430, 800, 0.62, RED], [900, 770, 0.52, "#27547A"], [1330, 810, 0.62, "#E0A83E"]].map(([x, y, s, col], i) => { const e = S(f, c[10] - 14 + i * 9, 13); return <Boat key={i} x={(x as number) - (1 - e) * 900 + f * 0.3} y={(y as number) + osc(f, 60, 6, i / 3)} s={s as number} r={osc(f, 70, 3, i / 4)} c={col as string} sail="#FFF6E0"><g transform="translate(-60 -76) scale(.7)"><Coin /></g></Boat>; })}</L>
      <L d={0.8}><Water y={840} a={6} n={1} k0={4} c={["#2B6F94", "#2B6F94"]} /></L>
      <L><Quay y={900} c="#A9836E" /><Lamp x={210} y={930} s={0.9} lit={0} />
        <Star who="young" x={680} y={985} s={1.16} feel="calm" look={0.4} pose={{ l: [50, 60 + osc(f, 28, 10)], r: [60 + osc(f, 28, 8), 40], lean: osc(f, 28, 3) }} holdR={<g transform={`translate(-4 0) rotate(${osc(f, 28, 14)})`}><Broom s={0.96} r={-8} /></g>} />
        {dull ? CROWD.map((w, i) => <Folk key={w} who={w} x={-260 + (f - c[11] + 40) * 6 + i * 260} y={1040} s={1.1} feel="calm" look={1} pose={{ walk: 1.2 }} />) : null}
      </L><L d={0.6}><Gull x={300 + f * 2} y={260} /><Gull x={1500 - f * 1.5} y={330} s={0.7} seed={3} /></L>
      <L d={0}><Drift n={16} c={["#FFF6D8"]} /></L>
    </Stage>
  );
};
/** The bay freezes again; the camera goes from the ice to the one bright window. */
export const SecondWinter: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const w: [number, number] = [1290, 690];
  const z = kf(f, [0, c[12] + 24, dur], [1, 1.08, 3.4]);
  return (
    <Stage z={z} x={kf(f, [0, c[12] + 24, dur], [-60, 0, w[0] - 960])} y={kf(f, [0, c[12] + 24, dur], [0, 0, w[1] - 540])}>
      <Bay sky={NIGHT} ice={1} night town={0} sun={[420, 220]} quay={880} light={1} />
      <L d={0.6}><Boat x={420} y={810} s={0.5} r={-6} /><Boat x={760} y={790} s={0.4} r={5} c="#27547A" />{range(3).map((i) => <Draw key={i} d={`M${100 + i * 300} ${760 + i * 26}l80 30l-30 40l120 40`} t={c[12] - 4 + i * 4} len={16} stroke="#6F8CC0" w={6} />)}</L>
      <L><g transform="translate(1290 900)"><Paper d="M-300 0V-300H300V0Z" fill="#5E4A6E" lift={14} dir={1} /><Paper d="M-350 -290L0 -500L350 -290Z" fill="#4A3050" lift={14} dir={1} /><path d="M-350 -290L0 -506L350 -290Q250 -300 180 -350Q80 -380 0 -420Q-90 -370 -190 -346Q-260 -300 -350 -290Z" fill="#E6EDFA" /><rect x={-92} y={-286} width={184} height={152} rx={8} fill="#FFD27A" /><path d="M0 -286V-134M-92 -210H92" stroke="#3B2430" strokeWidth={9} /><rect x={150} y={-190} width={96} height={190} rx={6} fill="#3B2430" />{range(4).map((i) => { const q = ((f / 80 + i / 4) % 1); return <circle key={i} cx={170 + q * 60} cy={-450 - q * 190} r={14 + q * 26} fill="#fff" opacity={0.3 * (1 - q)} />; })}</g><Glow x={w[0]} y={w[1]} r={560} o={0.85} flicker /></L>
      <L d={1.3}><Snow n={120} wind={4} s={1.2} /></L>
    </Stage>
  );
};
export const Hearth: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const q = R(f, c[14] - 26, 20, (t) => t);
  return (
    <Stage z={kf(f, [0, dur], [1.02, 1.14])} x={kf(f, [0, dur], [-40, 30])} y={20}>
      <Lamproom warm={1.05}><L>
        <Star who="young" x={600} y={990} s={1.55} feel={f > c[14] ? "joy" : "happy"} look={0.8} pose={{ l: [20, 10], r: f < c[14] - 26 ? [74, 40] : f < c[14] - 10 ? [120, 6] : [40, 50] }} holdR={f < c[14] - 26 ? <path d="M-50 -8L60 -20" stroke="#7B4A34" strokeWidth={26} strokeLinecap="round" /> : null} />
        {q > 0 && q < 1 ? <path d="M-55 0H55" stroke="#7B4A34" strokeWidth={26} strokeLinecap="round" transform={`translate(${790 + q * 190} ${600 + q * 200 - Math.sin(q * Math.PI) * 110}) rotate(${q * 200})`} /> : null}
        <g transform="translate(300 640)"><path d="M0 -900V0" stroke="#8a5a2a" strokeWidth={6} /><Lantern s={1.35} lit={1} /></g><Glow x={300} y={720} r={460} o={0.65} flicker />
        <Paper d={rr(1330, 800, 520, 40, 10)} fill="#A5653F" lift={12} dir={1} /><path d="M1380 840V1100M1800 840V1100" stroke="#7B4A34" strokeWidth={30} /><g transform="translate(1460 776)"><Loaf s={0.9} /></g><g transform="translate(1610 800)"><Paper d="M-70 -52H70Q66 0 34 0H-34Q-66 0 -70 -52Z" fill="#5C86B8" lift={6} dir={1} /><ellipse cy={-52} rx={70} ry={12} fill="#E8A24A" /><Steam x={0} y={-70} /></g><Stack x={1760} y={796} n={5} s={0.7} />
        <g transform="translate(1590 1040)">{range(5).map((i) => <g key={i} transform={`translate(${-90 + (i % 3) * 90 + (i > 2 ? 45 : 0)} ${i > 2 ? -56 : 0})`}><circle r={34} fill="#8C5A3A" stroke="#5B3A28" strokeWidth={6} /><circle r={18} fill="none" stroke="#C98B5E" strokeWidth={5} /></g>)}</g>
      </L></Lamproom>
    </Stage>
  );
};

/* ================= 13. goodnight ================= */
export const GoldOff: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const peel = R(f, c[0] - 4, 50, (t) => t), b = R(f, c[1] - 24, 26);
  return (
    <Stage z={kf(f, [0, dur], [1.06, 1.14])} x={kf(f, [0, c[1] - 24, c[1] + 10, dur], [-300, -260, 270, 300])} y={20}>
      <Bay sky={DUSK} sun={[960, 520]} town={0.8} lit={0.8} quay={870} light={1} />
      <L><Carriage x={560} y={960} s={1.3} gold={1 - peel} velvet={false} />{peel > 0 && peel < 1 ? range(26).map((i) => { const q = Math.max(0, Math.min(1, peel * 1.7 - i * 0.026)); return <path key={i} d="M-14 0Q0 -16 16 -2Q4 10 -14 0Z" fill="#FFD36B" transform={at(560 + rnd("hx" + i, -260, 200) - q * 240, 560 + rnd("hy" + i, 0, 260) - Math.sin(q * 3) * 130, 1.6, q * 500 + i * 30)} opacity={q > 0 ? 1 - q : 0} />; }) : null}
        <Glow x={1360} y={760} r={620 * b} c="#FFD98A" o={0.75} flicker /><Folk who="sweep" x={1360} y={980} s={1.4} feel="happy" look={-0.3} pose={{ l: [40, 60 + osc(f, 28, 10)], r: [62 + osc(f, 28, 8), 40], lean: osc(f, 28, 3) }} holdR={<g transform={`rotate(${osc(f, 28, 13)})`}><Broom s={1.05} r={-8} /></g>} /></L>
      <L d={0}><Embers n={20} c="#FFD98A" v={0.5} /></L>
    </Stage>
  );
};
export const Night: React.FC<SceneP & { children?: React.ReactNode }> = ({ c, dur, children }) => {
  const f = useCurrentFrame();
  const lit = c[c.length - 1];
  const on = S(f, lit - 2, 12);
  return (
    <Stage z={kf(f, [0, dur], [1.2, 1])} x={kf(f, [0, dur], [-90, 0])} y={kf(f, [0, dur], [70, 0])}>
      <L d={0}><Sky c={NIGHT} /><Stars n={130} h={760} /></L><L d={0.1}><Moon x={330} y={210} r={70} /></L><L d={0.4}><Town y={850} c="#2C2F5E" lit={0.3 + on * 0.5} s={0.5} x={-60} n={12} /><Haze y={850} c="#8FB0DC" o={0.5} /></L>
      <L d={0.7}><Water y={850} a={8} n={3} c={["#31608E", "#1C3C6A"]} /><Shine x={330} y={870} n={8} c="#F4EBCB" /></L>
      <L><Lighthouse x={1500} y={960} s={1.12} lit={on} a={190 - R(f, lit, dur - lit) * 34} /><Paper d="M-500 1010Q700 930 1270 950T2600 990V1700H-500Z" fill="#23264A" lift={12} />
        <Glow x={960} y={780} r={620 * on} o={0.85} flicker /><Star who="ezra" x={800} y={1000} s={1.36} feel="happy" talk={f < lit + 24} look={0.4} pose={{ l: [18, 8], r: [f > lit - 12 ? 104 : 50, 16] }} holdR={<Lantern s={1.2} lit={on} />} /><Star who="otto" x={500} y={1005} s={0.82} feel={on > 0.5 ? "joy" : "calm"} look={0.8} />
        <g opacity={R(f, lit + 40, 14)}><T x={960} y={84} size={36} fill="#C6D4F4">This is education, not personal financial advice.</T></g>{children}</L>
      <L d={0}><Embers n={26} /></L>
    </Stage>
  );
};
