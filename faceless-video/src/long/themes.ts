import { loadFont as cinzel } from "@remotion/google-fonts/Cinzel";
import { loadFont as inter } from "@remotion/google-fonts/Inter";
import { loadFont as lora } from "@remotion/google-fonts/Lora";
import { loadFont as montserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as nunito } from "@remotion/google-fonts/Nunito";
import { loadFont as playfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as sourceSans } from "@remotion/google-fonts/SourceSans3";
import { loadFont as spaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";

const opts = { subsets: ["latin" as const] };
const F = {
  inter: inter("normal", { ...opts, weights: ["500", "700", "900"] })
    .fontFamily,
  playfair: playfair("normal", { ...opts, weights: ["700", "900"] }).fontFamily,
  sourceSans: sourceSans("normal", { ...opts, weights: ["500", "700", "900"] })
    .fontFamily,
  montserrat: montserrat("normal", { ...opts, weights: ["500", "700", "900"] })
    .fontFamily,
  nunito: nunito("normal", { ...opts, weights: ["500", "700", "900"] })
    .fontFamily,
  grotesk: spaceGrotesk("normal", { ...opts, weights: ["500", "700"] })
    .fontFamily,
  cinzel: cinzel("normal", { ...opts, weights: ["700", "900"] }).fontFamily,
  lora: lora("normal", { ...opts, weights: ["500", "700"] }).fontFamily,
};

export type Theme = {
  name: "night" | "ledger" | "grid" | "trail" | "blueprint" | "desert";
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  accent: string;
  accent2: string;
  bad: string;
  onAccent: string;
  head: string;
  body: string;
  radius: number;
  stroke: number; // card outline width
  align: "center" | "left";
  enter: "rise" | "page" | "slide" | "zoom" | "scan" | "sun";
};

export const THEMES: Record<Theme["name"], Theme> = {
  night: {
    name: "night",
    bg: "#0E1116",
    surface: "#1B212B",
    ink: "#FFFFFF",
    muted: "#9AA5B5",
    accent: "#FFC83D",
    accent2: "#4ECDC4",
    bad: "#FF6B6B",
    onAccent: "#0E1116",
    head: F.inter,
    body: F.inter,
    radius: 28,
    stroke: 0,
    align: "center",
    enter: "rise",
  },
  ledger: {
    name: "ledger",
    bg: "#F1E6CF",
    surface: "#FFF9EA",
    ink: "#1F2A44",
    muted: "#6E6553",
    accent: "#8C2F39",
    accent2: "#2E6E57",
    bad: "#B23A48",
    onAccent: "#FFF9EA",
    head: F.playfair,
    body: F.sourceSans,
    radius: 4,
    stroke: 3,
    align: "left",
    enter: "page",
  },
  grid: {
    name: "grid",
    bg: "#F4F8F4",
    surface: "#FFFFFF",
    ink: "#15281F",
    muted: "#5E7268",
    accent: "#0F8B5F",
    accent2: "#EE9B2F",
    bad: "#D1495B",
    onAccent: "#FFFFFF",
    head: F.montserrat,
    body: F.montserrat,
    radius: 18,
    stroke: 0,
    align: "left",
    enter: "slide",
  },
  trail: {
    name: "trail",
    bg: "#10261F",
    surface: "#1F4035",
    ink: "#F6F2E7",
    muted: "#A9C2B4",
    accent: "#F59542",
    accent2: "#8FD3B6",
    bad: "#F2766B",
    onAccent: "#10261F",
    head: F.nunito,
    body: F.nunito,
    radius: 36,
    stroke: 0,
    align: "center",
    enter: "zoom",
  },
  blueprint: {
    name: "blueprint",
    bg: "#0A1630",
    surface: "#102247",
    ink: "#EAF2FF",
    muted: "#8FA9D4",
    accent: "#35E0E0",
    accent2: "#FF6FAE",
    bad: "#FF7A7A",
    onAccent: "#0A1630",
    head: F.grotesk,
    body: F.grotesk,
    radius: 2,
    stroke: 2,
    align: "left",
    enter: "scan",
  },
  desert: {
    name: "desert",
    bg: "#EBCB96",
    surface: "#F8E6C2",
    ink: "#3B2314",
    muted: "#7A5638",
    accent: "#AE4228",
    accent2: "#1F5C8B",
    bad: "#8E2B1C",
    onAccent: "#FFF1D6",
    head: F.cinzel,
    body: F.lora,
    radius: 10,
    stroke: 4,
    align: "center",
    enter: "sun",
  },
};
