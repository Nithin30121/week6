// src/features/products/components/ProductCard.jsx
import React, { memo } from "react";

function ProductCard({ product }) {
  const { title, description, price, rating, stock, thumbnail, brand, category } = product;

  return (
    <article
      style={{
        border: "1px solid rgba(0,0,0,0.12)",
        borderRadius: 12,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        background: "white",
        color: "#213547",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
    >
      <div style={{ 
        width: "100%", 
        aspectRatio: "16/10", 
        overflow: "hidden",
        background: "#f5f5f5",
        borderBottom: "2px solid rgba(0,0,0,0.08)"
      }}>
        <img
          src={thumbnail}
          alt={title}
          loading="lazy"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>

      <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start" }}>
          <h3 style={{ margin: 0, fontSize: 16, lineHeight: 1.2, flex: 1 }}>{title}</h3>
          <div style={{ fontWeight: 700, whiteSpace: "nowrap", fontSize: 18, color: "#1a73e8" }}>₹{price}</div>
        </div>

      <p style={{ margin: 0, opacity: 0.75, fontSize: 13, lineHeight: 1.4 }}>
        {description?.slice(0, 80)}{description?.length > 80 ? "…" : ""}
      </p>

      <div style={{ 
        display: "flex", 
        gap: 8, 
        flexWrap: "wrap", 
        fontSize: 12, 
        padding: "8px 10px",
        background: "rgba(0,0,0,0.03)",
        borderRadius: 8,
        marginTop: 4
      }}>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>⭐ {rating}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>📦 {stock}</span>
        {brand ? <span style={{ display: "flex", alignItems: "center" }}>🏷️ {brand}</span> : null}
        {category ? <span style={{ display: "flex", alignItems: "center" }}>📁 {category}</span> : null}
      </div>

      {/* Routing-ready hint: later this becomes a Link to /products/:id */}
      <button style={{ marginTop: "auto", padding: "10px 16px", fontSize: 14, fontWeight: 600 }}>
        View details
      </button>
      </div>
    </article>
  );
}

export default memo(ProductCard);