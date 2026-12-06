import CtaBanner from "../components/shared/CtaBanner";
import PricingHero from "../features/pricing/components/PricingHero";
import PricingSection from "../features/pricing/components/PricingSection";
import ServicesIncluded from "../features/services/components/ServicesIncluded";
import ServicesCare from "../features/services/components/ServicesCare";

export default function PricingPage() {
  return (
    <>
      <PricingHero />
      <PricingSection />
      <ServicesIncluded pricingStyle />
      <ServicesCare pricingStyle />

      <CtaBanner
        showCountryPanel={false}
        backgroundImage="/image/background-image/around-the-world-landmarks-by-the-water.webp"
      />
    </>
  );
}
