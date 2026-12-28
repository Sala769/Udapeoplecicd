import { C, pop, ramp } from "../theme";
import { Label, Tag, Visual } from "./shared";

/** Bad advice. Beats: your savings, the promised gem, it is only glass, ask an expert. */
export const Gem: Visual = ({ frame, beats, props }) => {
  const gem = pop(frame, beats[1]);
  const fake = ramp(frame, beats[2], 10);
  const ask = pop(frame, beats[3]);
  const shake =
    fake * (1 - ramp(frame, beats[2] + 10, 14)) * Math.sin(frame) * 10;
  return (
    <>
      <g opacity={1 - ramp(frame, beats[1] - 4, 8)}>
        {[0, 1, 2, 3, 4].map((i) => (
          <g
            key={i}
            transform={`translate(430 ${385 - i * 48 - (1 - pop(frame, beats[0] + i * 3)) * 80})`}
          >
            <ellipse rx={150} ry={46} cy={22} fill={C.line} />
            <ellipse rx={150} ry={46} fill={C.accent} />
            <ellipse
              rx={105}
              ry={28}
              fill="none"
              stroke={C.bg}
              strokeWidth={6}
            />
          </g>
        ))}
        <Label x={430} y={510} size={48}>
          {props.savings}
        </Label>
      </g>
      <g transform={`translate(${430 + shake} 235) scale(${gem})`}>
        <path d="M-110 -120 H110 L190 -30 L0 180 L-190 -30 Z" fill={C.accent} />
        <path
          d="M-110 -120 H110 L190 -30 L0 180 L-190 -30 Z"
          fill={C.line}
          opacity={fake}
        />
        <path
          d="M-190 -30 H190 M-110 -120 L-65 -30 L0 180 L65 -30 L110 -120 M-65 -30 L0 -120 L65 -30"
          fill="none"
          stroke={C.bg}
          strokeWidth={7}
          strokeLinejoin="round"
        />
        <path
          d="M30 -120 L5 -60 L45 -10 L-10 50 L20 110"
          fill="none"
          stroke={C.white}
          strokeWidth={10}
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={`${fake} 1`}
          opacity={fake}
        />
      </g>
      <Tag
        x={430}
        y={475}
        text={fake > 0.5 ? props.fake : props.promise}
        show={gem}
        solid={fake <= 0.5}
      />
      <g
        transform={`translate(430 610) scale(${ask})`}
        opacity={Math.min(1, ask)}
      >
        <rect
          x={-370}
          y={-65}
          width={740}
          height={130}
          rx={30}
          fill={C.panel}
          stroke={C.accent}
          strokeWidth={6}
        />
        <path
          d="M-315 0 l22 24 42 -50"
          fill="none"
          stroke={C.accent}
          strokeWidth={14}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Label x={45} size={44}>
          {props.ask}
        </Label>
      </g>
    </>
  );
};
