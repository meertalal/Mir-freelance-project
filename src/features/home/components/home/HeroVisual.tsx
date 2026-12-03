import HeroShowcase from "./HeroShowcase";

export default function HeroVisual() {
  return (
    <div className="relative z-10 flex min-w-0 flex-1 items-center justify-center motion-safe:animate-[heroVisualReveal_1100ms_cubic-bezier(0.22,1,0.36,1)_180ms_both] max-[1279px]:mt-8 max-[767px]:mt-4">
      <HeroShowcase />
    </div>
  );
}
