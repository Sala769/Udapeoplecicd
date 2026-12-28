import { C, pop, ramp } from "../theme";
import { Label, Tag, Visual } from "./shared";

const wave = (sign: number, size: number, y: number, to: number) =>
  Array.from({ length: 81 }, (_, i) => (i / 80) * to)
    .map(
      (p, i) =>
        `${i ? "L" : "M"}${40 + 780 * p} ${y - 40 * p - sign * size * Math.sin(p * 4 * Math.PI)}`,
    )
    .join(" ");

/** Two businesses that take turns. Beats: axes, first one, its opposite, both together. */
export const Offset: Visual = ({ frame, beats, props }) => {
  const both = ramp(frame, beats[3], 40);
  const fade = 1 - 0.65 * ramp(frame, beats[3], 12);
  const line = {
    fill: "none",
    strokeWidth: 13,
    strokeLinecap: "round" as const,
  };
  return (
    <>
      <path
        d="M40 60 V540 H820"
        fill="none"
        stroke={C.line}
        strokeWidth={8}
        strokeLinecap="round"
      />
      {/* the two businesses, until the weather starts */}
      <g opacity={1 - ramp(frame, beats[1] - 4, 8)}>
        <g transform={`translate(240 290) scale(${pop(frame, beats[0])})`}>
          <circle r={62} fill={C.accent} />
          {Array.from({ length: 8 }, (_, i) => (
            <line
              key={i}
              y1={-88}
              y2={-122}
              stroke={C.accent}
              strokeWidth={14}
              strokeLinecap="round"
              transform={`rotate(${i * 45 + frame / 2})`}
            />
          ))}
        </g>
        <g transform={`translate(630 300) scale(${pop(frame, beats[0] + 10)})`}>
          <path
            d="M0 -100 V95 Q0 130 -34 130 Q-62 130 -62 100"
            fill="none"
            stroke={C.white}
            strokeWidth={14}
            strokeLinecap="round"
          />
          <path
            d="M-130 10 Q-120 -100 0 -100 Q120 -100 130 10 Q98 -18 65 10 Q32 -18 0 10 Q-32 -18 -65 10 Q-98 -18 -130 10 Z"
            fill={C.muted}
          />
        </g>
      </g>
      <g opacity={fade}>
        {frame >= beats[1] ? (
          <path
            d={wave(1, 170, 320, ramp(frame, beats[1], 35))}
            stroke={C.white}
            {...line}
          />
        ) : null}
        {frame >= beats[2] ? (
          <path
            d={wave(-1, 170, 320, ramp(frame, beats[2], 35))}
            stroke={C.muted}
            {...line}
          />
        ) : null}
      </g>
      {frame >= beats[3] ? (
        <path
          d={wave(1, 12, 320, both)}
          stroke={C.accent}
          {...line}
          strokeWidth={20}
        />
      ) : null}
      <g opacity={1 - ramp(frame, beats[3] - 2, 8)}>
        <Label x={225} y={620} size={44} opacity={ramp(frame, beats[0], 8)}>
          {props.first}
        </Label>
        <Label
          x={635}
          y={620}
          size={44}
          color={C.muted}
          opacity={ramp(frame, beats[0] + 10, 8)}
        >
          {props.second}
        </Label>
      </g>
      <Tag
        x={430}
        y={620}
        text={props.both}
        show={pop(frame, beats[3])}
        solid
      />
    </>
  );
};
