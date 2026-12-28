import { C, pop, ramp } from "../theme";
import { Label, Visual } from "./shared";

/** Hook: a ring counting up to a big number, then a lifetime bar. */
export const Stat: Visual = ({ frame, beats, props }) => {
  // the number is final from frame 0 (thumbnail); only the ring keeps sweeping
  const value = props.value * (0.6 + 0.4 * ramp(frame, 0, 24));
  const r = 215;
  const length = 2 * Math.PI * r;
  const late = pop(frame, beats[1]);
  const mark = 40 + 780 * props.markAt;
  return (
    <>
      <circle
        cx={430}
        cy={250}
        r={r}
        fill="none"
        stroke={C.panel}
        strokeWidth={56}
      />
      <circle
        cx={430}
        cy={250}
        r={r}
        fill="none"
        stroke={C.accent}
        strokeWidth={56}
        strokeLinecap="butt"
        strokeDasharray={`${(length * value) / 100} ${length}`}
        transform="rotate(-90 430 250)"
      />
      <Label
        x={430}
        y={230}
        size={props.value < 100 ? 150 : 125}
        fontWeight={900}
      >{`${props.value}${props.suffix}`}</Label>
      <Label x={430} y={340} size={40} color={C.muted}>
        {props.label}
      </Label>
      <rect x={40} y={560} width={780} height={34} rx={17} fill={C.panel} />
      <rect
        x={mark}
        y={560}
        width={(820 - mark) * late}
        height={34}
        rx={17}
        fill={C.accent}
      />
      <circle cx={mark} cy={577} r={28 * late} fill={C.white} />
      <Label x={40} y={645} size={38} color={C.muted} textAnchor="start">
        {props.startLabel}
      </Label>
      <Label x={mark} y={645} size={52} color={C.accent} opacity={late}>
        {props.markLabel}
      </Label>
    </>
  );
};
