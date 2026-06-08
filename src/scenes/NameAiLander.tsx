import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Annotation } from "../components/Annotation";
import { BrowserFrame } from "../components/BrowserFrame";
import { SceneWrapper } from "../components/SceneWrapper";
import { TEAL } from "../data";

type Props = { domain: string; price: number };

export const NameAiLander: React.FC<Props> = ({ domain, price }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });
  const op = interpolate(enter, [0, 1], [0, 1]);
  const y  = interpolate(enter, [0, 1], [30, 0]);

  const parts = domain.split(".");
  const name = parts.slice(0, -1).join(".");
  const tld  = "." + parts[parts.length - 1];

  // Cursor moves to Buy Now and clicks
  const cursor = [
    { frame: 0,  x: 760, y: 400 },
    { frame: 20, x: 760, y: 580 },
    { frame: 35, x: 760, y: 580, click: true },
  ];

  return (
    <SceneWrapper subtitle="Buyer is redirected to name.ai with a signed partner token — price is now revealed and checkout is on name.ai" cursor={cursor}>
    <AbsoluteFill style={{ padding: 30 }}>
      <div style={{ width: "100%", height: "100%", opacity: op, transform: `translateY(${y}px)` }}>
        <BrowserFrame url={`name.ai/domains/${domain}?pt=eyJ...`}>
          <div style={{ borderBottom: "1px solid #ccfbf1", padding: "14px 36px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#fff" }}>
            <span style={{ fontSize: 26, fontWeight: 800, color: TEAL, fontFamily: "DM Sans, sans-serif" }}>name.ai</span>
            <div style={{ display: "flex", gap: 20, fontSize: 15, color: "#64748b" }}>
              {["Buy", "Sell", "Partners", "Sign in"].map((l) => <span key={l}>{l}</span>)}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "calc(100% - 62px)", gap: 22, padding: 40 }}>
            <div style={{ fontSize: 56, fontWeight: 800, color: "#0f172a", fontFamily: "DM Sans, sans-serif", textAlign: "center" }}>
              {name}<span style={{ color: TEAL }}>{tld}</span>
            </div>

            <div style={{ fontSize: 52, fontWeight: 800, color: "#0f172a", opacity: interpolate(spring({ frame: frame - 15, fps, config: { damping: 200 } }), [0, 1], [0, 1]) }}>
              ${price.toLocaleString()}
            </div>

            <div style={{ display: "flex", gap: 14, marginTop: 8 }}>
              <div style={{ background: TEAL, color: "#fff", borderRadius: 16, padding: "16px 44px", fontSize: 20, fontWeight: 700, boxShadow: `0 4px 24px ${TEAL}44`, opacity: interpolate(spring({ frame: frame - 20, fps, config: { damping: 200 } }), [0, 1], [0, 1]) }}>
                Buy Now
              </div>
              <div style={{ border: `2px solid ${TEAL}`, color: TEAL, borderRadius: 16, padding: "16px 32px", fontSize: 20, fontWeight: 700, opacity: interpolate(spring({ frame: frame - 22, fps, config: { damping: 200 } }), [0, 1], [0, 1]) }}>
                Make Offer
              </div>
            </div>

            <div style={{ fontSize: 14, color: "#94a3b8", marginTop: 4 }}>Powered by name.ai · Secure checkout</div>

            <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 10, padding: "8px 18px", fontSize: 14, color: "#15803d", display: "flex", alignItems: "center", gap: 8, opacity: interpolate(frame - 30, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
              🔗 Referred by DomainBazaar
            </div>
          </div>
        </BrowserFrame>
      </div>

      <Annotation text="Signed ?pt= token carries partner attribution — price revealed only on name.ai's page" delay={25} />
    </AbsoluteFill>
    </SceneWrapper>
  );
};
