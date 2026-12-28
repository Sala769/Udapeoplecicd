import { useCurrentFrame } from "remotion";
import type { Film } from ".";
import { Lantern, Star } from "../cast";
import { Cuts, Glints } from "../cuts";
import type { SceneP } from "../Film";
import { Big, L, Paper, S, Stage, T, kf, rr } from "../lib";
import { Glow } from "../light";
import { Book, Clock, Heart } from "../props";
import { Lamproom } from "./ezra";
import { BothScene, BoringScene, EdgeScene, FastScene, HomeworkScene, Kind, RingScene, StoryScene, StreetScene, TenbaggerScene, TightsScene, WhoScene } from "./one-up-street";
import { AskPearl, Certificate, Crayon, EyesFirst, FishThumb, FourFish, HatShop, InLine, MissedIt, OldBoard, OpenCrate, PassBy, SmallPiece, StillNothing, TenStalls, Whisper } from "./oneup-bay";
import { Notebook, Point, Steps } from "./psychology";
import { Night } from "./psychology-bay";

/** One Up On Wall Street, told by Ezra. The invisible fish are in oneup-bay.tsx, Lynch's street in one-up-street.tsx. */
const Fireside: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const up = S(f, c[1] - 14, 12);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.02, 1.1, 1.2])} x={kf(f, [0, c[1], dur], [60, 0, -40])} y={kf(f, [0, dur], [10, 40])}>
      <Lamproom warm={1.05}><L><Star who="otto" x={400} y={985} s={0.95} feel={f > c[1] ? "happy" : "calm"} look={0.9} /><g transform="translate(1660 560)"><path d="M0 -900V0" stroke="#8a5a2a" strokeWidth={6} /><Lantern s={1.35} lit={S(f, c[0] - 4)} /></g><Glow x={1660} y={640} r={420} o={0.6 * S(f, c[0] - 4)} flicker />
        <Star who="ezra" x={840} y={995} s={1.6} feel="happy" talk={f < dur - 20} look={0.6} pose={{ l: [28, 40], r: [24 + up * 74, 20 + up * 24] }} />{up > 0.02 ? <><Glow x={1220} y={600} r={420 * up} o={0.6} /><Book x={1220} y={640 + (1 - up) * 120} s={0.84 * up} r={5} c="#C93A72" band="#FFE9A8" title="One Up On Wall Street" by="Peter Lynch" art={<g transform="translate(0 50) scale(.42)"><Kind i={2} x={0} y={100} /></g>} /><Glints t={c[1]} at={[[1050, 460], [1400, 500], [1380, 800]]} /></> : null}</L></Lamproom>
    </Stage>
  );
};
const EdgeLater: React.FC<SceneP> = (p) => <EdgeScene {...p} c={[-999, ...p.c]} />;
const STEPS: Steps = [
  ["What do people love?", "one month of looking", <Heart key="a" s={1.2} />],
  ["Who makes it?", "does it matter to them?", <g key="b"><circle r={34} fill="#BFE8F0" stroke="#27385F" strokeWidth={11} /><path d="M26 26L58 58" stroke="#27385F" strokeWidth={15} strokeLinecap="round" /></g>],
  ["Two minute story", "and what could go wrong", <g key="c"><Paper d={rr(-56, -46, 112, 86, 16)} fill="#FFC83D" lift={5} dir={1} /><path d="M-20 38L-32 68L12 38Z" fill="#FFC83D" /><T y={-2} size={34}>2 min</T></g>],
  ["Watch, don't buy", "six months, zero dollars", <Clock key="d" x={0} y={0} s={0.62} v={6} c="#D2402F" />],
];

const film: Film = {
  crate: (p) => <Cuts {...p} shots={[[0, OpenCrate], [p.c[2] - 30, Whisper], [p.c[6] - 30, Certificate]]} />,
  line: (p) => <Cuts {...p} shots={[[0, PassBy], [p.c[5] - 60, StillNothing], [p.c[7] - 26, MissedIt]]} />,
  cta: FourFish,
  fireside: (p) => <Cuts {...p} shots={[[0, Fireside], [p.c[2] - 30, EyesFirst]]} />,
  who: WhoScene,
  edge: EdgeLater,
  tights: TightsScene,
  tenbagger: TenbaggerScene,
  street: StreetScene,
  fast: FastScene,
  story: StoryScene,
  homework: HomeworkScene,
  boring: BoringScene,
  ring: RingScene,
  both: BothScene,
  out: (p) => <Cuts {...p} shots={[[0, InLine], [p.c[4] - 80, AskPearl], [p.c[6] - 30, Crayon], [p.c[7] - 30, SmallPiece], [p.c[9] - 70, HatShop], [p.c[10] - 60, TenStalls]]} />,
  turn: (p) => <Cuts {...p} shots={[[0, Point], [p.c[1] - 30, (q) => <Notebook {...q} steps={STEPS} />]]} />,
  close: (p) => <Cuts {...p} shots={[[0, OldBoard], [p.c[3] - 40, (q) => <Night {...q} />]]} />,
  thumb: () => <><FishThumb /><Stage><L><Big x={960} y={130} t={-99} size={165} max={30} fill="#FFE27A" world>Invisible fish!</Big></L></Stage></>,
};
export default film;
