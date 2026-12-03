import { Headset, HelpCircle, MessageSquare, Rocket, Wallet } from "lucide-react";
import { useMemo } from "react";
import JsonLd from "../components/seo/JsonLd";
import FaqHero from "../features/faq/components/FaqHero";
import FaqSection from "../features/faq/components/FaqSection";
import { faqCategories } from "../features/faq/data/faq-page.data";
import type { FaqPageItem } from "../features/faq/data/faq-page.data";
import { siteUrl } from "../data/seo.data";
import { innerContainerClass } from "../components/shared/section.styles";
import LinkButton from "../components/ui/LinkButton";
import { useFaqs } from "../features/faq/useFaqs";

const categoryIcons = { "Getting Started": Rocket, "Services & Pricing": Wallet, "Process & Communication": MessageSquare, "Support & Aftercare": Headset };

export default function FaqPage() {
  const remoteFaqs = useFaqs();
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
          <span className="font-inter text-[11px] font-bold uppercase tracking-[0.14em] text-[#526987]">
            Jump to
          </span>
          {categories.map((category) => (
            <LinkButton
              key={category.id}
              to={"/faq#" + category.id}
              variant="secondary"
              className="!min-h-9 !rounded-full !px-3.5 !text-xs !font-semibold !normal-case !tracking-normal"
            >
              {category.title}
            </LinkButton>
          ))}
        </div>
      </section>

      <FaqSection categories={categories} />
    </>
  );
}
