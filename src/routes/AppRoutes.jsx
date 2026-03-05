// src/features/products/ProductsPage.jsx
import React from "react";
import { useProducts } from "./hooks/useProducts";
import ProductsToolbar from "./components/ProductsToolbar";
import ProductSkeletonGrid from "./components/ProductSkeletonGrid";
import ProductGrid from "./components/ProductGrid";
import ErrorState from "./components/ErrorState";

/*************  ✨ Windsurf Command ⭐  *************/
/**
 * A page that displays a list of products, with features like
 * stale-while-revalidate, exponential backoff retry, and
 * in-flight deduping.
 *
 * @returns {JSX.Element} A React component that displays a list of products.
 */
/*******  11c97aa3-ab8c-40d6-b2e8-aee7b7e0b0e1  *******/export default function ProductsPage() {
  const {
    status,
    products,
    error,
    meta,
    source,
    reload,
    softReload,
    reloadPromiseChain,
    invalidateCache,
  } = useProducts({ ttlMs: 60_000 });

  const isLoading = status === "loading";
  const isError = status === "error";

  return (
    <section style={{ padding: 16, maxWidth: 1100, margin: "0 auto" }}>
      <header style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
        <div>
          <h1 style={{ margin: 0 }}>Products</h1>
          <p style={{ margin: "6px 0 0", opacity: 0.75 }}>
            Source: <strong>{source ?? "-"}</strong>{" "}
            {meta?.lastFetchTs ? (
              <>
                • Last fetch: <strong>{new Date(meta.lastFetchTs).toLocaleString()}</strong>
              </>
            ) : null}
            {meta?.attempts ? (
              <>
                {" "}• Attempts: <strong>{meta.attempts}</strong>
              </>
            ) : null}
          </p>
        </div>

        <ProductsToolbar
          loading={isLoading}
          onSoftRefresh={softReload}
          onHardRefresh={reload}
          onHardRefreshPromiseChain={reloadPromiseChain}
          onInvalidateCache={invalidateCache}
        />
      </header>

      <main style={{ marginTop: 16 }}>
        {isError ? (
          <ErrorState message={error} onRetry={reload} />
        ) : isLoading && products.length === 0 ? (
          <ProductSkeletonGrid count={12} />
        ) : (
          <>
            {/* If SWR returns stale cache quickly, we show data + can show a subtle loading hint */}
            {isLoading && products.length > 0 ? (
              <div aria-live="polite" style={{ marginBottom: 10, opacity: 0.7 }}>
                Refreshing…
              </div>
            ) : null}
            <ProductGrid products={products} />
          </>
        )}
      </main>
    </section>
  );
}