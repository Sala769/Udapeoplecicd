/** Like, share, comment, subscribe: the book's own character presses each button. */
import { Art } from "../art";
import { Card, SceneProps, Text, W, pop, ramp } from "../kit";
import { Theme } from "../themes";

type Action = "like" | "share" | "comment" | "subscribe";

const NAMES: Record<Action, string> = {
  like: "Like",
  share: "Share",
  comment: "Comment",
  subscribe: "Subscribe",
};

const CARD_W = 390;
const CARD_H = 400;
const CARD_Y = 215;
const ICON_Y = -95;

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

const Burst: React.FC<{ g: number; T: Theme }> = ({ g, T }) =>
  g > 0 && g < 1 ? (
    <g opacity={1 - g}>
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const near = 80 + 40 * g;
        const far = 95 + 75 * g;
        return (
          <line
            key={i}
            x1={Math.cos(a) * near}
            y1={Math.sin(a) * near}
            x2={Math.cos(a) * far}
            y2={Math.sin(a) * far}
            stroke={T.accent2}
            strokeWidth={9}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  ) : null;

const Dart: React.FC<{ T: Theme }> = ({ T }) => (
  <g strokeLinecap="round">
    <path d="M0 0 L-46 46" stroke={T.ink} strokeWidth={9} />
    <path d="M-40 40 L-74 46 M-40 40 L-46 74" stroke={T.bad} strokeWidth={15} />
  </g>
);

export const Engage: React.FC<SceneProps> = ({ p, f, at, T }) => {
  const gap = W / p.items.length;
  const x = (i: number) => gap * (i + 0.5);
  const active = at.filter((a) => f >= a).length - 1;

  // The guide waits beside the first card, then hops along as each is named.
  const target = Math.max(active, 0);
  const move = active > 0 ? ramp(f, at[active], 16) : 1;
  const eased = move * move * (3 - 2 * move);
  const guideX = x(target) - (1 - eased) * gap;
  const hop = Math.sin(move * Math.PI) * 32;

  return (
    <g>
      <line
        x1={40}
        x2={W - 40}
        y1={632}
        y2={632}
        stroke={T.muted}
        strokeWidth={5}
        strokeLinecap="round"
        opacity={0.5}
      />
      {p.items.map((it: SceneProps["p"], i: number) => {
        const enter = pop(f, 4 + i * 5);
        const on = f >= at[i];
        const bump = on ? Math.sin(ramp(f, at[i], 14) * Math.PI) : 0;
        const fly = 1 - ramp(f, at[i] - 9, 9);
        // The last dart misses, so the viewer has to press that button.
        const miss = p.darts && i === p.items.length - 1;
        const [dartX, dartY] = miss ? [-150, 340] : [20, ICON_Y - 10];
        return (
          <g
            key={it.do}
            transform={`translate(${x(i)} ${CARD_Y + (1 - enter) * 90})`}
            opacity={Math.min(1, enter)}
          >
            <g transform={`scale(${1 + 0.05 * bump})`}>
              <Card
                T={T}
                w={CARD_W}
                h={CARD_H}
                edge={on ? T.accent : undefined}
              />
              <g
                transform={`translate(0 ${ICON_Y}) scale(${1 + 0.25 * bump})`}
                opacity={on ? 1 : 0.55}
              >
                <Icon
                  kind={it.do}
                  color={on ? T.accent : T.muted}
                  on={on ? T.onAccent : T.surface}
                />
              </g>
              <g transform={`translate(0 ${ICON_Y})`}>
                <Burst g={ramp(f, at[i], 20)} T={T} />
              </g>
              <Text
                x={0}
                y={22}
                size={48}
                color={on ? T.accent : T.ink}
                font={T.head}
                weight={900}
              >
                {NAMES[it.do as Action]}
              </Text>
              <Text
                x={0}
                y={126}
                size={30}
                color={T.ink}
                max={22}
                opacity={ramp(f, at[i], 10)}
              >
                {it.label}
              </Text>
            </g>
            {p.darts && f >= at[i] - 9 ? (
              <g
                transform={`translate(${dartX - fly * 260} ${dartY + fly * (miss ? -200 : 330)})`}
              >
                <Dart T={T} />
              </g>
            ) : null}
          </g>
        );
      })}
      <g
        transform={`translate(${guideX} ${540 - hop}) scale(0.9)`}
        opacity={Math.min(1, pop(f, 14))}
      >
        <Art
          kind={p.guide}
          theme={T}
          t={f}
          color={p.hat ? T.accent : T.accent2}
        />
        {p.hat ? (
          <path
            d="M-40 -88 H40 M-26 -88 V-122 H26 V-88"
            stroke={T.ink}
            strokeWidth={10}
            fill={T.ink}
          />
        ) : null}
      </g>
    </g>
  );
};
