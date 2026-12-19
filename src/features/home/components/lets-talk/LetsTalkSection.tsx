import Reveal from "../../../../components/shared/Reveal";
import SectionHeader from "../../../../components/shared/SectionHeader";
import {
  innerContainerClass,
  innerSectionClass,
  pageHeroFromTopClass,
  pageHeroViewportClass,
} from "../../../../components/shared/section.styles";
import { letsTalkCopy } from "../../data/lets-talk.data";
import ContactDetailsRow from "./ContactDetailsRow";
import LetsTalkContactForm from "./LetsTalkContactForm";
import LetsTalkSteps from "./LetsTalkSteps";

/**
 * Let's Talk — out of outer card.
 * Left: header + steps + contacts · Right: form
 */
export default function LetsTalkSection({ hero = false }: { hero?: boolean }) {
  return (
    <section
      id="contact"
      aria-labelledby="lets-talk-title"
      className={`
        ${innerSectionClass}
        ${hero ? `${pageHeroFromTopClass} ${pageHeroViewportClass}` : ""}
        bg-[#F7FAFF]
        2xl:px-16
        min-[1920px]:px-20
        min-[2560px]:px-24
      `}
    >
      <div className={`${innerContainerClass} relative z-10`}>
        <div
          className="
            grid grid-cols-1 items-start gap-7
            sm:gap-10
            min-[900px]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]
            min-[900px]:gap-10 xl:gap-14
          "
        >
          <Reveal className="min-w-0 min-[900px]:col-start-1 min-[900px]:row-start-1">
            <div className="[&>header]:mb-0">
              <SectionHeader
                align="left"
                titleId="lets-talk-title"

                title={letsTalkCopy.title}
                description={letsTalkCopy.description}
                descriptionClassName="text-section-subtitle"
              />
            </div>
          </Reveal>

          <Reveal
            delay={100}
            className="min-w-0 min-[900px]:col-start-2 min-[900px]:row-span-2 min-[900px]:row-start-1"
          >
            <LetsTalkContactForm />
          </Reveal>

          <Reveal
            delay={80}
            className="flex min-w-0 flex-col gap-6 sm:gap-7 min-[900px]:col-start-1 min-[900px]:row-start-2 min-[900px]:-mt-20 min-[900px]:gap-8"
          >
            <LetsTalkSteps />
            <ContactDetailsRow />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
