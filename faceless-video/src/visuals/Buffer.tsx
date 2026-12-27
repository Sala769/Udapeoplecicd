import { C, pop, ramp } from "../theme";
import { Label, Tag, Visual } from "./shared";

/** Room for error. Beats: plan, shocks fall, cushion, recover and grow. */
export const Buffer: Visual = ({ frame, beats, props }) => {
  const cushion = pop(frame, beats[2]);
  const recover = ramp(frame, beats[3], 45);
  return (
    <>
      {/* the plan: a line that dips when shocks land, then climbs */}
      <path
        d="M40 330 L200 290 L330 250"
        fill="none"
        stroke={C.white}
        strokeWidth={14}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={`${ramp(frame, beats[0], 25)} 1`}
      />
      <path
        d="M330 250 L450 450"
        fill="none"
        stroke={C.muted}
        strokeWidth={14}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={`${ramp(frame, beats[1] + 20, 20)} 1`}
        opacity={ramp(frame, beats[1] + 20, 1)}
      />
      <path
        d="M450 450 L560 370 L660 300 L820 110"
        fill="none"
        stroke={C.accent}
        strokeWidth={14}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={`${recover} 1`}
        opacity={ramp(frame, beats[3], 1)}
      />
      <Label x={40} y={385} size={38} color={C.muted} textAnchor="start">
        {props.planLabel}
      </Label>
      {props.shocks.map((shock: string, i: number) => {
        const start = beats[1] + i * 13;
        const fall = ramp(frame, start, 16);
        const fade = 1 - ramp(frame, beats[2] + 20, 15);
        return (
          <g key={shock} opacity={ramp(frame, start, 3) * fade}>
            <Tag
              x={170 + i * 260}
              y={20 + fall * (90 + i * 25)}
              width={240}
              text={shock}
              show={1}
            />
          </g>
        );
      })}
      <g transform={`translate(430 540) scale(${cushion})`}>
        <rect
          x={-380}
          y={-60}
          width={760}
          height={140}
          rx={70}
          fill={C.accent}
        />
        <Label y={10} size={54} color={C.bg} fontWeight={900}>
          {props.cushionLabel}
        </Label>
      </g>
      {cushion < 0.5 ? (
        <line
          x1={40}
          x2={820}
          y1={560}
          y2={560}
          stroke={C.line}
          strokeWidth={6}
          strokeDasharray="18 18"
        />
      ) : null}
    </>
  );
};
