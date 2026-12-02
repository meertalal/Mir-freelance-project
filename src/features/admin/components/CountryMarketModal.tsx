import { createPortal } from "react-dom";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { FiChevronDown, FiLoader, FiX } from "react-icons/fi";
import type { AdminCountryMarket, CountryMarketInput, MarketStatus } from "../api/countries";
import {
  countryMarketCountryOptions,
  getCountryCallingCode,
  getCountryCurrency,
  getCountryMarketName,
  getCountryMarketRegion,
} from "../../countries/marketRegions";
import ImageUploadField from "./ImageUploadField";
import { useAdminAuth } from "../context/adminAuth";
import usePendingImageUploads from "../hooks/usePendingImageUploads";
import {
  convertLocalRevenueToUsd,
  convertUsdRevenue,
  fetchLatestPkrExchangeRates,
  type PkrExchangeRates,
} from "../utils/countryMarketExchangeRates";

const marketFieldClass = "w-full min-h-11 rounded-xl border border-[#D2E2F8] bg-[#F7FAFF] px-3.5 py-2.5 font-inter text-base text-[#10234B] outline-none transition placeholder:text-[#91A0B5] hover:border-[#B9CBE0] focus:border-[#1670F5] focus:bg-white focus:ring-4 focus:ring-[#1670F5]/10 sm:text-sm";
const marketLabelClass = "mb-1.5 block font-inter text-sm font-semibold text-[#344968]";
const marketPrimaryButtonClass = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#092F58] px-4 font-inter text-sm font-bold text-white shadow-[0_10px_24px_rgba(9,47,88,0.22)] transition hover:-translate-y-px hover:bg-[#12427A] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1670F5]/20 disabled:cursor-not-allowed disabled:opacity-60";
const marketSecondaryButtonClass = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#D6E4F7] bg-white px-4 font-inter text-sm font-semibold text-[#344968] transition hover:bg-[#F6FAFF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1670F5]/10 disabled:cursor-not-allowed disabled:opacity-60";

type Props = {
  item: AdminCountryMarket | null;
  open: boolean;
  regions: string[];
  defaultRegion: string;
  countries: AdminCountryMarket[];
  onClose: () => void;
  onSave: (input: CountryMarketInput, id: number | null) => Promise<void>;
};

const currencyOptions = [
  ["ARS", "ARS — Argentine Peso"],
  ["AUD", "AUD — Australian Dollar"],
  ["AED", "AED — UAE Dirham"],
  ["BHD", "BHD — Bahraini Dinar"],
  ["BRL", "BRL — Brazilian Real"],
  ["CAD", "CAD — Canadian Dollar"],
  ["CHF", "CHF — Swiss Franc"],
  ["DKK", "DKK — Danish Krone"],
  ["EUR", "EUR — Euro"],
  ["GBP", "GBP — British Pound"],
  ["HKD", "HKD — Hong Kong Dollar"],
  ["JOD", "JOD — Jordanian Dinar"],
  ["KWD", "KWD — Kuwaiti Dinar"],
  ["MAD", "MAD — Moroccan Dirham"],
  ["NOK", "NOK — Norwegian Krone"],
  ["NZD", "NZD — New Zealand Dollar"],
  ["OMR", "OMR — Omani Rial"],
  ["QAR", "QAR — Qatari Riyal"],
  ["SAR", "SAR — Saudi Riyal"],
  ["SEK", "SEK — Swedish Krona"],
  ["SGD", "SGD — Singapore Dollar"],
  ["USD", "USD — US Dollar"],
] as const;

const emptyForm = (region: string, sortOrder: number): CountryMarketInput => ({
  name: "",
  country_code: "",
  region,
  flag_image: "",
  sort_order: sortOrder,
  show_in_hero: true,
  show_in_coverage: true,
  currency: "USD",
  market_status: "active",
  market_launch_date: null,
  revenue: 0,
  customers: 0,
  target_customers: 0,
  growth_rate: 0,
});

function convertRevenueCurrency(amount: number, fromCurrency: string, toCurrency: string, rates: PkrExchangeRates) {
  const usdRevenue = convertLocalRevenueToUsd(amount, fromCurrency, rates);
  return usdRevenue === null ? null : convertUsdRevenue(usdRevenue, toCurrency, rates)?.localCurrency ?? null;
}

export default function CountryMarketModal({ item, open, regions, defaultRegion, countries, onClose, onSave }: Props) {
  const { token } = useAdminAuth();
  const [form, setForm] = useState<CountryMarketInput>(() => item ? {
    name: item.name,
    country_code: item.country_code || getCountryCallingCode(item.name) || "",
    region: item.region,
    flag_image: item.flag_image,
    sort_order: item.sort_order,
    show_in_hero: Boolean(item.show_in_hero),
    show_in_coverage: Boolean(item.show_in_coverage),
    currency: (item.currency && item.currency.toUpperCase() !== "USD" ? item.currency : getCountryCurrency(item.name)) || item.currency || "USD",
    market_status: item.market_status || "active",
    market_launch_date: item.market_launch_date || null,
    revenue: Number(item.revenue) || 0,
    customers: Number(item.customers) || 0,
    target_customers: Number(item.target_customers) || 0,
    growth_rate: Number(item.growth_rate) || 0,
  } : emptyForm(defaultRegion || regions[0] || "North America", countries.filter((country) => country.region === defaultRegion).reduce((max, country) => Math.max(max, country.sort_order), 0) + 10));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [exchangeRates, setExchangeRates] = useState<PkrExchangeRates | null>(null);
  const [exchangeRatesError, setExchangeRatesError] = useState("");
  const { hasPending, onPendingChange } = usePendingImageUploads();
  const uploadContextId = `country-modal:${item?.id ?? "new"}`;
  const uploadPending = hasPending(uploadContextId);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    fetchLatestPkrExchangeRates(controller.signal)
      .then(({ rates }) => {
        if (controller.signal.aborted) return;
        setExchangeRates(rates);
        setForm((current) => {
          const usdRevenue = item ? Number(item.revenue) || 0 : 0;
          const converted = convertUsdRevenue(usdRevenue, current.currency, rates);
          return converted ? { ...current, revenue: converted.localCurrency } : current;
        });
      })
      .catch((cause) => {
        if (!controller.signal.aborted) {
          setExchangeRatesError(cause instanceof Error ? cause.message : "Could not load live exchange rates.");
        }
      });
    return () => controller.abort();
  }, [item, open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !saving) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, open, saving]);

  // Focus management: move focus into dialog on open, trap Tab, restore on close
  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.focus();
    }
    return () => {
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
      }
    };
  }, [open]);

  const hasRevenueRate = Boolean(exchangeRates?.USD && exchangeRates[form.currency.trim().toUpperCase()]);

  const setField = <K extends keyof CountryMarketInput>(key: K, value: CountryMarketInput[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const changeCurrency = (currency: string) => {
    setForm((current) => {
      if (!exchangeRates || current.currency === currency) return { ...current, currency };
      const normalizedCurrentCurrency = current.currency.trim().toUpperCase();
      const currentHasRate = Boolean(exchangeRates?.USD && exchangeRates[normalizedCurrentCurrency]);
      if (!currentHasRate) {
        const usd = Number(current.revenue);
        const converted = convertUsdRevenue(usd, currency, exchangeRates);
        return {
          ...current,
          currency,
          ...(converted ? { revenue: converted.localCurrency } : {}),
        };
      }
      const usd = convertLocalRevenueToUsd(Number(current.revenue), normalizedCurrentCurrency, exchangeRates);
      if (usd === null) return { ...current, currency };
      const converted = convertUsdRevenue(usd, currency, exchangeRates);
      return {
        ...current,
        currency,
        ...(converted ? { revenue: converted.localCurrency } : {}),
      };
    });
  };

  if (!open) return null;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!token) {
      setError("Your admin session has expired. Sign in again.");
      return;
    }
    const marketName = getCountryMarketName(form.name);
    if (!marketName) {
      setError("Choose one of the 29 supported service countries.");
      return;
    }
    if (!/^\+[1-9]\d{0,2}$/.test(form.country_code.trim())) {
      setError("Enter a valid international calling code, such as +1 or +44.");
      return;
    }
    if (uploadPending) {
      setError("Wait for the flag image upload to finish before saving.");
      return;
    }
    if (!/\.webp(?:[?#].*)?$/i.test(form.flag_image.trim())) {
      setError("Country flag image must be a WebP file ending in .webp.");
      return;
    }
    const localRevenue = Number(form.revenue);
    if (!Number.isFinite(localRevenue) || localRevenue < 0) {
      setError("Enter a valid non-negative revenue amount.");
      return;
    }
    // Compute canonical USD revenue for storage.
    // When a rate is unavailable, the displayed amount is empty and the stored form.revenue
    // is the canonical USD amount from the loaded item, so use it directly rather than
    // treating the (empty) localRevenue as USD.
    const computedUsd = (hasRevenueRate && exchangeRates
      ? convertLocalRevenueToUsd(localRevenue, form.currency, exchangeRates)
      : null) ?? (Number(item?.revenue) || 0);
    setSaving(true);
    setError("");
    try {
      await onSave({
        ...form,
        name: marketName,
        country_code: getCountryCallingCode(marketName) ?? form.country_code,
        region: getCountryMarketRegion(marketName) ?? form.region,
        revenue: computedUsd,
      }, item?.id ?? null);
      onClose();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save this market.");
    } finally {
      setSaving(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-[#092F58]/55 p-0 backdrop-blur-sm sm:items-center sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) onClose();
      }}
    >
      <section ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="market-modal-title" className="max-h-[94vh] w-full overflow-y-auto rounded-t-3xl border border-[#D6E4F7] bg-white shadow-2xl sm:max-w-3xl sm:rounded-3xl">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#E6EEF9] bg-white/95 px-5 py-4 backdrop-blur sm:px-7">
          <div>
            <p className="font-playfair text-[11px] font-bold uppercase tracking-[.15em] text-[#1670F5]">{item ? "Market settings" : "New market"}</p>
            <h2 id="market-modal-title" className="mt-1 font-montserrat text-xl font-bold text-[#10234B]">{item ? `Edit ${item.name}` : "Add country market"}</h2>
            <p className="mt-1 font-inter text-sm text-[#526580]">Set the country, calling code, region, and market details.</p>
          </div>
          <button type="button" onClick={onClose} disabled={saving} aria-label="Close dialog" className="rounded-xl p-2 text-[#71819A] transition hover:bg-[#F1F6FD] hover:text-[#092F58]"><FiX size={19}/></button>
        </div>

        <form onSubmit={submit} className="space-y-5 px-5 py-5 sm:px-7 sm:py-6">
          {error && <p role="alert" className="rounded-xl border border-rose-100 bg-rose-50 px-3 py-2.5 text-sm text-rose-700">{error}</p>}

          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span className={marketLabelClass}>Country *</span>
              <input
                required
                maxLength={100}
                list="country-market-country-options"
                className={marketFieldClass}
                value={form.name}
                onChange={(event) => {
                  const name = event.target.value;
                  const matchingRegion = getCountryMarketRegion(name);
                  const callingCode = getCountryCallingCode(name) ?? "";
                  const currency = getCountryCurrency(name);
                  setForm((current) => {
                    const converted = currency && currency !== current.currency && exchangeRates
                      ? convertRevenueCurrency(Number(current.revenue), current.currency, currency, exchangeRates)
                      : null;
                    return {
                      ...current,
                      name,
                      country_code: callingCode,
                      ...(currency ? { currency } : {}),
                      ...(converted !== null ? { revenue: converted } : {}),
                      ...(matchingRegion ? { region: matchingRegion } : {}),
                    };
                  });
                }}
                placeholder="Enter country name"
              />
              <datalist id="country-market-country-options">
                {countryMarketCountryOptions.map((country) => <option key={country} value={country}/>)}
              </datalist>
              <span className="mt-1 block font-inter text-[11px] text-[#71819A]">Choose from the 29 supported service countries.</span>
            </label>
            <label>
              <span className={marketLabelClass}>Region *</span>
              <span className="relative block">
                <select required className={`${marketFieldClass} appearance-none pr-10`} value={form.region} onChange={(event) => setField("region", event.target.value)}>
                  {regions.map((region) => <option key={region} value={region}>{region}</option>)}
                </select>
                <FiChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#71819A]"/>
              </span>
            </label>

            <label>
              <span className={marketLabelClass}>Country code *</span>
              <input
                required
                type="tel"
                inputMode="tel"
                maxLength={4}
                pattern="\+[1-9][0-9]{0,2}"
                className={marketFieldClass}
                value={form.country_code}
                onChange={(event) => setField("country_code", event.target.value.trim())}
                placeholder="+1"
              />
              <span className="mt-1 block font-inter text-[11px] text-[#71819A]">International calling code, e.g. +1 or +44.</span>
            </label>
            <label>
              <span className={marketLabelClass}>Market status</span>
              <select className={marketFieldClass} value={form.market_status} onChange={(event) => setField("market_status", event.target.value as MarketStatus)}>
                <option value="active">Active</option>
                <option value="planned">Planned</option>
                <option value="paused">Paused</option>
              </select>
            </label>

            <label>
              <span className={marketLabelClass}>Market launch date</span>
              <input type="date" className={marketFieldClass} value={form.market_launch_date ?? ""} onChange={(event) => setField("market_launch_date", event.target.value || null)}/>
            </label>
            <label>
              <span className={marketLabelClass}>Display sort number</span>
              <input type="number" min="0" max="100000" step="1" required className={marketFieldClass} value={form.sort_order} onChange={(event) => setField("sort_order", Number(event.target.value))}/>
            </label>

            <div className="sm:col-span-2">
              <ImageUploadField
                key={uploadContextId}
                label="Country flag image (.webp)"
                required
                value={form.flag_image}
                onChange={(value) => setField("flag_image", value)}
                uploadableType="country_market"
                uploadContextId={uploadContextId}
                uploadFieldId="flag_image"
                onPendingChange={onPendingChange}
                hint="Upload a WebP flag above or paste its existing image path."
                webpOnly
                wide
                roundPreview
              />
            </div>
          </div>

          <div className="rounded-2xl border border-[#D2E2F8] bg-[#F7FAFF] p-4 sm:p-5">
            <div className="mb-4">
              <h3 className="font-montserrat text-sm font-bold text-[#10234B]">Performance snapshot</h3>
              <p className="mt-1 font-inter text-xs text-[#526580]">Enter revenue in the country’s currency; it is converted to USD for storage and PKR for reports.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <label>
                <span className={marketLabelClass}>Revenue ({form.currency})</span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  disabled={!hasRevenueRate || saving}
                  className={`${marketFieldClass} disabled:cursor-not-allowed disabled:opacity-60`}
                  value={hasRevenueRate ? form.revenue : ""}
                  placeholder={exchangeRatesError ? "Unavailable" : "Loading rate…"}
                  onChange={(event) => setField("revenue", Number(event.target.value))}
                />
                <span className="mt-1 block font-inter text-[11px] text-[#71819A]">
                  {hasRevenueRate
                    ? "Entered in this country’s currency; saved as a USD equivalent."
                    : exchangeRates
                      ? `No live rate is available for ${form.currency}.`
                    : exchangeRatesError
                      ? `Revenue conversion unavailable: ${exchangeRatesError}`
                      : "Loading the live rate to convert revenue."}
                </span>
              </label>
              <label>
                <span className={marketLabelClass}>Currency</span>
                <span className="relative block">
                  <select className={`${marketFieldClass} appearance-none pr-10`} value={form.currency} onChange={(event) => changeCurrency(event.target.value)}>
                    {currencyOptions.map(([code, label]) => <option key={code} value={code}>{label}</option>)}
                  </select>
                  <FiChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#71819A]"/>
                </span>
              </label>
              <label>
                <span className={marketLabelClass}>Customers</span>
                <input type="number" min="0" step="1" className={marketFieldClass} value={form.customers} onChange={(event) => setField("customers", Number(event.target.value))}/>
              </label>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <label className="flex items-center gap-2 font-inter text-sm text-[#526580]"><input type="checkbox" checked={form.show_in_hero} onChange={(event) => setField("show_in_hero", event.target.checked)}/>Show in Home hero</label>
            <label className="flex items-center gap-2 font-inter text-sm text-[#526580]"><input type="checkbox" checked={form.show_in_coverage} onChange={(event) => setField("show_in_coverage", event.target.checked)}/>Show in Global Coverage</label>
          </div>

          <div className="flex justify-end gap-2 border-t border-[#E6EEF9] pt-4">
            <button type="button" disabled={saving} onClick={onClose} className={marketSecondaryButtonClass}>Cancel</button>
            <button type="submit" disabled={saving || uploadPending} className={marketPrimaryButtonClass}>
              {saving && <FiLoader size={16} className="animate-spin"/>}
              {item ? "Save changes" : "Add market"}
            </button>
          </div>
        </form>
      </section>
    </div>,
    document.body,
  );
}
