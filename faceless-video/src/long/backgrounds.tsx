import { AbsoluteFill, random } from "remotion";
import { Theme } from "./themes";

const W = 1920,
  H = 1080;

/** A slowly moving backdrop, different for every theme. */
export const Background: React.FC<{ theme: Theme; frame: number }> = ({
  theme: T,
  frame: f,
}) => (
  <AbsoluteFill style={{ backgroundColor: T.bg }}>
    <svg width={W} height={H}>
      {draw(T, f)}
    </svg>
  </AbsoluteFill>
);

const dunes = (y: number, amp: number, shift: number) => {
  let d = `M0 ${H} L0 ${y}`;
  for (let x = 0; x <= W + 80; x += 80)
    d += ` L${x} ${y + amp * Math.sin((x + shift) / 310)}`;
  return d + ` L${W} ${H} Z`;
};

function draw(T: Theme, f: number) {
  switch (T.name) {
    case "night":
      return Array.from({ length: 26 }, (_, i) => (
        <circle
          key={i}
          cx={(random(`x${i}`) * W + f * (0.1 + random(`s${i}`) * 0.3)) % W}
          cy={random(`y${i}`) * H + Math.sin(f / 90 + i) * 20}
          r={8 + random(`r${i}`) * 60}
          fill={i % 3 ? T.accent2 : T.accent}
          opacity={0.035}
        />
      ));
    case "ledger":
      return (
        <>
          {Array.from({ length: 22 }, (_, i) => (
            <line
              key={i}
              x1={0}
              x2={W}
              y1={70 + i * 48}
              y2={70 + i * 48}
              stroke="#7C93B5"
              strokeWidth={1.5}
              opacity={0.28}
            />
          ))}
          <line
            x1={84}
            x2={84}
            y1={0}
            y2={H}
            stroke={T.accent}
            strokeWidth={3}
            opacity={0.55}
          />
          <line
            x1={94}
            x2={94}
            y1={0}
            y2={H}
            stroke={T.accent}
            strokeWidth={1.5}
            opacity={0.55}
          />
        </>
      );
    case "grid":
      return (
        <>
          {Array.from({ length: 28 * 15 }, (_, i) => (
            <circle
              key={i}
              cx={30 + (i % 28) * 70}
              cy={40 + Math.floor(i / 28) * 72}
              r={2.5}
              fill={T.accent}
              opacity={0.22}
            />
          ))}
          {Array.from({ length: 24 }, (_, i) => {
            const h = 40 + random(`h${i}`) * 110 + Math.sin(f / 50 + i) * 14;
            return (
              <rect
                key={i}
                x={i * 80 + 8}
                y={H - h}
                width={56}
                height={h}
                rx={8}
                fill={T.accent}
                opacity={0.08}
              />
            );
          })}
        </>
      );
    case "trail":
      return (
        <>
          <circle cx={1825} cy={175} r={54} fill={T.accent} opacity={0.22} />
          {[
            [760, 260, 0.12, 0.35],
            [860, 190, 0.28, 0.55],
            [960, 120, 0.5, 0.9],
          ].map(([y, a, speed, o], k) => {
            const shift = (f * speed) % 640;
            let d = `M${-640 - shift} ${H}`;
            for (let i = -2; i < 6; i++)
              d += ` L${i * 640 - shift} ${y} L${i * 640 + 300 - shift} ${y - a * (0.7 + 0.3 * ((i + k + 6) % 2))}`;
            return (
              <path
                key={k}
                d={d + ` L${W + 640} ${H} Z`}
                fill={["#17392E", "#14322A", "#0B1C17"][k]}
                opacity={o}
              />
            );
          })}
        </>
      );
    case "blueprint":
      return (
        <>
          {Array.from({ length: 33 }, (_, i) => (
            <line
              key={`v${i}`}
              x1={i * 60}
              x2={i * 60}
              y1={0}
              y2={H}
              stroke={T.muted}
              opacity={i % 4 ? 0.07 : 0.16}
            />
          ))}
          {Array.from({ length: 19 }, (_, i) => (
            <line
              key={`h${i}`}
              x1={0}
              x2={W}
              y1={i * 60}
              y2={i * 60}
              stroke={T.muted}
              opacity={i % 4 ? 0.07 : 0.16}
            />
          ))}
          <line
            x1={0}
            x2={W}
            y1={(f * 3) % (H + 200)}
            y2={(f * 3) % (H + 200)}
            stroke={T.accent}
            strokeWidth={2}
            opacity={0.14}
          />
        </>
      );
    case "desert":
      return (
        <>
          <circle
            cx={1810}
            cy={165 + Math.sin(f / 200) * 10}
            r={78}
            fill="#F5A742"
            opacity={0.75}
          />
          <path
            d="M90 900 H520 V840 H130 Z M160 840 H450 V780 H160 Z M225 780 H385 V720 H225 Z"
            fill="#C49A62"
            opacity={0.6}
          />
          <path d={dunes(880, 36, f * 0.4)} fill="#DDB274" />
          <path d={dunes(975, 30, -f * 0.7 + 900)} fill="#CC9A5C" />
        </>
      );
  }
}
