import { useCountryMarkets } from "../../../countries/useCountryMarkets";

export default function HeroTrustIndicators() {
  const countries = useCountryMarkets().filter((country) =>
    country.flag_image.trim(),
  );

  return (
    <div className="min-w-0">
      <div className="hero-country-group mt-6 motion-safe:animate-[heroReveal_800ms_cubic-bezier(0.22,1,0.36,1)_650ms_both] 2xl:mt-8 max-[1024px]:mt-3 min-[1920px]:mt-10 min-[2560px]:mt-12">
        <span className="max-[767px]:hidden min-[768px]:max-[1024px]:hidden font-inter text-[10px] font-bold uppercase tracking-[0.18em] text-[#526987]">
          Serving Clients
        </span>
        <div className="mt-3 w-full min-w-0 overflow-hidden" aria-label="Countries served">
          <div className="hero-country-marquee">
            {[false, true].map((isDuplicate) => (
              <div
                key={isDuplicate ? "duplicate" : "primary"}
                className="hero-country-marquee-group"
                aria-hidden={isDuplicate || undefined}
              >
                {countries.map(({ id, name, flag_image: flag, show_in_hero }) => (
                  <span
                    key={id}
                    title={name}
                    className={[
                      "hero-country-flag flex shrink-0 flex-col items-center gap-1.5",
                      show_in_hero ? "" : "mobile-only-country-flag",
                    ].join(" ")}
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-white shadow-[0_6px_14px_rgba(16,43,80,0.10)] ring-1 ring-[#D7E5F4] max-[767px]:h-10 max-[767px]:w-10 max-[767px]:rounded-full max-[767px]:border-0 max-[767px]:bg-transparent max-[767px]:ring-0 max-[767px]:shadow-none max-[420px]:h-9 max-[420px]:w-9 min-[768px]:max-[1024px]:!h-14 min-[768px]:max-[1024px]:!w-14 min-[768px]:max-[1024px]:!rounded-none min-[768px]:max-[1024px]:!border-0 min-[768px]:max-[1024px]:!bg-transparent min-[768px]:max-[1024px]:!shadow-none min-[768px]:max-[1024px]:!ring-0 min-[1025px]:h-12 min-[1025px]:w-12 min-[1025px]:border-0 min-[1025px]:bg-transparent min-[1025px]:shadow-none min-[1025px]:ring-0 2xl:h-12 2xl:w-12">
                      <img
                        src={flag}
                        alt={name + " flag"}
                        width={48}
                        height={48}
                        loading="eager"
                        decoding="async"
                        className="block h-full w-full rounded-full object-contain"
                      />
                    </span>
                    <span className="max-w-[72px] truncate text-center font-inter text-[10px] font-medium leading-tight text-[#516A86] sm:text-[11px]">
                      {name}
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
