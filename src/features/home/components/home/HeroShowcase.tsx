import type { CSSProperties } from "react";
import FloatingInfoCard from "./InfoCard";
import {
  floatingCards,
  floatingCardIcons,
} from "../../data/hero.data";

export default function HeroShowcase() {
  return (
    <div
      className={[
        "relative isolate mx-auto w-[94%] max-w-[450px] min-[768px]:max-[1024px]:!max-w-[540px]",
        "px-5 pb-4 sm:px-7 xl:max-w-[470px] 2xl:max-w-[520px]",
        "max-[1024px]:!px-3",
      ].join(" ")}
      aria-label="Mir Talal, freelance web and AI developer"
      data-hero-showcase
    >
      <div aria-hidden="true" className="hero-showcase-background" />
      <div className="relative z-10 mx-auto w-[84%] translate-y-6 max-[1024px]:w-[65%] min-[768px]:max-[1024px]:!w-[88%] max-[1024px]:translate-y-5">
        <span className="absolute -top-4 right-5 z-30 inline-flex items-center gap-2 border border-[#D9B85F]/60 border-l-[3px] border-l-[#D9B85F] bg-[#030A10] px-3 py-1.5 font-inter text-[9px] font-medium uppercase tracking-[0.14em] text-[#F5F3ED] sm:right-7 sm:text-[10px] max-[1024px]:!right-5 max-[1024px]:!text-[9px] min-[768px]:max-[1024px]:!text-[11px]">
          Available for work
        </span>
        <div
          className={[
            "relative overflow-hidden rounded-[26px] border-2 border-[#D9B85F]",
            "bg-[#D9B85F]/10 p-2",
            "sm:rounded-[34px] sm:p-2.5 max-[1024px]:!rounded-[26px] max-[1024px]:!p-2 min-[768px]:max-[1024px]:!rounded-[32px] min-[768px]:max-[1024px]:!p-3",
          ].join(" ")}
          data-hero-profile-card
        >
          <div className="relative overflow-hidden rounded-[20px] sm:rounded-[27px] max-[1024px]:!rounded-[20px]">
            <img
              src="/image/profile.webp"
              alt="Mir Talal, freelance web and AI developer"
              width={900}
              height={1125}
              fetchPriority="high"
              className="block aspect-[4/5] w-full object-cover object-center"
            />
            <div className="absolute inset-x-3 bottom-3 rounded-xl border border-[#E8D18A] bg-[#D9B85F]/95 px-3 py-2 backdrop-blur-md sm:inset-x-4 sm:bottom-4 max-[1024px]:!inset-x-2 max-[1024px]:!bottom-2 max-[1024px]:!px-2 max-[1024px]:!py-1 min-[768px]:max-[1024px]:!inset-x-6 min-[768px]:max-[1024px]:!bottom-2 min-[768px]:max-[1024px]:!px-3 min-[768px]:max-[1024px]:!py-1.5">
              <p className="hero-profile-name font-montserrat text-[13px] font-bold text-white sm:text-sm max-[1024px]:!text-[10px] min-[768px]:max-[1024px]:!text-sm">
                Mir Talal Baloch
              </p>
              <p className="mt-0.5 font-inter text-[9px] text-[#07121B]/80 sm:text-[10px] max-[1024px]:!text-[7px] min-[768px]:max-[1024px]:!text-[11px]">
                Software Developer &amp; Consultant
              </p>
            </div>
          </div>
        </div>
      </div>
      {floatingCards.map((card, index) => {
        const Icon = floatingCardIcons[card.icon];

        const entranceStyle = {
          "--card-delay": 350 + index * 220 + "ms",
          "--float-delay": index * -1.2 + "s",
        } as CSSProperties;

        return (
          <div
            key={card.title}
            style={entranceStyle}
            className={"info-card-entrance absolute z-20 border-0 outline-none ring-0 " + card.className}
          >
            <div className="info-card-float">
              <FloatingInfoCard
                title={card.title}
                subtitle={card.subtitle}
                Icon={Icon}
                className={[
                  "!static !z-auto !gap-1 !rounded-xl",
                  "!border-[#D9B85F]/35 !px-1 !py-1",
                  "shadow-[0_10px_26px_rgba(0,0,0,0.24)]",
                  "min-[1025px]:!gap-2 min-[1025px]:!px-2 min-[1025px]:!py-2",
                  "2xl:!gap-2 2xl:!px-2.5 2xl:!py-2",
                  "max-[1024px]:!max-w-[120px] max-[1024px]:!gap-1 max-[1024px]:!px-1 max-[1024px]:!py-1",
                  "min-[768px]:max-[1024px]:!max-w-[175px] min-[768px]:max-[1024px]:!gap-2.5 min-[768px]:max-[1024px]:!px-2.5 min-[768px]:max-[1024px]:!py-2.5",
                ].join(" ")}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

