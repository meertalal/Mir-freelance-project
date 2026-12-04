export type PricingServiceType = "website" | "hourly";

export type PricingPlan = {
  id: string;
  serviceType: PricingServiceType;
  name: string;
  description: string;
  price: number;
  currency: string;
  priceLabel?: string;
  originalPrice?: number;
  priceInterval: string;
  alternatePrice?: string;
  badge?: string;
  featuresHeading: string;
  features: readonly string[];
  icon: string;
  minBillableHours?: number;
  estimatedHours?: number;
  ctaLabel: string;
  ctaHref: string;
  featured: boolean;
};

export type PricingSettings = {
  defaultCurrency: string;
  currencyFormat: "symbol" | "code";
  websiteVisible: boolean;
  hourlyVisible: boolean;
  websiteHeading: string;
  websiteDescription: string;
  hourlyHeading: string;
  hourlyDescription: string;
  defaultCtaLabel: string;
  defaultCtaHref: string;
  disclaimer: string;
};

export const fallbackPricingSettings: PricingSettings = {
  defaultCurrency: "USD",
  currencyFormat: "symbol",
  websiteVisible: true,
  hourlyVisible: true,
  websiteHeading: "Plans for Every Stage of Your Business",
  websiteDescription:
    "Choose the business management plan that fits your operation, or switch to hourly development services.",
  hourlyHeading: "Plans for Every Stage of Your Business",
  hourlyDescription:
    "Choose the business management plan that fits your operation, or switch to hourly development services.",
  defaultCtaLabel: "Get Started",
  defaultCtaHref: "/contact",
  disclaimer: "",
};

export const pricingHeaderCopy = {
  eyebrow: "WEBSITE SERVICES | PRICING",
  title: "Plans for Every Stage of Your Business",
  subtitle:
    "Choose the business management plan that fits your operation, or switch to hourly development services.",
} as const;

export const pricingPlans: readonly PricingPlan[] = [
  {
    id: "starter-plan",
    serviceType: "website",
    name: "Starter Plan",
    description:
      "Ideal for small businesses looking for professional business management tools.",
    price: 199,
    currency: "USD",
    priceInterval: "/ month",
    featuresHeading: "Plan includes:",
    icon: "zap",
    features: [
      "Complete POS system",
      "Inventory management",
      "Order management",
      "Sales analytics",
      "Employee management",
      "Customer management",
      "Standard support",
    ],
    ctaLabel: "Get Started",
    ctaHref: "/contact",
    featured: false,
  },
  {
    id: "professional-plan",
    serviceType: "website",
    name: "Professional Plan",
    description:
      "Designed for established businesses ready to scale operations.",
    price: 499,
    currency: "USD",
    priceInterval: "/ month",
    badge: "Most Popular",
    featuresHeading: "Plan includes:",
    icon: "zap",
    features: [
      "Everything in Starter",
      "Advanced POS system",
      "Online ordering platform",
      "Warehouse management",
      "Kitchen display system",
      "Rider management",
      "Advanced analytics and reports",
      "HR and accounts management",
      "Multi-user access",
      "Priority support",
    ],
    ctaLabel: "Choose Professional",
    ctaHref: "/contact",
    featured: true,
  },
  {
    id: "enterprise-plan",
    serviceType: "website",
    name: "Enterprise Plan",
    description:
      "Complete enterprise-grade solutions for large organizations and multi-branch businesses.",
    price: 999,
    currency: "USD",
    priceLabel: "$999+",
    priceInterval: "/ month",
    featuresHeading: "Plan includes:",
    icon: "zap",
    features: [
      "Everything in Professional",
      "Unlimited branch management",
      "Custom software integrations",
      "Advanced business intelligence",
      "Dedicated account manager",
      "Custom automation workflows",
      "Enterprise security",
      "24/7 premium support",
      "Custom onboarding and training",
    ],
    ctaLabel: "Contact Sales",
    ctaHref: "/contact",
    featured: false,
  },
  {
    id: "basic-hourly",
    serviceType: "hourly",
    name: "Basic Hourly Plan",
    description: "Perfect for small tasks and basic technical assistance.",
    price: 15,
    currency: "USD",
    priceInterval: "/ hour",
    featuresHeading: "Plan includes:",
    icon: "zap",
    features: [
      "Basic website updates",
      "Bug fixes",
      "Minor UI improvements",
      "Basic technical support",
      "Email assistance",
    ],
    ctaLabel: "Book Now",
    ctaHref: "/contact",
    featured: false,
  },
  {
    id: "professional-hourly",
    serviceType: "hourly",
    name: "Professional Hourly Plan",
    description: "Ideal for growing businesses requiring professional development.",
    price: 30,
    currency: "USD",
    priceInterval: "/ hour",
    badge: "Popular",
    featuresHeading: "Plan includes:",
    icon: "zap",
    features: [
      "Full-stack development",
      "Website customization",
      "API integrations",
      "Database management",
      "Performance optimization",
      "Priority support",
    ],
    ctaLabel: "Book Professional",
    ctaHref: "/contact",
    featured: true,
  },
  {
    id: "expert-hourly",
    serviceType: "hourly",
    name: "Expert Hourly Plan",
    description: "Advanced technical solutions for complex business requirements.",
    price: 50,
    currency: "USD",
    priceInterval: "/ hour",
    featuresHeading: "Plan includes:",
    icon: "zap",
    features: [
      "Custom software development",
      "Advanced system integrations",
      "Architecture planning",
      "Security optimization",
      "Dedicated developer",
      "Priority project handling",
    ],
    ctaLabel: "Hire an Expert",
    ctaHref: "/contact",
    featured: false,
  },
];

export const pricingConsultationCopy = {
  avatarSrc: "/image/profile.webp",
  avatarAlt: "Mir Talal",
  heading: "Have a website project in mind?",
  description: "Share your requirements and get a clear estimate.",
  ctaLabel: "Contact About Your Project",
  ctaHref: "/contact",
} as const;
