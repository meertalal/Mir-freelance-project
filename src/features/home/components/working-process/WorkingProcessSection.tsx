import { useCallback, useMemo, useState } from "react";
import Reveal from "../../../../components/shared/Reveal";
import { innerContainerClass } from "../../../../components/shared/section.styles";
import {
  workingProcessCopy,
  workingProcessSteps,
} from "../../data/working-process.data";
import ProcessCardStack from "./ProcessCardStack";
import ProcessOrbitTrack from "./ProcessOrbitTrack";
import { getProcessTags } from "./working-process.tags";

export default function WorkingProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const steps = useMemo(
    () =>
      workingProcessSteps.map((step) => ({
        ...step,
        tags: getProcessTags(step),
      })),
    [],
  );

  const orbitItems = useMemo(
    () =>
      steps.map((step, index) => ({
        id: step.id,
        Icon: step.Icon,
        // Spread along upper-right arc like the reference
        angle: -10 + index * 48,
      })),
    [steps],
  );

  const onSelect = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  return (
    <section
      id="process"
      data-no-reveal
      aria-labelledby="working-process-title"
      className="
        relative isolate w-full overflow-hidden bg-[#F5F5F5]
        px-4 py-12
        sm:px-6 sm:py-14
        lg:px-10 lg:py-16
        xl:px-14 xl:py-20
        2xl:px-16
      "
    >
      <div className={`relative z-10 ${innerContainerClass}`}>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-6 xl:gap-10">
          {/* Left: copy + Salesbot-style stack */}
          <div className="relative z-[1] min-w-0">
            <Reveal direction="up">
              <p className="inline-flex rounded-md bg-[#F8E4D8] px-2.5 py-1 font-montserrat text-[10px] font-bold uppercase tracking-[0.12em] text-[#C45C3A]">
                {workingProcessCopy.eyebrow}
              </p>
              <h2
                id="working-process-title"
                className="
                  mt-4 max-w-lg font-montserrat text-[2rem] font-bold leading-[1.1]
                  tracking-tight text-[#111111]
                  sm:text-[2.5rem] lg:text-[2.75rem]
                "
              >
                {workingProcessCopy.title}
              </h2>
              <p className="mt-4 max-w-md font-inter text-sm leading-relaxed text-[#6B6B6B] sm:text-[15px]">
                {workingProcessCopy.description}
              </p>
            </Reveal>

            <Reveal delay={100} direction="down" className="mt-10 sm:mt-12">
              <ProcessCardStack
                steps={steps}
                activeIndex={activeIndex}
                onSelect={onSelect}
              />
            </Reveal>
          </div>

          {/* Right: orbit track */}
          <Reveal delay={120} direction="up" className="relative min-w-0 lg:-mr-6 xl:-mr-10">
            <ProcessOrbitTrack
              items={orbitItems}
              activeId={steps[activeIndex]?.id}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
