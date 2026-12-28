import { C, pop } from "../theme";
import { Label, Visual } from "./shared";

/** Ten coins sorted into groups. Beats: all ten, then one per group (the last group is the one you keep). */
export const Coins: Visual = ({ frame, beats, props }) => {
  const groups: { n: number; label: string }[] = props.groups;
  const rowHeight = 690 / groups.length;
  const coins = groups.flatMap((g, row) =>
    Array.from({ length: g.n }, (_, col) => ({ row, col })),
  );
  // with fewer beats than groups, the leftover groups sort together
  const at = (row: number) => beats[Math.min(row + 1, beats.length - 1)];
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;
  return (
    <>
      {groups.map((g, row) => (
        <Label
          key={g.label}
          x={20}
          y={rowHeight * row + 45}
          size={48}
          textAnchor="start"
          color={row === groups.length - 1 ? C.accent : C.white}
          opacity={Math.min(1, pop(frame, at(row)))}
        >
          {g.label}
        </Label>
      ))}
      {coins.map(({ row, col }, i) => {
        const t = pop(frame, at(row) + col * 2, 16);
        const kept = row === groups.length - 1;
        const x = mix(110 + (i % 5) * 160, 62 + col * 92, t);
        const y = mix(i < 5 ? 235 : 415, rowHeight * row + 135, t);
        const r = mix(68, kept && groups[row].n < 3 ? 52 : 40, t);
        const float = Math.sin(frame / 12 + i) * 4;
        return (
          <g
            key={i}
            transform={`translate(${x} ${y + float}) scale(${r / 68})`}
          >
            <circle r={68} fill={C.accent} />
            <circle r={68} fill={C.line} opacity={kept ? 0 : t} />
            <circle r={48} fill="none" stroke={C.bg} strokeWidth={7} />
          </g>
        );
      })}
    </>
  );
};
