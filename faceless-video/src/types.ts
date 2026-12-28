export const FPS = 30;

export type Timing = {
  duration: number;
  music: boolean;
  scenes: { id: string; start: number; end: number; beats: number[] }[];
  words: { word: string; start: number; end: number; scene: string }[];
  chunks: { start: number; end: number; words: number[] }[];
};

export type Props = { timing: Timing | null; short?: string };
