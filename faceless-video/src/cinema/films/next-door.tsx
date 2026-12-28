import { useCurrentFrame } from "remotion";
import type { Film } from ".";
import { Lantern, Star } from "../cast";
import { Cuts, Glints } from "../cuts";
import type { SceneP } from "../Film";
import { Big, L, Paper, S, Stage, kf, rr, T } from "../lib";
import { Glow } from "../light";
import { Book, Clock, House } from "../props";
import { Lamproom } from "./ezra";
import { CarsScene, DefenseScene, FormulaScene, HatScene, JoyScene, OutpatientScene, PartyScene, TimeScene, TrialScene, UnfairScene, WallsScene, WhoScene } from "./next-door-lane";
import { Boots, Borrow, CountIntro, GoatCart, GreenBook, HatThumb, ItWasYou, KeptMore, OpenDoor, SheOwned, StillThere, SugarFence, TeaTime, ThenWho, Topple, WhatDidYouKeep, WinterGold } from "./nextdoor-bay";
import { Notebook, Point, Steps } from "./psychology";
import { Night } from "./psychology-bay";

/** The Millionaire Next Door, told by Ezra. Agnes and the Count are in nextdoor-bay.tsx, the book's street in next-door-lane.tsx. */
const Fireside: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const up = S(f, c[1] - 24, 12);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.02, 1.1, 1.2])} x={kf(f, [0, c[1], dur], [60, 0, -40])} y={kf(f, [0, dur], [10, 40])}>
      <Lamproom warm={1.05}><L><Star who="otto" x={400} y={985} s={0.95} feel={f > c[1] ? "happy" : "calm"} look={0.9} /><g transform="translate(1660 560)"><path d="M0 -900V0" stroke="#8a5a2a" strokeWidth={6} /><Lantern s={1.35} lit={S(f, c[0] - 4)} /></g><Glow x={1660} y={640} r={420} o={0.6 * S(f, c[0] - 4)} flicker />
        <Star who="ezra" x={840} y={995} s={1.6} feel="happy" talk={f < dur - 20} look={0.6} pose={{ l: [28, 40], r: [24 + up * 74, 20 + up * 24] }} />{up > 0.02 ? <><Glow x={1220} y={600} r={420 * up} o={0.6} /><Book x={1220} y={640 + (1 - up) * 120} s={0.84 * up} r={5} c="#4C7A5E" title="The Millionaire Next Door" by="Stanley & Danko" art={<g transform="translate(0 60) scale(.34)"><House x={0} y={0} smoke /></g>} /><Glints t={c[1]} at={[[1050, 460], [1400, 500], [1380, 800]]} /></> : null}</L></Lamproom>
    </Stage>
  );
};
const from = (n: number, View: React.FC<SceneP>): React.FC<SceneP> => function Later(p) { return <View {...p} c={p.c.slice(n)} />; };
const Cars = from(3, CarsScene);
const STEPS: Steps = [
  ["My one number", "what I own, minus what I owe", <g key="a"><Paper d={rr(-50, -44, 100, 88, 12)} fill="#2E9A66" lift={5} dir={1} /><T size={52} fill="#fff" font="head">=</T></g>],
  ["The test", "a compass, not a grade", <g key="b"><circle r={50} fill="#D9A441" /><circle r={38} fill="#FFFBF0" /><path d="M0 -32L9 0H-9Z" fill="#D2402F" transform="rotate(35)" /><path d="M0 32L9 0H-9Z" fill="#46597A" transform="rotate(35)" /></g>],
  ["Shrink one hat", "something I buy only to be seen", <g key="c" transform="scale(.95)"><path d="M-70 14Q0 34 70 14Q50 44 0 42Q-50 44 -70 14Z" fill="#E9DFCB" /><path d="M-34 24Q-36 -34 -16 -34Q0 -22 16 -34Q36 -34 34 24Q0 34 -34 24Z" fill="#C98F4E" /></g>],
  ["One hour a month", "my numbers, and good company", <Clock key="d" x={0} y={0} s={0.62} v={6} c="#D2402F" />],
];

const film: Film = {
  sugar: (p) => <Cuts {...p} shots={[[0, SugarFence], [p.c[2] - 40, GoatCart], [p.c[4] - 24, WinterGold]]} />,
  count: (p) => <Cuts {...p} shots={[[0, CountIntro], [p.c[4] - 20, Boots], [p.c[6] - 50, Topple], [p.c[9] - 40, ThenWho]]} />,
  cta: Borrow,
  fireside: Fireside,
  party: PartyScene,
  who: WhoScene,
  hat: HatScene,
  walls: WallsScene,
  formula: FormulaScene,
  unfair: UnfairScene,
  defense: DefenseScene,
  time: (p) => <Cuts {...p} shots={[[0, (q) => <TimeScene {...q} c={[q.c[0], q.c[2], 99999]} />], [p.c[3] - 14, Cars]]} />,
  gifts: OutpatientScene,
  trial: TrialScene,
  joy: JoyScene,
  out: (p) => <Cuts {...p} shots={[[0, OpenDoor], [p.c[3] - 24, ItWasYou], [p.c[4] - 40, GreenBook], [p.c[8] - 36, SheOwned], [p.c[11] - 30, WhatDidYouKeep], [p.c[13] - 60, TeaTime], [p.c[15] - 60, KeptMore]]} />,
  turn: (p) => <Cuts {...p} shots={[[0, Point], [p.c[1] - 14, (q) => <Notebook {...q} steps={STEPS} />]]} />,
  close: (p) => <Cuts {...p} shots={[[0, StillThere], [p.c[4] - 40, (q) => <Night {...q} />]]} />,
  thumb: () => <><HatThumb /><Stage><L><Big x={960} y={130} t={-99} size={150} max={34} fill="#FFE27A" world>My neighbour is rich?!</Big></L></Stage></>,
};
export default film;
