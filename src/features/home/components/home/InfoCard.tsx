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
        "group relative flex w-max max-w-[132px] items-center gap-1.5",
        "rounded-xl border border-[#D6E4F2] bg-white px-1.5 py-1.5",
        "outline-none ring-0",
        "transition-[box-shadow,background-color] duration-300",
        "hover:bg-white hover:shadow-[0_14px_35px_rgba(37,99,235,0.20)]",
        "min-[1025px]:max-w-[180px] min-[1025px]:gap-2.5 min-[1025px]:px-2.5 min-[1025px]:py-2.5",
        "lg:max-w-none",
        "2xl:gap-2.5 2xl:px-3 2xl:py-2.5",
        "min-[1920px]:gap-3 min-[1920px]:px-4 min-[1920px]:py-3",
        "motion-reduce:transition-none",
        className,
      ].join(" ")}
    >
      {/* Ambient glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 -z-10 rounded-2xl bg-blue-400/10 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Icon */}
      <div className="relative flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-blue-50 text-blue-600 transition-[background-color,transform,color] duration-300 group-hover:scale-105 group-hover:bg-[#092f58] group-hover:text-white min-[768px]:max-[1024px]:h-10 min-[768px]:max-[1024px]:w-10 min-[768px]:max-[1024px]:rounded-xl min-[1025px]:h-9 min-[1025px]:w-9 min-[1025px]:rounded-xl 2xl:h-10 2xl:w-10 min-[1920px]:h-11 min-[1920px]:w-11 motion-reduce:transition-none">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-white/40 transition-transform duration-700 group-hover:translate-x-full"
        />

        <Icon
          size={17}
          strokeWidth={2}
          aria-hidden="true"
          className="relative z-10 transition-transform duration-300 group-hover:scale-110 min-[768px]:max-[1024px]:h-5 min-[768px]:max-[1024px]:w-5 min-[1025px]:h-[18px] min-[1025px]:w-[18px] 2xl:h-5 2xl:w-5 motion-reduce:transition-none"
        />
      </div>

      {/* Text */}
      <div className="min-w-0">
        <p className="text-[10px] font-bold leading-tight text-[#102f59] transition-colors duration-300 group-hover:text-blue-700 min-[768px]:max-[1024px]:text-sm min-[1025px]:text-xs 2xl:text-sm min-[1920px]:text-base">
          {title}
        </p>

        <p className="text-[10px] leading-tight text-[#526987] min-[768px]:max-[1024px]:text-xs min-[1025px]:text-[11px] 2xl:text-xs min-[1920px]:text-sm">
          {subtitle}
        </p>
      </div>
    </div>
  );
}