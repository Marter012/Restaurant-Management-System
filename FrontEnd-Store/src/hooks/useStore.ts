import { useCallback, useEffect, useRef, useState } from "react";
import { getStoreInfo } from "../services/store/storeService.ts";
import { getStoreProducts, getUnavailableIngredients } from "../services/catalog/productService.ts";
import { getStorePromotions } from "../services/catalog/promotionService.ts";
import { StoreWebSocketService } from "../services/store/storeWebSocketService.ts";
import type { StoreInfo, StoreProduct, StorePromotion } from "../types/store.ts";

const sameData = (left: unknown, right: unknown) => JSON.stringify(left) === JSON.stringify(right);

export const useStore = () => {
  const [store, setStore] = useState<StoreInfo | null>(null);
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [promotions, setPromotions] = useState<StorePromotion[]>([]);
  const [unavailableIngredients, setUnavailableIngredients] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshRequired, setRefreshRequired] = useState(false);
  const storeRef = useRef<StoreInfo | null>(null);
  const requestInFlight = useRef(false);
  const initialLoadComplete = useRef(false);
  const pendingRefresh = useRef<number | null>(null);

  useEffect(() => {
    storeRef.current = store;
  }, [store]);

  const syncStore = useCallback(async (initial = false) => {
    if (requestInFlight.current) return;
    requestInFlight.current = true;
    try {
      const latestStore = await getStoreInfo();
      const previousStore = storeRef.current;
      if (previousStore && !initial) {
        const operationalStateChanged =
          previousStore.cash_register_open !== latestStore.cash_register_open ||
          previousStore.public_sales_enabled !== latestStore.public_sales_enabled;
        if (operationalStateChanged) setRefreshRequired(true);
      }
      storeRef.current = latestStore;
      setError("");
      setStore((current) => sameData(current, latestStore) ? current : latestStore);

      const [productResult, unavailableResult, promotionResult] = await Promise.allSettled([
        getStoreProducts(),
        getUnavailableIngredients(),
        getStorePromotions(),
      ]);
      if (productResult.status === "fulfilled") {
        setError("");
        setProducts((current) => sameData(current, productResult.value) ? current : productResult.value);
      } else if (initial) {
        setError("No pudimos cargar el catálogo de productos. Verificá tu conexión e intentá nuevamente.");
      }
      if (unavailableResult.status === "fulfilled") {
        const normalized = unavailableResult.value.map((value) => value.toLocaleLowerCase("es"));
        setUnavailableIngredients((current) => sameData(current, normalized) ? current : normalized);
      }
      if (promotionResult.status === "fulfilled") {
        setPromotions((current) => sameData(current, promotionResult.value) ? current : promotionResult.value);
      }
    } catch {
      if (initial) setError("No pudimos conectar con la tienda. Revisá tu conexión e intentá nuevamente.");
    } finally {
      requestInFlight.current = false;
      if (initial) {
        initialLoadComplete.current = true;
        setLoading(false);
      }
      // If a change arrived during a request, do not lose that invalidation.
      if (pendingRefresh.current === -1) {
        pendingRefresh.current = window.setTimeout(() => {
          pendingRefresh.current = null;
          if (document.visibilityState === "visible") void syncStore(false);
        }, 100);
      }
    }
  }, []);

  const scheduleSync = useCallback(() => {
    if (pendingRefresh.current !== null && pendingRefresh.current !== -1) {
      window.clearTimeout(pendingRefresh.current);
    }
    if (requestInFlight.current) {
      pendingRefresh.current = -1;
      return;
    }
    pendingRefresh.current = window.setTimeout(() => {
      pendingRefresh.current = null;
      if (document.visibilityState === "visible") void syncStore(false);
    }, 250);
  }, [syncStore]);

  useEffect(() => {
    let active = true;
    const socket = new StoreWebSocketService();
    void syncStore(true);
    const queueStoreRefresh = () => {
      if (!active) return;
      if (initialLoadComplete.current) scheduleSync();
      else pendingRefresh.current = -1;
    };
    socket.connect(queueStoreRefresh, (connected) => {
      // A reconnect may have missed events while the browser was offline.
      if (connected) queueStoreRefresh();
    });

    const refresh = () => {
      if (active && document.visibilityState === "visible" && initialLoadComplete.current) scheduleSync();
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") refresh();
    };
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      active = false;
      socket.disconnect();
      if (pendingRefresh.current !== null && pendingRefresh.current !== -1) window.clearTimeout(pendingRefresh.current);
      pendingRefresh.current = null;
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [scheduleSync, syncStore]);

  const retry = useCallback(() => {
    if (requestInFlight.current) return;
    setLoading(true);
    setError("");
    void syncStore(true);
  }, [syncStore]);

  return {
    store,
    products,
    promotions,
    unavailableIngredients,
    loading,
    error,
    refreshRequired,
    retry,
  };
};
