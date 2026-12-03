import { useEffect, useMemo, useRef, useState, type TouchEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../../data/works.data";
import { innerContainerClass, innerSectionClass } from "../../../../components/shared/section.styles";
import SectionHeader from "../../../../components/shared/SectionHeader";
import Reveal from "../../../../components/shared/Reveal";
import type { Project } from "../../types/works.types";

const CASE_EYEBROW = "Our Selected Creations";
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
            className="relative mx-auto w-full max-w-[820px] min-h-[360px] lg:max-w-[980px] lg:min-h-[420px] xl:max-w-[1100px] xl:min-h-[460px]"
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
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 h-[36px] w-[36px] rounded-full bg-[#1670F5] flex items-center justify-center shadow-[0_10px_24px_rgba(22,112,245,0.35)] transition hover:bg-[#0e5ed6] lg:left-[-60px]"
            >
              <ArrowRight size={16} className="rotate-180 text-white" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next case study"
              onClick={() => goToSlide(activeIndex + 1)}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 h-[36px] w-[36px] rounded-full bg-[#1670F5] flex items-center justify-center shadow-[0_10px_24px_rgba(22,112,245,0.35)] transition hover:bg-[#0e5ed6] lg:right-[-60px]"
            >
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="mx-auto flex w-fit flex-col items-center gap-6 lg:flex-row lg:gap-4 mt-10 lg:mt-12">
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
  if (total <= 1 && !isActive) return null;

  const flag = COUNTRY_FLAGS[project.country ?? ""] ?? "";

  return (
    <Link
      to={project.href}
      aria-label={`View ${project.title} case study`}
      className={[
        "block overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-[0_35px_70px_-20px_rgba(15,48,91,0.16)]",
        isActive ? "z-10 relative opacity-100 scale-100" : "z-0 opacity-0 scale-90 pointer-events-none",
        "w-full max-w-[820px] min-h-[360px] rounded-[2.5rem] bg-[#f2f2f2]",
        isActive ? "lg:max-w-[980px] lg:h-[420px] lg:rounded-[3rem]" : "lg:max-w-[720px] lg:h-[340px] lg:rounded-[2.5rem]",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="relative w-full overflow-hidden flex flex-col lg:flex-row items-center">
        {/* Image on left */}
        <div className="relative h-[240px] w-full shrink-0 rounded-[2.5rem] bg-[#092F58] overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] lg:h-[340px] lg:w-[360px] lg:rounded-[3rem]">
          <img
            src={project.image}
            alt={project.imageAlt}
            width={900}
            height={900}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
          />
        </div>

        {/* Text on right */}
        <div className="flex-1 pl-8 pr-8 pt-8 pb-8 lg:pl-14 lg:pr-12 lg:pt-14 lg:pb-14">
          {/* Country flag + country */}
          <div className="inline-flex items-center gap-2 mb-4 lg:mb-8">
            <span className="text-[16px]">{flag}</span>
            <span className="font-inter text-xs font-medium uppercase tracking-wider text-[#526580] lg:text-sm">
              {project.country}
            </span>
          </div>

                    <h3 className="text-[22px] font-inter font-medium text-[#10234B] leading-[1.25] mb-4 lg:text-[28px] lg:mb-6"
            >
            {project.title}
          </h3>

          {(project.longDescription ?? project.description).split('\n').map((para, i) => (
            <p key={i} className="text-[13px] font-inter text-[#526580] leading-[1.7] mb-4 lg:text-[14px] lg:mb-5"
              >
              {para}
            </p>
          ))}

          {project.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6 lg:mb-8">
              {project.tags.map((tag) => (
                <span key={tag} className="text-[11px] font-inter font-medium uppercase tracking-wider text-[#1670F5] bg-[#1670F520] px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <a
            href={project.href}
            className="inline-flex items-center gap-2 text-[#10234B] font-inter text-[11px] font-medium underline underline-offset-2 hover:opacity-80 transition lg:text-base"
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
