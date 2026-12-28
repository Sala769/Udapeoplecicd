import { cancelRender, continueRender, delayRender, staticFile } from "remotion";
import type { Look } from "./lib";

/** Local font files, so a render needs no network. */
const font = (family: string, file: string, weight: string) => {
  const wait = delayRender(`font ${family}`);
  const face = new FontFace(family, `url(${staticFile(`fonts/${file}.woff2`)}) format("woff2")`, { weight });
  face.load().then(
    () => {
      document.fonts.add(face);
      continueRender(wait);
    },
    (err) => cancelRender(err),
  );
  return `"${family}"`;
};
const body = font("Film Nunito", "nunito-latin-800-normal", "800");
font("Film Nunito", "nunito-latin-900-normal", "900");
const hand = font("Film Caveat", "caveat-latin-700-normal", "700");

/** One visual world per book. */
export const LOOKS: Record<string, Look> = {
  island: { name: "island", head: font("Film Fraunces", "fraunces-latin-900-normal", "900"), body, hand, ink: "#4A1F3D", paper: "#FFF3DC", accent: "#F26B4E", accent2: "#16808A", bad: "#C8402F", wipe: "wave" },
  harbor: { name: "harbor", head: font("Film Fraunces", "fraunces-latin-900-normal", "900"), body, hand, ink: "#1B1F3F", paper: "#FFF3DC", accent: "#D2402F", accent2: "#E9B44C", bad: "#D2402F", wipe: "dive" },
  alpine: { name: "alpine", head: font("Film Baloo", "baloo-2-latin-800-normal", "900"), body, hand, ink: "#1D2C54", paper: "#F7FBFF", accent: "#E5484D", accent2: "#3E8FB8", bad: "#D1364A", wipe: "snow" },
  mall: { name: "mall", head: font("Film Bowlby", "bowlby-one-latin-400-normal", "900"), body, hand, ink: "#2A1548", paper: "#FFF6E3", accent: "#FF4F81", accent2: "#12B5B0", bad: "#E03A3A", wipe: "dots" },
  street: { name: "street", head: font("Film Abril", "abril-fatface-latin-400-normal", "900"), body, hand, ink: "#35243B", paper: "#FFF4E0", accent: "#D96C2C", accent2: "#4C7A5E", bad: "#B8372E", wipe: "leaf" },
  journey: { name: "journey", head: font("Film Young Serif", "young-serif-latin-400-normal", "900"), body, hand, ink: "#2B2350", paper: "#FFF5E4", accent: "#F28C5B", accent2: "#5B7FC7", bad: "#C94A5A", wipe: "iris" },
};
