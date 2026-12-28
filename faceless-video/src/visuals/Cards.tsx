import { C, pop, ramp } from "../theme";
import { Label, Tag, Visual } from "./shared";

/** Two roles compared. Beats: blank cards, left card, right card, the rule. */
export const Cards: Visual = ({ frame, beats, props }) => (
  <>
    {[props.left, props.right].map(
      (card: { title: string; lines: string[] }, i: number) => {
        const on = pop(frame, beats[i + 1]);
        const lit = i === 0;
        return (
          <g
            key={card.title}
            transform={`translate(${210 + i * 440} 260) scale(${ramp(frame, beats[0] + i * 5, 8)})`}
          >
            <rect
              x={-200}
              y={-240}
              width={400}
              height={480}
              rx={40}
              fill={C.panel}
              stroke={lit ? C.accent : C.muted}
              strokeWidth={7}
              strokeOpacity={Math.min(1, on)}
            />
            <Label y={-165} size={52} color={lit ? C.accent : C.white}>
              {card.title}
            </Label>
            {/* a shopfront for the business, a price line for the bettor */}
            <g transform={`translate(0 -20) scale(${on})`}>
              {lit ? (
                <path
                  d="M-80 60 V-15 H80 V60 Z M-95 -60 H95 L105 -15 H-105 Z"
                  fill={C.accent}
                />
              ) : (
                <path
                  d="M-100 50 L-60 -20 L-25 25 L20 -55 L50 10 L100 -60"
                  fill="none"
                  stroke={C.muted}
                  strokeWidth={14}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </g>
            {card.lines.map((line, k) => (
              <Label
                key={line}
                y={115 + k * 58}
                size={42}
                opacity={Math.min(1, on)}
              >
                {line}
              </Label>
            ))}
          </g>
        );
      },
    )}
    <Tag x={430} y={610} text={props.rule} show={pop(frame, beats[3])} solid />
  </>
);
