import { C, pop, ramp } from "../theme";
import { Label, Tag, Visual } from "./shared";

/** Mr. Market. Beats: a calm face, thrilled with a high price, panicking with a low one, ignored. */
export const Mood: Visual = ({ frame, beats, props }) => {
  const high = pop(frame, beats[1], 16);
  const low = pop(frame, beats[2], 16);
  const calm = pop(frame, beats[3], 16);
  const curve = 55 * high - 105 * low + 50 * calm; // smile up, frown down
  const shake = low * (1 - calm) * Math.sin(frame * 1.3) * 5;
  const priceY = 330 - 230 * high + 420 * low - 190 * calm;
  const step =
    frame >= beats[3] ? 3 : frame >= beats[2] ? 2 : frame >= beats[1] ? 1 : 0;
  return (
    <>
      <g
        transform={`translate(${240 + shake} 280)`}
        opacity={1 - 0.6 * ramp(frame, beats[3], 12)}
      >
        <circle r={185} fill={C.panel} stroke={C.accent} strokeWidth={12} />
        <rect
          x={-120}
          y={-250}
          width={240}
          height={95}
          rx={14}
          fill={C.accent}
        />
        <rect
          x={-175}
          y={-168}
          width={350}
          height={28}
          rx={14}
          fill={C.accent}
        />
        <circle
          cx={-62}
          cy={-30}
          r={18 + 7 * low * (1 - calm)}
          fill={C.white}
        />
        <circle cx={62} cy={-30} r={18 + 7 * low * (1 - calm)} fill={C.white} />
        <path
          d={`M-80 70 Q0 ${70 + curve * 1.5} 80 70`}
          fill="none"
          stroke={C.white}
          strokeWidth={14}
          strokeLinecap="round"
        />
      </g>
      <line
        x1={640}
        x2={640}
        y1={60}
        y2={560}
        stroke={C.line}
        strokeWidth={10}
        strokeLinecap="round"
      />
      <Tag
        x={640}
        y={priceY}
        width={330}
        text={props.prices[step]}
        show={ramp(frame, beats[0], 8)}
        solid={step === 1 || step === 2}
      />
      <g opacity={ramp(frame, beats[0], 12)}>
        <Label x={430} y={640} size={42} color={C.muted}>
          {props.note}
        </Label>
      </g>
    </>
  );
};
