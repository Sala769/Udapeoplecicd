import { C, pop } from "../theme";
import { Label, Tag, Visual } from "./shared";

/** Closing: a balance tips, then the follow button. */
export const Cta: Visual = ({ frame, beats, props }) => {
  const tilt = 14 * pop(frame, beats[1], 9);
  const follow = pop(frame, beats[2]);
  const dy = Math.sin((tilt * Math.PI) / 180) * 290;
  const pulse = 1 + 0.04 * Math.sin(frame / 4);
  return (
    <>
      <path d="M430 150 L360 430 H500 Z" fill={C.panel} />
      <line
        x1={140}
        y1={150 - dy}
        x2={720}
        y2={150 + dy}
        stroke={C.white}
        strokeWidth={16}
        strokeLinecap="round"
      />
      <circle cx={430} cy={150} r={24} fill={C.accent} />
      <Tag
        x={160}
        y={80 - dy}
        width={270}
        text={props.light}
        show={pop(frame, beats[0])}
      />
      <Tag
        x={700}
        y={80 + dy}
        width={290}
        text={props.heavy}
        show={pop(frame, beats[0] + 8)}
        solid
      />
      <g
        transform={`translate(430 540) scale(${follow * pulse})`}
        opacity={Math.min(1, follow)}
      >
        <rect
          x={-230}
          y={-68}
          width={460}
          height={136}
          rx={68}
          fill={C.accent}
        />
        <Label
          size={66}
          color={C.bg}
          fontWeight={900}
        >{`+ ${props.button}`}</Label>
      </g>
      <Label x={430} y={660} size={44} opacity={follow}>
        {props.line}
      </Label>
    </>
  );
};
