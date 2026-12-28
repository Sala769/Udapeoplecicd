import { C, pop, ramp } from "../theme";
import { Label, Tag, Visual } from "./shared";

/** Spending creeps up with income. Beats: both bars, income grows, spending follows, hold it down. */
export const Gap: Visual = ({ frame, beats, props }) => {
  const base = 600;
  const start = ramp(frame, beats[0], 15);
  const hold = pop(frame, beats[3], 16);
  const income = 250 * start + 270 * pop(frame, beats[1], 16);
  const spending = 215 * start + 290 * pop(frame, beats[2], 16) - 215 * hold;
  const bar = (x: number, h: number, fill: string, label: string) => (
    <>
      <rect x={x} y={base - h} width={250} height={h} rx={24} fill={fill} />
      <Label x={x + 125} y={650} size={44}>
        {label}
      </Label>
    </>
  );
  return (
    <>
      <line
        x1={20}
        x2={840}
        y1={base}
        y2={base}
        stroke={C.line}
        strokeWidth={8}
        strokeLinecap="round"
      />
      {bar(100, income, C.accent, props.income)}
      {bar(510, spending, C.muted, props.spending)}
      <g opacity={Math.min(1, hold)}>
        <rect
          x={510}
          y={base - income}
          width={250}
          height={Math.max(0, income - spending - 14)}
          rx={24}
          fill="none"
          stroke={C.accent}
          strokeWidth={7}
          strokeDasharray="20 14"
        />
        <Tag
          x={635}
          y={base - (income + spending) / 2 - 7}
          width={210}
          text={props.gap}
          show={hold}
          solid
        />
      </g>
    </>
  );
};
