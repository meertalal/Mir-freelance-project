import { useState } from "react";
import {
  type PricingServiceType,
  pricingHeaderCopy,
  pricingPlans,
} from "../data/pricing.data";
import SectionHeader from "../../../components/shared/SectionHeader";
import Reveal from "../../../components/shared/Reveal";
import PricingServiceToggle from "./BillingToggle";
import PricingCard from "./PricingCard";
import PricingConsultationBanner from "./PricingConsultationBanner";
import "./pricing-section.css";

/**
 * Pricing plans displayed directly on the textured outer section.
 */
export default function PricingSection() {
  const [selectedService, setSelectedService] =
    useState<PricingServiceType>("website");
  const selectedPlans =
    selectedService === "website"
      ? pricingPlans.filter((plan) => plan.id.endsWith("-plan"))
      : pricingPlans.filter((plan) => plan.id.endsWith("-hourly"));

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="pricing-outer-surface scroll-mt-24 relative overflow-x-clip px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16 xl:px-12 xl:py-20"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1280px]">
        <SectionHeader
          titleId="pricing-title"
          eyebrow={pricingHeaderCopy.eyebrow}
          title={pricingHeaderCopy.title}
          description={pricingHeaderCopy.subtitle}
          className="mb-0"
        />

        <PricingServiceToggle
          selectedService={selectedService}
          onChange={setSelectedService}
        />

        <div className="mt-7 rounded-[24px] bg-[#EAF2FF] p-2.5 ring-1 ring-[#D9E7FB] sm:mt-8 sm:rounded-[28px] sm:p-3.5">
          <div
            className={[
              "mx-auto grid max-w-[1080px] grid-cols-1 items-stretch gap-3 md:gap-4",
              "md:grid-cols-3",
            ].join(" ")}
          >
            {selectedPlans.map((plan, index) => (
              <Reveal key={plan.id} delay={index * 100} className="h-full">
                <PricingCard plan={plan} />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={150}>
          <PricingConsultationBanner />
        </Reveal>
      </div>
    </section>
  );
}
