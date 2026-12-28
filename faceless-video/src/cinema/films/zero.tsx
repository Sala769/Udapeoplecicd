import { useCurrentFrame } from "remotion";
import type { Film } from ".";
import { Lantern, Star } from "../cast";
import { Cuts, Glints } from "../cuts";
import type { SceneP } from "../Film";
import { Big, L, S, Stage, kf } from "../lib";
import { Glow } from "../light";
import { Book } from "../props";
import { Lamproom } from "./ezra";
import { Notebook, Point, Steps } from "./psychology";
import { Night } from "./psychology-bay";
import { AtWindow, Climb, Dividend, FullChest, Knock, MyTurn, OldTicket, Platform, planArt, Seven, SkyTrain, SoftTicket, Someday, Spend, Stamps, Summit, ThreeHundred, Ticket, TicketThumb } from "./zero-bay";
import { AntScene, BucketsScene, DividendScene, GiftsScene, PeakScene, PrivilegeScene, SweaterScene, ThreeScene, TrialScene, TripScene, WasteScene } from "./zero-train";

/** Die With Zero, told by Ezra. Benno's story is in zero-bay.tsx, the book's train ride in zero-train.tsx. */
const Fireside: React.FC<SceneP> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const up = S(f, c[1] - 24, 12);
  return (
    <Stage z={kf(f, [0, c[1], dur], [1.02, 1.1, 1.2])} x={kf(f, [0, c[1], dur], [60, 0, -40])} y={kf(f, [0, dur], [10, 40])}>
      <Lamproom warm={1.05}><L><Star who="otto" x={400} y={985} s={0.95} feel={f > c[1] ? "happy" : "calm"} look={0.9} /><g transform="translate(1660 560)"><path d="M0 -900V0" stroke="#8a5a2a" strokeWidth={6} /><Lantern s={1.35} lit={S(f, c[0] - 4)} /></g><Glow x={1660} y={640} r={420} o={0.6 * S(f, c[0] - 4)} flicker />
        <Star who="ezra" x={840} y={995} s={1.6} feel={f > c[1] - 24 ? "happy" : "calm"} talk={f < dur - 20} look={0.6} pose={{ l: [28, 40], r: [24 + up * 74, 20 + up * 24] }} />{up > 0.02 ? <><Glow x={1220} y={600} r={420 * up} o={0.6} /><Book x={1220} y={640 + (1 - up) * 120} s={0.84 * up} r={5} c="#5E4FA8" title="Die With Zero" by="Bill Perkins" art={<g transform="translate(0 40)"><Ticket s={0.5} r={-8} gold /></g>} /><Glints t={c[1]} at={[[1050, 460], [1400, 500], [1380, 800]]} /></> : null}</L></Lamproom>
    </Stage>
  );
};
const STEPS: Steps = [
  ["Draw my buckets", "and drop my dreams in", planArt.buckets],
  ["Pick one, and a date", "not someday. A date!", planArt.date],
  ["Know my floor", "the money I never touch", planArt.floor],
  ["Give something small", "while I can see the smile", planArt.give],
];

const film: Film = {
  ticket: (p) => <Cuts {...p} shots={[[0, OldTicket], [p.c[1] - 40, AtWindow], [p.c[2] - 24, SkyTrain], [p.c[5] - 26, Someday]]} />,
  seven: (p) => <Cuts {...p} shots={[[0, Seven], [p.c[1] - 34, FullChest], [p.c[3] - 34, Platform], [p.c[5] - 60, ThreeHundred]]} />,
  cta: Stamps,
  fireside: Fireside,
  waste: WasteScene,
  ant: AntScene,
  trip: TripScene,
  dividend: DividendScene,
  three: ThreeScene,
  buckets: BucketsScene,
  peak: PeakScene,
  gifts: GiftsScene,
  sweater: SweaterScene,
  trial: TrialScene,
  privilege: PrivilegeScene,
  out: (p) => <Cuts {...p} shots={[[0, MyTurn], [p.c[1] - 24, Spend], [p.c[3] - 24, Climb], [p.c[7] - 40, Summit], [p.c[11] - 40, Dividend]]} />,
  turn: (p) => <Cuts {...p} shots={[[0, Point], [p.c[1] - 14, (q) => <Notebook {...q} steps={STEPS} />]]} />,
  close: (p) => <Cuts {...p} shots={[[0, SoftTicket], [p.c[3] - 60, Knock], [p.c[4] - 34, (q) => <Night {...q} />]]} />,
  thumb: () => <><TicketThumb /><Stage><L><Big x={960} y={130} t={-99} size={150} max={34} fill="#FFE27A" world>I saved it too long</Big></L></Stage></>,
};
export default film;
