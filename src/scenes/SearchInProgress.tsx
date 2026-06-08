import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DM_SANS } from "../fonts";
import { BrowserFrame } from "../components/BrowserFrame";
import { SceneWrapper } from "../components/SceneWrapper";
import { TEAL, VIOLET } from "../data";

type Props = { mode: "mor" | "non-mor"; query: string };

const SKELETONS = [0, 1, 2];

export const SearchInProgress: React.FC<Props> = ({ mode, query }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isMor = mode === "mor";
  const accentColor = isMor ? VIOLET : "#f59e0b";

  const spinAngle = (frame * 8) % 360;
  const RESULTS_AT = 68;

  const skeletonOp = interpolate(frame - RESULTS_AT, [0, 12], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const doneOp     = interpolate(frame - RESULTS_AT, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const pageEnter = spring({ frame, fps, config: { damping: 24, stiffness: 180 }, durationInFrames: 20 });

  return (
    <SceneWrapper subtitle="name.ai searches 50,000+ premium domains — hybrid semantic + keyword ranking in under 2 seconds">
    <AbsoluteFill style={{ padding: 30 }}>
      <div style={{ width: "100%", height: "100%", opacity: interpolate(pageEnter, [0, 1], [0, 1], { easing: Easing.out(Easing.quad) }), transform: `translateY(${interpolate(pageEnter, [0, 1], [40, 0], { easing: Easing.bezier(0.22, 1, 0.36, 1) })}px)` }}>
        <BrowserFrame url={`partner-app.com/${mode}`}>
          {/* Compact header */}
          <div style={{ borderBottom: "1px solid #e2e8f0", background: "#fff", padding: "14px 36px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 24, fontWeight: 800, color: "#0f172a", fontFamily: DM_SANS }}>
              Partner<span style={{ color: accentColor }}>App</span>
            </span>
            <div style={{ opacity: doneOp, background: "#f0fdf4", border: "1.5px solid #bbf7d0", borderRadius: 20, padding: "6px 16px", display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 13 }}>✓</span>
              <span style={{ color: "#15803d", fontSize: 13, fontWeight: 700 }}>Results ready</span>
            </div>
          </div>

          {/* Search bar */}
          <div style={{ padding: "32px 80px 24px" }}>
            <div style={{ maxWidth: 700, margin: "0 auto", display: "flex", borderRadius: 18, overflow: "hidden", border: `2px solid ${accentColor}`, boxShadow: `0 0 0 4px ${accentColor}18` }}>
              <div style={{ flex: 1, padding: "18px 24px", fontSize: 20, color: "#0f172a", background: "#fff" }}>{query}</div>
              <div style={{ background: accentColor, color: "#fff", padding: "18px 36px", fontSize: 16, fontWeight: 700, display: "flex", alignItems: "center", gap: 10 }}>
                <svg style={{ transform: `rotate(${spinAngle}deg)`, width: 20, height: 20, opacity: skeletonOp }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                  <circle cx="12" cy="12" r="10" strokeOpacity={0.25} />
                  <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                </svg>
                {frame < RESULTS_AT ? "Searching…" : "Found!"}
              </div>
            </div>
          </div>

          {/* Skeleton cards */}
          <div style={{ padding: "0 36px 28px" }}>
            <div style={{ fontSize: 14, color: "#94a3b8", marginBottom: 16 }}>
              {frame < RESULTS_AT ? `Ranking results for "${query}"…` : `Results for "${query}"`}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
              {SKELETONS.map((i) => {
                const pulse = 0.4 + 0.18 * Math.sin((frame + i * 18) * 0.14);
                const cardOp = interpolate(frame - i * 8, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) * (frame < RESULTS_AT ? 1 : skeletonOp + 0.15);
                return (
                  <div key={i} style={{ opacity: cardOp, borderRadius: 16, border: "1.5px solid #e2e8f0", padding: "22px 20px 18px", background: "#f8fafc", display: "flex", flexDirection: "column", gap: 12 }}>
                    <div style={{ height: 10, borderRadius: 6, background: `rgba(148,163,184,${pulse})`, width: "55%" }} />
                    <div style={{ height: 24, borderRadius: 8, background: `rgba(148,163,184,${pulse * 0.85})`, width: "75%" }} />
                    <div style={{ height: 14, borderRadius: 6, background: `rgba(148,163,184,${pulse * 0.6})`, width: "65%" }} />
                    <div style={{ height: 36, borderRadius: 10, background: `rgba(148,163,184,${pulse * 0.5})` }} />
                  </div>
                );
              })}
            </div>
          </div>
        </BrowserFrame>
      </div>
    </AbsoluteFill>
    </SceneWrapper>
  );
};
