import type { AdminFeedback, FeedbackStatus } from "../../api/feedback";

export const FEEDBACK_PAGE_SIZE = 5;

export const FEEDBACK_TABS: { value: FeedbackStatus; label: string }[] = [
  { value: "all", label: "All Feedback" },
  { value: "pending", label: "Pending Review" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "flagged", label: "Flagged" },
];

export const MODERATION_REASONS = [
  "Spam",
  "Inappropriate Content",
  "Fake Review",
  "Offensive Language",
  "Irrelevant Feedback",
  "Other",
] as const;

export const COUNTRY_FLAGS: Record<string, string> = {
  Canada: "🇨🇦",
  Germany: "🇩🇪",
  Spain: "🇪🇸",
  "United Kingdom": "🇬🇧",
  "United States": "🇺🇸",
};

export type DateRange = "30" | "90" | "all";

/** Return up to two uppercase initials for an author fallback avatar. */
export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase();
}

/** Format an ISO timestamp into short date and time strings for display. */
export function formatDate(value: string): { date: string; time: string } {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return { date: value, time: "" };
  return {
    date: date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    time: date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
  };
}

/** Map internal feedback status values to human-readable labels. */
export function statusLabel(status: AdminFeedback["status"]): string {
  if (status === "new") return "Pending";
  return status.charAt(0).toUpperCase() + status.slice(1);
}

/** Return badge utility classes for a feedback status pill. */
export function statusClass(status: AdminFeedback["status"]): string {
  switch (status) {
    case "approved":
      return "bg-emerald-50 text-emerald-700 ring-emerald-600/15";
    case "rejected":
      return "bg-rose-50 text-rose-700 ring-rose-600/15";
    case "flagged":
      return "bg-orange-50 text-orange-700 ring-orange-600/15";
    case "reviewed":
      return "bg-blue-50 text-blue-700 ring-blue-600/15";
    default:
      return "bg-amber-50 text-amber-700 ring-amber-600/15";
  }
}

/** Extract a linked testimonial ID recorded in moderation notes, if present. */
export function convertedTestimonialId(item: Pick<AdminFeedback, "notes">): number | null {
  const match = item.notes.match(/(?:^|\n)Converted to testimonial #(\d+)(?:\n|$)/);
  return match ? Number(match[1]) : null;
}

/** Extract a leading moderation reason and the remaining note body. */
export function splitReasonFromNotes(notes: string): { reason: string; body: string } {
  const match = notes.match(/^Reason:\s*([^\r\n]+)(?:\r?\n){0,2}([\s\S]*)$/);
  if (!match) return { reason: "", body: notes };
  return {
    reason: match[1].trim(),
    body: match[2].trimStart(),
  };
}
