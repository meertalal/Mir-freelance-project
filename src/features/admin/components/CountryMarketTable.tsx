import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import {
  FiArrowDown,
  FiBarChart2,
  FiChevronsDown,
  FiDownload,
  FiEdit2,
  FiMoreVertical,
  FiSearch,
  FiTrash2,
} from "react-icons/fi";
import type { AdminCountryMarket, MarketStatus } from "../api/countries";
import { resolveImageUrl } from "../../../utils/resolveImageUrl";
import { siteUrl } from "../../../data/seo.data";
import { getCountryCurrency } from "../../countries/marketRegions";
import { convertUsdRevenue, fetchLatestPkrExchangeRates, getPkrRate, type PkrExchangeRates } from "../utils/countryMarketExchangeRates";

type SortKey = "revenue" | "customers" | "currency";
type Props = {
  countries: AdminCountryMarket[];
  selectedRegion: string;
  loading: boolean;
  onAnalytics: (country: AdminCountryMarket) => void;
  onEdit: (country: AdminCountryMarket) => void;
  onDelete: (country: AdminCountryMarket) => void;
};

const canonicalName = (country: string) => {
  const normalized = country.trim().toLowerCase();
  if (["usa", "united states", "united states (usa)"].includes(normalized)) return "United States";
  if (["uk", "united kingdom", "united kingdom (uk)"].includes(normalized)) return "United Kingdom";
  return country;
};
const count = new Intl.NumberFormat("en-US");
const amountFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const pkrAmountFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const pkrRateFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const updatedDateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });
const menuWidth = 160;
const menuHeight = 48;

function marketCurrency(country: AdminCountryMarket) {
  const savedCurrency = country.currency.trim().toUpperCase();
  const countryCurrency = getCountryCurrency(country.name);
  return (!savedCurrency || savedCurrency === "USD") && countryCurrency ? countryCurrency : savedCurrency || countryCurrency || "USD";
}

function metricsFor(country: AdminCountryMarket) {
  return {
    revenue: Number(country.revenue) || 0,
    customers: Number(country.customers) || 0,
  };
}

function formatMarketCurrency(amount: number, currency: string) {
  return `${currency} ${amountFormat.format(amount)}`;
}

function exportCsv(countries: AdminCountryMarket[], rates: PkrExchangeRates | null) {
  const rows = [
    ["Country", "Country Code", "Region", "Status", "Revenue (Local Currency)", "Currency", "PKR per 1 Currency", "Revenue (PKR)", "Customers", "Target Customers", "Launch Date"],
    ...countries.map((country) => {
      const metrics = metricsFor(country);
      const currency = marketCurrency(country);
      const revenue = rates ? convertUsdRevenue(metrics.revenue, currency, rates) : null;
      return [
        canonicalName(country.name),
        country.country_code,
        country.region,
        country.market_status,
        revenue?.localCurrency ?? "",
        currency,
        rates ? getPkrRate(currency, rates) ?? "" : "",
        revenue?.pkr ?? "",
        metrics.customers,
        country.target_customers,
        country.market_launch_date ?? "",
      ];
    }),
  ];
  const csv = `\uFEFF${rows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\r\n")}`;
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "country-market-report.csv";
  anchor.click();
  URL.revokeObjectURL(url);
}

function StatusBadge({ status }: { status: MarketStatus }) {
  const styles: Record<MarketStatus, string> = {
    active: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
    planned: "bg-blue-50 text-blue-700 ring-blue-600/10",
    paused: "bg-slate-100 text-slate-600 ring-slate-500/10",
  };
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold capitalize ring-1 ring-inset ${styles[status]}`}>{status}</span>;
}

export default function CountryMarketTable({ countries, selectedRegion, loading, onAnalytics, onEdit, onDelete }: Props) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | MarketStatus>("all");
  const [sortKey, setSortKey] = useState<SortKey>("revenue");
  const [ascending, setAscending] = useState(false);
  const [openMenu, setOpenMenu] = useState<{ countryId: number; top: number; left: number } | null>(null);
  const [rates, setRates] = useState<PkrExchangeRates | null>(null);
  const [rateUpdatedAt, setRateUpdatedAt] = useState<string | null>(null);
  const [rateError, setRateError] = useState<string | null>(null);
  const [rateRefresh, setRateRefresh] = useState(0);

  const formattedRateUpdatedAt = rateUpdatedAt ? updatedDateFormat.format(new Date(rateUpdatedAt)) : null;

  useEffect(() => {
    const controller = new AbortController();
    void fetchLatestPkrExchangeRates(controller.signal)
      .then(({ rates: latestRates, updatedAt }) => {
        setRates(latestRates);
        setRateUpdatedAt(updatedAt);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setRateError(error instanceof Error ? error.message : "Could not load live exchange rates.");
      });

    return () => controller.abort();
  }, [rateRefresh]);

  const filtered = useMemo(() => countries
    .filter((country) => status === "all" || country.market_status === status)
    .filter((country) => selectedRegion === "all" || country.region === selectedRegion)
    .filter((country) => canonicalName(country.name).toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => {
      if (sortKey === "currency") {
        const difference = marketCurrency(a).localeCompare(marketCurrency(b));
        return (ascending ? difference : -difference) || canonicalName(a.name).localeCompare(canonicalName(b.name));
      }

      const aValue = sortKey === "customers"
        ? metricsFor(a).customers
        : rates ? convertUsdRevenue(metricsFor(a).revenue, marketCurrency(a), rates)?.pkr ?? null : null;
      const bValue = sortKey === "customers"
        ? metricsFor(b).customers
        : rates ? convertUsdRevenue(metricsFor(b).revenue, marketCurrency(b), rates)?.pkr ?? null : null;
      if (aValue === null) return bValue === null ? canonicalName(a.name).localeCompare(canonicalName(b.name)) : 1;
      if (bValue === null) return -1;
      const difference = aValue - bValue;
      return (ascending ? difference : -difference) || canonicalName(a.name).localeCompare(canonicalName(b.name));
    }), [ascending, countries, rates, selectedRegion, search, sortKey, status]);

  const toggleSort = (key: SortKey) => {
    if (key === sortKey) setAscending((current) => !current);
    else {
      setSortKey(key);
      setAscending(false);
    }
  };

  const toggleActionsMenu = (event: MouseEvent<HTMLButtonElement>, countryId: number) => {
    if (openMenu?.countryId === countryId) {
      setOpenMenu(null);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const left = Math.max(8, Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 8));
    const top = rect.bottom + menuHeight + 8 <= window.innerHeight
      ? rect.bottom + 4
      : Math.max(8, rect.top - menuHeight - 4);
    setOpenMenu({ countryId, top, left });
  };

  const sortButton = (label: string, key: SortKey) => (
    <button type="button" onClick={() => toggleSort(key)} className="inline-flex items-center gap-1.5 text-left font-semibold text-[#344968] transition hover:text-[#1670F5]">
      {label}{sortKey === key ? <FiArrowDown size={13} className={ascending ? "rotate-180" : ""}/> : <FiChevronsDown size={13} className="text-slate-300"/>}
    </button>
  );

  return (
    <section id="country-market-list" className="overflow-hidden rounded-2xl border border-[#D6E4F7] bg-white shadow-[0_12px_36px_rgba(9,47,88,0.06)]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6EEF9] px-5 py-4 sm:px-6">
        <div>
          <h2 className="font-montserrat text-base font-bold text-[#10234B]">Country market list</h2>
          <p className="mt-1 font-inter text-xs text-[#526580]">
            {filtered.length} {filtered.length === 1 ? "market" : "markets"} · revenue in local currency, with live PKR rates
            {formattedRateUpdatedAt ? ` · Updated ${formattedRateUpdatedAt} UTC` : ""}
          </p>
        </div>
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <label className="relative min-w-[180px] flex-1 sm:w-56 sm:flex-none">
            <span className="sr-only">Search countries</span>
            <FiSearch size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#91A0B5]"/>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search country…" className="h-10 w-full rounded-xl border border-[#D6E4F7] bg-[#F7FAFF] pl-9 pr-3 font-inter text-sm text-[#10234B] outline-none transition placeholder:text-[#91A0B5] focus:border-[#1670F5] focus:bg-white focus:ring-4 focus:ring-[#1670F5]/10"/>
          </label>
          <select aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value as "all" | MarketStatus)} className="h-10 min-w-32 rounded-xl border border-[#D6E4F7] bg-[#F7FAFF] px-3 font-inter text-sm text-[#10234B] outline-none focus:border-[#1670F5] focus:bg-white">
            <option value="all">All status</option>
            <option value="active">Active</option>
            <option value="planned">Planned</option>
            <option value="paused">Paused</option>
          </select>
          <button type="button" onClick={() => exportCsv(filtered, rates)} className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#D6E4F7] bg-white px-3.5 font-inter text-sm font-semibold text-[#092F58] transition hover:border-[#1670F5]/35 hover:bg-[#F6FAFF]">
            <FiDownload size={15}/>Export
          </button>
        </div>
      </div>

      {rateError && (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-3 border-b border-rose-100 bg-rose-50 px-5 py-3 font-inter text-xs text-rose-700 sm:px-6">
          <span>Live PKR exchange rates could not be loaded: {rateError}</span>
          <button type="button" onClick={() => { setRates(null); setRateUpdatedAt(null); setRateError(null); setRateRefresh((current) => current + 1); }} className="font-bold underline underline-offset-2">Retry</button>
        </div>
      )}

      {loading ? (
        <div className="px-6 py-12 text-center font-inter text-sm text-[#526580]">Loading country markets…</div>
      ) : filtered.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <p className="font-semibold text-[#10234B]">{countries.length ? "No markets match these filters." : "No country markets yet."}</p>
          <p className="mt-1 font-inter text-sm text-[#526580]">Adjust your search or add a country market to get started.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[940px] border-collapse text-left">
            <thead className="bg-[#F7FAFF] font-inter text-[11px] uppercase tracking-wide">
              <tr>
                <th scope="col" className="px-5 py-3.5 font-bold text-[#526580]">Country</th>
                <th scope="col" className="px-4 py-3.5 font-bold text-[#526580]">Flag</th>
                <th scope="col" className="px-4 py-3.5 font-bold text-[#526580]">Market status</th>
                <th scope="col" className="px-4 py-3.5">{sortButton("Revenue", "revenue")}</th>
                <th scope="col" className="px-4 py-3.5">{sortButton("Customers", "customers")}</th>
                <th scope="col" className="px-4 py-3.5">{sortButton("Currency", "currency")}</th>
                <th scope="col" className="px-4 py-3.5 text-right font-bold text-[#526580]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6EEF9] text-sm">
              {filtered.map((country) => {
                const metrics = metricsFor(country);
                const currency = marketCurrency(country);
                const revenue = rates ? convertUsdRevenue(metrics.revenue, currency, rates) : null;
                const pkrRate = rates ? getPkrRate(currency, rates) : null;
                return (
                  <tr key={country.id} id={`market-row-${country.id}`} className="group transition hover:bg-[#F6FAFF]">
                    <td className="px-5 py-3.5">
                      <p className="font-inter font-semibold text-[#10234B]">{canonicalName(country.name)}</p>
                      <p className="mt-0.5 font-inter text-xs text-[#71819A]">{country.country_code || "Calling code not set"} · {country.region}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      {country.flag_image && <img src={resolveImageUrl(country.flag_image, siteUrl)} alt={`${canonicalName(country.name)} flag`} className="h-8 w-8 rounded-full object-cover shadow-sm ring-1 ring-slate-900/5"/>}
                    </td>
                    <td className="px-4 py-3.5"><StatusBadge status={country.market_status}/></td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-inter tabular-nums text-[#10234B]">
                      {revenue ? (
                        <>
                          <p className="font-semibold">{formatMarketCurrency(revenue.localCurrency, currency)}</p>
                          <p className="mt-0.5 text-xs font-medium text-[#71819A]">≈ PKR {pkrAmountFormat.format(revenue.pkr)}</p>
                        </>
                      ) : (
                        <span className="text-xs font-medium text-[#71819A]">{rateError ? "Unavailable" : rates ? "Currency not supported" : "Loading conversion…"}</span>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 tabular-nums text-slate-600">{count.format(metrics.customers)}</td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <p className="font-inter font-semibold text-[#10234B]">{currency}</p>
                      <p className="mt-0.5 font-inter text-xs font-medium text-[#71819A]">
                        {pkrRate !== null
                          ? `1 ${currency} = ${pkrRateFormat.format(Math.trunc(pkrRate))} PKR`
                          : rateError ? "Rate unavailable" : rates ? "Currency not supported" : "Loading rate…"}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex justify-end gap-1.5">
                        <button type="button" onClick={() => onAnalytics(country)} aria-label={`View ${canonicalName(country.name)} analytics`} title="View analytics" className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF2FF] text-[#1670F5] transition hover:bg-[#DCE9FF]"><FiBarChart2 size={16}/></button>
                        <button type="button" onClick={() => onEdit(country)} aria-label={`Edit ${canonicalName(country.name)}`} title="Edit market" className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6FAFF] text-[#526580] transition hover:bg-[#EAF2FF] hover:text-[#092F58]"><FiEdit2 size={15}/></button>
                        <div className="relative">
                          <button type="button" onClick={(event) => toggleActionsMenu(event, country.id)} aria-label={`More actions for ${canonicalName(country.name)}`} aria-expanded={openMenu?.countryId === country.id} className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6FAFF] text-[#526580] transition hover:bg-[#EAF2FF]"><FiMoreVertical size={17}/></button>
                          {openMenu?.countryId === country.id && createPortal(
                            <>
                              <button type="button" aria-label="Close actions menu" className="fixed inset-0 z-[60] cursor-default" onClick={() => setOpenMenu(null)}/>
                              <div role="menu" aria-label={`Actions for ${canonicalName(country.name)}`} className="fixed z-[70] w-40 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl" style={{ top: openMenu.top, left: openMenu.left }}>
                                <button type="button" role="menuitem" onClick={() => { setOpenMenu(null); onDelete(country); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-inter text-xs font-semibold text-rose-600 hover:bg-rose-50"><FiTrash2 size={13}/>Delete market</button>
                              </div>
                            </>,
                            document.body,
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
