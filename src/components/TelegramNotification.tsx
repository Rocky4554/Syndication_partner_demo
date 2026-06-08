import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type Props = { message: string; delay?: number };

export const TelegramNotification: React.FC<Props> = ({ message, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({
    frame: frame - delay,
    fps,
    config: { damping: 20, stiffness: 180 },
  });

  const x = interpolate(s, [0, 1], [120, 0]);
  const opacity = interpolate(s, [0, 0.3], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        top: 24,
        right: 24,
        transform: `translateX(${x}px)`,
        opacity,
        background: "#fff",
        borderRadius: 14,
        boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
        padding: "12px 16px",
        display: "flex",
        alignItems: "flex-start",
        gap: 10,
        maxWidth: 320,
        zIndex: 200,
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          background: "#229ed9",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          fontSize: 18,
        }}
      >
        ✈
      </div>
      <div>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#0f172a", marginBottom: 3 }}>
          Telegram · name.ai Admin
        </div>
        <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.4 }}>{message}</div>
      </div>
    </div>
  );
};
