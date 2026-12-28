import { C, pop, ramp } from "../theme";
import { Label, Tag, Visual } from "./shared";

type Side = { value: number; text: string; label: string };

/** Two amounts side by side. Beats: the axis, first bar, second bar, the point. */
export const Versus: Visual = ({ frame, beats, props }) => {
  const sides: Side[] = [props.left, props.right];
  const top = Math.max(...sides.map((s) => s.value));
  const base = 500;
  return (
    <>
      <line
        x1={40}
        x2={820}
        y1={base}
        y2={base}
        stroke={C.line}
        strokeWidth={8}
        strokeLinecap="round"
      />
      {sides.map((s, i) => {
        const grow = pop(frame, beats[i + 1], 18);
        const h = (s.value / top) * 390 * grow;
        const x = 235 + i * 390;
        const wait = ramp(frame, beats[0], 12) * (1 - Math.min(1, grow));
        const strong = i === props.highlight;
        return (
          <g key={s.label}>
            {/* an empty outline until this amount is mentioned */}
            <g opacity={wait}>
              <rect
                x={x - 135}
                y={base - 390}
                width={270}
                height={390}
                rx={24}
                fill="none"
                stroke={C.line}
                strokeWidth={6}
                strokeDasharray="20 14"
              />
              <Label x={x} y={base - 195} size={120} color={C.line}>
                ?
              </Label>
            </g>
            <rect
              x={x - 135}
              y={base - h}
              width={270}
              height={Math.max(0, h)}
              rx={Math.min(24, Math.max(0, h) / 2)}
              fill={strong ? C.accent : C.muted}
            />
            <Label
              x={x}
              y={base - h - 45}
              size={62}
              fontWeight={900}
              opacity={Math.min(1, grow)}
            >
              {s.text}
            </Label>
            <Label x={x} y={550} size={42} color={C.muted}>
              {s.label}
            </Label>
          </g>
        );
      })}
      <Tag
        x={430}
        y={645}
        text={props.point}
        show={pop(frame, beats[3])}
        solid
      />
    </>
  );
};
