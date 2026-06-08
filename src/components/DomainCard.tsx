import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DM_SANS } from "../fonts";
import { TEAL, VIOLET } from "../data";

type Props = {
  domain: string;
  price: number | null;
  makeOffer?: boolean;
  mode: "mor" | "non-mor";
  index?: number;
  highlight?: boolean;
};

export const DomainCard: React.FC<Props> = ({
  domain,
  price,
  makeOffer = false,
  mode,
  index = 0,
  highlight = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delay = index * 10;

  // Entrance animation
  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 18, stiffness: 180 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const translateY = interpolate(entrance, [0, 1], [28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Highlight scale spring — spring from 1.0 to 1.04 when highlighted
  const highlightSpring = spring({
    frame: frame - delay,
    fps,
    config: { damping: 18, stiffness: 180 },
  });
  const scale = highlight
    ? interpolate(highlightSpring, [0, 1], [1.0, 1.04], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  // Parse domain into name + TLD
  const parts = domain.split(".");
  const name = parts.slice(0, -1).join(".");
  const tld = "." + parts[parts.length - 1];
  const isMor = mode === "mor";

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        background: "#ffffff",
        borderRadius: 16,
        border: highlight
          ? `2.5px solid ${VIOLET}`
          : "1.5px solid #e2e8f0",
        boxShadow: highlight
          ? `0 0 0 4px ${VIOLET}22, 0 8px 28px rgba(0,0,0,0.10)`
          : "0 4px 16px rgba(0,0,0,0.07)",
        padding: "22px 20px 18px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        fontFamily: DM_SANS,
      }}
    >
      {/* Domain name */}
      <div
        style={{
          fontSize: 22,
          fontWeight: 800,
          color: "#0f172a",
          letterSpacing: "-0.02em",
          lineHeight: 1.2,
        }}
      >
        <span>{name}</span>
        <span style={{ color: isMor && highlight ? VIOLET : TEAL }}>{tld}</span>
      </div>

      {/* Price / non-MoR info */}
      {isMor ? (
        <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
          {makeOffer ? (
            <span
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: "#d97706",
              }}
            >
              Make an offer
            </span>
          ) : (
            <>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: "#64748b",
                  alignSelf: "flex-start",
                  marginTop: 4,
                }}
              >
                $
              </span>
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: "#0f172a",
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                }}
              >
                {price?.toLocaleString()}
              </span>
            </>
          )}
        </div>
      ) : (
        <div
          style={{
            fontSize: 13,
            color: "#94a3b8",
            fontWeight: 500,
          }}
        >
          Price &amp; checkout on name.ai
        </div>
      )}

      {/* Buttons */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
        {/* MoR Buy Now button (shown when not makeOffer) */}
        {isMor && !makeOffer && (
          <div
            style={{
              background: VIOLET,
              color: "#ffffff",
              borderRadius: 12,
              padding: "12px 0",
              textAlign: "center",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.01em",
            }}
          >
            Buy Now
          </div>
        )}

        {/* "Pay with name.ai" — outline VIOLET for both modes */}
        <div
          style={{
            border: `2px solid ${VIOLET}`,
            color: VIOLET,
            borderRadius: 12,
            padding: "11px 0",
            textAlign: "center",
            fontSize: 14,
            fontWeight: 700,
            background: "transparent",
          }}
        >
          Pay with name.ai
        </div>
      </div>
    </div>
  );
};
