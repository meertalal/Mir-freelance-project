import { Award, CheckCircle2, Globe2, HeartHandshake } from "lucide-react";
import { Link } from "react-router-dom";
import LinkButton from "../../../components/ui/LinkButton";
import PageHeroBackground from "../../../components/shared/PageHeroBackground";
import { pageHeroDirectTopClass } from "../../../components/shared/section.styles";
import {
  aboutHero,
  aboutHeroServices,
  heroServiceIcons,
} from "../data/about-page.data";

const aboutHighlights = [
  { label: "5+ Years Experience", Icon: Award },
  { label: "Global Clients", Icon: Globe2 },
  { label: "Client-First Craft", Icon: HeartHandshake },
] as const;

const studioMetrics = [
  { value: "5+ Yrs", label: "Experience" },
  { value: "100+", label: "Projects Built" },
  { value: "10+", label: "Global Markets" },
] as const;

const workingPrinciples = [
  "Direct Founder Access",
  "Weekly Progress Demos",
  "Post-Launch Care",
] as const;

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-title"
      data-no-reveal
      className={`${pageHeroDirectTopClass} relative isolate overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F5F9FF_58%,#F7FAFF_100%)]`}
    >
      <PageHeroBackground />

      <div className="relative z-10 px-4 pb-10 min-[480px]:px-5 sm:px-6 sm:pb-12 lg:px-8 lg:pb-14 xl:px-12 xl:pb-16">
        <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-8 lg:gap-12">
          <div className="relative z-10 min-w-0 text-left">
            <nav
              aria-label="Breadcrumb"
              className="hero-stagger-1 mb-6 flex items-center gap-2 font-inter text-xs text-[#526987] sm:text-sm"
            >
              <Link to="/" className="transition-colors hover:text-[#092F58]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="font-semibold text-[#10234B]">
                About
              </span>
            </nav>

            <p className="hero-stagger-2 font-inter text-xs font-semibold uppercase tracking-[0.16em] text-[#2878D8]">
              {aboutHero.badge}
            </p>

            <h1
              id="about-hero-title"
              className="hero-stagger-3 mt-4 max-w-[650px] font-sora text-[2rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#102B50] min-[360px]:text-[2.375rem] sm:text-5xl md:text-[2.5rem] lg:text-[3.5rem] 2xl:text-[4rem]"
            >
              <span className="block">Building Digital</span>
              <span className="block">Products That Scale</span>
            </h1>

            <p className="hero-stagger-4 mt-5 max-w-[590px] font-inter text-[15px] leading-7 text-[#64748B] sm:text-[17px] sm:leading-[1.7] md:text-[15px] md:leading-7 lg:text-[17px] lg:leading-[1.7]">
              {aboutHero.description}
            </p>

            <div className="hero-stagger-5 mt-7 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:items-center">
              <LinkButton
                to="/contact"
                showArrow
                className="!min-h-12 !w-full !rounded-full !border-[#102B50] !bg-[#102B50] !px-6 !text-sm !font-semibold !normal-case !tracking-normal hover:!border-[#2878D8] hover:!bg-[#2878D8] min-[480px]:!w-auto md:!min-h-10 md:!px-4 md:!text-xs lg:!min-h-12 lg:!px-6 lg:!text-sm md:[&>svg]:h-3.5 md:[&>svg]:w-3.5 lg:[&>svg]:h-4 lg:[&>svg]:w-4"
              >
                Get a Free Quote
              </LinkButton>
              <LinkButton
                to="#our-story"
                variant="secondary"
                className="!min-h-12 !w-full !rounded-full !px-6 !text-sm !font-semibold !normal-case !tracking-normal !text-[#102B50] !shadow-[0_8px_24px_rgba(15,48,91,0.08)] min-[480px]:!w-auto md:!min-h-10 md:!px-4 md:!text-xs lg:!min-h-12 lg:!px-6 lg:!text-sm"
              >
                Our Story
              </LinkButton>
            </div>

            <ul className="hero-stagger-6 mt-7 flex flex-wrap items-center gap-y-3 font-inter text-xs font-medium text-[#526987] sm:text-[13px]">
              {aboutHighlights.map(({ label, Icon }, index) => (
                <li key={label} className="flex items-center">
                  <span className="inline-flex items-center gap-2 pr-4 sm:pr-5">
                    <Icon
                      size={16}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="shrink-0 text-[#2878D8] md:size-3.5 lg:size-4"
                    />
                    {label}
                  </span>
                  {index < aboutHighlights.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="mr-4 hidden h-5 w-px bg-[#D7E3F2] sm:mr-5 sm:block"
                    />
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-visual-entrance relative isolate mx-auto w-full max-w-[520px] min-w-0">
            <div
              aria-hidden="true"
              className="hero-glow-pulse pointer-events-none absolute inset-[8%] -z-10 rounded-full bg-[#DCEBFF]/80 blur-3xl"
            />

            <div className="relative rounded-[28px] border border-[#DCE8F8] bg-white/95 p-5 shadow-[0_24px_64px_rgba(15,48,91,0.1)] backdrop-blur-md sm:p-7">
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="relative shrink-0 overflow-hidden rounded-2xl border border-[#DCE8F8] bg-[#F5F9FF] p-1 shadow-sm">
                  <img
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    width={160}
                    height={160}
                    src={aboutHero.image}
                    alt="Mir Talal, freelance web and AI developer"
                    className="h-20 w-20 rounded-xl object-cover object-[58%_18%] sm:h-24 sm:w-24"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF2FF] px-2.5 py-1 font-inter text-[10px] font-semibold uppercase tracking-[0.12em] text-[#2878D8]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    Founder &amp; Lead Engineer
                  </span>
                  <h2 className="mt-2 font-sora text-lg font-bold tracking-[-0.02em] text-[#102B50] sm:text-xl">
                    Mir Talal
                  </h2>
                  <p className="mt-0.5 font-inter text-xs text-[#64748B] sm:text-sm">
                    Web, Mobile, SaaS &amp; AI Solutions
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
                {studioMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-[#E6EFFB] bg-[#F6FAFF] px-3 py-3 text-center transition duration-300 hover:-translate-y-0.5 hover:border-[#BFD6F5]"
                  >
                    <p className="font-sora text-base font-bold text-[#102B50] sm:text-xl">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 font-inter text-[11px] font-medium text-[#526987] sm:text-xs">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E8F0FA] pt-5">
                {workingPrinciples.map((principle) => (
                  <span
                    key={principle}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8F8] bg-[#F5F9FF] px-3 py-1 font-inter text-[11px] font-medium text-[#102B50]"
                  >
                    <CheckCircle2
                      size={12}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="text-[#2878D8]"
                    />
                    {principle}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10 bg-[linear-gradient(90deg,#082749_0%,#0B3563_50%,#082749_100%)] px-4 py-4 min-[480px]:px-5 sm:px-6 lg:px-8 xl:px-12">
        <ul className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-5 gap-y-2.5 sm:gap-x-7">
          {aboutHeroServices.map((service) => {
            const Icon = heroServiceIcons[service];

            return (
              <li
                key={service}
                className="flex items-center text-blue-50/90"
              >
                <span className="inline-flex items-center gap-2 whitespace-nowrap font-inter text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-xs">
                  <Icon
                    size={14}
                    strokeWidth={1.9}
                    aria-hidden="true"
                    className="text-[#7DB8FF]"
                  />
                  {service}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
