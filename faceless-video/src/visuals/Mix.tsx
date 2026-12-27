import { C, pop, ramp } from "../theme";
import { Label, Visual } from "./shared";

/** Stocks and bonds. Beats: the bar, half and half, most in stocks, least in stocks, back to half. */
export const Mix: Visual = ({ frame, beats, props }) => {
  const share =
    50 +
    25 * pop(frame, beats[2], 16) -
    50 * pop(frame, beats[3], 16) +
    25 * pop(frame, beats[4], 16);
  const full = 560;
  const h = (full * share) / 100;
  const show = ramp(frame, beats[0], 15);
  const numbers = Math.min(1, pop(frame, beats[1]));
  return (
    <>
      <defs>
        <clipPath id="mix">
          <rect x={250} y={60} width={360} height={full} rx={44} />
        </clipPath>
      </defs>
      <g clipPath="url(#mix)" opacity={show}>
        <rect x={250} y={60} width={360} height={full} fill={C.line} />
        <rect
          x={250}
          y={60 + full - h}
          width={360}
          height={h}
          fill={C.accent}
        />
      </g>
      <Label x={430} y={60 + (full - h) / 2 - 24} size={44} opacity={show}>
        {props.top}
      </Label>
      <Label
        x={430}
        y={60 + (full - h) / 2 + 32}
        size={54}
        fontWeight={900}
        opacity={numbers}
      >
        {`${Math.round(100 - share)}%`}
      </Label>
      <Label
        x={430}
        y={60 + full - h / 2 - 24}
        size={44}
        color={C.bg}
        opacity={show}
      >
        {props.bottom}
      </Label>
      <Label
        x={430}
        y={60 + full - h / 2 + 32}
        size={54}
        color={C.bg}
        fontWeight={900}
        opacity={numbers}
      >
        {`${Math.round(share)}%`}
      </Label>
      {[75, 25].map((limit, i) => {
        const y = 60 + full * (1 - limit / 100);
        return (
          <g key={limit} opacity={ramp(frame, beats[2 + i], 8)}>
            {/* outside the bar, so they never cross its labels */}
            <path
              d={`M190 ${y} H240 M620 ${y} H670`}
              stroke={C.white}
              strokeWidth={8}
              strokeLinecap="round"
            />
            <Label x={690} y={y} size={40} textAnchor="start">
              {limit === 75 ? props.max : props.min}
            </Label>
          </g>
        );
      })}
    </>
  );
};
