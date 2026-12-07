import { createPortal } from "react-dom";
import { useEffect, type FormEvent } from "react";
import { ArrowUpRight, Check, CircleX, Flag, Quote, X } from "lucide-react";
import { Link } from "react-router-dom";
import type { AdminFeedback } from "../../api/feedback";
import {
  FeedbackAvatar,
  FeedbackRating,
  FeedbackSelectField,
  feedbackFieldClass,
  feedbackLabelClass,
  feedbackPrimaryButtonClass,
  feedbackSecondaryButtonClass,
} from "./FeedbackUiPrimitives";
import { COUNTRY_FLAGS, MODERATION_REASONS, formatDate, statusClass, statusLabel } from "./feedback.utils";

type FeedbackDetailModalProps = {
  item: AdminFeedback | null;
  open: boolean;
  reason: string;
  note: string;
  workingId: number | null;
  bulkWorking: boolean;
  alreadyConvertedId: number | null;
  canConvert: boolean;
  converting: boolean;
  onClose: () => void;
  onReasonChange: (value: string) => void;
  onNoteChange: (value: string) => void;
  onModerate: (item: AdminFeedback, status: AdminFeedback["status"], reasonValue?: string) => void;
  onSaveNote: () => void;
  onConvert: () => void;
};

/** Modal moderation form opened on feedback click, matching CountryMarketModal design. */
export function FeedbackDetailModal({
  item,
  open,
  reason,
  note,
  workingId,
  bulkWorking,
  alreadyConvertedId,
  canConvert,
  converting,
  onClose,
  onReasonChange,
  onNoteChange,
  onModerate,
  onSaveNote,
  onConvert,
}: FeedbackDetailModalProps) {
  const isWorking = item ? workingId === item.id || bulkWorking : false;

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isWorking && !converting) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [converting, isWorking, onClose, open]);

  if (!open || !item) return null;

  const roleCompany = [item.role, item.company].filter(Boolean).join(" · ");
  const createdMeta = formatDate(item.created_at);
  const reviewedMeta = item.reviewed_at ? formatDate(item.reviewed_at) : null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSaveNote();
  };

  const modal = (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-[#092F58]/55 p-0 backdrop-blur-sm sm:items-center sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isWorking && !converting) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="feedback-modal-title"
        className="max-h-[94vh] w-full overflow-y-auto rounded-t-3xl border border-[#D6E4F7] bg-white shadow-2xl sm:max-w-2xl sm:rounded-3xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#E6EEF9] bg-white/95 px-5 py-4 backdrop-blur sm:px-7">
          <div>
            <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2878D8]">
              Feedback moderation
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2.5">
              <h2 id="feedback-modal-title" className="font-sora text-xl font-bold text-[#102B50]">
                {item.author}
              </h2>
              <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ring-1 ring-inset ${statusClass(item.status)}`}>
                {statusLabel(item.status)}
              </span>
            </div>
            <p className="mt-1 font-inter text-sm text-[#526580]">
              Review submission details, update moderation status, or convert into a testimonial.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isWorking || converting}
            aria-label="Close moderation form"
            className="rounded-xl p-2 text-[#71819A] transition hover:bg-[#F1F6FD] hover:text-[#092F58] disabled:opacity-50"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 px-5 py-5 sm:px-7 sm:py-6">
          <div className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-[#D6E4F7] bg-[#F7FAFF] p-4">
            <div className="flex items-start gap-3">
              <FeedbackAvatar item={item} large />
              <div className="min-w-0">
                <p className="font-sora text-sm font-bold text-[#102B50]">{item.author}</p>
                <p className="mt-0.5 font-inter text-xs text-[#526580]">
                  {item.country && <span className="mr-1">{COUNTRY_FLAGS[item.country] ?? ""}</span>}
                  {roleCompany || item.country || "Client feedback"}
                </p>
                <div className="mt-2">
                  <FeedbackRating rating={item.rating} size={15} />
                </div>
              </div>
            </div>
            <div className="text-left font-inter text-xs text-[#526580] sm:text-right">
              <p className="font-semibold text-[#102B50]">{createdMeta.date}</p>
              <p className="mt-0.5 text-[#71819A]">{createdMeta.time}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#D2E2F8] bg-white p-4">
            <p className="font-inter text-[11px] font-bold uppercase tracking-[0.1em] text-[#71819A]">
              Feedback Message
            </p>
            <p className="mt-2 font-inter text-sm leading-6 text-[#102B50]">{item.message}</p>
          </div>

          <dl className="grid gap-3 rounded-2xl border border-[#E6EEF9] bg-[#F7FAFF] p-4 text-xs sm:grid-cols-2">
            <div>
              <dt className="font-inter font-semibold text-[#71819A]">Service</dt>
              <dd className="mt-0.5 font-inter font-semibold text-[#102B50]">{item.service_title || "General"}</dd>
            </div>
            <div>
              <dt className="font-inter font-semibold text-[#71819A]">Email</dt>
              <dd className="mt-0.5 truncate font-inter font-semibold text-[#102B50]">
                {item.email ? (
                  <a href={`mailto:${item.email}`} className="text-[#2878D8] hover:underline">
                    {item.email}
                  </a>
                ) : (
                  "Not provided"
                )}
              </dd>
            </div>
            <div>
              <dt className="font-inter font-semibold text-[#71819A]">Role / Company</dt>
              <dd className="mt-0.5 font-inter font-semibold text-[#102B50]">{roleCompany || "Not provided"}</dd>
            </div>
            <div>
              <dt className="font-inter font-semibold text-[#71819A]">Source</dt>
              <dd className="mt-0.5 font-inter font-semibold capitalize text-[#102B50]">{item.source.replaceAll("_", " ")}</dd>
            </div>
            {reviewedMeta && (
              <div className="sm:col-span-2 border-t border-[#E6EEF9] pt-2.5">
                <dt className="font-inter font-semibold text-[#71819A]">Last Reviewed</dt>
                <dd className="mt-0.5 font-inter font-semibold text-[#102B50]">{reviewedMeta.date} · {reviewedMeta.time}</dd>
              </div>
            )}
          </dl>

          <div>
            <span className={feedbackLabelClass}>Moderation Decision</span>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <button
                type="button"
                disabled={isWorking || converting}
                onClick={() => onModerate(item, "approved")}
                className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-3 font-inter text-sm font-semibold transition disabled:opacity-50 ${
                  item.status === "approved"
                    ? "bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-600/20"
                    : "bg-[#102B50] text-white shadow-[0_6px_18px_rgba(9,47,88,0.18)] hover:bg-[#2878D8]"
                }`}
              >
                <Check size={16} /> Approve
              </button>
              <button
                type="button"
                disabled={isWorking || converting}
                onClick={() => onModerate(item, "rejected", reason)}
                className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border px-3 font-inter text-sm font-bold transition disabled:opacity-50 ${
                  item.status === "rejected"
                    ? "border-rose-600 bg-rose-600 text-white shadow-sm"
                    : "border-rose-200 bg-white text-rose-600 hover:bg-rose-50"
                }`}
              >
                <CircleX size={16} /> Reject
              </button>
              <button
                type="button"
                disabled={isWorking || converting}
                onClick={() => onModerate(item, "flagged", reason)}
                className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border px-3 font-inter text-sm font-bold transition disabled:opacity-50 ${
                  item.status === "flagged"
                    ? "border-orange-500 bg-orange-500 text-white shadow-sm"
                    : "border-[#D6E4F7] bg-white text-[#344968] hover:bg-[#F6FAFF]"
                }`}
              >
                <Flag size={16} /> Flag
              </button>
            </div>

            {canConvert && (
              <button
                type="button"
                disabled={converting || isWorking}
                onClick={onConvert}
                className="mt-2.5 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full border border-[#D1E2FF] bg-[#EAF2FF] px-3 font-inter text-sm font-semibold text-[#2878D8] transition hover:bg-[#DCE9FF] disabled:opacity-50"
              >
                <Quote size={15} />
                {converting ? "Converting…" : "Convert to Testimonial"}
              </button>
            )}
            {alreadyConvertedId !== null && (
              <Link
                to="/admin/testimonials"
                className="mt-2.5 inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 font-inter text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
              >
                <Quote size={15} />
                Linked Testimonial #{alreadyConvertedId} · Open Testimonials
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className={feedbackLabelClass}>
                Reason (if rejecting or flagging)
              </p>
              <FeedbackSelectField
                value={reason}
                label="Reason"
                variant="modal"
                onChange={onReasonChange}
              >
                <option value="">Select reason…</option>
                {MODERATION_REASONS.map((value) => <option key={value} value={value}>{value}</option>)}
              </FeedbackSelectField>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="feedback-note" className={feedbackLabelClass}>
                Moderation Note (Optional)
              </label>
              <textarea
                id="feedback-note"
                value={note}
                onChange={(event) => onNoteChange(event.target.value)}
                rows={3}
                placeholder="Enter your note…"
                className={`${feedbackFieldClass} resize-y`}
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-2 border-t border-[#E6EEF9] pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isWorking || converting}
              className={feedbackSecondaryButtonClass}
            >
              Close
            </button>
              <button
                type="submit"
                disabled={!note.trim() || isWorking || converting}
                className={feedbackPrimaryButtonClass}
            >
              {workingId === item.id ? "Saving…" : "Save Note"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );

  if (typeof document === "undefined") return modal;
  return createPortal(modal, document.body);
}
