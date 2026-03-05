// src/api/productsClient.js
const PRODUCTS_URL = "https://dummyjson.com/products";

/**
 * Professional client:
 * - Closure-based memory: attempts, lastFetchTs, cache, inFlightPromise
 * - TTL caching + stale-while-revalidate behavior enabled via options
 * - In-flight dedupe to avoid duplicate network calls
 * - Retry with exponential backoff (configurable)
 */
export function createProductsClient() {
  let attempts = 0;
  let lastFetchTs = 0;
  let cache = null; // { data, ts }
  let inFlightPromise = null;

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  async function fetchWithRetry(url, { signal, retries = 2, baseDelayMs = 250 } = {}) {
    let err;
    for (let i = 0; i <= retries; i++) {
      try {
        const res = await fetch(url, { signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      } catch (e) {
        err = e;
        // Abort should surface immediately
        if (signal?.aborted) throw e;
        if (i < retries) {
          const backoff = baseDelayMs * Math.pow(2, i);
          await sleep(backoff);
        }
      }
    }
    throw err;
  }

  /**
   * getProducts supports:
   * - ttlMs: cache freshness window
   * - force: bypass cache
   * - swr: if cache exists but stale, return cache immediately AND refresh in background
   * - signal: AbortController support
   */
  function getProducts({ ttlMs = 60_000, force = false, swr = true, signal } = {}) {
    const now = Date.now();
    const hasCache = !!cache;
    const isFresh = hasCache && now - cache.ts <= ttlMs;

    // Fresh cache and not forced → instant return
    if (!force && isFresh) {
      return Promise.resolve({ data: cache.data, meta: getMeta(), source: "cache-fresh" });
    }

    // SWR: stale cache exists and not forced → return stale immediately, refresh in background
    if (!force && swr && hasCache && !isFresh) {
      // Kick off background refresh (deduped)
      void refresh({ ttlMs, signal }).catch(() => {});
      return Promise.resolve({ data: cache.data, meta: getMeta(), source: "cache-stale" });
    }

    // Otherwise fetch (deduped)
    return refresh({ ttlMs, signal });
  }

  function refresh({ ttlMs = 60_000, signal } = {}) {
    if (inFlightPromise) return inFlightPromise;

    attempts += 1;

    inFlightPromise = fetchWithRetry(PRODUCTS_URL, { signal, retries: 2, baseDelayMs: 250 })
      .then((json) => {
        // dummyjson returns { products: [...], total, skip, limit }
        cache = { data: json, ts: Date.now() };
        lastFetchTs = cache.ts;
        return { data: cache.data, meta: getMeta(), source: "network" };
      })
      .finally(() => {
        inFlightPromise = null;
      });

    return inFlightPromise;
  }

  function invalidate() {
    cache = null;
  }

  function getMeta() {
    return {
      attempts,
      lastFetchTs,
      cacheTs: cache?.ts ?? 0,
      hasCache: !!cache,
    };
  }

  return { getProducts, refresh, invalidate, getMeta };
}

// Create a singleton client instance for the app (simple in-memory cache)
export const productsClient = createProductsClient();