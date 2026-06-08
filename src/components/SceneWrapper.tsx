import React from "react";
import { AbsoluteFill } from "remotion";
import { GlitterBackground } from "./GlitterBackground";
import { MouseCursor, CursorWaypoint } from "./MouseCursor";
import { SubtitleBar } from "./SubtitleBar";

type Props = {
  children: React.ReactNode;
  subtitle?: string;
  cursor?: CursorWaypoint[];
};

export const SceneWrapper: React.FC<Props> = ({ children, subtitle, cursor }) => {
  return (
    <AbsoluteFill>
      <GlitterBackground />
      <AbsoluteFill>{children}</AbsoluteFill>
      {cursor && cursor.length > 0 && <MouseCursor waypoints={cursor} />}
      {subtitle && <SubtitleBar text={subtitle} />}
    </AbsoluteFill>
  );
};
