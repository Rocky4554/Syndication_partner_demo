import React from "react";
import { useCurrentFrame } from "remotion";

type Props = {
  text: string;
  startFrame?: number;
  charsPerFrame?: number;
  style?: React.CSSProperties;
};

export const TypewriterText: React.FC<Props> = ({
  text,
  startFrame = 0,
  charsPerFrame = 1.5,
  style,
}) => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - startFrame);
  const chars = Math.min(text.length, Math.floor(elapsed * charsPerFrame));
  return <span style={style}>{text.slice(0, chars)}</span>;
};
