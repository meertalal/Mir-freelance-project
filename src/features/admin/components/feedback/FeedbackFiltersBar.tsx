import { Search, X } from "lucide-react";
import type { FeedbackStatus } from "../../api/feedback";
import { FeedbackSelectField } from "./FeedbackUiPrimitives";
import { FEEDBACK_TABS } from "./feedback.utils";

type FeedbackFiltersBarProps = {
  activeTab: FeedbackStatus;
  statusFilter: FeedbackStatus;
  statusCounts: Record<string, number>;
  totalCount: number;
  search: string;
  ratingFilter: string;
  onSelectTab: (tab: FeedbackStatus) => void;
  onSelectStatus: (status: FeedbackStatus) => void;
  onSearchChange: (value: string) => void;
  onRatingChange: (value: string) => void;
};

/** Filter strip styled after Country Market's "Browse by region" section. */
export function FeedbackFiltersBar({
  activeTab,
  statusFilter,
  statusCounts,
  totalCount,
  search,
  ratingFilter,
  onSelectTab,
  onSelectStatus,
  onSearchChange,
  onRatingChange,
}: FeedbackFiltersBarProps) {
  return (
    <section
      aria-label="Filter feedback"
      className="flex flex-col gap-4 rounded-2xl border border-[#D2E2F8] bg-[#F7FAFF] p-4 shadow-[0_12px_30px_rgba(9,47,88,0.05)] sm:p-5"
    >
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h2 className="font-montserrat text-sm font-bold text-[#10234B]">Browse &amp; filter feedback</h2>
          <p className="mt-0.5 font-inter text-xs text-[#526580]">Filter by moderation status, star rating, or keyword.</p>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[minmax(200px,1fr)_135px_135px] xl:w-[490px] xl:shrink-0">
          <label className="relative block">
            <span className="sr-only">Search feedback</span>
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#91A0B5]" />
            <input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search author or message…"
              className={`h-10 w-full rounded-xl border border-[#D6E4F7] bg-white pl-9 ${search ? "pr-8" : "pr-3"} font-inter text-sm text-[#10234B] outline-none transition placeholder:text-[#91A0B5] hover:border-[#1670F5]/35 focus:border-[#1670F5] focus:ring-4 focus:ring-[#1670F5]/10`}
            />
            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => onSearchChange("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#71819A] transition hover:bg-[#F1F6FD] hover:text-[#10234B]"
              >
                <X size={14} />
              </button>
            )}
          </label>
          <FeedbackSelectField
            value={ratingFilter}
            label="Rating"
            onChange={onRatingChange}
          >
            <option value="0">All rating</option>
            {[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{rating} Stars</option>)}
          </FeedbackSelectField>
          <FeedbackSelectField
            value={statusFilter}
            label="Status"
            onChange={(value) => onSelectStatus(value as FeedbackStatus)}
          >
            <option value="all">All status</option>
            <option value="pending">Pending</option>
            <option value="reviewed">Reviewed</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="flagged">Flagged</option>
          </FeedbackSelectField>
        </div>
      </div>

      <div role="tablist" aria-label="Feedback status" className="flex flex-wrap gap-2 border-t border-[#E6EEF9] pt-3">
        {FEEDBACK_TABS.map((tab) => {
          const count = tab.value === "all"
            ? totalCount
            : statusCounts[tab.value === "pending" ? "new" : tab.value] ?? 0;
          const active = activeTab === tab.value && statusFilter === "all";
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectTab(tab.value)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 font-inter text-xs font-semibold transition sm:text-sm ${
                active
                  ? "border-[#092F58] bg-[#092F58] text-white shadow-[0_6px_16px_rgba(9,47,88,0.18)]"
                  : "border-[#D6E4F7] bg-white text-[#344968] hover:border-[#1670F5]/35 hover:bg-[#EAF2FF]/60 hover:text-[#10234B]"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-lg px-2 py-0.5 text-[11px] font-bold tabular-nums leading-none ${
                  active ? "bg-white/20 text-white" : "bg-[#F1F6FD] text-[#526580]"
                }`}
              >
                {count.toLocaleString()}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
