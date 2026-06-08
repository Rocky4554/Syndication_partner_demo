import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

type Status = "done" | "progress" | "pending" | "accrued";

const cfg: Record<Status, { icon: string; bg: string; color: string; label: string }> = {
  done:     { icon: "✓",  bg: "#dcfce7", color: "#16a34a", label: "Completed" },
  progress: { icon: "↻",  bg: "#fef9c3", color: "#ca8a04", label: "In Progress" },
  pending:  { icon: "⏳", bg: "#f1f5f9", color: "#64748b", label: "Pending" },
  accrued:  { icon: "◎",  bg: "#ede9fe", color: "#7c3aed", label: "Accrued" },
};

type Props = { status: Status; delay?: number };

export const StatusBadge: React.FC<Props> = ({ status, delay = 0 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame - delay, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const { icon, bg, color, label } = cfg[status];
  return (
    <span
      style={{
        opacity,
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        background: bg,
        color,
        borderRadius: 20,
        padding: "4px 10px",
        fontSize: 13,
        fontWeight: 700,
      }}
    >
      {icon} {label}
    </span>
  );
};
