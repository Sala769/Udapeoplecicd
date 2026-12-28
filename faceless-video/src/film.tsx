import { CalculateMetadataFunction, Composition, registerRoot, staticFile } from "remotion";
import { Film, Poster } from "./cinema/Film";
import type { BookData } from "./long/LongBook";
import { FPS } from "./types";

// Entry point of the drawn films. Kept apart from index.ts so they need no online fonts.
type LongProps = { slug: string; data: BookData | null };

const loadBook: CalculateMetadataFunction<LongProps> = async ({ props }) => {
  const res = await fetch(staticFile(`${props.slug}/data.json`));
  if (!res.ok)
    throw new Error(
      `public/${props.slug}/data.json is missing: run scripts/long.py first`,
    );
  const data: BookData = await res.json();
  return {
    durationInFrames: Math.ceil(data.duration * FPS),
    ...(data.tall ? { width: 1080, height: 1920 } : {}),
    props: { ...props, data },
  };
};

const Root: React.FC = () => (
  <>
    <Composition
      id="Film"
      component={Film}
      durationInFrames={1}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{ slug: "rich-dad-poor-dad", data: null }}
      calculateMetadata={loadBook}
    />
    <Composition
      id="Poster"
      component={Poster}
      durationInFrames={1}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{ slug: "rich-dad-poor-dad", data: null }}
      calculateMetadata={async (o) => ({
        ...(await loadBook(o)),
        durationInFrames: 1,
      })}
    />
  </>
);
registerRoot(Root);
