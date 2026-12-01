import { useSyncExternalStore } from "react";
import { apiUrl } from "../admin/api/client";
import type { CountryMarket } from "../admin/api/countries";

let current: CountryMarket[] = [];
let started = false;
const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!started) {
    started = true;
    void fetch(apiUrl("/api/countries/markets"), { headers: { Accept: "application/json" } })
      .then((response) => response.ok ? response.json() : null)
      .then((payload: { data?: CountryMarket[] } | null) => { if (Array.isArray(payload?.data)) current = payload.data; listeners.forEach((notify) => notify()); })
      .catch(() => listeners.forEach((notify) => notify()));
  }
  return () => { listeners.delete(listener); };
}
function snapshot() { return current; }
export function useCountryMarkets() { return useSyncExternalStore(subscribe, snapshot, snapshot); }
