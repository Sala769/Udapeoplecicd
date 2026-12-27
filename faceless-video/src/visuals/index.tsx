import { Bubble } from "./Bubble";
import { Cards } from "./Cards";
import { Checks } from "./Checks";
import { Cycle } from "./Cycle";
import { Dots } from "./Dots";
import { Mix } from "./Mix";
import { Mood } from "./Mood";
import { Offset } from "./Offset";
import { Versus } from "./Versus";
import { Walk } from "./Walk";
import { Buffer } from "./Buffer";
import { Coins } from "./Coins";
import { Cta } from "./Cta";
import { Curve } from "./Curve";
import { Gap } from "./Gap";
import { Gem } from "./Gem";
import { Goalpost } from "./Goalpost";
import { Hours } from "./Hours";
import { Iceberg } from "./Iceberg";
import { Queue } from "./Queue";
import { Stat } from "./Stat";
import { Visual } from "./shared";

// "visualType" in a short's script picks one of these.
export const VISUALS: Record<string, Visual> = {
  stat: Stat,
  curve: Curve,
  iceberg: Iceberg,
  buffer: Buffer,
  goalpost: Goalpost,
  hours: Hours,
  coins: Coins,
  queue: Queue,
  gap: Gap,
  gem: Gem,
  bubble: Bubble,
  cards: Cards,
  checks: Checks,
  cycle: Cycle,
  dots: Dots,
  mix: Mix,
  mood: Mood,
  offset: Offset,
  versus: Versus,
  walk: Walk,
  cta: Cta,
};
