import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

type Props = { text: string };

export const SubtitleBar: React.FC<Props> = ({ text }) => {
  const frame = useCurrentFrame();

  // Fade in over 12 frames, hold, fade out last 10 frames
  const op = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: "18px 60px 20px",
        background: "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.7) 60%, transparent 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        opacity: op,
        zIndex: 500,
      }}
    >
      {/* Pill */}
      <div
        style={{
          background: "rgba(15,23,42,0.85)",
          border: "1px solid rgba(13,148,136,0.4)",
          borderRadius: 40,
          padding: "10px 28px",
          maxWidth: 1100,
          textAlign: "center",
        }}
      >
        <p
          style={{
            margin: 0,
            color: "#f1f5f9",
            fontSize: 20,
            fontFamily: "DM Sans, sans-serif",
            fontWeight: 500,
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
