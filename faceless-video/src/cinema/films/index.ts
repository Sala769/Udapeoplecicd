import type { SceneP } from "../Film";
import ezra from "./ezra";
import ezraInvite from "./ezra-invite";
import makeover from "./makeover";
import makeoverSample from "./makeover-sample";
import babylon from "./babylon";
import commonsense from "./commonsense";
import intelligent from "./intelligent";
import nextDoor from "./next-door";
import zero from "./zero";
import oneUp from "./one-up";
import simplePath from "./simple";
import randomWalk from "./randomwalk";
import psychology from "./psychology";
import psychologyShort from "./psychology-short";
import richDad from "./rich-dad";

export type Film = Record<string, React.FC<SceneP>>;

/** Drawings for each book, keyed by the scene ids in content/books/<slug>.yaml. */
export const FILMS: Record<string, Film> = {
  "meet-ezra": ezra,
  "psychology-of-money": psychology,
  "intelligent-investor": intelligent,
  "common-sense-investing": commonsense,
  "simple-path-to-wealth": simplePath,
  "random-walk": randomWalk,
  "richest-man-in-babylon": babylon,
  "ezra-invite": ezraInvite,
  "psychology-short": psychologyShort,
  "rich-dad-poor-dad": richDad,
  "total-money-makeover": makeover,
  "total-money-makeover-sample": makeoverSample,
  "one-up-on-wall-street": oneUp,
  "millionaire-next-door": nextDoor,
  "die-with-zero": zero,
};
