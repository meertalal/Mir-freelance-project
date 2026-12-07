import { useEffect, useState, type FormEvent } from "react";
import { LoaderCircle, Save, Settings2 } from "lucide-react";
import { ApiError } from "../api/client";
import {
  getPricingSettings,
  updatePricingSettings,
  type AdminPricingSettings,
  type PricingSettingsInput,
} from "../api/content";
import { useAdminAuth } from "../context/adminAuth";
import {
  feedbackCardClass,
  feedbackFieldClass,
  feedbackLabelClass,
  feedbackPrimaryButtonClass,
} from "../components/feedback/FeedbackUiPrimitives";
import AdminSelect from "../components/AdminSelect";

const defaultSettings: PricingSettingsInput = {
  default_currency: "USD",
  currency_format: "symbol",
  website_visible: true,
  hourly_visible: true,
  website_heading: "",
  website_description: "",
  hourly_heading: "",
  hourly_description: "",
  default_cta_label: "Get Started",
  default_cta_href: "/contact",
  disclaimer: "",
};

function toInput(settings: AdminPricingSettings): PricingSettingsInput {
  return {
    default_currency: settings.default_currency,
    currency_format: settings.currency_format,
    website_visible: settings.website_visible,
    hourly_visible: settings.hourly_visible,
    website_heading: settings.website_heading,
    website_description: settings.website_description,
    hourly_heading: settings.hourly_heading,
    hourly_description: settings.hourly_description,
    default_cta_label: settings.default_cta_label,
    default_cta_href: settings.default_cta_href,
    disclaimer: settings.disclaimer,
  };
}

export default function AdminPricingSettingsPage() {
  const { token } = useAdminAuth();
  const [form, setForm] = useState<PricingSettingsInput>(defaultSettings);
  const [loading, setLoading] = useState(Boolean(token));
  const [loaded, setLoaded] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    getPricingSettings(token)
      .then(({ data }) => {
        if (!cancelled) {
          setForm(toInput(data));
          setLoaded(true);
          setError("");
        }
      })
      .catch((cause: unknown) => {
        if (!cancelled) {
          setLoaded(false);
          setError(cause instanceof ApiError ? cause.message : "Could not load pricing settings.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [token, loadAttempt]);

  const setField = <K extends keyof PricingSettingsInput>(key: K, value: PricingSettingsInput[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!token || !loaded) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const { data } = await updatePricingSettings(token, form);
      setForm(toInput(data));
      setNotice("Pricing settings saved.");
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : "Could not save pricing settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="font-inter text-xs font-semibold uppercase tracking-[0.16em] text-[#2878D8]">Pricing Settings</p>
        <h1 className="mt-3 font-sora text-[2rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#102B50] sm:text-[2.375rem]">Pricing Settings</h1>
        <p className="mt-4 font-inter text-[15px] leading-7 text-[#64748B]">Control public pricing visibility, section copy and default display options.</p>
      </div>

      {notice && <p role="status" className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 font-inter text-sm text-emerald-700">{notice}</p>}
      {error && <p role="alert" className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 font-inter text-sm text-rose-700">{error}</p>}

      {loading ? (
        <div className={`${feedbackCardClass} px-6 py-12 text-center font-inter text-sm text-[#64748B]`}><LoaderCircle size={20} className="mx-auto mb-2 animate-spin text-[#2878D8]" />Loading pricing settingsâ€¦</div>
      ) : !loaded ? (
        <div className={`${feedbackCardClass} px-6 py-8 text-center`}>
          <p className="font-inter text-sm text-[#64748B]">Pricing settings could not be loaded. Saving is disabled until the existing settings are available.</p>
          <button type="button" onClick={() => { setError(""); setLoading(true); setLoadAttempt((attempt) => attempt + 1); }} className={`${feedbackPrimaryButtonClass} mt-4`}>Retry loading</button>
        </div>
      ) : (
        <form onSubmit={save} className="space-y-4">
          <section className={`${feedbackCardClass} p-5 sm:p-6`}>
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D7E3F2] bg-[#EAF2FF] text-[#2878D8]"><Settings2 size={18} /></span>
              <div><h2 className="font-sora text-base font-bold text-[#102B50]">Currency and visibility</h2><p className="mt-0.5 font-inter text-xs text-[#71819A]">Set the default for new plans and control which public pricing tabs are shown.</p></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label><span className={feedbackLabelClass}>Default currency *</span><input required minLength={3} maxLength={3} value={form.default_currency} onChange={(event) => setField("default_currency", event.target.value.toUpperCase())} className={feedbackFieldClass} placeholder="USD" /></label>
              <label><span className={feedbackLabelClass}>Currency formatting *</span><AdminSelect label="Currency formatting" value={form.currency_format} onChange={(value) => setField("currency_format", value as PricingSettingsInput["currency_format"])} options={[{ value: "symbol", label: "Currency symbol (e.g. $199)" }, { value: "code", label: "Currency code (e.g. USD 199)" }]} /></label>
              <label className="flex items-center gap-2 rounded-xl border border-[#E6EEF9] bg-[#FBFDFF] px-4 py-3 font-inter text-sm font-semibold text-[#344968]"><input type="checkbox" checked={form.website_visible} onChange={(event) => setField("website_visible", event.target.checked)} className="h-4 w-4 accent-[#2878D8]" />Show Website Pricing tab</label>
              <label className="flex items-center gap-2 rounded-xl border border-[#E6EEF9] bg-[#FBFDFF] px-4 py-3 font-inter text-sm font-semibold text-[#344968]"><input type="checkbox" checked={form.hourly_visible} onChange={(event) => setField("hourly_visible", event.target.checked)} className="h-4 w-4 accent-[#2878D8]" />Show Hourly Pricing tab</label>
            </div>
          </section>

          <section className={`${feedbackCardClass} p-5 sm:p-6`}>
            <h2 className="font-sora text-base font-bold text-[#102B50]">Public section headings</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label><span className={feedbackLabelClass}>Website section heading *</span><input required maxLength={180} value={form.website_heading} onChange={(event) => setField("website_heading", event.target.value)} className={feedbackFieldClass} /></label>
              <label><span className={feedbackLabelClass}>Hourly section heading *</span><input required maxLength={180} value={form.hourly_heading} onChange={(event) => setField("hourly_heading", event.target.value)} className={feedbackFieldClass} /></label>
              <label><span className={feedbackLabelClass}>Website description</span><textarea maxLength={1000} value={form.website_description} onChange={(event) => setField("website_description", event.target.value)} className={`${feedbackFieldClass} min-h-24 resize-none`} /></label>
              <label><span className={feedbackLabelClass}>Hourly description</span><textarea maxLength={1000} value={form.hourly_description} onChange={(event) => setField("hourly_description", event.target.value)} className={`${feedbackFieldClass} min-h-24 resize-none`} /></label>
            </div>
          </section>

          <section className={`${feedbackCardClass} p-5 sm:p-6`}>
            <h2 className="font-sora text-base font-bold text-[#102B50]">Default call to action and disclaimer</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label><span className={feedbackLabelClass}>Default button label *</span><input required maxLength={80} value={form.default_cta_label} onChange={(event) => setField("default_cta_label", event.target.value)} className={feedbackFieldClass} /></label>
              <label><span className={feedbackLabelClass}>Default button destination *</span><input required maxLength={255} value={form.default_cta_href} onChange={(event) => setField("default_cta_href", event.target.value)} className={feedbackFieldClass} placeholder="/contact" /></label>
              <label className="sm:col-span-2"><span className={feedbackLabelClass}>Optional public pricing disclaimer</span><textarea maxLength={2000} value={form.disclaimer} onChange={(event) => setField("disclaimer", event.target.value)} className={`${feedbackFieldClass} min-h-24 resize-none`} placeholder="Add any pricing notes or conditionsâ€¦" /></label>
            </div>
          </section>

          <div className="flex justify-end">
            <button type="submit" disabled={saving} className={feedbackPrimaryButtonClass}>{saving ? <LoaderCircle size={16} className="animate-spin" /> : <Save size={16} />}Save pricing settings</button>
          </div>
        </form>
      )}
    </div>
  );
}
