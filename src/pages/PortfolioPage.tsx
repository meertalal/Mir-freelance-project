import PortfolioHero from "../features/portfolio/components/PortfolioHero";
import PortfolioGrid from "../features/portfolio/components/PortfolioGrid";
import PortfolioFaq from "../features/portfolio/components/PortfolioFaq";
import CtaBanner from "../components/shared/CtaBanner";

export default function PortfolioPage() {
  return (
    <>
      <PortfolioHero />
      <PortfolioGrid />
      <PortfolioFaq />
      <CtaBanner
        showCountryPanel={false}
        backgroundImage="/image/background-image/around-the-world-landmarks-by-the-water.webp"
      />
    </>
  );
}
