import { random } from "remotion";
import { C, pop, ramp } from "../theme";
import { Label, Tag, Visual } from "./shared";

const STEPS = 48;
const heights = Array.from({ length: STEPS + 1 }, () => 0);
for (let i = 1; i <= STEPS; i++)
  heights[i] = heights[i - 1] + (random(`flip-${i}`) > 0.5 ? 1 : -1);
const low = Math.min(...heights);
const span = Math.max(...heights) - low;
const point = (i: number) => [
  60 + (740 * i) / STEPS,
  490 - ((heights[i] - low) / span) * 330,
];

/** Coin flips that look like a share price. Beats: first steps, no clue what is next, flips, the reveal. */
export const Walk: Visual = ({ frame, beats, props }) => {
  const done =
    14 * ramp(frame, beats[0], beats[1] - beats[0]) +
    6 * ramp(frame, beats[1], 30) +
    28 * ramp(frame, beats[2], 75);
  const whole = Math.floor(done);
  const [ax, ay] = point(whole);
  const [bx, by] = point(Math.min(STEPS, whole + 1));
  const x = ax + (bx - ax) * (done - whole);
  const y = ay + (by - ay) * (done - whole);
  const line = [
    ...Array.from({ length: whole + 1 }, (_, i) => point(i)),
    [x, y],
  ];
  const unsure = pop(frame, beats[1]) * (1 - ramp(frame, beats[2] - 4, 6));
  const flip = pop(frame, beats[2]);
  const heads = random(`flip-${whole + 1}`) > 0.5;
  return (
    <>
      <path
        d="M60 130 V540 H800"
        fill="none"
        stroke={C.line}
        strokeWidth={8}
        strokeLinecap="round"
      />
      <path
        d={line.map(([px, py], i) => `${i ? "L" : "M"}${px} ${py}`).join(" ")}
        fill="none"
        stroke={C.accent}
        strokeWidth={12}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={x} cy={y} r={20} fill={C.white} />
      <g transform={`translate(${x + 80} ${y}) scale(${unsure})`}>
        <Label size={110} fontWeight={900}>
          ?
        </Label>
      </g>
      <g transform={`translate(430 50) scale(${flip})`}>
        <circle r={56} fill={C.accent} />
        <Label size={56} color={C.bg} fontWeight={900}>
          {heads ? "H" : "T"}
        </Label>
      </g>
      <Tag
        x={430}
        y={625}
        text={props.reveal}
        show={pop(frame, beats[3])}
        solid
      />
    </>
  );
};
