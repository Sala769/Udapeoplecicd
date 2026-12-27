import { Buffer } from "./Buffer";
import { Cta } from "./Cta";
import { Curve } from "./Curve";
import { Goalpost } from "./Goalpost";
import { Hours } from "./Hours";
import { Iceberg } from "./Iceberg";
import { Stat } from "./Stat";
import { Visual } from "./shared";

// "visualType" in content/script.json picks one of these.
export const VISUALS: Record<string, Visual> = {
  stat: Stat,
  curve: Curve,
  iceberg: Iceberg,
  buffer: Buffer,
  goalpost: Goalpost,
  hours: Hours,
  cta: Cta,
};
