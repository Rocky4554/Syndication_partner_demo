import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Annotation } from "../components/Annotation";
import { BrowserFrame } from "../components/BrowserFrame";
import { SceneWrapper } from "../components/SceneWrapper";
import { TEAL, VIOLET } from "../data";

const PIPELINE_STEPS = [
  { label: "Embed Query",  sublabel: "all-MiniLM-L6-v2 · 384-dim", color: TEAL },
  { label: "Trigram FTS",  sublabel: "pg_trgm + RUM full-text",      color: "#6366f1" },
  { label: "Vector kNN",   sublabel: "pgvector HNSW cosine",          color: "#8b5cf6" },
];

type Props = { mode: "mor" | "non-mor"; query: string };

export const SearchInProgress: React.FC<Props> = ({ mode, query }) => {
  const frame = useCurrentFrame();
  const isMor = mode === "mor";
  const accentColor = isMor ? VIOLET : "#f59e0b";
  const spinAngle = (frame * 6) % 360;

  return (
    <SceneWrapper subtitle="name.ai's hybrid semantic search runs behind the scenes: query → embed → vector + keyword → rerank → top 5 results">
    <AbsoluteFill style={{ padding: 30 }}>
      <BrowserFrame url={`domainbazaar.com/${mode}`}>
        <div style={{ padding: "36px 80px 24px", textAlign: "center" }}>
          {/* Searching bar */}
          <div style={{ maxWidth: 700, margin: "0 auto", display: "flex", borderRadius: 18, overflow: "hidden", border: `2px solid ${accentColor}`, boxShadow: `0 0 0 4px ${accentColor}22`, marginBottom: 40 }}>
            <div style={{ flex: 1, padding: "18px 24px", fontSize: 20, color: "#64748b", background: "#fff" }}>{query}</div>
            <div style={{ background: accentColor, color: "#fff", padding: "18px 36px", fontSize: 16, fontWeight: 700, display: "flex", alignItems: "center", gap: 10 }}>
              <svg style={{ transform: `rotate(${spinAngle}deg)`, width: 20, height: 20 }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                <circle cx="12" cy="12" r="10" strokeOpacity={0.25} />
                <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
              </svg>
              Searching…
            </div>
          </div>

          {/* Pipeline diagram */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0, flexWrap: "nowrap" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {PIPELINE_STEPS.map((step, i) => {
                const lit = interpolate(frame - i * 8, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                return (
                  <div key={step.label} style={{ display: "flex", alignItems: "center", gap: 12, opacity: 0.35 + 0.65 * lit }}>
                    <div style={{ background: lit > 0.5 ? step.color : "#e2e8f0", color: lit > 0.5 ? "#fff" : "#94a3b8", borderRadius: 10, padding: "10px 20px", fontSize: 15, fontWeight: 700, minWidth: 170, textAlign: "center" }}>
                      {step.label}
                    </div>
                    <div style={{ fontSize: 13, color: "#94a3b8", width: 180 }}>{step.sublabel}</div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", alignItems: "center", padding: "0 20px" }}>
              <div style={{ height: 2, width: 40, background: TEAL, opacity: interpolate(frame - 20, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }} />
              <div style={{ color: TEAL, fontSize: 22, opacity: interpolate(frame - 22, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>▶</div>
            </div>

            {["RRF Fusion", "Rerank"].map((label, i) => {
              const op = interpolate(frame - (24 + i * 10), [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return (
                <React.Fragment key={label}>
                  <div style={{ opacity: op, background: i === 1 ? TEAL : "#6366f1", color: "#fff", borderRadius: 10, padding: "12px 20px", fontSize: 16, fontWeight: 700 }}>
                    {label}
                  </div>
                  {i === 0 && <div style={{ color: TEAL, fontSize: 22, padding: "0 8px", opacity: op }}>▶</div>}
                </React.Fragment>
              );
            })}

            <div style={{ color: TEAL, fontSize: 22, padding: "0 8px", opacity: interpolate(frame - 44, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>▶</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: TEAL, opacity: interpolate(frame - 46, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
              Top 5 Results
            </div>
          </div>
        </div>
      </BrowserFrame>

      <Annotation text="Hybrid search: vector similarity + keyword trigrams + cross-encoder rerank — ~1–2 s server-side" delay={20} />
    </AbsoluteFill>
    </SceneWrapper>
  );
};
