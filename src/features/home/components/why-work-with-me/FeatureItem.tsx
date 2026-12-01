import type {
  FeatureItemProps,
  FeatureIcon,
} from "../../types/why-work.types";
import { whyWorkIconBadgeClass, whyWorkPillClass } from "./why-work.styles";

const iconPaths: Record<FeatureIcon, string> = {
  communication:
    "M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z",
  delivery:
    "M12 3v2m0 14v2m9-9h-2M5 12H3m15.36-6.36-1.42 1.42M7.06 16.94l-1.42 1.42m12.72 0-1.42-1.42M7.06 7.06 5.64 5.64M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  technology:
    "M9 3H5a2 2 0 0 0-2 2v4h6V3Zm10 0h-4v6h6V5a2 2 0 0 0-2-2ZM3 15v4a2 2 0 0 0 2 2h4v-6H3Zm12 0v6h4a2 2 0 0 0 2-2v-4h-6Z",
  support:
    "M4 13v-2a8 8 0 0 1 16 0v2m-16-1H3v5h4v-5H4Zm16 0h1v5h-4v-5h3Zm-4 7a4 4 0 0 1-4 2h-1",
};

/**
 * Timeline step (image layout) on light blue section.
 */
export default function FeatureItem({
  feature,
  index,
  stemClassName,
}: FeatureItemProps) {
  return (
    <article className="group relative flex h-full min-w-[11.5rem] flex-1 flex-col items-center transition duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 sm:min-w-0">
      <div className="mb-2 flex min-h-[3.25rem] flex-col items-center justify-end px-1 text-center sm:mb-2.5 sm:min-h-[3.75rem]">
        <h3 className="font-montserrat text-sm font-bold leading-snug text-[#10234B] sm:text-base">
          {feature.title}
        </h3>
        <p className="mt-0.5 max-w-[12rem] font-inter text-[11px] leading-snug text-[#526987] sm:text-xs">
          {feature.description}
        </p>
      </div>

      <span
        aria-hidden="true"
        className="relative z-[1] h-3 w-3 shrink-0 rounded-full border-2 border-[#1670F5] bg-white shadow-[0_0_0_4px_rgba(22,112,245,0.12)] transition duration-300 group-hover:scale-110"
      />

      <span
        aria-hidden="true"
        className={`w-px shrink-0 bg-gradient-to-b from-[#1670F5]/50 to-[#D6E4F7] ${stemClassName}`}
      />

      <div
        className={`${whyWorkPillClass} mt-1 transition duration-300 group-hover:border-[#B8D3F6] group-hover:shadow-[0_10px_24px_rgba(15,48,91,0.1)]`}
      >
        <span className="truncate font-inter text-[10px] font-semibold uppercase tracking-[0.12em] text-[#344968] sm:text-[11px]">
          {String(index + 1).padStart(2, "0")} · {feature.title.split(" ")[0]}
        </span>
        <span className={`${whyWorkIconBadgeClass} transition duration-300 group-hover:scale-105`}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d={iconPaths[feature.icon]} />
          </svg>
        </span>
      </div>
    </article>
  );
}
