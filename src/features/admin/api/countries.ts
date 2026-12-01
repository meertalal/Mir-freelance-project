import { apiRequest } from "./client";

export type MarketStatus = "active" | "planned" | "paused";
export type CountryMarket = {
  id: number;
  name: string;
  region: string;
  flag_image: string;
  sort_order: number;
  show_in_hero: boolean;
  show_in_coverage: boolean;
};
export type AdminCountryMarket = CountryMarket & {
  country_code: string;
  currency: string;
  market_status: MarketStatus;
  market_launch_date: string | null;
  revenue: number | string;
  customers: number;
  target_customers: number;
  growth_rate: number | string;
};
export type CountryMarketInput = Omit<AdminCountryMarket, "id">;
export const listCountries = (token: string) => apiRequest<{ data: AdminCountryMarket[] }>("/api/admin/countries", { token });
export const createCountry = (token: string, input: CountryMarketInput) => apiRequest<{ data: AdminCountryMarket }>("/api/admin/countries", { method: "POST", token, body: input });
export const updateCountry = (token: string, id: number, input: CountryMarketInput) => apiRequest<{ data: AdminCountryMarket }>(`/api/admin/countries/${id}`, { method: "PATCH", token, body: input });
export const deleteCountry = (token: string, id: number) => apiRequest<{ message: string }>(`/api/admin/countries/${id}`, { method: "DELETE", token });
export const reorderCountries = (token: string, ids: number[]) => apiRequest<{ message: string }>("/api/admin/countries/order", { method: "PATCH", token, body: { ids } });
