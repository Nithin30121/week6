// src/features/products/hooks/useProducts.js
import { useEffect, useMemo, useReducer, useRef, useCallback } from "react";
import { productsClient } from "../../../api/productsClient";

const initialState = {
  status: "idle", // idle | loading | success | error
  data: null,
  error: null,
  source: null,   // cache-fresh | cache-stale | network
  meta: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "LOADING":
      return { ...state, status: "loading", error: null };
    case "SUCCESS":
      return {
        ...state,
        status: "success",
        data: action.payload.data,
        source: action.payload.source,
        meta: action.payload.meta,
        error: null,
      };
    case "ERROR":
      return { ...state, status: "error", error: action.payload };
    default:
      return state;
  }
}

export function useProducts({ ttlMs = 60_000 } = {}) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Prevent stale updates:
  // - requestSeq increments each time we trigger a load
  // - only the latest request is allowed to update state
  const requestSeq = useRef(0);

  // Abort in-flight requests on unmount or refresh
  const abortRef = useRef(null);

  const load = useCallback(
    async ({ force = false } = {}) => {
      // Increment request sequence to mark "latest request"
      const seq = ++requestSeq.current;

      // Abort any previous request
      abortRef.current?.abort?.();
      const controller = new AbortController();
      abortRef.current = controller;

      dispatch({ type: "LOADING" });

      try {
        // async/await version
        const result = await productsClient.getProducts({
          ttlMs,
          force,
          swr: true,
          signal: controller.signal,
        });

        // Race/stale guard: ignore if not latest
        if (seq !== requestSeq.current) return;

        dispatch({ type: "SUCCESS", payload: result });
      } catch (e) {
        if (controller.signal.aborted) return;
        if (seq !== requestSeq.current) return;
        dispatch({ type: "ERROR", payload: e instanceof Error ? e.message : String(e) });
      }
    },
    [ttlMs]
  );

  // Promise chain version (explicit requirement)
  const loadWithPromiseChain = useCallback(
    ({ force = false } = {}) => {
      const seq = ++requestSeq.current;

      abortRef.current?.abort?.();
      const controller = new AbortController();
      abortRef.current = controller;

      dispatch({ type: "LOADING" });

      return productsClient
        .getProducts({ ttlMs, force, swr: true, signal: controller.signal })
        .then((result) => {
          if (seq !== requestSeq.current) return;
          dispatch({ type: "SUCCESS", payload: result });
        })
        .catch((e) => {
          if (controller.signal.aborted) return;
          if (seq !== requestSeq.current) return;
          dispatch({ type: "ERROR", payload: e instanceof Error ? e.message : String(e) });
        });
    },
    [ttlMs]
  );

  useEffect(() => {
    // Initial load
    load();
    return () => abortRef.current?.abort?.();
  }, [load]);

  const products = useMemo(() => state.data?.products ?? [], [state.data]);

  return {
    ...state,
    products,
    reload: () => load({ force: true }),
    softReload: () => load({ force: false }),
    reloadPromiseChain: () => loadWithPromiseChain({ force: true }),
    invalidateCache: () => productsClient.invalidate(),
  };
}