import { apiRequest } from "./client";

export type AdminFeedback = {
  id: number; author: string; role: string; company: string; message: string; avatar: string;
  email: string; rating: number; service_id: number | null; service_title: string; source: string;
  status: "new" | "reviewed" | "approved" | "rejected" | "flagged";
  reviewed_by?: number | null; reviewed_at?: string | null;
  notes: string; created_at: string; updated_at?: string; country?: string;
};

export type FeedbackStatus = "all" | "pending" | "reviewed" | "approved" | "rejected" | "flagged";

export type PaginatedFeedback = {
  data: AdminFeedback[];
  meta: {
    total: number;
    page: number;
    per_page: number;
    average_rating: number;
    status_counts: Record<string, number>;
  };
};

const statuses: Record<FeedbackStatus, string | undefined> = {
  all: undefined,
  pending: "new",
  reviewed: "reviewed",
  approved: "approved",
  rejected: "rejected",
  flagged: "flagged",
};

export { apiRequest };

export function listFeedback(
  token: string,
  {
    status = "all",
    search = "",
    rating = 0,
    page = 1,
    per_page = 20,
    from,
  }: {
    status?: FeedbackStatus;
    search?: string;
    rating?: number;
    page?: number;
    per_page?: number;
    from?: string;
  } = {},
) {
  const query = new URLSearchParams({ limit: String(per_page), page: String(page) });
  const apiStatus = statuses[status];
  if (apiStatus) query.set("status", apiStatus);
  if (search.trim()) query.set("search", search.trim());
  if (rating > 0) query.set("rating", String(rating));
  if (from) query.set("from", from);
  return apiRequest<PaginatedFeedback>(`/api/admin/feedback?${query}`, { token });
}

export function updateFeedbackStatus(
  token: string,
  id: number,
  status: AdminFeedback["status"],
  reviewerId: number,
  notes = "",
  reason?: string,
) {
  return apiRequest<{ data: AdminFeedback }>(`/api/admin/feedback/${id}/status`, {
    method: "PATCH", token, body: { status, reviewed_by: reviewerId, notes, reason },
  });
}

export function deleteFeedback(token: string, id: number) {
  return apiRequest<{ message: string }>(`/api/admin/feedback/${id}`, { method: "DELETE", token });
}

export async function exportFeedbackCsv(
  token: string,
  filters: { status?: FeedbackStatus; search?: string; rating?: number; from?: string },
) {
  const firstPage = await listFeedback(token, { ...filters, page: 1, per_page: 100 });
  const rows = [...firstPage.data];
  const pageCount = Math.ceil(firstPage.meta.total / firstPage.meta.per_page);

  for (let page = 2; page <= pageCount; page += 1) {
    const result = await listFeedback(token, { ...filters, page, per_page: firstPage.meta.per_page });
    rows.push(...result.data);
  }

  const escapeCell = (value: string | number) => {
    const raw = String(value);
    // Neutralize spreadsheet formula triggers before CSV quoting.
    const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
    return `"${safe.replaceAll('"', '""')}"`;
  };
  return [
    ["User", "Email", "Country", "Service", "Rating", "Feedback", "Status", "Date"].map(escapeCell).join(","),
    ...rows.map((row) => [
      row.author,
      row.email ?? "",
      row.country ?? "",
      row.service_title ?? "",
      row.rating,
      row.message,
      row.status,
      row.created_at,
    ].map(escapeCell).join(",")),
  ].join("\r\n");
}
