import { useCurrentFrame } from "remotion";
import { Big, L, Paper, R, S, Stage, T, dark, light, osc, range, rnd, rr, useLook } from "./lib";
import { Coin, Drift, House, Piggy, Pine, Room, Car } from "./props";

const BOOKS: [string, string, React.ReactNode][] = [
  ["Rich Dad Poor Dad", "#16808A", <House key="a" x={0} y={40} s={0.2} />],
  ["Total Money Makeover", "#3E6FB8", <Pine key="b" x={0} y={44} s={0.38} snow />],
  ["One Up On Wall Street", "#C93A72", <Coin key="c" />],
  ["Millionaire Next Door", "#C0692F", <Car key="d" x={0} y={24} s={0.24} kind="pickup" c="#5D8A6A" />],
  ["Die With Zero", "#5A4FA0", <Piggy key="e" y={30} s={0.38} />],
];

/** "Second shelf": the five illustrated books, with today's sliding out. */
export const SeriesCard: React.FC<{ shelf: number }> = ({ shelf }) => {
  const f = useCurrentFrame();
  const k = useLook();
  return (
    <Stage z={1 + f * 0.0006}>
      <Room wall={dark(k.accent2, 0.35)} floor="#7B4F35" y={990} />
      <L d={0.6}>
        <circle cx={960} cy={420} r={620} fill="#FFE2A0" opacity={0.13} /><circle cx={960} cy={420} r={420} fill="#FFE2A0" opacity={0.12} />
      </L>
      <L>
        <Paper d={rr(330, 800, 1260, 40, 8)} fill="#8A5A3B" lift={16} dir={1} />
        <path d="M430 840v60h40l30 -60zM1490 840v60h-40l-30 -60z" fill="#6b432a" />
        {BOOKS.map(([name, c, art], i) => {
          const mine = i === shelf - 7;
          const e = S(f, 4 + i * 4);
          const up = mine ? S(f, 34, 11) : 0;
          return (
            <g key={name} transform={`translate(${560 + i * 200} ${800 - (1 - e) * -500 - up * 46}) rotate(${(1 - e) * 20 + (mine ? up * -3 : rnd(name, -1.5, 1.5))}) scale(${1 + up * 0.1})`}>
              <Paper d={rr(-80, -430, 160, 430, 10)} fill={c} lift={12} dir={1} />
              <rect x={-80} y={-392} width={160} height={8} fill={light(c, 0.6)} opacity={0.6} /><rect x={-80} y={-150} width={160} height={8} fill={light(c, 0.6)} opacity={0.6} />
              <g transform="translate(0 -268)"><T size={29} max={12} fill="#FFF6E3">{name}</T></g>
              <g transform="translate(0 -72)">{art}</g>
            </g>
          );
        })}
        <Big y={175} t={8} size={86} max={40}>The Ten-Minute Money Shelf</Big>
        {f > 44 ? <g opacity={R(f, 44, 10)}><T x={960} y={905} size={54} fill="#FFE2A0" font="head">{`Book ${shelf}`}</T></g> : null}
        {range(3).map((i) => <g key={i} opacity={0.12} transform={`rotate(${osc(f, 200, 2)} 960 0)`}><path d={`M${860 + i * 100} -40L${500 + i * 460} 1100h${120}L${900 + i * 100} -40Z`} fill="#FFE9B8" /></g>)}
      </L>
      <Drift c={["#FFE9B8"]} n={20} />
    </Stage>
  );
};
