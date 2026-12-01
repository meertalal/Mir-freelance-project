import type { workingProcessSteps } from "../../data/working-process.data";

type Step = (typeof workingProcessSteps)[number];

/** Derive compact tags for flow cards without changing source copy. */
export function getProcessTags(step: Step): readonly string[] {
  const map: Record<string, readonly string[]> = {
    discovery: ["GOALS", "SCOPE", "PLAN"],
    design: ["UI", "UX", "STRATEGY"],
    development: ["BUILD", "TEST", "SCALE"],
    deployment: ["LAUNCH", "SUPPORT", "CARE"],
  };
  return map[step.id] ?? ["STEP", step.step, step.duration.toUpperCase()];
}
