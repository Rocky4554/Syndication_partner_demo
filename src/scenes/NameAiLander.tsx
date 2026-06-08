import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DM_SANS } from "../fonts";
import { BrowserFrame } from "../components/BrowserFrame";
import { SceneWrapper } from "../components/SceneWrapper";
import { TEAL, VIOLET } from "../data";

type Props = { domain: string; price: number };

// Deterministic aurora blob colors/sizes (no Math.random)
const BLOBS = [
  { baseX: 18, baseY: 22, rx: 360, ry: 280, color: "#0d9488", speed: 0.011, phase: 0 },
  { baseX: 55, baseY: 60, rx: 440, ry: 320, color: "#7c3aed", speed: 0.008, phase: 1.2 },
  { baseX: 75, baseY: 30, rx: 300, ry: 240, color: "#2563eb", speed: 0.013, phase: 2.4 },
];

export const NameAiLander: React.FC<Props> = ({ domain, price }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 24, stiffness: 180 }, durationInFrames: 22 });

  const parts = domain.split(".");
  const base  = parts.slice(0, -1).join(".");
  const ext   = "." + parts[parts.length - 1];

  // Staggered reveal springs for left column
  const eyebrowEnter = spring({ frame: frame - 5,  fps, config: { damping: 26, stiffness: 180 } });
  const titleEnter   = spring({ frame: frame - 15, fps, config: { damping: 14, stiffness: 80 } });
  const cardEnter    = spring({ frame: frame - 25, fps, config: { damping: 14, stiffness: 70 } });

  // Buy Now spring — subtle scale pulse once it arrives
  const btnEnter = spring({ frame: frame - 30, fps, config: { damping: 15, stiffness: 200 } });
  const btnScale = interpolate(btnEnter, [0, 0.5, 1], [1, 0.94, 1.02]);

  // Cursor: start center, move to Buy Now button, click.
  // BrowserFrame: outer pad 30, chrome bar 47, name.ai nav ≈ 56px → content y = 133.
  // Page has px-12=48px left pad → content left = 78.
  // Two-column: right col occupies roughly x=1200 to x=1842.
  // OfferCard max-width 440px, right-aligned → card left ≈ 1402, center x ≈ 1622.
  // Card is vertically centered in 887px space (1020-47-56-30 trust strip).
  // Card height ≈ 490px → card top ≈ 133+56+(887-490)/2 = 386.
  // Buy Now: padding-top 32 + eyebrow(20) + price-row(56) + btn = 386+32+20+56 = 494. Center y ≈ 518.
  const cursor = [
    { frame: 0,  x: 960,  y: 400 },
    { frame: 20, x: 1622, y: 518 },
    { frame: 30, x: 1622, y: 518, click: true },
  ];

  const subtitle = "Buyer lands on name.ai with a signed partner token — price is revealed, checkout is handled by name.ai";

  return (
    <SceneWrapper subtitle={subtitle} cursor={cursor}>
    <AbsoluteFill style={{ padding: 30 }}>
      <div style={{ width: "100%", height: "100%", opacity: interpolate(enter, [0, 1], [0, 1], { easing: Easing.out(Easing.quad) }) }}>
        <BrowserFrame url={`name.ai/domains/${domain}?pt=eyJ...`}>
          <div style={{ width: "100%", height: "100%", background: "#0A0B1E", position: "relative", overflow: "hidden", fontFamily: DM_SANS }}>

            {/* ── Aurora background blobs ── */}
            {BLOBS.map((b, i) => {
              const bx = b.baseX + 12 * Math.sin(frame * b.speed + b.phase);
              const by = b.baseY + 10 * Math.cos(frame * b.speed * 0.7 + b.phase);
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: `${bx}%`, top: `${by}%`,
                    width: b.rx, height: b.ry,
                    borderRadius: "50%",
                    background: b.color,
                    opacity: 0.13,
                    filter: "blur(80px)",
                    transform: "translate(-50%, -50%)",
                    pointerEvents: "none",
                  }}
                />
              );
            })}

            {/* ── name.ai nav ── */}
            <div style={{ position: "relative", zIndex: 10, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 48px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#fff", letterSpacing: "-0.02em" }}>
                name<span style={{ color: "#ef4444" }}>.ai</span>
              </div>
              <div style={{ display: "flex", gap: 28, fontSize: 14, color: "rgba(255,255,255,0.5)" }}>
                {["Buy", "Sell", "Partners", "Sign in"].map((l) => <span key={l}>{l}</span>)}
              </div>
            </div>

            {/* ── Main two-column content ── */}
            <div style={{
              position: "relative", zIndex: 10,
              display: "grid",
              gridTemplateColumns: "1.65fr 1fr",
              gap: 64,
              alignItems: "center",
              padding: "40px 48px",
              height: "calc(100% - 56px - 56px)",
            }}>

              {/* LEFT: domain headline + why-strong */}
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {/* "Domain for sale" eyebrow */}
                <div style={{
                  opacity: interpolate(eyebrowEnter, [0, 1], [0, 1]),
                  transform: `translateY(${interpolate(eyebrowEnter, [0, 1], [-10, 0], { easing: Easing.bezier(0.22, 1, 0.36, 1) })}px)`,
                  fontSize: 16, fontWeight: 600, color: "rgba(255,255,255,0.45)",
                  letterSpacing: "0.01em",
                }}>
                  Domain for sale
                </div>

                {/* Domain name — big white */}
                <div style={{
                  opacity: interpolate(titleEnter, [0, 1], [0, 1]),
                  transform: `translateY(${interpolate(titleEnter, [0, 1], [20, 0], { easing: Easing.bezier(0.22, 1, 0.36, 1) })}px)`,
                  fontSize: domain.length > 14 ? 56 : 72,
                  fontWeight: 800,
                  color: "#ffffff",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                }}>
                  {base}<span style={{ color: TEAL }}>{ext}</span>
                </div>

                {/* "Why it's strong" glass card */}
                <div style={{
                  opacity: interpolate(cardEnter, [0, 1], [0, 1]),
                  transform: `translateY(${interpolate(cardEnter, [0, 1], [16, 0])}px)`,
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 16,
                  padding: "20px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  maxWidth: 480,
                  backdropFilter: "blur(8px)",
                }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                    Why it's strong
                  </div>
                  {["Short, memorable, no hyphens", "Premium .ai extension — fastest-growing TLD", "Instant transfer · Escrow-secured"].map((point, i) => {
                    const pOp = interpolate(frame - (30 + i * 8), [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                    return (
                      <div key={point} style={{ opacity: pOp, display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: TEAL, flexShrink: 0 }} />
                        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.65)" }}>{point}</span>
                      </div>
                    );
                  })}
                </div>

                {/* "Listed with name.ai" */}
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.35)" }}>
                  Listed with <span style={{ color: "rgba(255,255,255,0.65)", fontWeight: 600 }}>name<span style={{ color: "#ef4444" }}>.ai</span></span>
                </div>
              </div>

              {/* RIGHT: white OfferCard */}
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <div style={{
                  opacity: interpolate(cardEnter, [0, 1], [0, 1]),
                  transform: `translateY(${interpolate(cardEnter, [0, 1], [16, 0])}px)`,
                  width: "100%", maxWidth: 440,
                  background: "#ffffff",
                  borderRadius: 20,
                  padding: "32px 28px",
                  boxShadow: "0 30px 80px -20px rgba(0,0,0,0.6), 0 0 100px -30px rgba(139,92,246,0.5)",
                  display: "flex", flexDirection: "column", gap: 0,
                  color: "#0f172a",
                }}>
                  {/* "Get this domain" label */}
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#64748b", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                    Get this domain
                  </div>

                  {/* Buy-it-now price */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 14 }}>
                    <span style={{ fontSize: 14, fontWeight: 500, color: "#64748b" }}>Buy it now</span>
                    <span style={{ fontSize: 26, fontWeight: 800, color: "#0f172a" }}>${price.toLocaleString()}</span>
                  </div>

                  {/* Buy Now button */}
                  <div style={{
                    marginTop: 14,
                    transform: `scale(${btnScale})`,
                    background: "linear-gradient(135deg, #0d9488 0%, #0f766e 100%)",
                    color: "#fff",
                    borderRadius: 12,
                    padding: "14px 0",
                    textAlign: "center",
                    fontSize: 15,
                    fontWeight: 700,
                    boxShadow: "0 8px 24px -6px rgba(13,148,136,0.45)",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                  }}>
                    🛒 Buy Now
                  </div>

                  {/* Divider */}
                  <div style={{ height: 1, background: "#e2e8f0", margin: "20px 0" }} />

                  {/* Make offer */}
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#0f172a", marginBottom: 10 }}>Make offer</div>
                  <div style={{ border: "2px solid #e2e8f0", borderRadius: 10, padding: "12px 16px", display: "flex", alignItems: "center", gap: 4, background: "#f8fafc" }}>
                    <span style={{ fontSize: 28, fontWeight: 300, color: "#94a3b8" }}>$</span>
                    <span style={{ fontSize: 28, fontWeight: 600, color: "#cbd5e1" }}>10,000</span>
                  </div>

                  {/* Divider */}
                  <div style={{ height: 1, background: "#e2e8f0", margin: "16px 0" }} />

                  {/* Payment methods */}
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#64748b", marginBottom: 8 }}>Payment methods</div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {[{ label: "VISA", bg: "#fff" }, { label: "MC", bg: "#fff", isMC: true }, { label: "AMEX", bg: "#fff" }].map(({ label, isMC }) => (
                      <div key={label} style={{ height: 28, width: 44, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: "#0f172a" }}>
                        {isMC ? (
                          <svg viewBox="0 0 32 20" style={{ width: 24 }}>
                            <circle cx="12" cy="10" r="6" fill="#EB001B" />
                            <circle cx="20" cy="10" r="6" fill="#F79E1B" opacity="0.9" />
                          </svg>
                        ) : label}
                      </div>
                    ))}
                    <div style={{ height: 28, background: "#ede9fe", border: "1px solid #c4b5fd", borderRadius: 6, padding: "0 8px", display: "flex", alignItems: "center", gap: 4, fontSize: 10, fontWeight: 800, color: VIOLET, letterSpacing: "0.06em" }}>
                      🔒 Escrow
                    </div>
                  </div>

                  {/* Submit offer button */}
                  <div style={{
                    marginTop: 16,
                    background: "linear-gradient(135deg, #a5a1f5 0%, #8b85f0 50%, #7c6fe8 100%)",
                    color: "#fff",
                    borderRadius: 40,
                    height: 52,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 15, fontWeight: 600,
                    boxShadow: "0 10px 30px -8px rgba(124,111,232,0.5)",
                  }}>
                    Submit your offer →
                  </div>

                  {/* Trust */}
                  <div style={{ marginTop: 10, textAlign: "center", fontSize: 12, color: "#94a3b8" }}>
                    Secured by <span style={{ fontWeight: 700, color: "#475569" }}>Escrow.com</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Trust strip ── */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 10,
              display: "flex", justifyContent: "center", gap: 32,
              padding: "12px 48px",
              borderTop: "1px solid rgba(255,255,255,0.07)",
              opacity: interpolate(frame - 35, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}>
              {["🔒 Secure transfer", "⚡ Delivered in 24–48h", "✅ Escrow protection", "🔗 Referred by partner"].map((t) => (
                <span key={t} style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", fontWeight: 500 }}>{t}</span>
              ))}
            </div>

          </div>
        </BrowserFrame>
      </div>
    </AbsoluteFill>
    </SceneWrapper>
  );
};
