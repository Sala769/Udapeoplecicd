import { C, pop, ramp } from "../theme";
import { Label, Tag, Visual } from "./shared";

/** Know what's enough. Beats: aim, the post slides away, never winning, protect. */
export const Goalpost: Visual = ({ frame, beats, props }) => {
  const move1 = pop(frame, beats[1]);
  const move2 = pop(frame, beats[2]);
  const protect = pop(frame, beats[3]);
  const goal = 330 + 160 * move1 + 170 * move2;
  const ball =
    70 +
    150 * ramp(frame, beats[0], 30) +
    150 * ramp(frame, beats[1] + 6, 40) +
    150 * ramp(frame, beats[2] + 6, 40);
  const step = move2 > 0.5 ? 2 : move1 > 0.5 ? 1 : 0;
  return (
    <>
      <line
        x1={0}
        x2={860}
        y1={440}
        y2={440}
        stroke={C.line}
        strokeWidth={8}
        strokeLinecap="round"
      />
      <g transform={`translate(${goal} 0)`}>
        <path
          d="M-90 440 V180 M90 440 V180 M-90 250 H90"
          stroke={C.accent}
          strokeWidth={20}
          strokeLinecap="round"
          fill="none"
        />
        <Tag
          x={0}
          y={110}
          width={200}
          text={props.amounts[step]}
          show={1}
          solid
        />
      </g>
      <circle
        cx={ball}
        cy={400 - Math.abs(Math.sin(frame / 7)) * 30}
        r={38}
        fill={C.white}
      />
      <Label x={ball} y={490} size={38} color={C.muted}>
        {props.youLabel}
      </Label>
      <g
        transform={`translate(430 600) scale(${protect})`}
        opacity={Math.min(1, protect)}
      >
        <rect
          x={-300}
          y={-70}
          width={600}
          height={140}
          rx={30}
          fill={C.panel}
          stroke={C.accent}
          strokeWidth={6}
        />
        <path
          d="M-245 -40 l40 -12 40 12 v30 q-4 35 -40 52 q-36 -17 -40 -52 z"
          fill={C.accent}
        />
        <Label x={45} size={44}>
          {props.safeLabel}
        </Label>
      </g>
    </>
  );
};
