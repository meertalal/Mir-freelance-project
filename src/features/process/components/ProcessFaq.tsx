import FaqSectionBase from "../../home/components/faq/FaqSectionBase";
import { processFaqs } from "../data/process-page.data";
import { useFaqs } from "../../faq/useFaqs";
import { brand } from "../../../data/site.data";

export default function ProcessFaq() {
  const remoteFaqs = useFaqs();
  const items =
    remoteFaqs === null
      ? processFaqs
      : remoteFaqs
          .filter((item) => item.category.toLowerCase() === "process")
          .map((item) => ({
            id: String(item.id),
            question: item.question,
            answer: item.answer,
          }));

  return (
    <FaqSectionBase
      id="process-faq"
      titleId="process-faq-title"
      eyebrow="Process FAQ"
      title="Questions About the Process"
      description="Short answers about timelines, feedback and what happens after launch."
      items={items}
      promoDescription="Still unsure about something? Send a message and I will clarify everything before you commit to anything."
      ctaLabel="Email Me"
      ctaHref={`mailto:${brand.email}`}
    />
  );
}
