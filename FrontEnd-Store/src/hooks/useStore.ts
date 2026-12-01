import { useCallback, useEffect, useRef, useState } from "react";
import { getStoreInfo } from "../services/store/storeService.ts";
import { getStoreProducts, getUnavailableIngredients } from "../services/catalog/productService.ts";
import { getStorePromotions } from "../services/catalog/promotionService.ts";
import { StoreWebSocketService } from "../services/store/storeWebSocketService.ts";
import { invalidatePublicRequestCache } from "../services/http/requestCache.ts";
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
  const pendingResource = useRef<string | undefined>(undefined);

  useEffect(() => {
    storeRef.current = store;
  }, [store]);

  const syncStore = useCallback(async (initial = false, resource?: string) => {
    if (requestInFlight.current) return;
    requestInFlight.current = true;
    try {
      const shouldLoadStore = initial || !resource || ["settings", "store", "cash_register"].includes(resource);
      const shouldLoadProducts = initial || !resource || ["settings", "product", "stock_movement", "catalog"].includes(resource);
      const shouldLoadUnavailable = initial || !resource || ["product", "stock_movement", "catalog"].includes(resource);
      const shouldLoadPromotions = initial || !resource || ["promotion", "catalog"].includes(resource);

      // En el arranque todas las fuentes públicas se solicitan en paralelo.
      const requests: Promise<void>[] = [];
      if (shouldLoadStore) requests.push(getStoreInfo().then((latestStore) => {
        const previousStore = storeRef.current;
        if (previousStore && !initial) {
          const changed = previousStore.cash_register_open !== latestStore.cash_register_open || previousStore.public_sales_enabled !== latestStore.public_sales_enabled;
          if (changed) setRefreshRequired(true);
        }
        storeRef.current = latestStore;
        setStore((current) => sameData(current, latestStore) ? current : latestStore);
      }));
      if (shouldLoadProducts) requests.push(getStoreProducts().then((data) => setProducts((current) => sameData(current, data) ? current : data)));
      if (shouldLoadUnavailable) requests.push(getUnavailableIngredients().then((data) => {
        const normalized = data.map((value) => value.toLocaleLowerCase("es"));
        setUnavailableIngredients((current) => sameData(current, normalized) ? current : normalized);
      }));
      if (shouldLoadPromotions) requests.push(getStorePromotions().then((data) => setPromotions((current) => sameData(current, data) ? current : data)));

      const results = await Promise.allSettled(requests);
      const failed = results.some((result) => result.status === "rejected");
      if (failed) {
        setError(initial
          ? "No pudimos cargar todos los datos de la tienda. Verificá tu conexión e intentá nuevamente."
          : "No se pudieron sincronizar algunos cambios. Se volverá a intentar al recuperar la conexión.");
      } else setError("");
    } catch {
      if (initial) setError("No pudimos conectar con la tienda. Revisá tu conexión e intentá nuevamente.");
    } finally {
      requestInFlight.current = false;
      if (initial) {
        initialLoadComplete.current = true;
        setLoading(false);
      }
      if (pendingRefresh.current === -1) {
        const resourceToRefresh = pendingResource.current === "*" ? undefined : pendingResource.current;
        pendingResource.current = undefined;
        pendingRefresh.current = window.setTimeout(() => {
          pendingRefresh.current = null;
          if (document.visibilityState === "visible") void syncStore(false, resourceToRefresh);
        }, 100);
      }
    }
  }, []);

  const scheduleSync = useCallback((resource?: string) => {
    if (pendingRefresh.current !== null && pendingRefresh.current !== -1) {
      window.clearTimeout(pendingRefresh.current);
    }
    if (requestInFlight.current) {
      pendingRefresh.current = -1;
      const incomingResource = resource ?? "*";
      pendingResource.current = !pendingResource.current || pendingResource.current === incomingResource
        ? incomingResource
        : "*";
      return;
    }
    pendingRefresh.current = window.setTimeout(() => {
      pendingRefresh.current = null;
      if (document.visibilityState === "visible") void syncStore(false, resource);
    }, 150);
  }, [syncStore]);

  useEffect(() => {
    let active = true;
    const socket = new StoreWebSocketService();
    let hasConnectedOnce = false;
    void syncStore(true);
    const queueStoreRefresh = (resource?: string) => {
      if (!active) return;
      if (initialLoadComplete.current) scheduleSync(resource);
      else {
        pendingRefresh.current = -1;
        pendingResource.current = resource ?? "*";
      }
    };
    socket.connect((event) => {
      if (event.notification && "Notification" in window && Notification.permission === "granted") {
        void navigator.serviceWorker?.ready.then((registration) => registration.showNotification(event.notification!.title, { body: event.notification!.body, data: { url: event.notification!.url || "/" } }));
      } else if (event.resource !== "notification") {
        invalidatePublicRequestCache();
        queueStoreRefresh(event.resource);
      }
    }, (connected) => {
      // La primera conexión acompaña la precarga inicial; sólo una reconexión
      // necesita reconciliar el estado para recuperar eventos perdidos.
      if (connected && hasConnectedOnce) queueStoreRefresh();
      if (connected) hasConnectedOnce = true;
    });

    return () => {
      active = false;
      socket.disconnect();
      if (pendingRefresh.current !== null && pendingRefresh.current !== -1) window.clearTimeout(pendingRefresh.current);
      pendingRefresh.current = null;
      pendingResource.current = undefined;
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
