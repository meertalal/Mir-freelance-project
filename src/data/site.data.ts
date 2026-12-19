import {
  Code2,
  Smartphone,
  Bot,
  MessageSquareMore,
  Database,
  Palette,
  Cloud,
  ChartNoAxesCombined,
  Search,
  CalendarDays,
  Rocket,
  Headset,
  type LucideIcon,
} from "lucide-react";

export const brand = {
  name: "Mir Talal",
  subtitle: "Full-Stack & AI Developer",
  tagline:
    "Helping startups and businesses build modern websites, mobile apps and automation solutions that actually deliver.",
  email: "mirtalal.baloch@yahoo.com",
  phone: "+1 438 905 4165",
  whatsappHref: "https://wa.me/14389054165",
  location: "Serving Clients Worldwide",
  hours: "Mon to Sat, 10:00 AM to 7:00 PM",
} as const;

export const processSteps: {
  id: string;
  step: number;
  title: string;
  description: string;
  duration: string;
  icon: LucideIcon;
  tasks: string[];
}[] = [
  {
    id: "discovery",
    step: 1,
    title: "Discovery",
    description: "Understanding goals, users, and requirements.",
    duration: "2-3 days",
    icon: Search,
    tasks: [
      "Requirement analysis",
      "Competitor research",
      "Stakeholder interviews",
      "Success metrics definition",
    ],
  },
  {
    id: "planning",
    step: 2,
    title: "Planning",
    description: "Creating timelines, architecture, and roadmaps.",
    duration: "3-5 days",
    icon: CalendarDays,
    tasks: [
      "Project roadmap",
      "Technical architecture",
      "Sprint planning",
      "Risk assessment",
    ],
  },
  {
    id: "development",
    step: 3,
    title: "Development",
    description: "Design, build, and rigorously test the product.",
    duration: "2-4 weeks",
    icon: Code2,
    tasks: [
      "UI/UX design",
      "Frontend & backend build",
      "Integrations",
      "QA & testing",
    ],
  },
  {
    id: "launch",
    step: 4,
    title: "Launch",
    description: "Smooth rollout with monitoring and handover.",
    duration: "3-5 days",
    icon: Rocket,
    tasks: [
      "Production deployment",
      "Performance checks",
      "Training & docs",
      "Go-live support",
    ],
  },
  {
    id: "support",
    step: 5,
    title: "Ongoing Support",
    description: "Maintenance, updates, and continuous improvement.",
    duration: "Ongoing",
    icon: Headset,
    tasks: [
      "Bug fixes",
      "Feature updates",
      "Security patches",
      "Performance tuning",
    ],
  },
];

export const techStack = [
  { id: "react", name: "React", color: "#61DAFB" },
  { id: "nextjs", name: "Next.js", color: "#111827" },
  { id: "laravel", name: "Laravel", color: "#FF2D20" },
  { id: "nodejs", name: "Node.js", color: "#339933" },
  { id: "python", name: "Python", color: "#3776AB" },
  { id: "aws", name: "AWS", color: "#FF9900" },
  { id: "mysql", name: "MySQL", color: "#4479A1" },
  { id: "mongodb", name: "MongoDB", color: "#47A248" },
  { id: "flutter", name: "Flutter", color: "#02569B" },
  { id: "docker", name: "Docker", color: "#2496ED" },
  { id: "figma", name: "Figma", color: "#F24E1E" },
  { id: "wordpress", name: "WordPress", color: "#21759B" },
] as const;

export const sharedServices = [
  {
    id: "web-development",
    title: "Web Development",
    description: "Fast, modern websites built with React and Next.js that look sharp and convert visitors into clients.",
    shortDescription: "Fast, modern websites that turn visitors into clients.",
    icon: Code2,
    href: "/services/web-development",
    image: "/image/services/serviceWebDevelopment.webp",
    imageAlt: "Laptop displaying code in a modern workspace",
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    description: "iOS and Android apps with smooth design and solid performance, built around your business goals.",
    shortDescription: "iOS and Android apps built around your business.",
    icon: Smartphone,
    href: "/services/mobile-app-development",
    image: "/image/services/serviceMobileAppDevelopment.webp",
    imageAlt: "Smartphone displaying a mobile app beside design sketches",
  },
  {
    id: "ai-agents-automation",
    title: "AI Agents & Automation",
    description: "AI voice agents, smart assistants and workflow automation that handle repetitive work for you.",
    shortDescription: "AI agents that automate your repetitive work.",
    icon: Bot,
    href: "/services/ai-agents-automation",
    image: "/image/services/serviceAiAgentsAutomation.webp",
    imageAlt: "Glowing AI neural network orb above a laptop",
  },
  {
    id: "chatbot-development",
    title: "Chatbot Development",
    description: "Chatbots for your website and WhatsApp that answer customers, capture leads and support sales 24/7.",
    shortDescription: "Chatbots that answer customers and capture leads 24/7.",
    icon: MessageSquareMore,
    href: "/services/chatbot-development",
    image: "/image/services/serviceChatbotDevelopment.webp",
    imageAlt: "Smartphone showing a chatbot conversation on a desk",
  },
  {
    id: "saas-development",
    title: "SaaS & Product Development",
    description: "Scalable SaaS products with secure logins, payments and dashboards, from idea to launch.",
    shortDescription: "Scalable SaaS products, from idea to launch.",
    icon: Database,
    href: "/services/saas-development",
    image: "/image/services/serviceSaasProductDevelopment.webp",
    imageAlt: "Laptop displaying a SaaS analytics dashboard",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description: "Clean, user-friendly designs that look great on every screen and guide visitors to take action.",
    shortDescription: "Clean designs that guide users to take action.",
    icon: Palette,
    href: "/services/ui-ux-design",
    image: "/image/services/serviceUiUxDesign.webp",
    imageAlt: "Designer wireframes, tablet mockup and blue color swatches",
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    description: "Reliable deployment, server setup, CI/CD pipelines and ongoing maintenance, so your product stays online.",
    shortDescription: "Deployment, servers and CI/CD that stay online.",
    icon: Cloud,
    href: "/services/cloud-devops",
    image: "/image/services/serviceCloudDevops.webp",
    imageAlt: "Server room with blue-lit racks and cabling",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description: "SEO, content strategy and social media marketing that bring the right audience to your business.",
    shortDescription: "SEO and social media that bring the right audience.",
    icon: ChartNoAxesCombined,
    href: "/services/digital-marketing",
    image: "/image/services/serviceDigitalMarketing.webp",
    imageAlt: "Laptop with marketing analytics charts beside a planning notebook",
  },
] as const;

export const sharedProjects = [
  {
    id: "voice-agent",
    title: "AI Voice Agent Platform",
    description:
      "Conversational AI platform that handles customer calls and bookings automatically.",
    image: "/image/projects/voice-agent.webp",
    imageAlt: "AI voice agent dashboard",
    tags: ["AI", "SaaS", "Web App"],
    category: "saas",
    country: "USA",
    href: "/portfolio/voice-agent",
  },
  {
    id: "estate-crm",
    title: "Real Estate CRM",
    description:
      "Property management CRM with lead tracking, listings, and automation workflows.",
    image: "/image/projects/estate-crm.webp",
    imageAlt: "Real estate CRM dashboard",
    tags: ["Web", "CRM", "Automation"],
    category: "web",
    country: "Canada",
    href: "/portfolio/estate-crm",
  },
  {
    id: "ecommerce-marketplace",
    title: "E-commerce Marketplace",
    description:
      "Multi-vendor marketplace with payments, inventory, and mobile shopping experience.",
    image: "/image/projects/ecommerce-marketplace.webp",
    imageAlt: "E-commerce marketplace",
    tags: ["Mobile", "Payment", "SaaS"],
    category: "mobile",
    country: "Australia",
    href: "/portfolio/ecommerce-marketplace",
  },
  {
    id: "healthcare-app",
    title: "Healthcare Mobile App",
    description:
      "Patient-friendly mobile experience for appointments, records, and telehealth.",
    image: "/image/projects/voice-agent.webp",
    imageAlt: "Healthcare mobile app",
    tags: ["Mobile", "Health", "UX"],
    category: "mobile",
    country: "UK",
    href: "/portfolio/healthcare-app",
  },
  {
    id: "saas-analytics",
    title: "SaaS Analytics Platform",
    description:
      "Real-time analytics dashboard for product teams with custom reporting.",
    image: "/image/projects/estate-crm.webp",
    imageAlt: "SaaS analytics platform",
    tags: ["SaaS", "Analytics", "Web"],
    category: "saas",
    country: "UAE",
    href: "/portfolio/saas-analytics",
  },
  {
    id: "lms",
    title: "Learning Management System",
    description:
      "Course delivery platform with progress tracking, quizzes, and certificates.",
    image: "/image/projects/ecommerce-marketplace.webp",
    imageAlt: "Learning management system",
    tags: ["Web", "EdTech", "SaaS"],
    category: "web",
    country: "Oman",
    href: "/portfolio/lms",
  },
] as const;

export const sharedTestimonials = [
  {
    id: "michael-thompson",
    quote:
      "Excellent work! Delivered our platform on time with outstanding quality. Communication was smooth and professional throughout the project. Highly recommended!",
    author: "Michael Thompson",
    role: "CEO",
    company: "Real Estate Company",
    avatar: "/image/clients/clientMichaelThompson.webp",
    rating: 5,
  },
  {
    id: "sarah-johnson",
    quote:
      "The entire process was smooth and professional. The final product was thoughtfully designed and delivered to a high standard.",
    author: "Sarah Johnson",
    role: "Founder",
    company: "Digital Solutions",
    avatar: "/image/clients/clientSarahJohnson.webp",
    rating: 5,
  },
  {
    id: "david-lee",
    quote:
      "A reliable development partner who transformed our ideas into a polished digital experience.",
    author: "David Lee",
    role: "Product Manager",
    company: "Technology Company",
    avatar: "/image/clients/clientDavidLee.webp",
    rating: 5,
  },
  {
    id: "james-wilson",
    quote:
      "Clear process, strong communication, and excellent delivery quality. Exactly the partner we needed for a complex digital product.",
    author: "James Wilson",
    role: "CEO",
    company: "Growth Labs",
    avatar: "/image/clients/clientJamesWilson.webp",
    rating: 5,
  },
] as const;
