import { useEffect, useState, type FormEvent } from "react";
import { Layers, LoaderCircle, Plus, RefreshCw } from "lucide-react";
import { useAdminAuth } from "../context/adminAuth";
import ImageUploadField from "../components/ImageUploadField";
import usePendingImageUploads from "../hooks/usePendingImageUploads";
import {
  createService,
  deleteService,
  listServices,
  updateService,
  type AdminService,
  type ServiceInput,
} from "../api/content";
import { ApiError } from "../api/client";
import { saveContentOrder } from "../api/tools";
import { resolveImageUrl } from "../../../utils/resolveImageUrl";
import { siteUrl } from "../../../data/seo.data";
import {
  adminCardClass,
  adminFieldClass,
  adminLabelClass,
} from "../admin.styles";
import AdminSelect from "../components/AdminSelect";
import { FeedbackMetricCard, feedbackPrimaryButtonClass, feedbackSecondaryButtonClass } from "../components/feedback/FeedbackUiPrimitives";
import { ModuleActions, ModuleHeader, ModulePager, ModuleSearch, ModuleTable, ModuleTabs, PublishPill } from "../components/module/AdminListChrome";
import { formatUpdated, moduleCellClass, moduleHeadClass, moduleTableClass } from "../components/module/adminListUtils";
import ModuleDetailsModal, { type ModuleDetailItem } from "../components/module/ModuleDetailsModal";
import { usePublishFilter } from "../hooks/usePublishFilter";

const emptyForm: ServiceInput = {
  slug: "",
  title: "",
  description: "",
  icon: "code2",
  image: "",
  image_alt: "",
  sort_order: 0,
  is_published: true,
};

const serviceSearch = (item: AdminService) => `${item.title} ${item.description}`;
const servicePublished = (item: AdminService) => item.is_published;

function ServiceImage({ item }: { item: AdminService }) {
  const image = resolveImageUrl(item.image, siteUrl);
  return image ? (
    <img src={image} alt={item.image_alt || item.title} className="h-12 w-16 shrink-0 rounded-xl border border-[#E1EAF6] object-cover" />
  ) : (
    <span aria-hidden="true" className="grid h-12 w-16 shrink-0 place-items-center rounded-xl border border-[#E1EAF6] bg-[#EAF2FF] text-[#2878D8]">
      <Layers size={19} />
    </span>
  );
}

const iconOptions = [
  "code2",
  "smartphone",
  "bot",
  "message-square",
  "database",
  "palette",
  "cloud",
  "chart",
];

function toInput(item: AdminService): ServiceInput {
  return {
    slug: item.slug,
    title: item.title,
    description: item.description,
    icon: item.icon,
    image: item.image,
    image_alt: item.image_alt,
    sort_order: item.sort_order,
    is_published: item.is_published,
  };
}

export default function AdminServicesPage() {
  const { token } = useAdminAuth();
  const [items, setItems] = useState<AdminService[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [formGeneration, setFormGeneration] = useState(0);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<ServiceInput>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [orderSaving, setOrderSaving] = useState(false);
  const [details, setDetails] = useState<ModuleDetailItem | null>(null);
  const { hasPending, onPendingChange } = usePendingImageUploads();
  const uploadContextId = `service:${editingId ?? "new"}:${formGeneration}`;
  const imageUploadPending = hasPending(uploadContextId);

  useEffect(() => {
    if (!token) return;

    let cancelled = false;

    listServices(token)
      .then((result) => {
        if (!cancelled) setItems(result.data);
      })
      .catch((cause) => {
        if (!cancelled) {
          setError(
            cause instanceof ApiError ? cause.message : "Could not load services.",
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

  const startEdit = (item: AdminService) => {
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
        const result = await createService(token, form);
        setItems((current) => [...current, result.data]);
        setNotice("Service added.");
      } else {
        const result = await updateService(token, editingId, form);
        setItems((current) =>
          current.map((item) => (item.id === editingId ? result.data : item)),
        );
        setNotice("Service saved.");
      }

      setFormOpen(false);
      setForm(emptyForm);
      setEditingId(null);
    } catch (cause) {
      setError(
        cause instanceof ApiError ? cause.message : "Could not save the service.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: AdminService) => {
    if (!token) return;
    if (!window.confirm(`Delete the service "${item.title}"?`)) return;

    setError("");
    setNotice("");

    try {
      await deleteService(token, item.id);
      setItems((current) => current.filter((entry) => entry.id !== item.id));
      setNotice("Service deleted.");
    } catch (cause) {
      setError(
        cause instanceof ApiError ? cause.message : "Could not delete the service.",
      );
    }
  };

  const saveOrder = async () => {
    if (!token) return;
    setOrderSaving(true);
    try { await saveContentOrder(token, "services", items.map((item) => item.id)); setNotice("Service order saved."); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Could not save service order."); }
    finally { setOrderSaving(false); }
  };

  const { tab, setTab, query, setQuery, setPage, publishedCount, filtered, view } = usePublishFilter(items, serviceSearch, servicePublished);
  const reload = () => {
    if (!token) return;
    setLoading(true);
    listServices(token).then((result) => setItems(result.data)).catch((cause) => setError(cause instanceof ApiError ? cause.message : "Could not load services.")).finally(() => setLoading(false));
  };

  return (
    <div className="space-y-5">
      <ModuleHeader eyebrow="Services / Overview" title="Services Management" description="Create, edit, and manage your business services for the website." actions={<><button type="button" onClick={reload} className={feedbackSecondaryButtonClass}><RefreshCw size={15} className={loading ? "animate-spin" : ""} />Refresh</button>{items.length > 1 && <button type="button" disabled={orderSaving} onClick={saveOrder} className={feedbackSecondaryButtonClass}>{orderSaving ? "Saving…" : "Save order"}</button>}<button type="button" onClick={startCreate} className={feedbackPrimaryButtonClass}><Plus size={16} />Add New Service</button></>} />
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <FeedbackMetricCard label="Total Services" value={String(items.length)} detail="All services in your system" tone="bg-[#EAF2FF] text-[#2878D8]" icon={<Layers size={20} />} />
        <FeedbackMetricCard label="Published Services" value={String(publishedCount)} detail="Visible on your website" tone="bg-[#EAF2FF] text-[#2878D8]" icon={<Layers size={20} />} />
        <FeedbackMetricCard label="Draft Services" value={String(items.length - publishedCount)} detail="Not published yet" tone="bg-amber-50 text-amber-700" icon={<Layers size={20} />} />
        <FeedbackMetricCard label="Service groups" value={String(new Set(items.map((item) => item.icon)).size)} detail="Icons used to organize services" tone="bg-[#EAF2FF] text-[#2878D8]" icon={<Layers size={20} />} />
      </section>
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <ModuleTabs value={tab} onChange={setTab} tabs={[{ value: "all", label: "All Services", count: items.length }, { value: "published", label: "Published", count: publishedCount }, { value: "draft", label: "Drafts", count: items.length - publishedCount }]} />
        <ModuleSearch value={query} onChange={setQuery} placeholder="Search services..." />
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

      {formOpen && (
        <form onSubmit={handleSubmit} className={`${adminCardClass} mt-5 p-5 sm:p-6`} noValidate>
          <h2 className="font-montserrat text-base font-bold text-[#10234B]">
            {editingId === null ? "New service" : "Edit service"}
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className={adminLabelClass}>Title *</span>
              <input
                required
                value={form.title}
                onChange={(event) =>
                  setForm((current) => ({ ...current, title: event.target.value }))
                }
                className={adminFieldClass}
              />
            </label>

            <label className="block">
              <span className={adminLabelClass}>Slug</span>
              <input
                value={form.slug}
                onChange={(event) =>
                  setForm((current) => ({ ...current, slug: event.target.value }))
                }
                className={adminFieldClass}
                placeholder="Generated from the title when empty"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className={adminLabelClass}>Description *</span>
              <textarea
                required
                value={form.description}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    description: event.target.value,
                  }))
                }
                className={`${adminFieldClass} min-h-20 resize-y`}
              />
            </label>

            <label className="block">
              <span className={adminLabelClass}>Icon</span>
              <AdminSelect
                label="Icon"
                value={form.icon}
                onChange={(value) =>
                  setForm((current) => ({ ...current, icon: value }))
                }
                options={iconOptions.map((icon) => ({ value: icon, label: icon }))}
              />
            </label>

            <ImageUploadField
              key={uploadContextId}
              label="Image path"
              value={form.image}
              onChange={(image) => setForm((current) => ({ ...current, image }))}
              uploadableType="service"
              uploadContextId={uploadContextId}
              uploadFieldId="image"
              onPendingChange={onPendingChange}
            />

            <label className="block">
              <span className={adminLabelClass}>Image alt text</span>
              <input
                value={form.image_alt}
                onChange={(event) =>
                  setForm((current) => ({ ...current, image_alt: event.target.value }))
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
              {editingId === null ? "Add service" : "Save changes"}
            </button>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className={feedbackSecondaryButtonClass}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <ModuleTable title="Services List" description="Manage your services, update details, and control visibility on the website." footer={<ModulePager page={view.page} pageCount={view.pageCount} from={view.from} to={view.to} total={view.total} noun="services" onPage={setPage} />}>
        {loading && <p className="px-6 py-10 text-center text-sm">Loading...</p>}
        {!loading && filtered.length === 0 && <p className="px-6 py-12 text-center font-sora text-sm font-bold text-[#102B50]">No services match this view.</p>}
        {!loading && filtered.length > 0 && (
          <div className="overflow-x-auto">
            <table className={moduleTableClass}>
              <thead className={moduleHeadClass}><tr className="border-b border-[#E6EEF9]"><th className="px-5 py-3.5 text-left">Service</th><th className="px-4 py-3.5 text-left">Status</th><th className="px-4 py-3.5 text-left">Order</th><th className="px-4 py-3.5 text-left">Updated</th><th className="w-16 px-5 py-3.5"><span className="sr-only">Actions</span></th></tr></thead>
              <tbody className="divide-y divide-[#E6EEF9]">
                {view.rows.map((item) => (
                  <tr key={item.id} className="bg-white hover:bg-[#F6FAFF]">
                    <td className={moduleCellClass}>
                      <div className="flex min-w-64 items-center gap-3">
                        <ServiceImage item={item} />
                        <div className="min-w-0">
                          <p className="font-semibold text-[#102B50]">{item.title}</p>
                          <p className="mt-0.5 line-clamp-2 text-xs">{item.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className={moduleCellClass}><PublishPill published={item.is_published} /></td>
                    <td className={moduleCellClass}>{item.sort_order}</td>
                    <td className={`${moduleCellClass} whitespace-nowrap`}>{formatUpdated(item.updated_at)}</td>
                    <td className="px-5 py-3.5 text-right"><ModuleActions label={`Actions for ${item.title}`} actions={[{ label: "View details", onClick: () => setDetails({ title: item.title, description: item.description, image: resolveImageUrl(item.image, siteUrl), imageAlt: item.image_alt, fields: [{ label: "Slug", value: item.slug }, { label: "Icon", value: item.icon }, { label: "Image alt text", value: item.image_alt }, { label: "Page link", value: item.href }, { label: "Status", value: item.is_published ? "Published" : "Draft" }, { label: "Display order", value: String(item.sort_order) }, { label: "Last updated", value: formatUpdated(item.updated_at) }] }) }, { label: "Edit", onClick: () => startEdit(item) }, { label: "Delete", danger: true, onClick: () => void handleDelete(item) }]} /></td>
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
