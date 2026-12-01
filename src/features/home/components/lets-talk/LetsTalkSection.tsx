import Reveal from "../../../../components/shared/Reveal";
import SectionHeader from "../../../../components/shared/SectionHeader";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../../components/shared/section.styles";
import { letsTalkCopy } from "../../data/lets-talk.data";
import ContactDetailsRow from "./ContactDetailsRow";
import LetsTalkContactForm from "./LetsTalkContactForm";
import LetsTalkSteps from "./LetsTalkSteps";

/**
 * Let's Talk — out of outer card.
 * Left: header + steps + contacts · Right: form
 */
export default function LetsTalkSection() {
  return (
    <section
      id="contact"
      aria-labelledby="lets-talk-title"
      className={`
        ${innerSectionClass}
        bg-[#F7FAFF]
        2xl:px-16
        min-[1920px]:px-20
        min-[2560px]:px-24
      `}
    >
      <div className={`${innerContainerClass} relative z-10`}>
        <div
          className="
            grid grid-cols-1 items-start gap-8
            sm:gap-10
            lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]
            lg:gap-12 xl:gap-14
          "
        >
          <Reveal className="flex min-w-0 flex-col gap-7 lg:gap-8">
            <div className="[&>header]:mb-0">
              <SectionHeader
                align="left"
                titleId="lets-talk-title"
                eyebrow={letsTalkCopy.eyebrow}
                title={letsTalkCopy.title}
                description={letsTalkCopy.description}
              />
            </div>

            <LetsTalkSteps />
            <ContactDetailsRow />
          </Reveal>

          <Reveal delay={100} className="min-w-0">
            <LetsTalkContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
