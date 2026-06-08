import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame } from "../components/BrowserFrame";
import { SceneWrapper } from "../components/SceneWrapper";
import { TEAL, VIOLET } from "../data";

type Props = { domain: string; orderId: string; branding: "partner" | "nameai" };

export const SuccessScreen: React.FC<Props> = ({ domain, orderId, branding }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isPartner = branding === "partner";
  const accentColor = isPartner ? VIOLET : TEAL;
  const url = isPartner ? "domainbazaar.com/success" : "name.ai/success";

  const checkScale = spring({ frame: frame - 5, fps, config: { damping: 12, stiffness: 180 } });
  const textOp = interpolate(spring({ frame: frame - 18, fps, config: { damping: 200 } }), [0, 1], [0, 1]);
  const textY  = interpolate(spring({ frame: frame - 18, fps, config: { damping: 200 } }), [0, 1], [16, 0]);

  const subtitle = isPartner
    ? "Payment confirmed! DomainBazaar notifies name.ai via signed API — transfer process starts immediately"
    : "Purchase confirmed on name.ai — partner attribution is automatically recorded, commission is accrued";

  return (
    <SceneWrapper subtitle={subtitle}>
    <AbsoluteFill style={{ padding: 30 }}>
      <BrowserFrame url={url}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", background: `linear-gradient(to bottom, ${accentColor}08, #ffffff)` }}>
          <div style={{ background: "#fff", borderRadius: 28, boxShadow: "0 8px 48px rgba(0,0,0,0.12)", padding: "52px 64px", textAlign: "center", maxWidth: 500 }}>
            {/* Checkmark */}
            <div style={{ width: 88, height: 88, borderRadius: "50%", background: "#dcfce7", margin: "0 auto 24px", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${interpolate(checkScale, [0, 1], [0, 1])})` }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <div style={{ opacity: textOp, transform: `translateY(${textY}px)` }}>
              <h2 style={{ fontSize: 32, fontWeight: 800, color: "#0f172a", margin: "0 0 12px", fontFamily: "DM Sans, sans-serif" }}>
                Payment successful 🎉
              </h2>
              <p style={{ fontSize: 18, color: "#475569", margin: "0 0 8px" }}>
                You now own <span style={{ fontWeight: 700, color: accentColor }}>{domain}</span>
              </p>
              <p style={{ fontSize: 13, color: "#94a3b8", fontFamily: "monospace" }}>
                Order {orderId} · domain delivery in progress
              </p>
              <div style={{ marginTop: 28, background: accentColor, color: "#fff", borderRadius: 14, padding: "13px 28px", fontSize: 16, fontWeight: 700, display: "inline-block" }}>
                Back to search
              </div>
            </div>
          </div>
        </div>
      </BrowserFrame>
    </AbsoluteFill>
    </SceneWrapper>
  );
};
