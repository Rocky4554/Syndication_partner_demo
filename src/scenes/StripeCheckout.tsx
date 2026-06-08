import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Annotation } from "../components/Annotation";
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

  const panelEnter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 18 });
  const op = interpolate(panelEnter, [0, 1], [0, 1]);
  const y  = interpolate(panelEnter, [0, 1], [30, 0]);

  const isPartner = branding === "partner";
  const accentColor = isPartner ? VIOLET : TEAL;
  const brandName = isPartner ? "DomainBazaar" : "name.ai";
  const url = isPartner ? "checkout.stripe.com/pay/…" : "buy.name.ai/checkout/…";

  const cardStart   = 20;
  const expiryStart = cardStart + Math.ceil(CARD_NUMBER.length / 1.5) + 10;
  const cvcStart    = expiryStart + Math.ceil(EXPIRY.length / 1.5) + 10;
  const btnFrame    = cvcStart + Math.ceil(CVC.length / 1.5) + 6;

  const btnScale = spring({ frame: frame - btnFrame, fps, config: { damping: 15, stiffness: 200 } });
  const btnS = interpolate(btnScale, [0, 0.5, 1], [1, 0.95, 1.03]);

  // Cursor: fills card fields → clicks pay button
  const cursor = [
    { frame: 0,        x: 760, y: 480 },
    { frame: cardStart,x: 760, y: 530, click: true },
    { frame: expiryStart, x: 760, y: 600, click: true },
    { frame: cvcStart,    x: 760, y: 660, click: true },
    { frame: btnFrame,    x: 760, y: 750, click: true },
  ];

  const subtitle = isPartner
    ? "Buyer enters card details and pays DomainBazaar directly — DomainBazaar is Merchant of Record"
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
                <div style={{ border: "1.5px solid #e2e8f0", borderRadius: 10, padding: "12px 16px", fontSize: 16, fontFamily: "monospace", color: "#0f172a", background: "#f8fafc", minHeight: 46, display: "flex", alignItems: "center" }}>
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

      <Annotation text={isPartner ? "Partner's own Stripe — buyer pays DomainBazaar (partner is MoR)" : "name.ai is MoR — buyer pays name.ai, not the partner"} delay={30} />
    </AbsoluteFill>
    </SceneWrapper>
  );
};
