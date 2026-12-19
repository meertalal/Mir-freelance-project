import { Plus, X } from "lucide-react";
import type { HomeFaqItem } from "../../data/faq.data";
import {
  faqItemBaseClass,
  faqItemClosedClass,
  faqItemOpenClass,
  faqToggleClosedClass,
  faqToggleOpenClass,
} from "./faq.styles";

type FaqAccordionItemProps = {
  item: Pick<HomeFaqItem, "id" | "question" | "answer">;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  idPrefix?: string;
  anchorId?: string;
};

/** FAQ row: index · question · +/- — expand stays clean (SRP). */
export default function FaqAccordionItem({
  item,
  index,
  isOpen,
  onToggle,
  idPrefix,
  anchorId,
}: FaqAccordionItemProps) {
  const itemId = idPrefix ?? item.id;
  const panelId = `faq-panel-${itemId}`;
  const buttonId = `faq-button-${itemId}`;

  return (
    <div
      id={anchorId}
      className={`faq-accordion-item ${faqItemBaseClass} ${isOpen ? faqItemOpenClass : faqItemClosedClass} ${anchorId ? "scroll-mt-24" : ""}`}
    >
      <button
        id={buttonId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="group flex w-full items-center gap-3 px-4 py-4 text-left sm:gap-4 sm:px-6 sm:py-5"
      >
        <span
          aria-hidden="true"
          className="w-6 shrink-0 font-inter text-sm font-medium tabular-nums text-[#91A0B5] sm:w-7 sm:text-base"
        >
          {index}
        </span>

        <span className="min-w-0 flex-1 font-montserrat text-sm font-bold leading-snug text-[#10234B] sm:text-base">
          {item.question}
        </span>

        <span
          className={`faq-toggle-icon ${isOpen ? faqToggleOpenClass : faqToggleClosedClass}`}
          aria-hidden="true"
        >
          {isOpen ? (
            <X size={16} strokeWidth={2.2} />
          ) : (
            <Plus size={16} strokeWidth={2.2} />
          )}
        </span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="hero-description px-4 pb-5 font-inter text-sm leading-relaxed text-[#526987] sm:px-6 sm:pl-[3.5rem] sm:pr-16 sm:pb-6">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
