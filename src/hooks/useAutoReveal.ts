import { useEffect, type DependencyList, type RefObject } from "react";

const SKIP_SELECTOR =
  "[data-no-reveal], .hero-section, [aria-hidden='true']";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function shouldSkip(node: HTMLElement) {
  return node.matches(SKIP_SELECTOR) || Boolean(node.closest(SKIP_SELECTOR));
}

function collectTargets(root: HTMLElement, mode: "site" | "admin") {
  const nodes = new Set<HTMLElement>();

  const push = (node: Element | null) => {
    if (!(node instanceof HTMLElement)) return;
    if (shouldSkip(node)) return;
    nodes.add(node);
  };

  root
    .querySelectorAll<HTMLElement>("section, [data-reveal]")
    .forEach((node) => push(node));

  if (mode === "admin") {
    root.querySelectorAll<HTMLElement>(":scope > *").forEach((node) => push(node));

    // Cards / panels across all admin modules (incl. async-loaded)
    root
      .querySelectorAll<HTMLElement>(
        ".admin-reveal-item, [data-reveal], section, form, table, article",
      )
      .forEach((node) => push(node));

    // Page title blocks
    root
      .querySelectorAll<HTMLElement>(":scope > * > h1, :scope > div > h1")
      .forEach((node) => {
        const block = node.parentElement;
        if (block instanceof HTMLElement) push(block);
        else push(node);
      });
  }

  return [...nodes];
}

/**
 * Bidirectional scroll reveal — same up animation when
 * entering from above OR below. Admin: cards + async DOM too.
 */
export function useAutoReveal(
  rootRef: RefObject<HTMLElement | null>,
  mode: "site" | "admin" = "site",
  deps: DependencyList = [],
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;

    const observed = new WeakSet<HTMLElement>();

    if (prefersReducedMotion()) {
      collectTargets(root, mode).forEach((node) => {
        node.classList.add("reveal-up", "is-revealed");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const node = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            node.classList.add("is-revealed");
          } else {
            node.classList.remove("is-revealed");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -4% 0px" },
    );

    const bind = (targets: HTMLElement[]) => {
      targets.forEach((node, index) => {
        if (observed.has(node)) return;
        observed.add(node);
        node.classList.add("reveal-up");
        if (!node.style.getPropertyValue("--reveal-delay")) {
          node.style.setProperty(
            "--reveal-delay",
            `${Math.min(index * 45, 280)}ms`,
          );
        }
        observer.observe(node);
      });
    };

    bind(collectTargets(root, mode));

    // Admin pages load data async — pick up new cards/tables
    const mutation =
      mode === "admin"
        ? new MutationObserver(() => {
            bind(collectTargets(root, mode));
          })
        : null;

    mutation?.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rootRef, mode, ...deps]);
}
