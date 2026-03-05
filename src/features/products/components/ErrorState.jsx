// src/features/products/components/ErrorState.jsx
import React from "react";

export default function ErrorState({ message, onRetry }) {
  return (
    <div
      role="alert"
      style={{
        border: "1px solid rgba(255,0,0,0.25)",
        background: "rgba(255,0,0,0.06)",
        padding: 12,
        borderRadius: 12,
      }}
    >
      <div style={{ fontWeight: 700, marginBottom: 6 }}>Couldn’t load products</div>
      <div style={{ opacity: 0.85, marginBottom: 10 }}>{message}</div>
      <button onClick={onRetry}>Retry</button>
    </div>
  );
}