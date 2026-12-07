/** Shared decorative light-blue wave and world-map background for page hero sections. */
export default function PageHeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <img
        src="/image/background-image/all-hero-section.webp"
        alt=""
        fetchPriority="high"
        decoding="async"
        className="h-full w-full object-cover object-center motion-safe:animate-slow-zoom"
      />
      <div className="hero-glow-pulse absolute inset-0 bg-[radial-gradient(ellipse_at_78%_48%,rgba(217,233,255,0.45)_0%,rgba(217,233,255,0.12)_28%,transparent_54%)]" />
    </div>
  );
}
