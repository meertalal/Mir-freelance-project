import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { pricingPlans } from "../data/pricing.data";
import PricingCard from "./PricingCard";
import PricingSection from "./PricingSection";

describe("PricingSection", () => {
  it("renders the selected website option and contact link by default", () => {
    const html = renderToString(
      <MemoryRouter>
        <PricingSection />
      </MemoryRouter>,
    );
    const text = html
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/&#x27;/g, "'")
      .replace(/&amp;/g, "&")
      .replace(/\s+/g, " ");

    expect(text).toContain("WEBSITE SERVICES | PRICING");
    expect(text).toContain("Plans for Every Stage of Your Business");
    expect(text).toContain(
      "Choose the business management plan that fits your operation, or switch to hourly development services.",
    );
    expect(text).toContain("Website");
    expect(text).toContain("Hourly");
    expect(text).toContain("Starter Plan");
    expect(text).toContain("$199 / month");
    expect(text).toContain("Get Started");
    expect(text).toContain("Professional Plan");
    expect(text).toContain("$499 / month");
    expect(text).toContain("Most Popular");
    expect(text).toContain("Enterprise Plan");
    expect(text).toContain("$999+ / month");
    expect(text).toContain("Contact Sales");
    expect(text).toContain("Have a website project in mind?");
    expect(text).toContain("Share your requirements and get a clear estimate.");
    expect(text).toContain("Contact About Your Project");
    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain('href="/contact?plan=starter-plan"');
    expect(html).toContain('href="/contact"');
    expect(pricingPlans).toHaveLength(6);
  });

  it("renders all three hourly plans with their requested rates and CTAs", () => {
    const html = renderToString(
      <MemoryRouter>
        {pricingPlans.filter((plan) => plan.id.endsWith("-hourly")).map((plan) => (
          <PricingCard key={plan.id} plan={plan} />
        ))}
      </MemoryRouter>,
    );
    const text = html
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ");

    expect(text).toContain("Basic Hourly Plan");
    expect(text).toContain("$15 / hour");
    expect(text).toContain("Perfect for small tasks and basic technical assistance.");
    expect(text).toContain("Basic website updates");
    expect(text).toContain("Email assistance");
    expect(text).toContain("Book Now");
    expect(html).toContain('href="/contact?plan=basic-hourly"');

    expect(text).toContain("Professional Hourly Plan");
    expect(text).toContain("$30 / hour");
    expect(text).toContain("Ideal for growing businesses requiring professional development.");
    expect(text).toContain("Popular");
    expect(text).toContain("API integrations");
    expect(text).toContain("Priority support");
    expect(text).toContain("Book Professional");
    expect(html).toContain('href="/contact?plan=professional-hourly"');

    expect(text).toContain("Expert Hourly Plan");
    expect(text).toContain("$50 / hour");
    expect(text).toContain("Advanced technical solutions for complex business requirements.");
    expect(text).toContain("Custom software development");
    expect(text).toContain("Hire an Expert");
    expect(html).toContain('href="/contact?plan=expert-hourly"');
  });

  it("renders all requested business plan features and contact links", () => {
    const businessPlans = pricingPlans.filter((plan) =>
      plan.id.endsWith("-plan"),
    );
    const html = renderToString(
      <MemoryRouter>
        {businessPlans.map((plan) => (
          <PricingCard key={plan.id} plan={plan} />
        ))}
      </MemoryRouter>,
    );
    const text = html
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ");

    for (const feature of [
      "Complete POS system",
      "Inventory management",
      "Order management",
      "Sales analytics",
      "Employee management",
      "Customer management",
      "Standard support",
      "Everything in Starter",
      "Advanced POS system",
      "Online ordering platform",
      "Warehouse management",
      "Kitchen display system",
      "Rider management",
      "Advanced analytics and reports",
      "HR and accounts management",
      "Multi-user access",
      "Priority support",
      "Everything in Professional",
      "Unlimited branch management",
      "Custom software integrations",
      "Advanced business intelligence",
      "Dedicated account manager",
      "Custom automation workflows",
      "Enterprise security",
      "24/7 premium support",
      "Custom onboarding and training",
    ]) {
      expect(text).toContain(feature);
    }

    expect(html).toContain('href="/contact?plan=starter-plan"');
    expect(html).toContain('href="/contact?plan=professional-plan"');
    expect(html).toContain('href="/contact?plan=enterprise-plan"');
  });
});
