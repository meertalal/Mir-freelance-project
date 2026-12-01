import Reveal from "../../../../components/shared/Reveal";
import ProcessArcStep, { type ProcessArcStepData } from "./ProcessArcStep";

type ProcessArcTimelineProps = {
  steps: readonly ProcessArcStepData[];
};

/**
 * Right-side Agenda arc timeline.
 * Each step: bidirectional up/down reveal (scroll either way).
 */
export default function ProcessArcTimeline({ steps }: ProcessArcTimelineProps) {
  const spineLeft = "calc(4.75rem + 1.5rem + 1.5rem)";

  return (
    <div className="relative min-w-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-8%] hidden h-[116%] rounded-full border border-[#D6E4F7] lg:block"
        style={{
          left: `calc(${spineLeft} - min(40vw, 20rem))`,
          width: "min(40vw, 20rem)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-7 bottom-7 w-px -translate-x-1/2 bg-[#D6E4F7] lg:hidden"
        style={{ left: "calc(4.5rem + 0.75rem + 1.375rem)" }}
      />

      <ol className="relative space-y-10 sm:space-y-12 lg:space-y-16">
        {steps.map((step, index) => (
          <li key={step.id}>
            <Reveal
              delay={index * 100}
              direction={index % 2 === 0 ? "up" : "down"}
            >
              <ProcessArcStep step={step} />
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
