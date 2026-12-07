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
        "relative mx-auto w-[94%] max-w-[450px] min-[768px]:max-[1024px]:!max-w-[520px]",
        "px-5 pb-4 sm:px-7 xl:max-w-[470px] 2xl:max-w-[520px]",
        "min-[1920px]:max-w-[580px] min-[2560px]:max-w-[650px]",
        "max-[1024px]:!px-3",
      ].join(" ")}
      aria-label="Mir Talal, freelance web and AI developer"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-300/30 blur-3xl motion-safe:animate-float-soft"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 -z-10 rounded-[38px] border border-dashed border-[#AFCBF0]/70 sm:-inset-4 sm:rounded-[46px] max-[1024px]:!-inset-2 max-[1024px]:!rounded-[38px]"
      />
      <div className="relative mx-auto w-[92%] translate-y-6 max-[1024px]:w-[70%] min-[768px]:max-[1024px]:!w-[96%] max-[1024px]:translate-y-3">
        <span className="absolute -top-4 right-5 z-30 inline-flex items-center gap-1.5 rounded-full border border-white bg-white px-2.5 py-1 font-inter text-[9px] font-bold uppercase tracking-[0.1em] text-[#102B50] shadow-[0_6px_18px_rgba(9,47,88,0.12)] sm:right-7 sm:text-[10px] max-[1024px]:!right-5 max-[1024px]:!text-[9px] min-[768px]:max-[1024px]:!text-[11px]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
          Available for work
        </span>
        <div
          className={[
            "relative overflow-hidden rounded-[26px] border border-[#D6E4F2]",
            "bg-white p-2 shadow-[0_24px_70px_rgba(9,47,88,0.2)]",
            "sm:rounded-[34px] sm:p-2.5 max-[1024px]:!rounded-[26px] max-[1024px]:!p-2 min-[768px]:max-[1024px]:!rounded-[32px] min-[768px]:max-[1024px]:!p-3",
          ].join(" ")}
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
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,47,88,0)_42%,rgba(9,47,88,0.5)_72%,rgba(9,47,88,0.9)_100%)]"
            />
            <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/15 bg-[#092F58]/85 px-4 py-3 backdrop-blur-md sm:inset-x-4 sm:bottom-4 max-[1024px]:!inset-x-2 max-[1024px]:!bottom-2 max-[1024px]:!rounded-xl max-[1024px]:!px-2.5 max-[1024px]:!py-1.5 min-[768px]:max-[1024px]:!inset-x-4 min-[768px]:max-[1024px]:!bottom-4 min-[768px]:max-[1024px]:!rounded-2xl min-[768px]:max-[1024px]:!px-5 min-[768px]:max-[1024px]:!py-3.5">
              <p className="font-montserrat text-[15px] font-bold text-white sm:text-base max-[1024px]:!text-xs min-[768px]:max-[1024px]:!text-lg">
                Mir Talal
              </p>
              <p className="mt-0.5 font-inter text-[10px] text-blue-50/90 sm:text-[11px] max-[1024px]:!text-[8px] min-[768px]:max-[1024px]:!text-sm">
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
                  "!static !z-auto !gap-1.5 !rounded-xl",
                  "!border-[#D6E4F2] !px-1.5 !py-1.5",
                  "shadow-[0_10px_26px_rgba(9,47,88,0.16)]",
                  "transition-shadow duration-300",
                  "hover:shadow-[0_14px_32px_rgba(37,99,235,0.22)]",
                  "min-[1025px]:!gap-2.5 min-[1025px]:!px-2.5 min-[1025px]:!py-2.5",
                  "2xl:!gap-2.5 2xl:!px-3 2xl:!py-2.5",
                  "min-[1920px]:!gap-3 min-[1920px]:!px-4 min-[1920px]:!py-3",
                  "max-[1024px]:!max-w-[132px] max-[1024px]:!gap-1.5 max-[1024px]:!px-1.5 max-[1024px]:!py-1.5",
                  "min-[768px]:max-[1024px]:!max-w-[170px] min-[768px]:max-[1024px]:!gap-2.5 min-[768px]:max-[1024px]:!px-3 min-[768px]:max-[1024px]:!py-2.5",
                ].join(" ")}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

