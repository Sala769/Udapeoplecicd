import { CalculateMetadataFunction, Composition, staticFile } from "remotion";
import { BookShort } from "./BookShort";
import { FPS, Props } from "./types";

// The video length comes from the narration that tts.py produced.
const calculateMetadata: CalculateMetadataFunction<Props> = async () => {
  const res = await fetch(staticFile("words.json"));
  if (!res.ok)
    throw new Error("public/words.json is missing: run scripts/tts.py first");
  const timing = await res.json();
  return {
    durationInFrames: Math.ceil(timing.duration * FPS),
    props: { timing },
  };
};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="BookShort"
    component={BookShort}
    durationInFrames={1}
    fps={FPS}
    width={1080}
    height={1920}
    defaultProps={{ timing: null }}
    calculateMetadata={calculateMetadata}
  />
);
