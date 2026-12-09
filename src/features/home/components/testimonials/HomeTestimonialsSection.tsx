import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTestimonials } from "../../../content/useContent";
import ReviewSpeechCard from "./ReviewSpeechCard";
import { useReviewCarousel } from "./useReviewCarousel";

export default function HomeTestimonialsSection() {
  const items = useTestimonials();
  const { index, columns, pause, resume, previous, next } = useReviewCarousel(items.length);

  if (items.length === 0) return null;

  const average = (items.reduce((sum, item) => sum + item.rating, 0) / items.length).toFixed(1);
  const cardWidth = `calc((100% - ${(columns - 1)} * 1rem) / ${columns})`;

  return (
    <section
      id="testimonials"
      data-no-reveal
      aria-labelledby="testimonials-title"
      className="scroll-mt-20 bg-gradient-to-b from-[#EAF2FF] via-[#F7FAFF] to-white px-4 py-12 sm:scroll-mt-24 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:px-12 xl:py-24"
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      <div className="mx-auto w-full max-w-[1280px] xl:max-w-[1440px] 2xl:max-w-[1600px]">
        <header className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#092F58]" />
            <p className="font-playfair text-[11px] font-bold uppercase tracking-[0.14em] text-[#092F58] sm:text-xs">
              Client Stories
            </p>
            <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#092F58]" />
          </div>
          <h2 id="testimonials-title" className="mt-2 font-montserrat text-2xl font-bold leading-tight tracking-tight text-[#10234b] min-[480px]:text-3xl lg:text-4xl xl:text-[42px]">
            Read reviews,
            <br />
            ride with confidence.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-inter text-xs leading-6 text-[#526987] min-[480px]:text-sm lg:mt-4 lg:text-base">
            <span className="font-semibold text-[#10234B]">{average}/5</span>
            {" "}client rating, based on {items.length} review{items.length === 1 ? "" : "s"}.
          </p>
        </header>

        <div className="mt-10 grid items-center gap-8 min-[480px]:mt-12 min-[1200px]:mt-16 min-[1200px]:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[18rem_minmax(0,1fr)]">
          <div className="testimonial-intro mx-auto w-full text-center min-[1200px]:mx-0 min-[1200px]:max-w-xs min-[1200px]:text-left">
            <p aria-hidden="true" className="font-playfair text-7xl leading-none text-[#B8D3F6] sm:text-8xl">“</p>
            <p className="mt-2 hidden font-montserrat text-2xl font-bold leading-tight text-[#10234b] sm:text-3xl lg:block lg:text-4xl">
              What our customers are saying
            </p>
            <div className="mt-6 flex items-center justify-center gap-3 min-[1200px]:justify-start">
              <button type="button" onClick={previous} aria-label="Previous review" className="grid h-10 w-10 place-items-center rounded-full text-[#092F58] transition hover:bg-[#EAF2FF] hover:text-[#2878D8] max-lg:h-11 max-lg:w-11 max-lg:bg-white max-lg:shadow-[0_5px_16px_rgba(9,47,88,0.1)]">
                <ArrowLeft size={18} />
              </button>
              <span aria-hidden="true" className="h-px w-16 bg-[#D6E4F7] sm:w-24" />
              <button type="button" onClick={next} aria-label="Next review" className="grid h-10 w-10 place-items-center rounded-full text-[#092F58] transition hover:bg-[#EAF2FF] hover:text-[#2878D8] max-lg:h-11 max-lg:w-11 max-lg:bg-white max-lg:shadow-[0_5px_16px_rgba(9,47,88,0.1)]">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="overflow-hidden">
            <div
              className="flex w-full items-stretch gap-4 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(calc(-${index} * (${cardWidth} + 1rem)))` }}
            >
              {items.map((item) => (
                <div key={item.id} className="shrink-0 pb-4" style={{ width: cardWidth }}>
                  <ReviewSpeechCard item={item} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
