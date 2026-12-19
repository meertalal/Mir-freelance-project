import {
  Award,
  Globe2,
  Layers3,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

// Trust item type
export type TrustItem = {
  title: string;
  description: string;
  Icon: LucideIcon;
};

// Trust information
export const trustItems: TrustItem[] = [
  {
    title: "Reliable & Trusted",
    description: "On-time delivery & quality.",
    Icon: ShieldCheck,
  },
  {
    title: "Expert Guidance",
    description: "Right solution for your needs.",
    Icon: Users,
  },
  {
    title: "Global Clients",
    description: "Serving businesses worldwide.",
    Icon: Globe2,
  },
];

// Floating information cards
// Positions use Tailwind CSS utility classes.
// Experience: left side, lower-middle.
// Projects: left side, near the bottom.
// Global clients: right side, lower-middle.
export const floatingCards = [
  {
    title: "5+ Years",
    subtitle: "Experience",
    icon: "award" as const,
    className: "left-0 top-[18%] sm:-left-4 2xl:-left-6 min-[1920px]:-left-10 min-[2560px]:-left-14",
  },
  {
    title: "100+",
    subtitle: "Projects Delivered",
    icon: "layers" as const,
    className: "left-0 bottom-[24%] sm:-left-4 2xl:-left-6 min-[1920px]:-left-10 min-[2560px]:-left-14",
  },
  {
    title: "Global Clients",
    subtitle: "Worldwide",
    icon: "globe" as const,
    className: "right-0 top-[40%] sm:-right-4 2xl:-right-6 min-[1920px]:-right-10 min-[2560px]:-right-14",
  },
];

// Floating card icons
export const floatingCardIcons = {
  award: Award,
  layers: Layers3,
  globe: Globe2,
} as const;