import SectionHeader from "../../../../components/shared/SectionHeader";
import { innerContainerClass } from "../../../../components/shared/section.styles";
import { workFeatures, whyWorkCopy } from "../../data/why-work.data";
import FeatureItem from "./FeatureItem";
import {
  whyWorkSectionClass,
  whyWorkStemHeights,
} from "./why-work.styles";

/**
 * Soft-blue timeline section — layout same, bg/header improved.
 */
export default function WhyWorkWithMe() {
  return (
    <section
      id="why-work-with-me"
      aria-labelledby="why-work-title"
      className={whyWorkSectionClass}
    >
      <div className={`${innerContainerClass} relative z-10`}>
        <div className="[&>header]:mb-0">
          <SectionHeader
            titleId="why-work-title"

            title={whyWorkCopy.title}
            description={whyWorkCopy.description}
            className="mx-auto max-w-3xl"
            descriptionClassName="text-section-subtitle"
          />
        </div>

        <div className="relative mt-7 sm:mt-8 lg:mt-9">
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute inset-x-0 bottom-[1.35rem]
                hidden h-px bg-[repeating-linear-gradient(90deg,#B9CBE0_0_2px,transparent_2px_8px)]
                sm:bottom-[1.55rem] lg:block
              "
            />

            <ol className="flex items-end justify-between gap-3 overflow-x-auto pb-1 pt-2 sm:gap-4 lg:gap-6 lg:overflow-visible max-[767px]:grid max-[767px]:grid-cols-1 max-[767px]:items-stretch max-[767px]:gap-3 max-[767px]:overflow-visible min-[360px]:max-[767px]:grid-cols-2 min-[360px]:max-[767px]:gap-3">
              {workFeatures.map((feature, index) => (
                <li
                  key={feature.id}
                  className="flex min-w-[11.5rem] flex-1 justify-center sm:min-w-0 max-[767px]:w-full max-[767px]:min-w-0"
                >
                  <FeatureItem
                    feature={feature}
                    index={index}
                    stemClassName={
                      whyWorkStemHeights[index] ?? whyWorkStemHeights[0]
                    }
                  />
                </li>
              ))}
            </ol>
          </div>
      </div>
    </section>
  );
}
