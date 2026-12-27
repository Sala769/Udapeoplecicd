import { C, pop, ramp } from "../theme";
import { Label, Tag, Visual } from "./shared";

/** Wealth is what you don't see. Beats: tip, car, reveal below, items. */
export const Iceberg: Visual = ({ frame, beats, props }) => {
  const water = 250;
  const bob = Math.sin(frame / 14) * 5;
  const car = pop(frame, beats[1]);
  const reveal = ramp(frame, beats[2], 22);
  return (
    <>
      <rect x={0} y={water} width={860} height={440} rx={24} fill={C.panel} />
      <g transform={`translate(0 ${bob})`}>
        <path
          d="M430 60 L520 160 L560 150 L610 250 L250 250 L310 170 L350 180 Z"
          fill={C.white}
        />
        <path
          d="M250 250 L610 250 L760 380 L700 520 L560 660 L330 640 L170 520 L110 380 Z"
          fill={C.accent}
          opacity={0.16 + 0.84 * reveal}
        />
      </g>
      <path
        d={`M0 ${water} q 54 -16 108 0 t 108 0 t 108 0 t 108 0 t 108 0 t 108 0 t 108 0 t 104 0`}
        fill="none"
        stroke={C.muted}
        strokeWidth={6}
      />
      <g transform={`translate(${150} ${150 - (1 - car) * 60}) scale(${car})`}>
        <path
          d="M-90 20 v-30 l35 -5 30 -35 h60 l35 35 25 8 v27 z"
          fill={C.accent}
        />
        <circle cx={-48} cy={22} r={22} fill={C.white} />
        <circle cx={52} cy={22} r={22} fill={C.white} />
      </g>
      <Tag x={695} y={80} width={320} text={props.topLabel} show={car} />
      {props.items.map((item: string, i: number) => (
        <Tag
          key={item}
          x={435}
          y={360 + i * 100}
          width={380}
          text={item}
          show={pop(frame, beats[3] + i * 8)}
        />
      ))}
      <Label
        x={430}
        y={440}
        size={64}
        color={C.bg}
        fontWeight={900}
        opacity={reveal * (1 - ramp(frame, beats[3] - 4, 6))}
      >
        {props.bottomLabel}
      </Label>
    </>
  );
};
