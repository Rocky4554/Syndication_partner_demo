import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DM_SANS } from "../fonts";
import { SceneWrapper } from "../components/SceneWrapper";
import { TEAL, VIOLET } from "../data";

type Props = { domain: string; mode: "mor" | "non-mor" };

// Party positions (in video px, 1920×1080)
const LEFT_CX  = 280;
const RIGHT_CX = 1640;
const PARTY_CY = 440;
const DOMAIN_LEFT  = LEFT_CX  + 165;
const DOMAIN_RIGHT = RIGHT_CX - 165;
const TRACK_Y = PARTY_CY;

// Confetti seeds (deterministic — no Math.random)
const CONFETTI = Array.from({ length: 18 }, (_, i) => ({
  angle: (i / 18) * 2 * Math.PI,
  dist:  60 + (i % 4) * 22,
  color: [TEAL, VIOLET, "#f59e0b", "#22d3ee", "#a855f7"][i % 5],
  size:  6 + (i % 3) * 3,
}));

export const DomainTransfer: React.FC<Props> = ({ domain, mode }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isMor = mode === "mor";

  // ── Phase timing ──────────────────────────────────────────────
  const P_LEFT_IN  = 10;
  const P_RIGHT_IN = 20;
  const P_DOMAIN_APPEAR = 38;
  const P_TRAVEL_START  = 55;
  const P_ARRIVAL       = 125;
  const P_STATS         = 148;

  // ── Party entrances ───────────────────────────────────────────
  const leftEnter  = spring({ frame: frame - P_LEFT_IN,  fps, config: { damping: 16, stiffness: 120 } });
  const rightEnter = spring({ frame: frame - P_RIGHT_IN, fps, config: { damping: 16, stiffness: 120 } });

  // ── Domain badge travel ───────────────────────────────────────
  const travelSpring = spring({ frame: frame - P_TRAVEL_START, fps, config: { damping: 20, stiffness: 42 }, durationInFrames: 72 });
  const domainX = interpolate(travelSpring, [0, 1], [DOMAIN_LEFT, DOMAIN_RIGHT], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Domain appears with scale spring
  const domainAppear = spring({ frame: frame - P_DOMAIN_APPEAR, fps, config: { damping: 14, stiffness: 200 } });
  const domainOp = interpolate(domainAppear, [0, 1], [0, 1]);
  const domainScale = interpolate(domainAppear, [0, 1], [0.4, 1]);

  // Hide domain badge when it arrives
  const arrivalProgress = interpolate(travelSpring, [0.92, 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // ── Motion trail (simulate past positions with earlier spring values) ──
  const TRAIL_COUNT = 7;
  const trail = Array.from({ length: TRAIL_COUNT }, (_, i) => {
    const ghostSpring = spring({ frame: frame - P_TRAVEL_START - (i + 1) * 5, fps, config: { damping: 20, stiffness: 42 } });
    return {
      x:  interpolate(ghostSpring, [0, 1], [DOMAIN_LEFT, DOMAIN_RIGHT]),
      op: interpolate(i, [0, TRAIL_COUNT], [0.28, 0]) * arrivalProgress,
      scale: interpolate(i, [0, TRAIL_COUNT], [0.85, 0.3]),
    };
  });

  // ── Arrival glow + bounce on right party ──────────────────────
  const arrivalBounce = spring({ frame: frame - P_ARRIVAL, fps, config: { damping: 8, stiffness: 320 } });
  const rightGlow = interpolate(frame - P_ARRIVAL, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // ── Confetti burst ────────────────────────────────────────────
  const confettiBurst = spring({ frame: frame - P_ARRIVAL, fps, config: { damping: 14, stiffness: 180 } });

  // ── Delivered badge ───────────────────────────────────────────
  const deliveredEnter = spring({ frame: frame - (P_ARRIVAL + 8), fps, config: { damping: 14, stiffness: 200 } });

  // ── Stats section ─────────────────────────────────────────────
  const statsOp = interpolate(frame - P_STATS, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // ── Track fill progress ───────────────────────────────────────
  const trackFill = interpolate(travelSpring, [0, 1], [0, 100]);
  const TRACK_LEFT  = LEFT_CX  + 90;
  const TRACK_RIGHT = RIGHT_CX - 90;
  const trackWidth  = TRACK_RIGHT - TRACK_LEFT;

  const [name, ...tldParts] = domain.split(".");
  const tld = "." + tldParts.join(".");

  const leftLabel  = "name.ai";
  const rightLabel = isMor ? "PartnerApp" : "Buyer";

  return (
    <SceneWrapper subtitle="Domain transfer initiated — name.ai completes delivery to the buyer's registrar account within 24–48 business hours">
    <AbsoluteFill style={{ background: "#04080f", overflow: "hidden" }}>

      {/* Subtle dot grid */}
      <AbsoluteFill style={{ opacity: 0.12 }}>
        {Array.from({ length: 16 }, (_, row) =>
          Array.from({ length: 28 }, (_, col) => (
            <div
              key={`${row}-${col}`}
              style={{
                position: "absolute",
                left: col * 72,
                top:  row * 72,
                width: 2, height: 2,
                borderRadius: "50%",
                background: "#64748b",
              }}
            />
          ))
        )}
      </AbsoluteFill>

      {/* ── HEADING ── */}
      <div style={{
        position: "absolute",
        top: 60, left: 0, right: 0,
        textAlign: "center",
        opacity: interpolate(spring({ frame, fps, config: { damping: 200 } }), [0, 1], [0, 1]),
      }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: TEAL, letterSpacing: "0.16em", textTransform: "uppercase", fontFamily: DM_SANS, marginBottom: 10 }}>
          Domain Transfer
        </div>
        <div style={{ fontSize: 48, fontWeight: 900, color: "#f1f5f9", fontFamily: DM_SANS, letterSpacing: "-0.02em" }}>
          <span style={{ color: "#f1f5f9" }}>{name}</span>
          <span style={{ color: TEAL }}>{tld}</span>
        </div>
      </div>

      {/* ── TRACK LINE ── */}
      <div style={{ position: "absolute", left: TRACK_LEFT, top: TRACK_Y + 1, width: trackWidth, height: 3, background: "#1e293b", borderRadius: 2 }} />
      <div style={{ position: "absolute", left: TRACK_LEFT, top: TRACK_Y + 1, width: `${trackFill}%`, maxWidth: trackWidth, height: 3, background: `linear-gradient(to right, ${TEAL}, #22d3ee)`, borderRadius: 2, boxShadow: `0 0 12px ${TEAL}88` }} />

      {/* ── LEFT PARTY (name.ai / seller) ── */}
      <div style={{
        position: "absolute",
        left: LEFT_CX - 90,
        top: PARTY_CY - 90,
        width: 180, height: 180,
        display: "flex", flexDirection: "column", alignItems: "center", gap: 14,
        opacity: interpolate(leftEnter, [0, 1], [0, 1]),
        transform: `scale(${interpolate(leftEnter, [0, 1], [0.5, 1])}) translateX(${interpolate(leftEnter, [0, 1], [-40, 0])}px)`,
      }}>
        <div style={{
          width: 100, height: 100, borderRadius: "50%",
          background: `radial-gradient(circle at 35% 35%, #0f766e, ${TEAL}22)`,
          border: `2.5px solid ${TEAL}`,
          boxShadow: `0 0 32px ${TEAL}55, 0 0 64px ${TEAL}22`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 38,
        }}>
          🏢
        </div>
        <div style={{ color: TEAL, fontSize: 16, fontWeight: 800, fontFamily: DM_SANS, textAlign: "center" }}>{leftLabel}</div>
        <div style={{ color: "#475569", fontSize: 12, textAlign: "center" }}>Registry / Seller</div>
      </div>

      {/* ── RIGHT PARTY (buyer) ── */}
      <div style={{
        position: "absolute",
        left: RIGHT_CX - 90,
        top: PARTY_CY - 90,
        width: 180, height: 180,
        display: "flex", flexDirection: "column", alignItems: "center", gap: 14,
        opacity: interpolate(rightEnter, [0, 1], [0, 1]),
        transform: `scale(${interpolate(rightEnter, [0, 1], [0.5, 1]) + interpolate(arrivalBounce, [0, 0.4, 0.7, 1], [0, 0.08, -0.04, 0])}) translateX(${interpolate(rightEnter, [0, 1], [40, 0])}px)`,
      }}>
        <div style={{
          width: 100, height: 100, borderRadius: "50%",
          background: `radial-gradient(circle at 35% 35%, #4c1d95, ${VIOLET}22)`,
          border: `2.5px solid ${rightGlow > 0.5 ? "#a855f7" : VIOLET}`,
          boxShadow: rightGlow > 0.1 ? `0 0 ${32 + rightGlow * 32}px ${VIOLET}88, 0 0 80px ${VIOLET}33` : `0 0 32px ${VIOLET}33`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 38,
        }}>
          👤
        </div>
        <div style={{ color: VIOLET, fontSize: 16, fontWeight: 800, fontFamily: DM_SANS, textAlign: "center" }}>{rightLabel}</div>
        <div style={{ color: "#475569", fontSize: 12, textAlign: "center" }}>Buyer</div>
      </div>

      {/* ── MOTION TRAIL ── */}
      {trail.map((t, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: t.x - 55,
            top: TRACK_Y - 18,
            opacity: t.op,
            transform: `scale(${t.scale})`,
            background: `${TEAL}22`,
            border: `1.5px solid ${TEAL}55`,
            borderRadius: 30,
            padding: "8px 16px",
            fontSize: 13,
            color: TEAL,
            fontFamily: "monospace",
            whiteSpace: "nowrap",
          }}
        >
          {domain}
        </div>
      ))}

      {/* ── DOMAIN BADGE (moving) ── */}
      <div style={{
        position: "absolute",
        left: domainX - 80,
        top: TRACK_Y - 24,
        opacity: domainOp * arrivalProgress,
        transform: `scale(${domainScale})`,
        background: "#0f172a",
        border: `2px solid ${TEAL}`,
        borderRadius: 36,
        padding: "12px 22px",
        boxShadow: `0 0 24px ${TEAL}88, 0 0 48px ${TEAL}33`,
        display: "flex", alignItems: "center", gap: 10,
      }}>
        <span style={{ fontSize: 18 }}>🌐</span>
        <span style={{ fontSize: 16, fontWeight: 800, color: "#f1f5f9", fontFamily: "monospace", whiteSpace: "nowrap" }}>
          {name}<span style={{ color: TEAL }}>{tld}</span>
        </span>
      </div>

      {/* ── CONFETTI burst at arrival ── */}
      {CONFETTI.map((c, i) => {
        const dist = interpolate(confettiBurst, [0, 1], [0, c.dist], { extrapolateRight: "clamp" });
        const op   = interpolate(confettiBurst, [0.6, 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: RIGHT_CX + Math.cos(c.angle) * dist - c.size / 2,
              top:  PARTY_CY - 45 + Math.sin(c.angle) * dist - c.size / 2,
              width: c.size, height: c.size,
              borderRadius: "50%",
              background: c.color,
              opacity: op,
            }}
          />
        );
      })}

      {/* ── DELIVERED badge ── */}
      <div style={{
        position: "absolute",
        left: RIGHT_CX - 80,
        top: PARTY_CY - 120,
        opacity: interpolate(deliveredEnter, [0, 1], [0, 1]),
        transform: `scale(${interpolate(deliveredEnter, [0, 1], [0.5, 1])}) translateY(${interpolate(deliveredEnter, [0, 1], [10, 0])}px)`,
        background: "#14532d",
        border: "1.5px solid #16a34a",
        borderRadius: 24,
        padding: "8px 18px",
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <span style={{ fontSize: 14 }}>✓</span>
        <span style={{ color: "#4ade80", fontSize: 14, fontWeight: 800, fontFamily: DM_SANS }}>Delivered</span>
      </div>

      {/* ── MILESTONE MARKERS ── */}
      {[
        { label: "Order Confirmed", time: "0 h",     pct: 0 },
        { label: "Auth Code Sent",  time: "< 24 h",  pct: 0.5 },
        { label: "Transfer Done",   time: "24–48 h", pct: 1 },
      ].map(({ label, time, pct }, i) => {
        const lit = travelSpring >= pct;
        const markerX = TRACK_LEFT + pct * trackWidth;
        const markerEnter = spring({ frame: frame - 8 - i * 12, fps, config: { damping: 200 } });
        return (
          <div
            key={label}
            style={{
              position: "absolute",
              left: markerX - 60,
              top: TRACK_Y + 22,
              width: 120,
              textAlign: "center",
              opacity: interpolate(markerEnter, [0, 1], [0, 1]),
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: "50%", background: lit ? TEAL : "#1e293b", border: `2px solid ${lit ? TEAL : "#334155"}`, boxShadow: lit ? `0 0 10px ${TEAL}` : "none", margin: "0 auto 8px" }} />
            <div style={{ color: lit ? TEAL : "#64748b", fontSize: 13, fontWeight: 700 }}>{time}</div>
            <div style={{ color: "#475569", fontSize: 12, marginTop: 3 }}>{label}</div>
          </div>
        );
      })}

      {/* ── STATS footer ── */}
      <div style={{
        position: "absolute",
        bottom: 100,
        left: 0, right: 0,
        display: "flex",
        justifyContent: "center",
        gap: 48,
        opacity: statsOp,
      }}>
        {[
          { val: "< 24 h", label: "Transfer initiated" },
          { val: "24–48 h", label: "Delivery guaranteed" },
          { val: "100%", label: "Ownership transferred" },
        ].map(({ val, label }) => (
          <div key={label} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 32, fontWeight: 900, color: TEAL, fontFamily: DM_SANS, letterSpacing: "-0.02em" }}>{val}</div>
            <div style={{ fontSize: 14, color: "#64748b", marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

    </AbsoluteFill>
    </SceneWrapper>
  );
};
