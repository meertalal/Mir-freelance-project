import { describe, expect, it } from "vitest";
import { convertLocalRevenueToUsd, convertUsdRevenue, getPkrRate } from "./countryMarketExchangeRates";

describe("convertUsdRevenue", () => {
  it("converts the saved USD amount to the country's currency and PKR", () => {
    expect(convertUsdRevenue(100, "INR", { PKR: 1, USD: 0.0036, INR: 0.357 })).toEqual({
      localCurrency: expect.closeTo(9916.67, 2),
      pkr: expect.closeTo(27777.78, 2),
    });
  });

  it("returns null when the currency or base rate is unavailable", () => {
    expect(convertUsdRevenue(100, "XYZ", { PKR: 1, USD: 0.0036 })).toBeNull();
    expect(convertUsdRevenue(100, "INR", { PKR: 1, INR: 0.357 })).toBeNull();
  });

  it("converts local revenue to the USD equivalent stored by the API", () => {
    expect(convertLocalRevenueToUsd(100, "BHD", { PKR: 1, USD: 0.0036, BHD: 0.002 })).toBeCloseTo(180, 8);
  });

  it("returns null when the local revenue or currency rate is invalid", () => {
    expect(convertLocalRevenueToUsd(-1, "BHD", { PKR: 1, USD: 0.0036, BHD: 0.002 })).toBeNull();
    expect(convertLocalRevenueToUsd(100, "XYZ", { PKR: 1, USD: 0.0036 })).toBeNull();
  });

  it("returns the live PKR value for one unit of the country's currency", () => {
    expect(getPkrRate("GBP", { PKR: 1, GBP: 0.0027 })).toBeCloseTo(370.37, 2);
    expect(getPkrRate("PKR", { PKR: 1 })).toBe(1);
    expect(getPkrRate("XXX", { PKR: 1 })).toBeNull();
  });
});
