import { afterEach, describe, expect, it, vi } from "vitest";
import {
  deleteFeedback,
  exportFeedbackCsv,
  listFeedback,
  updateFeedbackStatus,
} from "./feedback";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("admin feedback API client", () => {
  it("builds filtered query parameters for listFeedback", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({
        data: [],
        meta: { total: 0, page: 2, per_page: 5, average_rating: 0, status_counts: {} },
      }), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    await listFeedback("tok", {
      status: "pending",
      search: "  great  ",
      rating: 5,
      page: 2,
      per_page: 5,
      from: "2026-11-01",
    });

    const requestedUrl = String(fetchMock.mock.calls[0][0]);
    expect(requestedUrl).toContain("limit=5");
    expect(requestedUrl).toContain("page=2");
    expect(requestedUrl).toContain("status=new");
    expect(requestedUrl).toContain("search=great");
    expect(requestedUrl).toContain("rating=5");
    expect(requestedUrl).toContain("from=2026-11-01");
  });

  it("sends PATCH payload for updateFeedbackStatus and DELETE for deleteFeedback", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ data: { id: 9, status: "flagged" } }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ message: "Feedback deleted." }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    await updateFeedbackStatus("tok", 9, "flagged", 1, "Check account", "Spam");
    expect(fetchMock.mock.calls[0][1]?.method).toBe("PATCH");
    expect(JSON.parse(String(fetchMock.mock.calls[0][1]?.body))).toEqual({
      status: "flagged",
      reviewed_by: 1,
      notes: "Check account",
      reason: "Spam",
    });

    await deleteFeedback("tok", 9);
    expect(fetchMock.mock.calls[1][0]).toContain("/api/admin/feedback/9");
    expect(fetchMock.mock.calls[1][1]?.method).toBe("DELETE");
  });

  it("paginates and neutralizes spreadsheet formulas in exportFeedbackCsv", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({
        data: [
          {
            id: 1,
            author: "=cmd|' /C calc'!A0",
            role: "",
            company: "",
            message: 'Line with "quotes"',
            avatar: "",
            email: "a@example.com",
            rating: 5,
            service_id: null,
            service_title: "Web App",
            source: "services",
            status: "approved",
            notes: "",
            created_at: "2026-11-29T10:00:00Z",
            country: "Canada",
          },
        ],
        meta: { total: 2, page: 1, per_page: 1, average_rating: 5, status_counts: { approved: 2 } },
      }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({
        data: [
          {
            id: 2,
            author: "Sara Khan",
            role: "",
            company: "",
            message: "+SUM(1,2)",
            avatar: "",
            email: "sara@example.com",
            rating: 4,
            service_id: null,
            service_title: "AI Automation",
            source: "services",
            status: "flagged",
            notes: "",
            created_at: "2026-11-28T10:00:00Z",
          },
        ],
        meta: { total: 2, page: 2, per_page: 1, average_rating: 4.5, status_counts: { approved: 1, flagged: 1 } },
      }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const csv = await exportFeedbackCsv("tok", { status: "all" });

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(csv).toContain('"\'=cmd|\' /C calc\'!A0"');
    expect(csv).toContain('"Line with ""quotes"""');
    expect(csv).toContain('"\'+SUM(1,2)"');
  });
});
