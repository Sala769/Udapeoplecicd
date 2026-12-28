import { C, pop, ramp } from "../theme";
import { Tag, Visual } from "./shared";

/** The crowd's mistake. Beats: the line starts, buying at the top, selling at the bottom, your calm line. */
export const Cycle: Visual = ({ frame, beats, props }) => {
  const line = (
    d: string,
    from: number,
    length: number,
    color: string,
    width: number,
  ) =>
    frame >= from ? (
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={`${ramp(frame, from, length)} 1`}
      />
    ) : null;
  const dim = 1 - 0.55 * ramp(frame, beats[3], 12);
  return (
    <>
      <path
        d="M40 40 V570 H820"
        fill="none"
        stroke={C.line}
        strokeWidth={8}
        strokeLinecap="round"
      />
      <g opacity={dim}>
        {line(
          "M50 420 C120 410 170 380 215 320",
          beats[0],
          beats[1] - beats[0],
          C.muted,
          13,
        )}
        {line("M215 320 C270 240 300 150 370 150", beats[1], 22, C.muted, 13)}
        {line(
          "M370 150 C450 150 470 480 560 480 C640 480 700 340 810 250",
          beats[2],
          45,
          C.muted,
          13,
        )}
        <Tag x={370} y={80} text={props.top} show={pop(frame, beats[1] + 12)} />
        <Tag
          x={560}
          y={535}
          text={props.bottom}
          show={pop(frame, beats[2] + 16)}
        />
      </g>
      {line("M50 430 L810 190", beats[3], 35, C.accent, 18)}
      <Tag
        x={430}
        y={645}
        text={props.you}
        show={pop(frame, beats[3] + 8)}
        solid
      />
    </>
  );
};
