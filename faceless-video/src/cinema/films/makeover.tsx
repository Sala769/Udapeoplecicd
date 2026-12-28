import type { Film } from ".";
import { Cuts } from "../cuts";
import type { SceneP } from "../Film";
import { JarHome, Leak, SellSled } from "./makeover-bay";
import { BudgetScene, EvidenceScene, ExampleScene, InvestScene, MapScene, MatchScene, NetScene, NormalScene, TwelveScene, WhichScene } from "./makeover-mountain";
import sample, { Avalanche, Board, Dig, Doorway, Fireside, Goodnight, HandBall, Jar, LetGo, LineUp, List, Pile, Point, PopUp, RollOn, Seesaw, Shock, StormOut, Street, Strut, SledRide, Supper, TwoPaths, WarmRoom, Welcome } from "./makeover-sample";

/** The Total Money Makeover in full: the winter Ezra owed a whole village, and the mountain he climbed to pay it back. */
const from = (n: number, View: React.FC<SceneP>): React.FC<SceneP> => function Later(p) { return <View {...p} c={p.c.slice(n)} />; };
const after = (n: number, View: React.FC<SceneP>): React.FC<SceneP> => function Padded(p) { return <View {...p} c={[...Array(n).fill(-999), ...p.c]} />; };
const Later = { normal: from(1, NormalScene), invest: from(4, InvestScene), twelve: from(3, TwelveScene), jar: after(2, Jar) };

const film: Film = {
  storm: (p) => <Cuts {...p} shots={[[0, StormOut], [p.c[2] - 26, Doorway], [p.c[5] - 6, Shock]]} />,
  credit: (p) => <Cuts {...p} shots={[[0, Strut], [p.c[1] - 14, SledRide], [p.c[2] - 14, WarmRoom], [p.c[3] - 44, Pile], [p.c[5] - 34, Avalanche]]} />,
  cta: Dig,
  fireside: (p) => <Cuts {...p} shots={[[0, Fireside], [p.c[2] - 60, PopUp]]} />,
  behaviour: (p) => <Cuts {...p} shots={[[0, Seesaw], [p.c[1] - 70, Later.normal]]} />,
  map: MapScene,
  starter: Later.jar,
  budget: BudgetScene,
  snowball: (p) => <Cuts {...p} shots={[[0, HandBall], [p.c[1] - 34, LineUp], [p.c[4] + 40, RollOn]]} />,
  example: ExampleScene,
  maths: (p) => <Cuts {...p} shots={[[0, Board], [p.c[2] - 26, TwoPaths]]} />,
  evidence: EvidenceScene,
  after: (p) => <Cuts {...p} shots={[[0, NetScene], [p.c[4] - 60, Later.invest]]} />,
  doubts: (p) => <Cuts {...p} shots={[[0, MatchScene], [p.c[3] - 60, Later.twelve]]} />,
  which: WhichScene,
  jar: (p) => <Cuts {...p} shots={[[0, JarHome], [p.c[3] - 16, Leak], [p.c[7] - 50, SellSled]]} />,
  village: (p) => <Cuts {...p} shots={[[0, Street], [p.c[4] - 62, Welcome], [p.c[5] - 26, Supper]]} />,
  turn: (p) => <Cuts {...p} shots={[[0, Point], [p.c[0] - 14, List]]} />,
  close: (p) => <Cuts {...p} shots={[[0, LetGo], [p.c[2] - 34, Goodnight]]} />,
  thumb: sample.thumb,
};
export default film;
