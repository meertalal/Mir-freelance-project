import { BadgeCheck, Clock3, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import LinkButton from "../../../components/ui/LinkButton";
import { compactPageHeroFromTopClass, pageHeroViewportClass, pageHeroViewportContentClass } from "../../../components/shared/section.styles";

const trustItems = [
  { label: "Clear & Transparent", Icon: ShieldCheck },
  { label: "Fast Delivery", Icon: Clock3 },
  { label: "Quality Guaranteed", Icon: BadgeCheck },
] as const;

export default function PricingHero() {
  return (
    <section
      aria-labelledby="pricing-hero-title"
      className={`relative isolate overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F5F9FF_58%,#F7FAFF_100%)] px-4 py-8 min-[480px]:px-5 sm:px-6 sm:py-12 lg:px-8 lg:py-14 xl:px-12 xl:py-16 ${compactPageHeroFromTopClass} ${pageHeroViewportClass}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_48%,rgba(217,233,255,0.58)_0%,rgba(217,233,255,0.18)_28%,transparent_54%)]"
      />

      <div className={`relative mx-auto grid w-full max-w-[1280px] items-center gap-8 md:gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:gap-8 xl:gap-12 ${pageHeroViewportContentClass}`}>
        <div className="relative z-10 min-w-0 motion-safe:animate-page-reveal">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 font-inter text-xs text-[#526987] sm:text-sm"
          >
            <Link to="/" className="transition-colors hover:text-[#092F58]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-[#10234B]">
              Pricing
            </span>
          </nav>

          <p className="font-playfair text-[11px] font-bold uppercase tracking-[0.16em] text-[#1670F5] sm:text-xs">
            PRICING &amp; PACKAGES
          </p>

          <h1
            id="pricing-hero-title"
            className="mt-4 max-w-[650px] font-montserrat text-[2.25rem] font-bold leading-[1.08] tracking-[-0.035em] text-[#10234B] sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem]"
          >
            Flexible Pricing for Your Next Project
          </h1>

          <p className="mt-5 max-w-[590px] font-inter text-sm leading-7 text-[#526987] sm:text-base">
            Transparent, competitive, and tailored to your business needs.
            Choose a package, request a custom quote, or talk to us for a
            personalized solution.
          </p>

          <div className="mt-7 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:items-center">
            <LinkButton
              to="/contact"
              showArrow
              className="w-full min-[480px]:w-auto"
            >
              Get a Free Quote
            </LinkButton>
            <LinkButton
              to="#pricing"
              variant="secondary"
              className="w-full min-[480px]:w-auto"
            >
              View Packages
            </LinkButton>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-3 font-inter text-xs font-medium text-[#526987] sm:gap-x-6 sm:text-[13px]">
            {trustItems.map(({ label, Icon }) => (
              <li key={label} className="inline-flex items-center gap-2">
                <Icon
                  size={16}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="shrink-0 text-[#1670F5]"
                />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[700px] min-w-0 motion-safe:animate-page-reveal lg:max-w-none">
          <img
            src="/image/pricing-page/Floating%20laptop-dashboard-with-orbit-icons.webp"
            alt="Floating laptop showing a project dashboard, surrounded by web, mobile, design, and launch service icons"
            width={1536}
            height={1024}
            loading="eager"
            decoding="async"
            className="h-auto max-h-[560px] w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}
