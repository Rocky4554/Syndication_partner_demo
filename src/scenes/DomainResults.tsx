import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Annotation } from "../components/Annotation";
import { BrowserFrame } from "../components/BrowserFrame";
import { DomainCard } from "../components/DomainCard";
import { SceneWrapper } from "../components/SceneWrapper";
import { MOR_RESULTS, NON_MOR_RESULTS, VIOLET } from "../data";

type Props = { mode: "mor" | "non-mor"; query: string; highlightIndex?: number };

export const DomainResults: React.FC<Props> = ({ mode, query, highlightIndex }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isMor = mode === "mor";
  const results = isMor ? MOR_RESULTS : NON_MOR_RESULTS.map((r) => ({ ...r, makeOffer: false }));
  const accentColor = isMor ? VIOLET : "#f59e0b";
  const headerOp = interpolate(spring({ frame, fps, config: { damping: 200 } }), [0, 1], [0, 1]);

  // Cursor moves to the highlighted card and clicks "Buy Now" / "Pay with name.ai"
  const cursor = highlightIndex !== undefined
    ? [
        { frame: 0,  x: 960, y: 400 },
        { frame: 12, x: isMor ? 430 : 430, y: 590 },
        { frame: 25, x: isMor ? 430 : 430, y: 670, click: true },
      ]
    : [];

  const subtitle = isMor
    ? highlightIndex !== undefined
      ? `Buyer selects fitpulse.ai at $2,499 — full price is visible to MoR partners — clicking Buy Now`
      : "name.ai's inventory appears as DomainBazaar's own results — fully white-labeled, buyer never sees name.ai"
    : "Non-MoR partner results show domain names only — no prices. Buyer clicks Pay with name.ai to see price and checkout";

  return (
    <SceneWrapper subtitle={subtitle} cursor={cursor}>
    <AbsoluteFill style={{ padding: 30 }}>
      <BrowserFrame url={`domainbazaar.com/${mode}`}>
        {/* Compact header */}
        <div style={{ borderBottom: "1px solid #e2e8f0", background: "#fff", padding: "14px 36px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 24, fontWeight: 800, color: "#0f172a", fontFamily: "DM Sans, sans-serif" }}>
            Domain<span style={{ color: accentColor }}>Bazaar</span>
          </span>
          <div style={{ display: "flex", alignItems: "center", background: "#f8fafc", border: "1.5px solid #e2e8f0", borderRadius: 12, padding: "8px 18px", gap: 8, fontSize: 15, color: "#64748b" }}>
            🔍 <span>{query}</span>
          </div>
        </div>

        {/* Results */}
        <div style={{ padding: "20px 28px 24px" }}>
          <div style={{ fontSize: 14, color: "#94a3b8", marginBottom: 16, opacity: headerOp }}>
            {results.length} domain{results.length !== 1 ? "s" : ""} for "{query}"
          </div>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${isMor ? 3 : 3}, 1fr)`, gap: 16 }}>
            {results.map((r, i) => (
              <DomainCard
                key={r.domain}
                domain={r.domain}
                price={r.price}
                makeOffer={r.makeOffer}
                mode={mode}
                index={i}
                highlight={highlightIndex === i}
              />
            ))}
          </div>
        </div>
      </BrowserFrame>

      <Annotation
        text={isMor ? "Results are name.ai's inventory — served white-labeled as DomainBazaar's own" : "Non-MoR: prices hidden — buyer sent to name.ai to complete purchase"}
        delay={20}
      />
    </AbsoluteFill>
    </SceneWrapper>
  );
};
