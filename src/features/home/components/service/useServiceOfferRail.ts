import { useEffect, useState } from "react";

const STEP_MS = 3400;

/** Cycles the open service card. Hover pauses the cycle (SRP). */
export function useServiceOfferRail(count: number) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (count < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % count);
    }, STEP_MS);

    return () => window.clearInterval(timer);
  }, [count, paused]);

  const focus = (index: number) => {
    setActive(index);
    setPaused(true);
  };

  return {
    active,
    focus,
    resume: () => setPaused(false),
  };
}
