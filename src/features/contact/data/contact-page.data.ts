import {
  Zap,
  Calendar,
  MessagesSquare,
  Mail,
  FileText,
  Globe2,
  Wallet,
  Cpu,
  Headset,
  ShieldCheck,
} from "lucide-react";

export const projectTypes = [
  "Web Development",
  "Mobile App",
  "AI Agents / Automation",
  "Chatbot",
  "SaaS / Product",
  "UI/UX Design",
  "Cloud & DevOps",
  "Digital Marketing",
  "Other",
];

export const contactActions = [
  { id: "call", title: "Schedule a Call", Icon: Calendar, href: "/contact" },
  { id: "chat", title: "Live Chat", Icon: MessagesSquare, href: "/contact" },
  { id: "email", title: "Email Us", Icon: Mail, href: "mailto:hello@mirtalal.com" },
  { id: "inquiry", title: "Project Inquiry", Icon: FileText, href: "#contact-form" },
];

export const faqs = [
  {
    id: "start",
    question: "How quickly can you start?",
    answer:
      "Most projects can begin within a few days after discovery and scope alignment. Urgent timelines can be discussed during the first call.",
    Icon: Zap,
  },
  {
    id: "international",
    question: "Do you work with international clients?",
    answer:
      "Yes. I regularly collaborate with clients in the USA, Canada, UK, UAE, Australia, Oman and more, fully remote.",
    Icon: Globe2,
  },
  {
    id: "pricing",
    question: "How does pricing work?",
    answer:
      "Pricing depends on scope, complexity, and timeline. After a short discovery call I share a clear proposal with milestones.",
    Icon: Wallet,
  },
  {
    id: "stack",
    question: "What technologies do you use?",
    answer:
      "React, Next.js, Laravel, Node.js, Python, Flutter, AWS, Docker, MySQL, MongoDB and modern AI tooling, chosen to fit the product.",
    Icon: Cpu,
  },
  {
    id: "support",
    question: "Do you provide post-launch support?",
    answer:
      "Yes. Maintenance, feature updates, monitoring, and performance improvements are available after launch.",
    Icon: Headset,
  },
  {
    id: "nda",
    question: "Can we sign an NDA?",
    answer:
      "Absolutely. Confidentiality is standard. An NDA can be signed before sharing sensitive product details.",
    Icon: ShieldCheck,
  },
];
