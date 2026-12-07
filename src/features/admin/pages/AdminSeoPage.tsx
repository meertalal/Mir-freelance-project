import { useCallback, useEffect, useState, type FormEvent } from "react";
import { LoaderCircle, Plus, Trash2 } from "lucide-react";
import { useAdminAuth } from "../context/adminAuth";
import ImageUploadField from "../components/ImageUploadField";
import usePendingImageUploads from "../hooks/usePendingImageUploads";
import { siteUrl } from "../../../data/seo.data";
import { resolveImageUrl } from "../../../utils/resolveImageUrl";
import { ApiError } from "../api/client";
import { createRedirect, deleteRedirect, listRedirects, listSeoPages, saveSeoPage, type PageSeoEntry, type RedirectEntry } from "../api/tools";
import { adminCardClass, adminDangerButtonClass, adminFieldClass, adminHeadingClass, adminLabelClass, adminPrimaryButtonClass, adminSubheadingClass } from "../admin.styles";
import AdminSelect from "../components/AdminSelect";

const knownPages = ["/", "/services", "/services/:slug", "/process", "/about", "/portfolio", "/portfolio/:slug", "/contact", "/pricing", "/faq", "/blog", "/blog/:slug", "/privacy", "/terms", "/cookies"];
const blankSeo: PageSeoEntry = { path: "/", title: "", description: "", og_title: "", og_description: "", og_image: "" };
export default function AdminSeoPage() {
  const { token } = useAdminAuth();
  const [pages, setPages] = useState<PageSeoEntry[]>([]);
  const [redirects, setRedirects] = useState<RedirectEntry[]>([]);
  const [seo, setSeo] = useState(blankSeo);
  const [seoGeneration, setSeoGeneration] = useState(0);
  const [fromPath, setFromPath] = useState("");
  const [toPath, setToPath] = useState("");
  const [redirectCode, setRedirectCode] = useState<301 | 302>(301);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const { hasPending, onPendingChange } = usePendingImageUploads();
  const uploadContextId = `seo:${seo.path}:${seoGeneration}`;
  const imageUploadPending = hasPending(uploadContextId);
  const refresh = useCallback(() => { if (!token) return; Promise.all([listSeoPages(token), listRedirects(token)]).then(([p, r]) => { setPages(p.data); setRedirects(r.data); }).catch((e) => setError(e instanceof ApiError ? e.message : "Could not load SEO settings.")).finally(() => setLoading(false)); }, [token]);
  useEffect(() => { refresh(); }, [refresh]);
  const choosePath = (path: string) => { setSeoGeneration((generation) => generation + 1); const found = pages.find((entry) => entry.path === path); setSeo(found ? { ...found } : { ...blankSeo, path }); };
  const save = async (event: FormEvent) => { event.preventDefault(); if (!token) return; if (imageUploadPending) { setError("Wait for the image upload to finish before saving."); return; } setSaving(true); setError(""); try { const result = await saveSeoPage(token, seo); setPages((current) => [...current.filter((entry) => entry.path !== result.data.path), result.data].sort((a, b) => a.path.localeCompare(b.path))); setNotice("Page SEO saved."); } catch (e) { setError(e instanceof Error ? e.message : "Could not save SEO."); } finally { setSaving(false); } };
  const addRedirect = async (event: FormEvent) => { event.preventDefault(); if (!token) return; setError(""); try { const result = await createRedirect(token, { from_path: fromPath, to_path: toPath, status_code: redirectCode }); setRedirects((current) => [result.data, ...current]); setFromPath(""); setToPath(""); setNotice("Redirect added."); } catch (e) { setError(e instanceof Error ? e.message : "Could not add redirect."); } };
  const removeRedirect = async (item: RedirectEntry) => { if (!token || !window.confirm(`Delete redirect ${item.from_path}?`)) return; try { await deleteRedirect(token, item.id); setRedirects((current) => current.filter((entry) => entry.id !== item.id)); setNotice("Redirect deleted."); } catch (e) { setError(e instanceof Error ? e.message : "Could not delete redirect."); } };
  return <div>
    <h1 className={adminHeadingClass}>SEO controls</h1><p className={adminSubheadingClass}>Set search and social previews for each route, and preserve old URLs with redirects.</p>
    {error && <p role="alert" className="mt-4 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}{notice && <p className="mt-4 rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{notice}</p>}
    <section className={`${adminCardClass} mt-5 p-5 sm:p-6`}><div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="font-montserrat text-lg font-bold text-[#102B4E]">Page metadata</h2><p className="mt-1 text-sm text-slate-500">Title and description update the browser, search listing, and social preview.</p></div><label className="block w-full sm:w-64"><span className={adminLabelClass}>Website page</span><AdminSelect label="Website page" value={seo.path} onChange={choosePath} options={[...knownPages, ...(seo.path.startsWith("/") && !knownPages.includes(seo.path) ? [seo.path] : [])].map((path) => ({ value: path, label: path === "/" ? "Home page" : path }))} /></label></div>
      {loading ? (
        <p className="py-8 text-sm text-slate-500">Loading page metadataâ€¦</p>
      ) : (
        <>
          <form onSubmit={save} className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className={adminLabelClass}>Page title</span>
              <input
                maxLength={200}
                className={adminFieldClass}
                value={seo.title}
                onChange={(event) =>
                  setSeo((current) => ({ ...current, title: event.target.value }))
                }
                placeholder="Custom title Â· Mir Talal"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className={adminLabelClass}>Description</span>
              <textarea
                maxLength={320}
                className={`${adminFieldClass} min-h-20 resize-y`}
                value={seo.description}
                onChange={(event) =>
                  setSeo((current) => ({
                    ...current,
                    description: event.target.value,
                  }))
                }
                placeholder="A concise description for search results"
              />
            </label>
            <label>
              <span className={adminLabelClass}>Social preview title</span>
              <input
                maxLength={200}
                className={adminFieldClass}
                value={seo.og_title}
                onChange={(event) =>
                  setSeo((current) => ({
                    ...current,
                    og_title: event.target.value,
                  }))
                }
              />
            </label>
            <div>
              <ImageUploadField
                key={uploadContextId}
                label="Social preview image path"
                value={seo.og_image}
                onChange={(og_image) =>
                  setSeo((current) => ({ ...current, og_image }))
                }
                uploadableType="site_asset"
                uploadContextId={uploadContextId}
                uploadFieldId="og_image"
                onPendingChange={onPendingChange}
              />
            </div>
            <label className="block sm:col-span-2">
              <span className={adminLabelClass}>Social preview description</span>
              <textarea
                maxLength={320}
                className={`${adminFieldClass} min-h-20 resize-y`}
                value={seo.og_description}
                onChange={(event) =>
                  setSeo((current) => ({
                    ...current,
                    og_description: event.target.value,
                  }))
                }
              />
            </label>
            <div className="sm:col-span-2">
              <button
                disabled={saving || imageUploadPending}
                className={adminPrimaryButtonClass}
              >
                {saving && <LoaderCircle size={16} className="animate-spin" />}
                Save page SEO
              </button>
            </div>
          </form>
          <div className="mt-6 max-w-xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <p className="border-b border-slate-100 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Social share preview
            </p>
            {seo.og_image ? (
              <img
                src={resolveImageUrl(seo.og_image, siteUrl)}
                alt=""
                className="aspect-[1.91/1] w-full bg-slate-100 object-cover"
              />
            ) : (
              <div className="flex aspect-[1.91/1] items-center justify-center bg-gradient-to-br from-[#092F58] to-[#2B7CFF] text-xl font-bold text-white">
                Mir Talal
              </div>
            )}
            <div className="p-4">
              <p className="text-[10px] uppercase text-slate-400">
                mirtalal.com{seo.path}
              </p>
              <p className="mt-1 line-clamp-2 font-semibold text-[#17375E]">
                {seo.og_title || seo.title || "Page title preview"}
              </p>
              <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                {seo.og_description ||
                  seo.description ||
                  "Your page description will appear here."}
              </p>
            </div>
          </div>
        </>
      )}</section>
    <section className={`${adminCardClass} mt-5 p-5 sm:p-6`}><h2 className="font-montserrat text-lg font-bold text-[#102B4E]">URL redirects</h2><p className="mt-1 text-sm text-slate-500">Redirect visitors from an old local path to its new location.</p><form onSubmit={addRedirect} className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_120px_auto]"><label><span className={adminLabelClass}>From path</span><input required className={adminFieldClass} value={fromPath} onChange={(e) => setFromPath(e.target.value)} placeholder="/old-page"/></label><label><span className={adminLabelClass}>To path</span><input required className={adminFieldClass} value={toPath} onChange={(e) => setToPath(e.target.value)} placeholder="/new-page"/></label><label><span className={adminLabelClass}>Type</span><AdminSelect label="Redirect type" value={String(redirectCode)} onChange={(value) => setRedirectCode(Number(value) as 301 | 302)} options={[{ value: "301", label: "301 permanent" }, { value: "302", label: "302 temporary" }]} /></label><div className="flex items-end"><button className={adminPrimaryButtonClass}><Plus size={15}/>Add</button></div></form><div className="mt-4 divide-y divide-slate-100">{redirects.map((item) => <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3"><p className="font-mono text-xs text-[#244563]">{item.from_path}<span className="px-2 text-slate-400">â†’</span>{item.to_path}<span className="ml-2 text-slate-400">{item.status_code}</span></p><button type="button" onClick={() => removeRedirect(item)} className={adminDangerButtonClass}><Trash2 size={14}/>Delete</button></div>)}{!loading && redirects.length === 0 && <p className="py-5 text-sm text-slate-500">No redirects configured.</p>}</div></section>
    <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-800"><span className="font-bold">Preview note</span><span>Social apps cache previews. After changing a page image or title, share the URL again or refresh it in the platformâ€™s link debugger. Redirects currently run in the site app after it loads; server-level HTTP redirects require hosting configuration.</span></div>
  </div>;
}
