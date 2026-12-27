/** One-of-a-kind illustrations: each book gets its own. */
import { random } from "remotion";
import { Art } from "../art";
import { Card, H, SceneProps, Text, W, pop, ramp } from "../kit";

const curve = (pts: number[][]) =>
  pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");

export const Iceberg: React.FC<SceneProps> = ({ p, f, at, T }) => {
  const water = 230;
  const bob = Math.sin(f / 16) * 6;
  return (
    <g>
      <rect
        y={water}
        width={W}
        height={H - water}
        rx={30}
        fill={T.accent2}
        opacity={0.16}
      />
      <g transform={`translate(0 ${bob})`}>
        <path
          d="M840 20 L950 150 L1000 135 L1070 230 L610 230 L690 140 L740 160 Z"
          fill="#F4FAFF"
        />
        <path
          d="M610 230 H1070 L1300 390 L1200 560 L990 645 L660 625 L420 500 L370 360 Z"
          fill={T.accent}
          opacity={0.92}
        />
      </g>
      <path
        d={`M0 ${water} q 70 -18 140 0 t 140 0 t 140 0 t 140 0 t 140 0 t 140 0 t 140 0 t 140 0 t 140 0 t 140 0 t 140 0 t 140 0`}
        fill="none"
        stroke={T.accent2}
        strokeWidth={7}
      />
      {p.items.map((it: SceneProps["p"], i: number) => {
        const s = pop(f, at[i]);
        const above = i === 0;
        const x = above ? 1330 : 840;
        const y = above ? 100 : 310 + (i - 1) * 100 + bob;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <Card T={T} w={520} h={80} />
            <Text x={0} y={0} size={34} color={T.ink}>
              {it.label}
            </Text>
          </g>
        );
      })}
    </g>
  );
};

/** Mr. Market: his mood swings and so does the price, while value stays calm. */
export const MrMarket: React.FC<SceneProps> = ({ p, f, at, T }) => {
  const price = (x: number) =>
    320 - 170 * Math.sin(x / 115) - 55 * Math.sin(x / 41);
  const t = 120 + f * 2.2;
  const now = price(t);
  const mood = now < 220 ? "happy" : now > 420 ? "sad" : "calm";
  const pts = Array.from({ length: 120 }, (_, i) => [
    40 + i * 8,
    price(t - (119 - i) * 6),
  ]);
  return (
    <g>
      <line
        x1={40}
        x2={992}
        y1={320}
        y2={320}
        stroke={T.accent2}
        strokeWidth={7}
        strokeDasharray="20 14"
      />
      <Text x={60} y={360} size={30} color={T.accent2} anchor="start">
        What the business is worth
      </Text>
      <path d={curve(pts)} fill="none" stroke={T.ink} strokeWidth={6} />
      <circle cx={992} cy={now} r={16} fill={T.accent} />
      <g transform="translate(1180 300) scale(1.9)">
        <Art kind="person" theme={T} t={f} mood={mood} color={T.accent} />
        <path
          d="M-40 -88 H40 M-26 -88 V-122 H26 V-88"
          stroke={T.ink}
          strokeWidth={10}
          fill={T.ink}
        />
      </g>
      <g transform="translate(1500 190)">
        <Card T={T} w={320} h={150} />
        <Text
          x={0}
          y={0}
          size={34}
          color={mood === "happy" ? T.accent2 : mood === "sad" ? T.bad : T.ink}
          max={16}
        >
          {mood === "happy"
            ? "I'll pay a fortune!"
            : mood === "sad"
              ? "Take it, please!"
              : "Same as usual."}
        </Text>
      </g>
      {p.items.map((it: SceneProps["p"], i: number) => (
        <g
          key={i}
          transform={`translate(${200 + i * 420} 580) scale(${pop(f, at[i])})`}
        >
          <Card T={T} w={390} h={100} />
          <Text x={0} y={0} size={30} color={T.ink} max={22}>
            {it.label}
          </Text>
        </g>
      ))}
    </g>
  );
};

/** Margin of safety: a bridge rated far above the load that crosses it. */
export const Bridge: React.FC<SceneProps> = ({ p, f, at, T, dur }) => {
  const truck = -200 + (W + 400) * ramp(f, 30, dur - 45);
  return (
    <g>
      <rect y={520} width={W} height={130} fill={T.accent2} opacity={0.22} />
      <rect x={0} y={340} width={220} height={310} fill={T.muted} />
      <rect x={1460} y={340} width={220} height={310} fill={T.muted} />
      <path
        d="M220 340 Q840 640 1460 340"
        fill="none"
        stroke={T.ink}
        strokeWidth={14}
      />
      {Array.from({ length: 11 }, (_, i) => {
        const x = 220 + ((i + 1) * 1240) / 12;
        const k = (i + 1) / 12;
        return (
          <line
            key={i}
            x1={x}
            x2={x}
            y1={340}
            y2={340 + 600 * k * (1 - k)}
            stroke={T.ink}
            strokeWidth={8}
          />
        );
      })}
      <rect x={0} y={318} width={W} height={30} fill={T.ink} />
      <g transform={`translate(${truck} 270) scale(0.95)`}>
        <Art kind="car" theme={T} t={f} />
      </g>
      {p.items.map((it: SceneProps["p"], i: number) => (
        <g
          key={i}
          transform={`translate(${W / 2 + (i - (p.items.length - 1) / 2) * 540} 90) scale(${pop(f, at[i])})`}
        >
          <Card T={T} w={500} h={150} />
          <Text
            x={0}
            y={-28}
            size={60}
            color={T.accent}
            font={T.head}
            weight={900}
          >
            {it.big}
          </Text>
          <Text x={0} y={38} size={30} color={T.ink} max={30}>
            {it.label}
          </Text>
        </g>
      ))}
    </g>
  );
};

/** Fees as holes in a bucket. */
export const Leak: React.FC<SceneProps> = ({ p, f, at, T }) => {
  const holes = at.filter((a) => f >= a).length;
  const level = 300 + holes * 55 * ramp(f, at[0], 60);
  return (
    <g>
      <path d="M300 130 L380 620 H800 L880 130" fill={T.surface} />
      <path
        d={`M${300 + (level - 130) * 0.163} ${level} L380 620 H800 L${880 - (level - 130) * 0.163} ${level} Z`}
        fill={T.accent2}
      />
      <path
        d="M300 130 L380 620 H800 L880 130"
        fill="none"
        stroke={T.ink}
        strokeWidth={14}
        strokeLinejoin="round"
      />
      {Array.from({ length: 6 }, (_, i) => (
        <circle
          key={i}
          cx={590}
          cy={((f * 7 + i * 30) % 150) - 30}
          r={16}
          fill={T.accent}
        />
      ))}
      {p.items.map((it: SceneProps["p"], i: number) => {
        const s = pop(f, at[i]);
        const y = 330 + i * 90;
        const x = 880 - (y - 130) * 0.163;
        return (
          <g key={i} opacity={Math.min(1, s)}>
            <circle
              cx={x}
              cy={y}
              r={20 * s}
              fill={T.bg}
              stroke={T.bad}
              strokeWidth={8}
            />
            {Array.from({ length: 5 }, (_, k) => {
              const u = ((f + k * 9) % 45) / 45;
              return (
                <circle
                  key={k}
                  cx={x + 20 + u * 120}
                  cy={y + u * u * 190}
                  r={11 * (1 - u / 2)}
                  fill={T.accent2}
                />
              );
            })}
            <g transform={`translate(1350 ${y - 20})`}>
              <Card T={T} w={560} h={76} />
              <Text x={0} y={0} size={32} color={T.ink}>
                {it.label}
              </Text>
            </g>
          </g>
        );
      })}
    </g>
  );
};

/** Do not hunt the needle: buy the haystack. */
export const Haystack: React.FC<SceneProps> = ({ p, f, at, T }) => {
  const grab = ramp(f, at[1] ?? 60, 30);
  return (
    <g>
      {Array.from({ length: 420 }, (_, i) => {
        const x = 130 + random(`hx${i}`) * 700;
        const top = 560 - 440 * Math.sin((Math.PI * (x - 130)) / 700);
        const y = top + random(`hy${i}`) * (600 - top);
        const a = random(`ha${i}`) * Math.PI;
        return (
          <line
            key={i}
            x1={x - 46 * Math.cos(a)}
            y1={y - 22 * Math.sin(a)}
            x2={x + 46 * Math.cos(a)}
            y2={y + 22 * Math.sin(a)}
            stroke={i % 3 ? "#D9A62E" : "#F0C659"}
            strokeWidth={6}
            strokeLinecap="round"
          />
        );
      })}
      <line
        x1={455}
        y1={330}
        x2={505}
        y2={300}
        stroke={T.ink}
        strokeWidth={5}
        opacity={1 - grab}
      />
      <rect
        x={90}
        y={90}
        width={780}
        height={540}
        rx={40}
        fill="none"
        stroke={T.accent}
        strokeWidth={12}
        strokeDasharray="30 20"
        strokeDashoffset={-f}
        opacity={grab}
      />
      {p.items.map((it: SceneProps["p"], i: number) => (
        <g
          key={i}
          transform={`translate(1280 ${200 + i * 180}) scale(${pop(f, at[i])})`}
        >
          <Card T={T} w={640} h={140} />
          <Text x={0} y={0} size={36} color={T.ink} max={30}>
            {it.label}
          </Text>
        </g>
      ))}
    </g>
  );
};

/** A switchback path up a mountain with a hiker; items are camps on the way. */
export const Trek: React.FC<SceneProps> = ({ p, f, at, T }) => {
  const n = p.items.length;
  const stops = Array.from({ length: n }, (_, i) => [
    220 + (i * 1240) / Math.max(1, n - 1),
    500 - (i * 340) / Math.max(1, n - 1),
  ]);
  const reached = at.filter((a) => f >= a).length - 1;
  const i = Math.max(0, reached);
  const u = ramp(f, at[i] ?? 0, 40);
  const from = stops[Math.max(0, i - 1)];
  const hx = from[0] + (stops[i][0] - from[0]) * u;
  const hy =
    from[1] +
    (stops[i][1] - from[1]) * u -
    Math.abs(Math.sin(f / 5)) * 10 * (u < 1 ? 1 : 0);
  return (
    <g>
      <path
        d={`M0 650 L520 360 L760 450 L1450 40 L1680 250 V650 Z`}
        fill={T.surface}
      />
      <path
        d="M1450 40 L1370 90 L1420 92 L1455 125 L1495 96 L1540 122 Z"
        fill="#fff"
      />
      <path
        d={curve([[40, 560], ...stops])}
        fill="none"
        stroke={T.ink}
        strokeWidth={9}
        strokeDasharray="6 22"
        strokeLinecap="round"
      />
      {stops.map(([x, y], k) => (
        <g key={k} opacity={Math.min(1, pop(f, at[k]))}>
          <circle cx={x} cy={y} r={20} fill={T.accent} />
          <g transform={`translate(${x} ${y + 100}) scale(${pop(f, at[k])})`}>
            <Card T={T} w={Math.min(380, 1500 / n)} h={112} fill={T.bg} />
            <Text
              x={0}
              y={0}
              size={29}
              color={T.ink}
              max={Math.floor(Math.min(380, 1500 / n) / 17)}
            >
              {p.items[k].label}
            </Text>
          </g>
        </g>
      ))}
      <g transform={`translate(${hx} ${hy - 74}) scale(0.7)`}>
        <Art kind="person" theme={T} t={f} color={T.accent2} />
      </g>
    </g>
  );
};

/** Coin flips drawing a "stock chart". */
export const Walk: React.FC<SceneProps> = ({ p, f, at, T, dur }) => {
  const steps = 90;
  const lines = p.lines ?? 1;
  const colors = [T.accent, T.accent2, T.ink, T.muted];
  const g = ramp(f, 10, Math.min(dur - 40, 420));
  const shown = Math.max(1, Math.floor(steps * g));
  const last = random(`${p.seed}0-${shown}`) > 0.5;
  return (
    <g>
      <line
        x1={340}
        x2={1660}
        y1={300}
        y2={300}
        stroke={T.muted}
        strokeWidth={3}
        strokeDasharray="10 12"
      />
      {Array.from({ length: lines }, (_, l) => {
        let y = 300;
        const pts = [[340, y]];
        for (let i = 1; i <= shown; i++) {
          y += random(`${p.seed}${l}-${i}`) > 0.5 ? -22 : 22;
          y = Math.max(20, Math.min(560, y));
          pts.push([340 + (i * 1320) / steps, y]);
        }
        return (
          <path
            key={l}
            d={curve(pts)}
            fill="none"
            stroke={colors[l]}
            strokeWidth={6}
            strokeLinejoin="round"
          />
        );
      })}
      <g
        transform={`translate(150 220) scale(${Math.abs(Math.cos(f / 4)) * 0.8 + 0.2} 1)`}
      >
        <circle r={110} fill={T.accent} />
        <Text x={0} y={0} size={120} color={T.onAccent} font={T.head}>
          {last ? "H" : "T"}
        </Text>
      </g>
      <Text x={150} y={390} size={30} color={T.muted} max={16}>
        Heads up, tails down
      </Text>
      {(p.items ?? []).map((it: SceneProps["p"], i: number) => (
        <g
          key={i}
          transform={`translate(${560 + i * 440} 595) scale(${pop(f, at[i])})`}
        >
          <Card T={T} w={420} h={92} />
          <Text x={0} y={0} size={28} color={T.ink} max={26}>
            {it.label}
          </Text>
        </g>
      ))}
    </g>
  );
};

/** A mania inflating and bursting. */
export const Bubble: React.FC<SceneProps> = ({ p, f, at, T, dur }) => {
  const g = ramp(f, 8, dur * 0.7);
  const burst = g > 0.78;
  const price = (u: number) =>
    u < 0.78
      ? 540 - 470 * (u / 0.78) ** 3
      : 70 + 520 * Math.min(1, ((u - 0.78) / 0.14) ** 0.6);
  const pts = Array.from({ length: 100 }, (_, i) => [
    40 + (i / 99) * g * 900,
    price((i / 99) * g),
  ]);
  const r = 30 + 170 * Math.min(g, 0.78);
  return (
    <g>
      <path d="M40 30 V600 H960" fill="none" stroke={T.muted} strokeWidth={5} />
      <path
        d={curve(pts)}
        fill="none"
        stroke={burst ? T.bad : T.accent}
        strokeWidth={11}
        strokeLinejoin="round"
      />
      <g transform="translate(1150 270)">
        {burst ? (
          Array.from({ length: 16 }, (_, i) => {
            const d = 130 + 60 * ramp(f, 8 + dur * 0.7 * 0.78, 25);
            const a = (i / 16) * Math.PI * 2;
            return (
              <line
                key={i}
                x1={Math.cos(a) * d * 0.6}
                y1={Math.sin(a) * d * 0.6}
                x2={Math.cos(a) * d}
                y2={Math.sin(a) * d}
                stroke={T.bad}
                strokeWidth={12}
                strokeLinecap="round"
              />
            );
          })
        ) : (
          <circle
            r={r}
            fill={T.accent2}
            opacity={0.3}
            stroke={T.accent2}
            strokeWidth={8}
          />
        )}
        <g transform={`scale(${burst ? 0.8 : 0.4 + g * 0.8})`}>
          <Art kind={p.art} theme={T} t={f} />
        </g>
      </g>
      {p.items.map((it: SceneProps["p"], i: number) => (
        <g
          key={i}
          transform={`translate(${1520} ${120 + i * 150}) scale(${pop(f, at[i])})`}
        >
          <Card T={T} w={310} h={125} />
          <Text x={0} y={0} size={28} color={T.ink} max={18}>
            {it.label}
          </Text>
        </g>
      ))}
    </g>
  );
};

/** Babylon: rules carved one by one into a clay tablet. */
export const Tablet: React.FC<SceneProps> = ({ p, f, at, T }) => {
  const step = Math.min(105, 540 / p.items.length);
  return (
    <g>
      <path
        d={`M330 ${H} V90 Q330 0 ${W / 2} 0 Q1350 0 1350 90 V${H} Z`}
        fill="#C98F5E"
        stroke="#7A4A28"
        strokeWidth={10}
      />
      {p.items.map((it: SceneProps["p"], i: number) => {
        const s = ramp(f, at[i], 18);
        const y =
          90 + i * step + (540 - step * p.items.length) / 2 + step / 2 - 20;
        return (
          <g key={i} opacity={s}>
            <circle cx={420} cy={y} r={34} fill="#7A4A28" />
            <Text x={420} y={y} size={32} color="#F8E6C2" font={T.head}>
              {i + 1}
            </Text>
            <Text
              x={490}
              y={y}
              size={36}
              anchor="start"
              color="#3B2314"
              max={44}
            >
              {it.label}
            </Text>
          </g>
        );
      })}
      <g transform="translate(160 430) scale(1.5)">
        <Art kind="person" theme={T} t={f} mood="calm" color={T.accent2} />
      </g>
      <g transform="translate(1520 470) scale(1.3)">
        <Art kind="coins" theme={T} t={f} color="#D9A62E" />
      </g>
    </g>
  );
};
