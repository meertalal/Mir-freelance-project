import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import type { FaqCategory as FaqCategoryData } from "../data/faq-page.data";
import FaqCategory from "./FaqCategory";

type FaqSectionProps = {
  categories: FaqCategoryData[];
};

export default function FaqSection({ categories }: FaqSectionProps) {
  const questionIds = categories.flatMap((category) =>
    category.items.map((item, index) => `${category.id}-${index}-${item.id}`),
  );
  const defaultOpenId = questionIds[0] ?? "";
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectionIsValid =
    selectedId === null ||
    selectedId === "" ||
    questionIds.includes(selectedId);
  const openId =
    selectedId === null || !selectionIsValid ? defaultOpenId : selectedId;
  const questionOffsets = categories.map((_, index) =>
    categories
      .slice(0, index)
      .reduce((offset, category) => offset + category.items.length, 0),
  );

  return (
    <section className="bg-[#F7FAFF] px-4 py-12 min-[480px]:px-5 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[880px]">
        <div className="flex flex-col gap-3">
          {categories.map((category, index) => (
            <FaqCategory
              key={category.id}
              category={category}
              questionOffset={questionOffsets[index] ?? 0}
              openId={openId}
              onToggle={(questionId) =>
                setSelectedId(openId === questionId ? "" : questionId)
              }
            />
          ))}
        </div>

        <p className="mt-8 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2 font-inter text-sm text-[#64748B]">
          <span>Have any other questions?</span>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1 font-semibold text-[#102B50] transition-colors hover:text-[#2878D8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2878D8]"
          >
            Contact Us
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
