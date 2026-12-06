import { BriefcaseBusiness, Cpu, Layers3 } from "lucide-react";
import { Link } from "react-router-dom";
import LinkButton from "../../../components/ui/LinkButton";
import PageHeroBackground from "../../../components/shared/PageHeroBackground";
import { pageHeroDirectTopClass } from "../../../components/shared/section.styles";

const portfolioHighlights = [
  { label: "Live Client Products", Icon: BriefcaseBusiness },
  { label: "Web, Mobile & AI", Icon: Layers3 },
  { label: "Modern Tech Stacks", Icon: Cpu },
] as const;

export default function PortfolioHero() {
  return (
    <section
      aria-labelledby="portfolio-hero-title"
      data-no-reveal
      className={`${pageHeroDirectTopClass} relative isolate overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F5F9FF_58%,#F7FAFF_100%)] px-4 pb-8 min-[480px]:px-5 sm:px-6 sm:pb-12 lg:px-8 lg:pb-14 xl:px-12 xl:pb-16`}
    >
      <PageHeroBackground />

      <div className="relative mx-auto grid w-full max-w-[1280px] items-center gap-8 md:grid-cols-[1fr_1fr] md:gap-10 lg:gap-8 xl:gap-12">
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
              Portfolio
            </span>
          </nav>

          <p className="hero-stagger-2 font-inter text-xs font-semibold uppercase tracking-[0.16em] text-[#2878D8]">
            PORTFOLIO &amp; CASE STUDIES
          </p>

          <h1
            id="portfolio-hero-title"
            className="hero-stagger-3 mt-4 max-w-[650px] font-sora text-[2rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#102B50] min-[360px]:text-[2.375rem] sm:text-5xl md:text-[2.5rem] lg:text-[3.5rem] 2xl:text-[4rem]"
          >
            <span className="block">Innovative Projects That</span>
            <span className="block">Create Real Impact</span>
          </h1>

          <p className="hero-stagger-4 mt-5 max-w-[590px] font-inter text-[15px] leading-7 text-[#64748B] sm:text-[17px] sm:leading-[1.7] md:text-[15px] md:leading-7 lg:text-[17px] lg:leading-[1.7]">
            Selected work across web applications, mobile apps, AI platforms,
            and SaaS products built to deliver measurable business results
            worldwide.
          </p>

          <div className="hero-stagger-5 mt-7 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:items-center">
            <LinkButton
              to="/contact"
              showArrow
              className="!min-h-12 !w-full !rounded-full !border-[#102B50] !bg-[#102B50] !px-6 !text-sm !font-semibold !normal-case !tracking-normal hover:!border-[#2878D8] hover:!bg-[#2878D8] min-[480px]:!w-auto md:!min-h-10 md:!px-4 md:!text-xs lg:!min-h-12 lg:!px-6 lg:!text-sm md:[&>svg]:h-3.5 md:[&>svg]:w-3.5 lg:[&>svg]:h-4 lg:[&>svg]:w-4"
            >
              Start Your Project
            </LinkButton>
            <LinkButton
              to="#featured-projects"
              variant="secondary"
              className="!min-h-12 !w-full !rounded-full !px-6 !text-sm !font-semibold !normal-case !tracking-normal !text-[#102B50] !shadow-[0_8px_24px_rgba(15,48,91,0.08)] min-[480px]:!w-auto md:!min-h-10 md:!px-4 md:!text-xs lg:!min-h-12 lg:!px-6 lg:!text-sm"
            >
              Explore Projects
            </LinkButton>
          </div>

          <ul className="hero-stagger-6 mt-7 flex flex-wrap items-center gap-y-3 font-inter text-xs font-medium text-[#526987] sm:text-[13px]">
            {portfolioHighlights.map(({ label, Icon }, index) => (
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
                {index < portfolioHighlights.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mr-4 hidden h-5 w-px bg-[#D7E3F2] sm:mr-5 sm:block"
                  />
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-visual-entrance relative isolate mx-auto hidden w-full max-w-[700px] min-w-0 md:flex md:items-center md:justify-center lg:max-w-none">
          <div
            aria-hidden="true"
            className="hero-glow-pulse pointer-events-none absolute inset-[12%] z-0 rounded-full bg-[#DCEBFF]/70 blur-3xl"
          />
          <img
            src="/image/portfolio-page/herosection-background.webp"
            alt="Laptop displaying a creative developer portfolio surrounded by design, code, and project icons"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="relative z-10 h-auto max-h-[560px] w-full object-contain motion-safe:animate-float-soft md:max-h-[360px] md:w-[88%] lg:max-h-[560px] lg:w-full"
          />
        </div>
      </div>
    </section>
  );
}
