import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DM_SANS } from "../fonts";
import { BrowserFrame } from "../components/BrowserFrame";
import { SceneWrapper } from "../components/SceneWrapper";
import { TypewriterText } from "../components/TypewriterText";
import { TEAL, VIOLET } from "../data";

type Props = { branding: "partner" | "nameai"; domain: string; price: number };

const CARD_NUMBER = "4242 4242 4242 4242";
const EXPIRY = "12/28";
const CVC = "123";

export const StripeCheckout: React.FC<Props> = ({ branding, domain, price }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const panelEnter = spring({ frame, fps, config: { damping: 20, stiffness: 160 }, durationInFrames: 20 });
  const op = interpolate(panelEnter, [0, 1], [0, 1], { easing: Easing.out(Easing.quad) });
  const y  = interpolate(panelEnter, [0, 1], [30, 0], { easing: Easing.bezier(0.22, 1, 0.36, 1) });

  const isPartner = branding === "partner";
  const accentColor = isPartner ? VIOLET : TEAL;
  const brandName = isPartner ? "PartnerApp" : "name.ai";
  const url = isPartner ? "checkout.stripe.com/pay/…" : "buy.name.ai/checkout/…";

  // Typing start frames for each field
  const cardStart   = 20;
  const expiryStart = cardStart + Math.ceil(CARD_NUMBER.length / 1.8) + 10;
  const cvcStart    = expiryStart + Math.ceil(EXPIRY.length / 1.8) + 10;
  const btnFrame    = cvcStart + Math.ceil(CVC.length / 1.8) + 6;

  const btnScale = spring({ frame: frame - btnFrame, fps, config: { damping: 15, stiffness: 200 } });
  const btnS = interpolate(btnScale, [0, 0.5, 1], [1, 0.95, 1.03]);

  // Cursor waypoints:
  // Form is centered in BrowserFrame content (1860×978).
  // Form width 480px centered at x=960. Input fields inset 48px: input center x≈960.
  // Form height ≈580px. Form top ≈ 30+42+(978-580)/2 = 271px.
  // Card field y ≈ 271+40+24+28+62+32+17 = 474. Expiry: +79=553. CVC: +79=632. Pay: +97=740.
  const cursor = [
    { frame: 0,          x: 960, y: 380 },
    { frame: cardStart,  x: 920, y: 474, click: true },
    { frame: expiryStart,x: 920, y: 553, click: true },
    { frame: cvcStart,   x: 920, y: 632, click: true },
    { frame: btnFrame,   x: 960, y: 740, click: true },
  ];

  const subtitle = isPartner
    ? "Buyer enters card details and pays PartnerApp directly — PartnerApp is Merchant of Record"
    : "Buyer pays name.ai directly — name.ai is Merchant of Record and handles all tax and refunds";

  return (
    <SceneWrapper subtitle={subtitle} cursor={cursor}>
    <AbsoluteFill style={{ padding: 30 }}>
      <BrowserFrame url={url}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", background: "#f8fafc" }}>
          <div style={{ opacity: op, transform: `translateY(${y}px)`, background: "#fff", borderRadius: 24, boxShadow: "0 8px 48px rgba(0,0,0,0.14)", padding: "40px 48px", width: 480 }}>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
              <span style={{ fontSize: 15, color: "#94a3b8", fontWeight: 600 }}>Powered by</span>
              <span style={{ fontSize: 24, fontWeight: 800, color: "#635bff" }}>stripe</span>
              <span style={{ fontSize: 15, color: "#94a3b8" }}>×</span>
              <span style={{ fontSize: 20, fontWeight: 800, color: accentColor }}>{brandName}</span>
            </div>

            {/* Amount */}
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <div style={{ fontSize: 14, color: "#64748b", marginBottom: 6 }}>Pay {brandName}</div>
              <div style={{ fontSize: 44, fontWeight: 800, color: "#0f172a" }}>${price.toLocaleString()}.00</div>
              <div style={{ fontSize: 16, color: accentColor, marginTop: 6, fontWeight: 700 }}>{domain}</div>
            </div>

            {/* Card fields */}
            {[
              { label: "Card number", value: CARD_NUMBER, start: cardStart },
              { label: "Expiry",      value: EXPIRY,       start: expiryStart },
              { label: "CVC",         value: CVC,           start: cvcStart },
            ].map(({ label, value, start }) => (
              <div key={label} style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 12, color: "#64748b", fontWeight: 700, marginBottom: 5 }}>{label}</div>
                <div style={{ border: `1.5px solid ${frame >= start ? accentColor + "66" : "#e2e8f0"}`, borderRadius: 10, padding: "12px 16px", fontSize: 16, fontFamily: "monospace", color: "#0f172a", background: "#f8fafc", minHeight: 46, display: "flex", alignItems: "center", transition: "none" }}>
                  <TypewriterText text={value} startFrame={start} charsPerFrame={1.8} />
                </div>
              </div>
            ))}

            {/* Pay button */}
            <div style={{ background: accentColor, color: "#fff", borderRadius: 14, padding: "16px 0", textAlign: "center", fontSize: 18, fontWeight: 700, marginTop: 22, transform: `scale(${btnS})`, boxShadow: `0 4px 20px ${accentColor}55` }}>
              Pay ${price.toLocaleString()}
            </div>
          </div>
        </div>
      </BrowserFrame>
    </AbsoluteFill>
    </SceneWrapper>
  );
};
