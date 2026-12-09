import { ArrowUpRight, Check, MessageCircle, Quote, Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { AdminFeedback } from "../../api/feedback";
import { FeedbackMetricCard, FeedbackRating } from "./FeedbackUiPrimitives";
import { statusClass, statusLabel } from "./feedback.utils";

type FeedbackStatsRowProps = {
  totalCount: number;
  averageRating: number;
  approvedCount: number;
  selected: AdminFeedback | null;
  alreadyConvertedId: number | null;
  canConvert: boolean;
  converting: boolean;
  onConvert: () => void;
};

/** Four-card KPI row styled identically to Country Market StatCards. */
export function FeedbackStatsRow({
  totalCount,
  averageRating,
  approvedCount,
  selected,
  alreadyConvertedId,
  canConvert,
  converting,
  onConvert,
}: FeedbackStatsRowProps) {
  const approvalRate = totalCount > 0 ? Math.round((approvedCount / totalCount) * 100) : 0;

  return (
    <section aria-label="Feedback statistics" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <FeedbackMetricCard
        label="Total feedback"
        value={totalCount.toLocaleString()}
        detail="Across selected date range"
        tone="bg-[#EAF2FF] text-[#2878D8]"
        icon={<MessageCircle size={20} />}
      />
      <FeedbackMetricCard
        label="Average rating"
        value={averageRating.toFixed(1)}
        detail="Out of 5.0 client rating"
        tone="bg-[#EAF2FF] text-[#092F58]"
        icon={<Star size={20} className="fill-[#092F58]/15" />}
        badge={<FeedbackRating rating={Math.round(averageRating)} size={13} />}
      />
      <FeedbackMetricCard
        label="Approved feedback"
        value={approvedCount.toLocaleString()}
        detail={`${approvalRate}% of total submissions`}
        tone="bg-[#EAF2FF] text-[#2878D8]"
        icon={<Check size={20} strokeWidth={2.75} />}
      />
      <article className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#D2E2F8] bg-white p-4 shadow-[0_12px_30px_rgba(9,47,88,0.055)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(9,47,88,0.11)] sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D7E3F2] bg-[#EAF2FF] text-[#2878D8]">
            <Quote size={20} />
          </span>
          {selected ? (
            <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ring-1 ring-inset ${statusClass(selected.status)}`}>
              {statusLabel(selected.status)}
            </span>
          ) : (
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#2878D8] ring-4 ring-[#EAF2FF]" />
          )}
        </div>
        <div className="mt-4 min-w-0">
          <p className="truncate font-sora text-base font-bold leading-snug text-[#102B50]">
            Convert to Testimonial
          </p>
          <p className="mt-0.5 truncate font-inter text-xs text-[#526580]">
            {selected ? selected.author : "Select approved feedback row"}
          </p>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#E6EEF9] pt-2.5">
          <button
            type="button"
            onClick={onConvert}
            disabled={!canConvert || converting}
            className="inline-flex min-h-9 flex-1 items-center justify-center rounded-full bg-[#102B50] px-3 py-1.5 font-inter text-xs font-semibold text-white shadow-sm transition hover:bg-[#2878D8] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none"
          >
            {converting ? "Converting…" : alreadyConvertedId ? `Created #${alreadyConvertedId}` : "Convert selected"}
          </button>
          {alreadyConvertedId !== null && (
            <Link
              to="/admin/testimonials"
              className="inline-flex items-center gap-1 rounded-full border border-[#E1EAF6] bg-[#EAF2FF] px-2.5 py-1.5 font-inter text-xs font-semibold text-[#2878D8] transition hover:bg-[#DCE9FF]"
            >
              View
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          )}
        </div>
      </article>
    </section>
  );
}
