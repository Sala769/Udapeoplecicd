/** Scene types shared by every book; the theme changes how they look. */
import { Art } from "../art";
import { Card, H, SceneProps, Text, W, fmt, pop, ramp, wrap } from "../kit";

export const Cover: React.FC<SceneProps> = ({ p, f, T }) => {
  const s = pop(f, 4, 11);
  return (
    <g>
      <circle
        cx={W / 2}
        cy={190}
        r={190 * s}
        fill={T.surface}
        stroke={T.accent}
        strokeWidth={6}
      />
      <g transform={`translate(${W / 2} 190) scale(${1.5 * s})`}>
        <Art kind={p.art} theme={T} t={f} />
      </g>
      <Text
        x={W / 2}
        y={470}
        size={p.sub.length > 36 ? 62 : 76}
        color={T.ink}
        font={T.head}
        weight={900}
        max={36}
        opacity={ramp(f, 10, 15)}
      >
        {p.sub}
      </Text>
      <Text
        x={W / 2}
        y={p.sub.length > 36 ? 608 : 580}
        size={38}
        color={T.accent}
        max={70}
        opacity={ramp(f, 22, 15)}
      >
        {p.by}
      </Text>
    </g>
  );
};

export const Chapter: React.FC<SceneProps> = ({ p, f, T }) => {
  const s = pop(f, 0, 12);
  return (
    <g>
      <Text
        x={W / 2}
        y={120}
        size={220}
        color={T.accent}
        font={T.head}
        weight={900}
        opacity={s}
      >
        {p.num}
      </Text>
      <rect
        x={W / 2 - 260 * s}
        y={250}
        width={520 * s}
        height={8}
        fill={T.accent2}
      />
      <g transform={`translate(${W / 2} ${430 + (1 - s) * 80}) scale(1.55)`}>
        <Art kind={p.art} theme={T} t={f} />
      </g>
    </g>
  );
};

/** Characters and objects arriving on a stage as the story is told. */
export const Story: React.FC<SceneProps> = ({ p, f, at, T }) => {
  const n = p.items.length;
  const gap = W / n;
  const scale = n > 4 ? 1.25 : n > 3 ? 1.5 : 1.75;
  return (
    <g>
      <ellipse
        cx={W / 2}
        cy={430}
        rx={W / 2 - 40}
        ry={26}
        fill={T.ink}
        opacity={0.12}
      />
      {p.items.map((it: SceneProps["p"], i: number) => {
        const s = pop(f, at[i]);
        const x = gap * (i + 0.5);
        const newest = at.filter((a) => f >= a).length - 1 === i;
        return (
          <g key={i} opacity={Math.min(1, s * 1.5)}>
            {newest ? (
              <circle
                cx={x}
                cy={270}
                r={160}
                fill={T.accent}
                opacity={0.1 + 0.03 * Math.sin(f / 9)}
              />
            ) : null}
            {p.arrows && i > 0 ? (
              <path
                d={`M${x - gap / 2 - 30} 260 h60 l-18 -18 m18 18 l-18 18`}
                fill="none"
                stroke={T.muted}
                strokeWidth={9}
                strokeLinecap="round"
              />
            ) : null}
            <g
              transform={`translate(${x} ${270 + (1 - s) * 90}) scale(${scale * s})`}
            >
              <Art
                kind={it.art}
                theme={T}
                t={f + i * 17}
                mood={it.mood}
                color={
                  it.color === "alt"
                    ? T.accent2
                    : it.color === "bad"
                      ? T.bad
                      : undefined
                }
              />
            </g>
            <g transform={`translate(${x} 548)`}>
              <Card T={T} w={Math.min(gap - 30, 440)} h={184} />
              <Text
                x={0}
                y={0}
                size={31}
                color={T.ink}
                max={Math.floor((Math.min(gap - 30, 440) - 30) / 17.5)}
              >
                {it.label}
              </Text>
            </g>
          </g>
        );
      })}
    </g>
  );
};

export const List: React.FC<SceneProps> = ({ p, f, at, T }) => {
  const n = p.items.length;
  const cols = n > 3 ? 2 : 1;
  const rows = Math.ceil(n / cols);
  const cw = cols === 2 ? 810 : 1200;
  const ch = Math.min(200, (H - (rows - 1) * 22) / rows);
  const top = (H - rows * ch - (rows - 1) * 22) / 2;
  return (
    <g>
      {p.items.map((it: SceneProps["p"], i: number) => {
        const s = pop(f, at[i]);
        const col = Math.floor(i / rows);
        const x = cols === 2 ? 415 + col * 850 : W / 2;
        const y = top + (i % rows) * (ch + 22) + ch / 2;
        return (
          <g
            key={i}
            transform={`translate(${x + (1 - s) * (col ? 80 : -80)} ${y})`}
            opacity={Math.min(1, s)}
          >
            <Card T={T} w={cw} h={ch} />
            <g
              transform={`translate(${-cw / 2 + 95} 0) scale(${Math.min(0.7, ch / 230) * s})`}
            >
              <Art kind={it.art} theme={T} t={f + i * 11} />
            </g>
            <Text
              x={-cw / 2 + 190}
              y={it.detail ? -ch * 0.18 : 0}
              size={38}
              anchor="start"
              color={T.ink}
              max={cols === 2 ? 30 : 48}
            >
              {it.label}
            </Text>
            {it.detail ? (
              <Text
                x={-cw / 2 + 190}
                y={ch * 0.22}
                size={32}
                weight={500}
                anchor="start"
                color={T.muted}
                max={cols === 2 ? 36 : 60}
              >
                {it.detail}
              </Text>
            ) : null}
          </g>
        );
      })}
    </g>
  );
};

export const Bars: React.FC<SceneProps> = ({ p, f, at, T }) => {
  const max = Math.max(...p.items.map((i: SceneProps["p"]) => i.value));
  const n = p.items.length;
  const bw = Math.min(260, 1300 / n);
  const gap = W / n;
  return (
    <g>
      <line
        x1={20}
        x2={W - 20}
        y1={540}
        y2={540}
        stroke={T.muted}
        strokeWidth={4}
      />
      {p.items.map((it: SceneProps["p"], i: number) => {
        const g = ramp(f, at[i], 35);
        const h = 440 * (it.value / max) * (1 - (1 - g) ** 3);
        const x = gap * (i + 0.5);
        return (
          <g key={i} opacity={ramp(f, at[i], 6)}>
            <rect
              x={x - bw / 2}
              y={540 - h}
              width={bw}
              height={h}
              rx={Math.min(T.radius, 20)}
              fill={i % 2 ? T.accent2 : T.accent}
              stroke={T.ink}
              strokeWidth={T.name === "desert" || T.name === "ledger" ? 3 : 0}
            />
            <Text
              x={x}
              y={500 - h}
              size={52}
              color={T.ink}
              font={T.head}
              weight={900}
            >
              {`${p.prefix ?? ""}${fmt(it.value * g, p.decimals ?? 0)}${p.suffix ?? ""}`}
            </Text>
            <Text
              x={x}
              y={600}
              size={32}
              color={T.muted}
              max={Math.floor(gap / 19)}
            >
              {it.label}
            </Text>
          </g>
        );
      })}
    </g>
  );
};

/** Compound growth computed from the numbers in the book file. */
export const Growth: React.FC<SceneProps> = ({ p, f, at, T }) => {
  const value = (s: SceneProps["p"], y: number) => {
    const r = s.rate / 100;
    const a = (s.start ?? 0) * (1 + r) ** y;
    const monthly = s.monthly ?? 0;
    const m = r / 12;
    const late = Math.max(0, y - (s.delay ?? 0));
    return (
      a +
      (m ? monthly * (((1 + m) ** (late * 12) - 1) / m) : monthly * 12 * late)
    );
  };
  const max = Math.max(
    ...p.series.map((s: SceneProps["p"]) => value(s, p.years)),
  );
  const X = 40,
    Y = 560,
    width = 1220,
    height = 500;
  const colors = [T.accent, T.accent2, T.muted, T.bad];
  const ends = p.series.map(
    (s: SceneProps["p"]) => Y - height * (value(s, p.years) / max),
  );
  return (
    <g>
      {[0.25, 0.5, 0.75, 1].map((k) => (
        <line
          key={k}
          x1={X}
          x2={X + width}
          y1={Y - height * k}
          y2={Y - height * k}
          stroke={T.muted}
          opacity={0.22}
          strokeWidth={2}
        />
      ))}
      <path
        d={`M${X} 40 V${Y} H${X + width}`}
        fill="none"
        stroke={T.muted}
        strokeWidth={5}
      />
      <Text x={X} y={602} size={30} color={T.muted} anchor="start">
        Today
      </Text>
      <Text
        x={X + width}
        y={602}
        size={30}
        color={T.muted}
        anchor="end"
      >{`${p.years} years`}</Text>
      {p.series.map((s: SceneProps["p"], i: number) => {
        const g = ramp(f, at[i], 75);
        const pts = Array.from({ length: 81 }, (_, k) => {
          const y = (k / 80) * p.years * g;
          return [X + width * (y / p.years), Y - height * (value(s, y) / max)];
        });
        const [ex, ey] = pts[80];
        // keep end labels apart when curves finish close together
        const rank = ends.filter(
          (e: number, j: number) => e < ends[i] || (e === ends[i] && j < i),
        ).length;
        const labelY = Math.min(
          540 - (p.series.length - 1 - rank) * 130,
          Math.max(60 + rank * 130, ends[i]),
        );
        return (
          <g key={i} opacity={ramp(f, at[i], 4)}>
            <path
              d={pts.map(([x, y], k) => `${k ? "L" : "M"}${x} ${y}`).join(" ")}
              fill="none"
              stroke={colors[i]}
              strokeWidth={11}
              strokeLinecap="round"
            />
            <circle cx={ex} cy={ey} r={15} fill={colors[i]} />
            <g opacity={ramp(f, at[i] + 70, 12)}>
              <Text
                x={1300}
                y={labelY - 24}
                size={48}
                anchor="start"
                color={colors[i]}
                font={T.head}
                weight={900}
              >
                {`${p.unit ?? "$"}${fmt(value(s, p.years), 0)}`}
              </Text>
              <Text
                x={1300}
                y={labelY + 30}
                size={26}
                anchor="start"
                color={T.ink}
                max={28}
              >
                {s.label}
              </Text>
            </g>
          </g>
        );
      })}
      {p.note ? (
        <Text
          x={X + 30}
          y={30}
          size={28}
          anchor="start"
          color={T.muted}
          max={80}
        >
          {p.note}
        </Text>
      ) : null}
    </g>
  );
};

export const Donut: React.FC<SceneProps> = ({ p, f, at, T }) => {
  const total = p.items.reduce(
    (a: number, i: SceneProps["p"]) => a + i.value,
    0,
  );
  const colors = [T.accent, T.accent2, T.muted, T.bad, T.ink];
  const R = 230,
    C = 2 * Math.PI * R;
  let start = 0;
  return (
    <g>
      <circle
        cx={460}
        cy={H / 2}
        r={R}
        fill="none"
        stroke={T.surface}
        strokeWidth={120}
      />
      {p.items.map((it: SceneProps["p"], i: number) => {
        const from = start;
        start += it.value / total;
        return (
          <circle
            key={i}
            cx={460}
            cy={H / 2}
            r={R}
            fill="none"
            stroke={colors[i]}
            strokeWidth={120}
            strokeDasharray={`${C * (it.value / total) * ramp(f, at[i], 25)} ${C}`}
            transform={`rotate(${-90 + from * 360} 460 ${H / 2})`}
          />
        );
      })}
      <Text
        x={460}
        y={H / 2}
        size={50}
        color={T.ink}
        font={T.head}
        weight={900}
        max={11}
      >
        {p.center ?? ""}
      </Text>
      {p.items.map((it: SceneProps["p"], i: number) => (
        <g
          key={i}
          transform={`translate(1150 ${H / 2 + (i - (p.items.length - 1) / 2) * 125})`}
          opacity={ramp(f, at[i], 10)}
        >
          <Card T={T} w={720} h={105} />
          <rect
            x={-330}
            y={-27}
            width={54}
            height={54}
            rx={8}
            fill={colors[i]}
          />
          <Text x={-245} y={0} size={29} anchor="start" color={T.ink} max={28}>
            {it.label}
          </Text>
          <Text
            x={325}
            y={0}
            size={46}
            anchor="end"
            color={T.accent}
            font={T.head}
            weight={900}
          >{`${it.value}%`}</Text>
        </g>
      ))}
    </g>
  );
};

export const Compare: React.FC<SceneProps> = ({ p, f, at, T }) => {
  const side = (x: number, s: SceneProps["p"], color: string) => (
    <g transform={`translate(${x} 0)`} opacity={ramp(f, 0, 10)}>
      <g transform="translate(0 85) scale(0.82)">
        <Art kind={s.art} theme={T} t={f} mood={s.mood} color={color} />
      </g>
      <Text x={0} y={200} size={46} color={color} font={T.head} weight={900}>
        {s.name}
      </Text>
    </g>
  );
  const step = Math.min(120, 390 / p.rows.length);
  return (
    <g>
      {side(W / 4, p.left, T.accent)}
      {side((W * 3) / 4, p.right, T.accent2)}
      <line
        x1={W / 2}
        x2={W / 2}
        y1={20}
        y2={H - 10}
        stroke={T.muted}
        strokeWidth={4}
        strokeDasharray="4 18"
        strokeLinecap="round"
      />
      {p.rows.map((r: [string, string], i: number) => {
        const s = pop(f, at[i]);
        return (
          <g key={i} opacity={Math.min(1, s)}>
            {[0, 1].map((k) => (
              <g
                key={k}
                transform={`translate(${W / 4 + k * (W / 2)} ${285 + i * step + (1 - s) * 30})`}
              >
                <Card T={T} w={760} h={step - 16} />
                <Text x={0} y={0} size={32} color={T.ink} max={42}>
                  {r[k]}
                </Text>
              </g>
            ))}
          </g>
        );
      })}
    </g>
  );
};

export const Flow: React.FC<SceneProps> = ({ p, f, at, T }) => {
  const n = p.steps.length;
  const gap = W / n;
  return (
    <g>
      {p.steps.map((s: SceneProps["p"], i: number) => {
        const e = pop(f, at[i]);
        const x = gap * (i + 0.5);
        const y = 260 + (i % 2 ? 90 : -30);
        return (
          <g key={i}>
            {i > 0 ? (
              <path
                d={`M${x - gap} ${260 + ((i - 1) % 2 ? 90 : -30)} C ${x - gap / 2} ${y - 60} ${x - gap / 2} ${y + 60} ${x} ${y}`}
                fill="none"
                stroke={T.accent2}
                strokeWidth={8}
                strokeDasharray="6 20"
                strokeLinecap="round"
                strokeDashoffset={-f}
                opacity={ramp(f, at[i] - 8, 10)}
              />
            ) : null}
            <g transform={`translate(${x} ${y}) scale(${e})`}>
              <circle
                r={Math.min(120, gap / 2 - 30)}
                fill={T.surface}
                stroke={T.accent}
                strokeWidth={7}
              />
              <g transform={`scale(${Math.min(0.85, (gap - 60) / 240)})`}>
                <Art kind={s.art} theme={T} t={f + i * 9} />
              </g>
              <circle
                cx={0}
                cy={-Math.min(120, gap / 2 - 30)}
                r={30}
                fill={T.accent}
              />
              <Text
                x={0}
                y={-Math.min(120, gap / 2 - 30)}
                size={32}
                color={T.onAccent}
              >
                {i + 1}
              </Text>
            </g>
            <Text
              x={x}
              y={520}
              size={32}
              color={T.ink}
              max={Math.floor((gap - 20) / 18)}
              opacity={ramp(f, at[i] + 5, 10)}
            >
              {s.label}
            </Text>
          </g>
        );
      })}
    </g>
  );
};

export const Timeline: React.FC<SceneProps> = ({ p, f, at, T }) => {
  const n = p.events.length;
  const gap = W / n;
  const reached = Math.max(0, at.filter((a) => f >= a).length - 1);
  return (
    <g>
      <line
        x1={20}
        x2={W - 20}
        y1={330}
        y2={330}
        stroke={T.muted}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <line
        x1={20}
        x2={20 + (gap * (reached + 0.5) - 20) * ramp(f, 0, 20)}
        y1={330}
        y2={330}
        stroke={T.accent}
        strokeWidth={10}
        strokeLinecap="round"
      />
      {p.events.map((e: SceneProps["p"], i: number) => {
        const s = pop(f, at[i]);
        const x = gap * (i + 0.5);
        return (
          <g key={i} opacity={Math.min(1, s)}>
            <circle
              cx={x}
              cy={330}
              r={24 * s}
              fill={T.accent}
              stroke={T.bg}
              strokeWidth={6}
            />
            <g transform={`translate(${x} 160) scale(${s * 0.95})`}>
              <Art kind={e.art} theme={T} t={f + i * 13} />
            </g>
            <Text
              x={x}
              y={405}
              size={52}
              color={T.accent}
              font={T.head}
              weight={900}
            >
              {e.label}
            </Text>
            <Text
              x={x}
              y={520}
              size={31}
              color={T.ink}
              max={Math.floor((gap - 30) / 17)}
            >
              {e.detail}
            </Text>
          </g>
        );
      })}
    </g>
  );
};

/** One big idea, with an illustration. */
export const Quote: React.FC<SceneProps> = ({ p, f, T }) => {
  const s = pop(f, 0, 13);
  const lines = wrap(p.text, T.name === "desert" ? 24 : 30); // Cinzel is wide
  return (
    <g>
      <g
        transform={`translate(${W / 2} ${H / 2 - 10}) scale(${0.96 + 0.04 * s})`}
        opacity={s}
      >
        <Card T={T} w={1560} h={520} />
        <rect x={-780} y={-260} width={22} height={520} fill={T.accent} />
        <g transform="translate(-520 0) scale(1.45)">
          <Art kind={p.art} theme={T} t={f} />
        </g>
        {lines.map((l, i) => (
          <text
            key={i}
            x={-260}
            y={(i - (lines.length - 1) / 2) * 84}
            fontSize={62}
            fontFamily={T.head}
            fontWeight={900}
            fill={T.ink}
            dominantBaseline="central"
            opacity={ramp(f, 8 + i * 12, 14)}
          >
            {l}
          </text>
        ))}
      </g>
    </g>
  );
};

export const Stat: React.FC<SceneProps> = ({ p, f, T }) => {
  const g = 1 - (1 - ramp(f, 4, 45)) ** 3;
  return (
    <g>
      <g transform="translate(330 300) scale(2.2)">
        <Art kind={p.art} theme={T} t={f} mood={p.mood} />
      </g>
      <Text
        x={1090}
        y={240}
        size={190}
        color={T.accent}
        font={T.head}
        weight={900}
      >
        {`${p.prefix ?? ""}${p.plain ? p.value : fmt(p.value * g, p.decimals ?? 0)}${p.suffix ?? ""}`}
      </Text>
      <Text
        x={1090}
        y={460}
        size={48}
        color={T.ink}
        max={36}
        opacity={ramp(f, 20, 15)}
      >
        {p.label}
      </Text>
    </g>
  );
};

/** A crowd of squares with a few lit: "17 out of 355". */
export const Grid: React.FC<SceneProps> = ({ p, f, T }) => {
  const cols = Math.ceil(Math.sqrt(p.total * 2.1));
  const rows = Math.ceil(p.total / cols);
  const cell = Math.min(1100 / cols, 620 / rows);
  return (
    <g>
      {Array.from({ length: p.total }, (_, i) => {
        const lit = (i * 37) % p.total < p.hit;
        const changed = ramp(f, 50 + ((i * 13) % 40), 10);
        return (
          <rect
            key={i}
            x={(i % cols) * cell}
            y={20 + Math.floor(i / cols) * cell}
            width={cell * 0.74}
            height={cell * 0.74}
            rx={cell * 0.14}
            fill={lit && changed > 0.5 ? T.accent : T.muted}
            opacity={
              ramp(f, (i % cols) * 0.8, 8) * (lit ? 1 : 1 - 0.65 * changed)
            }
          />
        );
      })}
      <Text
        x={1420}
        y={230}
        size={130}
        color={T.accent}
        font={T.head}
        weight={900}
      >
        {fmt(p.hit)}
      </Text>
      <Text
        x={1420}
        y={340}
        size={40}
        color={T.muted}
      >{`out of ${fmt(p.total)}`}</Text>
      <Text x={1420} y={470} size={40} color={T.ink} max={22}>
        {p.label}
      </Text>
    </g>
  );
};

/** The closing "what to do" checklist. */
export const Action: React.FC<SceneProps> = ({ p, f, at, T }) => {
  const n = p.items.length;
  const step = Math.min(118, H / n);
  const top = (H - n * step) / 2;
  return (
    <g>
      {p.items.map((it: string | { label: string }, i: number) => {
        const s = pop(f, at[i]);
        const tick = ramp(f, at[i] + 25, 12);
        return (
          <g
            key={i}
            transform={`translate(${W / 2 + (1 - s) * 100} ${top + i * step + step / 2})`}
            opacity={Math.min(1, s)}
          >
            <Card T={T} w={1500} h={step - 16} />
            <rect
              x={-715}
              y={-28}
              width={56}
              height={56}
              rx={10}
              fill="none"
              stroke={T.accent}
              strokeWidth={6}
            />
            <path
              d="M-703 2 l14 16 l30 -38"
              fill="none"
              stroke={T.accent2}
              strokeWidth={10}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={`${tick} 1`}
              opacity={tick > 0 ? 1 : 0}
            />
            <Text
              x={-620}
              y={0}
              size={36}
              anchor="start"
              color={T.ink}
              max={70}
            >
              {typeof it === "string" ? it : it.label}
            </Text>
          </g>
        );
      })}
    </g>
  );
};

const SHELF = [
  "Psychology of Money",
  "Intelligent Investor",
  "Common Sense Investing",
  "Simple Path to Wealth",
  "Random Walk",
  "Richest Man in Babylon",
];

/** Series card: a shelf of six spines with this video's book pulled forward. */
export const Series: React.FC<SceneProps> = ({ p, f, T }) => (
  <g>
    {SHELF.map((name, i) => {
      const mine = i === p.shelf - 1;
      const e = pop(f, 4 + i * 3);
      const lift = mine ? 46 * pop(f, 30) : 0;
      return (
        <g
          key={name}
          opacity={e}
          transform={`translate(${390 + i * 154} ${70 + (1 - e) * 60 - lift})`}
        >
          <rect
            width={130}
            height={470}
            rx={10}
            fill={mine ? T.accent : T.surface}
            stroke={T.accent}
            strokeWidth={4}
          />
          <g transform="translate(65 235) rotate(-90)">
            <Text x={0} y={0} size={32} color={mine ? T.onAccent : T.ink}>
              {name}
            </Text>
          </g>
        </g>
      );
    })}
    <rect x={340} y={542} width={1000} height={16} rx={8} fill={T.ink} />
    <Text x={840} y={615} size={38} color={T.muted}>
      {`Book ${p.shelf} of ${SHELF.length}`}
    </Text>
  </g>
);
