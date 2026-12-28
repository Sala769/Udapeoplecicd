import { Composition, registerRoot } from "remotion";
import { Clip, Lineup, Sheet, Still } from "./cinema/pitch";
import { FPS } from "./types";

// Entry point of the character pitch: design sheets, thumbnails and one short story clip each.
const size = { fps: FPS, width: 1920, height: 1080 };
const Root: React.FC = () => (
  <>
    <Composition id="Sheet" component={Sheet} durationInFrames={1} {...size} defaultProps={{ who: "ezra" as const }} />
    <Composition id="Thumb" component={Still} durationInFrames={1} {...size} defaultProps={{ who: "ezra" as const }} />
    <Composition id="Lineup" component={Lineup} durationInFrames={1} {...size} />
    <Composition id="Clip" component={Clip} durationInFrames={270} {...size} defaultProps={{ who: "ezra" as const }} />
  </>
);
registerRoot(Root);
