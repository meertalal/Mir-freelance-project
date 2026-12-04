import { useEffect, useState } from "react";
import { publicJson } from "../admin/api/client";
import {
  fallbackPricingSettings,
  pricingPlans,
  type PricingPlan,
  type PricingSettings,
} from "./data/pricing.data";

type PricingPlanResponse = {
  plan_key: string;
  service_type: "website" | "hourly";
  name: string;
  description: string;
  details: string;
  price: number;
  currency: string;
  original_price: number | null;
  price_label: string;
  price_interval: string;
  alternate_price: string;
  badge: string;
  icon: string;
  features_heading: string;
  features: string[];
  min_billable_hours: number | null;
  estimated_hours: number | null;
  cta_label: string;
  cta_href: string;
  featured: boolean;
};

type PricingSettingsResponse = {
  default_currency: string;
  currency_format: "symbol" | "code";
  website_visible: boolean;
  hourly_visible: boolean;
  website_heading: string;
  website_description: string;
  hourly_heading: string;
  hourly_description: string;
  default_cta_label: string;
  default_cta_href: string;
  disclaimer: string;
};

export default function usePricingPlans(): {
  plans: readonly PricingPlan[];
  settings: PricingSettings;
} {
  const [plans, setPlans] = useState<readonly PricingPlan[]>(pricingPlans);
  const [settings, setSettings] = useState<PricingSettings>(fallbackPricingSettings);

  useEffect(() => {
    let cancelled = false;

    const fetchJson = async <T,>(path: string): Promise<{ data?: T }> => {
      const payload = await publicJson<{ data?: T }>(path);
      if (!payload) throw new Error(`Could not load ${path}.`);
      return payload;
    };

    void fetchJson<PricingPlanResponse[]>("/api/pricing-plans")
      .then((payload) => {
        if (cancelled || !Array.isArray(payload.data)) return;
        setPlans(
          payload.data.map((plan) => ({
            id: plan.plan_key,
            serviceType: plan.service_type,
            name: plan.name,
            description: plan.description,
            price: plan.price,
            currency: plan.currency || "USD",
            priceLabel: plan.price_label || undefined,
            originalPrice: plan.original_price ?? undefined,
            priceInterval: plan.price_interval,
            alternatePrice: plan.alternate_price || undefined,
            badge: plan.badge || undefined,
            featuresHeading: plan.features_heading,
            features: plan.features,
            icon: plan.icon,
            minBillableHours: plan.min_billable_hours ?? undefined,
            estimatedHours: plan.estimated_hours ?? undefined,
            ctaLabel: plan.cta_label,
            ctaHref: plan.cta_href,
            featured: plan.featured,
          })),
        );
      })
      .catch((cause: unknown) => {
        if (!cancelled) console.error("Could not load pricing plans; using bundled plans.", cause);
      });

    void fetchJson<PricingSettingsResponse>("/api/pricing-settings")
      .then(({ data }) => {
        if (cancelled || !data) return;
        setSettings({
          defaultCurrency: data.default_currency,
          currencyFormat: data.currency_format,
          websiteVisible: data.website_visible,
          hourlyVisible: data.hourly_visible,
          websiteHeading: data.website_heading,
          websiteDescription: data.website_description,
          hourlyHeading: data.hourly_heading,
          hourlyDescription: data.hourly_description,
          defaultCtaLabel: data.default_cta_label,
          defaultCtaHref: data.default_cta_href,
          disclaimer: data.disclaimer,
        });
      })
      .catch((cause: unknown) => {
        if (!cancelled) console.error("Could not load pricing settings; using defaults.", cause);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { plans, settings };
}
