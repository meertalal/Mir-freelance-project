import { useFaqs } from "../../../faq/useFaqs";
import { homeFaqCopy, homeFaqs } from "../../data/faq.data";
import FaqSectionBase from "./FaqSectionBase";

/**
 * FAQ section — rounded boxes, out of outer card.
 * Header fonts via SectionHeader (home sections).
 */
export default function HomeFaqSection() {
  const remoteFaqs = useFaqs();
  const items =
    remoteFaqs === null
      ? homeFaqs
      : remoteFaqs
          .filter((item) => item.category.toLowerCase() === "home")
          .map((item) => ({
            id: String(item.id),
            question: item.question,
            answer: item.answer,
          }));

  return (
    <FaqSectionBase
      id="faq"
      titleId="home-faq-title"
      eyebrow={homeFaqCopy.eyebrow}
      title={homeFaqCopy.title}
      description={homeFaqCopy.description}
      descriptionClassName="text-section-subtitle"
      items={items}
      promoDescription={homeFaqCopy.promoDescription}
      ctaLabel={homeFaqCopy.ctaLabel}
      ctaHref={homeFaqCopy.ctaHref}
    />
  );
}
