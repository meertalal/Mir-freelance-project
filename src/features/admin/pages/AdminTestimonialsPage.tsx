import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { LoaderCircle, Plus, RefreshCw, Star } from "lucide-react";
import { useAdminAuth } from "../context/adminAuth";
import ImageUploadField from "../components/ImageUploadField";
import usePendingImageUploads from "../hooks/usePendingImageUploads";
import {
  createTestimonial,
  deleteTestimonial,
  listTestimonials,
  updateTestimonial,
  type AdminTestimonial,
  type TestimonialInput,
} from "../api/content";
import { ApiError } from "../api/client";
import { saveContentOrder } from "../api/tools";
import { resolveImageUrl } from "../../../utils/resolveImageUrl";
import { siteUrl } from "../../../data/seo.data";
import {
  adminFieldClass,
  adminLabelClass,
} from "../admin.styles";
import { FeedbackMetricCard, feedbackPrimaryButtonClass, feedbackSecondaryButtonClass } from "../components/feedback/FeedbackUiPrimitives";
import { ModuleActions, ModuleHeader, ModulePager, ModuleSearch, ModuleTable, ModuleTabs, PublishPill } from "../components/module/AdminListChrome";
import { formatUpdated, moduleCellClass, moduleHeadClass, moduleTableClass } from "../components/module/adminListUtils";
import ModuleDetailsModal, { type ModuleDetailItem } from "../components/module/ModuleDetailsModal";
import { usePublishFilter } from "../hooks/usePublishFilter";

const testimonialSearch = (item: AdminTestimonial) => `${item.author} ${item.company} ${item.quote}`;
const testimonialPublished = (item: AdminTestimonial) => item.is_published;

function TestimonialAvatar({ item }: { item: AdminTestimonial }) {
  const image = resolveImageUrl(item.avatar, siteUrl);
  return image ? (
    <img src={image} alt={`${item.author} avatar`} className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-[#EAF2FF]" />
  ) : (
    <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#EAF2FF] font-sora text-sm font-bold text-[#2878D8]">
      {item.author.trim().slice(0, 1).toUpperCase() || "?"}
    </span>
  );
}

const emptyForm: TestimonialInput = {
  author: "",
  role: "",
  company: "",
  quote: "",
  avatar: "",
  rating: 5,
  sort_order: 0,
  is_published: true,
};

function toInput(item: AdminTestimonial): TestimonialInput {
  return {
    author: item.author,
    role: item.role,
    company: item.company,
    quote: item.quote,
    avatar: item.avatar,
    rating: item.rating,
    sort_order: item.sort_order,
    is_published: item.is_published,
  };
}

export default function AdminTestimonialsPage() {
  const { token } = useAdminAuth();
  const [items, setItems] = useState<AdminTestimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [formGeneration, setFormGeneration] = useState(0);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<TestimonialInput>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [orderSaving, setOrderSaving] = useState(false);
  const [details, setDetails] = useState<ModuleDetailItem | null>(null);
  const { hasPending, onPendingChange } = usePendingImageUploads();
  const uploadContextId = `testimonial:${editingId ?? "new"}:${formGeneration}`;
  const imageUploadPending = hasPending(uploadContextId);

  useEffect(() => {
    if (!token) return;

    let cancelled = false;

    listTestimonials(token)
      .then((result) => {
        if (!cancelled) setItems(result.data);
      })
      .catch((cause) => {
        if (!cancelled) {
          setError(
            cause instanceof ApiError
              ? cause.message
              : "Could not load testimonials.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  const startCreate = () => {
    setFormGeneration((generation) => generation + 1);
    setEditingId(null);
    setForm(emptyForm);
    setFormOpen(true);
    setError("");
    setNotice("");
  };

  const startEdit = (item: AdminTestimonial) => {
    setFormGeneration((generation) => generation + 1);
    setEditingId(item.id);
    setForm(toInput(item));
    setFormOpen(true);
    setError("");
    setNotice("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!token) return;
    if (imageUploadPending) {
      setError("Wait for the image upload to finish before saving.");
      return;
    }

    setSaving(true);
    setError("");
    setNotice("");

    try {
      if (editingId === null) {
        const result = await createTestimonial(token, form);
        setItems((current) => [...current, result.data]);
        setNotice("Testimonial added.");
      } else {
        const result = await updateTestimonial(token, editingId, form);
        setItems((current) =>
          current.map((item) => (item.id === editingId ? result.data : item)),
        );
        setNotice("Testimonial saved.");
      }

      setFormOpen(false);
      setForm(emptyForm);
      setEditingId(null);
    } catch (cause) {
      setError(
        cause instanceof ApiError ? cause.message : "Could not save the testimonial.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: AdminTestimonial) => {
    if (!token) return;
    if (!window.confirm(`Delete the testimonial from ${item.author}?`)) return;

    setError("");
    setNotice("");

    try {
      await deleteTestimonial(token, item.id);
      setItems((current) => current.filter((entry) => entry.id !== item.id));
      setNotice("Testimonial deleted.");
    } catch (cause) {
      setError(
        cause instanceof ApiError
          ? cause.message
          : "Could not delete the testimonial.",
      );
    }
  };

  const saveOrder = async () => {
    if (!token) return;
    setOrderSaving(true);
    try { await saveContentOrder(token, "testimonials", items.map((item) => item.id)); setNotice("Testimonial order saved."); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Could not save testimonial order."); }
    finally { setOrderSaving(false); }
  };

  const { tab, setTab, query, setQuery, setPage, publishedCount, filtered, view } = usePublishFilter(items, testimonialSearch, testimonialPublished);
  const average = items.length ? (items.reduce((sum, item) => sum + item.rating, 0) / items.length).toFixed(1) : "0.0";
  const reload = () => {
    if (!token) return;
    setLoading(true);
    listTestimonials(token).then((result) => setItems(result.data)).catch((cause) => setError(cause instanceof ApiError ? cause.message : "Could not load testimonials.")).finally(() => setLoading(false));
  };

  return (
    <div className="space-y-5">
      <ModuleHeader eyebrow="Testimonials / Overview" title="Testimonial Management" description="Create, edit, and manage client testimonials for your website." actions={<><button type="button" onClick={reload} className={feedbackSecondaryButtonClass}><RefreshCw size={15} className={loading ? "animate-spin" : ""} />Refresh</button>{items.length > 1 && <button type="button" disabled={orderSaving} onClick={saveOrder} className={feedbackSecondaryButtonClass}>{orderSaving ? "Saving…" : "Save order"}</button>}<button type="button" onClick={startCreate} className={feedbackPrimaryButtonClass}><Plus size={16} />Add Testimonial</button></>} />
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <FeedbackMetricCard label="Total Testimonials" value={String(items.length)} detail="All testimonials in your system" tone="bg-[#EAF2FF] text-[#2878D8]" icon={<Star size={20} />} />
        <FeedbackMetricCard label="Published" value={String(publishedCount)} detail="Visible on your website" tone="bg-[#EAF2FF] text-[#2878D8]" icon={<Star size={20} />} />
        <FeedbackMetricCard label="Drafts" value={String(items.length - publishedCount)} detail="Not published yet" tone="bg-amber-50 text-amber-700" icon={<Star size={20} />} />
        <FeedbackMetricCard label="Average Rating" value={average} detail="Based on saved testimonials" tone="bg-[#EAF2FF] text-[#2878D8]" icon={<Star size={20} />} />
      </section>
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <ModuleTabs value={tab} onChange={setTab} tabs={[{ value: "all", label: "All Testimonials", count: items.length }, { value: "published", label: "Published", count: publishedCount }, { value: "draft", label: "Drafts", count: items.length - publishedCount }]} />
        <ModuleSearch value={query} onChange={setQuery} placeholder="Search testimonials..." />
      </div>

      {notice && (
        <p className="mt-4 rounded-xl bg-emerald-50 px-3 py-2 font-inter text-sm text-emerald-700">
          {notice}
        </p>
      )}

      {error && (
        <p className="mt-4 rounded-xl bg-rose-50 px-3 py-2 font-inter text-sm text-rose-700">
          {error}
        </p>
      )}

      {formOpen && createPortal(
        <div
          className="fixed inset-0 z-[90] overflow-y-auto bg-[#102B50]/55 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !saving) setFormOpen(false);
          }}
        >
          <div className="flex min-h-full items-center justify-center">
        <form
          role="dialog"
          aria-modal="true"
          aria-labelledby="testimonial-form-title"
          onSubmit={handleSubmit}
          className="my-auto w-full max-w-3xl rounded-3xl border border-[#E1EAF6] bg-white p-5 shadow-2xl sm:p-6"
          noValidate
        >
          <h2 className="font-montserrat text-base font-bold text-[#10234B]">
            <span id="testimonial-form-title">
            {editingId === null ? "New testimonial" : "Edit testimonial"}
            </span>
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className={adminLabelClass}>Client name *</span>
              <input
                required
                value={form.author}
                onChange={(event) =>
                  setForm((current) => ({ ...current, author: event.target.value }))
                }
                className={adminFieldClass}
              />
            </label>

            <label className="block">
              <span className={adminLabelClass}>Role</span>
              <input
                value={form.role}
                onChange={(event) =>
                  setForm((current) => ({ ...current, role: event.target.value }))
                }
                className={adminFieldClass}
                placeholder="CEO"
              />
            </label>

            <label className="block">
              <span className={adminLabelClass}>Company</span>
              <input
                value={form.company}
                onChange={(event) =>
                  setForm((current) => ({ ...current, company: event.target.value }))
                }
                className={adminFieldClass}
              />
            </label>

            <ImageUploadField
              key={uploadContextId}
              label="Avatar path"
              value={form.avatar}
              onChange={(avatar) => setForm((current) => ({ ...current, avatar }))}
              uploadableType="testimonial"
              uploadContextId={uploadContextId}
              uploadFieldId="avatar"
              onPendingChange={onPendingChange}
            />

            <label className="block sm:col-span-2">
              <span className={adminLabelClass}>Quote *</span>
              <textarea
                required
                value={form.quote}
                onChange={(event) =>
                  setForm((current) => ({ ...current, quote: event.target.value }))
                }
                className={`${adminFieldClass} min-h-28 resize-y`}
              />
            </label>

            <label className="block">
              <span className={adminLabelClass}>Rating (1-5)</span>
              <input
                type="number"
                min={1}
                max={5}
                value={form.rating}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    rating: Number(event.target.value),
                  }))
                }
                className={adminFieldClass}
              />
            </label>

            <label className="block">
              <span className={adminLabelClass}>Sort order</span>
              <input
                type="number"
                min={0}
                value={form.sort_order}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    sort_order: Number(event.target.value),
                  }))
                }
                className={adminFieldClass}
              />
            </label>

            <label className="flex items-center gap-2 font-inter text-sm text-slate-700">
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    is_published: event.target.checked,
                  }))
                }
                className="h-4 w-4 rounded border-slate-300"
              />
              Published on the website
            </label>
          </div>

          <div className="mt-5 flex gap-2">
            <button type="submit" disabled={saving || imageUploadPending} className={feedbackPrimaryButtonClass}>
              {saving && <LoaderCircle className="animate-spin" size={16} />}
              {editingId === null ? "Add testimonial" : "Save changes"}
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => setFormOpen(false)}
              className={feedbackSecondaryButtonClass}
            >
              Cancel
            </button>
          </div>
        </form>
          </div>
        </div>,
        document.body,
      )}

      <ModuleTable title="Testimonials" description="Manage client reviews and success stories." footer={<ModulePager page={view.page} pageCount={view.pageCount} from={view.from} to={view.to} total={view.total} noun="testimonials" onPage={setPage} />}>
        {loading && <p className="px-6 py-10 text-center text-sm">Loading...</p>}
        {!loading && filtered.length === 0 && <p className="px-6 py-12 text-center font-sora text-sm font-bold text-[#102B50]">No testimonials match this view.</p>}
        {!loading && filtered.length > 0 && (
          <div className="overflow-x-auto">
            <table className={moduleTableClass}>
              <thead className={moduleHeadClass}><tr className="border-b border-[#E6EEF9]"><th className="px-5 py-3.5 text-left">Client</th><th className="px-4 py-3.5 text-left">Testimonial</th><th className="px-4 py-3.5 text-left">Rating</th><th className="px-4 py-3.5 text-left">Status</th><th className="px-4 py-3.5 text-left">Added</th><th className="w-16 px-5 py-3.5"><span className="sr-only">Actions</span></th></tr></thead>
              <tbody className="divide-y divide-[#E6EEF9]">
                {view.rows.map((item) => (
                  <tr key={item.id} className="bg-white hover:bg-[#F6FAFF]">
                    <td className={moduleCellClass}>
                      <div className="flex min-w-52 items-center gap-3">
                        <TestimonialAvatar item={item} />
                        <div className="min-w-0">
                          <p className="font-semibold text-[#102B50]">{item.author}</p>
                          <p className="mt-0.5 text-xs">{[item.role, item.company].filter(Boolean).join(", ") || "Client"}</p>
                        </div>
                      </div>
                    </td>
                    <td className={`${moduleCellClass} max-w-xl whitespace-normal break-words`}><p>{item.quote}</p></td>
                    <td className={moduleCellClass}><span className="whitespace-nowrap text-amber-400">{"★".repeat(item.rating)}{"☆".repeat(Math.max(0, 5 - item.rating))}</span></td>
                    <td className={moduleCellClass}><PublishPill published={item.is_published} /></td>
                    <td className={`${moduleCellClass} whitespace-nowrap`}>{formatUpdated(item.updated_at)}</td>
                    <td className="px-5 py-3.5 text-right"><ModuleActions label={`Actions for ${item.author}`} actions={[{ label: "View details", onClick: () => setDetails({ title: item.author, description: [item.role, item.company].filter(Boolean).join(" · "), image: resolveImageUrl(item.avatar, siteUrl), imageAlt: item.author, fields: [{ label: "Role", value: item.role }, { label: "Company", value: item.company }, { label: "Rating", value: `${item.rating} / 5` }, { label: "Status", value: item.is_published ? "Published" : "Draft" }, { label: "Display order", value: String(item.sort_order) }, { label: "Testimonial", value: item.quote, wide: true }, { label: "Last updated", value: formatUpdated(item.updated_at) }] }) }, { label: "Edit", onClick: () => startEdit(item) }, { label: "Delete", danger: true, onClick: () => void handleDelete(item) }]} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </ModuleTable>
      <ModuleDetailsModal item={details} onClose={() => setDetails(null)} />
    </div>
  );
}
