/** Flat vector illustrations, each drawn in a 200x200 box centred on (0,0). */
import { Theme } from "./themes";

export type ArtProps = {
  kind: string;
  theme: Theme;
  t?: number;
  mood?: string;
  color?: string;
};

export const Art: React.FC<ArtProps> = ({
  kind,
  theme: T,
  t = 0,
  mood = "happy",
  color,
}) => {
  const a = color ?? T.accent;
  const b = T.accent2;
  const ink = T.ink;
  const paper = T.surface;
  const line = {
    fill: "none",
    stroke: ink,
    strokeWidth: 9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (kind) {
    case "person": {
      const mouth =
        mood === "sad"
          ? "M-14 -34 Q0 -48 14 -34"
          : mood === "calm"
            ? "M-12 -40 H12"
            : "M-16 -44 Q0 -28 16 -44";
      const bob = Math.sin(t / 14) * 3;
      return (
        <g transform={`translate(0 ${bob})`}>
          <path d="M-58 96 V36 Q-58 -6 0 -6 Q58 -6 58 36 V96 Z" fill={a} />
          <circle cy={-52} r={38} fill="#E8B48A" />
          <path
            d="M-38 -56 Q-36 -96 2 -92 Q40 -92 38 -56 Q10 -78 -38 -56 Z"
            fill="#3B2A22"
          />
          <circle cx={-13} cy={-56} r={4.5} fill="#22170F" />
          <circle cx={13} cy={-56} r={4.5} fill="#22170F" />
          <path
            d={mouth}
            fill="none"
            stroke="#22170F"
            strokeWidth={5}
            strokeLinecap="round"
          />
        </g>
      );
    }
    case "people":
      return (
        <g>
          {[-58, 58, 0].map((x, i) => (
            <g
              key={i}
              transform={`translate(${x} ${i === 2 ? 18 : -6}) scale(${i === 2 ? 0.72 : 0.6})`}
            >
              <Art
                kind="person"
                theme={T}
                t={t + i * 9}
                color={i === 2 ? a : b}
              />
            </g>
          ))}
        </g>
      );
    case "coin":
      return (
        <g>
          <circle r={74} fill={a} />
          <circle
            r={56}
            fill="none"
            stroke={T.onAccent}
            strokeWidth={6}
            opacity={0.6}
          />
          <path
            d="M22 -22 Q10 -36 -10 -30 Q-32 -20 -12 -6 L14 4 Q34 18 12 32 Q-10 40 -26 24 M0 -46 V46"
            fill="none"
            stroke={T.onAccent}
            strokeWidth={10}
            strokeLinecap="round"
          />
        </g>
      );
    case "coins":
      return (
        <g>
          {[
            [-50, 4],
            [8, 7],
            [66, 3],
          ].map(([x, n], i) =>
            Array.from({ length: n }, (_, k) => (
              <g
                key={`${i}-${k}`}
                transform={`translate(${x - 8} ${78 - k * 20})`}
              >
                <ellipse cy={6} rx={32} ry={12} fill={T.muted} opacity={0.5} />
                <ellipse
                  rx={32}
                  ry={12}
                  fill={a}
                  stroke={T.bg}
                  strokeWidth={3}
                />
              </g>
            )),
          )}
        </g>
      );
    case "house":
      return (
        <g>
          <path
            d="M-90 -8 L0 -86 L90 -8"
            {...line}
            stroke={a}
            strokeWidth={18}
          />
          <path
            d="M-66 0 L0 -58 L66 0 V86 H-66 Z"
            fill={paper}
            stroke={ink}
            strokeWidth={6}
          />
          <rect x={-18} y={30} width={36} height={56} fill={b} />
          <rect x={-50} y={14} width={24} height={24} fill={a} />
          <rect x={26} y={14} width={24} height={24} fill={a} />
        </g>
      );
    case "car":
      return (
        <g transform={`translate(0 ${Math.sin(t / 8) * 2})`}>
          <path
            d="M-94 40 V8 L-56 0 L-30 -38 H36 L68 0 L94 10 V40 Z"
            fill={a}
          />
          <path
            d="M-22 -26 H6 V-2 H-40 Z M18 -26 H32 L50 -2 H18 Z"
            fill={paper}
          />
          {[-52, 52].map((x) => (
            <g key={x} transform={`translate(${x} 42) rotate(${t * 3})`}>
              <circle r={23} fill={ink} />
              <path d="M-10 0 H10 M0 -10 V10" stroke={paper} strokeWidth={5} />
            </g>
          ))}
        </g>
      );
    case "bank":
      return (
        <g>
          <path d="M-92 -34 L0 -86 L92 -34 Z" fill={a} />
          {[-64, -22, 22, 64].map((x) => (
            <rect
              key={x}
              x={x - 10}
              y={-24}
              width={20}
              height={88}
              fill={paper}
              stroke={ink}
              strokeWidth={4}
            />
          ))}
          <rect x={-92} y={68} width={184} height={20} fill={a} />
        </g>
      );
    case "chart":
      return (
        <g>
          <path d="M-84 -80 V80 H90" {...line} />
          <path
            d="M-64 46 L-30 18 L0 34 L34 -20 L76 -62"
            {...line}
            stroke={a}
            strokeWidth={13}
          />
          <circle cx={76} cy={-62} r={14} fill={a} />
        </g>
      );
    case "book":
      return (
        <g>
          <path
            d="M0 -56 Q-40 -80 -92 -66 V60 Q-40 48 0 72 Q40 48 92 60 V-66 Q40 -80 0 -56 Z"
            fill={paper}
            stroke={a}
            strokeWidth={9}
          />
          <path d="M0 -56 V72" {...line} stroke={a} />
          {[-34, -8, 18].map((y) => (
            <path
              key={y}
              d={`M-70 ${y} H-22 M22 ${y} H70`}
              {...line}
              strokeWidth={6}
              opacity={0.45}
            />
          ))}
        </g>
      );
    case "shield":
      return (
        <g>
          <path
            d="M0 -88 L76 -60 V0 Q68 62 0 92 Q-68 62 -76 0 V-60 Z"
            fill={a}
          />
          <path
            d="M-32 2 L-8 28 L36 -22"
            {...line}
            stroke={T.onAccent}
            strokeWidth={16}
          />
        </g>
      );
    case "clock":
      return (
        <g>
          <circle r={82} fill={paper} stroke={a} strokeWidth={14} />
          <path d="M0 0 V-52" {...line} transform={`rotate(${t * 3})`} />
          <path
            d="M0 0 V-34"
            {...line}
            strokeWidth={13}
            transform={`rotate(${t / 4})`}
          />
        </g>
      );
    case "piggy":
      return (
        <g>
          <ellipse cy={14} rx={82} ry={60} fill={a} />
          <path
            d="M-42 58 V86 M42 58 V86"
            {...line}
            stroke={a}
            strokeWidth={26}
          />
          <path d="M34 -38 L58 -70 L66 -28 Z" fill={a} />
          <ellipse cx={82} cy={18} rx={18} ry={24} fill={b} />
          <circle cx={42} cy={-6} r={7} fill={ink} />
          <path d="M-22 -44 H16" {...line} stroke={T.onAccent} />
          <circle
            cx={-3}
            cy={-72 + Math.abs(Math.sin(t / 10)) * 14}
            r={18}
            fill={b}
          />
        </g>
      );
    case "bag":
      return (
        <g>
          <path
            d="M-30 -52 Q-96 10 -70 62 Q-52 90 0 90 Q52 90 70 62 Q96 10 30 -52 Z"
            fill={a}
          />
          <path d="M-30 -52 L-44 -86 Q0 -66 44 -86 L30 -52 Z" fill={a} />
          <path d="M-34 -52 H34" {...line} stroke={ink} />
          <circle cy={24} r={26} fill={T.onAccent} opacity={0.85} />
        </g>
      );
    case "scale": {
      const tilt = Math.sin(t / 20) * 6;
      return (
        <g>
          <path d="M0 -50 V78 M-46 82 H46" {...line} />
          <g transform={`rotate(${tilt} 0 -50)`}>
            <path
              d="M-72 -50 H72 M-72 -50 L-94 4 H-50 Z M72 -50 L50 4 H94 Z"
              {...line}
              stroke={a}
            />
          </g>
        </g>
      );
    }
    case "magnifier":
      return (
        <g
          transform={`translate(${Math.sin(t / 16) * 8} ${Math.cos(t / 16) * 6})`}
        >
          <circle
            cx={-14}
            cy={-14}
            r={62}
            fill={paper}
            stroke={a}
            strokeWidth={16}
          />
          <path d="M32 32 L84 84" {...line} stroke={a} strokeWidth={24} />
        </g>
      );
    case "brain":
      return (
        <g>
          <path
            d="M-6 -70 Q-56 -88 -66 -46 Q-104 -30 -78 8 Q-90 56 -46 58 Q-30 88 -6 68 Z"
            fill={a}
          />
          <path
            d="M6 -70 Q56 -88 66 -46 Q104 -30 78 8 Q90 56 46 58 Q30 88 6 68 Z"
            fill={b}
          />
          <path
            d="M-52 -30 Q-28 -40 -24 -14 M-60 24 Q-36 12 -22 32 M52 -30 Q28 -40 24 -14 M60 24 Q36 12 22 32"
            {...line}
            stroke={paper}
            strokeWidth={7}
          />
        </g>
      );
    case "heart":
      return (
        <path
          transform={`scale(${1 + 0.05 * Math.sin(t / 6)})`}
          d="M0 74 C-120 -4 -66 -100 0 -44 C66 -100 120 -4 0 74 Z"
          fill={a}
        />
      );
    case "warning":
      return (
        <g>
          <path
            d="M0 -80 L90 76 H-90 Z"
            fill={a}
            stroke={a}
            strokeWidth={14}
            strokeLinejoin="round"
          />
          <path d="M0 -28 V24" {...line} stroke={T.onAccent} strokeWidth={18} />
          <circle cy={52} r={11} fill={T.onAccent} />
        </g>
      );
    case "check":
      return (
        <g>
          <circle r={82} fill={b} />
          <path
            d="M-38 2 L-10 30 L42 -26"
            {...line}
            stroke={T.bg}
            strokeWidth={18}
          />
        </g>
      );
    case "cross":
      return (
        <g>
          <circle r={82} fill={T.bad} />
          <path
            d="M-30 -30 L30 30 M30 -30 L-30 30"
            {...line}
            stroke="#fff"
            strokeWidth={18}
          />
        </g>
      );
    case "calendar":
      return (
        <g>
          <rect
            x={-82}
            y={-66}
            width={164}
            height={148}
            rx={12}
            fill={paper}
            stroke={ink}
            strokeWidth={6}
          />
          <rect x={-82} y={-66} width={164} height={40} fill={a} />
          <path d="M-46 -86 V-52 M46 -86 V-52" {...line} />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <rect
              key={i}
              x={-58 + (i % 3) * 44}
              y={-8 + Math.floor(i / 3) * 28}
              width={28}
              height={18}
              fill={i <= (t / 12) % 9 ? b : T.muted}
            />
          ))}
        </g>
      );
    case "tree": {
      const s = Math.min(1, 0.55 + t / 150);
      return (
        <g>
          <path d="M0 90 V0" {...line} stroke="#8B5A2B" strokeWidth={20} />
          <g transform={`scale(${s})`}>
            {[
              [-42, -10, 40],
              [42, -14, 40],
              [0, -46, 52],
              [0, -2, 40],
            ].map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} fill={b} />
            ))}
            <circle cx={-28} cy={-40} r={11} fill={a} />
            <circle cx={30} cy={-8} r={11} fill={a} />
          </g>
        </g>
      );
    }
    case "umbrella":
      return (
        <g>
          <path
            d="M-92 0 Q-86 -84 0 -86 Q86 -84 92 0 Q62 -22 31 0 Q0 -22 -31 0 Q-62 -22 -92 0 Z"
            fill={a}
          />
          <path d="M0 -8 V66 Q0 90 -26 80" {...line} />
        </g>
      );
    case "briefcase":
      return (
        <g>
          <path d="M-32 -42 V-68 H32 V-42" {...line} />
          <rect x={-88} y={-42} width={176} height={120} rx={14} fill={a} />
          <path d="M-88 6 H88" {...line} stroke={T.onAccent} />
          <rect x={-16} y={-6} width={32} height={28} fill={paper} />
        </g>
      );
    case "dice":
      return (
        <g transform={`rotate(${Math.sin(t / 12) * 14})`}>
          <rect
            x={-66}
            y={-66}
            width={132}
            height={132}
            rx={22}
            fill={paper}
            stroke={a}
            strokeWidth={9}
          />
          {[
            [-30, -30],
            [30, -30],
            [0, 0],
            [-30, 30],
            [30, 30],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={11} fill={ink} />
          ))}
        </g>
      );
    case "phone":
      return (
        <g>
          <rect x={-50} y={-90} width={100} height={180} rx={16} fill={ink} />
          <rect x={-40} y={-72} width={80} height={140} fill={paper} />
          <path
            d="M-30 30 L-8 -6 L8 16 L30 -40"
            {...line}
            stroke={t % 40 < 20 ? T.bad : b}
          />
        </g>
      );
    case "fire":
      return (
        <g transform={`scale(1 ${1 + 0.06 * Math.sin(t / 3)})`}>
          <path
            d="M0 -92 C10 -40 72 -30 62 32 C54 98 -54 98 -62 32 C-68 -6 -40 -20 -34 -44 C-20 -26 -20 -10 -10 -8 C-20 -46 -10 -70 0 -92 Z"
            fill={a}
          />
          <path
            d="M0 2 C30 30 34 70 0 76 C-34 70 -26 36 0 2 Z"
            fill="#FFD166"
          />
        </g>
      );
    case "camel":
      return (
        <g>
          <path
            d="M-66 8 Q-56 -52 -24 -24 Q-4 -60 26 -24 Q44 -20 52 -28 L60 -74 L92 -72 L94 -54 L76 -52 L70 2 Q56 30 26 30 H-46 Q-70 30 -66 8 Z"
            fill={a}
          />
          <path
            d="M-52 24 L-58 86 M-26 26 L-22 86 M22 26 L18 86 M46 20 L54 86"
            {...line}
            stroke={a}
            strokeWidth={13}
          />
          <circle cx={74} cy={-66} r={4} fill={ink} />
        </g>
      );
    case "tablet":
      return (
        <g>
          <path
            d="M-66 86 V-52 Q-66 -88 0 -88 Q66 -88 66 -52 V86 Z"
            fill="#C98F5E"
            stroke="#7A4A28"
            strokeWidth={7}
          />
          {[-52, -26, 0, 26, 52].map((y, i) => (
            <path
              key={y}
              d={`M-44 ${y} l14 -8 v14 M-14 ${y} h16 l-8 10 M16 ${y - 6} v14 l${12 + (i % 2) * 10} -4`}
              fill="none"
              stroke="#5A3418"
              strokeWidth={5}
            />
          ))}
        </g>
      );
    case "monkey": {
      const arm = Math.sin(t / 8) * 25;
      return (
        <g>
          <path d="M-46 92 Q-56 10 0 8 Q56 10 46 92 Z" fill="#8A5A3B" />
          <circle cx={-52} cy={-40} r={20} fill="#C99A72" />
          <circle cx={52} cy={-40} r={20} fill="#C99A72" />
          <circle cy={-36} r={48} fill="#8A5A3B" />
          <ellipse cy={-24} rx={34} ry={30} fill="#E4BC93" />
          <path d="M-28 -52 H28" stroke="#111" strokeWidth={14} />
          <path
            d="M-12 -12 Q0 -2 12 -12"
            fill="none"
            stroke="#111"
            strokeWidth={5}
          />
          <g transform={`rotate(${arm} 38 36)`}>
            <path
              d="M38 36 L88 -6"
              {...line}
              stroke="#8A5A3B"
              strokeWidth={18}
            />
            <path d="M82 -12 L104 -30" {...line} stroke={a} strokeWidth={8} />
          </g>
        </g>
      );
    }
    case "ship":
      return (
        <g transform={`rotate(${Math.sin(t / 18) * 4})`}>
          <path d="M-90 24 H90 L60 74 H-60 Z" fill={a} />
          <path d="M0 24 V-86" {...line} />
          <path d="M10 -80 L76 6 H10 Z" fill={paper} />
          <path d="M-10 -66 L-64 6 H-10 Z" fill={b} />
        </g>
      );
    case "tulip":
      return (
        <g>
          <path
            d="M0 88 V0 M0 60 Q-50 50 -54 8 Q-14 18 0 60"
            {...line}
            stroke={b}
          />
          <path
            d="M-50 -70 L-24 -42 L0 -86 L24 -42 L50 -70 Q58 14 0 14 Q-58 14 -50 -70 Z"
            fill={a}
          />
        </g>
      );
    case "key":
      return (
        <g transform="rotate(-35)">
          <circle cx={-46} r={38} fill="none" stroke={a} strokeWidth={20} />
          <path
            d="M-8 0 H86 M56 0 V32 M82 0 V24"
            {...line}
            stroke={a}
            strokeWidth={18}
          />
        </g>
      );
    case "ladder":
      return (
        <g>
          <path
            d="M-44 92 L-22 -90 M44 92 L22 -90"
            {...line}
            stroke={a}
            strokeWidth={12}
          />
          {[-60, -24, 12, 48].map((y) => (
            <path key={y} d={`M-34 ${y} H34`} {...line} />
          ))}
        </g>
      );
    case "mountain":
      return (
        <g>
          <path d="M-96 80 L-24 -56 L10 0 L40 -34 L96 80 Z" fill={b} />
          <path d="M-24 -56 L-44 -18 L-26 -26 L-12 -14 L-4 -26 Z" fill="#fff" />
          <path
            d="M-24 -56 V-90 L10 -78 L-24 -68"
            fill={a}
            stroke={a}
            strokeWidth={5}
          />
        </g>
      );
    default:
      throw new Error(`Unknown art kind "${kind}"`);
  }
};
