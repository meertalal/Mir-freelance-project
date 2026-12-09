import type { FaqCategory as FaqCategoryData } from "../data/faq-page.data";
import FaqAccordionItem from "../../home/components/faq/FaqAccordionItem";

type FaqCategoryProps = {
  category: FaqCategoryData;
  questionOffset: number;
  openId: string;
  onToggle: (questionId: string) => void;
};

export default function FaqCategory({
  category,
  questionOffset,
  openId,
  onToggle,
}: FaqCategoryProps) {
  return (
    <>
      {category.items.map((item, itemIndex) => {
        const questionKey = `${category.id}-${itemIndex}-${item.id}`;
        const isOpen = openId === questionKey;

        return (
          <FaqAccordionItem
            key={questionKey}
            item={item}
            index={questionOffset + itemIndex + 1}
            isOpen={isOpen}
            onToggle={() => onToggle(questionKey)}
            idPrefix={questionKey}
            anchorId={itemIndex === 0 ? category.id : undefined}
          />
        );
      })}
    </>
  );
}
