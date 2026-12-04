import HeroSectionContent from "./HeroSectionContent";
import HeroVisual from "./HeroVisual";
import { homePageHeroFromTopClass, pageHeroViewportClass, pageHeroViewportContentClass } from "../../../../components/shared/section.styles";

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className={`hero-section relative isolate w-full overflow-hidden bg-[#F5F4F2] ${homePageHeroFromTopClass} ${pageHeroViewportClass}`}
      data-no-reveal
    >
      <div
        aria-hidden="true"
        className="hero-background pointer-events-none absolute inset-0 -z-10 bg-[url('/image/home-hero/global-connections-world-map.webp')] bg-cover bg-center bg-no-repeat"
      />
      <div
        className={[
          "relative z-10 mx-auto w-[calc(100%-3rem)] max-w-[1280px]",
          "flex flex-col xl:flex-row xl:items-center xl:gap-10",
          "py-12 xl:py-16 2xl:py-20",
          pageHeroViewportContentClass,
        ].join(" ")}
      >
        <div className="relative z-10 min-w-0 flex-1 pb-6 xl:pb-8 2xl:pb-10">
          <HeroSectionContent />
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
