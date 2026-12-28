import { C, pop, ramp } from "../theme";
import { Label, Tag, Visual } from "./shared";

/** A craze. Beats: small bubble, price climbs, everyone wants in, pop. */
export const Bubble: Visual = ({ frame, beats, props }) => {
  const burst = ramp(frame, beats[3], 10);
  const r =
    90 +
    70 * pop(frame, beats[1], 16) +
    80 * ramp(frame, beats[2], 40) +
    Math.sin(frame / 7) * 5;
  const tulip = (r / 240) * 1.5;
  return (
    <>
      <g opacity={1 - burst}>
        <circle
          cx={430}
          cy={290}
          r={r * (1 + 0.15 * burst)}
          fill={C.accent}
          fillOpacity={0.2}
          stroke={C.accent}
          strokeWidth={9}
        />
        <path
          d={`M${430 - r * 0.62} ${290 - r * 0.38} A ${r * 0.73} ${r * 0.73} 0 0 1 ${430 - r * 0.2} ${290 - r * 0.7}`}
          fill="none"
          stroke={C.white}
          strokeWidth={10}
          strokeLinecap="round"
        />
      </g>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * 2 * Math.PI;
        const d = 235 + 70 * burst;
        return (
          <line
            key={i}
            x1={430 + Math.cos(a) * d}
            y1={290 + Math.sin(a) * d}
            x2={430 + Math.cos(a) * (d - 45)}
            y2={290 + Math.sin(a) * (d - 45)}
            stroke={C.accent}
            strokeWidth={10}
            strokeLinecap="round"
            opacity={burst * (1 - ramp(frame, beats[3] + 12, 14))}
          />
        );
      })}
      {/* the tulip shrinks back to its real size after the pop */}
      <g
        transform={`translate(430 300) scale(${tulip * (1 - burst) + 0.6 * burst})`}
      >
        <path
          d="M0 20 V130 M0 105 Q45 95 55 50 M0 120 Q-45 110 -55 65"
          fill="none"
          stroke={C.white}
          strokeWidth={12}
          strokeLinecap="round"
        />
        <path
          d="M-55 -75 L-25 -40 L0 -90 L25 -40 L55 -75 V-20 Q55 30 0 30 Q-55 30 -55 -20 Z"
          fill={C.accent}
        />
      </g>
      <Tag
        x={430}
        y={600}
        text={burst > 0.5 ? props.after : props.before}
        show={burst > 0.5 ? pop(frame, beats[3] + 5) : pop(frame, beats[1])}
        solid={burst <= 0.5}
      />
      <Label
        x={430}
        y={670}
        size={36}
        color={C.muted}
        opacity={ramp(frame, beats[1], 10)}
      >
        {props.when}
      </Label>
    </>
  );
};
