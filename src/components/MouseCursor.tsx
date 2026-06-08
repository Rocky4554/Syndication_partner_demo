import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export type CursorWaypoint = {
  frame: number;
  x: number; // px from left (0–1920)
  y: number; // px from top  (0–1080)
  click?: boolean;
};

type Props = { waypoints: CursorWaypoint[] };

export const MouseCursor: React.FC<Props> = ({ waypoints }) => {
  const frame = useCurrentFrame();

  if (waypoints.length === 0) return null;

  // Find surrounding waypoints
  let from = waypoints[0];
  let to   = waypoints[0];
  for (let i = 0; i < waypoints.length - 1; i++) {
    if (frame >= waypoints[i].frame && frame <= waypoints[i + 1].frame) {
      from = waypoints[i];
      to   = waypoints[i + 1];
      break;
    }
    if (frame > waypoints[waypoints.length - 1].frame) {
      from = to = waypoints[waypoints.length - 1];
    }
  }

  const t =
    from === to
      ? 1
      : (frame - from.frame) / Math.max(1, to.frame - from.frame);

  const cx = interpolate(t, [0, 1], [from.x, to.x], { extrapolateRight: "clamp" });
  const cy = interpolate(t, [0, 1], [from.y, to.y], { extrapolateRight: "clamp" });

  // Click detection — is the CURRENT waypoint a click frame?
  const isClickFrame = waypoints.some(
    (w) => w.click && Math.abs(frame - w.frame) <= 10
  );
  const clickProgress = (() => {
    const clickWp = waypoints.find((w) => w.click && Math.abs(frame - w.frame) <= 10);
    if (!clickWp) return 0;
    return Math.min(1, Math.abs(frame - clickWp.frame) / 10);
  })();

  // Cursor scale: squish on click
  const cursorScale = isClickFrame
    ? interpolate(clickProgress, [0, 0.3, 1], [1, 0.8, 1])
    : 1;

  // Ripple opacity and size
  const rippleOp   = isClickFrame ? interpolate(clickProgress, [0, 0.2, 1], [0, 0.6, 0]) : 0;
  const rippleSize = isClickFrame ? interpolate(clickProgress, [0, 1], [20, 60]) : 0;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 999 }}>
      {/* Ripple */}
      {isClickFrame && (
        <div
          style={{
            position: "absolute",
            left: cx - rippleSize / 2,
            top:  cy - rippleSize / 2,
            width:  rippleSize,
            height: rippleSize,
            borderRadius: "50%",
            border: "2px solid rgba(13,148,136,0.8)",
            opacity: rippleOp,
          }}
        />
      )}

      {/* Second outer ripple ring */}
      {isClickFrame && (
        <div
          style={{
            position: "absolute",
            left: cx - rippleSize * 0.7,
            top:  cy - rippleSize * 0.7,
            width:  rippleSize * 1.4,
            height: rippleSize * 1.4,
            borderRadius: "50%",
            border: "1.5px solid rgba(124,58,237,0.5)",
            opacity: rippleOp * 0.6,
          }}
        />
      )}

      {/* Cursor arrow */}
      <svg
        width={28}
        height={28}
        viewBox="0 0 28 28"
        style={{
          position: "absolute",
          left: cx,
          top:  cy,
          transform: `scale(${cursorScale})`,
          transformOrigin: "top left",
          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
        }}
      >
        {/* Arrow body */}
        <polygon
          points="4,2 4,22 9,17 13,26 16,25 12,16 19,16"
          fill="#ffffff"
          stroke="#000000"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
      </svg>

      {/* Click dot at tip */}
      {isClickFrame && clickProgress < 0.5 && (
        <div
          style={{
            position: "absolute",
            left: cx + 2,
            top:  cy + 2,
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#0d9488",
            opacity: interpolate(clickProgress, [0, 0.5], [1, 0]),
          }}
        />
      )}
    </div>
  );
};
