import { C, pop, ramp } from "../theme";
import { Label, Visual } from "./shared";

/** A short to-do list. Beats: the empty list, then one tick per item. */
export const Checks: Visual = ({ frame, beats, props }) => (
  <>
    {props.items.map((item: string, i: number) => {
      const tick = pop(frame, beats[i + 1]);
      const show = ramp(frame, beats[0] + i * 4, 8);
      return (
        <g
          key={item}
          transform={`translate(430 ${120 + i * 215}) scale(${show})`}
        >
          <rect
            x={-410}
            y={-85}
            width={820}
            height={170}
            rx={36}
            fill={C.panel}
            stroke={C.accent}
            strokeWidth={6}
            strokeOpacity={Math.min(1, tick)}
          />
          <circle cx={-310} r={48} fill={C.line} />
          <g transform={`translate(-310 0) scale(${tick})`}>
            <circle r={48} fill={C.accent} />
            <path
              d="M-22 0 l16 18 30 -36"
              fill="none"
              stroke={C.bg}
              strokeWidth={12}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <Label x={-225} size={54} textAnchor="start">
            {item}
          </Label>
        </g>
      );
    })}
  </>
);
