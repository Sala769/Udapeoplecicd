import { C, pop, ramp } from "../theme";
import { Label, Visual } from "./shared";

/** Freedom is control of time. Beats: busy day, not stuff, you choose, savings buy slots. */
export const Hours: Visual = ({ frame, beats, props }) => {
  const hand = frame * 4;
  return (
    <>
      <g transform="translate(430 150)">
        <circle r={140} fill={C.panel} stroke={C.accent} strokeWidth={14} />
        {Array.from({ length: 12 }, (_, i) => (
          <line
            key={i}
            y1={-118}
            y2={-102}
            stroke={C.muted}
            strokeWidth={6}
            transform={`rotate(${i * 30})`}
          />
        ))}
        <line
          y2={-95}
          stroke={C.white}
          strokeWidth={12}
          strokeLinecap="round"
          transform={`rotate(${hand})`}
        />
        <line
          y2={-62}
          stroke={C.accent}
          strokeWidth={16}
          strokeLinecap="round"
          transform={`rotate(${hand / 12})`}
        />
      </g>
      {props.slots.map((slot: string, i: number) => {
        // one slot frees up per beat, the rest follow on the last one
        const when = i < 2 ? beats[i + 1] : beats[3] + (i - 2) * 14;
        const free = frame >= when;
        const s = free
          ? 0.9 + 0.1 * pop(frame, when, 9)
          : ramp(frame, beats[0] + i * 4, 8);
        return (
          <g
            key={slot}
            transform={`translate(430 ${365 + i * 92}) scale(${s})`}
          >
            <rect
              x={-400}
              y={-40}
              width={800}
              height={80}
              rx={20}
              fill={free ? C.accent : C.panel}
            />
            <Label
              x={-360}
              size={38}
              textAnchor="start"
              color={free ? C.bg : C.muted}
            >
              {slot}
            </Label>
            <Label
              x={360}
              size={38}
              textAnchor="end"
              color={free ? C.bg : C.muted}
            >
              {free ? props.free : props.locked}
            </Label>
          </g>
        );
      })}
    </>
  );
};
