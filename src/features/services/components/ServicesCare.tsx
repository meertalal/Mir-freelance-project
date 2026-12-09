import { Check } from "lucide-react";
import LinkButton from "../../../components/ui/LinkButton";
import SectionHeading from "../../../components/shared/SectionHeading";
import SectionHeader from "../../../components/shared/SectionHeader";
import Reveal from "../../../components/shared/Reveal";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../components/shared/section.styles";
import { servicesCareCopy, servicesCarePlans } from "../data/services-page.data";

export default function ServicesCare({ pricingStyle = false }: { pricingStyle?: boolean }) {
  if (pricingStyle) {
    return (
      <section id="care" aria-labelledby="care-title" className="pricing-outer-surface relative overflow-x-clip px-4 py-10 scroll-mt-24 sm:px-6 sm:py-14 lg:px-8 lg:py-16 xl:px-12 xl:py-20">
        <div className="relative z-10 mx-auto w-full max-w-[1280px]">
          <SectionHeader
            titleId="care-title"
            eyebrow={servicesCareCopy.eyebrow}
            title={servicesCareCopy.title}
            description={servicesCareCopy.description}
            className="mb-0"
          />

          <div className="mx-auto mt-7 grid max-w-[1080px] grid-cols-1 items-stretch gap-4 md:mt-8 md:grid-cols-3 md:gap-5">
            {servicesCarePlans.map((plan, index) => {
              const Icon = plan.Icon;
              return (
                <Reveal key={plan.id} delay={index * 90} className="h-full">
                  <article className={`relative flex h-full flex-col rounded-[20px] p-6 shadow-[0_8px_24px_rgba(9,47,88,0.06)] ring-1 transition-[transform,box-shadow] duration-300 sm:rounded-[22px] sm:p-8 ${plan.featured ? "pricing-card-featured bg-white ring-[#D9E7FB]" : "bg-[#F7FAFF] ring-[#E2ECF9]"}`}>
                    <div className="flex items-start justify-between gap-3">
                      <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${plan.featured ? "bg-[#EEF5FF] text-[#1670F5] ring-[#D9E7FB]" : "bg-white text-[#1670F5] ring-[#D9E7FB]"}`}>
                        <Icon size={18} strokeWidth={2} aria-hidden="true" />
                      </span>
                      {plan.featured && <span className="inline-flex items-center rounded-full bg-[#EAF2FF] px-3 py-1 font-inter text-[11px] font-semibold text-[#092F58] ring-1 ring-[#D9E7FB]">Recommended</span>}
                    </div>

                    <h3 className="mt-5 font-poppins text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-[#10234B] sm:text-[1.35rem]">{plan.name}</h3>
                    <p className="mt-1 min-h-10 font-inter text-[13.5px] leading-relaxed text-[#526987] sm:text-sm">{plan.tagline}</p>
                    <span className="mt-4 inline-flex w-fit items-center rounded-full bg-[#EAF2FF] px-3 py-1 font-inter text-[11px] font-semibold text-[#3B6EA8]">Month-to-month</span>

                    <div className="my-5 h-px w-full bg-[#D9E7FB]" role="separator" />
                    <p className="font-inter text-xs font-semibold text-[#10234B] sm:text-[13px]">Plan includes</p>
                    <ul className="mb-6 mt-3 space-y-2.5">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <span className="mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#EAF2FF] text-[#1670F5]"><Check size={11} strokeWidth={2.6} aria-hidden="true" /></span>
                          <span className="font-inter text-[13.5px] leading-snug text-[#526987] sm:text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto">
                      <LinkButton to={plan.cta.href} variant={plan.featured ? "primary" : "secondary"} showArrow className="w-full">{plan.cta.label}</LinkButton>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <p className="mx-auto mt-5 max-w-3xl text-center font-inter text-xs leading-5 text-[#64748B]">{servicesCareCopy.note}</p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="care"
      aria-labelledby="care-title"
      className={`${innerSectionClass} scroll-mt-20 bg-[#F7FAFF] sm:scroll-mt-24`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-64 w-64 rounded-full bg-[#EAF2FF] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#E3EDFB]/70 blur-3xl"
      />

      <div className={`relative z-10 ${innerContainerClass}`}>
        <Reveal>
          <SectionHeading
            titleId="care-title"
            eyebrow={servicesCareCopy.eyebrow}
            title={servicesCareCopy.title}
            description={servicesCareCopy.description}
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[1.75rem] border border-[#D6E4F7] bg-white shadow-[0_24px_60px_-24px_rgba(15,48,91,0.18)]">
            <div className="grid divide-y divide-[#EDF3FB] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {servicesCarePlans.map((plan) => {
                const Icon = plan.Icon;

                return (
                  <article
                    key={plan.id}
                    className={`relative flex flex-col p-6 sm:p-7 ${
                      plan.featured ? "bg-[#F7FAFF]" : ""
                    }`}
                  >
                    {plan.featured && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-8 top-0 h-0.5 rounded-full bg-gradient-to-r from-transparent via-[#1670F5] to-transparent"
                      />
                    )}

                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${
                          plan.featured
                            ? "bg-gradient-to-br from-[#092f58] to-[#0f3d6e] text-white ring-[#0B3A6B]"
                            : "bg-gradient-to-br from-[#EAF2FF] to-[#DCE9FF] text-[#1670F5] ring-[#D6E4F7]"
                        }`}
                      >
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      {plan.featured && (
                        <span className="rounded-full bg-[#1670F5] px-2.5 py-1 font-inter text-[10px] font-bold uppercase tracking-[0.1em] text-white shadow-sm">
                          Recommended
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-montserrat text-lg font-bold text-[#10234B]">
                      {plan.name}
                    </h3>
                    <p className="mt-1 font-inter text-xs leading-relaxed text-slate-500 sm:text-sm">
                      {plan.tagline}
                    </p>

                    <p className="mt-4 inline-flex w-max items-center rounded-full bg-[#EAF2FF] px-2.5 py-1 font-inter text-[10px] font-semibold uppercase tracking-wide text-[#3B6EA8]">
                      Month-to-month
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#EDF3FB] pt-5">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF2FF] text-[#1670F5]">
                            <Check size={12} strokeWidth={3} aria-hidden="true" />
                          </span>
                          <span className="font-inter text-xs leading-relaxed text-slate-600 sm:text-sm">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                      <LinkButton
                        to={plan.cta.href}
                        variant={plan.featured ? "primary" : "secondary"}
                        showArrow
                        className="w-full"
                      >
                        {plan.cta.label}
                      </LinkButton>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Reveal>

        <p className="mx-auto mt-5 max-w-2xl text-center font-inter text-[11px] leading-relaxed text-slate-500">
          {servicesCareCopy.note}
        </p>
      </div>
    </section>
  );
}
