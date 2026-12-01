import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  RefreshCw,
  X,
} from "lucide-react";
import { ApiError } from "../api/client";
import {
  deleteFeedback,
  exportFeedbackCsv,
  listFeedback,
  updateFeedbackStatus,
  type AdminFeedback,
  type FeedbackStatus,
} from "../api/feedback";
import { createTestimonial, deleteTestimonial, listTestimonials } from "../api/content";
import { useAdminAuth } from "../context/adminAuth";
import { FeedbackDetailModal } from "../components/feedback/FeedbackDetailModal";
import { FeedbackFiltersBar } from "../components/feedback/FeedbackFiltersBar";
import { FeedbackStatsRow } from "../components/feedback/FeedbackStatsRow";
import { FeedbackTable } from "../components/feedback/FeedbackTable";
import {
  FeedbackSelectField,
  feedbackCardClass,
  feedbackPrimaryButtonClass,
} from "../components/feedback/FeedbackUiPrimitives";
import {
  FEEDBACK_PAGE_SIZE,
  convertedTestimonialId,
  splitReasonFromNotes,
  statusLabel,
  type DateRange,
} from "../components/feedback/feedback.utils";

export default function AdminFeedbackPage() {
  const { token, admin } = useAdminAuth();
  const [items, setItems] = useState<AdminFeedback[]>([]);
  const [statusCounts, setStatusCounts] = useState<Record<string, number>>({});
  const [total, setTotal] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const [activeTab, setActiveTab] = useState<FeedbackStatus>("all");
  const [statusFilter, setStatusFilter] = useState<FeedbackStatus>("all");
  const [ratingFilter, setRatingFilter] = useState("0");
  const [dateRange, setDateRange] = useState<DateRange>("30");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const selectedIdRef = useRef<number | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(() => new Set());
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");
  const [loadedKey, setLoadedKey] = useState("");
  const [exporting, setExporting] = useState(false);
  const [workingId, setWorkingId] = useState<number | null>(null);
  const [bulkWorking, setBulkWorking] = useState(false);
  const [converting, setConverting] = useState(false);
  const [reloadVersion, setReloadVersion] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const selected = items.find((item) => item.id === selectedId) ?? null;
  const dateFrom = useMemo(() => {
    if (dateRange === "all") return undefined;
    const date = new Date();
    date.setDate(date.getDate() - Number(dateRange));
    return date.toISOString().slice(0, 10);
  }, [dateRange]);
  const effectiveStatus = statusFilter !== "all" ? statusFilter : activeTab;
  const requestKey = `${token ?? ""}|${effectiveStatus}|${query}|${ratingFilter}|${page}|${dateFrom ?? ""}|${reloadVersion}`;
  const loading = Boolean(token) && loadedKey !== requestKey;
  const totalCount = Object.values(statusCounts).reduce((sum, count) => sum + count, 0);
  const pageCount = Math.ceil(total / FEEDBACK_PAGE_SIZE);
  const firstItem = total === 0 ? 0 : (page - 1) * FEEDBACK_PAGE_SIZE + 1;
  const lastItem = Math.min(page * FEEDBACK_PAGE_SIZE, total);
  const pageNumbers = useMemo(() => {
    const start = Math.max(1, Math.min(page - 2, pageCount - 4));
    return Array.from({ length: Math.min(5, pageCount) }, (_, index) => start + index);
  }, [page, pageCount]);
  const allCurrentPageSelected = items.length > 0 && items.every((item) => selectedIds.has(item.id));
  const alreadyConvertedId = selected ? convertedTestimonialId(selected) : null;
  const canConvert = selected?.status === "approved" && alreadyConvertedId === null;
  const hasActiveFilters = Boolean(query) || ratingFilter !== "0" || effectiveStatus !== "all";

  const syncSelectionDraft = (item: AdminFeedback | null) => {
    selectedIdRef.current = item?.id ?? null;
    setSelectedId(item?.id ?? null);
    if (!item) {
      setReason("");
      setNote("");
      return;
    }
    const parsed = splitReasonFromNotes(item.notes ?? "");
    setReason(parsed.reason);
    setNote(parsed.body);
  };

  useEffect(() => {
    const timer = window.setTimeout(() => setQuery(search.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    if (!token) return;
    let active = true;

    void listFeedback(token, {
      status: effectiveStatus,
      search: query,
      rating: Number(ratingFilter),
      page,
      per_page: FEEDBACK_PAGE_SIZE,
      from: dateFrom,
    })
      .then((result) => {
        if (!active) return;
        setItems(result.data);
        setTotal(result.meta.total);
        setStatusCounts(result.meta.status_counts);
        setAverageRating(result.meta.average_rating);
        setError("");

        const currentMatch = result.data.find((item) => item.id === selectedIdRef.current) ?? null;
        if (currentMatch) {
          syncSelectionDraft(currentMatch);
        } else if (selectedIdRef.current !== null) {
          setModalOpen(false);
          syncSelectionDraft(result.data[0] ?? null);
        } else if (result.data[0]) {
          syncSelectionDraft(result.data[0]);
        }
      })
      .catch((cause) => {
        if (active) setError(cause instanceof ApiError ? cause.message : "Could not load feedback.");
      })
      .finally(() => {
        if (active) setLoadedKey(requestKey);
      });

    return () => {
      active = false;
    };
  }, [token, effectiveStatus, query, ratingFilter, page, dateFrom, reloadVersion, requestKey]);

  const resetPage = () => {
    setPage(1);
    setSelectedIds(new Set());
  };

  const resetAllFilters = () => {
    setActiveTab("all");
    setStatusFilter("all");
    setRatingFilter("0");
    setSearch("");
    setQuery("");
    resetPage();
  };

  const selectTab = (tab: FeedbackStatus) => {
    setActiveTab(tab);
    setStatusFilter("all");
    resetPage();
  };

  const selectStatus = (status: FeedbackStatus) => {
    setStatusFilter(status);
    setActiveTab("all");
    resetPage();
  };

  const openModerationModal = (item: AdminFeedback) => {
    syncSelectionDraft(item);
    setModalOpen(true);
    setNotice("");
  };

  const closeModerationModal = () => {
    setModalOpen(false);
  };

  const moderate = async (
    item: AdminFeedback,
    nextStatus: AdminFeedback["status"],
    reasonValue = "",
    noteValue?: string,
  ) => {
    if (!token || !admin) return;
    setWorkingId(item.id);
    setError("");
    setNotice("");
    const effectiveNotes = noteValue ?? (item.id === selectedId ? note : item.notes);
    try {
      const result = await updateFeedbackStatus(
        token,
        item.id,
        nextStatus,
        admin.id,
        effectiveNotes,
        reasonValue || undefined,
      );
      setItems((current) => current.map((entry) => entry.id === item.id ? result.data : entry));
      if (item.id === selectedIdRef.current) {
        const parsed = splitReasonFromNotes(result.data.notes ?? "");
        setReason(parsed.reason);
        setNote(parsed.body);
      }
      setNotice(`Feedback ${statusLabel(nextStatus).toLowerCase()}.`);
      setReloadVersion((version) => version + 1);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not update feedback.");
    } finally {
      setWorkingId(null);
    }
  };

  const bulkModerate = async (nextStatus: AdminFeedback["status"]) => {
    if (!token || !admin) return;
    const selectedItems = items.filter((item) => selectedIds.has(item.id));
    if (selectedItems.length === 0) return;
    setBulkWorking(true);
    setError("");
    setNotice("");
    const reasonValue = nextStatus === "rejected" || nextStatus === "flagged" ? reason || undefined : undefined;
    const results = await Promise.allSettled(selectedItems.map((item) =>
      updateFeedbackStatus(token, item.id, nextStatus, admin.id, item.notes, reasonValue),
    ));
    const updated = results.flatMap((result) => result.status === "fulfilled" ? [result.value.data] : []);
    setItems((current) => current.map((item) => updated.find((entry) => entry.id === item.id) ?? item));
    const failures = results.filter((result) => result.status === "rejected").length;
    if (failures > 0) {
      setError(`${failures} selected feedback item${failures === 1 ? "" : "s"} could not be updated.`);
    }
    if (updated.length > 0) setNotice(`${updated.length} feedback item${updated.length === 1 ? "" : "s"} updated.`);
    setSelectedIds(new Set());
    setReloadVersion((version) => version + 1);
    setBulkWorking(false);
  };

  const saveNote = async () => {
    if (!token || !admin || !selected || !note.trim()) return;
    setWorkingId(selected.id);
    setError("");
    setNotice("");
    const preserveReason = selected.status === "rejected" || selected.status === "flagged" ? reason || undefined : undefined;
    try {
      const result = await updateFeedbackStatus(
        token,
        selected.id,
        selected.status,
        admin.id,
        note.trim(),
        preserveReason,
      );
      setItems((current) => current.map((item) => item.id === selected.id ? result.data : item));
      const parsed = splitReasonFromNotes(result.data.notes ?? "");
      setReason(parsed.reason);
      setNote(parsed.body);
      setNotice("Moderation note saved.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save the note.");
    } finally {
      setWorkingId(null);
    }
  };

  const convertItemToTestimonial = async (item: AdminFeedback) => {
    if (!token || !admin || item.status !== "approved" || convertedTestimonialId(item) !== null) return;
    if (!window.confirm(`Create a hidden testimonial from ${item.author}'s approved feedback?`)) return;
    if (item.message.trim().length > 1000 && !window.confirm("Testimonial quotes are limited to 1,000 characters. Continue with the feedback shortened to fit?")) return;
    setConverting(true);
    setError("");
    setNotice("");

    let createdId: number | null = null;
    try {
      const testimonials = await listTestimonials(token);
      const sortOrder = testimonials.data.reduce((max, testimonial) => Math.max(max, testimonial.sort_order), 0) + 10;
      const created = await createTestimonial(token, {
        author: item.author,
        role: item.role,
        company: item.company,
        quote: item.message.trim().slice(0, 1000),
        avatar: item.avatar,
        rating: item.rating,
        sort_order: sortOrder,
        is_published: false,
      });
      createdId = created.data.id;

      const marker = `Converted to testimonial #${createdId}`;
      const updated = await updateFeedbackStatus(
        token,
        item.id,
        item.status,
        admin.id,
        [item.notes, marker].filter(Boolean).join("\n\n"),
      );
      setItems((current) => current.map((entry) => entry.id === item.id ? updated.data : entry));
      if (item.id === selectedIdRef.current) {
        const parsed = splitReasonFromNotes(updated.data.notes ?? "");
        setReason(parsed.reason);
        setNote(parsed.body);
      }
      setNotice("Hidden testimonial created. Publish it from the Testimonials module when ready.");
      setReloadVersion((version) => version + 1);
    } catch (cause) {
      if (createdId !== null) {
        try {
          await deleteTestimonial(token, createdId);
        } catch {
          setError(`Testimonial #${createdId} was created but could not be linked to this feedback. It remains hidden; check the Testimonials module before retrying.`);
          setConverting(false);
          return;
        }
      }
      setError(cause instanceof Error ? cause.message : "Could not convert feedback to a testimonial.");
    } finally {
      setConverting(false);
    }
  };

  const removeFeedback = async (item: AdminFeedback) => {
    if (!token || !window.confirm(`Delete feedback from ${item.author}?`)) return;
    setError("");
    try {
      await deleteFeedback(token, item.id);
      setItems((current) => current.filter((entry) => entry.id !== item.id));
      setSelectedIds((current) => {
        const next = new Set(current);
        next.delete(item.id);
        return next;
      });
      setTotal((current) => Math.max(0, current - 1));
      if (selectedId === item.id) {
        setModalOpen(false);
        syncSelectionDraft(null);
      }
      if (items.length === 1 && page > 1) setPage(page - 1);
      setNotice("Feedback deleted.");
      setReloadVersion((version) => version + 1);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not delete feedback.");
    }
  };

  const exportCsv = async () => {
    if (!token) return;
    setExporting(true);
    setError("");
    try {
      const csv = await exportFeedbackCsv(token, {
        status: effectiveStatus,
        search: query,
        rating: Number(ratingFilter),
        from: dateFrom,
      });
      const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "feedback.csv";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      setNotice("Feedback CSV exported.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not export feedback.");
    } finally {
      setExporting(false);
    }
  };

  const setPageNumber = (nextPage: number) => {
    setPage(nextPage);
    setSelectedIds(new Set());
  };

  return (
    <div className="space-y-6 font-inter text-[#526580]">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex items-center gap-2 font-playfair text-[11px] font-bold uppercase tracking-[.16em] text-[#092F58]">
            <span className="h-px w-8 bg-[#092F58]" />
            <span>Feedback</span>
            <span className="text-[#91A0B5]">/</span>
            <span className="text-[#1670F5]">Moderation</span>
          </div>
          <h1 className="font-montserrat text-[27px] font-bold tracking-tight text-[#10234B] sm:text-[32px]">
            Feedback Moderation
          </h1>
          <p className="mt-1.5 max-w-xl font-inter text-sm leading-6 text-[#526580]">
            Review, moderate, and promote verified client feedback into published testimonials.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-nowrap">
          <FeedbackSelectField
            value={dateRange}
            label="Date range"
            onChange={(value) => {
              setDateRange(value as DateRange);
              resetPage();
            }}
            className="w-[155px]"
          >
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
            <option value="all">All Time</option>
          </FeedbackSelectField>
          <button
            type="button"
            onClick={() => setReloadVersion((version) => version + 1)}
            disabled={loading}
            aria-label="Refresh feedback"
            title="Refresh feedback"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D6E4F7] bg-white text-[#526580] transition hover:bg-[#F6FAFF] disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          </button>
          <button
            type="button"
            onClick={() => void exportCsv()}
            disabled={exporting}
            className={`${feedbackPrimaryButtonClass} shrink-0 whitespace-nowrap`}
          >
            <Download size={16} aria-hidden="true" />
            {exporting ? "Exporting…" : "Export Feedback"}
          </button>
        </div>
      </div>

      {(error || notice) && (
        <div
          role={error ? "alert" : "status"}
          className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${
            error ? "border-rose-200 bg-rose-50 text-rose-700" : "border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          {error ? <AlertCircle size={17} className="mt-0.5 shrink-0" /> : <CheckCircle2 size={17} className="mt-0.5 shrink-0" />}
          <span className="flex-1">{error || notice}</span>
          <button
            type="button"
            onClick={() => {
              setError("");
              setNotice("");
            }}
            aria-label="Dismiss message"
            className="rounded p-0.5 opacity-70 hover:opacity-100"
          >
            <X size={15} />
          </button>
        </div>
      )}

      <FeedbackStatsRow
        totalCount={totalCount}
        averageRating={averageRating}
        approvedCount={statusCounts.approved ?? 0}
        selected={selected}
        alreadyConvertedId={alreadyConvertedId}
        canConvert={canConvert}
        converting={converting}
        onConvert={() => { if (selected) void convertItemToTestimonial(selected); }}
      />

      <FeedbackFiltersBar
        activeTab={activeTab}
        statusFilter={statusFilter}
        statusCounts={statusCounts}
        totalCount={totalCount}
        search={search}
        ratingFilter={ratingFilter}
        onSelectTab={selectTab}
        onSelectStatus={selectStatus}
        onSearchChange={(value) => {
          setSearch(value);
          resetPage();
        }}
        onRatingChange={(value) => {
          setRatingFilter(value);
          resetPage();
        }}
      />

      {selectedIds.size > 0 && (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#D1E2FF] bg-[#EAF2FF]/80 px-4 py-3 shadow-sm">
          <span className="mr-1 font-inter text-sm font-bold text-[#10234B]">{selectedIds.size} selected</span>
          <button type="button" onClick={() => void bulkModerate("approved")} disabled={bulkWorking} className="rounded-lg bg-[#092F58] px-3 py-1.5 font-inter text-xs font-bold text-white transition hover:bg-[#12427A] disabled:opacity-50">Approve</button>
          <button type="button" onClick={() => void bulkModerate("rejected")} disabled={bulkWorking} className="rounded-lg bg-rose-600 px-3 py-1.5 font-inter text-xs font-bold text-white transition hover:bg-rose-700 disabled:opacity-50">Reject</button>
          <button type="button" onClick={() => void bulkModerate("flagged")} disabled={bulkWorking} className="rounded-lg border border-[#D6E4F7] bg-white px-3 py-1.5 font-inter text-xs font-semibold text-[#344968] transition hover:bg-[#F6FAFF] disabled:opacity-50">Flag</button>
          <button type="button" onClick={() => setSelectedIds(new Set())} className="ml-auto rounded-lg px-2.5 py-1.5 font-inter text-xs font-semibold text-[#526580] transition hover:bg-white hover:text-[#10234B]">Clear selection</button>
        </div>
      )}

      <FeedbackTable
        items={items}
        total={total}
        loading={loading}
        hasActiveFilters={hasActiveFilters}
        selectedId={selectedId}
        selectedIds={selectedIds}
        allCurrentPageSelected={allCurrentPageSelected}
        onSelectAllPage={(checked) => {
          const next = new Set(selectedIds);
          if (checked) items.forEach((item) => next.add(item.id));
          else items.forEach((item) => next.delete(item.id));
          setSelectedIds(next);
        }}
        onToggleSelect={(id, checked) => {
          const next = new Set(selectedIds);
          if (checked) next.add(id);
          else next.delete(id);
          setSelectedIds(next);
        }}
        onOpenDetails={openModerationModal}
        onModerateRow={(item, nextStatus) => void moderate(item, nextStatus, "", item.notes)}
        onConvertRow={(item) => void convertItemToTestimonial(item)}
        onDeleteRow={(item) => void removeFeedback(item)}
        onResetFilters={resetAllFilters}
      />

      <div className={`${feedbackCardClass} flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-6`}>
        <p className="font-inter text-sm text-[#526580]">
          Showing <span className="font-bold text-[#10234B]">{firstItem}–{lastItem}</span> of{" "}
          <span className="font-bold text-[#10234B]">{total.toLocaleString()}</span> feedback
        </p>
        <nav aria-label="Feedback pages" className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous page"
            disabled={page <= 1 || loading}
            onClick={() => setPageNumber(page - 1)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-transparent text-[#344968] transition hover:border-[#D6E4F7] hover:bg-[#F6FAFF] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={17} />
          </button>
          {pageNumbers.map((pageNumber) => (
            <button
              key={pageNumber}
              type="button"
              aria-current={pageNumber === page ? "page" : undefined}
              onClick={() => setPageNumber(pageNumber)}
              className={`h-9 min-w-9 rounded-xl px-2 font-inter text-sm font-bold transition ${
                pageNumber === page
                  ? "bg-[#092F58] text-white shadow-sm"
                  : "text-[#344968] hover:bg-[#F6FAFF]"
              }`}
            >
              {pageNumber}
            </button>
          ))}
          <button
            type="button"
            aria-label="Next page"
            disabled={page >= pageCount || loading}
            onClick={() => setPageNumber(page + 1)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-transparent text-[#344968] transition hover:border-[#D6E4F7] hover:bg-[#F6FAFF] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={17} />
          </button>
        </nav>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-1 font-inter text-[11px] text-[#71819A]">
        <span>Approved feedback can be converted into hidden testimonials and published from the Testimonials module.</span>
        <span className="inline-flex items-center gap-1.5">
          <span className={`h-1.5 w-1.5 rounded-full ${loading ? "bg-amber-400" : error ? "bg-rose-400" : "bg-emerald-500"}`} />
          {loading ? "Updating" : error ? "Needs attention" : "Feedback queue connected"}
        </span>
      </div>

      <FeedbackDetailModal
        item={selected}
        open={modalOpen}
        reason={reason}
        note={note}
        workingId={workingId}
        bulkWorking={bulkWorking}
        alreadyConvertedId={alreadyConvertedId}
        canConvert={canConvert}
        converting={converting}
        onClose={closeModerationModal}
        onReasonChange={setReason}
        onNoteChange={setNote}
        onModerate={(item, nextStatus, reasonValue) => void moderate(item, nextStatus, reasonValue)}
        onSaveNote={() => void saveNote()}
        onConvert={() => { if (selected) void convertItemToTestimonial(selected); }}
      />
    </div>
  );
}
