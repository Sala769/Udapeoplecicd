import type { SceneP } from "../Film";
import ezra from "./ezra";
import ezraInvite from "./ezra-invite";
import makeover from "./makeover";
import makeoverSample from "./makeover-sample";
import nextDoor from "./next-door";
import zero from "./zero";
import oneUp from "./one-up";
import richDad from "./rich-dad";

export type Film = Record<string, React.FC<SceneP>>;

/** Drawings for each book, keyed by the scene ids in content/books/<slug>.yaml. */
export const FILMS: Record<string, Film> = {
  "meet-ezra": ezra,
  "ezra-invite": ezraInvite,
  "rich-dad-poor-dad": richDad,
  "total-money-makeover": makeover,
  "total-money-makeover-sample": makeoverSample,
  "one-up-on-wall-street": oneUp,
  "millionaire-next-door": nextDoor,
  "die-with-zero": zero,
};
