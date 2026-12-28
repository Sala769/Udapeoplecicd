import { CalculateMetadataFunction, Composition, staticFile } from "remotion";
import { BookShort } from "./BookShort";
import { BookData, LongBook, Thumbnail } from "./long/LongBook";
import { FPS, Props } from "./types";

// The video length comes from the narration that tts.py produced.
const calculateMetadata: CalculateMetadataFunction<Props> = async ({
  props,
}) => {
  const res = await fetch(staticFile("words.json"));
  if (!res.ok)
    throw new Error("public/words.json is missing: run scripts/tts.py first");
  const timing = await res.json();
  return {
    durationInFrames: Math.ceil(timing.duration * FPS),
    props: { ...props, timing },
  };
};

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
    props: { ...props, data },
  };
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="LongBook"
      component={LongBook}
      durationInFrames={1}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{ slug: "psychology-of-money", data: null }}
      calculateMetadata={loadBook}
    />
    <Composition
      id="Thumbnail"
      component={Thumbnail}
      durationInFrames={1}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{ slug: "psychology-of-money", data: null }}
      calculateMetadata={async (o) => ({
        ...(await loadBook(o)),
        durationInFrames: 1,
      })}
    />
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
  </>
);
