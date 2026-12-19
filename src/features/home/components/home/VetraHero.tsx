import { useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useCountryMarkets } from "../../../countries/useCountryMarkets";
import { resolveImageUrl } from "../../../../utils/resolveImageUrl";
import "./vetra-hero.css";

const mobileCountryList = [
  {
    id: "mobile-united-kingdom",
    name: "United Kingdom (UK)",
    aliases: ["unitedkingdom", "unitedkingdomuk", "uk"],
    fallbackFlag: "https://flagcdn.com/w160/gb.webp",
  },
  {
    id: "mobile-new-zealand",
    name: "New Zealand",
    aliases: ["newzealand"],
    fallbackFlag: "https://flagcdn.com/w160/nz.webp",
  },
  {
    id: "mobile-morocco",
    name: "Morocco",
    aliases: ["morocco"],
    fallbackFlag: "https://flagcdn.com/w160/ma.webp",
  },
  {
    id: "mobile-united-states",
    name: "United States (USA)",
    aliases: ["unitedstates", "unitedstatesusa", "unitedstatesofamerica", "usa"],
    fallbackFlag: "https://flagcdn.com/w160/us.webp",
  },
  {
    id: "mobile-canada",
    name: "Canada",
    aliases: ["canada"],
    fallbackFlag: "https://flagcdn.com/w160/ca.webp",
  },
] as const;

const mobileViewportQuery = "(max-width: 767px)";

function subscribeToMobileViewport(onChange: () => void) {
  const query = window.matchMedia(mobileViewportQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getIsMobileViewport() {
  return window.matchMedia(mobileViewportQuery).matches;
}

function useIsMobileViewport() {
  return useSyncExternalStore(subscribeToMobileViewport, getIsMobileViewport, () => false);
}

function normalizeCountryName(name: string) {
  return name.toLowerCase().replace(/[^a-z]/g, "");
}

function WorldMapBackground() {
  return (
    <div className="world-map-background" aria-hidden="true">
      <img
        src="/image/home-page/background-images/glowing-global-network-map-ai.png"
        alt=""
        draggable={false}
      />
    </div>
  );
}

function EarthHorizon() {
  return (
    <div className="earth-atmosphere" aria-hidden="true" />
  );
}

function CountryMarquee({ countries }: {
  countries: Array<{
    id: number | string;
    name: string;
    flag_image: string;
    fallback_flag?: string;
  }>;
}) {
  const siteOrigin =
    (import.meta.env.VITE_SITE_URL as string | undefined) ||
    window.location.origin;
  const loop = [...countries, ...countries];

  return (
    <div
      className="global-presence__viewport"
      role="list"
      aria-label="Countries where we work"
    >
      <div
        className="global-presence__track"
        style={{ animationDuration: `${Math.max(24, countries.length * 3)}s` }}
      >
      {loop.map((country, index) => {
        const duplicate = index >= countries.length;

        return (
        <span
          className="global-presence__country"
          key={`${country.id}-${index}`}
          title={country.name}
          aria-hidden={duplicate}
          role="listitem"
        >
          <img
            src={resolveImageUrl(country.flag_image, siteOrigin)}
            alt=""
            loading={country.fallback_flag ? "eager" : "lazy"}
            decoding="async"
            onError={(event) => {
              const fallback = country.fallback_flag;
              if (fallback && event.currentTarget.src !== fallback) {
                event.currentTarget.src = fallback;
              }
            }}
          />
          <span>{country.name}</span>
        </span>
        );
      })}
      </div>
    </div>
  );
}

function GlobalPresence() {
  const isMobileViewport = useIsMobileViewport();
  const allMarkets = [...useCountryMarkets()]
    .sort((a, b) => a.sort_order - b.sort_order);
  const markets = allMarkets
    .filter((country) => country.flag_image.trim())
    .sort((a, b) => a.sort_order - b.sort_order);

  const displayedMarkets = markets;
  const mobileMarkets = mobileCountryList.map((item) => {
    const matchingMarket = allMarkets.find((country) =>
      item.aliases.some((alias) => alias === normalizeCountryName(country.name)),
    );

    return {
      id: matchingMarket?.id ?? item.id,
      name: item.name,
      flag_image: matchingMarket?.flag_image.trim() || item.fallbackFlag,
      fallback_flag: item.fallbackFlag,
    };
  });
  const finalMarkets = isMobileViewport ? mobileMarkets : displayedMarkets;

  if (!finalMarkets.length) return null;

  return (
    <div
      className="global-presence"
      aria-label="Global presence"
      style={{
        animation: "global-presence-enter 700ms ease-out 450ms both",
      }}
    >
      <p className="global-presence__label text-section-subtitle">Serving clients in these countries</p>
      <CountryMarquee countries={finalMarkets} />
    </div>
  );
}

export default function VetraHero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="vetra-hero"
      data-no-reveal
    >
      <WorldMapBackground />
      <div className="vetra-hero__stars" aria-hidden="true">
        <span className="vetra-hero__star" style={{ top: "10%", left: "18%" }} />
        <span className="vetra-hero__star" style={{ top: "14%", left: "32%" }} />
        <span className="vetra-hero__star" style={{ top: "7%", left: "48%" }} />
        <span className="vetra-hero__star" style={{ top: "16%", left: "62%" }} />
        <span className="vetra-hero__star" style={{ top: "11%", left: "78%" }} />
        <span className="vetra-hero__star" style={{ top: "4%", left: "88%" }} />
        <span className="vetra-hero__star" style={{ top: "20%", left: "12%" }} />
        <span className="vetra-hero__star" style={{ top: "18%", left: "88%" }} />
      </div>
      <div className="vetra-hero__glow" aria-hidden="true">
        <span className="vetra-hero__glow--tl" />
        <span className="vetra-hero__glow--tr" />
      </div>
      <EarthHorizon />

      <div className="vetra-hero__container">
        <Link
          to="/services"
          className="vetra-hero__badge"
          aria-label="Software development, AI and automation services"
          style={{
            animation: "heroStaggerIn 700ms ease-out 0ms both",
          }}
        >
          <span className="vetra-hero__badge-text uppercase">
            Websites · Mobile Apps · AI Automation
          </span>
          <span className="vetra-hero__badge-arrow" aria-hidden="true">
            <ArrowRight />
          </span>
        </Link>

        <h1
          id="hero-title"
          className="vetra-hero__heading"
          style={{
            animation: "heroStaggerIn 700ms ease-out 100ms both",
          }}
        >
          <span className="hero-title-white uppercase">You run the business.</span>{" "}
          <span className="hero-title-gold uppercase">I'll build the tech.</span>
        </h1>

        <p
          className="vetra-hero__subheading hero-description text-section-subtitle"
          style={{
            animation: "heroStaggerIn 700ms ease-out 200ms both",
          }}
        >
          I&apos;m <span className="vetra-hero__name">Mir Talal</span>, a full-stack developer helping businesses in 8+ countries turn ideas into fast, reliable software.
        </p>

        <div
          className="vetra-hero__actions"
          style={{
            animation: "heroStaggerIn 700ms ease-out 300ms both",
          }}
        >
          <Link to="/contact" className="hero-btn-primary">
            <span>Tell Me Your Idea</span>
            <span className="hero-btn-arrow" aria-hidden="true">
              <ArrowRight size={13} strokeWidth={2.5} />
            </span>
          </Link>
          <Link to="/portfolio" className="hero-btn-secondary">
            <span>See My Work</span>
            <span className="hero-btn-arrow" aria-hidden="true">
              <ArrowRight size={13} strokeWidth={2.5} />
            </span>
          </Link>
        </div>

        <GlobalPresence />
      </div>
    </section>
  );
}
