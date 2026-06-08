import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DM_SANS } from "../fonts";
import { SceneWrapper } from "../components/SceneWrapper";
import { TEAL, VIOLET } from "../data";

type Props = { mode: "mor" | "non-mor" };

export const TitleCard: React.FC<Props> = ({ mode }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleEnter = spring({ frame, fps, config: { damping: 20, stiffness: 160 }, durationInFrames: 20 });
  const subEnter   = spring({ frame: frame - 10, fps, config: { damping: 20, stiffness: 160 }, durationInFrames: 20 });
  const badgeEnter = spring({ frame: frame - 18, fps, config: { damping: 14, stiffness: 200 } });

  const titleY   = interpolate(titleEnter, [0, 1], [30, 0], { easing: Easing.bezier(0.22, 1, 0.36, 1) });
  const subY     = interpolate(subEnter,   [0, 1], [20, 0], { easing: Easing.bezier(0.22, 1, 0.36, 1) });
  const badgeS   = interpolate(badgeEnter,   [0, 1], [0.6, 1]);

  const isMor = mode === "mor";

  const subtitle = isMor
    ? "Welcome to the name.ai Partner Syndication Platform — Merchant of Record (MoR) demo"
    : "Part 2: Non-MoR Partner Flow — name.ai handles checkout and pays the partner a commission";

  return (
    <SceneWrapper subtitle={subtitle}>
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 40% 40%, rgba(30,41,59,0.55) 0%, transparent 70%)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
      }}
    >
      {/* Logo row */}
      <div
        style={{
          opacity: interpolate(titleEnter, [0, 1], [0, 1]),
          transform: `translateY(${titleY}px)`,
          display: "flex",
          alignItems: "center",
          gap: 20,
          marginBottom: 8,
        }}
      >
        <span style={{ color: TEAL, fontSize: 38, fontWeight: 800, fontFamily: DM_SANS }}>
          name.ai
        </span>
        <span style={{ color: "#475569", fontSize: 30 }}>×</span>
        <span style={{ color: "#f1f5f9", fontSize: 38, fontWeight: 700, fontFamily: DM_SANS }}>
          PartnerApp
        </span>
      </div>

      <div style={{ width: 340, height: 1, background: "#334155", opacity: interpolate(subEnter, [0, 1], [0, 1]) }} />

      <div
        style={{
          opacity: interpolate(subEnter, [0, 1], [0, 1]),
          transform: `translateY(${subY}px)`,
          textAlign: "center",
        }}
      >
        <div style={{ color: "#f1f5f9", fontSize: 48, fontWeight: 800, fontFamily: DM_SANS, marginBottom: 10 }}>
          Partner Syndication Platform
        </div>
        <div style={{ color: "#94a3b8", fontSize: 26, fontFamily: DM_SANS }}>
          {isMor ? "Merchant-of-Record Flow" : "Pay with name.ai Flow"}
        </div>
      </div>

      <div
        style={{
          transform: `scale(${badgeS})`,
          opacity: interpolate(badgeEnter, [0, 0.5], [0, 1], { extrapolateRight: "clamp" }),
          background: isMor ? "#dcfce7" : "#fef3c7",
          color: isMor ? "#15803d" : "#92400e",
          borderRadius: 24,
          padding: "8px 24px",
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginTop: 4,
        }}
      >
        {isMor ? "● Merchant of Record" : "● Standard Partner"}
      </div>

      <div
        style={{
          opacity: interpolate(badgeEnter, [0, 1], [0, 0.7]),
          color: "#64748b",
          fontSize: 18,
          fontFamily: DM_SANS,
          marginTop: 8,
          textAlign: "center",
        }}
      >
        {isMor
          ? "PartnerApp collects payment · name.ai fulfils & settles"
          : "name.ai is Merchant of Record · partner earns commission"}
      </div>
    </AbsoluteFill>
    </SceneWrapper>
  );
};
