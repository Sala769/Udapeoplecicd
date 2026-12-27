import { useCurrentFrame } from "remotion";
import { C, SAFE, ZONE, pop } from "./theme";
import { FPS, Timing } from "./types";

export const Captions: React.FC<{ timing: Timing }> = ({ timing }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const chunk = timing.chunks.find((c) => t >= c.start && t < c.end);
  if (!chunk) return null;
  // the highlight stays on a word until the next one starts
  const active = [...chunk.words]
    .reverse()
    .find((i) => t >= timing.words[i].start);

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        width: SAFE.width,
        ...ZONE.caption,
        display: "flex",
        flexWrap: "wrap",
        alignContent: "center",
        justifyContent: "center",
        gap: "8px 6px",
        transform: `scale(${0.9 + 0.1 * pop(frame, Math.round(chunk.start * FPS))})`,
      }}
    >
      {chunk.words.map((i) => (
        <span
          key={i}
          style={{
            fontSize: 70,
            fontWeight: 900,
            lineHeight: 1.2,
            padding: "2px 14px",
            borderRadius: 18,
            color: i === active ? C.bg : C.white,
            background: i === active ? C.accent : "transparent",
          }}
        >
          {timing.words[i].word}
        </span>
      ))}
    </div>
  );
};
