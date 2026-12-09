import { useCallback, useEffect, useState, type FormEvent } from "react";
import { FileText, FolderOpen, LoaderCircle, Plus, RefreshCw } from "lucide-react";
import { useAdminAuth } from "../context/adminAuth";
import ImageUploadField from "../components/ImageUploadField";
import usePendingImageUploads from "../hooks/usePendingImageUploads";
import { ApiError } from "../api/client";
import { saveContentOrder } from "../api/tools";
import {
  createBlogPost, createCaseStudy, deleteBlogPost, deleteCaseStudy,
  listBlogPosts, listCaseStudies, updateBlogPost, updateCaseStudy,
  type AdminBlogPost, type AdminCaseStudy, type BlogPostInput, type CaseStudyInput,
} from "../api/content";
import { adminCardClass, adminFieldClass, adminLabelClass } from "../admin.styles";
import { FeedbackMetricCard, feedbackPrimaryButtonClass, feedbackSecondaryButtonClass } from "../components/feedback/FeedbackUiPrimitives";
import { ModuleActions, ModuleHeader, ModulePager, ModuleSearch, ModuleTable, ModuleTabs, PublishPill } from "../components/module/AdminListChrome";
import { moduleCellClass, moduleHeadClass, moduleTableClass } from "../components/module/adminListUtils";
import { usePublishFilter } from "../hooks/usePublishFilter";
import AdminSelect from "../components/AdminSelect";
import { resolveImageUrl } from "../../../utils/resolveImageUrl";
import { siteUrl } from "../../../data/seo.data";
import ModuleDetailsModal, { type ModuleDetailItem } from "../components/module/ModuleDetailsModal";

type Mode = "portfolio" | "blog";
type RecordItem = AdminCaseStudy | AdminBlogPost;
const contentErrorMessage = (cause: unknown, fallback: string) => {
  if (cause instanceof ApiError && cause.status === 500) {
    return `${cause.message} If this is the live InfinityFree site, verify blog_posts and case_studies exist. If missing, import docs/infinityfree-content-module-upgrade.sql in phpMyAdmin; deployments do not run database migrations.`;
  }
  return cause instanceof Error ? cause.message : fallback;
};

const blankCase: CaseStudyInput = { slug: "", title: "", excerpt: "", cover_image: "", cover_image_alt: "", body: "", project_type: "Web application", status: "draft", is_published: false, sort_order: 0, client_company: "", client_name: "", client_role: "", client_website: "", challenge: "", solution: "", results: "" };
const blankBlog: BlogPostInput = { slug: "", title: "", excerpt: "", cover_image: "", cover_image_alt: "", body: "", category: "Insights", status: "draft", is_published: false, sort_order: 0, author_name: "", author_role: "", author_avatar: "", meta_title: "", meta_description: "", meta_keywords: "" };

export default function AdminEditorialPage({ mode }: { mode: Mode }) {
  const { token } = useAdminAuth();
  const isBlog = mode === "blog";
  const [items, setItems] = useState<RecordItem[]>([]);
  const [form, setForm] = useState<CaseStudyInput | BlogPostInput>(isBlog ? blankBlog : blankCase);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formGeneration, setFormGeneration] = useState(0);
  const [formOpen, setFormOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [details, setDetails] = useState<ModuleDetailItem | null>(null);
  const [orderSaving, setOrderSaving] = useState(false);
  const { hasPending, onPendingChange } = usePendingImageUploads();
  const uploadContextId = `${mode}:${editingId ?? "new"}:${formGeneration}`;
  const imageUploadPending = hasPending(uploadContextId);

  const refresh = useCallback(() => {
    if (!token) return;
    (isBlog ? listBlogPosts(token) : listCaseStudies(token))
      .then((result) => setItems(result.data))
      .catch((cause) => setError(contentErrorMessage(cause, "Could not load content.")))
      .finally(() => setLoading(false));
  }, [token, isBlog]);
  useEffect(() => { refresh(); }, [refresh]);

  const beginCreate = () => { setFormGeneration((generation) => generation + 1); setEditingId(null); setForm(isBlog ? blankBlog : blankCase); setFormOpen(true); setError(""); setNotice(""); };
  const beginEdit = (item: RecordItem) => {
    setFormGeneration((generation) => generation + 1);
    setEditingId(item.id);
    if (isBlog) {
      const post = item as AdminBlogPost;
      const input = { ...post };
      delete (input as Partial<AdminBlogPost>).id;
      setForm(input);
    } else {
      const project = item as AdminCaseStudy;
      const input = { ...project };
      delete (input as Partial<AdminCaseStudy>).id;
      setForm(input);
    }
    setFormOpen(true); setError(""); setNotice("");
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault(); if (!token) return;
    if (imageUploadPending) { setError("Wait for the image upload to finish before saving."); return; }
    setSaving(true); setError(""); setNotice("");
    try {
      let saved: RecordItem;
      if (isBlog) saved = (editingId === null ? await createBlogPost(token, form as BlogPostInput) : await updateBlogPost(token, editingId, form as BlogPostInput)).data;
      else saved = (editingId === null ? await createCaseStudy(token, form as CaseStudyInput) : await updateCaseStudy(token, editingId, form as CaseStudyInput)).data;
      setItems((current) => editingId === null ? [saved, ...current] : current.map((item) => item.id === editingId ? saved : item));
      setNotice(`${isBlog ? "Blog post" : "Case study"} saved.`); setFormOpen(false);
    } catch (cause) { setError(contentErrorMessage(cause, "Could not save content.")); }
    finally { setSaving(false); }
  };

  const remove = async (item: RecordItem) => {
    if (!token || !window.confirm(`Delete â€œ${item.title}â€?`)) return;
    try {
      if (isBlog) await deleteBlogPost(token, item.id); else await deleteCaseStudy(token, item.id);
      setItems((current) => current.filter((entry) => entry.id !== item.id)); setNotice("Content deleted.");
    } catch (cause) { setError(contentErrorMessage(cause, "Could not delete content.")); }
  };

  const saveOrder = async () => {
    if (!token || isBlog) return;
    setOrderSaving(true);
    try { await saveContentOrder(token, "portfolio", items.map((item) => item.id)); setNotice("Portfolio order saved."); }
    catch (cause) { setError(contentErrorMessage(cause, "Could not save project order.")); }
    finally { setOrderSaving(false); }
  };

  const updateField = (key: string, value: string) => {
    setForm((current) => ({ ...current, [key]: value }) as CaseStudyInput | BlogPostInput);
  };

  const field = (key: string, label: string, options: { area?: boolean; required?: boolean; wide?: boolean; hint?: string } = {}) => (
    <label key={key} className={`block ${options.wide ? "sm:col-span-2" : ""}`}>
      <span className={adminLabelClass}>{label}{options.required ? " *" : ""}</span>
      {options.area ? <textarea required={options.required} value={String((form as unknown as Record<string, unknown>)[key] ?? "")} onChange={(e) => updateField(key, e.target.value)} className={`${adminFieldClass} min-h-28 resize-y`} placeholder={options.hint} /> : <input required={options.required} value={String((form as unknown as Record<string, unknown>)[key] ?? "")} onChange={(e) => updateField(key, e.target.value)} className={adminFieldClass} placeholder={options.hint} />}
    </label>
  );
  const searchText = useCallback((item: RecordItem) => {
    const extra = isBlog ? (item as AdminBlogPost).category : (item as AdminCaseStudy).project_type;
    return `${item.title} ${item.excerpt} ${extra}`;
  }, [isBlog]);
  const published = useCallback((item: RecordItem) => item.is_published, []);
  const { tab, setTab, query, setQuery, setPage, publishedCount, filtered, view } = usePublishFilter(items, searchText, published);
  const groups = new Set(items.map((item) => isBlog ? (item as AdminBlogPost).category : (item as AdminCaseStudy).project_type)).size;

  const imageField = (key: "cover_image" | "author_avatar", label: string, uploadableType: "blog_post" | "case_study") => (
    <ImageUploadField
      key={`${uploadContextId}:${key}`}
      label={label}
      value={String((form as unknown as Record<string, unknown>)[key] ?? "")}
      onChange={(value) => updateField(key, value)}
      uploadableType={uploadableType}
      uploadContextId={uploadContextId}
      uploadFieldId={key}
      onPendingChange={onPendingChange}
    />
  );

  const openDetails = (item: RecordItem) => {
    const base = [
      { label: "URL slug", value: item.slug },
      { label: isBlog ? "Category" : "Project type", value: isBlog ? (item as AdminBlogPost).category : (item as AdminCaseStudy).project_type },
      { label: "Publication status", value: item.is_published ? "Published" : "Draft" },
      { label: "Display order", value: String(item.sort_order) },
      { label: "Short summary", value: item.excerpt, wide: true },
      { label: "Full content", value: item.body, wide: true },
    ];
    const extra = isBlog
      ? (() => {
          const post = item as AdminBlogPost;
          return [
            { label: "Author", value: [post.author_name, post.author_role].filter(Boolean).join(" Â· ") },
            { label: "SEO title", value: post.meta_title },
            { label: "SEO description", value: post.meta_description, wide: true },
            { label: "SEO keywords", value: post.meta_keywords, wide: true },
          ];
        })()
      : (() => {
          const project = item as AdminCaseStudy;
          return [
            { label: "Client", value: [project.client_name, project.client_role, project.client_company].filter(Boolean).join(" Â· ") },
            { label: "Client website", value: project.client_website },
            { label: "Challenge", value: project.challenge, wide: true },
            { label: "Solution", value: project.solution, wide: true },
            { label: "Results", value: project.results, wide: true },
          ];
        })();
    setDetails({
      title: item.title,
      description: item.excerpt,
      image: resolveImageUrl(item.cover_image, siteUrl),
      imageAlt: item.cover_image_alt,
      fields: [...base, ...extra],
    });
  };

  return <div className="space-y-5">
    <ModuleHeader eyebrow={isBlog ? "Blog / Overview" : "Portfolio / Overview"} title={isBlog ? "Blog Management" : "Portfolio Management"} description={isBlog ? "Create, edit, and manage blog posts for your website." : "Showcase your work and manage portfolio projects."} actions={<><button type="button" onClick={() => { setLoading(true); refresh(); }} className={feedbackSecondaryButtonClass}><RefreshCw size={15} className={loading ? "animate-spin" : ""} />Refresh</button>{!isBlog && items.length > 1 && <button type="button" disabled={orderSaving} onClick={saveOrder} className={feedbackSecondaryButtonClass}>{orderSaving ? "Savingâ€¦" : "Save order"}</button>}<button type="button" onClick={beginCreate} className={feedbackPrimaryButtonClass}><Plus size={16} />{isBlog ? "Add New Post" : "Add New Project"}</button></>} />
    {error && <p role="alert" className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}{notice && <p className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{notice}</p>}
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <FeedbackMetricCard label={isBlog ? "Total Posts" : "Total Projects"} value={String(items.length)} detail={isBlog ? "All blog posts in your system" : "All portfolio projects in your system"} tone="bg-[#EAF2FF] text-[#2878D8]" icon={<FileText size={20} />} />
      <FeedbackMetricCard label={isBlog ? "Published Posts" : "Published Projects"} value={String(publishedCount)} detail="Visible on your website" tone="bg-[#EAF2FF] text-[#2878D8]" icon={<FileText size={20} />} />
      <FeedbackMetricCard label={isBlog ? "Draft Posts" : "Draft Projects"} value={String(items.length - publishedCount)} detail="Not published yet" tone="bg-amber-50 text-amber-700" icon={<FileText size={20} />} />
      <FeedbackMetricCard label={isBlog ? "Categories" : "Project types"} value={String(groups)} detail={isBlog ? "Blog category groups" : "Project category groups"} tone="bg-[#EAF2FF] text-[#2878D8]" icon={<FolderOpen size={20} />} />
    </section>
    <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
      <ModuleTabs value={tab} onChange={setTab} tabs={[{ value: "all", label: isBlog ? "All Posts" : "All Projects", count: items.length }, { value: "published", label: "Published", count: publishedCount }, { value: "draft", label: "Drafts", count: items.length - publishedCount }]} />
      <ModuleSearch value={query} onChange={setQuery} placeholder={isBlog ? "Search posts..." : "Search projects..."} />
    </div>
    {formOpen && <form onSubmit={submit} className={`${adminCardClass} mt-5 p-5 sm:p-6`}>
      <div className="flex items-start justify-between gap-3"><div><h2 className="font-montserrat text-lg font-bold text-[#102B4E]">{editingId === null ? "Create" : "Edit"} {isBlog ? "blog post" : "case study"}</h2><p className="mt-1 text-xs text-slate-500">Long text is stored as plain text and shown in the content detail page.</p></div><button type="button" onClick={() => setFormOpen(false)} className={feedbackSecondaryButtonClass}>Close</button></div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {field("title", "Title", { required: true })}{field("slug", "URL slug", { hint: "Generated from title when empty" })}
        {field(isBlog ? "category" : "project_type", isBlog ? "Category" : "Project type", { required: true })}{imageField("cover_image", "Cover image path", isBlog ? "blog_post" : "case_study")}
        {field("cover_image_alt", "Cover image alt text")}{field("excerpt", "Short summary", { area: true, wide: true })}
        {field("body", "Full content", { area: true, required: true, wide: true, hint: "Write at least 20 characters." })}
        {!isBlog && <>{field("client_name", "Client name")}{field("client_company", "Client company")}{field("client_role", "Client role")}{field("client_website", "Client website URL")}{field("challenge", "Challenge", { area: true })}{field("solution", "Solution", { area: true })}{field("results", "Results", { area: true })}</>}
        {isBlog && <>{field("author_name", "Author name")}{field("author_role", "Author role")}{imageField("author_avatar", "Author avatar path", "blog_post")}{field("meta_title", "SEO title")}{field("meta_description", "SEO description", { area: true })}{field("meta_keywords", "SEO keywords")}</>}
        <label className="block"><span className={adminLabelClass}>Publication status</span><AdminSelect label="Publication status" value={form.status} onChange={(value) => setForm((current) => ({ ...current, status: value as "draft" | "published", is_published: value === "published" }))} options={[{ value: "draft", label: "Draft" }, { value: "published", label: "Published" }]} /></label>
        <label className="block"><span className={adminLabelClass}>Display order</span><input type="number" min="0" className={adminFieldClass} value={form.sort_order} onChange={(e) => setForm((current) => ({ ...current, sort_order: Number(e.target.value) }))} /></label>
      </div>
      <div className="mt-5 flex gap-2"><button disabled={saving || imageUploadPending} className={feedbackPrimaryButtonClass} type="submit">{saving && <LoaderCircle size={16} className="animate-spin" />}Save {isBlog ? "post" : "case study"}</button><button type="button" onClick={() => setFormOpen(false)} className={feedbackSecondaryButtonClass}>Cancel</button></div>
    </form>}
    <ModuleTable title={isBlog ? "Blog Posts" : "Portfolio Projects"} description={isBlog ? "Manage your blog posts, edit content, and update status." : "Manage your portfolio items, update details, and control their visibility."} footer={<ModulePager page={view.page} pageCount={view.pageCount} from={view.from} to={view.to} total={view.total} noun={isBlog ? "posts" : "projects"} onPage={setPage} />}>
      {loading && <p className="px-6 py-10 text-center text-sm">Loading contentâ€¦</p>}
      {!loading && filtered.length === 0 && <p className="px-6 py-12 text-center font-sora text-sm font-bold text-[#102B50]">Nothing matches this view.</p>}
      {!loading && filtered.length > 0 && <div className="overflow-x-auto"><table className={moduleTableClass}><thead className={moduleHeadClass}><tr className="border-b border-[#E6EEF9]"><th className="px-5 py-3.5 text-left">{isBlog ? "Post" : "Project"}</th><th className="px-4 py-3.5 text-left">{isBlog ? "Category" : "Type"}</th><th className="px-4 py-3.5 text-left">Status</th><th className="px-4 py-3.5 text-left">Order</th><th className="w-16 px-5 py-3.5"><span className="sr-only">Actions</span></th></tr></thead><tbody className="divide-y divide-[#E6EEF9]">{view.rows.map((item) => <tr key={item.id} className="bg-white hover:bg-[#F6FAFF]"><td className={moduleCellClass}><p className="font-semibold text-[#102B50]">{item.title}</p><p className="mt-0.5 line-clamp-1 text-xs">{item.excerpt}</p></td><td className={moduleCellClass}><span className="inline-flex rounded-full bg-[#EAF2FF] px-2.5 py-1 text-[11px] font-semibold text-[#2878D8]">{isBlog ? (item as AdminBlogPost).category : (item as AdminCaseStudy).project_type}</span></td><td className={moduleCellClass}><PublishPill published={item.is_published} /></td><td className={moduleCellClass}>{item.sort_order}</td><td className="px-5 py-3.5 text-right"><ModuleActions label={`Actions for ${item.title}`} actions={[{ label: "View details", onClick: () => openDetails(item) }, { label: "Edit", onClick: () => beginEdit(item) }, { label: "Delete", danger: true, onClick: () => void remove(item) }]} /></td></tr>)}</tbody></table></div>}
    </ModuleTable>
    <ModuleDetailsModal item={details} onClose={() => setDetails(null)} />
  </div>;
}
