import { trustItems } from "../../data/hero.data";
import { useCountryMarkets } from "../../../countries/useCountryMarkets";

export default function HeroTrustIndicators() {
  const countries = useCountryMarkets().filter((country) =>
    country.flag_image.trim(),
  );

  return (
    <div className="min-w-0">
      <div className="hero-trust-grid mt-6 grid grid-cols-3 gap-2 min-[1025px]:gap-3 2xl:mt-8 2xl:gap-4 min-[1920px]:gap-6 max-[1024px]:mt-3 max-[420px]:gap-1.5">
        {trustItems.map(({ title, description, Icon }, index) => (
          <div
            key={title}
            style={{ animationDelay: 450 + index * 140 + "ms" }}
            className="flex min-w-0 flex-row items-center gap-1 rounded-lg border border-[#C7D9EF] bg-white p-1.5 shadow-[0_5px_14px_rgba(9,47,88,0.09)] transition-[box-shadow,border-color] duration-200 hover:border-[#A9C6EA] hover:shadow-[0_7px_16px_rgba(9,47,88,0.12)] motion-safe:animate-[heroReveal_750ms_cubic-bezier(0.22,1,0.36,1)_both] max-[1024px]:w-[88%] max-[1024px]:justify-self-center max-[1024px]:flex-col max-[1024px]:items-start max-[1024px]:gap-0 max-[1024px]:p-px min-[768px]:max-[1024px]:max-w-[200px] min-[768px]:max-[1024px]:gap-2 min-[768px]:max-[1024px]:p-2.5 min-[1025px]:gap-2 min-[1025px]:rounded-xl min-[1025px]:px-2.5 min-[1025px]:py-2"
          >
            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#EAF3FF] ring-1 ring-inset ring-[#CFE1F8] max-[1024px]:h-2.5 max-[1024px]:w-2.5 min-[768px]:max-[1024px]:h-6 min-[768px]:max-[1024px]:w-6 min-[1025px]:h-7 min-[1025px]:w-7 min-[1025px]:rounded-lg">
              <Icon size={10} aria-hidden="true" className="text-[#2878D8] max-[1024px]:h-2 max-[1024px]:w-2 min-[768px]:max-[1024px]:h-4 min-[768px]:max-[1024px]:w-4 min-[1025px]:h-4 min-[1025px]:w-4" />
            </span>
            <div className="min-w-0">
              <p className="font-inter text-[7px] font-semibold uppercase leading-tight tracking-[0.05em] text-[#2878D8] min-[768px]:max-[1024px]:text-[11px] min-[768px]:max-[1024px]:tracking-[0.08em] min-[1025px]:text-[10px] min-[1025px]:tracking-[0.12em]">
                {title}
              </p>
              <p className="mt-0.5 font-inter text-[7px] leading-tight text-black min-[768px]:max-[1024px]:text-xs min-[1025px]:text-[10px]">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="hero-country-group mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 motion-safe:animate-[heroReveal_800ms_cubic-bezier(0.22,1,0.36,1)_650ms_both] 2xl:mt-8 2xl:gap-x-4 max-[1024px]:mt-3">
        <span className="font-inter text-[10px] font-bold uppercase tracking-[0.18em] text-[#526987]">
          Serving Clients
        </span>
        <div className="hero-country-flags" aria-label="Countries served">
          {countries.map(({ id, name, flag_image: flag, show_in_hero }) => (
            <span
              key={id}
              title={name}
              className={[
                "hero-country-flag inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-white",
                "max-[1024px]:h-8 max-[1024px]:w-8 max-[420px]:h-7 max-[420px]:w-7 min-[1025px]:h-9 min-[1025px]:w-9 2xl:h-10 2xl:w-10",
                show_in_hero ? "" : "mobile-only-country-flag",
              ].join(" ")}
            >
              <img
                src={flag}
                alt={name + " flag"}
                width={40}
                height={40}
                loading="eager"
                decoding="async"
                className="block h-full w-full rounded-full object-cover"
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
