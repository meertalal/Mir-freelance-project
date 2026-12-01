export type PkrExchangeRates = Readonly<Record<string, number>>;

export type LatestPkrExchangeRates = {
  rates: PkrExchangeRates;
  updatedAt: string | null;
};

export type ConvertedRevenue = {
  localCurrency: number;
  pkr: number;
};

const exchangeRatesUrl = "https://open.er-api.com/v6/latest/PKR";

export async function fetchLatestPkrExchangeRates(signal: AbortSignal): Promise<LatestPkrExchangeRates> {
  const response = await fetch(exchangeRatesUrl, {
    headers: { Accept: "application/json" },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Exchange-rate service returned HTTP ${response.status}.`);
  }

  const payload: unknown = await response.json();
  if (!payload || typeof payload !== "object") {
    throw new Error("Exchange-rate service returned an invalid response.");
  }

  const data = payload as Record<string, unknown>;
  if (data.result !== "success" || data.base_code !== "PKR" || !data.rates || typeof data.rates !== "object") {
    throw new Error("Exchange-rate service did not return rates based on PKR.");
  }

  const rates: Record<string, number> = {};
  for (const [currency, value] of Object.entries(data.rates)) {
    if (/^[A-Z]{3}$/.test(currency) && typeof value === "number" && Number.isFinite(value) && value > 0) {
      rates[currency] = value;
    }
  }

  if (rates.PKR !== 1) {
    throw new Error("Exchange-rate service returned incomplete PKR rates.");
  }

  return {
    rates,
    updatedAt: typeof data.time_last_update_utc === "string" && !Number.isNaN(Date.parse(data.time_last_update_utc))
      ? data.time_last_update_utc
      : null,
  };
}

export function convertUsdRevenue(usdAmount: number, currency: string, rates: PkrExchangeRates): ConvertedRevenue | null {
  const code = currency.trim().toUpperCase();
  const usdPerPkr = rates.USD;
  const localPerPkr = rates[code];
  if (!Number.isFinite(usdAmount) || !usdPerPkr || !localPerPkr) return null;

  const pkr = usdAmount / usdPerPkr;
  return { localCurrency: pkr * localPerPkr, pkr };
}

export function convertLocalRevenueToUsd(localAmount: number, currency: string, rates: PkrExchangeRates): number | null {
  const code = currency.trim().toUpperCase();
  if (!Number.isFinite(localAmount) || localAmount < 0) return null;
  if (localAmount === 0) return 0;

  const usdPerPkr = rates.USD;
  const localPerPkr = rates[code];
  if (!usdPerPkr || !localPerPkr) return null;

  return localAmount / localPerPkr * usdPerPkr;
}

export function getPkrRate(currency: string, rates: PkrExchangeRates): number | null {
  const rateFromPkr = rates[currency.trim().toUpperCase()];
  return rateFromPkr ? 1 / rateFromPkr : null;
}
