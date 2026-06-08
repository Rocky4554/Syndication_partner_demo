import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DM_SANS } from "../fonts";
import { SceneWrapper } from "../components/SceneWrapper";
import { StatusBadge } from "../components/StatusBadge";
import { TEAL, VIOLET } from "../data";

const ORDERS = [
  { domain: "fitpulse.ai",     payment: "done" as const, transfer: "done" as const,     settlement: "pending" as const },
  { domain: "estatevault.com", payment: "done" as const, transfer: "progress" as const, settlement: "accrued" as const },
];

const API_ENDPOINTS = [
  { method: "GET", path: "/v1/orders/{id}",   desc: "transfer status" },
  { method: "GET", path: "/v1/settlements",   desc: "outstanding balance (MoR)" },
  { method: "GET", path: "/v1/me/commissions",desc: "accrued earnings (Non-MoR)" },
  { method: "GET", path: "/v1/me/payouts",    desc: "payout history" },
];

export const StatusTracker: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 18 });
  const headerOp = interpolate(headerEnter, [0, 1], [0, 1]);
  const headerY  = interpolate(headerEnter, [0, 1], [20, 0]);
  const COL_HEADERS = ["Domain", "Payment", "Transfer", "Settlement"];

  return (
    <SceneWrapper subtitle="Partners monitor every order's payment, transfer, and settlement status in real time via the REST API">
    <AbsoluteFill style={{ background: `linear-gradient(135deg, rgba(15,23,42,0.85) 0%, rgba(30,41,59,0.85) 100%)`, padding: 60, display: "flex", flexDirection: "column", justifyContent: "center", gap: 32 }}>
      <div style={{ opacity: headerOp, transform: `translateY(${headerY}px)`, textAlign: "center" }}>
        <div style={{ color: "#f1f5f9", fontSize: 36, fontWeight: 800, fontFamily: DM_SANS, marginBottom: 8 }}>Order Status Tracking</div>
        <div style={{ color: "#64748b", fontSize: 18 }}>Partners monitor every order in real time via API</div>
      </div>

      <div style={{ background: "#1e293b", borderRadius: 24, overflow: "hidden", border: "1px solid #334155", maxWidth: 960, margin: "0 auto", width: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", background: "#0f172a", padding: "14px 28px", gap: 8 }}>
          {COL_HEADERS.map((h, i) => {
            const op = interpolate(frame - 5 - i * 5, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return <div key={h} style={{ color: "#64748b", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", opacity: op }}>{h}</div>;
          })}
        </div>
        {ORDERS.map((order, i) => {
          const rowOp = interpolate(frame - 15 - i * 12, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div key={order.domain} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", padding: "18px 28px", borderTop: "1px solid #334155", alignItems: "center", opacity: rowOp, gap: 8 }}>
              <div style={{ color: "#f1f5f9", fontSize: 18, fontWeight: 700, fontFamily: DM_SANS }}>
                <span>{order.domain.split(".")[0]}</span>
                <span style={{ color: i === 0 ? VIOLET : TEAL }}>.{order.domain.split(".").slice(1).join(".")}</span>
              </div>
              <StatusBadge status={order.payment}    delay={18 + i * 12} />
              <StatusBadge status={order.transfer}   delay={22 + i * 12} />
              <StatusBadge status={order.settlement} delay={26 + i * 12} />
            </div>
          );
        })}
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", width: "100%", opacity: interpolate(frame - 40, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        <div style={{ color: "#64748b", fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Relevant API Endpoints</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {API_ENDPOINTS.map((e, i) => {
            const op = interpolate(frame - 44 - i * 5, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <div key={e.path} style={{ background: "#0f172a", borderRadius: 12, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12, opacity: op, border: "1px solid #1e293b" }}>
                <span style={{ background: TEAL, color: "#fff", borderRadius: 6, padding: "3px 9px", fontSize: 11, fontWeight: 800 }}>{e.method}</span>
                <code style={{ color: "#7c3aed", fontSize: 14 }}>{e.path}</code>
                <span style={{ color: "#475569", fontSize: 12, marginLeft: "auto" }}>{e.desc}</span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
    </SceneWrapper>
  );
};
