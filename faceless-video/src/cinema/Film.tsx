import { useMemo } from "react";
import { AbsoluteFill, Html5Audio, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import type { BookData } from "../long/LongBook";
import { FILMS } from "./films";
import { LOOKS } from "./looks";
import { Look, LookCtx, R, VH, VW, dark, osc, range, rnd } from "./lib";
import { Opening } from "./opening";
import { SeriesCard } from "./series";

export type SceneP = { c: number[]; dur: number };
const WIPE = 16;

/** Shape of the paper mask that brings in the next scene (t: 0 to 1). */
const wipe = (kind: Look["wipe"], t: number, i: number) => {
  if (t >= 1 || kind === "dive") return undefined;
  if (kind === "iris") return `circle(${t * 1150}px at ${rnd("ix" + i, 500, 1400)}px ${rnd("iy" + i, 300, 700)}px)`;
  const pts: string[] = [];
  const edge = (u: number) =>
    kind === "wave" ? Math.sin(u * 13 + t * 7) * 60 : kind === "snow" ? Math.abs(Math.sin(u * 17 + i)) * -90 : kind === "dots" ? (Math.floor(u * 12) % 2) * 110 : Math.sin(u * 9) * 40 + Math.abs(Math.sin(u * 31)) * 50;
  const n = 48;
  const flip = i % 2 === 1;
  for (let k = 0; k <= n; k++) {
    const u = k / n;
    if (kind === "snow") pts.push(`${u * VW}px ${-160 + t * (VH + 340) + edge(u)}px`);
    else {
      const x = -200 + t * (VW + 420) + edge(u);
      pts.push(`${flip ? VW - x : x}px ${u * VH}px`);
    }
  }
  if (kind === "snow") pts.push(`${VW}px 0px`, "0px 0px");
  else pts.push(`${flip ? VW : 0}px ${VH}px`, `${flip ? VW : 0}px 0px`);
  return `polygon(${pts.join(",")})`;
};

const Shot: React.FC<{ children: React.ReactNode; look: Look; i: number; dur: number }> = ({ children, look, i, dur }) => {
  const f = useCurrentFrame();
  if (look.wipe === "dive") {
    // The camera flies through the old scene into the new one.
    const into = i ? R(f, 0, WIPE) : 1;
    const out = R(f, dur - 6, WIPE + 6);
    return <AbsoluteFill style={{ opacity: Math.min(1, into * 1.6), transform: `scale(${1.16 - 0.16 * into + 0.3 * out * out})`, background: look.ink }}>{children}</AbsoluteFill>;
  }
  return <AbsoluteFill style={{ clipPath: i ? wipe(look.wipe, R(f, 0, WIPE), i) : undefined, background: look.ink }}>{children}</AbsoluteFill>;
};

const Captions: React.FC<{ data: BookData; look: Look }> = ({ data, look }) => {
  const t = useCurrentFrame() / 30;
  const chunk = data.chunks.find((c) => t >= c.start && t < c.end);
  if (!chunk) return null;
  const tall = data.tall; // clear of the buttons and titles that Shorts puts over the picture
  const active = [...chunk.words].reverse().find((i) => t >= data.words[i].start);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: tall ? 440 : 34, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", padding: "9px 24px", borderRadius: 16, background: dark(look.ink, 0.35), boxShadow: `0 7px 0 rgba(20,10,35,.25)` }}>
        {chunk.words.map((i) => (
          <span key={i} style={{ fontSize: tall ? 74 : 42, fontWeight: tall ? 900 : 800, padding: tall ? "0 10px" : "0 7px", color: i === active ? "#FFD36B" : "#FFF8EA" }}>
            {data.words[i].word}
          </span>
        ))}
      </div>
    </div>
  );
};

export const Film: React.FC<{ data: BookData | null; slug: string }> = ({ data }) => {
  const frame = useCurrentFrame();
  const pauses = useMemo(() => {
    if (!data) return [];
    const w = data.words;
    return w.slice(1).map((x, i) => [w[i].end, x.start]).filter(([a, b]) => b - a > 0.8).concat([[w[w.length - 1].end, 1e9]]);
  }, [data]);
  if (!data) return null;
  const look = LOOKS[data.theme];
  const scenes = FILMS[data.slug];
  const Title = scenes.title; // a film can bring its own title card
  const chapter = [...data.chapters].reverse().find((c) => frame >= c.at * 30);
  const since = chapter ? frame - chapter.at * 30 : 0;
  const total = Math.ceil(data.duration * 30);
  return (
    <LookCtx.Provider value={look}>
      <AbsoluteFill style={{ fontFamily: look.body, background: look.ink }}>
        {data.scenes.map((s, i) => {
          const from = Math.round(s.start * 30);
          const dur = Math.round(s.end * 30) - from;
          const card = s.props.type === "series" || s.props.type === "opening";
          const View = card ? null : scenes[s.props.id];
          if (View === undefined) throw new Error(`No drawing for scene "${s.props.id}" of ${data.slug}`);
          const c = s.reveals.map((t) => Math.max(0, Math.round((t - s.start) * 30) - 4));
          return (
            <Sequence key={i} from={from} durationInFrames={dur + (i < data.scenes.length - 1 ? WIPE : 0)} premountFor={0}>
              <Shot look={look} i={i} dur={dur}>
                {View ? <View c={c} dur={dur} /> : s.props.type === "opening" ? <Opening line={s.props.line} /> : Title ? <Title c={[]} dur={dur} /> : <SeriesCard shelf={data.shelf} />}
              </Shot>
            </Sequence>
          );
        })}
        <Img src={staticFile("paper.png")} style={{ position: "absolute", width: "100%", height: "100%" }} />
        {/* chapter ribbon, shown as a chapter opens */}
        {chapter && since < 130 && frame > 60 ? (
          <div style={{ position: "absolute", left: 0, top: 44, transform: `translateX(${-110 + 110 * (R(since, 8, 14) - R(since, 112, 14))}%)`, background: look.accent, color: "#fff", fontWeight: 900, fontSize: 34, padding: "13px 58px 13px 44px", clipPath: "polygon(0 0,100% 0,calc(100% - 26px) 50%,100% 100%,0 100%)" }}>
            {chapter.name}
          </div>
        ) : null}
        <Captions data={data} look={look} />
        {data.tall ? null : <div style={{ position: "absolute", bottom: 0, left: 0, height: 8, width: `${(frame / total) * 100}%`, background: look.accent }} />}
        {data.chapters.map((c) => (
          <div key={c.at} style={{ position: "absolute", bottom: 0, left: `${(c.at / data.duration) * 100}%`, height: 8, width: 4, background: look.paper }} />
        ))}
        <Html5Audio src={staticFile(`${data.slug}/voice.mp3`)} />
        <Html5Audio src={staticFile(`${data.slug}/sfx.mp3`)} />
        <Html5Audio
          src={staticFile(`${data.slug}/${data.music}`)}
          loop
          volume={(f) => {
            const t = f / 30;
            // The opening has its own music.
            if (data.scenes.some((s) => s.props.type === "opening" && t >= s.start && t < s.end)) return 0;
            const inside = Math.max(0, ...pauses.map(([a, b]) => Math.min(t - a, b - t)));
            return 0.12 + 0.24 * Math.min(inside / 0.5, 1);
          }}
        />
      </AbsoluteFill>
    </LookCtx.Provider>
  );
};

/** Thumbnail: each film draws its own under the id "thumb". */
export const Poster: React.FC<{ data: BookData | null; slug: string }> = ({ data }) => {
  if (!data) return null;
  const look = LOOKS[data.theme];
  const View = FILMS[data.slug].thumb;
  return (
    <LookCtx.Provider value={look}>
      <Sequence from={-200}>
        <AbsoluteFill style={{ fontFamily: look.body }}>
          <View c={range(8).map(() => 0)} dur={400} />
          <Img src={staticFile("paper.png")} style={{ position: "absolute", width: VW, height: VH, opacity: 0.6 + osc(0, 1, 0) }} />
        </AbsoluteFill>
      </Sequence>
    </LookCtx.Provider>
  );
};
