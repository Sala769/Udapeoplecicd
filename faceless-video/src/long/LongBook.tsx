import { useMemo } from "react";
import {
  AbsoluteFill,
  Html5Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Art } from "./art";
import { Background } from "./backgrounds";
import { H, W, pop, ramp } from "./kit";
import { Remind } from "./scenes/remind";
import * as basic from "./scenes/basic";
import * as sig from "./scenes/signature";
import { THEMES, Theme } from "./themes";

const SCENES = {
  cover: basic.Cover,
  chapter: basic.Chapter,
  story: basic.Story,
  list: basic.List,
  bars: basic.Bars,
  growth: basic.Growth,
  donut: basic.Donut,
  compare: basic.Compare,
  flow: basic.Flow,
  timeline: basic.Timeline,
  quote: basic.Quote,
  stat: basic.Stat,
  grid: basic.Grid,
  action: basic.Action,
  iceberg: sig.Iceberg,
  mrmarket: sig.MrMarket,
  bridge: sig.Bridge,
  leak: sig.Leak,
  haystack: sig.Haystack,
  trek: sig.Trek,
  walk: sig.Walk,
  bubble: sig.Bubble,
  tablet: sig.Tablet,
  series: basic.Series,
  remind: Remind,
} as const;

export type BookData = {
  slug: string;
  tall?: boolean; // a 1080x1920 short
  theme: string;
  book: string;
  author: string;
  shelf: number;
  duration: number;
  music: string;
  chapters: { at: number; name: string }[];
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  scenes: { start: number; end: number; reveals: number[]; props: any }[];
  words: { word: string; start: number; end: number; scene: number }[];
  chunks: { start: number; end: number; words: number[] }[];
};

const entrance = (kind: Theme["enter"], e: number): React.CSSProperties => {
  switch (kind) {
    case "rise":
      return { opacity: e, transform: `translateY(${(1 - e) * 70}px)` };
    case "page":
      return {
        transform: `perspective(2400px) rotateY(${(1 - e) * -35}deg)`,
        transformOrigin: "left center",
        opacity: e,
      };
    case "slide":
      return { opacity: e, transform: `translateX(${(1 - e) * 220}px)` };
    case "zoom":
      return { opacity: e, transform: `scale(${0.88 + 0.12 * e})` };
    case "scan":
      return { clipPath: `inset(0 ${(1 - e) * 100}% 0 0)` };
    case "sun":
      return { clipPath: `circle(${e * 115}% at 85% 15%)` };
  }
};

const Scene: React.FC<{
  scene: BookData["scenes"][number];
  T: Theme;
  dur: number;
}> = ({ scene, T, dur }) => {
  const f = useCurrentFrame();
  const p = scene.props;
  const View = SCENES[p.type as keyof typeof SCENES];
  if (!View) throw new Error(`Unknown scene type "${p.type}"`);
  const at = scene.reveals.map((t) =>
    Math.max(0, Math.round((t - scene.start) * 30) - 4),
  );
  const e = ramp(f, 0, 14);
  const eased = 1 - (1 - e) ** 3;
  const left = T.align === "left" && p.type !== "cover" && p.type !== "chapter";
  const title: string = p.title ?? "";

  return (
    <AbsoluteFill
      style={{
        ...entrance(T.enter, eased),
        opacity:
          interpolate(f, [dur - 7, dur], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }) * ((entrance(T.enter, eased).opacity as number) ?? 1),
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 120,
          width: 1680,
          top: 62,
          height: 170,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: left ? "flex-start" : "center",
          textAlign: left ? "left" : "center",
        }}
      >
        {p.kicker ? (
          <div
            style={{
              color: T.accent,
              fontWeight: 700,
              fontSize: 30,
              letterSpacing: 6,
              textTransform: "uppercase",
            }}
          >
            {p.kicker}
          </div>
        ) : null}
        <div
          style={{
            color: T.ink,
            fontFamily: T.head,
            fontWeight: 900,
            fontSize: title.length > 42 ? 58 : 72,
            lineHeight: 1.1,
            transform: `translateY(${(1 - pop(f, 3)) * 24}px)`,
          }}
        >
          {title}
        </div>
      </div>
      {/* a slow drift keeps still pictures alive */}
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        fontFamily={T.body}
        style={{
          position: "absolute",
          left: 120,
          top: 265,
          overflow: "visible",
          transform: `scale(${1 + 0.018 * (f / Math.max(dur, 1))})`,
        }}
      >
        <View p={p} f={f} at={at} T={T} dur={dur} />
      </svg>
    </AbsoluteFill>
  );
};

const Captions: React.FC<{ data: BookData; T: Theme }> = ({ data, T }) => {
  const t = useCurrentFrame() / 30;
  const chunk = data.chunks.find((c) => t >= c.start && t < c.end);
  if (!chunk) return null;
  const active = [...chunk.words]
    .reverse()
    .find((i) => t >= data.words[i].start);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 34,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 4,
          padding: "10px 22px",
          borderRadius: T.radius,
          background: T.surface,
          border: `${T.stroke}px solid ${T.name === "blueprint" ? T.accent : T.ink}`,
        }}
      >
        {chunk.words.map((i) => (
          <span
            key={i}
            style={{
              fontSize: 44,
              fontWeight: 700,
              padding: "0 8px",
              borderRadius: Math.min(T.radius, 10),
              color: i === active ? T.onAccent : T.ink,
              background: i === active ? T.accent : "transparent",
            }}
          >
            {data.words[i].word}
          </span>
        ))}
      </div>
    </div>
  );
};

// Longer silences (series card, chapter breaks, ending) let the music come up.
const findPauses = (words: BookData["words"]) =>
  words
    .slice(1)
    .map((w, i) => [words[i].end, w.start])
    .filter(([a, b]) => b - a > 0.8)
    .concat([[words[words.length - 1].end, 1e9]]);

const musicLevel = (pauses: number[][], t: number) => {
  const inside = Math.max(0, ...pauses.map(([a, b]) => Math.min(t - a, b - t)));
  return 0.1 + 0.2 * Math.min(inside / 0.5, 1);
};

export const LongBook: React.FC<{ data: BookData | null; slug: string }> = ({
  data,
}) => {
  const frame = useCurrentFrame();
  const pauses = useMemo(() => (data ? findPauses(data.words) : []), [data]);
  if (!data) return null;
  const T = THEMES[data.theme as Theme["name"]];
  const total = Math.ceil(data.duration * 30);
  const chapter = [...data.chapters].reverse().find((c) => frame >= c.at * 30);

  return (
    <AbsoluteFill style={{ fontFamily: T.body }}>
      <Background theme={T} frame={frame} />
      {data.scenes.map((s, i) => {
        const from = Math.round(s.start * 30);
        const dur = Math.round(s.end * 30) - from;
        return (
          <Sequence key={i} from={from} durationInFrames={dur} premountFor={0}>
            <Scene scene={s} T={T} dur={dur} />
          </Sequence>
        );
      })}
      <Captions data={data} T={T} />
      {/* progress bar with a notch per chapter */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: 9,
          width: `${(frame / total) * 100}%`,
          background: T.accent,
        }}
      />
      {data.chapters.map((c) => (
        <div
          key={c.at}
          style={{
            position: "absolute",
            top: 0,
            left: `${(c.at / data.duration) * 100}%`,
            height: 16,
            width: 4,
            background: T.ink,
            opacity: 0.45,
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          top: 24,
          right: 36,
          fontSize: 24,
          fontWeight: 700,
          color: T.muted,
        }}
      >
        {chapter?.name}
      </div>
      <Html5Audio src={staticFile(`${data.slug}/voice.mp3`)} />
      <Html5Audio
        src={staticFile(`${data.slug}/${data.music}`)}
        loop
        volume={(f) => musicLevel(pauses, f / 30)}
      />
    </AbsoluteFill>
  );
};

export const Thumbnail: React.FC<{ data: BookData | null; slug: string }> = ({
  data,
}) => {
  if (!data) return null;
  const T = THEMES[data.theme as Theme["name"]];
  const { headline, art } = data.scenes[0].props.thumb;
  return (
    <AbsoluteFill style={{ fontFamily: T.body }}>
      <Background theme={T} frame={90} />
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 150,
          width: 980,
          height: 780,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            color: T.muted,
            fontWeight: 700,
            fontSize: 36,
            letterSpacing: 4,
            textTransform: "uppercase",
            marginBottom: 28,
          }}
        >
          The Ten-Minute Money Shelf
        </div>
        <div
          style={{
            color: T.ink,
            fontFamily: T.head,
            fontWeight: 900,
            fontSize: 130,
            lineHeight: 1.05,
          }}
        >
          {headline}
        </div>
        <div
          style={{
            marginTop: 50,
            alignSelf: "flex-start",
            background: T.accent,
            color: T.onAccent,
            fontWeight: 700,
            fontSize: 48,
            padding: "16px 34px",
            borderRadius: T.radius,
          }}
        >
          {data.book}
        </div>
        <div
          style={{
            marginTop: 24,
            color: T.muted,
            fontWeight: 700,
            fontSize: 40,
          }}
        >{`by ${data.author}`}</div>
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <circle
          cx={1500}
          cy={540}
          r={340}
          fill={T.surface}
          stroke={T.accent}
          strokeWidth={14}
        />
        <g transform="translate(1500 540) scale(2.6)">
          <Art kind={art} theme={T} t={40} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
