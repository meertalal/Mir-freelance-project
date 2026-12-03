import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { faqCategories } from "../data/faq-page.data";
import FaqSection from "./FaqSection";

describe("FaqSection", () => {
  it("renders all existing questions and answers with contact navigation", () => {
    const html = renderToString(
      <MemoryRouter>
        <FaqSection categories={faqCategories} />
      </MemoryRouter>,
    );
    const text = html
      .replace(/<[^>]+>/g, " ")
      .replace(/&#x27;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, "&")
      .replace(/\s+/g, " ");
    const items = faqCategories.flatMap((category) => category.items);

    expect(text).toContain("FAQS");
    expect(text).toContain("Common Questions");
    expect(text).toContain("Have any other questions?");
    expect(html).toContain('href="/contact"');
    const controlIds = Array.from(
      html.matchAll(/aria-controls="([^"]+)"/g),
      ([, id]) => id,
    );
    expect(controlIds).toHaveLength(items.length);
    expect(new Set(controlIds).size).toBe(items.length);
    expect(
      items.every(
        (item) => text.includes(item.question) && text.includes(item.answer),
      ),
    ).toBe(true);
    expect(html.match(/aria-expanded="true"/g)).toHaveLength(
      items.length > 0 ? 1 : 0,
    );
  });
});
