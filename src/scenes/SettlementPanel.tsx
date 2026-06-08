import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DM_SANS } from "../fonts";
import { Annotation } from "../components/Annotation";
import { SceneWrapper } from "../components/SceneWrapper";
import { StatusBadge } from "../components/StatusBadge";
import { TEAL, VIOLET } from "../data";

type Props = { mode: "mor" | "non-mor"; domain: string; price: number; commission: number };

export const SettlementPanel: React.FC<Props> = ({ mode, domain, price, commission }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isMor = mode === "mor";
  const accentColor = isMor ? VIOLET : TEAL;

  const panelEnter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });
  const op = interpolate(panelEnter, [0, 1], [0, 1]);
  const y  = interpolate(panelEnter, [0, 1], [30, 0]);

  const morRows = [
    { label: "Period",          value: "June 2026" },
    { label: "Domain sold",     value: domain },
    { label: "Gross sold",      value: `$${price.toLocaleString()}` },
    { label: "Partner keeps",   value: `$${commission.toLocaleString()} (commission)` },
    { label: "Owed to name.ai", value: `$${(price - commission).toLocaleString()}` },
    { label: "Matures",         value: "45 days after purchase" },
    { label: "Settlement date", value: "Next 1st or 15th after maturity" },
  ];

  const nonMorRows = [
    { label: "Domain sold",      value: domain },
    { label: "Sale price",       value: `$${price.toLocaleString()}` },
    { label: "Commission (20%)", value: `$${commission.toLocaleString()} DSN rate` },
    { label: "Status",           value: "ACCRUED" },
    { label: "Matures",          value: "45 days after purchase" },
    { label: "Payout date",      value: "Next 1st or 15th after maturity" },
  ];

  const rows = isMor ? morRows : nonMorRows;

  const subtitle = isMor
    ? "MoR partner keeps their commission ($399) and remits the balance ($2,100) to name.ai on the next 1st or 15th — 45-day maturity"
    : "name.ai pays PartnerApp their 20% commission on the next 1st or 15th — 45 days after the purchase date";

  return (
    <SceneWrapper subtitle={subtitle}>
    <AbsoluteFill style={{ background: isMor ? "rgba(49,46,129,0.3)" : "rgba(19,78,74,0.3)", display: "flex", alignItems: "center", justifyContent: "center", padding: 60 }}>
      <div style={{ opacity: op, transform: `translateY(${y}px)`, background: "#fff", borderRadius: 28, boxShadow: "0 12px 56px rgba(0,0,0,0.12)", width: 720, overflow: "hidden", border: "1px solid #e2e8f0" }}>
        {/* Header */}
        <div style={{ background: isMor ? "#312e81" : "#134e4a", padding: "22px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ color: "#fff", fontSize: 22, fontWeight: 800, fontFamily: DM_SANS }}>
              {isMor ? "Settlement" : "Commissions & Payout"}
            </div>
            <div style={{ color: isMor ? "#a5b4fc" : "#99f6e4", fontSize: 14, marginTop: 3 }}>PartnerApp Partner</div>
          </div>
          <StatusBadge status="pending" />
        </div>

        {rows.map(({ label, value }, i) => {
          const rowOp = interpolate(frame - 8 - i * 6, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const isHighlight = label.includes("Owed") || label.includes("Commission (");
          return (
            <div key={label} style={{ display: "flex", padding: "15px 32px", borderBottom: "1px solid #f1f5f9", opacity: rowOp, background: isHighlight ? `${accentColor}0a` : "transparent" }}>
              <div style={{ color: "#64748b", fontSize: 15, flex: 1 }}>{label}</div>
              <div style={{ color: isHighlight ? accentColor : "#0f172a", fontSize: 16, fontWeight: isHighlight ? 800 : 600 }}>{value}</div>
            </div>
          );
        })}

        <div style={{ padding: "18px 32px", background: "#f8fafc", display: "flex", gap: 12, opacity: interpolate(frame - rows.length * 6 - 10, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          <div style={{ background: accentColor, color: "#fff", borderRadius: 12, padding: "11px 24px", fontSize: 15, fontWeight: 700 }}>
            {isMor ? "Mark Received" : "Mark Paid Out"}
          </div>
          <div style={{ border: "1.5px solid #e2e8f0", color: "#475569", borderRadius: 12, padding: "11px 24px", fontSize: 15, fontWeight: 600 }}>
            Download Statement
          </div>
        </div>
      </div>

      <Annotation text={isMor ? "MoR partner remits balance to name.ai on next 1st/15th — 45-day maturity" : "name.ai pays partner commission on next 1st/15th — 45-day maturity"} delay={20} />
    </AbsoluteFill>
    </SceneWrapper>
  );
};
