import { ArrowLeft, ArrowRight } from "lucide-react";
import type { SiteTestimonial } from "../../../content/useContent";
import TestimonialFanCard from "./TestimonialFanCard";
import { useTestimonialFan } from "./useTestimonialFan";

type TestimonialFanCarouselProps = {
  items: SiteTestimonial[];
};

/**
 * Single center card carousel — left/right cropped by overflow mask.
 */
export default function TestimonialFanCarousel({
  items,
}: TestimonialFanCarouselProps) {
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
      className="relative mx-auto w-full max-w-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Center only — cropped from left & right */}
      <div
        aria-roledescription="carousel"
        aria-label="Client testimonials"
        className="relative overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white via-white/80 to-transparent sm:w-12"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white via-white/80 to-transparent sm:w-12"
        />

        <div className="relative mx-auto flex min-h-[22rem] w-[min(100%,20rem)] items-center justify-center overflow-hidden py-6 sm:min-h-[24rem] sm:w-[min(100%,22rem)] sm:py-8">
          <div
            key={active.id}
            className="
              flex w-[118%] shrink-0 justify-center
              motion-safe:animate-[pageReveal_500ms_cubic-bezier(0.22,1,0.36,1)_both]
            "
          >
            <TestimonialFanCard testimonial={active} slot="center" />
          </div>
        </div>
      </div>

      <div className="mt-2 flex flex-col items-center gap-5 sm:mt-4">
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
              className="flex h-8 items-center justify-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35]"
            >
              <span
                className={`
                  block h-1.5 rounded-full transition-all duration-300
                  ${
                    dotIndex === index
                      ? "w-7 bg-[#FF6B35]"
                      : "w-2.5 bg-[#D4D4D4]"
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
              border border-[#111111] bg-white text-[#111111]
              transition duration-300 hover:-translate-y-0.5 hover:bg-[#F5F5F5]
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]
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
              bg-[#111111] text-white
              transition duration-300 hover:-translate-y-0.5 hover:bg-black
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]
            "
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        Testimonial {index + 1} of {total}
      </p>
    </div>
  );
}
