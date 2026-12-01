import { FileEdit, MessageCircle } from "lucide-react";
import type { AdminFeedback } from "../../api/feedback";
import { FeedbackRowActionsMenu } from "./FeedbackRowActionsMenu";
import { FeedbackAvatar, FeedbackRating, feedbackSecondaryButtonClass } from "./FeedbackUiPrimitives";
import { COUNTRY_FLAGS, formatDate, statusClass, statusLabel } from "./feedback.utils";

type FeedbackTableProps = {
  items: AdminFeedback[];
  total: number;
  loading: boolean;
  hasActiveFilters: boolean;
  selectedId: number | null;
  selectedIds: Set<number>;
  allCurrentPageSelected: boolean;
  onSelectAllPage: (checked: boolean) => void;
  onToggleSelect: (id: number, checked: boolean) => void;
  onOpenDetails: (item: AdminFeedback) => void;
  onModerateRow: (item: AdminFeedback, status: AdminFeedback["status"]) => void;
  onConvertRow: (item: AdminFeedback) => void;
  onDeleteRow: (item: AdminFeedback) => void;
  onResetFilters: () => void;
};

/** Full-width feedback table styled like CountryMarketTable, with stacked mobile cards below lg. */
export function FeedbackTable({
  items,
  total,
  loading,
  hasActiveFilters,
  selectedId,
  selectedIds,
  allCurrentPageSelected,
  onSelectAllPage,
  onToggleSelect,
  onOpenDetails,
  onModerateRow,
  onConvertRow,
  onDeleteRow,
  onResetFilters,
}: FeedbackTableProps) {
  return (
    <section
      id="feedback-list"
      className="overflow-hidden rounded-2xl border border-[#D6E4F7] bg-white shadow-[0_12px_36px_rgba(9,47,88,0.06)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6EEF9] px-5 py-4 sm:px-6">
        <div>
          <h2 className="font-montserrat text-base font-bold text-[#10234B]">Feedback list</h2>
          <p className="mt-1 font-inter text-xs text-[#526580]">
            {total.toLocaleString()} {total === 1 ? "submission" : "submissions"} · click any row to open the moderation form
          </p>
        </div>
      </div>

      {loading ? (
        <div aria-busy="true" aria-label="Loading feedback" className="divide-y divide-[#E6EEF9] px-5 py-2 sm:px-6">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="flex animate-pulse items-center gap-4 py-4">
              <div className="h-4 w-4 rounded bg-slate-200" />
              <div className="h-9 w-9 rounded-full bg-[#EAF2FF]" />
              <div className="min-w-0 flex-1 space-y-2">
                <div className="h-3.5 w-40 rounded bg-slate-200" />
                <div className="h-3 w-2/3 rounded bg-slate-100" />
              </div>
              <div className="hidden h-6 w-20 rounded-full bg-slate-100 sm:block" />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="px-6 py-14 text-center">
          <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF2FF] text-[#1670F5]">
            <MessageCircle size={22} />
          </span>
          <p className="mt-3.5 font-montserrat text-sm font-bold text-[#10234B]">
            {hasActiveFilters ? "No feedback matches these filters." : "No feedback submissions yet."}
          </p>
          <p className="mt-1 font-inter text-sm text-[#526580]">
            {hasActiveFilters
              ? "Adjust your search or clear active filters to see all submissions."
              : "Submitted user feedback will appear here for moderation."}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className={`${feedbackSecondaryButtonClass} mt-4 min-h-9 px-4 text-xs`}
            >
              Reset filters
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="hidden lg:block">
            <table className="w-full table-fixed border-collapse text-left">
              <colgroup>
                <col className="w-12" />
                <col className="w-[22%]" />
                <col className="w-[120px]" />
                <col />
                <col className="w-[110px]" />
                <col className="w-[125px]" />
                <col className="w-[104px]" />
              </colgroup>
              <thead className="bg-[#F7FAFF] font-inter text-[11px] uppercase tracking-wide">
                <tr className="border-b border-[#E6EEF9]">
                  <th scope="col" className="px-5 py-3.5">
                    <input
                      type="checkbox"
                      aria-label="Select all feedback on this page"
                      checked={allCurrentPageSelected}
                      onChange={(event) => onSelectAllPage(event.target.checked)}
                      className="h-4 w-4 rounded border-[#B9CBE0] accent-[#1670F5]"
                    />
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-bold text-[#526580]">Author</th>
                  <th scope="col" className="px-4 py-3.5 font-bold text-[#526580]">Rating</th>
                  <th scope="col" className="px-4 py-3.5 font-bold text-[#526580]">Feedback</th>
                  <th scope="col" className="px-4 py-3.5 font-bold text-[#526580]">Status</th>
                  <th scope="col" className="px-4 py-3.5 font-bold text-[#526580]">Submitted</th>
                  <th scope="col" className="px-5 py-3.5 text-right font-bold text-[#526580]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6EEF9] text-sm">
                {items.map((item) => {
                  const date = formatDate(item.created_at);
                  const subtitle = item.country || item.email || item.source.replaceAll("_", " ");
                  const isSelected = selectedId === item.id;
                  return (
                    <tr
                      key={item.id}
                      onClick={() => onOpenDetails(item)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") onOpenDetails(item);
                      }}
                      tabIndex={0}
                      className={`group cursor-pointer transition hover:bg-[#F6FAFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1670F5] ${
                        isSelected ? "bg-[#EAF2FF]/45" : "bg-white"
                      }`}
                    >
                      <td className="px-5 py-3.5" onClick={(event) => event.stopPropagation()}>
                        <input
                          type="checkbox"
                          aria-label={`Select feedback from ${item.author}`}
                          checked={selectedIds.has(item.id)}
                          onChange={(event) => onToggleSelect(item.id, event.target.checked)}
                          className="h-4 w-4 rounded border-[#B9CBE0] accent-[#1670F5]"
                        />
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <FeedbackAvatar item={item} />
                          <div className="min-w-0">
                            <p className="truncate font-inter font-semibold text-[#10234B]">{item.author}</p>
                            <p className="mt-0.5 truncate font-inter text-xs text-[#71819A]">
                              {item.country && <span className="mr-1">{COUNTRY_FLAGS[item.country] ?? ""}</span>}
                              {subtitle}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <FeedbackRating rating={item.rating} />
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="line-clamp-2 font-inter text-[13px] leading-5 text-[#10234B]">{item.message}</p>
                        {item.service_title && (
                          <span className="mt-1 inline-block rounded-md bg-[#F1F6FD] px-2 py-0.5 font-inter text-[11px] font-medium text-[#526580]">
                            {item.service_title}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${statusClass(item.status)}`}>
                          {statusLabel(item.status)}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 font-inter text-xs text-[#10234B]">
                        <span className="block font-semibold">{date.date}</span>
                        <span className="mt-0.5 block text-[11px] text-[#71819A]">{date.time}</span>
                      </td>
                      <td className="px-5 py-3.5" onClick={(event) => event.stopPropagation()}>
                        <div className="flex justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => onOpenDetails(item)}
                            aria-label={`Moderate feedback from ${item.author}`}
                            title="Open moderation form"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#1670F5] transition hover:bg-[#DCE9FF]"
                          >
                            <FileEdit size={15} />
                          </button>
                          <FeedbackRowActionsMenu
                            item={item}
                            onViewDetails={onOpenDetails}
                            onModerate={onModerateRow}
                            onConvert={onConvertRow}
                            onDelete={onDeleteRow}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="divide-y divide-[#E6EEF9] lg:hidden">
            <div className="flex items-center gap-2 bg-[#F7FAFF] px-4 py-3 font-inter text-xs font-bold text-[#526580]">
              <input
                type="checkbox"
                aria-label="Select all feedback on this page"
                checked={allCurrentPageSelected}
                onChange={(event) => onSelectAllPage(event.target.checked)}
                className="h-4 w-4 rounded border-[#B9CBE0] accent-[#1670F5]"
              />
              Select all on this page
            </div>
            {items.map((item) => {
              const date = formatDate(item.created_at);
              const subtitle = item.country || item.email || item.source.replaceAll("_", " ");
              const isSelected = selectedId === item.id;
              return (
                <article
                  key={item.id}
                  onClick={() => onOpenDetails(item)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") onOpenDetails(item);
                  }}
                  tabIndex={0}
                  className={`cursor-pointer p-4 transition hover:bg-[#F6FAFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1670F5] ${
                    isSelected ? "bg-[#EAF2FF]/45" : "bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      aria-label={`Select feedback from ${item.author}`}
                      checked={selectedIds.has(item.id)}
                      onClick={(event) => event.stopPropagation()}
                      onChange={(event) => onToggleSelect(item.id, event.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 rounded border-[#B9CBE0] accent-[#1670F5]"
                    />
                    <FeedbackAvatar item={item} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-inter text-sm font-semibold text-[#10234B]">{item.author}</p>
                      <p className="mt-0.5 truncate font-inter text-xs text-[#71819A]">
                        {item.country && <span className="mr-1">{COUNTRY_FLAGS[item.country] ?? ""}</span>}
                        {subtitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-1" onClick={(event) => event.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => onOpenDetails(item)}
                        aria-label={`Moderate feedback from ${item.author}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#1670F5] transition hover:bg-[#DCE9FF]"
                      >
                        <FileEdit size={15} />
                      </button>
                      <FeedbackRowActionsMenu
                        item={item}
                        onViewDetails={onOpenDetails}
                        onModerate={onModerateRow}
                        onConvert={onConvertRow}
                        onDelete={onDeleteRow}
                      />
                    </div>
                  </div>
                  <div className="ml-7 mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <FeedbackRating rating={item.rating} />
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${statusClass(item.status)}`}>
                      {statusLabel(item.status)}
                    </span>
                    {item.service_title && (
                      <span className="rounded-md bg-[#F1F6FD] px-2 py-0.5 font-inter text-[11px] font-medium text-[#526580]">
                        {item.service_title}
                      </span>
                    )}
                    <span className="font-inter text-xs text-[#71819A]">{date.date} · {date.time}</span>
                  </div>
                  <p className="ml-7 mt-2 line-clamp-3 font-inter text-sm leading-5 text-[#10234B]">{item.message}</p>
                </article>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
