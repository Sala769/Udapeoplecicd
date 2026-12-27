import { C } from "../theme";

/* eslint-disable @typescript-eslint/no-explicit-any */
export type VisualProps = {
  frame: number; // frames since the scene began
  stage: number; // index of the current beat
  beats: number[]; // first frame of each beat
  props: any; // the scene's "props" from script.json
};
export type Visual = React.FC<VisualProps>;

export const Label: React.FC<
  React.SVGProps<SVGTextElement> & { size?: number; color?: string }
> = ({ size = 42, color = C.white, children, ...rest }) => (
  <text
    fontSize={size}
    fontWeight={700}
    fill={color}
    textAnchor="middle"
    dominantBaseline="central"
    {...rest}
  >
    {children}
  </text>
);

/** A rounded tag, centred on (x, y), that scales in. */
export const Tag: React.FC<{
  x: number;
  y: number;
  text: string;
  show: number;
  solid?: boolean;
  width?: number;
}> = ({ x, y, text, show, solid, width = text.length * 26 + 60 }) => (
  <g
    transform={`translate(${x} ${y}) scale(${show})`}
    opacity={Math.min(1, show)}
  >
    <rect
      x={-width / 2}
      y={-40}
      width={width}
      height={80}
      rx={40}
      fill={solid ? C.accent : C.panel}
    />
    <Label color={solid ? C.bg : C.white}>{text}</Label>
  </g>
);
