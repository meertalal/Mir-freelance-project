import FaqSectionBase from "../../home/components/faq/FaqSectionBase";
import { servicesFaqCopy, servicesFaqs } from "../data/services-page.data";
import { useFaqs } from "../../faq/useFaqs";

export default function ServicesFaq() {
  const remoteFaqs = useFaqs();
  const items =
    remoteFaqs === null
      ? servicesFaqs
      : remoteFaqs
          .filter((item) => item.category.toLowerCase() === "services")
          .map((item) => ({
            id: String(item.id),
            question: item.question,
            answer: item.answer,
          }));

  return (
    <FaqSectionBase
      id="services-faq"
      titleId="services-faq-title"
      eyebrow={servicesFaqCopy.eyebrow}
      title={servicesFaqCopy.title}
      description={servicesFaqCopy.description}
      items={items}
      promoDescription={servicesFaqCopy.ctaText}
      ctaLabel={servicesFaqCopy.cta.label}
      ctaHref={servicesFaqCopy.cta.href}
    />
  );
}
