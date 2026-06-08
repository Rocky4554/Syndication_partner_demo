import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DM_SANS } from "../fonts";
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
  const headerOp = interpolate(spring({ frame, fps, config: { damping: 24, stiffness: 180 } }), [0, 1], [0, 1], { easing: Easing.out(Easing.quad) });

  // ── Cursor calculation ──────────────────────────────────────────────────────
  // BrowserFrame at (30,30). Chrome bar: 47px. Page content y = 77.
  // Compact header (padding 14+29+14 = 57px) → y = 134.
  // Grid padding-top 20px → y = 154. Count line (20px + margin 16) = 36px → grid y = 190.
  //
  // 3-col grid: x=58 to x=1862 (width 1804), gap 18. Each col ≈ 589px.
  // Card center x: col0=352, col1=959, col2=1566.
  //
  // Simplified DomainCard with padding "22px 20px 18px", gap 12:
  //   Top pad=22. Domain name (22px × 1.2lh = ~27px). gap=12.
  //   MoR price (28px ×1=~28px). gap=12. marginTop=4.
  //     → "Buy Now" btn top = 190+22+27+12+28+12+4 = 295. Height=41px. Center y=316.
  //   Non-MoR info text (13px ×1.4lh ≈ ~18px). gap=12. marginTop=4.
  //     → "Pay w/ name.ai" top = 190+22+27+12+18+12+4 = 285. Height=39px. Center y=304.
  const cardCenterX = [352, 959, 1566];
  const cx = highlightIndex !== undefined ? (cardCenterX[highlightIndex] ?? 960) : 960;
  const btnY = isMor ? 316 : 304;

  const cursor = highlightIndex !== undefined
    ? [
        { frame: 0,  x: 960, y: 280 },
        { frame: 14, x: cx,  y: btnY - 50 },
        { frame: 26, x: cx,  y: btnY, click: true },
      ]
    : [];

  const subtitle = isMor
    ? highlightIndex !== undefined
      ? "Buyer selects fitpulse.ai at $2,499 — full price visible to MoR partners — clicking Buy Now"
      : "Partner's inventory shows name.ai domains as their own — fully white-labeled"
    : highlightIndex !== undefined
      ? "Buyer clicks Pay with name.ai — price hidden until the name.ai lander loads"
      : "Non-MoR results show domain names only — no prices shown on partner site";

  return (
    <SceneWrapper subtitle={subtitle} cursor={cursor}>
    <AbsoluteFill style={{ padding: 30 }}>
      <BrowserFrame url={`partner-app.com/${mode}`}>
        {/* Compact header */}
        <div style={{ borderBottom: "1px solid #e2e8f0", background: "#fff", padding: "14px 36px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 24, fontWeight: 800, color: "#0f172a", fontFamily: DM_SANS }}>
            Partner<span style={{ color: accentColor }}>App</span>
          </span>
          <div style={{ display: "flex", alignItems: "center", background: "#f8fafc", border: "1.5px solid #e2e8f0", borderRadius: 12, padding: "8px 18px", gap: 8, fontSize: 15, color: "#64748b" }}>
            🔍 <span>{query}</span>
          </div>
        </div>

        {/* Results grid */}
        <div style={{ padding: "20px 28px 24px" }}>
          <div style={{ fontSize: 14, color: "#94a3b8", marginBottom: 16, opacity: headerOp }}>
            {results.length} domain{results.length !== 1 ? "s" : ""} for "{query}"
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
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
    </AbsoluteFill>
    </SceneWrapper>
  );
};
