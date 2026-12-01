import { useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";
import ProcessFlowCard from "./ProcessFlowCard";

export type ProcessStackStep = {
  id: string;
  step: string;
  title: string;
  description: string;
  duration: string;
  Icon: LucideIcon;
  tags: readonly string[];
};

type ProcessCardStackProps = {
  steps: readonly ProcessStackStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

/** Stacked cards — faint siblings behind active (image stack). */
export default function ProcessCardStack({
  steps,
  activeIndex,
  onSelect,
}: ProcessCardStackProps) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || steps.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      onSelect((activeIndex + 1) % steps.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, steps.length, activeIndex, onSelect]);

  const stackBehind = [1, 2]
    .map((offset) => {
      const index = (activeIndex + offset) % steps.length;
      return { step: steps[index], offset };
    })
    .reverse();

  const active = steps[activeIndex];

  return (
    <div
      className="w-full max-w-[22rem]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-[13rem] w-full">
        {stackBehind.map(({ step, offset }) => (
          <ProcessFlowCard
            key={`stack-${step.id}-${offset}`}
            title={step.title}
            description={step.description}
            tags={step.tags}
            active={false}
            stacked
            offset={offset}
          />
        ))}
        <ProcessFlowCard
          key={active.id}
          title={active.title}
          description={active.description}
          tags={active.tags}
          active
        />
      </div>

      <div className="mt-5 flex items-center gap-2">
        {steps.map((step, index) => (
          <button
            key={step.id}
            type="button"
            aria-label={`Show ${step.title}`}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => onSelect(index)}
            className={`
              h-1.5 rounded-full transition-all duration-300
              ${
                index === activeIndex
                  ? "w-6 bg-[#1A1F2B]"
                  : "w-2 bg-[#D5D5D8] hover:bg-[#BDBDC2]"
              }
            `}
          />
        ))}
      </div>
    </div>
  );
}
