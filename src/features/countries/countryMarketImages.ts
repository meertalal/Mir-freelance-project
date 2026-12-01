import type { CountryMarket } from "../admin/api/countries";

const aliases: Record<string, string> = {
  usa: "united states",
  "united states of america": "united states",
  uk: "united kingdom",
  uae: "united arab emirates",
};

function countryKey(name: string): string {
  const normalized = name.trim().toLowerCase();
  return aliases[normalized] ?? normalized;
}

export function getCountryMarketFlag(
  markets: readonly CountryMarket[],
  countryName?: string,
): string {
  if (!countryName) return "";
  const key = countryKey(countryName);
  return markets.find((market) => countryKey(market.name) === key)?.flag_image.trim() ?? "";
}
