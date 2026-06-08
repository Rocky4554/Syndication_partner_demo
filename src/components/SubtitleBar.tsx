import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { DM_SANS } from "../fonts";

type Props = { text: string };

export const SubtitleBar: React.FC<Props> = ({ text }) => {
  const frame = useCurrentFrame();

  const op = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 52,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        opacity: op,
        zIndex: 500,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: "rgba(29, 78, 216, 0.93)",
          borderRadius: 44,
          padding: "12px 36px",
          maxWidth: 1100,
          textAlign: "center",
          boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
        }}
      >
        <p
          style={{
            margin: 0,
            color: "#ffffff",
            fontSize: 21,
            fontFamily: DM_SANS,
            fontWeight: 600,
            lineHeight: 1.45,
            letterSpacing: "0.01em",
          }}
        >
          {text}
        </p>
      </div>
    </div>
  );
};
