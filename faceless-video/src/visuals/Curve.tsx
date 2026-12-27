import { C, pop, ramp } from "../theme";
import { Label, Tag, Visual } from "./shared";

const X0 = 60,
  Y0 = 600,
  W = 740,
  H = 520;
const point = (p: number) => [
  X0 + W * p,
  Y0 - H * ((Math.exp(5.5 * p) - 1) / (Math.exp(5.5) - 1)),
];
const path = (to: number) =>
  Array.from({ length: 61 }, (_, i) => point((i / 60) * to))
    .map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`)
    .join(" ");

/** Compounding: flat for a long time, then a burst. Beats: axes, start, flat, boom, stay. */
export const Curve: Visual = ({ frame, beats, props }) => {
  const at = (i: number) => beats[Math.min(i, beats.length - 1)];
  const drawn =
    0.06 * ramp(frame, at(0), 30) +
    0.14 * ramp(frame, at(1), 40) +
    0.45 * ramp(frame, at(2), 45) +
    0.35 * ramp(frame, at(3), 30);
  const [x, y] = point(drawn);
  return (
    <>
      {[1, 2, 3, 4].map((i) => (
        <line
          key={i}
          x1={X0}
          x2={X0 + W}
          y1={Y0 - (H * i) / 4}
          y2={Y0 - (H * i) / 4}
          stroke={C.panel}
          strokeWidth={3}
        />
      ))}
      <path
        d={`M${X0} 60 V${Y0} H${X0 + W}`}
        fill="none"
        stroke={C.line}
        strokeWidth={8}
        strokeLinecap="round"
      />
      <path
        d={`${path(drawn)} L${x} ${Y0} L${X0} ${Y0} Z`}
        fill={C.accent}
        opacity={0.16}
      />
      <path
        d={path(drawn)}
        fill="none"
        stroke={C.accent}
        strokeWidth={14}
        strokeLinecap="round"
      />
      <circle cx={x} cy={y} r={22 + 4 * Math.sin(frame / 4)} fill={C.white} />
      <Label x={X0} y={652} size={38} color={C.muted} textAnchor="start">
        {props.xStart}
      </Label>
      <Label x={X0 + W} y={652} size={38} color={C.muted} textAnchor="end">
        {props.xEnd}
      </Label>
      <Tag x={180} y={485} text={props.startTag} show={pop(frame, at(1))} />
      <Tag x={430} y={420} text={props.flatTag} show={pop(frame, at(2))} />
      <Tag
        x={560}
        y={150}
        text={props.boomTag}
        show={pop(frame, at(3) + 15, 8)}
        solid
      />
    </>
  );
};
