import { useCallback, useEffect, useRef, useState } from "react";
import {
  FiAlertCircle,
  FiBell,
  FiCalendar,
  FiCheck,
  FiCheckCircle,
  FiChevronDown,
  FiFlag,
  FiGlobe,
  FiMap,
  FiMapPin,
  FiPlus,
  FiRefreshCw,
  FiX,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import {
  createCountry,
  deleteCountry,
  listCountries,
  updateCountry,
  type AdminCountryMarket,
  type CountryMarketInput,
} from "../api/countries";
import { useAdminAuth } from "../context/adminAuth";
import CountryMarketModal from "../components/CountryMarketModal";
import CountryMarketTable from "../components/CountryMarketTable";
import CountryMarketWorldMap from "../components/CountryMarketWorldMap";
import {
  countryMarketRegions,
  getCountryCallingCode,
  getCountryCurrency,
  getCountryMarketRegion,
} from "../../countries/marketRegions";
import { resolveImageUrl } from "../../../utils/resolveImageUrl";
import { siteUrl } from "../../../data/seo.data";

const regionDefaults = countryMarketRegions;

const numberFormat = new Intl.NumberFormat("en-US");
const fullUsdFormat = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const homePrimaryButtonClass = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#092F58] px-4 font-inter text-sm font-bold text-white shadow-[0_10px_24px_rgba(9,47,88,0.22)] transition hover:-translate-y-px hover:bg-[#12427A] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1670F5]/20 disabled:cursor-not-allowed disabled:opacity-60";

function canonicalName(name: string) {
  const normalized = name.trim().toLowerCase();
  if (["usa", "united states", "united states (usa)"].includes(normalized)) return "United States";
  if (["uk", "united kingdom", "united kingdom (uk)"].includes(normalized)) return "United Kingdom";
  return name;
}

function normalizeCountryMarket(country: AdminCountryMarket): AdminCountryMarket {
  const savedCurrency = country.currency?.trim().toUpperCase() ?? "";
  const mappedCurrency = getCountryCurrency(country.name);
  return {
    ...country,
    region: getCountryMarketRegion(country.name) ?? country.region,
    country_code: getCountryCallingCode(country.name) ?? country.country_code ?? "",
    currency: (!savedCurrency || savedCurrency === "USD") && mappedCurrency ? mappedCurrency : savedCurrency || "USD",
    show_in_hero: Boolean(country.show_in_hero),
    show_in_coverage: Boolean(country.show_in_coverage),
    market_status: country.market_status || "active",
  };
}

function StatCard({ label, value, detail, Icon, iconClass }: {
  label: string;
  value: string;
  detail: string;
  Icon: IconType;
  iconClass: string;
}) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-[#D2E2F8] bg-white p-4 shadow-[0_12px_30px_rgba(9,47,88,0.055)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(9,47,88,0.11)] sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D1E2FF] ${iconClass}`}><Icon size={20}/></span>
        <span className="h-2 w-2 rounded-full bg-[#1670F5] ring-4 ring-[#EAF2FF]"/>
      </div>
      <p className="mt-4 font-lato text-[26px] font-bold tracking-tight text-[#10234B] sm:text-[30px]">{value}</p>
      <p className="mt-0.5 font-inter text-xs font-medium text-[#526580] sm:text-sm">{label}</p>
      <p className="mt-3 border-t border-[#E6EEF9] pt-2.5 font-inter text-[11px] text-[#71819A]">{detail}</p>
    </article>
  );
}

function RegionFilterDropdown({ regions, countries, selectedRegion, onChange }: {
  regions: string[];
  countries: AdminCountryMarket[];
  selectedRegion: string;
  onChange: (region: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const selectedCount = selectedRegion === "all"
    ? countries.length
    : countries.filter((country) => country.region === selectedRegion).length;
  const selectedLabel = selectedRegion === "all" ? "All regions" : selectedRegion;

  useEffect(() => {
    if (!open) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const selectRegion = (region: string) => {
    onChange(region);
    setOpen(false);
    triggerRef.current?.focus();
  };
  const renderOption = (region: string, label: string, count: number) => {
    const active = selectedRegion === region;
    return (
      <button
        key={region}
        type="button"
        role="menuitemradio"
        aria-checked={active}
        onClick={() => selectRegion(region)}
        className={`flex min-h-[58px] w-full items-center gap-3 rounded-xl border px-3 text-left transition ${
          active
            ? "border-[#B8D5FA] bg-[#EAF2FF] text-[#092F58] shadow-sm"
            : "border-transparent bg-white text-[#344968] hover:border-[#D6E4F7] hover:bg-[#F7FAFF]"
        }`}
      >
        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${active ? "bg-white text-[#1670F5]" : "bg-[#F1F6FD] text-[#71819A]"}`}>
          {region === "all" ? <FiGlobe size={17}/> : <FiMapPin size={16}/>}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold">{label}</span>
          <span className="mt-0.5 block font-inter text-[11px] text-[#71819A]">{count ? `${count} ${count === 1 ? "market" : "markets"}` : "No markets yet"}</span>
        </span>
        {active && <FiCheck size={17} className="shrink-0 text-[#1670F5]"/>}
      </button>
    );
  };

  return (
    <div ref={containerRef} className="relative w-full sm:w-[310px]">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((current) => !current)}
        className={`flex min-h-[62px] w-full items-center gap-3 rounded-2xl border bg-white px-3.5 text-left shadow-sm transition hover:border-[#1670F5]/35 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1670F5]/10 ${open ? "border-[#1670F5]/40 ring-4 ring-[#1670F5]/10" : "border-[#D6E4F7]"}`}
      >
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#EAF2FF] text-[#1670F5]"><FiMapPin size={18}/></span>
        <span className="min-w-0 flex-1">
          <span className="block font-inter text-[10px] font-bold uppercase tracking-[.13em] text-[#71819A]">Market region</span>
          <span className="mt-0.5 block truncate font-montserrat text-sm font-bold text-[#10234B]">{selectedLabel}</span>
        </span>
        <span className="rounded-lg bg-[#F1F6FD] px-2 py-1 font-inter text-[10px] font-bold tabular-nums text-[#526580]">{selectedCount}</span>
        <FiChevronDown size={16} className={`shrink-0 text-[#71819A] transition-transform ${open ? "rotate-180" : ""}`}/>
      </button>
      {open && (
        <div role="menu" aria-label="Market region options" className="absolute right-0 top-full z-40 mt-2 w-[min(90vw,540px)] rounded-2xl border border-[#D6E4F7] bg-white p-3 shadow-[0_20px_60px_rgba(9,47,88,0.18)] sm:p-4">
          <div className="mb-3 px-1">
            <p className="font-montserrat text-sm font-bold text-[#10234B]">Choose a region</p>
            <p className="mt-0.5 font-inter text-xs text-[#71819A]">Filter country markets by location.</p>
          </div>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {renderOption("all", "All regions", countries.length)}
            {regions.map((region) => renderOption(region, region, countries.filter((country) => country.region === region).length))}
          </div>
        </div>
      )}
    </div>
  );
}

function CountryAnalyticsDialog({ country, onClose, onEdit }: { country: AdminCountryMarket; onClose: () => void; onEdit: () => void }) {
  const revenue = Number(country.revenue) || 0;
  const customers = Number(country.customers) || 0;
  const target = Number(country.target_customers) || 0;
  const growth = Number(country.growth_rate) || 0;
  const customerProgress = target > 0 ? Math.min(100, (customers / target) * 100) : 0;

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[65] flex items-center justify-center bg-[#092F58]/55 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="market-analytics-title" className="w-full max-w-lg overflow-hidden rounded-3xl border border-[#D6E4F7] bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E6EEF9] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            {country.flag_image && <img src={resolveImageUrl(country.flag_image, siteUrl)} alt="" className="h-10 w-10 rounded-full object-cover shadow-sm ring-1 ring-black/5"/>}
            <div>
              <h2 id="market-analytics-title" className="font-montserrat text-lg font-bold text-[#10234B]">{canonicalName(country.name)}</h2>
              <p className="font-inter text-xs text-[#526580]">{country.region} · {country.country_code || "Calling code not set"} · Market snapshot</p>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close analytics" className="rounded-xl p-2 text-[#71819A] hover:bg-[#F1F6FD]"><FiX size={18}/></button>
        </div>
        <div className="grid grid-cols-2 gap-3 p-5 sm:p-6">
          <div className="rounded-2xl bg-[#F7FAFF] p-4"><p className="font-inter text-xs font-medium text-[#526580]">Revenue (USD)</p><p className="mt-2 font-montserrat text-xl font-bold text-[#10234B]">{fullUsdFormat.format(revenue)}</p></div>
          <div className="rounded-2xl bg-[#EAF2FF] p-4"><p className="font-inter text-xs font-medium text-[#526580]">Growth rate</p><p className={`mt-2 font-montserrat text-xl font-bold ${growth >= 0 ? "text-[#1670F5]" : "text-rose-600"}`}>{growth > 0 ? "+" : ""}{growth.toFixed(1).replace(/\.0$/, "")}%</p></div>
          <div className="col-span-2 rounded-2xl border border-[#D6E4F7] p-4">
            <div className="flex items-center justify-between font-inter text-xs"><span className="font-semibold text-[#10234B]">Customer target</span><span className="tabular-nums text-[#526580]">{numberFormat.format(customers)} / {numberFormat.format(target)}</span></div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#EAF2FF]"><div className="h-full rounded-full bg-[#1670F5]" style={{ width: `${customerProgress}%` }}/></div>
            <p className="mt-2 font-inter text-[11px] text-[#71819A]">{target ? `${Math.round(customerProgress)}% of target reached` : "No customer target set"}</p>
          </div>
          <div className="col-span-2 flex items-center justify-between rounded-2xl bg-[#F7FAFF] px-4 py-3 font-inter text-xs">
            <span className="text-[#526580]">Market status</span><span className="font-bold capitalize text-[#10234B]">{country.market_status}</span>
            <span className="text-[#526580]">Launched</span><span className="font-semibold text-[#10234B]">{country.market_launch_date || "Not set"}</span>
          </div>
        </div>
        <div className="flex justify-end gap-2 border-t border-[#E6EEF9] px-5 py-4 sm:px-6">
          <button type="button" onClick={onClose} className="rounded-xl border border-[#D6E4F7] px-4 py-2.5 font-inter text-sm font-semibold text-[#526580] hover:bg-[#F6FAFF]">Close</button>
          <button type="button" onClick={onEdit} className={homePrimaryButtonClass}>Edit market</button>
        </div>
      </section>
    </div>
  );
}

export default function AdminCountriesPage() {
  const { token } = useAdminAuth();
  const [countries, setCountries] = useState<AdminCountryMarket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminCountryMarket | null>(null);
  const [analyticsCountry, setAnalyticsCountry] = useState<AdminCountryMarket | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const regions = regionDefaults;

  const loadCountries = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const result = await listCountries(token);
      setCountries(result.data.map(normalizeCountryMarket));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load country markets.");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    listCountries(token)
      .then((result) => {
        if (cancelled) return;
        setCountries(result.data.map(normalizeCountryMarket));
      })
      .catch((cause) => { if (!cancelled) setError(cause instanceof Error ? cause.message : "Could not load country markets."); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [token]);

  const saveCountry = async (input: CountryMarketInput, id: number | null) => {
    if (!token) throw new Error("Your admin session has expired. Sign in again.");
    setError("");
    try {
      const result = id === null
        ? await createCountry(token, input)
        : await updateCountry(token, id, input);
      const country = normalizeCountryMarket(result.data);
      setCountries((current) => (
        id === null
          ? [...current, country]
          : current.map((item) => item.id === id ? country : item)
      ).sort((a, b) => a.sort_order - b.sort_order || a.id - b.id));
      setSelectedRegion(country.region);
      setNotice(id === null ? `${country.name} added to country markets.` : `${country.name} market updated.`);
      setAnalyticsCountry(null);
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : "Could not save this market.";
      setError(message);
      throw cause;
    }
  };

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
    setNotice("");
  };

  const openEdit = (country: AdminCountryMarket) => {
    setAnalyticsCountry(null);
    setEditing(country);
    setModalOpen(true);
    setNotice("");
  };

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setEditing(null);
  }, []);

  const removeCountry = async (country: AdminCountryMarket) => {
    if (!token || !window.confirm(`Delete ${canonicalName(country.name)} from country markets?`)) return;
    setError("");
    try {
      await deleteCountry(token, country.id);
      setCountries((current) => current.filter((entry) => entry.id !== country.id));
      setNotice(`${canonicalName(country.name)} market deleted.`);
      setAnalyticsCountry(null);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not delete this market.");
    }
  };

  const activityItems = countries.filter((country) => country.market_status === "planned" || country.market_status === "paused");
  const totalActive = countries.filter((country) => country.market_status === "active").length;
  const activeRegions = new Set(countries.filter((country) => country.market_status === "active").map((country) => country.region)).size;
  const statCards = [
    { value: numberFormat.format(totalActive), label: "Active countries", detail: `${countries.length} total markets`, Icon: FiGlobe, iconClass: "bg-[#DCE9FF] text-[#1670F5]" },
    { value: numberFormat.format(countries.length), label: "Total markets", detail: "Across all regions", Icon: FiFlag, iconClass: "bg-[#EAF2FF] text-[#092F58]" },
    { value: numberFormat.format(activeRegions), label: "Regions covered", detail: "With active markets", Icon: FiMap, iconClass: "bg-[#EAF2FF] text-[#1670F5]" },
  ];
  return (
    <div className="space-y-6 font-inter text-[#526580]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 font-playfair text-[11px] font-bold uppercase tracking-[.16em] text-[#092F58]">
            <span className="h-px w-8 bg-[#092F58]"/><span>Markets</span><span className="text-[#91A0B5]">/</span><span className="text-[#1670F5]">Performance</span>
          </div>
          <h1 className="font-montserrat text-[27px] font-bold tracking-tight text-[#10234B] sm:text-[32px]">Country Market</h1>
          <p className="mt-1.5 max-w-2xl font-inter text-sm leading-6 text-[#526580]">Manage and analyze your business performance across different countries.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#D6E4F7] bg-white px-3.5 font-inter text-sm font-semibold text-[#344968]">
            <FiCalendar size={15} className="text-[#71819A]"/>
            <span>Current snapshot</span>
          </div>
          <div className="relative">
            {notificationsOpen && (
              <div className="absolute right-0 top-full z-30 mt-2 w-[min(88vw,330px)] rounded-2xl border border-[#D6E4F7] bg-white p-4 shadow-2xl">
                <div className="flex items-center justify-between">
                  <h2 className="font-montserrat text-sm font-bold text-[#10234B]">Market notifications</h2>
                  <button type="button" onClick={() => setNotificationsOpen(false)} aria-label="Close notifications" className="rounded-lg p-1 text-[#71819A] hover:bg-[#F1F6FD]"><FiX size={15}/></button>
                </div>
                {activityItems.length ? (
                  <ul className="mt-3 divide-y divide-slate-100">
                    {activityItems.slice(0, 5).map((country) => (
                      <li key={country.id} className="flex items-center justify-between gap-3 py-2.5 text-xs">
                        <span className="truncate font-semibold text-[#10234B]">{canonicalName(country.name)}</span>
                        <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-bold capitalize ${country.market_status === "planned" ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-600"}`}>{country.market_status}</span>
                      </li>
                    ))}
                  </ul>
                ) : <p className="mt-3 rounded-xl bg-slate-50 px-3 py-4 text-xs text-slate-500">You’re all caught up. No planned or paused markets need attention.</p>}
              </div>
            )}
            <button type="button" onClick={() => setNotificationsOpen((open) => !open)} aria-label="Open market notifications" aria-expanded={notificationsOpen} className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D6E4F7] bg-white text-[#526580] transition hover:border-[#1670F5]/30 hover:bg-[#F6FAFF]">
              <FiBell size={17}/>
              {activityItems.length > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">{activityItems.length}</span>}
            </button>
          </div>
          <button type="button" onClick={() => void loadCountries()} disabled={loading} aria-label="Refresh country markets" className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D6E4F7] bg-white text-[#526580] transition hover:bg-[#F6FAFF] disabled:opacity-50"><FiRefreshCw size={16} className={loading ? "animate-spin" : ""}/></button>
          <button type="button" onClick={openAdd} className={homePrimaryButtonClass}><FiPlus size={16}/>Add Country Market</button>
        </div>
      </div>

      {(error || notice) && (
        <div role={error ? "alert" : "status"} className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${error ? "border-rose-200 bg-rose-50 text-rose-700" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`}>
          {error ? <FiAlertCircle size={17} className="mt-0.5 shrink-0"/> : <FiCheckCircle size={17} className="mt-0.5 shrink-0"/>}
          <span className="flex-1">{error || notice}</span>
          <button type="button" onClick={() => { setError(""); setNotice(""); }} aria-label="Dismiss message" className="rounded p-0.5 opacity-70 hover:opacity-100"><FiX size={15}/></button>
        </div>
      )}

      <section aria-label="Country market metrics" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {statCards.map((card) => <StatCard key={card.label} {...card}/>)}
      </section>

      <CountryMarketWorldMap countries={countries}/>

      <section aria-label="Filter markets by region" className="flex flex-col gap-4 rounded-2xl border border-[#D2E2F8] bg-[#F7FAFF] p-4 shadow-[0_12px_30px_rgba(9,47,88,0.05)] sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <h2 className="font-montserrat text-sm font-bold text-[#10234B]">Browse by region</h2>
          <p className="mt-0.5 font-inter text-xs text-[#526580]">Choose a region to focus the market list.</p>
        </div>
        <RegionFilterDropdown regions={regions} countries={countries} selectedRegion={selectedRegion} onChange={setSelectedRegion}/>
      </section>

      <CountryMarketTable
        countries={countries}
        selectedRegion={selectedRegion}
        loading={loading}
        onAnalytics={setAnalyticsCountry}
        onEdit={openEdit}
        onDelete={(country) => { void removeCountry(country); }}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 px-1 font-inter text-[11px] text-[#71819A]">
        <span>Revenue is stored as a USD equivalent and converted to each country’s currency and PKR using the latest available rates.</span>
        <span className="inline-flex items-center gap-1.5"><span className={`h-1.5 w-1.5 rounded-full ${loading ? "bg-amber-400" : error ? "bg-rose-400" : "bg-emerald-500"}`}/>{loading ? "Updating" : error ? "Needs attention" : "Market data connected"}</span>
      </div>

      <CountryMarketModal
        key={`${modalOpen}:${editing?.id ?? "new"}`}
        open={modalOpen}
        item={editing}
        countries={countries}
        regions={regions}
        defaultRegion={selectedRegion === "all" ? regionDefaults[0] : selectedRegion}
        onClose={closeModal}
        onSave={saveCountry}
      />

      {analyticsCountry && (
        <CountryAnalyticsDialog
          country={analyticsCountry}
          onClose={() => setAnalyticsCountry(null)}
          onEdit={() => openEdit(analyticsCountry)}
        />
      )}

    </div>
  );
}
