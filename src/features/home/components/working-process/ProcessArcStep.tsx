import type { LucideIcon } from "lucide-react";

export type ProcessArcStepData = {
  id: string;
  step: string;
  title: string;
  description: string;
  Icon: LucideIcon;
};

type ProcessArcStepProps = {
  step: ProcessArcStepData;
  partLabel?: string;
};

/** Single Agenda-style step — blue theme, hover lift like rest of site. */
export default function ProcessArcStep({
  step,
  partLabel = "Part",
}: ProcessArcStepProps) {
  const Icon = step.Icon;

  return (
    <div
      className="
        group relative grid grid-cols-[4.5rem_auto_minmax(0,1fr)] items-start
        gap-x-3 rounded-2xl p-2 -m-2
        transition duration-300
        hover:-translate-y-1
        sm:grid-cols-[4.75rem_auto_minmax(0,1fr)] sm:gap-x-5 lg:gap-x-6
        motion-reduce:transition-none motion-reduce:hover:translate-y-0
      "
    >
      <p className="pt-3 text-right font-playfair text-sm font-bold tracking-tight text-[#092F58] transition duration-300 group-hover:text-[#1670F5] sm:text-[15px]">
        {partLabel}&nbsp;{step.step}
      </p>

      <div className="relative z-[1] flex justify-center pt-0.5">
        <span
          className="
            inline-flex size-11 shrink-0 items-center justify-center rounded-full
            bg-gradient-to-br from-[#1670F5] to-[#092f58] text-white
            ring-[6px] ring-white
            shadow-[0_12px_28px_rgba(15,48,91,0.2)]
            transition duration-300
            group-hover:-translate-y-0.5 group-hover:scale-110
            group-hover:shadow-[0_16px_32px_rgba(22,112,245,0.28)]
            sm:size-12
            motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:scale-100
          "
        >
          <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
        </span>
      </div>

      <div className="min-w-0 pt-2">
        <h3 className="font-montserrat text-base font-bold tracking-tight text-[#10234B] transition duration-300 group-hover:text-[#092F58] sm:text-lg lg:text-[1.35rem]">
          {step.title}
        </h3>
        <p className="mt-1.5 max-w-md font-inter text-sm leading-relaxed text-[#526987] sm:mt-2 sm:text-[15px]">
          {step.description}
        </p>
      </div>
    </div>
  );
}
