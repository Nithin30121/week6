import { useProducts } from "./hooks/useProducts";
import ProductsToolbar from "./components/ProductsToolbar";
import ProductSkeletonGrid from "./components/ProductSkeletonGrid";
import ErrorState from "./components/ErrorState";
import ProductGrid from "./components/ProductGrid";

export default function ProductsPage() {
  const {
    status,
    products,
    error,
    source,
    meta,
    reload,
    softReload,
    reloadPromiseChain,
    invalidateCache,
  } = useProducts({ ttlMs: 60_000 });

  const loading = status === "loading";

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ marginBottom: 16, textAlign: "left" }}>Products</h1>

      <ProductsToolbar
        loading={loading}
        onSoftRefresh={softReload}
        onHardRefresh={reload}
        onHardRefreshPromiseChain={reloadPromiseChain}
        onInvalidateCache={invalidateCache}
      />

      {meta && (
        <div style={{ marginTop: 12, fontSize: 13, opacity: 0.7 }}>
          Source: <strong>{source}</strong> | Age: {meta.age}ms | Stale:{" "}
          {meta.isStale ? "yes" : "no"}
        </div>
      )}

      <div style={{ marginTop: 24 }}>
        {status === "loading" && !products.length && <ProductSkeletonGrid />}
        {status === "error" && <ErrorState message={error} onRetry={reload} />}
        {status === "success" && products.length > 0 && (
          <ProductGrid products={products} />
        )}
        {status === "success" && products.length === 0 && (
          <div>No products found.</div>
        )}
      </div>
    </div>
  );
}
