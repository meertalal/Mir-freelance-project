
import type { Project } from "../types/works.types";

export const featuredWorkCopy = {
  eyebrow: "Our Selected Creations",
  title: "Where Ideas Take Shape",
  description:
    "Bringing bold ideas to life through thoughtful design and innovative digital solutions.",
} as const;

export const projects: Project[] = [
  {
    id: "voice-agent",
    title: "AI Voice Agent Platform",
    description:
      "Conversational AI platform that handles customer calls and bookings automatically.",
    longDescription:
      "A voice-first AI assistant that answers inbound calls, qualifies leads, books appointments, and escalates complex queries to human agents. Built with natural dialogue flows, real-time transcription, and seamless CRM integration so teams never miss a customer conversation.",
    image: "/image/projects/voice-agent.webp",
    imageAlt: "AI voice agent dashboard with audio controls",
    tags: ["AI", "SaaS", "Web App"],
    country: "Bahrain",
    href: "/portfolio/voice-agent",
  },
  {
    id: "estate-crm",
    title: "Real Estate CRM",
    description:
      "Property management CRM with lead tracking, listings, and automation workflows.",
    longDescription:
      "A full-featured CRM built for property managers and real estate agents. It centralizes lead pipelines, listing management, client communication, showing schedules, and automated follow-ups in one place, helping teams close more deals with less manual work.",
    image: "/image/projects/estate-crm.webp",
    imageAlt: "Real estate CRM dashboard with property listings",
    tags: ["Web", "CRM", "Automation"],
    country: "Canada",
    href: "/portfolio/estate-crm",
  },
  {
    id: "ecommerce-marketplace",
    title: "E-commerce Marketplace",
    description:
      "Multi-vendor marketplace with payments, inventory, and mobile shopping experience.",
    longDescription:
      "A multi-vendor marketplace where independent sellers can list products, manage inventory, and receive secure payments, while shoppers enjoy fast search, filtered categories, and a smooth mobile checkout experience. Designed to scale from a handful of vendors to a full product catalog.",
    image: "/image/projects/ecommerce-marketplace.webp",
    imageAlt: "E-commerce marketplace displayed on a laptop",
    tags: ["Mobile", "Payment", "SaaS"],
    country: "Australia",
    href: "/portfolio/ecommerce-marketplace",
  },
];
