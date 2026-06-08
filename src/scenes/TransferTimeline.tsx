import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DM_SANS } from "../fonts";
import { SceneWrapper } from "../components/SceneWrapper";
import { TEAL, TRANSFER_MILESTONES } from "../data";

export const TransferTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progressSpring = spring({ frame: frame - 10, fps, config: { damping: 200 }, durationInFrames: 60 });
  const progress = interpolate(progressSpring, [0, 1], [0, 100], { extrapolateRight: "clamp" });
  const icons = ["📋", "🔄", "✅"];

  return (
    <SceneWrapper subtitle="Domain transfer begins within 24 hours of confirmed payment and completes within 24–48 business hours — guaranteed">
    <AbsoluteFill style={{ background: `linear-gradient(135deg, rgba(15,23,42,0.85) 0%, rgba(30,41,59,0.85) 100%)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 80 }}>
      <div style={{ color: "#f1f5f9", fontSize: 36, fontWeight: 800, fontFamily: DM_SANS, marginBottom: 10, opacity: interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" }) }}>
        Domain Transfer Process
      </div>
      <div style={{ color: "#64748b", fontSize: 18, marginBottom: 72, opacity: interpolate(frame, [5, 18], [0, 1], { extrapolateRight: "clamp" }) }}>
        Guaranteed within <strong style={{ color: TEAL }}>24–48 business hours</strong>
      </div>

      <div style={{ width: "100%", maxWidth: 1000, position: "relative" }}>
        {/* Track */}
        <div style={{ position: "absolute", top: 34, left: "8%", right: "8%", height: 5, background: "#1e293b", borderRadius: 3 }} />
        {/* Fill */}
        <div style={{ position: "absolute", top: 34, left: "8%", width: `${progress * 0.84}%`, height: 5, background: `linear-gradient(to right, ${TEAL}, #22d3ee)`, borderRadius: 3, boxShadow: `0 0 16px ${TEAL}88` }} />

        <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
          {TRANSFER_MILESTONES.map((m, i) => {
            const threshold = i / (TRANSFER_MILESTONES.length - 1);
            const lit = progress / 100 >= threshold;
            const dotEnter = spring({ frame: frame - 10 - i * 12, fps, config: { damping: 15, stiffness: 200 } });
            return (
              <div key={m.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, flex: 1, transform: `scale(${interpolate(dotEnter, [0, 1], [0.7, 1])})`, opacity: interpolate(dotEnter, [0, 0.5], [0, 1], { extrapolateRight: "clamp" }) }}>
                <div style={{ width: 68, height: 68, borderRadius: "50%", background: lit ? TEAL : "#1e293b", border: `3px solid ${lit ? TEAL : "#334155"}`, boxShadow: lit ? `0 0 24px ${TEAL}66` : "none", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, zIndex: 1, position: "relative" }}>
                  {icons[i]}
                </div>
                <div style={{ background: lit ? TEAL : "#334155", color: lit ? "#fff" : "#94a3b8", borderRadius: 20, padding: "5px 16px", fontSize: 15, fontWeight: 700 }}>
                  {m.time}
                </div>
                <div style={{ color: lit ? "#f1f5f9" : "#64748b", fontSize: 17, fontWeight: 700, textAlign: "center", fontFamily: DM_SANS }}>
                  {m.label}
                </div>
                <div style={{ color: "#475569", fontSize: 14, textAlign: "center", lineHeight: 1.5, whiteSpace: "pre-line" }}>
                  {m.sublabel}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ marginTop: 60, color: "#475569", fontSize: 16, textAlign: "center", opacity: interpolate(frame - 50, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        Partners track transfer status in real time via API:&nbsp;
        <code style={{ color: "#7c3aed", fontSize: 14 }}>GET /v1/orders/{"{id}"}</code>
      </div>
    </AbsoluteFill>
    </SceneWrapper>
  );
};
