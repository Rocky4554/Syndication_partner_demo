import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { DM_SANS } from "../fonts";
import { TEAL } from "../data";

export const WELCOME_DURATION = 150;

const PILLS = [
  "🤝 MoR & Non-MoR Partners",
  "⚡ 24–48h Domain Transfer",
  "📅 Settlement on 1st / 15th",
];

export const WelcomeIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 — name.ai zoom in (bouncy, like a logo reveal)
  const zoomScale = spring({
    frame: frame - 5,
    fps,
    config: { damping: 8, stiffness: 180, mass: 1.2 },
  });
  const scale = interpolate(zoomScale, [0, 1], [0.05, 1]);

  // Phase 2 — "Welcome to" slides in from above with ease-out
  const welcomeEnter = spring({
    frame: frame - 30,
    fps,
    config: { damping: 26, stiffness: 160 },
  });
  const welcomeOpacity = interpolate(welcomeEnter, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const welcomeY = interpolate(welcomeEnter, [0, 1], [-28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Phase 3 — "Partner Syndication Program" slides in from below
  const subEnter = spring({
    frame: frame - 50,
    fps,
    config: { damping: 26, stiffness: 160 },
  });
  const subOpacity = interpolate(subEnter, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const subY = interpolate(subEnter, [0, 1], [28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Thin line between "Welcome to" and name.ai — fades in with welcomeEnter
  const lineOpacity = interpolate(welcomeEnter, [0, 1], [0, 0.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "#000000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 0,
        fontFamily: DM_SANS,
      }}
    >
      {/* "Welcome to" label */}
      <div
        style={{
          opacity: welcomeOpacity,
          transform: `translateY(${welcomeY}px)`,
          fontSize: 22,
          fontWeight: 600,
          color: "#94a3b8",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          marginBottom: 10,
        }}
      >
        Welcome to
      </div>

      {/* Thin teal divider line */}
      <div
        style={{
          width: 80,
          height: 2,
          background: TEAL,
          opacity: lineOpacity,
          borderRadius: 1,
          marginBottom: 18,
        }}
      />

      {/* name.ai logo with radial glow */}
      <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {/* Radial glow */}
        <div
          style={{
            position: "absolute",
            width: 600,
            height: 300,
            background: `radial-gradient(circle, ${TEAL}22 0%, transparent 65%)`,
            opacity: zoomScale,
            pointerEvents: "none",
          }}
        />

        {/* name.ai text */}
        <div
          style={{
            transform: `scale(${scale})`,
            fontSize: 96,
            fontWeight: 900,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            display: "flex",
            alignItems: "baseline",
            position: "relative",
          }}
        >
          <span style={{ color: "#ffffff" }}>name</span>
          <span style={{ color: TEAL }}>.ai</span>
        </div>
      </div>

      {/* "Partner Syndication Program" subtitle */}
      <div
        style={{
          opacity: subOpacity,
          transform: `translateY(${subY}px)`,
          fontSize: 32,
          fontWeight: 700,
          color: "#f1f5f9",
          marginTop: 18,
          letterSpacing: "-0.01em",
        }}
      >
        Partner Syndication Program
      </div>

      {/* Feature pills */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: 20,
          justifyContent: "center",
          marginTop: 36,
        }}
      >
        {PILLS.map((pill, i) => {
          const pillEnter = spring({
            frame: frame - (90 + i * 10),
            fps,
            config: { damping: 14, stiffness: 200 },
          });
          const pillOpacity = interpolate(pillEnter, [0, 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.quad),
          });
          const pillScale = interpolate(pillEnter, [0, 1], [0.6, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.56, 0.64, 1),
          });

          return (
            <div
              key={pill}
              style={{
                opacity: pillOpacity,
                transform: `scale(${pillScale})`,
                background: "rgba(13,148,136,0.12)",
                border: `1px solid ${TEAL}44`,
                borderRadius: 40,
                padding: "8px 20px",
                color: TEAL,
                fontSize: 15,
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}
            >
              {pill}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
