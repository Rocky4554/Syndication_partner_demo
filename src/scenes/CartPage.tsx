import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { DM_SANS } from "../fonts";
import { BrowserFrame } from "../components/BrowserFrame";
import { SceneWrapper } from "../components/SceneWrapper";
import { TEAL, VIOLET } from "../data";

export type Props = { domain: string; price: number };

export const CartPage: React.FC<Props> = ({ domain, price }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- Page-level enter ---
  const pageEnter = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: 20,
  });
  const pageOp = interpolate(pageEnter, [0, 1], [0, 1]);
  const pageY = interpolate(pageEnter, [0, 1], [30, 0]);

  // --- Cart item enter (delay 10 frames) ---
  const cartItemEnter = spring({
    frame: frame - 10,
    fps,
    config: { damping: 18, stiffness: 120 },
    durationInFrames: 22,
  });
  const cartItemOp = interpolate(cartItemEnter, [0, 1], [0, 1]);
  const cartItemY = interpolate(cartItemEnter, [0, 1], [24, 0]);

  // --- Order summary enters from right (delay 15 frames) ---
  const summaryEnter = spring({
    frame: frame - 15,
    fps,
    config: { damping: 18, stiffness: 120 },
    durationInFrames: 22,
  });
  const summaryOp = interpolate(summaryEnter, [0, 1], [0, 1]);
  const summaryX = interpolate(summaryEnter, [0, 1], [60, 0]);

  // --- Checkout button hover/press (after frame 25) ---
  const btnEnter = spring({
    frame: frame - 25,
    fps,
    config: { damping: 15, stiffness: 200 },
  });
  const btnScale = interpolate(btnEnter, [0, 0.5, 1], [1, 1.03, 1.02]);

  // --- Domain label split ---
  const parts = domain.split(".");
  const domainName = parts.slice(0, -1).join(".");
  const tld = "." + parts[parts.length - 1];

  const priceFormatted = `$${price.toLocaleString()}`;
  const priceDecimal = `$${price.toLocaleString()}.00`;

  // --- Cursor waypoints ---
  const cursor = [
    { frame: 0, x: 960, y: 350 },
    { frame: 20, x: 1515, y: 720 },
    { frame: 30, x: 1515, y: 720, click: true },
  ];

  return (
    <SceneWrapper
      subtitle="Buyer reviews cart on name.ai — one domain, transparent pricing, secure checkout"
      cursor={cursor}
    >
      <AbsoluteFill style={{ padding: 30 }}>
        <div
          style={{
            width: "100%",
            height: "100%",
            opacity: pageOp,
            transform: `translateY(${pageY}px)`,
          }}
        >
          <BrowserFrame url="name.ai/cart">
            {/* ── Top Nav ── */}
            <div
              style={{
                background: "#fff",
                padding: "16px 36px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: "1px solid #e2e8f0",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontSize: 24,
                  fontWeight: 800,
                  color: TEAL,
                  fontFamily: DM_SANS,
                }}
              >
                name.ai
              </span>
              <div
                style={{
                  display: "flex",
                  gap: 28,
                  fontSize: 15,
                  color: "#64748b",
                  fontFamily: DM_SANS,
                }}
              >
                {["Buy", "Sell", "Account"].map((link) => (
                  <span key={link}>{link}</span>
                ))}
              </div>
            </div>

            {/* ── Main Content: two-column layout ── */}
            <div
              style={{
                display: "flex",
                gap: 32,
                padding: "40px 80px",
                height: "calc(100% - 56px)",
                boxSizing: "border-box",
                background: "#fff",
                fontFamily: DM_SANS,
              }}
            >
              {/* ── Left Column: Cart items ── */}
              <div style={{ flex: 1.4, display: "flex", flexDirection: "column" }}>
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 800,
                    color: "#0f172a",
                    marginBottom: 24,
                    fontFamily: DM_SANS,
                  }}
                >
                  Your cart
                </div>

                {/* Cart item card */}
                <div
                  style={{
                    opacity: cartItemOp,
                    transform: `translateY(${cartItemY}px)`,
                    background: "#fff",
                    borderRadius: 16,
                    border: "1.5px solid #e2e8f0",
                    padding: 20,
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                  }}
                >
                  {/* Domain icon */}
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 14,
                      background: `${TEAL}18`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      fontSize: 28,
                    }}
                  >
                    🌐
                  </div>

                  {/* Domain info */}
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 800,
                        color: "#0f172a",
                        fontFamily: DM_SANS,
                      }}
                    >
                      {domainName}
                      <span style={{ color: TEAL }}>{tld}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span
                        style={{
                          background: `${TEAL}18`,
                          color: TEAL,
                          fontSize: 11,
                          fontWeight: 700,
                          borderRadius: 20,
                          padding: "4px 10px",
                          fontFamily: DM_SANS,
                        }}
                      >
                        Premium Domain
                      </span>
                    </div>
                    <span
                      style={{
                        color: "#94a3b8",
                        fontSize: 13,
                        fontFamily: DM_SANS,
                        cursor: "pointer",
                      }}
                    >
                      Remove
                    </span>
                  </div>

                  {/* Price (far right) */}
                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: 800,
                      color: "#0f172a",
                      fontFamily: DM_SANS,
                      flexShrink: 0,
                    }}
                  >
                    {priceFormatted}
                  </div>
                </div>

                {/* Continue shopping */}
                <div
                  style={{
                    marginTop: 16,
                    color: TEAL,
                    fontSize: 14,
                    fontWeight: 600,
                    fontFamily: DM_SANS,
                    cursor: "pointer",
                    opacity: cartItemOp,
                  }}
                >
                  ← Continue shopping
                </div>
              </div>

              {/* ── Right Column: Order Summary ── */}
              <div
                style={{
                  flex: 1,
                  opacity: summaryOp,
                  transform: `translateX(${summaryX}px)`,
                }}
              >
                <div
                  style={{
                    background: "#f8fafc",
                    borderRadius: 20,
                    padding: 28,
                    border: "1.5px solid #e2e8f0",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {/* Heading */}
                  <div
                    style={{
                      fontSize: 20,
                      fontWeight: 800,
                      color: "#0f172a",
                      marginBottom: 20,
                      fontFamily: DM_SANS,
                    }}
                  >
                    Order summary
                  </div>

                  {/* Row: Domain */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 15,
                      color: "#475569",
                      marginBottom: 12,
                      fontFamily: DM_SANS,
                    }}
                  >
                    <span>Domain</span>
                    <span style={{ fontWeight: 600, color: "#0f172a" }}>{priceDecimal}</span>
                  </div>

                  {/* Row: Transfer fee */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 15,
                      color: "#475569",
                      marginBottom: 18,
                      fontFamily: DM_SANS,
                    }}
                  >
                    <span>Transfer fee</span>
                    <span
                      style={{
                        fontWeight: 600,
                        color: "#16a34a",
                        fontFamily: DM_SANS,
                      }}
                    >
                      Free
                    </span>
                  </div>

                  {/* Divider */}
                  <div
                    style={{
                      borderTop: "1.5px solid #e2e8f0",
                      marginBottom: 18,
                    }}
                  />

                  {/* Row: Total */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 0,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 18,
                        fontWeight: 800,
                        color: "#0f172a",
                        fontFamily: DM_SANS,
                      }}
                    >
                      Total
                    </span>
                    <span
                      style={{
                        fontSize: 22,
                        fontWeight: 800,
                        color: TEAL,
                        fontFamily: DM_SANS,
                      }}
                    >
                      {priceDecimal}
                    </span>
                  </div>

                  {/* Guarantee text */}
                  <div
                    style={{
                      fontSize: 12,
                      color: "#94a3b8",
                      textAlign: "center",
                      marginTop: 12,
                      fontFamily: DM_SANS,
                    }}
                  >
                    45-day transfer guarantee · Secure payment
                  </div>

                  {/* Proceed to Checkout button */}
                  <div
                    style={{
                      background: TEAL,
                      color: "#fff",
                      borderRadius: 14,
                      padding: "16px 0",
                      fontSize: 18,
                      fontWeight: 700,
                      textAlign: "center",
                      boxShadow: `0 4px 24px ${TEAL}55`,
                      marginTop: 20,
                      fontFamily: DM_SANS,
                      transform: `scale(${btnScale})`,
                      cursor: "pointer",
                    }}
                  >
                    Proceed to Checkout
                  </div>

                  {/* Powered by Stripe */}
                  <div
                    style={{
                      fontSize: 12,
                      color: "#94a3b8",
                      textAlign: "center",
                      marginTop: 10,
                      fontFamily: DM_SANS,
                    }}
                  >
                    Powered by Stripe
                  </div>
                </div>
              </div>
            </div>
          </BrowserFrame>
        </div>
      </AbsoluteFill>
    </SceneWrapper>
  );
};
