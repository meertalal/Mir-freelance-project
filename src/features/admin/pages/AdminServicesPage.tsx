import { useEffect, useState, type FormEvent } from "react";
import { GripVertical, Layers, LoaderCircle, Plus, RefreshCw } from "lucide-react";
import { useAdminAuth } from "../context/adminAuth";
import ImageUploadField from "../components/ImageUploadField";
import usePendingImageUploads from "../hooks/usePendingImageUploads";
import {
  createHomeService,
  createService,
  deleteHomeService,
  deleteService,
  listHomeServices,
  listServices,
  reorderHomeServices,
  updateHomeService,
  updateService,
  type AdminHomeService,
  type AdminService,
  type HomeServiceInput,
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

type AdminServicesTab = "home" | "services";

const ADMIN_TAB_STORAGE_KEY = "admin-services-tab";

const emptyForm: ServiceInput = {
  slug: "",
  title: "",
  description: "",
  icon: "code2",
  image: "",
  image_alt: "",
  sort_order: 0,
  is_published: true,
  show_on_home: false,
  home_short_text: "",
  home_order: null,
};

const emptyHomeForm: HomeServiceInput = {
  title: "",
  description: "",
  image: "",
  image_alt: "",
  link_url: "/services",
  sort_order: 0,
  is_active: true,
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

function HomeServiceImage({ item }: { item: AdminHomeService }) {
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
    show_on_home: item.show_on_home,
    home_short_text: item.home_short_text ?? "",
    home_order: item.home_order ?? null,
  };
}

function toHomeInput(item: AdminHomeService): HomeServiceInput {
  return {
    title: item.title,
    description: item.description,
    image: item.image,
    image_alt: item.image_alt,
    link_url: item.link_url,
    sort_order: item.sort_order,
    is_active: item.is_active,
  };
}

function readStoredTab(): AdminServicesTab {
  if (typeof window === "undefined") return "services";
  try {
    const stored = window.localStorage.getItem(ADMIN_TAB_STORAGE_KEY);
    return stored === "home" || stored === "services" ? stored : "services";
  } catch {
    return "services";
  }
}

function persistTab(tab: AdminServicesTab) {
  try {
    window.localStorage.setItem(ADMIN_TAB_STORAGE_KEY, tab);
  } catch {
    return;
  }
}

export default function AdminServicesPage() {
  const { token } = useAdminAuth();
  const [items, setItems] = useState<AdminService[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [homeItems, setHomeItems] = useState<AdminHomeService[]>([]);
  const [homeLoading, setHomeLoading] = useState(true);
  const [homeError, setHomeError] = useState("");
  const [homeNotice, setHomeNotice] = useState("");

  const [tab, setTab] = useState<AdminServicesTab>(readStoredTab);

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
  const homeCount = items.filter((item) => item.show_on_home).length;

  const [homeEditingId, setHomeEditingId] = useState<number | null>(null);
  const [homeFormGeneration, setHomeFormGeneration] = useState(0);
  const [homeFormOpen, setHomeFormOpen] = useState(false);
  const [homeForm, setHomeForm] = useState<HomeServiceInput>(emptyHomeForm);
  const [homeSaving, setHomeSaving] = useState(false);
  const [homeOrderSaving, setHomeOrderSaving] = useState(false);
  const [homeDetails, setHomeDetails] = useState<ModuleDetailItem | null>(null);
  const [homeDragIndex, setHomeDragIndex] = useState<number | null>(null);
  const homeUploadContextId = `home-service:${homeEditingId ?? "new"}:${homeFormGeneration}`;
  const homeImageUploadPending = hasPending(homeUploadContextId);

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

  useEffect(() => {
    if (!token) return;

    let cancelled = false;

    listHomeServices(token)
      .then((result) => {
        if (!cancelled) setHomeItems(result.data);
      })
      .catch((cause) => {
        if (!cancelled) {
          setHomeError(
            cause instanceof ApiError ? cause.message : "Could not load home services.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setHomeLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  const changeTab = (next: string) => {
    if (next !== "home" && next !== "services") return;
    setTab(next);
    setFormOpen(false);
    setHomeFormOpen(false);
    setDetails(null);
    setHomeDetails(null);
    persistTab(next);
  };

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
    try {
      await saveContentOrder(token, "services", items.map((item) => item.id));
      setNotice("Service order saved.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save service order.");
    } finally {
      setOrderSaving(false);
    }
  };

  const startHomeCreate = () => {
    setHomeFormGeneration((generation) => generation + 1);
    setHomeEditingId(null);
    setHomeForm(emptyHomeForm);
    setHomeFormOpen(true);
    setHomeError("");
    setHomeNotice("");
  };

  const startHomeEdit = (item: AdminHomeService) => {
    setHomeFormGeneration((generation) => generation + 1);
    setHomeEditingId(item.id);
    setHomeForm(toHomeInput(item));
    setHomeFormOpen(true);
    setHomeError("");
    setHomeNotice("");
  };

  const handleHomeSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!token) return;
    if (homeImageUploadPending) {
      setHomeError("Wait for the image upload to finish before saving.");
      return;
    }

    setHomeSaving(true);
    setHomeError("");
    setHomeNotice("");

    try {
      if (homeEditingId === null) {
        const result = await createHomeService(token, homeForm);
        setHomeItems((current) => [...current, result.data]);
        setHomeNotice("Home service added.");
      } else {
        const result = await updateHomeService(token, homeEditingId, homeForm);
        setHomeItems((current) =>
          current.map((item) => (item.id === homeEditingId ? result.data : item)),
        );
        setHomeNotice("Home service saved.");
      }

      setHomeFormOpen(false);
      setHomeForm(emptyHomeForm);
      setHomeEditingId(null);
    } catch (cause) {
      setHomeError(
        cause instanceof ApiError ? cause.message : "Could not save the home service.",
      );
    } finally {
      setHomeSaving(false);
    }
  };

  const handleHomeDelete = async (item: AdminHomeService) => {
    if (!token) return;
    if (!window.confirm(`Delete the home service "${item.title}"?`)) return;

    setHomeError("");
    setHomeNotice("");

    try {
      await deleteHomeService(token, item.id);
      setHomeItems((current) => current.filter((entry) => entry.id !== item.id));
      setHomeNotice("Home service deleted.");
    } catch (cause) {
      setHomeError(
        cause instanceof ApiError ? cause.message : "Could not delete the home service.",
      );
    }
  };

  const saveHomeOrder = async () => {
    if (!token) return;
    setHomeOrderSaving(true);
    try {
      await reorderHomeServices(token, homeItems.map((item) => item.id));
      setHomeNotice("Home order saved.");
    } catch (cause) {
      setHomeError(cause instanceof Error ? cause.message : "Could not save home order.");
    } finally {
      setHomeOrderSaving(false);
    }
  };

  const handleHomeDragStart = (index: number) => {
    setHomeDragIndex(index);
  };

  const handleHomeDragOver = (event: React.DragEvent, index: number) => {
    event.preventDefault();
    if (homeDragIndex === null || homeDragIndex === index) return;
    const newItems = [...homeItems];
    const [removed] = newItems.splice(homeDragIndex, 1);
    newItems.splice(index, 0, removed);
    setHomeItems(
      newItems.map((item, itemIndex) => ({
        ...item,
        sort_order: (itemIndex + 1) * 10,
      })),
    );
    setHomeDragIndex(index);
  };

  const handleHomeDragEnd = () => {
    setHomeDragIndex(null);
  };

  const { tab: filterTab, setTab: setFilterTab, query, setQuery, setPage, publishedCount, filtered, view } = usePublishFilter(items, serviceSearch, servicePublished);
  const reload = () => {
    if (!token) return;
    setLoading(true);
    setHomeLoading(true);
    Promise.all([
      listServices(token).then((result) => setItems(result.data)),
      listHomeServices(token).then((result) => setHomeItems(result.data)),
    ])
      .catch((cause) => {
        const message = cause instanceof ApiError ? cause.message : "Could not load services.";
        setError(message);
        setHomeError(message);
      })
      .finally(() => {
        setLoading(false);
        setHomeLoading(false);
      });
  };

  return (
    <div className="space-y-5">
      <ModuleHeader
        eyebrow="Services / Overview"
        title="Services Management"
        description="Create, edit, and manage your business services for the website."
        actions={
          <>
            <button
              type="button"
              onClick={reload}
              className={feedbackSecondaryButtonClass}
            >
              <RefreshCw size={15} className={loading || homeLoading ? "animate-spin" : ""} /> Refresh
            </button>
            {tab === "services" && (
              <>
                {items.length > 1 && (
                  <button
                    type="button"
                    disabled={orderSaving}
                    onClick={saveOrder}
                    className={feedbackSecondaryButtonClass}
                  >
                    {orderSaving ? "Saving…" : "Save order"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={startCreate}
                  className={feedbackPrimaryButtonClass}
                >
                  <Plus size={16} /> Add New Service
                </button>
              </>
            )}
            {tab === "home" && (
              <>
                {homeItems.length > 1 && (
                  <button
                    type="button"
                    disabled={homeOrderSaving}
                    onClick={saveHomeOrder}
                    className={feedbackSecondaryButtonClass}
                  >
                    {homeOrderSaving ? "Saving…" : "Save home order"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={startHomeCreate}
                  className={feedbackPrimaryButtonClass}
                >
                  <Plus size={16} /> Add New Home Service
                </button>
              </>
            )}
          </>
        }
      />

      <ModuleTabs
        value={tab}
        onChange={changeTab}
        tabs={[
          { value: "home", label: "Home Page", count: homeItems.length },
          { value: "services", label: "Services Page", count: items.length },
        ]}
      />

      {tab === "services" && (
        <>
          <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <FeedbackMetricCard label="Total Services" value={String(items.length)} detail="All services in your system" tone="bg-[#EAF2FF] text-[#2878D8]" icon={<Layers size={20} />} />
            <FeedbackMetricCard label="Published Services" value={String(publishedCount)} detail="Visible on your website" tone="bg-[#EAF2FF] text-[#2878D8]" icon={<Layers size={20} />} />
            <FeedbackMetricCard label="Draft Services" value={String(items.length - publishedCount)} detail="Not published yet" tone="bg-amber-50 text-amber-700" icon={<Layers size={20} />} />
            <FeedbackMetricCard label="Service groups" value={String(new Set(items.map((item) => item.icon)).size)} detail="Icons used to organize services" tone="bg-[#EAF2FF] text-[#2878D8]" icon={<Layers size={20} />} />
            <FeedbackMetricCard label="On Home page" value={String(homeCount)} detail="Shown in the home accordion" tone="bg-emerald-50 text-emerald-700" icon={<Layers size={20} />} />
          </section>
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <ModuleTabs
              value={filterTab}
              onChange={setFilterTab}
              tabs={[
                { value: "all", label: "All Services", count: items.length },
                { value: "published", label: "Published", count: publishedCount },
                { value: "draft", label: "Drafts", count: items.length - publishedCount },
              ]}
            />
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
                  onChange={(image) =>
                    setForm((current) => ({ ...current, image }))
                  }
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

          <ModuleTable
            title="Services List"
            description="Manage your services, update details, and control visibility on the website."
            footer={
              <ModulePager
                page={view.page}
                pageCount={view.pageCount}
                from={view.from}
                to={view.to}
                total={view.total}
                noun="services"
                onPage={setPage}
              />
            }
          >
            {loading && <p className="px-6 py-10 text-center text-sm">Loading...</p>}
            {!loading && filtered.length === 0 && (
              <p className="px-6 py-12 text-center font-sora text-sm font-bold text-[#102B50]">
                No services match this view.
              </p>
            )}
            {!loading && filtered.length > 0 && (
              <div className="overflow-x-auto">
                <table className={moduleTableClass}>
                  <thead className={moduleHeadClass}>
                    <tr className="border-b border-[#E6EEF9]">
                      <th className="px-5 py-3.5 text-left">Service</th>
                      <th className="px-4 py-3.5 text-left">Status</th>
                      <th className="px-4 py-3.5 text-left">Home</th>
                      <th className="px-4 py-3.5 text-left">Order</th>
                      <th className="px-4 py-3.5 text-left">Updated</th>
                      <th className="w-16 px-5 py-3.5"><span className="sr-only">Actions</span></th>
                    </tr>
                  </thead>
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
                        <td className={moduleCellClass}><PublishPill published={item.show_on_home} /></td>
                        <td className={moduleCellClass}>{item.sort_order}</td>
                        <td className={`${moduleCellClass} whitespace-nowrap`}>{formatUpdated(item.updated_at)}</td>
                        <td className="px-5 py-3.5 text-right">
                          <ModuleActions
                            label={`Actions for ${item.title}`}
                            actions={[
                              {
                                label: "View details",
                                onClick: () =>
                                  setDetails({
                                    title: item.title,
                                    description: item.description,
                                    image: resolveImageUrl(item.image, siteUrl),
                                    imageAlt: item.image_alt,
                                    fields: [
                                      { label: "Slug", value: item.slug },
                                      { label: "Icon", value: item.icon },
                                      { label: "Image alt text", value: item.image_alt },
                                      { label: "Page link", value: item.href },
                                      { label: "Status", value: item.is_published ? "Published" : "Draft" },
                                      { label: "Home", value: item.show_on_home ? "On home page" : "Not on home page" },
                                      { label: "Home short text", value: item.home_short_text ?? "—" },
                                      { label: "Home order", value: String(item.home_order ?? "—") },
                                      { label: "Display order", value: String(item.sort_order) },
                                      { label: "Last updated", value: formatUpdated(item.updated_at) },
                                    ],
                                  }),
                              },
                              { label: "Edit", onClick: () => startEdit(item) },
                              { label: "Delete", danger: true, onClick: () => void handleDelete(item) },
                            ]}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </ModuleTable>
          <ModuleDetailsModal item={details} onClose={() => setDetails(null)} />
        </>
      )}

      {tab === "home" && (
        <>
          <p className="text-sm text-[#526987]">
            Manage the cards shown in the home page services accordion. Changes here do not affect the services page.
          </p>

          {homeNotice && (
            <p className="mt-4 rounded-xl bg-emerald-50 px-3 py-2 font-inter text-sm text-emerald-700">
              {homeNotice}
            </p>
          )}

          {homeError && (
            <p className="mt-4 rounded-xl bg-rose-50 px-3 py-2 font-inter text-sm text-rose-700">
              {homeError}
            </p>
          )}

          {homeFormOpen && (
            <form onSubmit={handleHomeSubmit} className={`${adminCardClass} mt-5 p-5 sm:p-6`} noValidate>
              <h2 className="font-montserrat text-base font-bold text-[#10234B]">
                {homeEditingId === null ? "New home service" : "Edit home service"}
              </h2>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className={adminLabelClass}>Title *</span>
                  <input
                    required
                    value={homeForm.title}
                    onChange={(event) =>
                      setHomeForm((current) => ({ ...current, title: event.target.value }))
                    }
                    className={adminFieldClass}
                  />
                </label>

                <label className="block">
                  <span className={adminLabelClass}>Page link</span>
                  <input
                    value={homeForm.link_url}
                    onChange={(event) =>
                      setHomeForm((current) => ({ ...current, link_url: event.target.value }))
                    }
                    className={adminFieldClass}
                    placeholder="/services/..."
                  />
                </label>

                <label className="block sm:col-span-2">
                  <span className={adminLabelClass}>Description *</span>
                  <textarea
                    required
                    value={homeForm.description}
                    onChange={(event) =>
                      setHomeForm((current) => ({
                        ...current,
                        description: event.target.value,
                      }))
                    }
                    className={`${adminFieldClass} min-h-20 resize-y`}
                  />
                </label>

                <ImageUploadField
                  key={homeUploadContextId}
                  label="Image path"
                  value={homeForm.image}
                  onChange={(image) =>
                    setHomeForm((current) => ({ ...current, image }))
                  }
                  uploadableType="service"
                  uploadContextId={homeUploadContextId}
                  uploadFieldId="home-image"
                  onPendingChange={onPendingChange}
                />

                <label className="block">
                  <span className={adminLabelClass}>Image alt text</span>
                  <input
                    value={homeForm.image_alt}
                    onChange={(event) =>
                      setHomeForm((current) => ({ ...current, image_alt: event.target.value }))
                    }
                    className={adminFieldClass}
                  />
                </label>

                <label className="block">
                  <span className={adminLabelClass}>Sort order</span>
                  <input
                    type="number"
                    min={0}
                    value={homeForm.sort_order}
                    onChange={(event) =>
                      setHomeForm((current) => ({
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
                    checked={homeForm.is_active}
                    onChange={(event) =>
                      setHomeForm((current) => ({
                        ...current,
                        is_active: event.target.checked,
                      }))
                    }
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  Show on the home page
                </label>
              </div>

              <div className="mt-5 flex gap-2">
                <button type="submit" disabled={homeSaving || homeImageUploadPending} className={feedbackPrimaryButtonClass}>
                  {homeSaving && <LoaderCircle className="animate-spin" size={16} />}
                  {homeEditingId === null ? "Add home service" : "Save changes"}
                </button>
                <button
                  type="button"
                  onClick={() => setHomeFormOpen(false)}
                  className={feedbackSecondaryButtonClass}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <ModuleTable
            title="Home Services List"
            description="Manage the cards shown in the home page accordion and their order."
            footer={
              <div className="border-t border-[#E6EEF9] px-4 py-3.5 sm:px-6">
                <p className="font-inter text-xs text-[#71819A]">
                  {homeLoading
                    ? "Loading..."
                    : `${homeItems.length} ${homeItems.length === 1 ? "card" : "cards"} in the home accordion`}
                </p>
              </div>
            }
          >
            {homeLoading && <p className="px-6 py-10 text-center text-sm">Loading...</p>}
            {!homeLoading && homeItems.length === 0 && (
              <p className="px-6 py-12 text-center font-sora text-sm font-bold text-[#102B50]">
                No home services yet.
              </p>
            )}
            {!homeLoading && homeItems.length > 0 && (
              <div className="overflow-x-auto">
                <table className={moduleTableClass}>
                  <thead className={moduleHeadClass}>
                    <tr className="border-b border-[#E6EEF9]">
                      <th className="px-5 py-3.5 text-left">Home service</th>
                      <th className="px-4 py-3.5 text-left">Link</th>
                      <th className="px-4 py-3.5 text-left">Order</th>
                      <th className="px-4 py-3.5 text-left">Status</th>
                      <th className="px-4 py-3.5 text-left">Updated</th>
                      <th className="w-16 px-5 py-3.5"><span className="sr-only">Actions</span></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6EEF9]">
                    {homeItems.map((item, index) => {
                      const isDragging = homeDragIndex === index;
                      return (
                        <tr
                          key={item.id}
                          className={`bg-white hover:bg-[#F6FAFF] ${isDragging ? "opacity-50" : ""}`}
                          draggable
                          onDragStart={() => handleHomeDragStart(index)}
                          onDragOver={(event) => handleHomeDragOver(event, index)}
                          onDragEnd={handleHomeDragEnd}
                        >
                          <td className={moduleCellClass}>
                            <div className="flex min-w-64 items-center gap-3">
                              <HomeServiceImage item={item} />
                              <div className="min-w-0">
                                <p className="font-semibold text-[#102B50]">{item.title}</p>
                                <p className="mt-0.5 line-clamp-2 text-xs">{item.description}</p>
                              </div>
                            </div>
                          </td>
                          <td className={`${moduleCellClass} max-w-[220px] truncate`} title={item.link_url}>
                            {item.link_url || "—"}
                          </td>
                          <td className={moduleCellClass}>
                            <div className="flex items-center gap-2">
                              <GripVertical size={14} className="text-[#94A3B8]" aria-hidden="true" />
                              <span>{item.sort_order}</span>
                            </div>
                          </td>
                          <td className={moduleCellClass}><PublishPill published={item.is_active} /></td>
                          <td className={`${moduleCellClass} whitespace-nowrap`}>{formatUpdated(item.updated_at)}</td>
                          <td className="px-5 py-3.5 text-right">
                            <ModuleActions
                              label={`Actions for ${item.title}`}
                              actions={[
                                {
                                  label: "View details",
                                  onClick: () =>
                                    setHomeDetails({
                                      title: item.title,
                                      description: item.description,
                                      image: resolveImageUrl(item.image, siteUrl),
                                      imageAlt: item.image_alt,
                                      fields: [
                                        { label: "Page link", value: item.link_url },
                                        { label: "Status", value: item.is_active ? "Active" : "Inactive" },
                                        { label: "Display order", value: String(item.sort_order) },
                                        { label: "Created", value: formatUpdated(item.created_at) },
                                        { label: "Last updated", value: formatUpdated(item.updated_at) },
                                      ],
                                    }),
                                },
                                { label: "Edit", onClick: () => startHomeEdit(item) },
                                { label: "Delete", danger: true, onClick: () => void handleHomeDelete(item) },
                              ]}
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </ModuleTable>

          <div className="flex items-center gap-2 text-sm text-[#52698B]">
            <GripVertical size={14} aria-hidden="true" />
            <span>Drag rows to reorder, then click "Save home order".</span>
          </div>

          <ModuleDetailsModal item={homeDetails} onClose={() => setHomeDetails(null)} />
        </>
      )}
    </div>
  );
}