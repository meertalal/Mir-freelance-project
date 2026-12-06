import {
  Code2,
  Compass,
  Layers3,
  Rocket,
  type LucideIcon,
} from "lucide-react";

export type WorkingProcessStep = {
  id: string;
  step: string;
  title: string;
  description: string;
  Icon: LucideIcon;
};

export const workingProcessCopy = {
  eyebrow: "My Working Process",
  title: "A Clear & Proven Process",
  description:
    "From idea to launch, here's how I turn your requirements into a reliable digital solution.",
} as const;

export const workingProcessSteps: readonly WorkingProcessStep[] = [
  {
    id: "discovery",
    step: "01",
    title: "Discovery & Planning",
    description:
      "Understand your goals, requirements, and business needs to define the right solution.",
    Icon: Compass,
  },
  {
    id: "design",
    step: "02",
    title: "Design & Strategy",
    description:
      "Turn ideas into clean, modern, and user-friendly designs with a clear development plan.",
    Icon: Layers3,
  },
  {
    id: "development",
    step: "03",
    title: "Development & Testing",
    description:
      "Build a scalable, secure, and high-performing solution with continuous testing and feedback.",
    Icon: Code2,
  },
  {
    id: "deployment",
    step: "04",
    title: "Deployment & Support",
    description:
      "Launch your project smoothly and provide ongoing support, updates, and maintenance.",
    Icon: Rocket,
  },
];
