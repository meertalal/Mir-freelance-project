import type { InfoCardProps } from "../../types/hero.types";

export default function FloatingInfoCard({
  title,
  subtitle,
  Icon,
  className = "",
}: InfoCardProps) {
  return (
    <div
      className={[
        "hero-info-card relative flex w-max max-w-[120px] items-center gap-1 overflow-hidden",
        "rounded-xl border border-[#D9B85F]/35 bg-[#102237] px-1 py-1 backdrop-blur-md",
        "outline-none ring-0",
        "min-[1025px]:max-w-[165px] min-[1025px]:gap-2 min-[1025px]:px-2 min-[1025px]:py-2",
        "lg:max-w-none",
        "2xl:gap-2 2xl:px-2.5 2xl:py-2",
        "motion-reduce:transition-none",
        className,
      ].join(" ")}
    >
      <div className="hero-info-card-icon relative z-10 flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#D9B85F]/10 text-[#E8D18A] min-[768px]:max-[1024px]:h-9 min-[768px]:max-[1024px]:w-9 min-[768px]:max-[1024px]:rounded-xl min-[1025px]:h-8 min-[1025px]:w-8 min-[1025px]:rounded-xl 2xl:h-9 2xl:w-9">
        <Icon
          size={15}
          strokeWidth={2}
          aria-hidden="true"
          className="relative z-10 min-[768px]:max-[1024px]:h-4 min-[768px]:max-[1024px]:w-4 min-[1025px]:h-[15px] min-[1025px]:w-[15px] 2xl:h-4 2xl:w-4"
        />
      </div>

      <div className="relative z-10 min-w-0">
        <p className="hero-info-card-title text-[9px] font-bold leading-tight min-[768px]:max-[1024px]:text-xs min-[1025px]:text-[11px] 2xl:text-xs">
          {title}
        </p>

        <p className="hero-info-card-subtitle hero-description text-[9px] leading-tight min-[768px]:max-[1024px]:text-xs min-[1025px]:text-[10px] 2xl:text-[11px]">
          {subtitle}
        </p>
      </div>
    </div>
  );
}