import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DM_SANS } from "../fonts";
import { SceneWrapper } from "../components/SceneWrapper";
import { TEAL, VIOLET } from "../data";

const BULLETS = [
  { icon: "🔍", text: "Hybrid semantic search — vector + keyword + rerank" },
  { icon: "💳", text: "Two checkout paths: MoR partner · Pay with name.ai" },
  { icon: "⚡", text: "Transfer within 24–48 business hours" },
  { icon: "📅", text: "Settlement on next 1st / 15th — 45-day maturity" },
  { icon: "📡", text: "Real-time status tracking via REST API" },
];

export const ClosingCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoEnter = spring({ frame, fps, config: { damping: 14, stiffness: 120 }, durationInFrames: 20 });

  return (
    <SceneWrapper subtitle="name.ai Partner Syndication — white-label domain marketplace infrastructure for registrars, resellers, and platforms">
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 30% 40%, rgba(30,41,59,0.7), rgba(15,23,42,0.7) 70%)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, padding: 80 }}>
      <div style={{ opacity: interpolate(logoEnter, [0, 1], [0, 1], { easing: Easing.out(Easing.quad) }), transform: `translateY(${interpolate(logoEnter, [0, 1], [20, 0], { easing: Easing.bezier(0.22, 1, 0.36, 1) })}px)`, textAlign: "center" }}>
        <div style={{ fontSize: 48, fontWeight: 800, fontFamily: DM_SANS }}>
          <span style={{ color: TEAL }}>name.ai</span>
          <span style={{ color: "#475569", margin: "0 16px" }}>·</span>
          <span style={{ color: "#f1f5f9" }}>Partner Syndication</span>
        </div>
        <div style={{ color: "#64748b", fontSize: 20, marginTop: 8 }}>White-label domain marketplace infrastructure</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 620 }}>
        {BULLETS.map(({ icon, text }, i) => {
          const s = spring({ frame: frame - 14 - i * 10, fps, config: { damping: 20, stiffness: 160 }, durationInFrames: 20 });
          return (
            <div key={text} style={{ opacity: interpolate(s, [0, 1], [0, 1], { easing: Easing.out(Easing.quad) }), transform: `translateX(${interpolate(s, [0, 1], [-28, 0], { easing: Easing.bezier(0.22, 1, 0.36, 1) })}px)`, display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#1e293b", border: "1.5px solid #334155", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
                {icon}
              </div>
              <span style={{ color: "#cbd5e1", fontSize: 18, fontFamily: DM_SANS }}>{text}</span>
            </div>
          );
        })}
      </div>

      <div style={{ opacity: interpolate(frame - 60, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), display: "flex", gap: 36, marginTop: 8 }}>
        {["partner.name.ai", "tech@mail.namekart.com"].map((c) => (
          <div key={c} style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 12, padding: "11px 22px", fontSize: 15, color: TEAL, fontFamily: "monospace" }}>{c}</div>
        ))}
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, height: 5, background: `linear-gradient(to right, ${TEAL}, ${VIOLET})`, width: `${interpolate(frame - 10, [0, 50], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}%` }} />
    </AbsoluteFill>
    </SceneWrapper>
  );
};
