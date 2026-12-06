import FaqSectionBase from "../../home/components/faq/FaqSectionBase";
import { portfolioFaqCopy, portfolioFaqs } from "../data/portfolio-page.data";

export default function PortfolioFaq() {
  return (
    <FaqSectionBase
      id="portfolio-faq"
      titleId="portfolio-faq-title"
      eyebrow={portfolioFaqCopy.eyebrow}
      title={portfolioFaqCopy.title}
      description={portfolioFaqCopy.description}
      items={portfolioFaqs}
      promoDescription={portfolioFaqCopy.ctaText}
      ctaLabel={portfolioFaqCopy.cta.label}
      ctaHref={portfolioFaqCopy.cta.href}
    />
  );
}
