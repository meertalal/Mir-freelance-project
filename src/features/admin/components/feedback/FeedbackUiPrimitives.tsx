import { useState, type ReactNode } from "react";
import { Star } from "lucide-react";
import { AppSelect, optionsFromNodes } from "../../../../components/ui/AppSelect";
import { apiUrl } from "../../api/client";
import type { AdminFeedback } from "../../api/feedback";
import { initials } from "./feedback.utils";

export const feedbackCardClass =
  "rounded-2xl border border-[#E1EAF6] bg-white shadow-[0_12px_30px_rgba(16,43,80,0.06)]";

export const feedbackFieldClass =
  "w-full min-h-11 rounded-xl border border-[#E1EAF6] bg-[#F7FAFF] px-3.5 py-2.5 font-inter text-base text-[#102B50] outline-none transition placeholder:text-[#94A3B8] hover:border-[#B8D3F6] focus:border-[#2878D8] focus:bg-white focus:ring-4 focus:ring-[#2878D8]/10 sm:text-sm";

export const feedbackLabelClass =
  "mb-1.5 block font-inter text-sm font-semibold text-[#526987]";

export const feedbackPrimaryButtonClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#102B50] bg-[#102B50] px-6 font-inter text-sm font-semibold text-white shadow-[0_6px_18px_rgba(9,47,88,0.18)] transition hover:-translate-y-0.5 hover:border-[#2878D8] hover:bg-[#2878D8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5882E8] disabled:cursor-not-allowed disabled:opacity-60";

export const feedbackSecondaryButtonClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#E1EAF6] bg-white px-6 font-inter text-sm font-semibold text-[#102B50] shadow-[0_8px_24px_rgba(15,48,91,0.08)] transition hover:-translate-y-0.5 hover:border-[#B8D3F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5882E8] disabled:cursor-not-allowed disabled:opacity-60";

/** Circular author avatar styled to match Country Market badges. */
export function FeedbackAvatar({ item, large = false }: { item: Pick<AdminFeedback, "author" | "avatar">; large?: boolean }) {
  const [failed, setFailed] = useState(false);
  const sizeClass = large ? "h-12 w-12 text-sm" : "h-9 w-9 text-xs";

  return (
    <span className={`relative inline-flex shrink-0 ${sizeClass} items-center justify-center overflow-hidden rounded-full border border-[#E1EAF6] bg-[#EAF2FF] font-sora font-bold text-[#2878D8] shadow-sm`}>
      {(!item.avatar || failed) && <span aria-hidden="true">{initials(item.author)}</span>}
      {item.avatar && !failed && (
        <img
          src={apiUrl(item.avatar)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}

/** Five-star SVG rating display. */
export function FeedbackRating({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span aria-label={`${rating} out of 5 stars`} className="inline-flex items-center gap-0.5 whitespace-nowrap">
      {Array.from({ length: 5 }, (_, index) => {
        const filled = index < rating;
        return (
          <Star
            key={index}
            size={size}
            aria-hidden="true"
            className={filled ? "fill-amber-400 text-amber-400" : "fill-slate-100 text-slate-300"}
          />
        );
      })}
    </span>
  );
}

/** Summary KPI card matching Country Market StatCard geometry, colors, and typography. */
export function FeedbackMetricCard({
  label,
  value,
  detail,
  icon,
  tone,
  badge,
}: {
  label: string;
  value: string;
  detail: string;
  icon: ReactNode;
  tone: string;
  badge?: ReactNode;
}) {
  return (
    <article className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#E1EAF6] bg-white p-4 shadow-[0_12px_30px_rgba(16,43,80,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(16,43,80,0.1)] sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D7E3F2] ${tone}`}>
          {icon}
        </span>
        {badge ?? <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#2878D8] ring-4 ring-[#EAF2FF]" />}
      </div>
      <div className="mt-4 min-w-0">
        <p className="truncate font-sora text-[26px] font-bold tracking-[-0.035em] text-[#102B50] sm:text-[30px]">{value}</p>
        <p className="mt-0.5 truncate font-inter text-xs font-medium text-[#64748B] sm:text-sm">{label}</p>
      </div>
      <p className="mt-3 truncate border-t border-[#E1EAF6] pt-2.5 font-inter text-[11px] text-[#64748B]">{detail}</p>
    </article>
  );
}

/** Styled select input matching Country Market controls. */
export function FeedbackSelectField({
  value,
  onChange,
  label,
  children,
  className = "",
  variant = "toolbar",
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  children: ReactNode;
  className?: string;
  variant?: "toolbar" | "modal";
}) {
  const triggerClassName = variant === "modal"
    ? "flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-[#E1EAF6] bg-[#F7FAFF] px-3.5 text-left font-inter text-sm font-semibold text-[#102B50] outline-none transition hover:border-[#B8D3F6] focus-visible:border-[#2878D8] focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-[#2878D8]/10"
    : "flex h-11 w-full items-center justify-between gap-2 rounded-xl border border-[#E1EAF6] bg-white px-3 text-left font-inter text-sm font-semibold text-[#102B50] outline-none transition hover:border-[#2878D8]/40 focus-visible:border-[#2878D8] focus-visible:ring-4 focus-visible:ring-[#2878D8]/10";

  return (
    <AppSelect
      value={value}
      onChange={onChange}
      label={label}
      options={optionsFromNodes(children)}
      className={className}
      triggerClassName={triggerClassName}
    />
  );
}
