import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import FaqHero from "./FaqHero";

describe("FaqHero", () => {
  it("renders FAQ content, supplied illustration, and contact links", () => {
    const html = renderToString(
      <MemoryRouter>
        <FaqHero />
      </MemoryRouter>,
    );
    const text = html
      .replace(/<[^>]+>/g, " ")
      .replace(/&#x27;/g, "'")
      .replace(/\s+/g, " ");

    expect(text).toContain("Home");
    expect(text).toContain("FAQ");
    expect(text).toContain("FREQUENTLY ASKED QUESTIONS");
    expect(text).toContain("Have Questions?");
    expect(text).toContain("We're Here to Help");
    expect(text).toContain("Contact Us");
    expect(text).toContain("Ask a Question");
    expect(text).toContain("Quick Answers");
    expect(text).toContain("Transparent Process");
    expect(text).toContain("Friendly Support");
    expect(html).toContain(
      'src="/image/faqs-page/3d-laptop-faq-illustration.webp"',
    );
    expect(html).toContain('href="/contact"');
    expect(html).toContain('href="/contact#book-a-call"');
    expect(html).toContain("object-contain");
  });
});
