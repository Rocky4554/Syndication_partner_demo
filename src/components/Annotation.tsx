import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { TEAL } from "../data";

type Props = {
  text: string;
  delay?: number;
  position?: "bottom-right" | "bottom-left" | "top-right" | "bottom-center";
};

const posStyle: Record<string, React.CSSProperties> = {
  "bottom-right":  { bottom: 24, right: 24 },
  "bottom-left":   { bottom: 24, left: 24 },
  "top-right":     { top: 24, right: 24 },
  "bottom-center": { bottom: 24, left: "50%", transform: "translateX(-50%)" },
};

export const Annotation: React.FC<Props> = ({
  text,
  delay = 0,
  position = "bottom-right",
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame - delay, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(frame - delay, [0, 12], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        ...posStyle[position],
        opacity,
        transform: `translateY(${y}px)`,
        maxWidth: 360,
        background: "rgba(15,23,42,0.88)",
        color: "#f1f5f9",
        fontSize: 15,
        lineHeight: 1.5,
        padding: "12px 16px",
        borderRadius: 12,
        borderLeft: `4px solid ${TEAL}`,
        backdropFilter: "blur(8px)",
        zIndex: 100,
      }}
    >
      {text}
    </div>
  );
};
