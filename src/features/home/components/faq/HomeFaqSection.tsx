import { useState } from "react";
import { ArrowRight, HelpCircle } from "lucide-react";
import Reveal from "../../../../components/shared/Reveal";
import SectionHeader from "../../../../components/shared/SectionHeader";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../../components/shared/section.styles";
import { useFaqs } from "../../../faq/useFaqs";
import { homeFaqCopy, homeFaqs } from "../../data/faq.data";
import FaqAccordionItem from "./FaqAccordionItem";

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
            Icon: HelpCircle,
          }));

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const openId = selectedId ?? items[0]?.id ?? "";

  return (
    <section
      id="faq"
      aria-labelledby="home-faq-title"
      className={`
        ${innerSectionClass}
        bg-white
        2xl:px-16
        min-[1920px]:px-20
        min-[2560px]:px-24
      `}
    >
      <div className={`relative z-10 ${innerContainerClass}`}>
        <Reveal className="[&>header]:mb-0">
          <SectionHeader
            titleId="home-faq-title"
            eyebrow={homeFaqCopy.eyebrow}
            title={homeFaqCopy.title}
            description={homeFaqCopy.description}
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-8 flex w-full max-w-3xl flex-col gap-3.5 sm:mt-10 sm:gap-4">
            {items.map((item, index) => (
              <FaqAccordionItem
                key={item.id}
                item={item}
                index={index + 1}
                isOpen={openId === item.id}
                onToggle={() =>
                  setSelectedId((current) =>
                    current === item.id ? "" : item.id,
                  )
                }
              />
            ))}
          </div>

          <div className="mx-auto mt-8 flex max-w-3xl justify-center sm:mt-10">
            <p
              className="
                inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1
                rounded-full border border-[#D6E4F7] bg-white
                px-4 py-2.5 font-inter text-sm text-[#526987]
                shadow-[0_6px_18px_rgba(15,48,91,0.04)]
              "
            >
              {homeFaqCopy.promoDescription}
              <a
                href={homeFaqCopy.ctaHref}
                className="
                  group inline-flex items-center gap-1 font-semibold text-[#092F58]
                  transition hover:text-[#1670F5]
                "
              >
                {homeFaqCopy.ctaLabel}
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="transition group-hover:translate-x-0.5"
                />
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
