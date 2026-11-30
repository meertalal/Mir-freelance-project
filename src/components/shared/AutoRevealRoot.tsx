import { useRef, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { useAutoReveal } from "../../hooks/useAutoReveal";

type AutoRevealRootProps = {
  children: ReactNode;
  mode?: "site" | "admin";
  className?: string;
};

/**
 * Layout wrapper: auto up-reveal for page sections / admin blocks.
 * Re-runs on route change (DRY site-wide motion).
 */
export default function AutoRevealRoot({
  children,
  mode = "site",
  className = "",
}: AutoRevealRootProps) {
  const ref = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useAutoReveal(ref, mode, [location.pathname, location.search]);

  return (
    <div
      ref={ref}
      key={location.pathname + location.search}
      className={`motion-safe:animate-page-reveal ${className}`}
    >
      {children}
    </div>
  );
}
