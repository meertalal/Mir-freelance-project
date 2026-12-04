import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Mail, RefreshCw } from "lucide-react";
import { useAdminAuth } from "../context/adminAuth";
import {
  listSubmissions,
  type SubmissionListResult,
  type SubmissionStatus,
} from "../api/submissions";
import { ApiError } from "../api/client";
import { FeedbackMetricCard, feedbackSecondaryButtonClass } from "../components/feedback/FeedbackUiPrimitives";
import { ModuleActions, ModuleHeader, ModulePager, ModuleSearch, ModuleTable, ModuleTabs, moduleCellClass, moduleHeadClass, moduleTableClass } from "../components/module/AdminListChrome";

const statuses: SubmissionStatus[] = ["new", "read", "archived"];

function formatDate(value: string) {
  return new Date(value).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function AdminSubmissionsPage() {
  const { token } = useAdminAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const rawStatus = searchParams.get("status");
  const status = statuses.includes(rawStatus as SubmissionStatus)
    ? (rawStatus as SubmissionStatus)
    : null;
  const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);
  const search = searchParams.get("q") ?? "";
  const [searchInput, setSearchInput] = useState(search);

  const [data, setData] = useState<SubmissionListResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [reloadVersion, setReloadVersion] = useState(0);

  useEffect(() => {
    if (!token) return;

    let cancelled = false;

    listSubmissions(token, { page, perPage: 20, status, search })
      .then((result) => {
        if (!cancelled) setData(result);
      })
      .catch((cause) => {
        if (!cancelled) {
          setError(
            cause instanceof ApiError ? cause.message : "Could not load messages.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [token, page, status, search, reloadVersion]);

  useEffect(() => {
    const trimmed = searchInput.trim();

    if (trimmed === search) return;

    const timer = window.setTimeout(() => {
      setSearchParams(
        (previous) => {
          const params = new URLSearchParams(previous);

          if (trimmed !== "") {
            params.set("q", trimmed);
          } else {
            params.delete("q");
          }

          params.delete("page");

          return params;
        },
        { replace: true },
      );
    }, 350);

    return () => window.clearTimeout(timer);
  }, [searchInput, search, setSearchParams]);

  const setStatus = (next: SubmissionStatus | null) => {
    setLoading(true);
    setError("");
    const params = new URLSearchParams(searchParams);
    if (next) params.set("status", next);
    else params.delete("status");
    params.delete("page");
    setSearchParams(params);
  };

  const goToPage = (next: number) => {
    setLoading(true);
    setError("");
    const params = new URLSearchParams(searchParams);
    if (next <= 1) {
      params.delete("page");
    } else {
      params.set("page", String(next));
    }
    setSearchParams(params);
  };

  const counts = data?.meta.counts;
  const total = data?.meta.total ?? 0;
  const pages = data?.meta.pages ?? 0;

  const allCount = counts ? counts.new + counts.read + counts.archived : 0;
  const statusLabel = (value: SubmissionStatus) => value === "new" ? "New" : value === "read" ? "Read" : "Archived";

  return (
    <div className="space-y-5">
      <ModuleHeader eyebrow="Messages / Overview" title="Message Submissions" description="Manage and respond to messages, inquiries, and contact form submissions from your website." actions={<button type="button" onClick={() => { setLoading(true); setReloadVersion((version) => version + 1); }} className={feedbackSecondaryButtonClass}><RefreshCw size={15} className={loading ? "animate-spin" : ""} />Refresh</button>} />
      {error && <p role="alert" className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <FeedbackMetricCard label="Total Messages" value={String(allCount)} detail="All submissions from website" tone="bg-[#EAF2FF] text-[#2878D8]" icon={<Mail size={20} />} />
        <FeedbackMetricCard label="New Messages" value={String(counts?.new ?? 0)} detail="Unread and not yet replied" tone="bg-[#EAF2FF] text-[#2878D8]" icon={<Mail size={20} />} />
        <FeedbackMetricCard label="Read" value={String(counts?.read ?? 0)} detail="Opened by the team" tone="bg-amber-50 text-amber-700" icon={<Mail size={20} />} />
        <FeedbackMetricCard label="Archived" value={String(counts?.archived ?? 0)} detail="Closed submissions" tone="bg-[#EAF2FF] text-[#2878D8]" icon={<Mail size={20} />} />
      </section>
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <ModuleTabs value={status ?? "all"} onChange={(value) => setStatus(value === "all" ? null : value as SubmissionStatus)} tabs={[{ value: "all", label: "All Messages", count: allCount }, ...statuses.map((value) => ({ value, label: statusLabel(value), count: counts?.[value] ?? 0 }))]} />
        <ModuleSearch value={searchInput} onChange={setSearchInput} placeholder="Search messages..." />
      </div>
      <ModuleTable title="Message List" description="View, manage, and respond to all contact form submissions." footer={<ModulePager page={page} pageCount={Math.max(pages, 1)} from={total ? (page - 1) * 20 + 1 : 0} to={Math.min(page * 20, total)} total={total} noun="messages" onPage={goToPage} />}>
        {loading && <p className="px-6 py-10 text-center text-sm">Loading...</p>}
        {!loading && data && data.data.length === 0 && <p className="px-6 py-12 text-center font-sora text-sm font-bold text-[#102B50]">No messages in this view.</p>}
        {!loading && data && data.data.length > 0 && (
          <div className="overflow-x-auto">
            <table className={moduleTableClass}>
              <thead className={moduleHeadClass}><tr className="border-b border-[#E6EEF9]"><th className="px-5 py-3.5 text-left">Sender</th><th className="px-4 py-3.5 text-left">Subject / Message</th><th className="px-4 py-3.5 text-left">Service</th><th className="px-4 py-3.5 text-left">Status</th><th className="px-4 py-3.5 text-left">Received</th><th className="w-16 px-5 py-3.5"><span className="sr-only">Actions</span></th></tr></thead>
              <tbody className="divide-y divide-[#E6EEF9]">{data.data.map((submission) => <tr key={submission.id} className="bg-white hover:bg-[#F6FAFF]"><td className={moduleCellClass}><p className="font-semibold text-[#102B50]">{submission.full_name}</p><p className="mt-0.5 text-xs">{submission.email}</p></td><td className={`${moduleCellClass} max-w-xs`}><p className="font-semibold text-[#102B50]">{submission.subject || submission.project_type}</p><p className="mt-0.5 line-clamp-1 text-xs">{submission.message}</p></td><td className={moduleCellClass}><span className="inline-flex rounded-full bg-[#EAF2FF] px-2.5 py-1 text-[11px] font-semibold text-[#2878D8]">{submission.project_type || "General"}</span></td><td className={moduleCellClass}><span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold capitalize text-emerald-700 ring-1 ring-inset ring-emerald-200">{statusLabel(submission.status)}</span></td><td className={moduleCellClass}>{formatDate(submission.created_at)}</td><td className="px-5 py-3.5 text-right"><ModuleActions label={`Actions for ${submission.full_name}`} actions={[{ label: "Open", onClick: () => navigate(`/admin/submissions/${submission.id}`) }]} /></td></tr>)}</tbody>
            </table>
          </div>
        )}
      </ModuleTable>
    </div>
  );
}
