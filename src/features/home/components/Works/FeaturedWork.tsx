import { useEffect, useMemo, useRef, useState, type TouchEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../../data/works.data";
import { innerContainerClass, innerSectionClass } from "../../../../components/shared/section.styles";
import { siteUrl } from "../../../../data/seo.data";
import SectionHeader from "../../../../components/shared/SectionHeader";
import Reveal from "../../../../components/shared/Reveal";
import { getCountryMarketFlag } from "../../../countries/countryMarketImages";
import { useCountryMarkets } from "../../../countries/useCountryMarkets";
import type { Project } from "../../types/works.types";
import { resolveImageUrl } from "../../../../utils/resolveImageUrl";

const CASE_EYEBROW = "";
const CASE_TITLE = "Where Ideas Take Shape";
const CASE_DESCRIPTION = "Bringing bold ideas to life through thoughtful design and innovative digital solutions.";
const COUNTRY_FLAGS: Record<string, string> = {
  Bahrain: "🇧🇭",
  Canada: "🇨🇦",
  Australia: "🇦🇺",
  USA: "🇺🇸",
  UK: "🇬🇧",
  UAE: "🇦🇪",
  Oman: "🇴🇲",
};

export default function FeaturedWork() {
  const slides = useMemo(() => projects, []);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const goToSlide = (index: number) => {
    setActiveIndex(((index % slides.length) + slides.length) % slides.length);
  };

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActiveIndex((i) => (i + 1) % slides.length), 5000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    setPaused(true);
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartXRef.current;
    const end = event.changedTouches[0]?.clientX ?? null;
    touchStartXRef.current = null;
    if (start === null || end === null || Math.abs(start - end) < 40) return;
    goToSlide(activeIndex + (start > end ? 1 : -1));
  };

  const activeProject = slides[activeIndex];

  return (
    <section
      id="featured-work"
      aria-labelledby="featured-work-title"
      className={`${innerSectionClass} scroll-mt-20 bg-[#F7FAFF] sm:scroll-mt-24`}
    >
      <div className={`relative z-10 ${innerContainerClass}`}>
        <Reveal>
          <SectionHeader
            titleId="featured-work-title"
            eyebrow={CASE_EYEBROW}
            title={CASE_TITLE}
            description={CASE_DESCRIPTION}
            descriptionClassName="text-section-subtitle"
            align="center"
            alignLg="center"
          />
        </Reveal>

        <Reveal delay={80}>
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="featured-work-carousel relative mx-auto w-full max-w-[820px] min-h-[360px] min-[1200px]:max-w-[980px] min-[1200px]:min-h-[420px] xl:max-w-[1100px] xl:min-h-[460px]"
          >
            <CaseStudyCard
              key={`case-study-${activeIndex}`}
              project={activeProject}
              isActive
              total={slides.length}
            />
            <button
              type="button"
              aria-label="Previous case study"
              onClick={() => goToSlide(activeIndex - 1)}
              className="absolute left-3 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-0 bg-[#1670F5] text-white shadow-[0_10px_24px_rgba(22,112,245,0.35)] transition hover:bg-[#0e5ed6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2878D8] max-[767px]:left-0 max-[767px]:h-[30px] max-[767px]:w-[30px] min-[768px]:max-[1199px]:left-[calc(12%-60px)] min-[768px]:max-[1199px]:h-[52px] min-[768px]:max-[1199px]:w-[52px] min-[1200px]:left-[-60px] min-[1200px]:h-[36px] min-[1200px]:w-[36px]"
            >
              <ArrowRight size={16} className="rotate-180 text-white" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next case study"
              onClick={() => goToSlide(activeIndex + 1)}
              className="absolute right-3 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-0 bg-[#1670F5] text-white shadow-[0_10px_24px_rgba(22,112,245,0.35)] transition hover:bg-[#0e5ed6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2878D8] max-[767px]:right-0 max-[767px]:h-[30px] max-[767px]:w-[30px] min-[768px]:max-[1199px]:right-[calc(12%-60px)] min-[768px]:max-[1199px]:h-[52px] min-[768px]:max-[1199px]:w-[52px] min-[1200px]:right-[-60px] min-[1200px]:h-[36px] min-[1200px]:w-[36px]"
            >
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="mx-auto mt-10 flex w-fit flex-row items-center gap-3 lg:mt-12 lg:gap-4">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to case study ${i + 1}`}
                aria-current={i === activeIndex ? "step" : undefined}
                onClick={() => goToSlide(i)}
                className={`h-[7px] w-[7px] rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? "bg-[#1670F5] shadow-[0_0_0_6px_rgba(22,112,245,0.35)]"
                    : "bg-[#d4d4d4] hover:bg-[#b8b8b8]"
                }`} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

interface CaseStudyCardProps {
  project: Project;
  isActive: boolean;
  total: number;
}

function CaseStudyCard({
  project,
  isActive,
  total,
}: CaseStudyCardProps) {
  const markets = useCountryMarkets();
  if (total <= 1 && !isActive) return null;

  const flagPath = getCountryMarketFlag(markets, project.country);
  const flagImage = flagPath ? resolveImageUrl(flagPath, siteUrl) : "";
  const fallbackFlag = COUNTRY_FLAGS[project.country ?? ""] ?? "";

  return (
    <Link
      to={project.href}
      aria-label={`View ${project.title} case study`}
      className={[
        "block overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-[0_35px_70px_-20px_rgba(15,48,91,0.16)]",
        isActive ? "z-10 relative opacity-100 scale-100" : "z-0 opacity-0 scale-90 pointer-events-none",
        "featured-work-card mx-auto w-full max-w-[820px] min-h-[360px] rounded-[2.5rem] bg-[#f2f2f2] max-[767px]:w-[78%] max-[767px]:!h-[500px] min-[768px]:max-[1024px]:w-[76%] min-[768px]:max-[1199px]:min-h-[400px]",
        isActive ? "min-[1200px]:max-w-[980px] min-[1200px]:h-[420px] min-[1200px]:rounded-[3rem]" : "min-[1200px]:max-w-[720px] min-[1200px]:h-[340px] min-[1200px]:rounded-[2.5rem]",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="relative h-full w-full overflow-hidden flex flex-col items-center min-[1200px]:flex-row">
        {/* Image on left */}
        <div className="featured-work-image-frame relative h-[240px] w-full shrink-0 rounded-[2.5rem] bg-[#092F58] overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] max-[767px]:h-[150px] min-[768px]:max-[1199px]:h-[300px] min-[1200px]:h-[340px] min-[1200px]:w-[360px] min-[1200px]:rounded-[3rem]">
          <img
            src={project.image}
            alt={project.imageAlt}
            width={900}
            height={900}
            loading="lazy"
            decoding="async"
            className="featured-work-image absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105 min-[768px]:max-[1199px]:object-contain"
          />
        </div>

        {/* Text on right */}
        <div className="flex-1 px-8 py-8 max-[767px]:px-4 max-[767px]:py-4 min-[1200px]:pl-14 min-[1200px]:pr-12 min-[1200px]:pt-14 min-[1200px]:pb-14">
          {/* Country flag + country */}
          <div className="inline-flex items-center gap-2 mb-4 max-[767px]:mb-3 min-[1200px]:mb-8">
            {flagImage ? (
              <img
                src={flagImage}
                alt={`${project.country ?? "Country"} flag`}
                width={28}
                height={28}
                loading="lazy"
                decoding="async"
                className="h-7 w-7 rounded-full object-cover"
              />
            ) : (
              <span className="text-[22px]" aria-hidden="true">{fallbackFlag}</span>
            )}
            <span className="font-inter text-xs font-medium uppercase tracking-wider text-[#526580] min-[1200px]:text-sm">
              {project.country}
            </span>
          </div>

                    <h3 className="text-[22px] font-inter font-medium text-[#10234B] leading-[1.25] mb-4 max-[767px]:mb-3 min-[1200px]:text-[28px] min-[1200px]:mb-6"
            >
            {project.title}
          </h3>

          {(project.longDescription ?? project.description).split('\n').map((para, i) => (
            <p key={i} className="featured-work-description-copy text-body-paragraph mb-4 max-[767px]:mb-3 min-[1200px]:mb-5 max-[767px]:line-clamp-4"
              >
              {para}
            </p>
          ))}

          {project.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6 max-[767px]:mb-4 min-[1200px]:mb-8">
              {project.tags.map((tag) => (
                <span key={tag} className="featured-work-tag text-[11px] font-inter font-medium uppercase tracking-wider text-[#1670F5] bg-[#1670F520] px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <a
            href={project.href}
            className="inline-flex items-center gap-2 text-[#D9B85F] font-playfair text-[11px] font-bold uppercase tracking-[0.10em] hover:opacity-80 transition min-[1200px]:text-base"
            aria-label={`Read more about ${project.title}`}
          >
            Read More
            <span className="h-4 w-4 rounded-full border border-[#10234B] flex items-center justify-center">
              <ArrowRight size={10} className="text-[#10234B]" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </Link>
  );
}
