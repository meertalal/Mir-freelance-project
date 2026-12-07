import HeroSectionContent from "./HeroSectionContent";
import HeroVisual from "./HeroVisual";
import HeroTrustIndicators from "./HeroTrustIndicators";
import { homePageHeroFromTopClass, homePageHeroViewportClass } from "../../../../components/shared/section.styles";

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className={`hero-section relative isolate w-full overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FBFF_100%)] ${homePageHeroFromTopClass} ${homePageHeroViewportClass}`}
      data-no-reveal
    >
      <div
        aria-hidden="true"
        className="hero-background pointer-events-none absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(255,255,255,0.52)_0%,rgba(255,255,255,0.34)_52%,rgba(255,255,255,0.58)_100%)]"
      />
      <div
        className={[
          "relative z-10 mx-auto w-[calc(100%-3rem)] max-w-[1280px] origin-top scale-100",
          "flex flex-col min-[1025px]:grid min-[1025px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[1025px]:grid-rows-[auto_auto] min-[1025px]:items-start min-[1025px]:gap-x-8 xl:gap-x-10",
          "pb-8 pt-0 xl:pb-12 2xl:pb-16",
        ].join(" ")}
      >
        <div className="relative z-10 order-1 min-w-0 min-[1025px]:col-start-1 min-[1025px]:row-start-1">
          <HeroSectionContent />
        </div>
        <HeroVisual />
        <div className="relative z-10 order-3 min-w-0 min-[1025px]:col-start-1 min-[1025px]:row-start-2">
          <HeroTrustIndicators />
        </div>
      </div>
    </section>
  );
}
