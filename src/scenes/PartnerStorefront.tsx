import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Annotation } from "../components/Annotation";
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

  const frameEnter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });
  const frameY = interpolate(frameEnter, [0, 1], [60, 0]);
  const frameOp = interpolate(frameEnter, [0, 1], [0, 1]);

  const isMor = mode === "mor";
  const accentColor = isMor ? VIOLET : "#f59e0b";
  const badgeBg    = isMor ? "#dcfce7" : "#fef3c7";
  const badgeColor = isMor ? "#15803d" : "#92400e";
  const badgeLabel = isMor ? "MoR partner" : "non-MoR partner";

  // Cursor: idle → move to search box → type → move to Search button → click
  const cursor = [
    { frame: 0,  x: 800, y: 300 },
    { frame: 15, x: 660, y: 448 },
    { frame: 25, x: 660, y: 448 },
    { frame: 90, x: 1060, y: 448, click: true },
  ];

  const subtitle = isMor
    ? "The buyer visits DomainBazaar — a white-labeled domain store secretly powered by name.ai search"
    : "Non-MoR partner: buyer searches on DomainBazaar but pays on name.ai — partner earns a commission";

  return (
    <SceneWrapper subtitle={subtitle} cursor={cursor}>
    <AbsoluteFill style={{ padding: 30 }}>
      <div style={{ width: "100%", height: "100%", opacity: frameOp, transform: `translateY(${frameY}px)` }}>
        <BrowserFrame url={`domainbazaar.com/${mode}`}>
          {/* Header */}
          <div style={{ borderBottom: "1px solid #e2e8f0", background: "rgba(255,255,255,0.95)", padding: "18px 36px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 26, fontWeight: 800, color: "#0f172a", fontFamily: "DM Sans, sans-serif" }}>
                Domain<span style={{ color: accentColor }}>Bazaar</span>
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
            <h1 style={{ fontSize: 42, fontWeight: 800, color: "#0f172a", fontFamily: "DM Sans, sans-serif", margin: 0, marginBottom: 10 }}>
              {isMor ? "DomainBazaar (Merchant of Record)" : "Find your perfect domain"}
            </h1>
            <p style={{ fontSize: 18, color: "#64748b", margin: 0, marginBottom: 36 }}>
              {isMor ? "Buy Now charges you on our Stripe; or Pay with name.ai." : "Search premium domains — powered by name.ai search."}
            </p>

            {/* Search box */}
            <div style={{ maxWidth: 700, margin: "0 auto", display: "flex", borderRadius: 18, overflow: "hidden", boxShadow: "0 4px 24px rgba(124,58,237,0.18)", border: "2px solid #c4b5fd" }}>
              <div style={{ flex: 1, padding: "18px 24px", fontSize: 20, color: "#0f172a", background: "#fff", display: "flex", alignItems: "center" }}>
                <TypewriterText text={searchQuery} startFrame={30} charsPerFrame={1.2} style={{ color: "#0f172a" }} />
                {frame >= 30 && frame < 30 + searchQuery.length / 1.2 + 10 && (
                  <span style={{ display: "inline-block", width: 2, height: 22, background: accentColor, marginLeft: 3, opacity: Math.floor(frame / 8) % 2 === 0 ? 1 : 0 }} />
                )}
              </div>
              <div style={{ background: VIOLET, color: "#fff", padding: "18px 40px", fontSize: 18, fontWeight: 700, display: "flex", alignItems: "center" }}>
                Search
              </div>
            </div>
          </div>
        </BrowserFrame>
      </div>

      <Annotation
        text={isMor ? "User searches on DomainBazaar — name.ai is never visible" : "Non-MoR: no prices shown here — buyer redirected to name.ai to pay"}
        delay={40}
      />
    </AbsoluteFill>
    </SceneWrapper>
  );
};
