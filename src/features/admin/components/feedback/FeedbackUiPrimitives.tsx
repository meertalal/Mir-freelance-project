import { useState, type ReactNode } from "react";
import { ChevronDown, Star } from "lucide-react";
import { apiUrl } from "../../api/client";
import type { AdminFeedback } from "../../api/feedback";
import { initials } from "./feedback.utils";

export const feedbackCardClass =
  "rounded-2xl border border-[#D2E2F8] bg-white shadow-[0_12px_30px_rgba(9,47,88,0.055)]";

export const feedbackFieldClass =
  "w-full min-h-11 rounded-xl border border-[#D2E2F8] bg-[#F7FAFF] px-3.5 py-2.5 font-inter text-base text-[#10234B] outline-none transition placeholder:text-[#91A0B5] hover:border-[#B9CBE0] focus:border-[#1670F5] focus:bg-white focus:ring-4 focus:ring-[#1670F5]/10 sm:text-sm";

export const feedbackLabelClass =
  "mb-1.5 block font-inter text-sm font-semibold text-[#344968]";

export const feedbackPrimaryButtonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#092F58] px-4 font-inter text-sm font-bold text-white shadow-[0_10px_24px_rgba(9,47,88,0.22)] transition hover:-translate-y-px hover:bg-[#12427A] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1670F5]/20 disabled:cursor-not-allowed disabled:opacity-60";

export const feedbackSecondaryButtonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#D6E4F7] bg-white px-4 font-inter text-sm font-semibold text-[#344968] transition hover:bg-[#F6FAFF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1670F5]/10 disabled:cursor-not-allowed disabled:opacity-60";

/** Circular author avatar styled to match Country Market badges. */
export function FeedbackAvatar({ item, large = false }: { item: Pick<AdminFeedback, "author" | "avatar">; large?: boolean }) {
  const [failed, setFailed] = useState(false);
  const sizeClass = large ? "h-12 w-12 text-sm" : "h-9 w-9 text-xs";

  return (
    <span className={`relative inline-flex shrink-0 ${sizeClass} items-center justify-center overflow-hidden rounded-full border border-[#D6E4F7] bg-[#EAF2FF] font-montserrat font-bold text-[#1670F5] shadow-sm`}>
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
    <article className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#D2E2F8] bg-white p-4 shadow-[0_12px_30px_rgba(9,47,88,0.055)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(9,47,88,0.11)] sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D1E2FF] ${tone}`}>
          {icon}
        </span>
        {badge ?? <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#1670F5] ring-4 ring-[#EAF2FF]" />}
      </div>
      <div className="mt-4 min-w-0">
        <p className="truncate font-lato text-[26px] font-bold tracking-tight text-[#10234B] sm:text-[30px]">{value}</p>
        <p className="mt-0.5 truncate font-inter text-xs font-medium text-[#526580] sm:text-sm">{label}</p>
      </div>
      <p className="mt-3 truncate border-t border-[#E6EEF9] pt-2.5 font-inter text-[11px] text-[#71819A]">{detail}</p>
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
  const selectStyle = variant === "modal"
    ? "min-h-11 border-[#D2E2F8] bg-[#F7FAFF] hover:border-[#B9CBE0] focus:border-[#1670F5] focus:bg-white focus:ring-4 focus:ring-[#1670F5]/10"
    : "h-10 border-[#D6E4F7] bg-white hover:border-[#1670F5]/35 focus:border-[#1670F5] focus:ring-4 focus:ring-[#1670F5]/10";

  return (
    <label className={`relative block ${className}`}>
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`w-full appearance-none rounded-xl border py-2 pl-3 pr-9 font-inter text-sm font-medium text-[#10234B] outline-none transition ${selectStyle}`}
      >
        {children}
      </select>
      <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#71819A]" />
    </label>
  );
}
