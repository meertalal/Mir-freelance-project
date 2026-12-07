import { createPortal } from "react-dom";
import { useEffect, useMemo, useRef, useState, type FormEvent, type MouseEvent as ReactMouseEvent } from "react";
import {
  ArrowDown,
  ArrowUp,
  BadgeCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Copy,
  Eye,
  FileEdit,
  Globe2,
  LoaderCircle,
  MoreVertical,
  Plus,
  RefreshCw,
  Search,
  Star,
  Tag,
  Trash2,
  X,
  Zap,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { ApiError } from "../api/client";
import {
  createPricingPlan,
  bulkSetPricingPublished,
  deletePricingPlan,
  listPricingPlans,
  updatePricingPlan,
  getPricingSettings,
  type AdminPricingPlan,
  type PricingFeature,
  type PricingPlanInput,
} from "../api/content";
import { useAdminAuth } from "../context/adminAuth";
import { listCountries, type AdminCountryMarket } from "../api/countries";
import { getCountryCurrency } from "../../countries/marketRegions";
import { FeedbackMetricCard, feedbackCardClass, feedbackFieldClass, feedbackLabelClass, feedbackPrimaryButtonClass, feedbackSecondaryButtonClass } from "../components/feedback/FeedbackUiPrimitives";
import AdminSelect from "../components/AdminSelect";
import PricingCard from "../../pricing/components/PricingCard";

const PAGE_SIZE = 8;
type PlanCategory = "website" | "hourly";
type StatusFilter = "all" | "published" | "draft" | "active" | "inactive";
type SortKey = "name" | "price" | "features" | "updated";

const emptyForm = (serviceType: PlanCategory): PricingPlanInput => ({
  plan_key: "",
  service_type: serviceType,
  name: "",
  description: "",
  details: "",
  price: 0,
  currency: "USD",
  original_price: null,
  price_label: "",
  price_interval: serviceType === "hourly" ? "/ hour" : "/ month",
  alternate_price: "",
  badge: "",
  icon: "zap",
  features_heading: "Plan includes:",
  features: [],
  min_billable_hours: null,
  estimated_hours: null,
  cta_label: "Get Started",
  cta_href: "/contact",
  featured: false,
  sort_order: 0,
  is_published: false,
  is_active: true,
});

function toInput(plan: AdminPricingPlan): PricingPlanInput {
  return {
    plan_key: plan.plan_key,
    service_type: plan.service_type,
    name: plan.name,
    description: plan.description,
    details: plan.details,
    price: plan.price,
    currency: plan.currency,
    original_price: plan.original_price,
    price_label: plan.price_label,
    price_interval: plan.price_interval,
    alternate_price: plan.alternate_price,
    badge: plan.badge,
    icon: plan.icon,
    features_heading: plan.features_heading,
    features: plan.features.map((feature, index) => ({
      ...feature,
      sort_order: feature.sort_order ?? index,
    })),
    min_billable_hours: plan.min_billable_hours,
    estimated_hours: plan.estimated_hours,
    cta_label: plan.cta_label,
    cta_href: plan.cta_href,
    featured: plan.featured,
    sort_order: plan.sort_order,
    is_published: plan.is_published,
    is_active: plan.is_active,
  };
}

function amount(value: number, currency: string) {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: Number.isInteger(value) ? 0 : 2,
    }).format(value);
  } catch {
    return `${currency} ${value.toLocaleString("en-US")}`;
  }
}

function currencySymbol(currency: string) {
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency }).formatToParts(0)
      .find((part) => part.type === "currency")?.value ?? currency;
  } catch {
    return currency;
  }
}

function updatedDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "â€”"
    : new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(date);
}

function planToCard(plan: AdminPricingPlan) {
  return {
    id: plan.plan_key,
    serviceType: plan.service_type,
    name: plan.name,
    description: plan.description,
    price: plan.price,
    currency: plan.currency,
    priceLabel: plan.price_label || undefined,
    originalPrice: plan.original_price ?? undefined,
    priceInterval: plan.price_interval,
    alternatePrice: plan.alternate_price || undefined,
    badge: plan.badge || undefined,
    featuresHeading: plan.features_heading,
    features: plan.features.filter((feature) => feature.is_enabled).map((feature) => feature.text),
    icon: plan.icon,
    minBillableHours: plan.min_billable_hours ?? undefined,
    estimatedHours: plan.estimated_hours ?? undefined,
    ctaLabel: plan.cta_label,
    ctaHref: plan.cta_href,
    featured: plan.featured,
  } as const;
}

function StatusPill({ children, tone }: { children: string; tone: "green" | "blue" | "slate" | "amber" }) {
  const styles = {
    green: "bg-[#EAF2FF] text-[#0B5BC4] ring-[#2B7CFF]/20",
    blue: "bg-[#EAF2FF] text-[#0B5BC4] ring-[#2B7CFF]/20",
    slate: "bg-slate-100 text-slate-600 ring-slate-500/10",
    amber: "bg-[#F1F6FD] text-[#526987] ring-[#CBD8E8]",
  };
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${styles[tone]}`}>{children}</span>;
}

export default function AdminPricingPage() {
  const { token } = useAdminAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const formRef = useRef<HTMLFormElement>(null);
  const category: PlanCategory | null = location.pathname.endsWith("/website")
    ? "website"
    : location.pathname.endsWith("/hourly")
      ? "hourly"
      : null;
  const activeTab = category ?? "website";
  const [items, setItems] = useState<AdminPricingPlan[]>([]);
  const [countryMarkets, setCountryMarkets] = useState<AdminCountryMarket[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [planDefaults, setPlanDefaults] = useState({ label: "Get Started", href: "/contact", currency: "USD" });
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [badgeFilter, setBadgeFilter] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [ascending, setAscending] = useState(true);
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(() => new Set());
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<PricingPlanInput>(emptyForm("website"));
  const [saving, setSaving] = useState(false);
  const [workingId, setWorkingId] = useState<number | null>(null);
  const [bulkWorking, setBulkWorking] = useState(false);
  const [previewPlan, setPreviewPlan] = useState<AdminPricingPlan | null>(null);
  const [openMenu, setOpenMenu] = useState<{ id: number; top: number; left: number } | null>(null);

  const refreshPlans = async () => {
    if (!token) return;
    setRefreshing(true);
    setError("");
    try {
      const [result, settings] = await Promise.all([
        listPricingPlans(token),
        getPricingSettings(token),
      ]);
      setItems(result.data);
      setPlanDefaults({
        label: settings.data.default_cta_label,
        href: settings.data.default_cta_href,
        currency: settings.data.default_currency,
      });
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : "Could not load pricing plans.");
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (!token) return;
    let active = true;
    Promise.all([listPricingPlans(token), getPricingSettings(token)])
      .then(([result, settings]) => {
        if (!active) return;
        setItems(result.data);
        setPlanDefaults({
          label: settings.data.default_cta_label,
          href: settings.data.default_cta_href,
          currency: settings.data.default_currency,
        });
        setError("");
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof ApiError ? cause.message : "Could not load pricing plans.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token]);

  useEffect(() => {
    if (!token) return;
    let active = true;
    const refreshMarkets = () => listCountries(token)
      .then(({ data }) => {
        if (active) setCountryMarkets(data);
      })
      .catch(() => undefined);
    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") void refreshMarkets();
    };
    void refreshMarkets();
    window.addEventListener("focus", refreshWhenVisible);
    document.addEventListener("visibilitychange", refreshWhenVisible);
    return () => {
      active = false;
      window.removeEventListener("focus", refreshWhenVisible);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, [token]);

  const websitePlans = items.filter((plan) => plan.service_type === "website");
  const hourlyPlans = items.filter((plan) => plan.service_type === "hourly");
  const sourcePlans = category === "website" ? websitePlans : category === "hourly" ? hourlyPlans : items;
  const filteredPlans = useMemo(() => sourcePlans
    .filter((plan) => {
      if (status === "published") return plan.is_published;
      if (status === "draft") return !plan.is_published;
      if (status === "active") return plan.is_active;
      if (status === "inactive") return !plan.is_active;
      return true;
    })
    .filter((plan) => badgeFilter === "all" || (badgeFilter === "with" ? Boolean(plan.badge) : !plan.badge))
    .filter((plan) => {
      const needle = search.trim().toLowerCase();
      if (!needle) return true;
      return [
        plan.name,
        plan.plan_key,
        plan.description,
        plan.badge,
        ...plan.features.map((feature) => feature.text),
      ].some((value) => value.toLowerCase().includes(needle));
    })
    .sort((left, right) => {
      const comparison = sortKey === "price"
        ? left.price - right.price
        : sortKey === "features"
          ? left.features.filter((feature) => feature.is_enabled).length - right.features.filter((feature) => feature.is_enabled).length
          : sortKey === "updated"
            ? new Date(left.updated_at).getTime() - new Date(right.updated_at).getTime()
            : left.name.localeCompare(right.name);
      return comparison === 0 ? left.sort_order - right.sort_order : ascending ? comparison : -comparison;
    }), [ascending, badgeFilter, search, sourcePlans, sortKey, status]);
  const pageCount = Math.max(1, Math.ceil(filteredPlans.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageItems = filteredPlans.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const allCurrentPageSelected = pageItems.length > 0 && pageItems.every((plan) => selectedIds.has(plan.id));
  const activeSelected = filteredPlans.filter((plan) => selectedIds.has(plan.id));
  const marketCurrencyOptions = useMemo(() => {
    const countriesByCurrency = new Map<string, Set<string>>();
    for (const market of countryMarkets) {
      const savedCurrency = market.currency?.trim().toUpperCase() ?? "";
      const mappedCurrency = getCountryCurrency(market.name);
      const currency = ((!savedCurrency || savedCurrency === "USD") && mappedCurrency
        ? mappedCurrency
        : savedCurrency || "USD").toUpperCase();
      const names = countriesByCurrency.get(currency) ?? new Set<string>();
      names.add(market.name);
      countriesByCurrency.set(currency, names);
    }
    if (form.currency && !countriesByCurrency.has(form.currency)) {
      countriesByCurrency.set(form.currency, new Set());
    }
    return [...countriesByCurrency.entries()]
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([currency, countries]) => ({
        value: currency,
        label: `${currencySymbol(currency)} ${currency}${countries.size ? ` Â· ${[...countries].join(", ")}` : ""}`,
      }));
  }, [countryMarkets, form.currency]);

  const setField = <K extends keyof PricingPlanInput>(key: K, value: PricingPlanInput[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const openCreate = (type: PlanCategory = activeTab) => {
    setEditingId(null);
    setForm({
      ...emptyForm(type),
      cta_label: planDefaults.label,
      cta_href: planDefaults.href,
      currency: planDefaults.currency,
      sort_order: Math.max(0, ...items.map((plan) => plan.sort_order)) + 10,
    });
    setFormOpen(true);
    setError("");
    setNotice("");
  };

  const openEdit = (plan: AdminPricingPlan) => {
    setEditingId(plan.id);
    setForm(toInput(plan));
    setFormOpen(true);
    setError("");
    setNotice("");
    setOpenMenu(null);
  };

  const savePlan = async (published: boolean) => {
    if (!token || !formRef.current?.reportValidity()) return;
    setSaving(true);
    setError("");
    setNotice("");
    const input = {
      ...form,
      is_published: published,
      features: form.features.map((feature, index) => ({ ...feature, sort_order: index })),
    };
    try {
      if (editingId === null) {
        const result = await createPricingPlan(token, input);
        setItems((current) => [...current, result.data].sort((a, b) => a.sort_order - b.sort_order));
        setNotice(published ? "Pricing plan published." : "Pricing plan saved as a draft.");
      } else {
        const result = await updatePricingPlan(token, editingId, input);
        setItems((current) => current.map((plan) => plan.id === editingId ? result.data : plan));
        setNotice(published ? "Pricing plan updated and published." : "Pricing plan saved as a draft.");
      }
      setFormOpen(false);
      setEditingId(null);
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : "Could not save the pricing plan.");
    } finally {
      setSaving(false);
    }
  };

  const updateOne = async (plan: AdminPricingPlan, change: Partial<PricingPlanInput>, success: string) => {
    if (!token) return;
    setWorkingId(plan.id);
    setError("");
    setNotice("");
    try {
      const result = await updatePricingPlan(token, plan.id, { ...toInput(plan), ...change });
      setItems((current) => current.map((item) => item.id === plan.id ? result.data : item));
      setNotice(success);
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : "Could not update the pricing plan.");
    } finally {
      setWorkingId(null);
      setOpenMenu(null);
    }
  };

  const deletePlan = async (plan: AdminPricingPlan) => {
    if (!token || !window.confirm(`Delete "${plan.name}"? This cannot be undone.`)) return;
    setWorkingId(plan.id);
    setError("");
    setNotice("");
    try {
      await deletePricingPlan(token, plan.id);
      setItems((current) => current.filter((item) => item.id !== plan.id));
      setSelectedIds((current) => {
        const next = new Set(current);
        next.delete(plan.id);
        return next;
      });
      setNotice("Pricing plan deleted.");
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : "Could not delete the pricing plan.");
    } finally {
      setWorkingId(null);
      setOpenMenu(null);
    }
  };

  const duplicatePlan = (plan: AdminPricingPlan) => {
    const next = toInput(plan);
    next.plan_key = "";
    next.name = `${plan.name} Copy`;
    next.is_published = false;
    next.sort_order = Math.max(0, ...items.map((item) => item.sort_order)) + 10;
    setEditingId(null);
    setForm(next);
    setFormOpen(true);
    setError("");
    setNotice("");
    setOpenMenu(null);
  };

  const toggleMenu = (event: ReactMouseEvent<HTMLButtonElement>, id: number) => {
    if (openMenu?.id === id) {
      setOpenMenu(null);
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const width = 176;
    const height = 220;
    setOpenMenu({
      id,
      left: Math.max(8, Math.min(rect.right - width, window.innerWidth - width - 8)),
      top: rect.bottom + height + 8 < window.innerHeight ? rect.bottom + 4 : Math.max(8, rect.top - height - 4),
    });
  };

  const toggleSelected = (id: number, checked: boolean) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const selectCurrentPage = (checked: boolean) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      pageItems.forEach((plan) => checked ? next.add(plan.id) : next.delete(plan.id));
      return next;
    });
  };

  const changeCategory = (path: string) => {
    setPage(1);
    setSelectedIds(new Set());
    navigate(path);
  };

  const bulkSetPublished = async (published: boolean) => {
    if (!token || activeSelected.length === 0) return;
    setBulkWorking(true);
    setError("");
    setNotice("");
    try {
      const { data } = await bulkSetPricingPublished(token, activeSelected.map((plan) => plan.id), published);
      setItems((current) => current.map((plan) => data.find((updated) => updated.id === plan.id) ?? plan));
      setNotice(`${data.length} plan${data.length === 1 ? "" : "s"} ${published ? "published" : "saved as draft"}.`);
      setSelectedIds(new Set());
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : "Could not update the selected pricing plans.");
    } finally {
      setBulkWorking(false);
    }
  };

  const updateFeature = (index: number, patch: Partial<PricingFeature>) => {
    setField("features", form.features.map((feature, featureIndex) =>
      featureIndex === index ? { ...feature, ...patch } : feature,
    ));
  };

  const moveFeature = (index: number, offset: -1 | 1) => {
    const next = [...form.features];
    const targetIndex = index + offset;
    if (targetIndex < 0 || targetIndex >= next.length) return;
    [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
    setField("features", next.map((feature, sort_order) => ({ ...feature, sort_order })));
  };

  const removeFeature = (index: number) => {
    setField("features", form.features.filter((_, featureIndex) => featureIndex !== index)
      .map((feature, sort_order) => ({ ...feature, sort_order })));
  };

  const selectedMenuPlan = openMenu ? items.find((plan) => plan.id === openMenu.id) ?? null : null;
  const pageHeading = category === "website" ? "Website Pricing" : category === "hourly" ? "Hourly Pricing" : "Pricing Management";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-inter text-xs font-semibold uppercase tracking-[0.16em] text-[#2878D8]">
            {category === "website" ? "Website Pricing" : category === "hourly" ? "Hourly Pricing" : "Pricing Management"}
          </p>
          <h1 className="mt-3 font-sora text-[2rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#102B50] sm:text-[2.375rem]">{pageHeading}</h1>
          <p className="mt-4 font-inter text-[15px] leading-7 text-[#64748B]">Manage website packages and hourly service pricing for your public website.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => void refreshPlans()} disabled={refreshing} className={feedbackSecondaryButtonClass}>
            <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />Refresh
          </button>
          <button type="button" onClick={() => openCreate()} className={feedbackPrimaryButtonClass}>
            <Plus size={16} />Add Pricing Plan
          </button>
        </div>
      </div>

      {notice && <p role="status" className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 font-inter text-sm text-emerald-700">{notice}</p>}
      {error && <p role="alert" className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 font-inter text-sm text-rose-700">{error}</p>}

      <section aria-label="Pricing statistics" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="overflow-x-auto">
        <FeedbackMetricCard label="Website packages" value={websitePlans.length.toLocaleString()} detail={`${websitePlans.filter((plan) => plan.is_active).length} active packages`} tone="bg-[#DCE9FF] text-[#2878D8]" icon={<Globe2 size={20} />} />
        <FeedbackMetricCard label="Hourly plans" value={hourlyPlans.length.toLocaleString()} detail={`${hourlyPlans.filter((plan) => plan.is_active).length} active hourly plans`} tone="bg-[#EAF2FF] text-[#2878D8]" icon={<Clock3 size={20} />} />
        <FeedbackMetricCard label="Published plans" value={items.filter((plan) => plan.is_published).length.toLocaleString()} detail="Visible publication status" tone="bg-[#EAF2FF] text-[#2878D8]" icon={<BadgeCheck size={20} />} />
        <FeedbackMetricCard label="Draft plans" value={items.filter((plan) => !plan.is_published).length.toLocaleString()} detail="Not published to the website" tone="bg-amber-50 text-amber-700" icon={<FileEdit size={20} />} />
      </section>

      <section className={`${feedbackCardClass} overflow-hidden`}>
        <div className="overflow-x-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6EEF9] px-4 py-4 sm:px-6">
          <div>
            <h2 className="font-sora text-base font-bold text-[#102B50]">Pricing plans</h2>
            <p className="mt-1 font-inter text-xs text-[#64748B]">Filter, publish and manage plans displayed on the public Pricing page.</p>
          </div>
          <div className="flex rounded-full bg-[#F1F6FD] p-1" role="tablist" aria-label="Pricing plan category">
            {([
              ["website", "Website Pricing", websitePlans.length, "/admin/pricing/website"],
              ["hourly", "Hourly Pricing", hourlyPlans.length, "/admin/pricing/hourly"],
            ] as const).map(([type, label, count, path]) => (
              <button
                key={type}
                type="button"
                role="tab"
                aria-selected={activeTab === type}
                onClick={() => changeCategory(path)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-full px-3 font-inter text-xs font-semibold transition sm:px-4 sm:text-sm ${activeTab === type ? "bg-[#102B50] text-white shadow-sm" : "text-[#64748B] hover:text-[#2878D8]"}`}
              >
                {type === "website" ? <Globe2 size={15} /> : <Clock3 size={15} />}
                {label}
                <span className={`rounded-full px-2 py-0.5 text-[10px] ${activeTab === type ? "bg-white/15 text-white" : "bg-white text-[#64748B]"}`}>{count}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b border-[#E6EEF9] bg-[#FBFDFF] px-4 py-3 sm:px-6">
          <label className="relative min-w-[180px] flex-1 sm:max-w-xs">
            <span className="sr-only">Search pricing plans</span>
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#2878D8]" />
            <input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); setSelectedIds(new Set()); }} placeholder="Search plansâ€¦" className="h-11 w-full rounded-xl border border-[#E1EAF6] bg-white pl-9 pr-3 font-inter text-sm text-[#102B50] outline-none transition placeholder:text-[#91A0B5] focus:border-[#2878D8] focus:ring-4 focus:ring-[#2878D8]/10" />
          </label>
          <AdminSelect surface="toolbar" label="Filter by status" value={status} onChange={(value) => { setStatus(value as StatusFilter); setPage(1); setSelectedIds(new Set()); }} className="w-[150px]" options={[{ value: "all", label: "All status" }, { value: "published", label: "Published" }, { value: "draft", label: "Draft" }, { value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }]} />
          <AdminSelect surface="toolbar" label="Filter by badge" value={badgeFilter} onChange={(value) => { setBadgeFilter(value); setPage(1); setSelectedIds(new Set()); }} className="w-[150px]" options={[{ value: "all", label: "All badges" }, { value: "with", label: "Has badge" }, { value: "without", label: "No badge" }]} />
          <AdminSelect surface="toolbar" label="Sort pricing plans" value={sortKey} onChange={(value) => setSortKey(value as SortKey)} className="w-[170px]" options={[{ value: "name", label: "Sort: name" }, { value: "price", label: "Sort: price" }, { value: "features", label: "Sort: features" }, { value: "updated", label: "Sort: updated" }]} />
          <button type="button" onClick={() => setAscending((current) => !current)} aria-label={ascending ? "Sort descending" : "Sort ascending"} className="inline-flex size-12 items-center justify-center rounded-full border border-[#E1EAF6] bg-white text-[#2878D8] shadow-[0_8px_24px_rgba(15,48,91,0.06)] hover:border-[#B8D3F6]">
            {ascending ? <ArrowUp size={15} /> : <ArrowDown size={15} />}
          </button>
        </div>

        {activeSelected.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-b border-[#DCE9FF] bg-[#EAF2FF] px-4 py-3 sm:px-6">
            <span className="mr-1 font-inter text-xs font-bold text-[#102B50]">{activeSelected.length} selected</span>
            <button type="button" disabled={bulkWorking} onClick={() => void bulkSetPublished(true)} className="rounded-full bg-[#102B50] px-4 py-1.5 font-inter text-xs font-semibold text-white transition hover:bg-[#2878D8] disabled:opacity-50">Publish</button>
            <button type="button" disabled={bulkWorking} onClick={() => void bulkSetPublished(false)} className="rounded-full border border-[#E1EAF6] bg-white px-4 py-1.5 font-inter text-xs font-semibold text-[#102B50] disabled:opacity-50">Save as draft</button>
            <button type="button" onClick={() => setSelectedIds(new Set())} className="ml-auto inline-flex items-center gap-1 font-inter text-xs font-semibold text-[#64748B]"><X size={14} />Clear selection</button>
          </div>
        )}

        {loading ? (
          <div aria-busy="true" className="px-6 py-12 text-center font-inter text-sm text-[#64748B]"><LoaderCircle size={20} className="mx-auto mb-2 animate-spin text-[#2878D8]" />Loading pricing plansâ€¦</div>
        ) : filteredPlans.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF2FF] text-[#2878D8]"><Tag size={22} /></span>
            <p className="mt-3.5 font-sora text-sm font-bold text-[#102B50]">{items.length ? "No pricing plans match these filters." : "No pricing plans yet."}</p>
            <p className="mt-1 font-inter text-sm text-[#64748B]">Add a plan or adjust your search and filters.</p>
            <button type="button" onClick={() => openCreate(activeTab)} className={`${feedbackPrimaryButtonClass} mt-4`}><Plus size={15} />Add Pricing Plan</button>
          </div>
        ) : (
          <>
            <div>
              <table className="w-full min-w-[760px] border-collapse text-left">
                  <thead className="bg-[#F7FAFF] font-inter text-[11px] uppercase tracking-wide">
                <thead className="bg-[#F7FAFF] font-inter text-[11px] uppercase tracking-wide">
                  <tr className="border-b border-[#E6EEF9]">
                    <th className="w-12 px-5 py-3.5"><input type="checkbox" aria-label="Select all plans on this page" checked={allCurrentPageSelected} onChange={(event) => selectCurrentPage(event.target.checked)} className="h-4 w-4 rounded border-[#B9CBE0] accent-[#2878D8]" /></th>
                    <th className="px-4 py-3.5 font-bold text-[#64748B]">Plan</th>
                    <th className="px-4 py-3.5 font-bold text-[#64748B]">Price</th>
                    {category === "hourly" && <th className="px-4 py-3.5 font-bold text-[#64748B]">Currency</th>}
                    <th className="px-4 py-3.5 font-bold text-[#64748B]">Billing interval</th>
                    <th className="px-4 py-3.5 font-bold text-[#64748B]">Status</th>
                    <th className="px-4 py-3.5 font-bold text-[#64748B]">Updated</th>
                    <th className="w-16 px-5 py-3.5 text-right font-bold text-[#64748B]"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6EEF9] text-sm">
                  {pageItems.map((plan) => (
                    <tr key={plan.id} className={`group transition hover:bg-[#F6FAFF] ${selectedIds.has(plan.id) ? "bg-[#EAF2FF]/45" : "bg-white"}`}>
                      <td className="px-5 py-3.5">
                        <input type="checkbox" aria-label={`Select ${plan.name}`} checked={selectedIds.has(plan.id)} onChange={(event) => toggleSelected(plan.id, event.target.checked)} className="h-4 w-4 rounded border-[#B9CBE0] accent-[#2878D8]" />
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-inter font-semibold text-[#102B50]">{plan.name}</p>
                        <p className="mt-0.5 font-mono text-[11px] text-[#71819A]">{plan.plan_key}</p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 font-inter font-semibold tabular-nums text-[#102B50]">
                        {plan.price_label || amount(plan.price, plan.currency)}
                        {plan.original_price !== null && plan.original_price > plan.price && <s className="ml-1.5 text-xs font-normal text-[#91A0B5]">{amount(plan.original_price, plan.currency)}</s>}
                      </td>
                      {category === "hourly" && <td className="px-4 py-3.5 font-inter text-xs font-semibold text-[#102B50]">{plan.currency}</td>}
                      <td className="whitespace-nowrap px-4 py-3.5 font-inter text-xs text-[#64748B]">{plan.price_interval}</td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-wrap gap-1.5">
                          <StatusPill tone={plan.is_published ? "green" : "slate"}>{plan.is_published ? "Published" : "Draft"}</StatusPill>
                          <StatusPill tone={plan.is_active ? "blue" : "amber"}>{plan.is_active ? "Active" : "Inactive"}</StatusPill>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 font-inter text-xs text-[#71819A]">{updatedDate(plan.updated_at)}</td>
                      <td className="px-5 py-3.5 text-right">
                        <button type="button" onClick={(event) => toggleMenu(event, plan.id)} aria-label={`Actions for ${plan.name}`} aria-expanded={openMenu?.id === plan.id} className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6FAFF] text-[#64748B] transition hover:bg-[#EAF2FF] hover:text-[#2878D8]"><MoreVertical size={17} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EEF9] px-4 py-3.5 sm:px-6">
              <p className="font-inter text-xs text-[#71819A]">
                Showing {filteredPlans.length ? (currentPage - 1) * PAGE_SIZE + 1 : 0}â€“{Math.min(currentPage * PAGE_SIZE, filteredPlans.length)} of {filteredPlans.length} plans
              </p>
              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={currentPage === 1} aria-label="Previous page" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E1EAF6] bg-white text-[#2878D8] disabled:opacity-40"><ChevronLeft size={16} /></button>
                <span className="min-w-16 text-center font-inter text-xs font-semibold text-[#64748B]">Page {currentPage} of {pageCount}</span>
                <button type="button" onClick={() => setPage((current) => Math.min(pageCount, current + 1))} disabled={currentPage === pageCount} aria-label="Next page" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E1EAF6] bg-white text-[#2878D8] disabled:opacity-40"><ChevronRight size={16} /></button>
              </div>
            </div>
          </>
        )}
        </div>
      </section>

      {openMenu && selectedMenuPlan && createPortal(
        <>
          <button type="button" aria-label="Close pricing plan actions" className="fixed inset-0 z-[60] cursor-default" onClick={() => setOpenMenu(null)} />
          <div role="menu" aria-label={`Actions for ${selectedMenuPlan.name}`} className="fixed z-[70] w-44 rounded-xl border border-[#E1EAF6] bg-white p-1.5 shadow-[0_16px_44px_rgba(9,47,88,0.18)]" style={{ top: openMenu.top, left: openMenu.left }}>
            <button type="button" role="menuitem" onClick={() => { setPreviewPlan(selectedMenuPlan); setOpenMenu(null); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-inter text-xs font-semibold text-[#344968] hover:bg-[#F6FAFF]"><Eye size={14} />View details</button>
            <button type="button" role="menuitem" onClick={() => openEdit(selectedMenuPlan)} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-inter text-xs font-semibold text-[#344968] hover:bg-[#F6FAFF]"><FileEdit size={14} />Edit plan</button>
            <button type="button" role="menuitem" onClick={() => duplicatePlan(selectedMenuPlan)} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-inter text-xs font-semibold text-[#344968] hover:bg-[#F6FAFF]"><Copy size={14} />Duplicate</button>
            <button type="button" role="menuitem" onClick={() => void updateOne(selectedMenuPlan, { is_published: !selectedMenuPlan.is_published }, selectedMenuPlan.is_published ? "Plan moved to draft." : "Plan published.")} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-inter text-xs font-semibold text-[#344968] hover:bg-[#F6FAFF]"><Check size={14} />{selectedMenuPlan.is_published ? "Unpublish" : "Publish"}</button>
            <button type="button" role="menuitem" onClick={() => void updateOne(selectedMenuPlan, { is_active: !selectedMenuPlan.is_active }, selectedMenuPlan.is_active ? "Plan deactivated." : "Plan activated.")} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-inter text-xs font-semibold text-[#344968] hover:bg-[#F6FAFF]"><Zap size={14} />{selectedMenuPlan.is_active ? "Deactivate" : "Activate"}</button>
            <button type="button" role="menuitem" onClick={() => void deletePlan(selectedMenuPlan)} disabled={workingId === selectedMenuPlan.id} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-inter text-xs font-semibold text-rose-600 hover:bg-rose-50"><Trash2 size={14} />Delete plan</button>
          </div>
        </>,
        document.body,
      )}

      {formOpen && createPortal(
        <div className="fixed inset-0 z-[80] overflow-y-auto bg-[#102B50]/55 p-3 backdrop-blur-sm sm:p-5" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) setFormOpen(false); }}>
          <div className="flex min-h-full items-center justify-center">
          <section role="dialog" aria-modal="true" aria-labelledby="pricing-plan-form-title" className="my-auto w-full max-w-4xl rounded-3xl border border-[#E1EAF6] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E6EEF9] px-5 py-4 sm:px-6">
              <div>
                <h2 id="pricing-plan-form-title" className="font-sora text-lg font-bold text-[#102B50]">{editingId === null ? "Add pricing plan" : "Edit pricing plan"}</h2>
                <p className="mt-0.5 font-inter text-xs text-[#71819A]">Set plan details, price, features and publication state.</p>
              </div>
              <button type="button" aria-label="Close pricing form" onClick={() => setFormOpen(false)} className="rounded-xl p-2 text-[#71819A] hover:bg-[#F1F6FD]"><X size={18} /></button>
            </div>
            <form ref={formRef} className="p-5 sm:p-6" onSubmit={(event: FormEvent<HTMLFormElement>) => event.preventDefault()}>
              {error && <p role="alert" className="mb-4 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 font-inter text-sm text-rose-700">{error}</p>}
              <fieldset className={`${feedbackCardClass} p-4 sm:p-5`}>
                <legend className="px-2 font-sora text-sm font-bold text-[#102B50]">1. Basic information</legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label><span className={feedbackLabelClass}>Plan name *</span><input required maxLength={120} value={form.name} onChange={(event) => setField("name", event.target.value)} className={feedbackFieldClass} /></label>
                  <label><span className={feedbackLabelClass}>Slug *</span><input value={form.plan_key} onChange={(event) => setField("plan_key", event.target.value)} placeholder="Generated from the name when empty" className={feedbackFieldClass} /></label>
                  <label><span className={feedbackLabelClass}>Pricing type *</span><AdminSelect label="Pricing type" value={form.service_type} onChange={(value) => setField("service_type", value as PlanCategory)} options={[{ value: "website", label: "Website Pricing" }, { value: "hourly", label: "Hourly Pricing" }]} /></label>
                  <label><span className={feedbackLabelClass}>Icon</span><AdminSelect label="Icon" value={form.icon} onChange={(value) => setField("icon", value)} options={["zap", "code2", "smartphone", "bot", "database", "palette", "cloud", "chart", "briefcase"].map((icon) => ({ value: icon, label: icon === "code2" ? "Code" : icon === "smartphone" ? "Mobile" : icon === "bot" ? "Bot" : icon === "database" ? "Database" : icon === "palette" ? "Design" : icon === "cloud" ? "Cloud" : icon === "chart" ? "Analytics" : icon === "briefcase" ? "Business" : "Zap" }))} /></label>
                  <label className="sm:col-span-2"><span className={feedbackLabelClass}>Short description *</span><textarea required maxLength={500} value={form.description} onChange={(event) => setField("description", event.target.value)} className={`${feedbackFieldClass} min-h-20 resize-none`} /></label>
                  <label className="sm:col-span-2"><span className={feedbackLabelClass}>Detailed description</span><textarea maxLength={5000} value={form.details} onChange={(event) => setField("details", event.target.value)} className={`${feedbackFieldClass} min-h-24 resize-none`} /></label>
                  <label><span className={feedbackLabelClass}>Display order</span><input type="number" min={0} max={100000} value={form.sort_order} onChange={(event) => setField("sort_order", Number(event.target.value))} className={feedbackFieldClass} /></label>
                </div>
              </fieldset>

              <fieldset className={`${feedbackCardClass} mt-4 p-4 sm:p-5`}>
                <legend className="px-2 font-sora text-sm font-bold text-[#102B50]">2. Pricing information</legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label><span className={feedbackLabelClass}>{form.service_type === "hourly" ? "Hourly rate *" : "Price *"}</span><span className="relative block"><span aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-inter text-sm font-semibold text-[#71819A]">{currencySymbol(form.currency)}</span><input required type="number" min={0} step="0.01" value={form.price} onChange={(event) => setField("price", Number(event.target.value))} className={`${feedbackFieldClass} pl-11`} /></span></label>
                  <label><span className={feedbackLabelClass}>Currency *</span><AdminSelect label="Currency" value={form.currency} onChange={(value) => setField("currency", value)} options={marketCurrencyOptions} /><span className="mt-1 block font-inter text-[11px] text-[#71819A]">Currencies configured in Country Markets.</span></label>
                  <label><span className={feedbackLabelClass}>Billing interval *</span><input required maxLength={40} value={form.price_interval} onChange={(event) => setField("price_interval", event.target.value)} className={feedbackFieldClass} placeholder={form.service_type === "hourly" ? "/ hour" : "/ month"} /></label>
                  <label><span className={feedbackLabelClass}>Original price (optional)</span><span className="relative block"><span aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-inter text-sm font-semibold text-[#71819A]">{currencySymbol(form.currency)}</span><input type="number" min={0} step="0.01" value={form.original_price ?? ""} onChange={(event) => setField("original_price", event.target.value === "" ? null : Number(event.target.value))} className={`${feedbackFieldClass} pl-11`} /></span></label>
                  <label className="sm:col-span-2"><span className={feedbackLabelClass}>Custom price label (optional)</span><input maxLength={40} value={form.price_label} onChange={(event) => setField("price_label", event.target.value)} className={feedbackFieldClass} placeholder="Example: $999+ or Contact us" /></label>
                  {form.service_type === "hourly" && <>
                    <label><span className={feedbackLabelClass}>Minimum billable hours (optional)</span><input type="number" min={1} max={10000} value={form.min_billable_hours ?? ""} onChange={(event) => setField("min_billable_hours", event.target.value === "" ? null : Number(event.target.value))} className={feedbackFieldClass} /></label>
                    <label><span className={feedbackLabelClass}>Estimated hours (optional)</span><input type="number" min={1} max={10000} value={form.estimated_hours ?? ""} onChange={(event) => setField("estimated_hours", event.target.value === "" ? null : Number(event.target.value))} className={feedbackFieldClass} /></label>
                  </>}
                </div>
              </fieldset>

              <fieldset className={`${feedbackCardClass} mt-4 p-4 sm:p-5`}>
                <legend className="px-2 font-sora text-sm font-bold text-[#102B50]">3. Features management</legend>
                <label className="mb-4 block"><span className={feedbackLabelClass}>Features heading</span><input maxLength={100} value={form.features_heading} onChange={(event) => setField("features_heading", event.target.value)} className={feedbackFieldClass} /></label>
                <div className="space-y-2">
                  {form.features.map((feature, index) => (
                    <div key={`${index}-${feature.sort_order}`} className="grid grid-cols-[auto_1fr_auto_auto_auto] items-center gap-2 rounded-xl border border-[#E6EEF9] bg-[#FBFDFF] p-2">
                      <span className="font-inter text-xs font-bold text-[#91A0B5]">{index + 1}</span>
                      <input aria-label={`Feature ${index + 1}`} maxLength={180} value={feature.text} onChange={(event) => updateFeature(index, { text: event.target.value })} className={`${feedbackFieldClass} min-h-10 py-2`} />
                      <label className="flex items-center gap-1 font-inter text-[11px] font-semibold text-[#64748B]"><input type="checkbox" checked={feature.is_enabled} onChange={(event) => updateFeature(index, { is_enabled: event.target.checked })} className="h-4 w-4 accent-[#2878D8]" />On</label>
                      <div className="flex">
                        <button type="button" aria-label={`Move feature ${index + 1} up`} disabled={index === 0} onClick={() => moveFeature(index, -1)} className="rounded-lg p-2 text-[#64748B] hover:bg-[#EAF2FF] disabled:opacity-30"><ArrowUp size={14} /></button>
                        <button type="button" aria-label={`Move feature ${index + 1} down`} disabled={index === form.features.length - 1} onClick={() => moveFeature(index, 1)} className="rounded-lg p-2 text-[#64748B] hover:bg-[#EAF2FF] disabled:opacity-30"><ArrowDown size={14} /></button>
                      </div>
                      <button type="button" aria-label={`Remove feature ${index + 1}`} onClick={() => removeFeature(index)} className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"><Trash2 size={14} /></button>
                    </div>
                  ))}
                </div>
                <button type="button" onClick={() => setField("features", [...form.features, { text: "", is_enabled: true, sort_order: form.features.length }])} className={`${feedbackSecondaryButtonClass} mt-3 min-h-9 px-3 text-xs`}><Plus size={14} />Add feature</button>
              </fieldset>

              <fieldset className={`${feedbackCardClass} mt-4 p-4 sm:p-5`}>
                <legend className="px-2 font-sora text-sm font-bold text-[#102B50]">4. Display and publication settings</legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label><span className={feedbackLabelClass}>Badge label</span><input maxLength={40} value={form.badge} onChange={(event) => setField("badge", event.target.value)} className={feedbackFieldClass} placeholder="Most Popular" /></label>
                  <label><span className={feedbackLabelClass}>CTA button text *</span><input required maxLength={80} value={form.cta_label} onChange={(event) => setField("cta_label", event.target.value)} className={feedbackFieldClass} /></label>
                  <label className="sm:col-span-2"><span className={feedbackLabelClass}>CTA destination *</span><input required maxLength={255} value={form.cta_href} onChange={(event) => setField("cta_href", event.target.value)} className={feedbackFieldClass} placeholder="/contact" /></label>
                  <label className="flex items-center gap-2 font-inter text-sm font-semibold text-[#344968]"><input type="checkbox" checked={form.featured} onChange={(event) => setField("featured", event.target.checked)} className="h-4 w-4 accent-[#2878D8]" /><Star size={15} className="text-amber-500" />Mark as popular</label>
                  <label className="flex items-center gap-2 font-inter text-sm font-semibold text-[#344968]"><input type="checkbox" checked={form.is_active} onChange={(event) => setField("is_active", event.target.checked)} className="h-4 w-4 accent-[#2878D8]" />Active plan</label>
                </div>
              </fieldset>
            </form>
            <div className="flex flex-wrap justify-end gap-2 border-t border-[#E6EEF9] px-5 py-4 sm:px-6">
              <button type="button" onClick={() => setFormOpen(false)} disabled={saving} className={feedbackSecondaryButtonClass}>Cancel</button>
              <button type="button" disabled={saving} onClick={() => void savePlan(false)} className={feedbackSecondaryButtonClass}>{saving && <LoaderCircle size={15} className="animate-spin" />}Save Draft</button>
              <button type="button" disabled={saving} onClick={() => void savePlan(true)} className={feedbackPrimaryButtonClass}>{saving && <LoaderCircle size={15} className="animate-spin" />}{editingId === null ? "Publish Plan" : "Update Plan"}</button>
            </div>
          </section>
          </div>
        </div>,
        document.body,
      )}

      {previewPlan && createPortal(
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#102B50]/55 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setPreviewPlan(null); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="pricing-preview-title" className="w-full max-w-2xl rounded-3xl border border-[#E1EAF6] bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <div><h2 id="pricing-preview-title" className="font-sora text-base font-bold text-[#102B50]">Pricing plan details</h2><p className="mt-0.5 font-inter text-xs text-[#71819A]">Public card preview and saved plan information.</p></div>
              <button type="button" aria-label="Close preview" onClick={() => setPreviewPlan(null)} className="rounded-xl p-2 text-[#71819A] hover:bg-[#F1F6FD]"><X size={18} /></button>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <PricingCard plan={planToCard(previewPlan)} />
              <dl className="grid content-start gap-3 rounded-2xl border border-[#E6EEF9] bg-[#F7FAFF] p-4 sm:grid-cols-2">
                <div><dt className="text-[11px] font-bold uppercase text-[#71819A]">Pricing type</dt><dd className="mt-1 text-sm font-semibold capitalize text-[#344968]">{previewPlan.service_type}</dd></div>
                <div><dt className="text-[11px] font-bold uppercase text-[#71819A]">Plan key</dt><dd className="mt-1 break-words font-mono text-xs text-[#344968]">{previewPlan.plan_key}</dd></div>
                <div><dt className="text-[11px] font-bold uppercase text-[#71819A]">Price</dt><dd className="mt-1 text-sm font-semibold text-[#344968]">{previewPlan.price_label || amount(previewPlan.price, previewPlan.currency)} {previewPlan.price_interval}</dd></div>
                {previewPlan.original_price !== null && <div><dt className="text-[11px] font-bold uppercase text-[#71819A]">Original price</dt><dd className="mt-1 text-sm text-[#344968]">{amount(previewPlan.original_price, previewPlan.currency)}</dd></div>}
                <div><dt className="text-[11px] font-bold uppercase text-[#71819A]">Status</dt><dd className="mt-1 text-sm text-[#344968]">{previewPlan.is_published ? "Published" : "Draft"} Â· {previewPlan.is_active ? "Active" : "Inactive"}</dd></div>
                <div><dt className="text-[11px] font-bold uppercase text-[#71819A]">Updated</dt><dd className="mt-1 text-sm text-[#344968]">{updatedDate(previewPlan.updated_at)}</dd></div>
                <div className="sm:col-span-2"><dt className="text-[11px] font-bold uppercase text-[#71819A]">Description</dt><dd className="mt-1 whitespace-pre-wrap text-sm leading-6 text-[#344968]">{previewPlan.description}</dd></div>
                <div className="sm:col-span-2"><dt className="text-[11px] font-bold uppercase text-[#71819A]">Additional details</dt><dd className="mt-1 whitespace-pre-wrap text-sm leading-6 text-[#344968]">{previewPlan.details || "â€”"}</dd></div>
                <div className="sm:col-span-2"><dt className="text-[11px] font-bold uppercase text-[#71819A]">Button</dt><dd className="mt-1 text-sm text-[#344968]">{previewPlan.cta_label} Â· {previewPlan.cta_href}</dd></div>
              </dl>
            </div>
          </section>
        </div>,
        document.body,
      )}
    </div>
  );
}
