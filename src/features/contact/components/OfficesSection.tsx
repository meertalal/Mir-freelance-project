import { Link } from "react-router-dom";
import { ArrowUpRight, Clock3, Globe2, MessageSquare } from "lucide-react";
import { contactActions } from "../data/contact-page.data";
import SectionHeading from "../../../components/shared/SectionHeading";
import Reveal from "../../../components/shared/Reveal";
import { useSiteSettings } from "../../site-settings/useSiteSettings";
import { innerContainerClass } from "../../../components/shared/section.styles";
import { useCountryMarkets } from "../../countries/useCountryMarkets";
import { countryMarketRegions } from "../../countries/marketRegions";

const actionClass =
  "group flex min-h-12 items-center gap-2.5 rounded-xl border border-[#DCE8F7] bg-white px-3.5 py-3 transition duration-300 hover:-translate-y-0.5 hover:border-[#BFD6F5] hover:shadow-[0_10px_24px_rgba(15,48,91,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5882E8] sm:px-4";

export default function OfficesSection() {
  const contact = useSiteSettings();
  const markets = useCountryMarkets().filter((country) => country.show_in_coverage);
  const regionRank: readonly string[] = countryMarketRegions;
  const remoteRegions = [...new Set(markets.map((country) => country.region))]
    .sort((a, b) => {
      const rankA = regionRank.indexOf(a);
      const rankB = regionRank.indexOf(b);
      return (rankA < 0 ? regionRank.length : rankA) - (rankB < 0 ? regionRank.length : rankB);
    })
    .map((region) => {
      const regionMarkets = markets.filter((country) => country.region === region);
      const preferredOrder: Record<string, string[]> = {
        "Western Europe": ["UK", "United Kingdom", "Germany", "Switzerland"],
        "North America": ["USA", "Canada", "Mexico"],
      };
      const preferred = preferredOrder[region] ?? [];
      regionMarkets.sort((a, b) => {
        const rankA = preferred.indexOf(a.name);
        const rankB = preferred.indexOf(b.name);
        return (rankA < 0 ? preferred.length : rankA) - (rankB < 0 ? preferred.length : rankB);
      });
      return {
        id: region.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title: region,
        countries: regionMarkets.map((country) => country.name).join(", "),
        flags: regionMarkets.map((country) => country.flag_image).filter(Boolean),
      };
    });

  return (
    <section className="relative isolate w-full overflow-hidden bg-[#F5F8FD] px-4 py-10 min-[480px]:px-5 sm:px-6 sm:py-14 lg:px-8 lg:py-16 xl:px-12 xl:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#DCE9FF]/70 blur-3xl" />

      <div className={`relative z-10 ${innerContainerClass}`}>
        <Reveal>
          <SectionHeading
            eyebrow="Global Coverage"
            title="Remote-First, Working Worldwide"
            description="Clients are based across these regions, and services are available anywhere in the world. Wherever you are, projects are delivered remotely with clear communication and dependable delivery."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-[#DCE8F7] bg-white shadow-[0_18px_50px_rgba(15,48,91,0.08)] sm:mt-10 sm:rounded-[2rem]">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="flex flex-col justify-center bg-gradient-to-br from-[#0f3d6e] via-[#092f58] to-[#072444] p-6 text-white sm:p-8 lg:p-9 xl:p-10">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 font-inter text-[10px] font-semibold uppercase tracking-[0.13em] text-[#BFDBFE] sm:text-[11px]">
                  <Globe2 size={14} aria-hidden="true" />
                  Remote-first studio
                </span>
                <h3 className="mt-5 max-w-md font-montserrat text-2xl font-bold leading-tight sm:text-3xl">
                  One team. Every time zone.
                </h3>
                <p className="mt-3 max-w-md font-inter text-sm leading-relaxed text-white/70 sm:text-base">
                  No offices or borders to work around. Collaborate remotely with clear updates, dependable delivery, and support wherever your business is based.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/10 px-3 py-1.5 font-inter text-xs font-medium text-white/90">Available worldwide</span>
                  <span className="rounded-full bg-white/10 px-3 py-1.5 font-inter text-xs font-medium text-white/90">Replies within one business day</span>
                </div>
              </div>

              <div className="relative min-h-[220px] overflow-hidden bg-[#EAF2FF] sm:min-h-[280px] lg:min-h-[340px]">
                <img
                  src="/image/contact-page/global-blue-pin-map.webp"
                  alt="World map showing global connections"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/35 via-transparent to-white/10 lg:bg-gradient-to-l lg:from-white/5 lg:via-transparent lg:to-white/20" />
                <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/90 px-3.5 py-2 shadow-[0_8px_24px_rgba(15,48,91,0.12)] backdrop-blur sm:bottom-6 sm:left-6 sm:px-4">
                  <span className="h-2 w-2 rounded-full bg-[#1670F5] shadow-[0_0_0_4px_rgba(22,112,245,0.12)]" />
                  <span className="font-inter text-xs font-semibold text-[#10234B] sm:text-sm">Working with clients worldwide</span>
                </div>
              </div>
            </div>

            <div className="grid border-t border-[#E6EEF9] sm:grid-cols-3">
              {[
                { label: "Coverage", value: "Worldwide collaboration", Icon: Globe2 },
                { label: "Working hours", value: contact.hours, Icon: Clock3 },
                { label: "Response time", value: "Within one business day", Icon: MessageSquare },
              ].map(({ label, value, Icon }, index) => (
                <div key={label} className={`flex items-center gap-3 px-5 py-4 sm:px-6 sm:py-5 ${index > 0 ? "border-t border-[#E6EEF9] sm:border-l sm:border-t-0" : ""}`}>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1670F5]">
                    <Icon size={17} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-playfair text-[10px] font-semibold uppercase tracking-[0.12em] text-[#71819A]">{label}</span>
                    <span className="mt-0.5 block font-inter text-xs font-semibold text-[#10234B] sm:text-sm">{value}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {remoteRegions.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-7 lg:grid-cols-4">
            {remoteRegions.map((region, index) => (
              <Reveal key={region.id} delay={index * 60} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-[#E1EAF6] bg-white p-4 shadow-[0_8px_24px_rgba(15,48,91,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#BFD6F5] hover:shadow-[0_14px_32px_rgba(15,48,91,0.09)] sm:p-5">
                  <div className="flex items-center">
                    {region.flags.slice(0, 4).map((flag, flagIndex) => (
                      <img
                        key={`${region.id}-${flag}`}
                        src={flag}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className={`h-8 w-8 rounded-full border-2 border-white object-cover shadow-sm ${flagIndex > 0 ? "-ml-2" : ""}`}
                      />
                    ))}
                    {region.flags.length > 4 && (
                      <span className="-ml-2 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#EAF2FF] font-inter text-[10px] font-bold text-[#1456A0]">+{region.flags.length - 4}</span>
                    )}
                  </div>
                  <h3 className="mt-3 font-montserrat text-sm font-bold text-[#10234B] sm:text-base">{region.title}</h3>
                  <p className="mt-1 min-h-10 font-inter text-xs leading-relaxed text-[#71819A] sm:text-sm">{region.countries}</p>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={120}>
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {contactActions.map((action) => {
              const Icon = action.Icon;
              const content = (
                <>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#1670F5] transition duration-300 group-hover:bg-[#092f58] group-hover:text-white">
                    <Icon size={16} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 truncate font-inter text-xs font-semibold text-[#092f58] sm:text-sm">{action.title}</span>
                  <ArrowUpRight size={15} aria-hidden="true" className="ml-auto hidden shrink-0 text-[#B9CBE5] transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1670F5] sm:block" />
                </>
              );

              if (action.href.startsWith("mailto:") || action.href.startsWith("#")) {
                return <a key={action.id} href={action.href} className={actionClass}>{content}</a>;
              }

              return <Link key={action.id} to={action.href} className={actionClass}>{content}</Link>;
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
