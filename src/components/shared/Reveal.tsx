import { useRef, type ReactNode } from "react";
import { useReveal } from "../../hooks/useReveal";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** up = from below (default), down = from above */
  direction?: "up" | "down";
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reveal = useReveal(ref, delay, direction);

  return (
    <div ref={ref} style={reveal.style} className={`${reveal.className} ${className}`}>
      {children}
    </div>
  );
}
