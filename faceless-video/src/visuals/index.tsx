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
  cta: Cta,
};
