import { useSyncExternalStore } from "react";
import { publicJson } from "../admin/api/client";
import type { FaqEntry } from "../admin/api/tools";

let current: FaqEntry[] | null = null;
let started = false;
const listeners = new Set<() => void>();
function emit() { listeners.forEach((listener) => listener()); }
function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!started) {
    started = true;
    void publicJson<{ data?: FaqEntry[] }>("/api/faqs")
      .then((payload) => { if (Array.isArray(payload?.data)) current = payload.data; emit(); });
  }
  return () => { listeners.delete(listener); };
}
function snapshot() { return current; }
export function useFaqs() { return useSyncExternalStore(subscribe, snapshot, snapshot); }
