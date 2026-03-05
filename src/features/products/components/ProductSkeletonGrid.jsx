// src/features/products/components/ProductSkeletonGrid.jsx
import React from "react";

function SkeletonCard() {
  return (
    <div
      aria-hidden="true"
      style={{
        border: "1px solid rgba(0,0,0,0.08)",
        borderRadius: 12,
        padding: 12,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div style={{ width: "100%", aspectRatio: "16/10", borderRadius: 10, background: "rgba(0,0,0,0.08)" }} />
      <div style={{ height: 14, width: "70%", borderRadius: 8, background: "rgba(0,0,0,0.08)" }} />
      <div style={{ height: 12, width: "95%", borderRadius: 8, background: "rgba(0,0,0,0.06)" }} />
      <div style={{ height: 12, width: "85%", borderRadius: 8, background: "rgba(0,0,0,0.06)" }} />
      <div style={{ height: 32, width: "50%", borderRadius: 10, background: "rgba(0,0,0,0.08)" }} />
    </div>
  );
}

export default function ProductSkeletonGrid({ count = 12 }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading products"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: 12,
      }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}