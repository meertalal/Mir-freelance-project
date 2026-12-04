import { useEffect, useState } from "react";

const STEP_MS = 3800;

function columnsForWidth(width: number) {
  if (width >= 1280) return 3;
  if (width >= 768) return 2;
  return 1;
}

/** Auto-advancing review track. Arrows step one card (SRP). */
export function useReviewCarousel(count: number) {
  const [index, setIndex] = useState(0);
  const [columns, setColumns] = useState(1);
  const [paused, setPaused] = useState(false);
  const maxIndex = Math.max(0, count - columns);

  useEffect(() => {
    const update = () => setColumns(columnsForWidth(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    setIndex((current) => Math.min(current, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    if (count < 2 || paused || maxIndex === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, STEP_MS);

    return () => window.clearInterval(timer);
  }, [count, paused, maxIndex]);

  const step = (direction: -1 | 1) => {
    setIndex((current) => {
      const next = current + direction;
      if (next < 0) return maxIndex;
      if (next > maxIndex) return 0;
      return next;
    });
  };

  return {
    index,
    columns,
    pause: () => setPaused(true),
    resume: () => setPaused(false),
    previous: () => step(-1),
    next: () => step(1),
  };
}
