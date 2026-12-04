import { useServices } from "../../../content/useContent";
import ServiceOfferCard from "./ServiceOfferCard";
import { useServiceOfferRail } from "./useServiceOfferRail";

const description =
  "Comprehensive tech solutions, including custom software development, mobile apps, cloud services, and UI/UX design, crafted to meet your business needs.";

export default function ServicesSection() {
  const services = useServices();
  const { active, focus, resume } = useServiceOfferRail(services.length);

  if (services.length === 0) return null;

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
              <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#092F58]" />
              <p className="font-playfair text-[11px] font-bold uppercase tracking-[0.14em] text-[#092F58] sm:text-xs">
                Services
              </p>
            </div>
            <h2 id="services-heading" className="mt-2 font-montserrat text-2xl font-bold leading-tight tracking-tight text-[#10234b] min-[480px]:text-3xl lg:text-4xl xl:text-[42px]">
              What We Offer
            </h2>
          </div>
          <p className="max-w-md font-inter text-xs leading-6 text-[#526987] min-[480px]:text-sm lg:text-right lg:text-base">
            {description}
          </p>
        </header>

        <div
          className="mt-8 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onMouseLeave={resume}
        >
          <div className="flex w-max min-w-full items-stretch gap-3 sm:gap-3.5 lg:w-full lg:gap-4">
            {services.map((service, index) => (
              <ServiceOfferCard
                key={service.id}
                service={service}
                index={index}
                open={index === active}
                onOpen={() => focus(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
