import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../../../../components/shared/Reveal";
import SectionHeader from "../../../../components/shared/SectionHeader";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../../components/shared/section.styles";
import type { HomeFaqItem } from "../../data/faq.data";
import FaqAccordionItem from "./FaqAccordionItem";

export type FaqEntry = Pick<HomeFaqItem, "id" | "question" | "answer">;

type FaqCtaPillProps = {
  promoDescription: string;
  ctaLabel: string;
  ctaHref: string;
};

const ctaLinkClass = `
  group inline-flex items-center gap-1 font-semibold text-[#092F58]
  transition hover:text-[#1670F5]
  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2878D8]
`.trim();

/**
 * Shared bottom prompt pill used across all FAQ sections.
 */
export function FaqCtaPill({
  promoDescription,
  ctaLabel,
  ctaHref,
}: FaqCtaPillProps) {
  const linkContent = (
    <>
      {ctaLabel}
      <ArrowRight
        size={14}
        aria-hidden="true"
        className="transition group-hover:translate-x-0.5"
      />
    </>
  );

  return (
    <div className="mx-auto mt-8 flex max-w-3xl justify-center sm:mt-10">
      <p
        className="
          faq-cta-pill hero-description inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1
          rounded-full border border-[#D6E4F7] bg-white
          px-4 py-2.5 text-center font-inter text-sm text-[#526987]
          shadow-[0_6px_18px_rgba(15,48,91,0.04)]
        "
      >
        <span>{promoDescription}</span>
        {ctaHref.startsWith("/") ? (
          <Link to={ctaHref} className={ctaLinkClass}>
            {linkContent}
          </Link>
        ) : (
          <a href={ctaHref} className={ctaLinkClass}>
            {linkContent}
          </a>
        )}
      </p>
    </div>
  );
}

type FaqSectionBaseProps = {
  id?: string;
  titleId: string;
  eyebrow: string;
  title: string;
  description: string;
  descriptionClassName?: string;
  items: readonly FaqEntry[];
  promoDescription: string;
  ctaLabel: string;
  ctaHref: string;
};

/**
 * Reusable FAQ section matching the Home FAQ design (SectionHeader, rounded cards, pill CTA).
 */
export default function FaqSectionBase({
  id,
  titleId,
  eyebrow,
  title,
  description,
  descriptionClassName,
  items,
  promoDescription,
  ctaLabel,
  ctaHref,
}: FaqSectionBaseProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const defaultOpenId = items[0]?.id ?? "";
  const selectionIsValid =
    selectedId === null ||
    selectedId === "" ||
    items.some((item) => item.id === selectedId);
  const openId =
    selectedId === null || !selectionIsValid ? defaultOpenId : selectedId;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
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
            titleId={titleId}
            eyebrow={eyebrow}
            title={title}
            description={description}
            descriptionClassName={descriptionClassName}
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
                idPrefix={id ? `${id}-${item.id}` : undefined}
                onToggle={() => setSelectedId(openId === item.id ? "" : item.id)}
              />
            ))}
          </div>

          <FaqCtaPill
            promoDescription={promoDescription}
            ctaLabel={ctaLabel}
            ctaHref={ctaHref}
          />
        </Reveal>
      </div>
    </section>
  );
}
