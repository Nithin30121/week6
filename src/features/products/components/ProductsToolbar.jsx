// src/features/products/components/ProductsToolbar.jsx
import React from "react";

export default function ProductsToolbar({
  loading,
  onSoftRefresh,
  onHardRefresh,
  onHardRefreshPromiseChain,
  onInvalidateCache,
}) {
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <button disabled={loading} onClick={onSoftRefresh}>
        Soft refresh (cache/SWR)
      </button>
      <button disabled={loading} onClick={onHardRefresh}>
        Hard refresh (async/await)
      </button>
      <button disabled={loading} onClick={onHardRefreshPromiseChain}>
        Hard refresh (promise chain)
      </button>
      <button disabled={loading} onClick={onInvalidateCache}>
        Invalidate cache
      </button>
    </div>
  );
}