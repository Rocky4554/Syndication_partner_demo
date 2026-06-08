import React from "react";

type Props = {
  url?: string;
  children: React.ReactNode;
  scale?: number;
};

export const BrowserFrame: React.FC<Props> = ({ url = "domainbazaar.com", children, scale = 1 }) => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 32px 80px rgba(0,0,0,0.35)",
        border: "1px solid rgba(255,255,255,0.1)",
        display: "flex",
        flexDirection: "column",
        background: "#fff",
        transform: `scale(${scale})`,
        transformOrigin: "top center",
      }}
    >
      {/* Chrome bar */}
      <div
        style={{
          background: "#1e293b",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          flexShrink: 0,
        }}
      >
        {/* Traffic lights */}
        <div style={{ display: "flex", gap: 6 }}>
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />
          ))}
        </div>
        {/* URL bar */}
        <div
          style={{
            flex: 1,
            background: "#0f172a",
            borderRadius: 6,
            padding: "5px 12px",
            color: "#94a3b8",
            fontSize: 12,
            fontFamily: "monospace",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span style={{ color: "#22c55e", fontSize: 10 }}>🔒</span>
          <span>{url}</span>
        </div>
      </div>
      {/* Page content */}
      <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>{children}</div>
    </div>
  );
};
