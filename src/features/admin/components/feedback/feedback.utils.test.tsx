import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import type { AdminFeedback } from "../../api/feedback";
import { FeedbackDetailModal } from "./FeedbackDetailModal";
import { FeedbackFiltersBar } from "./FeedbackFiltersBar";
import { FeedbackStatsRow } from "./FeedbackStatsRow";
import {
  convertedTestimonialId,
  initials,
  splitReasonFromNotes,
  statusLabel,
} from "./feedback.utils";

const sampleFeedback: AdminFeedback = {
  id: 42,
  author: "Ayesha Malik",
  role: "Founder",
  company: "Northstar Labs",
  message: "Delivered ahead of schedule with clean documentation.",
  avatar: "",
  email: "ayesha@northstar.test",
  rating: 5,
  service_id: 3,
  service_title: "Full-Stack Web App",
  source: "services",
  status: "approved",
  reviewed_by: 1,
  reviewed_at: "2026-11-29T14:20:00Z",
  notes: "Reason: Spam\n\nVerified client project",
  created_at: "2026-11-28T09:15:00Z",
};

describe("feedback utilities", () => {
  it("computes initials, labels, linked testimonial IDs, and note reason splitting", () => {
    expect(initials("Ayesha Malik Khan")).toBe("AM");
    expect(statusLabel("new")).toBe("Pending");
    expect(statusLabel("flagged")).toBe("Flagged");
    expect(convertedTestimonialId({ notes: "Good\n\nConverted to testimonial #19" })).toBe(19);
    expect(convertedTestimonialId({ notes: "No link" })).toBeNull();
    expect(splitReasonFromNotes("Reason: Fake Review\n\nFollow up later")).toEqual({
      reason: "Fake Review",
      body: "Follow up later",
    });
  });

  it("renders Flagged tab, conversion card, and modal moderation form with real metadata", () => {
    const html = renderToString(
      <MemoryRouter>
        <FeedbackStatsRow
          totalCount={12}
          averageRating={4.8}
          approvedCount={7}
          selected={sampleFeedback}
          alreadyConvertedId={null}
          canConvert={true}
          converting={false}
          onConvert={vi.fn()}
        />
        <FeedbackFiltersBar
          activeTab="all"
          statusFilter="all"
          statusCounts={{ new: 2, approved: 7, rejected: 1, flagged: 2 }}
          totalCount={12}
          search=""
          ratingFilter="0"
          onSelectTab={vi.fn()}
          onSelectStatus={vi.fn()}
          onSearchChange={vi.fn()}
          onRatingChange={vi.fn()}
        />
        <FeedbackDetailModal
          item={sampleFeedback}
          open={true}
          reason=""
          note="Verified client project"
          workingId={null}
          bulkWorking={false}
          alreadyConvertedId={null}
          canConvert={true}
          converting={false}
          onClose={vi.fn()}
          onReasonChange={vi.fn()}
          onNoteChange={vi.fn()}
          onModerate={vi.fn()}
          onSaveNote={vi.fn()}
          onConvert={vi.fn()}
        />
      </MemoryRouter>,
    );

    const plainText = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    expect(plainText).toContain("Flagged 2");
    expect(plainText).toContain("Convert to Testimonial");
    expect(plainText).toContain("Feedback moderation");
    expect(plainText).toContain("ayesha@northstar.test");
    expect(plainText).toContain("Founder · Northstar Labs");
    expect(plainText).toContain("Full-Stack Web App");
    expect(plainText).not.toContain("Not recorded");
  });
});
