import CtaBanner from "../components/shared/CtaBanner";
import PricingHero from "../features/pricing/components/PricingHero";
import PricingSection from "../features/pricing/components/PricingSection";
import ServicesIncluded from "../features/services/components/ServicesIncluded";
import ServicesCare from "../features/services/components/ServicesCare";
import ServicesFaq from "../features/services/components/ServicesFaq";

export default function PricingPage() {
  return (
    <>
      <PricingHero />
      <PricingSection />
      <ServicesIncluded />
      <ServicesCare />
      <ServicesFaq />

      <CtaBanner
        showCountryPanel={false}
        backgroundImage="/image/background-image/around-the-world-landmarks-by-the-water.webp"
      />
    </>
  );
}
