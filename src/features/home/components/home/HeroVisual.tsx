import HeroShowcase from "./HeroShowcase";

export default function HeroVisual() {
  return (
    <div className="relative z-10 order-2 flex min-w-0 flex-1 items-center justify-center motion-safe:animate-page-reveal max-[1024px]:mt-2 min-[1025px]:col-start-2 min-[1025px]:row-span-2 min-[1025px]:row-start-1 min-[1025px]:mt-0">
      <HeroShowcase />
    </div>
  );
}
