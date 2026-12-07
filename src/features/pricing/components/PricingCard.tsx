import { BarChart3, Bot, BriefcaseBusiness, Check, Cloud, Code2, Database, Palette, Smartphone, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import type { PricingPlan } from "../data/pricing.data";

type PricingCardProps = {
  plan: PricingPlan;
  currencyFormat?: "symbol" | "code";
};

const planIcons = {
  zap: Zap,
  code2: Code2,
  smartphone: Smartphone,
  bot: Bot,
  database: Database,
  palette: Palette,
  cloud: Cloud,
  chart: BarChart3,
  briefcase: BriefcaseBusiness,
};

function GrowthColorfulIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="growth-icon-grad"
          x1="2"
          y1="2"
          x2="22"
          y2="22"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#8BB8F0" />
          <stop offset="50%" stopColor="#2878D8" />
          <stop offset="100%" stopColor="#092F58" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.5L14.6 8.4L20.8 9.2L16.2 13.5L17.4 19.8L12 16.7L6.6 19.8L7.8 13.5L3.2 9.2L9.4 8.4L12 2.5Z"
        fill="url(#growth-icon-grad)"
      />
    </svg>
  );
}

/**
 * Single pricing package card supporting Starter and elevated Growth variants.
 */
export default function PricingCard({ plan, currencyFormat = "symbol" }: PricingCardProps) {
  const ctaTarget = `${plan.ctaHref}${plan.ctaHref.includes("?") ? "&" : "?"}plan=${encodeURIComponent(plan.id)}`;
  const formattedPrice = plan.priceLabel ?? new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: plan.currency || "USD",
    currencyDisplay: currencyFormat,
    maximumFractionDigits: Number.isInteger(plan.price) ? 0 : 2,
  }).format(plan.price);
  const PlanIcon = Object.hasOwn(planIcons, plan.icon) ? (planIcons[plan.icon] as typeof planIcons[keyof typeof planIcons] ?? Zap) : Zap;

  return (
    <article
      className={[
        "relative flex h-full flex-col rounded-[20px] p-6 transition-[transform,box-shadow] duration-300 ease-out sm:rounded-[22px] sm:p-8",
        plan.featured
          ? "pricing-card-featured bg-white ring-1 ring-[#D9E7FB]"
          : "bg-[#F7FAFF] ring-1 ring-[#E2ECF9]",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={[
            "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
            plan.featured
              ? "bg-[#EEF5FF] shadow-[0_2px_10px_rgba(9,47,88,0.08)] ring-1 ring-[#D9E7FB]"
              : "bg-white text-[#1670F5] ring-1 ring-[#D9E7FB]",
          ].join(" ")}
        >
          {plan.featured && plan.icon === "zap" ? (
            <GrowthColorfulIcon />
          ) : (
            <PlanIcon size={18} strokeWidth={2} aria-hidden="true" />
          )}
        </span>

        {plan.badge && (
          <span className="inline-flex items-center rounded-full bg-[#EAF2FF] px-3 py-1 font-inter text-[11px] font-semibold tracking-[0.01em] text-[#092F58] ring-1 ring-[#D9E7FB]">
            {plan.badge}
          </span>
        )}
      </div>

      <h3 className="mt-5 font-poppins text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-[#10234B] sm:text-[1.35rem]">
        {plan.name}
      </h3>
      <p className="mt-1 font-inter text-[13.5px] leading-relaxed text-[#526987] sm:text-sm md:min-h-[2.75rem]">
        {plan.description}
      </p>

      <div className="mt-6 flex items-baseline gap-1.5">
        <span className="font-poppins text-[2.35rem] font-semibold leading-none tracking-[-0.03em] text-[#092F58] tabular-nums sm:text-[2.7rem]">
          {formattedPrice}
        </span>
        {plan.originalPrice !== undefined && plan.originalPrice > plan.price && (
          <s className="font-inter text-sm text-[#91A0B5]">
            {new Intl.NumberFormat("en-US", {
              style: "currency",
              currency: plan.currency || "USD",
              currencyDisplay: currencyFormat,
              maximumFractionDigits: Number.isInteger(plan.originalPrice) ? 0 : 2,
            }).format(plan.originalPrice)}
          </s>
        )}
        <span className="font-inter text-xs font-normal text-[#64748B] sm:text-[13px]">
          {plan.priceInterval}
        </span>
      </div>
      {(plan.alternatePrice || plan.minBillableHours || plan.estimatedHours) && (
        <p className="mt-2 font-inter text-sm font-medium text-[#526987]">
          {[
            plan.alternatePrice,
            plan.minBillableHours ? `Minimum ${plan.minBillableHours} hours` : "",
            plan.estimatedHours ? `Estimated ${plan.estimatedHours} hours` : "",
          ].filter(Boolean).join(" · ")}
        </p>
      )}

      <div className="my-5 h-px w-full bg-[#D9E7FB]" role="separator" />

      <p className="font-inter text-xs font-semibold tracking-[0.01em] text-[#10234B] sm:text-[13px]">
        {plan.featuresHeading}
      </p>

      <ul className="mb-6 mt-3 space-y-2.5">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <span className="mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#EAF2FF] text-[#1670F5]">
              <Check size={11} strokeWidth={2.6} aria-hidden="true" />
            </span>
            <span className="font-inter text-[13.5px] leading-snug text-[#526987] sm:text-sm">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <Link
          to={ctaTarget}
          className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#092F58] px-6 py-3 font-inter text-[13.5px] font-semibold text-white no-underline transition-colors duration-200 hover:bg-[#1670F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5882E8]"
        >
          {plan.ctaLabel}
        </Link>
      </div>
    </article>
  );
}
