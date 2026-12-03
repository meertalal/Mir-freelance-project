import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import PricingHero from "./PricingHero";

describe("PricingHero", () => {
  it("renders the pricing hero content, supplied illustration, and working links", () => {
    const html = renderToString(
      <MemoryRouter>
        <PricingHero />
      </MemoryRouter>,
    );
    const text = html
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ");

    expect(text).toContain("Home");
    expect(text).toContain("Pricing");
    expect(text).toContain("PRICING &amp; PACKAGES");
    expect(text).toContain("Flexible Pricing for Your Next Project");
    expect(text).toContain("Get a Free Quote");
    expect(text).toContain("View Packages");
    expect(text).toContain("Clear &amp; Transparent");
    expect(text).toContain("Fast Delivery");
    expect(text).toContain("Quality Guaranteed");
    expect(html).toContain(
      'src="/image/pricing-page/Floating%20laptop-dashboard-with-orbit-icons.webp"',
    );
    expect(html).toContain('href="/contact"');
    expect(html).toContain('href="#pricing"');
    expect(html).toContain('object-contain');
  });
});
