import { describe, expect, it } from "vitest";
import {
  countryMarketCountryOptions,
  getCountryCurrency,
  getCountryMarketName,
  getCountryMarketRegion,
} from "./marketRegions";

describe("service market currencies", () => {
  it("only offers the 29 supported countries", () => {
    expect(countryMarketCountryOptions).toHaveLength(29);
  });

  it.each([
    ["Argentina", "ARS"],
    ["Australia", "AUD"],
    ["Austria", "EUR"],
    ["Bahrain", "BHD"],
    ["Belgium", "EUR"],
    ["Brazil", "BRL"],
    ["Canada", "CAD"],
    ["Denmark", "DKK"],
    ["Finland", "EUR"],
    ["France", "EUR"],
    ["Germany", "EUR"],
    ["Hong Kong", "HKD"],
    ["Ireland", "EUR"],
    ["Jordan", "JOD"],
    ["Kuwait", "KWD"],
    ["Luxembourg", "EUR"],
    ["Morocco", "MAD"],
    ["Netherlands", "EUR"],
    ["New Zealand", "NZD"],
    ["Norway", "NOK"],
    ["Oman", "OMR"],
    ["Qatar", "QAR"],
    ["Saudi Arabia", "SAR"],
    ["Singapore", "SGD"],
    ["Sweden", "SEK"],
    ["Switzerland", "CHF"],
    ["UAE", "AED"],
    ["United Kingdom (UK)", "GBP"],
    ["United States (USA)", "USD"],
  ])("%s uses %s and has a market region", (country, currency) => {
    expect(getCountryCurrency(country)).toBe(currency);
    expect(getCountryMarketRegion(country)).toBeTruthy();
  });

  it.each([
    ["USA", "United States (USA)"],
    ["United States", "United States (USA)"],
    ["UK", "United Kingdom (UK)"],
    ["United Kingdom", "United Kingdom (UK)"],
  ])("normalizes the %s alias", (alias, country) => {
    expect(getCountryMarketName(alias)).toBe(country);
  });
});
