import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DM_SANS } from "../fonts";
import { Annotation } from "../components/Annotation";
import { SceneWrapper } from "../components/SceneWrapper";
import { TelegramNotification } from "../components/TelegramNotification";
import { TEAL, VIOLET } from "../data";

type Props = { mode: "mor" | "non-mor"; domain: string; price: number; commission: number };

export const AdminDashboard: React.FC<Props> = ({ mode, domain, price, commission }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isMor = mode === "mor";

  const splitEnter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });
  const rightPanelOp = interpolate(splitEnter, [0, 1], [0, 1]);
  const rightPanelX  = interpolate(splitEnter, [0, 1], [40, 0]);

  const rows = isMor
    ? [
        ["Domain",             domain],
        ["Partner",            "PartnerApp"],
        ["Type",               "Partner-Collected (MoR)"],
        ["Amount",             `$${price.toLocaleString()}`],
        ["Status",             "✅  EXTERNALLY PAID"],
        ["Commission kept",    `$${commission.toLocaleString()} by partner`],
        ["Owed to name.ai",    `$${(price - commission).toLocaleString()}`],
      ]
    : [
        ["Domain",             domain],
        ["Partner",            "PartnerApp"],
        ["Type",               "name.ai-Collected (Non-MoR)"],
        ["Amount",             `$${price.toLocaleString()}`],
        ["Status",             "✅  PAID"],
        ["Commission accrued", `$${commission.toLocaleString()} (20% DSN)`],
        ["Payout status",      "ACCRUED → 1st/15th"],
      ];

  const subtitle = isMor
    ? "name.ai receives the sale notification, freezes the fee snapshot, and sends an instant Telegram alert to admin"
    : "name.ai records the sale, accrues PartnerApp's 20% commission, and notifies admin via Telegram";

  return (
    <SceneWrapper subtitle={subtitle}>
    <AbsoluteFill style={{ background: "rgba(15,23,42,0.85)", display: "flex", flexDirection: "row" }}>
      {/* Left — success echo */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", borderRight: "1px solid #1e293b", opacity: 0.35, padding: 40 }}>
        <div style={{ color: "#f1f5f9", textAlign: "center" }}>
          <div style={{ fontSize: 64, marginBottom: 14 }}>✓</div>
          <div style={{ fontSize: 28, fontWeight: 800, fontFamily: DM_SANS }}>Payment successful 🎉</div>
          <div style={{ fontSize: 18, color: "#94a3b8", marginTop: 8 }}>{domain}</div>
        </div>
      </div>

      {/* Right — admin panel */}
      <div style={{ flex: 1, opacity: rightPanelOp, transform: `translateX(${rightPanelX}px)`, padding: 44, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 26 }}>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: TEAL, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>⚡</div>
          <div>
            <div style={{ color: "#f1f5f9", fontSize: 22, fontWeight: 800, fontFamily: DM_SANS }}>name.ai Admin</div>
            <div style={{ color: "#64748b", fontSize: 13 }}>Sales · Orders</div>
          </div>
          <div style={{ marginLeft: "auto", background: "#dcfce7", color: "#15803d", borderRadius: 20, padding: "5px 14px", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#16a34a", opacity: Math.floor(frame / 12) % 2 === 0 ? 1 : 0.4 }} />
            LIVE
          </div>
        </div>

        <div style={{ background: "#1e293b", borderRadius: 18, overflow: "hidden", border: "1px solid #334155" }}>
          <div style={{ background: isMor ? "#312e81" : "#134e4a", padding: "12px 20px", fontSize: 13, fontWeight: 700, color: isMor ? "#a5b4fc" : "#99f6e4", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            {isMor ? "New MoR Sale" : "New name.ai-Collected Sale"}
          </div>
          {rows.map(([label, value], i) => {
            const rowOp = interpolate(frame - 10 - i * 5, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <div key={label} style={{ display: "flex", padding: "12px 20px", borderBottom: i < rows.length - 1 ? "1px solid #334155" : "none", opacity: rowOp }}>
                <div style={{ color: "#64748b", fontSize: 13, flex: 1, fontWeight: 600 }}>{label}</div>
                <div style={{ color: "#f1f5f9", fontSize: 15, fontWeight: 700 }}>{value}</div>
              </div>
            );
          })}
        </div>
      </div>

      <TelegramNotification
        message={isMor
          ? `New partner sale: ${domain} ($${price.toLocaleString()}) via PartnerApp`
          : `New sale: ${domain} ($${price.toLocaleString()}) — PartnerApp · Commission $${commission.toLocaleString()} accrued`}
        delay={25}
      />
      <Annotation text="name.ai records the sale, freezes fees, and notifies admin instantly via Telegram" delay={15} position="bottom-center" />
    </AbsoluteFill>
    </SceneWrapper>
  );
};
