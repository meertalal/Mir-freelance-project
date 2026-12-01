import SectionHeader from "../../../../components/shared/SectionHeader";
import Reveal from "../../../../components/shared/Reveal";
import { innerContainerClass } from "../../../../components/shared/section.styles";
import { homeTestimonialsCopy } from "../../data/testimonials.data";
import { useTestimonials } from "../../../content/useContent";
import TestimonialGlassCarousel from "./TestimonialGlassCarousel";

export default function HomeTestimonialsSection() {
  const homeTestimonials = useTestimonials();

  if (homeTestimonials.length === 0) return null;

  return (
    <section
      id="testimonials"
      data-no-reveal
      aria-labelledby="testimonials-title"
      className="
        relative isolate w-full overflow-hidden scroll-mt-20 sm:scroll-mt-24
        bg-gradient-to-b from-[#EAF2FF] via-[#F7FAFF] to-[#E8F1FF]
        px-4 py-9
        sm:px-6 sm:py-11
        lg:px-8 lg:py-12
        xl:px-12 xl:py-14
        2xl:px-16
        min-[2560px]:px-24
      "
    >
      <div className={`relative z-10 ${innerContainerClass}`}>
        <Reveal direction="up" className="[&>header]:mb-0">
          <SectionHeader
            titleId="testimonials-title"
            align="left"
            eyebrow={homeTestimonialsCopy.eyebrow}
            title={homeTestimonialsCopy.title}
            description={homeTestimonialsCopy.description}
          />
          <p className="mt-2 font-inter text-xs font-semibold text-[#3B6EA8] sm:text-sm">
            {homeTestimonialsCopy.rating}
          </p>
        </Reveal>

        <div className="mt-6 sm:mt-7">
          <TestimonialGlassCarousel items={homeTestimonials} />
        </div>
      </div>
    </section>
  );
}
