import { random } from "remotion";
import { C, pop, ramp } from "../theme";
import { Tag, Visual } from "./shared";

const COLS = 10;

/** A crowd of dots, some lit. Beats: one per stage; `lit` is how many of the 60 glow. */
export const Dots: Visual = ({ frame, stage, beats, props }) => {
  const stages: { lit: number; label: string; pick?: number }[] = props.stages;
  const n = Math.min(stage, stages.length - 1);
  // the same dots stay lit between stages unless a stage sets its own `pick`
  const order = (s: number) =>
    Array.from({ length: 60 }, (_, i) => i).sort(
      (a, b) =>
        random(`${stages[s].pick ?? 0}-${a}`) -
        random(`${stages[s].pick ?? 0}-${b}`),
    );
  const litIn = (s: number) =>
    new Set(s < 0 ? [] : order(s).slice(0, stages[s].lit));
  const before = litIn(n - 1);
  const now = litIn(n);
  return (
    <>
      {Array.from({ length: 60 }, (_, i) => {
        const col = i % COLS;
        const row = Math.floor(i / COLS);
        const t = n === 0 ? 1 : ramp(frame, beats[n] + col + row, 8);
        const lit = (before.has(i) ? 1 - t : 0) + (now.has(i) ? t : 0);
        return (
          <g
            key={i}
            transform={`translate(${61 + col * 82} ${50 + row * 88}) scale(${1 + 0.18 * lit})`}
          >
            <circle r={29} fill={C.line} />
            <circle r={29} fill={C.accent} opacity={Math.min(1, lit)} />
          </g>
        );
      })}
      <Tag
        x={430}
        y={620}
        text={stages[n].label}
        show={n === 0 ? 1 : pop(frame, beats[n])}
        solid
      />
    </>
  );
};
