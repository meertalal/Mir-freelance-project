import { ArrowLeft, ArrowRight } from "lucide-react";
import { useServices } from "../../../content/useContent";
import ServiceOfferCard from "./ServiceOfferCard";
import { useServiceOfferRail } from "./useServiceOfferRail";

const description =
  "I build websites, apps and AI tools that help your business grow, save time and win more customers.";

export default function ServicesSection() {
  const services = useServices();
  const { active, focus, goTo, resume } = useServiceOfferRail(services.length);

  if (services.length === 0) return null;

  const activeIndex = active % services.length;
  const activeService = services[activeIndex];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-[#EAF2FF] px-4 py-12 sm:scroll-mt-24 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:px-12 xl:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] xl:max-w-[1440px] 2xl:max-w-[1600px]">
        <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              {/* Services eyebrow removed */}

            </div>
            <h2 id="services-heading" className="mt-2 font-montserrat text-2xl font-bold leading-tight tracking-tight text-[#10234b] min-[480px]:text-3xl lg:text-4xl xl:text-[42px]">
              What We Offer
            </h2>
          </div>
          <p className="text-section-subtitle max-w-md tracking-normal text-xs leading-6 text-[#526987] min-[480px]:text-sm lg:text-right lg:text-base">
            {description}
          </p>
        </header>

        <div className="mt-8 min-[1025px]:hidden">
          <ServiceOfferCard
            key={activeService.id}
            service={activeService}
            index={activeIndex}
            open
            onOpen={() => goTo(activeIndex)}
            carousel
          />
          <div className="mx-auto mt-4 flex w-full max-w-[38rem] items-center justify-between">
            <span className="font-inter text-sm font-semibold tracking-[0.08em] text-[#526987]" aria-live="polite">
              {String(activeIndex + 1).padStart(2, "0")}
              <span className="mx-1.5 text-[#A8B8CC]">/</span>
              {String(services.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo((activeIndex - 1 + services.length) % services.length)}
                aria-label="Show previous service"
                className="grid h-11 w-11 place-items-center rounded-full border border-[#C9DCF7] bg-white text-[#102B50] shadow-[0_5px_14px_rgba(9,47,88,0.08)] transition max-[1024px]:!bg-[#D9B85F] hover:border-[#2878D8] hover:bg-[#102B50] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2878D8]"
              >
                <ArrowLeft size={19} aria-hidden="true" className="max-[1024px]:text-[#030A10]" />
              </button>
              <button
                type="button"
                onClick={() => goTo((activeIndex + 1) % services.length)}
                aria-label="Show next service"
                className="grid h-11 w-11 place-items-center rounded-full border border-[#102B50] bg-[#102B50] text-white shadow-[0_8px_18px_rgba(16,43,80,0.2)] transition max-[1024px]:!bg-[#D9B85F] hover:border-[#2878D8] hover:bg-[#2878D8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2878D8]"
              >
                <ArrowRight size={19} aria-hidden="true" className="max-[1024px]:text-[#030A10]" />
              </button>
            </div>
          </div>
        </div>

        <div
          className="mt-8 hidden overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden min-[1025px]:block"
          onMouseLeave={resume}
        >
          <div className="flex w-max min-w-full items-stretch gap-3 sm:gap-3.5 lg:w-full lg:gap-4">
            {services.map((service, index) => (
              <ServiceOfferCard
                key={service.id}
                service={service}
                index={index}
                open={index === activeIndex}
                onOpen={() => focus(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
