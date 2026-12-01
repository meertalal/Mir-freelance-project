import { ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "../../../../components/shared/Reveal";
import type { SiteTestimonial } from "../../../content/useContent";
import TestimonialGlassCard from "./TestimonialGlassCard";
import { useTestimonialFan } from "./useTestimonialFan";

type TestimonialGlassCarouselProps = {
  items: SiteTestimonial[];
};

/** Glass card carousel — reveal + hover nav. */
export default function TestimonialGlassCarousel({
  items,
}: TestimonialGlassCarouselProps) {
  const {
    index,
    total,
    goPrev,
    goNext,
    goTo,
    setPaused,
    handleTouchStart,
    handleTouchEnd,
  } = useTestimonialFan(items);

  if (total === 0) return null;

  const active = items[index] ?? items[0];

  return (
    <div
      className="relative mx-auto w-full max-w-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <Reveal direction="up" delay={40}>
        <div
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          className="relative px-2 pt-3 sm:px-4"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            key={active.id}
            className="motion-safe:animate-[pageReveal_480ms_cubic-bezier(0.22,1,0.36,1)_both]"
          >
            <TestimonialGlassCard testimonial={active} />
          </div>
        </div>
      </Reveal>

      <Reveal direction="down" delay={120}>
        <div className="mt-5 flex flex-col items-center gap-3">
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Testimonials"
          >
            {items.map((item, dotIndex) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-label={`Go to testimonial ${dotIndex + 1}`}
                aria-selected={dotIndex === index}
                onClick={() => goTo(dotIndex)}
                className="
                  flex h-8 items-center justify-center px-0.5
                  transition duration-300 hover:opacity-80
                  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1670F5]
                "
              >
                <span
                  className={`
                    block h-1.5 rounded-full transition-all duration-300
                    ${
                      dotIndex === index
                        ? "w-7 bg-[#1670F5]"
                        : "w-2.5 bg-[#D6E4F7] hover:bg-[#B8D3F6]"
                    }
                  `}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="
                inline-flex size-11 items-center justify-center rounded-full
                border border-[#D6E4F7] bg-white text-[#092F58]
                transition duration-300
                hover:-translate-y-0.5 hover:border-[#B8D3F6] hover:bg-[#F7FAFF]
                hover:shadow-[0_8px_18px_rgba(15,48,91,0.1)]
                active:translate-y-0
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1670F5]
                motion-reduce:hover:translate-y-0
              "
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className="
                inline-flex size-11 items-center justify-center rounded-full
                bg-gradient-to-br from-[#1670F5] to-[#092f58] text-white
                shadow-[0_10px_24px_rgba(22,112,245,0.28)]
                transition duration-300
                hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(22,112,245,0.35)]
                active:translate-y-0
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1670F5]
                motion-reduce:hover:translate-y-0
              "
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </Reveal>

      <p aria-live="polite" className="sr-only">
        Testimonial {index + 1} of {total}
      </p>
    </div>
  );
}
