/** A quick like, share, subscribe, comment reminder, staged in each book's world. */
import { Art } from "../art";
import { SceneProps, Text, W, pop, ramp } from "../kit";
import { Theme } from "../themes";

type Action = "like" | "share" | "comment" | "subscribe";

const NAMES: Record<Action, string> = {
  like: "Like",
  share: "Share",
  subscribe: "Subscribe",
  comment: "Comment",
};

/** Drawn in a 160x160 box centred on (0,0). */
const Icon: React.FC<{ kind: Action; color: string; on: string }> = ({
  kind,
  color,
  on,
}) => {
  switch (kind) {
    case "like":
      return (
        <g fill={color}>
          <rect x={-70} y={-12} width={32} height={78} rx={8} />
          <path d="M-28 -10 L4 -72 Q28 -74 26 -46 L20 -18 H56 Q76 -16 72 6 L60 52 Q56 66 40 66 H-28 Z" />
        </g>
      );
    case "share":
      return (
        <path
          d="M8 -62 L76 -6 L8 50 V20 Q-44 18 -72 60 Q-66 -22 8 -30 Z"
          fill={color}
        />
      );
    case "comment":
      return (
        <g>
          <path
            d="M-54 -62 H54 Q74 -62 74 -42 V18 Q74 38 54 38 H-8 L-42 70 V38 H-54 Q-74 38 -74 18 V-42 Q-74 -62 -54 -62 Z"
            fill={color}
          />
          {[-34, 0, 34].map((x) => (
            <circle key={x} cx={x} cy={-12} r={9} fill={on} />
          ))}
        </g>
      );
    case "subscribe":
      return (
        <g>
          <rect x={-78} y={-56} width={156} height={112} rx={28} fill={color} />
          <path d="M-20 -30 L34 0 L-20 30 Z" fill={on} />
        </g>
      );
  }
};

const Burst: React.FC<{ f: number; from: number; r: number; T: Theme }> = ({
  f,
  from,
  r,
  T,
}) => {
  const g = ramp(f, from, 22);
  if (g <= 0 || g >= 1) return null;
  const out = 1 - (1 - g) ** 2;
  return (
    <g opacity={1 - g}>
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        const d = r + out * (i % 2 ? 70 : 110);
        return (
          <circle
            key={i}
            cx={Math.cos(a) * d}
            cy={Math.sin(a) * d}
            r={i % 2 ? 9 : 13}
            fill={i % 2 ? T.accent2 : T.accent}
          />
        );
      })}
    </g>
  );
};

type StageProps = {
  T: Theme;
  f: number;
  at: number[];
  kinds: Action[];
  /** a little jump all four make together once the last one is in */
  wave: (i: number) => number;
};

const X = (i: number) => 210 + i * 420;

/** Ledger: wax seals slammed onto a contract. */
const Seals: React.FC<StageProps> = ({ T, f, at, kinds, wave }) => {
  const shake = at.reduce(
    (sum, a) => sum + (f >= a + 5 ? Math.exp(-(f - a - 5) / 4) : 0),
    0,
  );
  return (
    <g
      transform={`translate(${Math.sin(f * 2.4) * 9 * shake} ${Math.cos(f * 2) * 6 * shake})`}
    >
      <rect
        x={10}
        y={34}
        width={W - 20}
        height={590}
        fill={T.surface}
        stroke={T.ink}
        strokeWidth={4}
      />
      <rect
        x={32}
        y={56}
        width={W - 64}
        height={546}
        fill="none"
        stroke={T.accent}
        strokeWidth={3}
      />
      {kinds.map((k, i) => {
        const land = ramp(f, at[i], 6);
        const petals = Array.from({ length: 40 }, (_, n) => {
          const a = (n / 40) * Math.PI * 2;
          const r = 148 + 9 * Math.sin(n * 2.1 + i) + (n % 2 ? 6 : 0);
          return `${Math.cos(a) * r},${Math.sin(a) * r}`;
        }).join(" ");
        return (
          <g key={k} transform={`translate(${X(i)} ${262 - wave(i) * 24})`}>
            <circle
              r={140}
              fill="none"
              stroke={T.muted}
              strokeWidth={4}
              strokeDasharray="10 14"
              opacity={0.5}
            />
            <g
              opacity={land}
              transform={`rotate(${(i % 2 ? 1 : -1) * 7}) scale(${2.6 - 1.6 * land ** 2})`}
            >
              <polygon
                points={petals}
                fill={T.accent}
                strokeLinejoin="round"
                stroke={T.accent}
                strokeWidth={14}
              />
              <circle
                r={118}
                fill="none"
                stroke={T.onAccent}
                strokeWidth={5}
                opacity={0.45}
              />
              <g transform="scale(1.12)">
                <Icon kind={k} color={T.onAccent} on={T.accent} />
              </g>
            </g>
            <Burst f={f} from={at[i] + 5} r={150} T={T} />
            <Text
              x={0}
              y={250}
              size={64}
              color={T.ink}
              font={T.head}
              weight={900}
              opacity={ramp(f, at[i] + 3, 6)}
            >
              {NAMES[k]}
            </Text>
          </g>
        );
      })}
    </g>
  );
};

/** Grid: a bar chart that only goes up, each bar tossing a coin. */
const Bars: React.FC<StageProps> = ({ T, f, at, kinds, wave }) => (
  <g>
    <rect x={20} y={636} width={W - 40} height={8} rx={4} fill={T.ink} />
    {kinds.map((k, i) => {
      const g = pop(f, at[i], 11);
      const h = (170 + i * 75) * g;
      const toss = Math.sin(ramp(f, at[i] + 3, 22) * Math.PI) * 90;
      const spin = Math.cos(ramp(f, at[i] + 3, 22) * Math.PI * 2);
      const fill = i % 2 ? T.accent2 : T.accent;
      return (
        <g key={k} transform={`translate(${X(i)} 636)`}>
          <rect x={-165} y={-h} width={330} height={h} rx={18} fill={fill} />
          <g opacity={ramp(f, at[i] + 4, 6)}>
            <Text x={0} y={-h + 82} size={50} color="#FFFFFF" weight={900}>
              {NAMES[k]}
            </Text>
          </g>
          <g
            opacity={ramp(f, at[i], 4)}
            transform={`translate(0 ${-h - 112 - toss - wave(i) * 34}) scale(${spin} 1)`}
          >
            <circle r={100} fill={T.surface} stroke={fill} strokeWidth={14} />
            <g transform="scale(0.82)">
              <Icon kind={k} color={fill} on={T.surface} />
            </g>
          </g>
          <g transform={`translate(0 ${-h - 112})`}>
            <Burst f={f} from={at[i] + 4} r={110} T={T} />
          </g>
        </g>
      );
    })}
  </g>
);

/** Trail: a hiker plants a flag at every camp up the ridge. */
const Flags: React.FC<StageProps> = ({ T, f, at, kinds, wave }) => {
  const y = (i: number) => 575 - i * 75;
  const reached = Math.max(0, at.filter((a) => f >= a - 8).length - 1);
  const u = reached ? ramp(f, at[reached] - 8, 10) : 1;
  const from = Math.max(0, reached - 1);
  const hx = X(from) + (X(reached) - X(from)) * u - 95;
  const hy = y(from) + (y(reached) - y(from)) * u;
  return (
    <g>
      <path
        d={`M-120 690 L-120 ${y(0) + 40} ${kinds.map((_, i) => `L${X(i) - 150} ${y(i)} L${X(i) + 170} ${y(i)}`).join(" ")} L1800 ${y(3) + 60} V690 Z`}
        fill={T.surface}
        stroke={T.accent2}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {kinds.map((k, i) => {
        const up = pop(f, at[i], 10);
        const open = ramp(f, at[i] + 3, 9);
        const flap = Math.sin(f / 5 + i) * 9;
        return (
          <g key={k} transform={`translate(${X(i) - 30} ${y(i)})`}>
            <g transform={`scale(1 ${up})`}>
              <rect
                x={-6}
                y={-330}
                width={12}
                height={330}
                rx={6}
                fill={T.ink}
              />
            </g>
            <g
              transform={`translate(6 ${-326 - wave(i) * 24}) scale(${open} 1)`}
            >
              <path
                d={`M0 0 Q70 ${flap} 130 0 T260 0 L228 92 L260 184 Q190 ${184 - flap} 130 184 T0 184 Z`}
                fill={T.accent}
              />
              <g transform="translate(112 94) scale(0.86)">
                <Icon kind={k} color={T.onAccent} on={T.accent} />
              </g>
            </g>
            <g transform="translate(120 -235)">
              <Burst f={f} from={at[i] + 6} r={130} T={T} />
            </g>
            <Text
              x={30}
              y={48}
              size={54}
              color={T.ink}
              weight={900}
              opacity={ramp(f, at[i] + 3, 6)}
            >
              {NAMES[k]}
            </Text>
          </g>
        );
      })}
      <g
        transform={`translate(${hx} ${hy - 78 - Math.sin(u * Math.PI) * 50}) scale(0.8)`}
      >
        <Art kind="person" theme={T} t={f} color={T.accent2} />
      </g>
    </g>
  );
};

/** Blueprint: the monkey hits four dartboards in a row. */
const Darts: React.FC<StageProps> = ({ T, f, at, kinds, wave }) => (
  <g>
    {kinds.map((k, i) => {
      const hit = f >= at[i];
      const jolt = hit ? Math.exp(-(f - at[i]) / 6) * Math.sin(f * 1.6) : 0;
      return (
        <g
          key={k}
          transform={`translate(${X(i)} ${185 - wave(i) * 26}) rotate(${jolt * 9}) scale(${pop(f, i * 3)})`}
        >
          <circle r={178} fill={T.surface} stroke={T.accent} strokeWidth={5} />
          <circle r={148} fill={hit ? T.accent2 : T.bg} />
          <circle
            r={116}
            fill={hit ? T.accent : T.surface}
            stroke={T.bg}
            strokeWidth={6}
          />
          <g transform="scale(0.98)" opacity={hit ? 1 : 0.4}>
            <Icon
              kind={k}
              color={hit ? T.onAccent : T.muted}
              on={hit ? T.accent : T.surface}
            />
          </g>
          <Burst f={f} from={at[i]} r={180} T={T} />
          <Text
            x={0}
            y={240}
            size={60}
            color={hit ? T.ink : T.muted}
            font={T.head}
          >
            {NAMES[k]}
          </Text>
        </g>
      );
    })}
    <g transform="translate(840 556) scale(0.95)">
      <Art kind="monkey" theme={T} t={f} />
    </g>
    {kinds.map((k, i) => {
      const u = ramp(f, at[i] - 9, 9);
      if (u <= 0) return null;
      const tx = X(i) + 104;
      const ty = 185 + 92 - (u >= 1 ? wave(i) * 26 : 0);
      const x = 930 + (tx - 930) * u;
      const y = 520 + (ty - 520) * u - Math.sin(u * Math.PI) * 60;
      return (
        <g key={k} transform={`translate(${x} ${y})`} strokeLinecap="round">
          <path d="M0 0 L52 52" stroke={T.ink} strokeWidth={10} />
          <path
            d="M46 46 L84 52 M46 46 L52 84"
            stroke={T.bad}
            strokeWidth={17}
          />
        </g>
      );
    })}
  </g>
);

/** Desert: clay tablets rise from the sand and are carved word by word. */
const Tablets: React.FC<StageProps> = ({ T, f, at, kinds, wave }) => (
  <g>
    {kinds.map((k, i) => {
      const rise = pop(f, 2 + i * 4, 15);
      const cut = ramp(f, at[i], 9);
      return (
        <g
          key={k}
          transform={`translate(${X(i)} ${320 + (1 - rise) * 560 - wave(i) * 30}) rotate(${(i % 2 ? 1 : -1) * 1.8})`}
        >
          <path
            d="M-188 300 L-194 -232 L-168 -262 L-60 -254 L20 -266 L172 -256 L192 -222 L186 -60 L194 40 L188 300 Z"
            strokeLinejoin="round"
            fill="#C98F5E"
            stroke="#7A4A28"
            strokeWidth={10}
          />
          <path
            d="M-158 280 V-226 H158 V280"
            fill="none"
            stroke="#E5B78A"
            strokeWidth={5}
          />
          <clipPath id={`cut-${k}`}>
            <rect x={-170} y={-250} width={340} height={500 * cut} />
          </clipPath>
          <g clipPath={`url(#cut-${k})`}>
            <g transform="translate(4 -84) scale(1.4)">
              <Icon kind={k} color="#F0CDA2" on="#C98F5E" />
            </g>
            <g transform="translate(0 -90) scale(1.4)">
              <Icon kind={k} color="#4A2A14" on="#C98F5E" />
            </g>
            <Text
              x={0}
              y={130}
              size={50}
              color="#4A2A14"
              font={T.head}
              weight={900}
            >
              {NAMES[k]}
            </Text>
          </g>
          {cut > 0
            ? Array.from({ length: 12 }, (_, n) => {
                const t = f - at[i];
                const vx = ((n * 37) % 23) - 11;
                const vy = -9 - ((n * 13) % 9);
                return (
                  <rect
                    key={n}
                    x={vx * t * 0.9}
                    y={-90 + vy * t + 0.75 * t * t}
                    width={16}
                    height={12}
                    fill="#7A4A28"
                    opacity={1 - ramp(f, at[i] + 14, 14)}
                  />
                );
              })
            : null}
        </g>
      );
    })}
    <path
      d="M-200 640 Q200 585 640 625 T1880 610 V700 H-200 Z"
      fill="#CB9A5B"
    />
  </g>
);

const STAGES: Partial<Record<Theme["name"], React.FC<StageProps>>> = {
  ledger: Seals,
  grid: Bars,
  trail: Flags,
  blueprint: Darts,
  desert: Tablets,
};

export const Remind: React.FC<SceneProps> = ({ p, f, at, T }) => {
  const Stage = STAGES[T.name] ?? Seals;
  const wave = (i: number) =>
    Math.sin(ramp(f, at[at.length - 1] + 14 + i * 4, 14) * Math.PI);
  const kinds = p.items.map((it: { do: Action }) => it.do);
  return <Stage T={T} f={f} at={at} kinds={kinds} wave={wave} />;
};
