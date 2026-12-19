import Reveal from "../../../../components/shared/Reveal";
import SectionHeader from "../../../../components/shared/SectionHeader";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../../components/shared/section.styles";
import {
  workingProcessCopy,
  workingProcessSteps,
  type WorkingProcessStep,
} from "../../data/working-process.data";

function WorkProcessStepItem({ step, title, description, Icon }: WorkingProcessStep) {
  return (
    <li className="group flex flex-col items-center text-center">
      <div className="process-step-icon relative z-[1] inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1670F5] to-[#092f58] text-white ring-8 ring-[#F7FAFF] shadow-[0_12px_28px_rgba(22,112,245,0.24)] transition-transform duration-300 group-hover:-translate-y-1">
        <Icon size={30} strokeWidth={1.9} aria-hidden="true" />
        <span className="absolute -right-1 -top-1 inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#F7FAFF] bg-[#092F58] font-inter text-[11px] font-bold tabular-nums text-white shadow-xs">
          {step}
        </span>
      </div>

      <h3 className="mt-5 font-montserrat text-lg font-bold leading-snug text-[#10234B]">
        {title}
      </h3>
      <p className="hero-description text-section-subtitle mt-2 max-w-[16rem] text-sm leading-relaxed text-[#526987] uppercase">
        {description}
      </p>
    </li>
  );
}

/**
 * Working Process — out of outer card, matching site SectionHeader and blue/navy theme.
 */
export default function WorkingProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="working-process-title"
      className={`
        ${innerSectionClass}
        bg-[#F7FAFF]
        2xl:px-16
        min-[1920px]:px-20
        min-[2560px]:px-24
      `}
    >
      <div className={`relative z-10 ${innerContainerClass}`}>
        <Reveal className="[&>header]:mb-0">
          <SectionHeader
            titleId="working-process-title"

            title={workingProcessCopy.title}
            description={workingProcessCopy.description}
            descriptionClassName="text-section-subtitle"
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="relative mt-10 sm:mt-12 lg:mt-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[12.5%] top-10 hidden h-px bg-[#D6E4F7] lg:block"
            />

            <ol className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 xl:gap-8">
              {workingProcessSteps.map((item) => (
                <WorkProcessStepItem key={item.id} {...item} />
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
