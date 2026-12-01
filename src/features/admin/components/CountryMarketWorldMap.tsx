import { FiMapPin } from "react-icons/fi";
import type { AdminCountryMarket } from "../api/countries";
import { getCountryMarketName } from "../../countries/marketRegions";

const coordinates: Record<string, { x: number; y: number }> = {
  Argentina: { x: 332, y: 293 },
  Australia: { x: 742, y: 284 },
  Austria: { x: 474, y: 133 },
  Bahrain: { x: 564, y: 166 },
  Belgium: { x: 454, y: 125 },
  Brazil: { x: 335, y: 253 },
  Canada: { x: 206, y: 112 },
  Denmark: { x: 464, y: 105 },
  Finland: { x: 493, y: 82 },
  France: { x: 451, y: 133 },
  Germany: { x: 466, y: 123 },
  "Hong Kong": { x: 673, y: 183 },
  Ireland: { x: 430, y: 113 },
  Jordan: { x: 521, y: 172 },
  Kuwait: { x: 541, y: 169 },
  Luxembourg: { x: 460, y: 129 },
  Morocco: { x: 443, y: 169 },
  Netherlands: { x: 463, y: 116 },
  "New Zealand": { x: 793, y: 308 },
  Norway: { x: 460, y: 83 },
  Oman: { x: 584, y: 180 },
  Qatar: { x: 556, y: 174 },
  "Saudi Arabia": { x: 535, y: 182 },
  Singapore: { x: 655, y: 226 },
  Sweden: { x: 477, y: 89 },
  Switzerland: { x: 459, y: 130 },
  UAE: { x: 570, y: 171 },
  "United Kingdom (UK)": { x: 442, y: 116 },
  "United States (USA)": { x: 224, y: 163 },
};

export default function CountryMarketWorldMap({ countries }: { countries: AdminCountryMarket[] }) {
  const markets = countries
    .filter((country) => country.market_status === "active")
    .flatMap((country) => {
      const marketName = getCountryMarketName(country.name);
      const location = marketName ? coordinates[marketName] : undefined;
      if (!location) return [];
      return [{ country: marketName, ...location }];
    });

  return (
    <section className="overflow-hidden rounded-2xl border border-[#D2E2F8] bg-white shadow-[0_12px_36px_rgba(9,47,88,0.06)]">
      <div className="flex flex-wrap items-start justify-between gap-3 px-5 pt-5 sm:px-6">
        <div>
          <h2 className="font-montserrat text-base font-bold text-[#10234B]">Market overview</h2>
          <p className="mt-1 font-inter text-xs text-[#526580]">Active country locations from your market list</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF2FF] px-2.5 py-1 font-inter text-[11px] font-semibold text-[#092F58]">
          <FiMapPin size={12} aria-hidden="true"/>{markets.length} active {markets.length === 1 ? "market" : "markets"}
        </span>
      </div>
      <div className="px-3 pb-3 pt-2 sm:px-5">
        <div className="relative overflow-hidden rounded-xl bg-[#F7FAFF]">
          <img
            src="/image/background-image/global-purple-map-callouts.webp"
            alt="World map showing active country market locations"
            className="block h-auto w-full"
          />
          {markets.map((marker) => (
            <span
              key={marker.country}
              role="img"
              tabIndex={0}
              aria-label={`${marker.country} active market`}
              title={`${marker.country} market`}
              style={{ left: `${marker.x / 9}%`, top: `${marker.y / 3.5}%` }}
              className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 outline-none"
            >
              <span className="block h-3.5 w-3.5 rounded-full border-2 border-white bg-[#1670F5] shadow-[0_2px_8px_rgba(15,23,42,0.4)] ring-4 ring-white/60"/>
              <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#092F58] px-2.5 py-1.5 font-inter text-[11px] font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus:opacity-100">
                {marker.country}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
