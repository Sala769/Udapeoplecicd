import {
  AbsoluteFill,
  Html5Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import script from "../content/script.json";
import { Captions } from "./Captions";
import { C, SAFE, ZONE, fontFamily, pop } from "./theme";
import { FPS, Props, Timing } from "./types";
import { VISUALS } from "./visuals";

type SceneSpec = (typeof script.scenes)[number];

const Scene: React.FC<{
  spec: SceneSpec;
  timing: Timing["scenes"][number];
}> = ({ spec, timing }) => {
  const frame = useCurrentFrame();
  const all = timing.beats.map((t) => Math.round((t - timing.start) * FPS));
  const current = Math.max(0, all.filter((b) => frame >= b).length - 1);
  // "extra" beats only swap the headline; the animation steps on the others
  const beats = all.filter((_, i) => !("extra" in spec.beats[i]));
  const stage = Math.max(0, beats.filter((b) => frame >= b).length - 1);
  const headline = spec.beats[current].headline;
  // the hook headline is fully visible from the very first frame (it doubles as the thumbnail)
  const enter =
    timing.start === 0 && current === 0 ? 1 : pop(frame, all[current], 12);
  const Visual = VISUALS[spec.visualType];
  const kicker = "kicker" in spec ? spec.kicker : null;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          width: SAFE.width,
          ...ZONE.head,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        {kicker ? (
          <div
            style={{
              color: C.accent,
              fontSize: 40,
              fontWeight: 700,
              letterSpacing: 8,
              marginBottom: 20,
            }}
          >
            {kicker}
          </div>
        ) : null}
        <div
          style={{
            color: C.white,
            fontWeight: 900,
            lineHeight: 1.08,
            textWrap: "balance",
            fontSize: headline.length > 16 ? 82 : 100,
            opacity: enter,
            transform: `translateY(${(1 - enter) * 40}px)`,
          }}
        >
          {headline}
        </div>
      </div>
      {/* a small punch-in on every beat keeps the picture moving */}
      <svg
        viewBox={`0 0 ${SAFE.width} ${ZONE.visual.height}`}
        width={SAFE.width}
        height={ZONE.visual.height}
        style={{
          position: "absolute",
          left: SAFE.left,
          top: ZONE.visual.top,
          overflow: "visible",
          fontFamily,
          transform: `scale(${interpolate(enter, [0, 1], [0.95, 1])})`,
        }}
      >
        <Visual frame={frame} stage={stage} beats={beats} props={spec.props} />
      </svg>
    </AbsoluteFill>
  );
};

export const BookShort: React.FC<Props> = ({ timing }) => {
  const frame = useCurrentFrame();
  if (!timing) return null;
  const total = Math.ceil(timing.duration * FPS);

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: 10,
          width: `${(frame / total) * 100}%`,
          background: C.accent,
        }}
      />
      {timing.scenes.map((s) => {
        const from = Math.round(s.start * FPS);
        const spec = script.scenes.find((x) => x.id === s.id)!;
        return (
          <Sequence
            key={s.id}
            from={from}
            durationInFrames={Math.round(s.end * FPS) - from}
          >
            <Scene spec={spec} timing={s} />
          </Sequence>
        );
      })}
      <Captions timing={timing} />
      <Html5Audio src={staticFile("voice.mp3")} />
      {timing.music ? (
        // about -20 dB under the voice, fading out over the last second
        <Html5Audio
          src={staticFile("music.mp3")}
          loop
          volume={(f) =>
            0.1 *
            interpolate(f, [total - FPS, total], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      ) : null}
    </AbsoluteFill>
  );
};
