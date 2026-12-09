import { Headset, HelpCircle, MessageSquare, Rocket, Wallet } from "lucide-react";
import { useMemo, useState } from "react";
import JsonLd from "../components/seo/JsonLd";
import FaqHero from "../features/faq/components/FaqHero";
import FaqSection from "../features/faq/components/FaqSection";
import { faqCategories } from "../features/faq/data/faq-page.data";
import type { FaqPageItem } from "../features/faq/data/faq-page.data";
import { siteUrl } from "../data/seo.data";
import { innerContainerClass } from "../components/shared/section.styles";
import { useFaqs } from "../features/faq/useFaqs";

const categoryIcons = { "Getting Started": Rocket, "Services & Pricing": Wallet, "Process & Communication": MessageSquare, "Support & Aftercare": Headset };

export default function FaqPage() {
  const remoteFaqs = useFaqs();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const categories = useMemo(() => {
    if (remoteFaqs === null) return faqCategories;
    const groups = new Map<string, FaqPageItem[]>();
    for (const faq of remoteFaqs.filter((item) => item.category.toLowerCase() !== "home")) {
      const list = groups.get(faq.category) ?? [];
      list.push({ id: String(faq.id), question: faq.question, answer: faq.answer, Icon: HelpCircle });
      groups.set(faq.category, list);
    }
    return [...groups.entries()].map(([title, items], index) => ({ id: `category-${index}`, title, description: "Answers to common project questions.", Icon: categoryIcons[title as keyof typeof categoryIcons] ?? HelpCircle, items }));
  }, [remoteFaqs]);
  const visibleCategories = selectedCategoryId
    ? categories.filter((category) => category.id === selectedCategoryId)
    : categories;
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/faq#faq`,
    mainEntity: categories.flatMap((category) =>
    category.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
    ),
  };
  return (
    <>
      <JsonLd data={faqStructuredData} />
      <FaqHero />

      <section
        aria-label="FAQ categories"
        className="border-y border-[#E1EAF6] bg-white"
      >
        <div
          className={`${innerContainerClass} flex flex-wrap items-center justify-center gap-2 py-4`}
        >
          <div
            className="flex flex-wrap items-center justify-center gap-2"
            role="group"
            aria-label="Filter frequently asked questions by category"
          >
            <button
              type="button"
              aria-pressed={selectedCategoryId === null}
              onClick={() => setSelectedCategoryId(null)}
              className={`min-h-10 rounded-full px-4 font-inter text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2878D8] sm:px-5 sm:text-sm ${selectedCategoryId === null ? "bg-[#102B50] text-white shadow-sm" : "bg-[#F5F9FF] text-[#526987] ring-1 ring-[#D9E7FB] hover:bg-[#EAF2FF] hover:text-[#102B50]"}`}
            >
              All Questions
            </button>
            {categories.map((category) => {
              const isSelected = selectedCategoryId === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategoryId(category.id)}
                  className={`min-h-10 rounded-full px-4 font-inter text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2878D8] sm:px-5 sm:text-sm ${isSelected ? "bg-[#102B50] text-white shadow-sm" : "bg-[#F5F9FF] text-[#526987] ring-1 ring-[#D9E7FB] hover:bg-[#EAF2FF] hover:text-[#102B50]"}`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <FaqSection categories={visibleCategories} />
    </>
  );
}
