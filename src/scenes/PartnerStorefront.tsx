import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DM_SANS } from "../fonts";
import { BrowserFrame } from "../components/BrowserFrame";
import { SceneWrapper } from "../components/SceneWrapper";
import { TypewriterText } from "../components/TypewriterText";
import { TEAL, VIOLET } from "../data";

type Props = {
  mode: "mor" | "non-mor";
  searchQuery: string;
};

export const PartnerStorefront: React.FC<Props> = ({ mode, searchQuery }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const frameEnter = spring({ frame, fps, config: { damping: 24, stiffness: 180 }, durationInFrames: 22 });
  const frameY  = interpolate(frameEnter, [0, 1], [60, 0], { easing: Easing.bezier(0.22, 1, 0.36, 1) });
  const frameOp = interpolate(frameEnter, [0, 1], [0, 1], { easing: Easing.out(Easing.quad) });

  const isMor = mode === "mor";
  const accentColor = isMor ? VIOLET : "#f59e0b";
  const badgeBg    = isMor ? "#dcfce7" : "#fef3c7";
  const badgeColor = isMor ? "#15803d" : "#92400e";
  const badgeLabel = isMor ? "MoR partner" : "non-MoR partner";

  // Cursor position math (1920×1080 video):
  // Outer padding: 30px. BrowserFrame chrome bar (padding 10+27+10 = 47px).
  // Header (padding 18+31+18 = 67px). Hero padding-top 50px.
  // h1 (42 × 1.2lh = 50px + margin 10 = 60px). p (18 × 1.4lh = 25px + margin 36 = 61px).
  // Search box top y = 30+47+67+50+60+61 = 315. Box height 60px → center y = 345.
  // Search box: maxWidth 700 centered in 1860px → left x=610, right x=1310.
  // Search button (~145px wide): center x = (1165+1310)/2 ≈ 1238.
  const typingStart = 22;
  const typingEnd   = typingStart + Math.ceil(searchQuery.length / 0.8);
  const cursor = [
    { frame: 0,              x: 960,  y: 200 },
    { frame: 14,             x: 730,  y: 345 },  // move to input
    { frame: 18,             x: 730,  y: 345, click: true },  // click to focus
    { frame: typingEnd + 8,  x: 1238, y: 345 },  // move to Search button
    { frame: typingEnd + 14, x: 1238, y: 345, click: true },
  ];

  const subtitle = isMor
    ? "The buyer visits the partner storefront — a white-labeled store powered by name.ai search"
    : "Non-MoR partner: buyer searches on partner storefront, pays on name.ai — partner earns commission";

  return (
    <SceneWrapper subtitle={subtitle} cursor={cursor}>
    <AbsoluteFill style={{ padding: 30 }}>
      <div style={{ width: "100%", height: "100%", opacity: frameOp, transform: `translateY(${frameY}px)` }}>
        <BrowserFrame url={`partner-app.com/${mode}`}>
          {/* Header */}
          <div style={{ borderBottom: "1px solid #e2e8f0", background: "rgba(255,255,255,0.95)", padding: "18px 36px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 26, fontWeight: 800, color: "#0f172a", fontFamily: DM_SANS }}>
                Partner<span style={{ color: accentColor }}>App</span>
              </span>
              <span style={{ background: badgeBg, color: badgeColor, fontSize: 12, fontWeight: 700, borderRadius: 20, padding: "4px 12px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                {badgeLabel}
              </span>
            </div>
            <div style={{ display: "flex", gap: 24, fontSize: 15, fontWeight: 600, color: "#64748b" }}>
              {["MoR", "Non-MoR", "API Console"].map((l) => (
                <span key={l} style={{ color: l === (isMor ? "MoR" : "Non-MoR") ? accentColor : "#64748b" }}>{l}</span>
              ))}
            </div>
          </div>

          {/* Hero */}
          <div style={{ padding: "50px 80px 30px", textAlign: "center" }}>
            <h1 style={{ fontSize: 42, fontWeight: 800, color: "#0f172a", fontFamily: DM_SANS, margin: 0, marginBottom: 10 }}>
              {isMor ? "Partner App (Merchant of Record)" : "Find your perfect domain"}
            </h1>
            <p style={{ fontSize: 18, color: "#64748b", margin: 0, marginBottom: 36 }}>
              {isMor
                ? "We don't collect payment — buyers Pay with name.ai and we earn our cut at settlement."
                : "Search premium domains — powered by name.ai search."}
            </p>

            {/* Search box */}
            <div style={{ maxWidth: 700, margin: "0 auto", display: "flex", borderRadius: 18, overflow: "hidden", boxShadow: "0 4px 24px rgba(124,58,237,0.18)", border: "2px solid #c4b5fd" }}>
              <div style={{ flex: 1, padding: "18px 24px", fontSize: 20, color: "#0f172a", background: "#fff", display: "flex", alignItems: "center" }}>
                <TypewriterText text={searchQuery} startFrame={typingStart} charsPerFrame={0.8} style={{ color: "#0f172a" }} />
                {frame >= typingStart && frame < typingEnd + 6 && (
                  <span style={{ display: "inline-block", width: 2, height: 22, background: accentColor, marginLeft: 3, opacity: Math.floor(frame / 7) % 2 === 0 ? 1 : 0 }} />
                )}
              </div>
              <div style={{ background: VIOLET, color: "#fff", padding: "18px 40px", fontSize: 18, fontWeight: 700, display: "flex", alignItems: "center" }}>
                Search
              </div>
            </div>
          </div>
        </BrowserFrame>
      </div>
    </AbsoluteFill>
    </SceneWrapper>
  );
};
