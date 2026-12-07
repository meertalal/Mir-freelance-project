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
            className="group relative flex min-w-0 flex-col items-center justify-center gap-1.5 overflow-hidden rounded-2xl border border-[#D6E5F7] bg-white/95 px-1.5 py-2.5 text-center shadow-[0_8px_22px_rgba(9,47,88,0.08)] backdrop-blur-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#8DB8EE] hover:shadow-[0_12px_28px_rgba(9,47,88,0.14)] motion-safe:animate-[heroReveal_750ms_cubic-bezier(0.22,1,0.36,1)_both] max-[1024px]:w-full max-[1024px]:justify-self-stretch max-[420px]:gap-1 max-[420px]:rounded-xl max-[420px]:px-1 max-[420px]:py-2 min-[768px]:max-[1024px]:gap-2 min-[768px]:max-[1024px]:px-3 min-[768px]:max-[1024px]:py-3 min-[1025px]:flex-row min-[1025px]:justify-start min-[1025px]:gap-3 min-[1025px]:px-3 min-[1025px]:py-3 min-[1025px]:text-left"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#102B50] via-[#2878D8] to-[#8CC8FF] opacity-80" />
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#102B50] to-[#2878D8] text-white shadow-[0_5px_12px_rgba(40,120,216,0.22)] max-[420px]:h-7 max-[420px]:w-7 max-[420px]:rounded-lg min-[768px]:max-[1024px]:h-10 min-[768px]:max-[1024px]:w-10 min-[1025px]:h-9 min-[1025px]:w-9">
              <Icon size={16} aria-hidden="true" className="max-[420px]:h-3.5 max-[420px]:w-3.5 min-[768px]:max-[1024px]:h-5 min-[768px]:max-[1024px]:w-5" />
            </span>
            <div className="min-w-0">
              <p className="font-inter text-[9px] font-bold leading-tight tracking-[-0.01em] text-[#102B50] min-[420px]:text-[10px] min-[768px]:max-[1024px]:text-xs min-[1025px]:text-[11px]">
                {title}
              </p>
              <p className="mt-1 font-inter text-[8px] leading-[1.35] text-[#64748B] min-[420px]:text-[9px] min-[768px]:max-[1024px]:text-[11px] min-[1025px]:text-[10px]">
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
