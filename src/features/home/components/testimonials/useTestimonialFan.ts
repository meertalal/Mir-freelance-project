import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import type { SiteTestimonial } from "../../../content/useContent";

export type FanSlot = "left" | "center" | "right";

export type FanSlide = {
  item: SiteTestimonial;
  slot: FanSlot;
  key: string;
};

const STEP_MS = 420;

/**
 * Carousel state for the 3-card fan (SRP).
 * Steps one index at a time so clicks feel smooth.
 */
export function useTestimonialFan(items: SiteTestimonial[]) {
  const total = items.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const indexRef = useRef(0);
  const animatingRef = useRef(false);
  const stepTimerRef = useRef<number | null>(null);

  const clearStepTimer = () => {
    if (stepTimerRef.current != null) {
      window.clearTimeout(stepTimerRef.current);
      stepTimerRef.current = null;
    }
  };

  useEffect(() => () => clearStepTimer(), []);

  const stepBy = useCallback(
    (delta: 1 | -1) => {
      if (total < 2 || animatingRef.current) return;
      animatingRef.current = true;
      const next = (indexRef.current + delta + total) % total;
      indexRef.current = next;
      setIndex(next);
      window.setTimeout(() => {
        animatingRef.current = false;
      }, STEP_MS);
    },
    [total],
  );

  const goPrev = useCallback(() => stepBy(-1), [stepBy]);
  const goNext = useCallback(() => stepBy(1), [stepBy]);

  /** Walk one-by-one to target (dots) — never jump. */
  const goTo = useCallback(
    (nextIndex: number) => {
      if (total < 2) return;
      const target = ((nextIndex % total) + total) % total;
      if (indexRef.current === target) return;

      clearStepTimer();
      animatingRef.current = true;

      const tick = () => {
        const from = indexRef.current;
        if (from === target) {
          animatingRef.current = false;
          stepTimerRef.current = null;
          return;
        }

        const forward = (target - from + total) % total;
        const backward = (from - target + total) % total;
        const delta: 1 | -1 = forward <= backward ? 1 : -1;
        const next = (from + delta + total) % total;
        indexRef.current = next;
        setIndex(next);
        stepTimerRef.current = window.setTimeout(tick, STEP_MS);
      };

      tick();
    },
    [total],
  );

  useEffect(() => {
    if (paused || total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(goNext, 7000);
    return () => window.clearInterval(timer);
  }, [paused, total, goNext]);

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    setTouchStartX(event.touches[0]?.clientX ?? null);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStartX == null) return;
    const delta =
      (event.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
    setTouchStartX(null);
    if (delta > 48) goPrev();
    if (delta < -48) goNext();
  };

  const slides: FanSlide[] = (() => {
    if (total === 0) return [];
    if (total === 1) {
      return [{ item: items[0], slot: "center", key: items[0].id }];
    }

    const safeIndex = total > 0 ? Math.min(index, total - 1) : 0;

    const prev = items[(safeIndex - 1 + total) % total];
    const curr = items[safeIndex];
    const next = items[(safeIndex + 1) % total];

    // Stable keys so cards animate between slots (suffix if left===right id)
    const leftKey = prev.id === next.id ? `${prev.id}-left` : prev.id;
    const rightKey = prev.id === next.id ? `${next.id}-right` : next.id;

    return [
      { item: prev, slot: "left", key: leftKey },
      { item: curr, slot: "center", key: curr.id },
      { item: next, slot: "right", key: rightKey },
    ];
  })();

  return {
    index,
    total,
    slides,
    goPrev,
    goNext,
    goTo,
    paused,
    setPaused,
    handleTouchStart,
    handleTouchEnd,
  };
}
