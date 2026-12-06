import { useEffect, useState } from "react";

const STEP_MS = 3800;

function columnsForWidth(width: number) {
  if (width >= 1280) return 3;
  if (width >= 1200) return 2;
  return 1;
}

/** Auto-advancing review track. Arrows step one card (SRP). */
export function useReviewCarousel(count: number) {
  const [index, setIndex] = useState(0);
  const [columns, setColumns] = useState(1);
  const [paused, setPaused] = useState(false);
  const maxIndex = Math.max(0, count - columns);
  const visibleIndex = Math.min(index, maxIndex);

  useEffect(() => {
    const update = () => setColumns(columnsForWidth(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (count < 2 || paused || maxIndex === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, STEP_MS);

    return () => window.clearInterval(timer);
  }, [count, paused, maxIndex]);

  const step = (direction: -1 | 1) => {
    const next = visibleIndex + direction;
    if (next < 0) setIndex(maxIndex);
    else if (next > maxIndex) setIndex(0);
    else setIndex(next);
  };

  return {
    index: visibleIndex,
    columns,
    pause: () => setPaused(true),
    resume: () => setPaused(false),
    previous: () => step(-1),
    next: () => step(1),
  };
}
