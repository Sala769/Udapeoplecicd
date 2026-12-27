import { C, pop, ramp } from "../theme";
import { Label, Visual } from "./shared";

/** Who gets paid first. Beats: the line, the others get paid, nothing left, you go first. */
export const Queue: Visual = ({ frame, beats, props }) => {
  const others: string[] = props.others;
  const jump = pop(frame, beats[3], 15);
  const step = 165;
  const row = (
    key: string,
    y: number,
    show: number,
    text: string,
    status: string,
    solid: boolean,
  ) => (
    <g key={key} transform={`translate(430 ${y}) scale(${show})`}>
      <rect
        x={-410}
        y={-62}
        width={820}
        height={124}
        rx={28}
        fill={solid ? C.accent : C.panel}
      />
      <Label
        x={-365}
        size={50}
        textAnchor="start"
        color={solid ? C.bg : C.white}
      >
        {text}
      </Label>
      <Label x={365} size={44} textAnchor="end" color={solid ? C.bg : C.muted}>
        {status}
      </Label>
    </g>
  );
  return (
    <>
      {others.map((name, i) =>
        row(
          name,
          85 + (i + jump) * step,
          ramp(frame, beats[0] + i * 4, 8),
          name,
          frame >= beats[1] + i * 14 ? props.paid : "",
          false,
        ),
      )}
      {row(
        "you",
        85 + others.length * (1 - jump) * step,
        ramp(frame, beats[0] + 12, 8),
        props.you,
        frame >= beats[3] ? props.first : frame >= beats[2] ? props.empty : "",
        frame >= beats[3],
      )}
    </>
  );
};
