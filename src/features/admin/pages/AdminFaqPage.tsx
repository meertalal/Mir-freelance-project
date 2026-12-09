import { useCallback, useEffect, useState, type FormEvent } from "react";
import { ArrowDown, ArrowUp, FileText, Layers, LoaderCircle, Plus, RefreshCw } from "lucide-react";
import { homeFaqs } from "../../home/data/faq.data";
import { faqCategories } from "../../faq/data/faq-page.data";
import { ApiError } from "../api/client";
import { createFaq, deleteFaq, listFaqs, reorderFaqs, updateFaq, type FaqEntry } from "../api/tools";
import { useAdminAuth } from "../context/adminAuth";
import { adminCardClass, adminFieldClass, adminLabelClass } from "../admin.styles";
import { FeedbackMetricCard, feedbackPrimaryButtonClass, feedbackSecondaryButtonClass } from "../components/feedback/FeedbackUiPrimitives";
import { ModuleActions, ModuleHeader, ModulePager, ModuleSearch, ModuleTable, ModuleTabs, PublishPill } from "../components/module/AdminListChrome";
import { moduleCellClass, moduleHeadClass, moduleTableClass } from "../components/module/adminListUtils";
import { usePublishFilter } from "../hooks/usePublishFilter";
import ModuleDetailsModal, { type ModuleDetailItem } from "../components/module/ModuleDetailsModal";

const blank: Omit<FaqEntry, "id"> = { category: "General", question: "", answer: "", sort_order: 0, is_published: true };
const faqSearch = (item: FaqEntry) => `${item.question} ${item.answer} ${item.category}`;
const faqPublished = (item: FaqEntry) => item.is_published;
export default function AdminFaqPage() {
  const { token } = useAdminAuth();
  const [items, setItems] = useState<FaqEntry[]>([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState<number | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [details, setDetails] = useState<ModuleDetailItem | null>(null);
  const refresh = useCallback(() => { if (!token) return; listFaqs(token).then((r) => setItems(r.data)).catch((e) => setError(e instanceof ApiError ? e.message : "Could not load FAQs.")).finally(() => setLoading(false)); }, [token]);
  useEffect(() => { refresh(); }, [refresh]);
  const startEdit = (item: FaqEntry) => { setEditing(item.id); setForm({ category: item.category, question: item.question, answer: item.answer, sort_order: item.sort_order, is_published: item.is_published }); setFormOpen(true); setError(""); setNotice(""); };
  const save = async (event: FormEvent) => { event.preventDefault(); if (!token) return; setSaving(true); setError(""); try { const result = editing === null ? await createFaq(token, form) : await updateFaq(token, editing, form); setItems((current) => editing === null ? [...current, result.data] : current.map((item) => item.id === editing ? result.data : item)); setNotice("FAQ saved."); setFormOpen(false); setForm(blank); setEditing(null); } catch (e) { setError(e instanceof Error ? e.message : "Could not save FAQ."); } finally { setSaving(false); } };
  const remove = async (item: FaqEntry) => { if (!token || !window.confirm("Delete this FAQ?")) return; try { await deleteFaq(token, item.id); setItems((current) => current.filter((entry) => entry.id !== item.id)); setNotice("FAQ deleted."); } catch (e) { setError(e instanceof Error ? e.message : "Could not delete FAQ."); } };
  const importCurrent = async () => {
    if (!token) return;
    const rows: Omit<FaqEntry, "id">[] = [
      ...homeFaqs.map((item, i) => ({ ...blank, category: "Home", question: item.question, answer: item.answer, sort_order: (i + 1) * 10 })),
      ...faqCategories.flatMap((category) => category.items.map((item, i) => ({ ...blank, category: category.title, question: item.question, answer: item.answer, sort_order: (i + 1) * 10 }))),
    ];
    const unique = [...new Map(rows.map((row) => [`${row.category.toLowerCase()}|${row.question.toLowerCase()}`, row])).values()];
    setSaving(true); setError("");
    try { const created: FaqEntry[] = []; for (const row of unique) created.push((await createFaq(token, row)).data); setItems(created); setNotice(`Imported ${created.length} existing questions.`); }
    catch (e) { setError(e instanceof Error ? `${e.message} Import may be partial; review the list before retrying.` : "Could not import FAQs."); refresh(); }
    finally { setSaving(false); }
  };
  const moveFaq = (id: number, direction: -1 | 1) => {
    const item = filtered.find((entry) => entry.id === id);
    if (!item) return;
    const categoryItems = filtered.filter((entry) => entry.category === item.category);
    const categoryIndex = categoryItems.findIndex((entry) => entry.id === id);
    const neighbor = categoryItems[categoryIndex + direction];
    if (!neighbor) return;

    setItems((current) => {
      const currentIndex = current.findIndex((entry) => entry.id === item.id);
      const neighborIndex = current.findIndex((entry) => entry.id === neighbor.id);
      if (currentIndex < 0 || neighborIndex < 0) return current;
      const next = [...current];
      [next[currentIndex], next[neighborIndex]] = [next[neighborIndex], next[currentIndex]];
      return next.map((entry, orderIndex) => ({
        ...entry,
        sort_order: (orderIndex + 1) * 10,
      }));
    });
  };
  const saveOrder = async () => { if (!token) return; try { await reorderFaqs(token, items.map(({ id }) => ({ id }))); setNotice("FAQ order saved."); } catch (e) { setError(e instanceof Error ? e.message : "Could not save order."); } };
  const { tab, setTab, query, setQuery, setPage, publishedCount, filtered, view } = usePublishFilter(items, faqSearch, faqPublished);
  const categories = new Set(items.map((item) => item.category)).size;

  return <div className="space-y-5">
    <ModuleHeader eyebrow="FAQs / Overview" title="FAQ Management" description="Create, organize, and manage frequently asked questions for your website." actions={<><button type="button" onClick={() => { setLoading(true); refresh(); }} className={feedbackSecondaryButtonClass}><RefreshCw size={15} className={loading ? "animate-spin" : ""} />Refresh</button>{items.length > 1 && <button type="button" onClick={saveOrder} className={feedbackSecondaryButtonClass}>Save order</button>}<button type="button" onClick={() => { setEditing(null); setForm(blank); setFormOpen(true); }} className={feedbackPrimaryButtonClass}><Plus size={16}/>Add FAQ</button></>} />
    {error && <p role="alert" className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}{notice && <p className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{notice}</p>}
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <FeedbackMetricCard label="Total FAQs" value={String(items.length)} detail="All questions in your system" tone="bg-[#EAF2FF] text-[#2878D8]" icon={<FileText size={20} />} />
      <FeedbackMetricCard label="Categories" value={String(categories)} detail="FAQ category groups" tone="bg-[#EAF2FF] text-[#2878D8]" icon={<Layers size={20} />} />
      <FeedbackMetricCard label="Published FAQs" value={String(publishedCount)} detail="Visible on your website" tone="bg-[#EAF2FF] text-[#2878D8]" icon={<FileText size={20} />} />
      <FeedbackMetricCard label="Draft FAQs" value={String(items.length - publishedCount)} detail="Not published yet" tone="bg-amber-50 text-amber-700" icon={<FileText size={20} />} />
    </section>
    <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
      <ModuleTabs value={tab} onChange={setTab} tabs={[{ value: "all", label: "All FAQs", count: items.length }, { value: "published", label: "Published", count: publishedCount }, { value: "draft", label: "Drafts", count: items.length - publishedCount }]} />
      <ModuleSearch value={query} onChange={setQuery} placeholder="Search FAQs..." />
    </div>
    {formOpen && <form onSubmit={save} className={`${adminCardClass} p-5 sm:p-6`}><div className="grid gap-4 sm:grid-cols-2"><label><span className={adminLabelClass}>Category *</span><input required maxLength={120} className={adminFieldClass} value={form.category} onChange={(e) => setForm((c) => ({ ...c, category: e.target.value }))} placeholder="Home, Pricing, Support…"/></label><label><span className={adminLabelClass}>Question *</span><input required maxLength={500} className={adminFieldClass} value={form.question} onChange={(e) => setForm((c) => ({ ...c, question: e.target.value }))}/></label><label className="sm:col-span-2"><span className={adminLabelClass}>Answer *</span><textarea required className={`${adminFieldClass} min-h-28 resize-y`} value={form.answer} onChange={(e) => setForm((c) => ({ ...c, answer: e.target.value }))}/></label><label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" checked={form.is_published} onChange={(e) => setForm((c) => ({ ...c, is_published: e.target.checked }))}/>Published on the website</label></div><div className="mt-4 flex gap-2"><button disabled={saving} className={feedbackPrimaryButtonClass}>{saving && <LoaderCircle size={16} className="animate-spin"/>}Save FAQ</button><button type="button" onClick={() => setFormOpen(false)} className={feedbackSecondaryButtonClass}>Cancel</button></div></form>}
    <ModuleTable title="Frequently Asked Questions" description="Manage, edit, and organize your FAQs." footer={<ModulePager page={view.page} pageCount={view.pageCount} from={view.from} to={view.to} total={view.total} noun="FAQs" onPage={setPage} />}>
      {loading && <p className="px-6 py-10 text-center text-sm">Loading FAQs…</p>}
      {!loading && filtered.length === 0 && <div className="px-6 py-12 text-center"><p className="font-sora text-sm font-bold text-[#102B50]">No FAQs match this view</p>{items.length === 0 && <button disabled={saving} type="button" onClick={importCurrent} className={`${feedbackPrimaryButtonClass} mt-4`}>Import existing FAQs</button>}</div>}
      {!loading && filtered.length > 0 && (
        <div className="overflow-x-auto">
          <table className={moduleTableClass}>
            <thead className={moduleHeadClass}>
              <tr className="border-b border-[#E6EEF9]">
                <th className="px-5 py-3.5 text-left">Question</th>
                <th className="px-4 py-3.5 text-left">Category</th>
                <th className="px-4 py-3.5 text-left">Status</th>
                <th className="px-4 py-3.5 text-left">Order</th>
                <th className="w-16 px-5 py-3.5"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6EEF9]">
              {view.rows.map((item) => {
                const categoryItems = filtered.filter((entry) => entry.category === item.category);
                const categoryIndex = categoryItems.findIndex((entry) => entry.id === item.id);
                const canMoveUp = categoryIndex > 0;
                const canMoveDown = categoryIndex < categoryItems.length - 1;
                return (
                  <tr key={item.id} className="bg-white hover:bg-[#F6FAFF]">
                    <td className={moduleCellClass}>
                      <p className="font-semibold text-[#102B50]">{item.question}</p>
                      <p className="mt-0.5 line-clamp-1 text-xs">{item.answer}</p>
                    </td>
                    <td className={moduleCellClass}>
                      <span className="inline-flex rounded-full bg-[#EAF2FF] px-2.5 py-1 text-[11px] font-semibold text-[#2878D8]">{item.category}</span>
                    </td>
                    <td className={moduleCellClass}><PublishPill published={item.is_published} /></td>
                    <td className={moduleCellClass}>
                      <div className="flex items-center gap-2">
                        <span>{item.sort_order}</span>
                        <button type="button" disabled={!canMoveUp} aria-label={`Move ${item.question} up`} onClick={() => moveFaq(item.id, -1)} className="rounded p-1 text-[#2878D8] disabled:opacity-30"><ArrowUp size={14} /></button>
                        <button type="button" disabled={!canMoveDown} aria-label={`Move ${item.question} down`} onClick={() => moveFaq(item.id, 1)} className="rounded p-1 text-[#2878D8] disabled:opacity-30"><ArrowDown size={14} /></button>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <ModuleActions label={`Actions for ${item.question}`} actions={[
                        { label: "View details", onClick: () => setDetails({ title: item.question, description: item.category, fields: [{ label: "Category", value: item.category }, { label: "Status", value: item.is_published ? "Published" : "Draft" }, { label: "Display order", value: String(item.sort_order) }, { label: "Answer", value: item.answer, wide: true }] }) },
                        { label: "Edit", onClick: () => startEdit(item) },
                        { label: "Delete", danger: true, onClick: () => void remove(item) },
                      ]} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </ModuleTable>
    <ModuleDetailsModal item={details} onClose={() => setDetails(null)} />
  </div>;
}
