import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { VIOLET } from "../data";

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

  const delay = index * 8;
  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const y = interpolate(entrance, [0, 1], [20, 0]);
  const scale = highlight ? interpolate(spring({ frame, fps, config: { damping: 200 } }), [0, 1], [1, 1.08]) : 1;

  const parts = domain.split(".");
  const name = parts.slice(0, -1).join(".");
  const tld = parts[parts.length - 1];
  const isMor = mode === "mor";

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px) scale(${scale})`,
        background: "#fff",
        borderRadius: 16,
        border: highlight ? `2px solid ${VIOLET}` : "1px solid #e2e8f0",
        boxShadow: highlight
          ? `0 0 0 4px ${VIOLET}33, 0 8px 24px rgba(0,0,0,0.1)`
          : "0 2px 8px rgba(0,0,0,0.06)",
        padding: "20px 20px 16px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div style={{ fontSize: 20, fontWeight: 700, color: "#0f172a" }}>
        {name}
        <span style={{ color: VIOLET }}>.{tld}</span>
      </div>

      {isMor ? (
        <div style={{ fontSize: 22, fontWeight: 800, color: "#0f172a" }}>
          {makeOffer ? (
            <span style={{ fontSize: 15, color: "#d97706" }}>Make offer</span>
          ) : (
            `$${price?.toLocaleString()}`
          )}
        </div>
      ) : (
        <div style={{ fontSize: 13, color: "#94a3b8" }}>Price &amp; checkout on name.ai</div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {isMor && !makeOffer && (
          <div
            style={{
              background: VIOLET,
              color: "#fff",
              borderRadius: 10,
              padding: "9px 0",
              textAlign: "center",
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            Buy Now
          </div>
        )}
        <div
          style={{
            border: `1.5px solid ${VIOLET}`,
            color: VIOLET,
            borderRadius: 10,
            padding: "9px 0",
            textAlign: "center",
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          Pay with name.ai
        </div>
      </div>
    </div>
  );
};
