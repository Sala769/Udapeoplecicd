import { getInputProps } from "remotion";
import psychology from "../content/script.json";
import babylon from "../content/shorts/richest-man-in-babylon.json";

export type ShortScript = {
  accent: string;
  scenes: {
    id: string;
    kicker?: string;
    visualType: string;
    props: object;
    beats: { cue: string; headline: string; extra?: boolean }[];
  }[];
};

// Add a line here for each new file in content/shorts/.
const SHORTS: Record<string, ShortScript> = {
  "psychology-of-money": psychology,
  "richest-man-in-babylon": babylon,
};

const slug = String(getInputProps().short ?? "psychology-of-money");
if (!SHORTS[slug]) throw new Error(`Add ${slug} to SHORTS in src/script.ts`);

/** The short being rendered, chosen with --props='{"short":"<slug>"}'. */
export const script = SHORTS[slug];
