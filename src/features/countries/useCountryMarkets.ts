import { useSyncExternalStore } from "react";
import { publicJson } from "../admin/api/client";
import type { CountryMarket } from "../admin/api/countries";

let current: CountryMarket[] = [];
let request: Promise<void> | null = null;
const listeners = new Set<() => void>();

function load() {
  if (request) return request;

  request = publicJson<{ data?: CountryMarket[] }>("/api/countries/markets")
    .then((payload) => {
      if (Array.isArray(payload?.data)) {
        current = payload.data;
        listeners.forEach((notify) => notify());
      }
    })
    .finally(() => {
      request = null;
    });

  return request;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  void load();
  window.addEventListener("focus", load);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("focus", load);
  };
}

function snapshot() {
  return current;
}

export function useCountryMarkets() { return useSyncExternalStore(subscribe, snapshot, snapshot); }
