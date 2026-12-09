import { useEffect, useState } from "react";

const STEP_MS = 3400;

/** Cycles the open service card. Hover pauses the cycle (SRP). */
export function useServiceOfferRail(count: number) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(min-width: 1025px)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1025px)");
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (count < 2 || paused || !isDesktop) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % count);
    }, STEP_MS);

    return () => window.clearInterval(timer);
  }, [count, isDesktop, paused]);

  const focus = (index: number) => {
    setActive(index);
    setPaused(true);
  };

  const goTo = (index: number) => setActive(index);

  return {
    active,
    focus,
    goTo,
    resume: () => setPaused(false),
  };
}
