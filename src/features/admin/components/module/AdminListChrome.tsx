import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, MoreVertical, Search } from "lucide-react";
import { feedbackCardClass } from "../feedback/FeedbackUiPrimitives";

export function ModuleHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="font-inter text-xs font-semibold uppercase tracking-[0.16em] text-[#2878D8]">{eyebrow}</p>
        <h1 className="mt-3 font-sora text-[2rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#102B50] sm:text-[2.375rem]">{title}</h1>
        <p className="mt-4 max-w-2xl font-inter text-[15px] leading-7 text-[#64748B]">{description}</p>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function ModuleTabs({
  tabs,
  value,
  onChange,
}: {
  tabs: { value: string; label: string; count: number; icon?: ReactNode }[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist">
      {tabs.map((tab) => {
        const active = tab.value === value;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.value)}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-inter text-sm font-semibold transition ${
              active ? "bg-[#102B50] text-white shadow-[0_6px_18px_rgba(9,47,88,0.18)]" : "border border-[#E1EAF6] bg-white text-[#102B50] hover:border-[#2878D8] hover:text-[#2878D8]"
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
            <span className={`rounded-full px-2 py-0.5 text-[11px] ${active ? "bg-white/15 text-white" : "bg-[#F1F6FD] text-[#64748B]"}`}>{tab.count}</span>
          </button>
        );
      })}
    </div>
  );
}

export function ModuleSearch({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <label className="relative min-w-[180px] flex-1 sm:max-w-xs">
      <span className="sr-only">{placeholder}</span>
      <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#2878D8]" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-xl border border-[#E1EAF6] bg-white pl-9 pr-3 font-inter text-sm text-[#102B50] outline-none transition placeholder:text-[#94A3B8] focus:border-[#2878D8] focus:ring-4 focus:ring-[#2878D8]/10"
      />
    </label>
  );
}

export function PublishPill({ published }: { published: boolean }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${published ? "bg-emerald-50 text-emerald-700 ring-emerald-200" : "bg-slate-100 text-slate-600 ring-slate-200"}`}>
      {published ? "Published" : "Draft"}
    </span>
  );
}

export function ModuleTable({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <section className={`${feedbackCardClass} overflow-hidden`}>
      <div className="border-b border-[#E6EEF9] px-4 py-4 sm:px-6">
        <h2 className="font-sora text-base font-bold text-[#102B50]">{title}</h2>
        <p className="mt-1 font-inter text-xs text-[#64748B]">{description}</p>
      </div>
      {children}
      {footer}
    </section>
  );
}

export function ModulePager({
  page,
  pageCount,
  from,
  to,
  total,
  noun,
  onPage,
}: {
  page: number;
  pageCount: number;
  from: number;
  to: number;
  total: number;
  noun: string;
  onPage: (page: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EEF9] px-4 py-3.5 sm:px-6">
      <p className="font-inter text-xs text-[#71819A]">Showing {total ? from : 0}–{to} of {total} {noun}</p>
      <div className="flex items-center gap-1.5">
        <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => onPage(page - 1)} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E1EAF6] bg-white text-[#2878D8] disabled:opacity-40"><ChevronLeft size={16} /></button>
        <span className="min-w-16 text-center font-inter text-xs font-semibold text-[#64748B]">Page {page} of {Math.max(pageCount, 1)}</span>
        <button type="button" aria-label="Next page" disabled={page >= pageCount} onClick={() => onPage(page + 1)} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E1EAF6] bg-white text-[#2878D8] disabled:opacity-40"><ChevronRight size={16} /></button>
      </div>
    </div>
  );
}

export function ModuleActions({
  label,
  actions,
}: {
  label: string;
  actions: { label: string; onClick: () => void; danger?: boolean }[];
}) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Node && buttonRef.current?.contains(target)) return;
      if (target instanceof Element && target.closest("[data-module-menu]")) return;
      setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={() => {
          const rect = buttonRef.current?.getBoundingClientRect();
          if (rect) setPos({ top: rect.bottom + 6, left: Math.max(8, rect.right - 168) });
          setOpen((current) => !current);
        }}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6FAFF] text-[#64748B] transition hover:bg-[#EAF2FF] hover:text-[#2878D8]"
      >
        <MoreVertical size={17} />
      </button>
      {open && createPortal(
        <div data-module-menu role="menu" className="fixed z-[70] w-44 rounded-xl border border-[#E1EAF6] bg-white p-1.5 shadow-[0_16px_44px_rgba(9,47,88,0.18)]" style={{ top: pos.top, left: pos.left }}>
          {actions.map((action) => (
            <button
              key={action.label}
              type="button"
              role="menuitem"
              onClick={() => { setOpen(false); action.onClick(); }}
              className={`block w-full rounded-lg px-3 py-2 text-left font-inter text-xs font-semibold ${action.danger ? "text-rose-600 hover:bg-rose-50" : "text-[#344968] hover:bg-[#F6FAFF]"}`}
            >
              {action.label}
            </button>
          ))}
        </div>,
        document.body,
      )}
    </>
  );
}

export const moduleTableClass = "w-full min-w-[720px] border-collapse text-left";
export const moduleHeadClass = "bg-[#F7FAFF] font-inter text-[11px] uppercase tracking-wide text-[#64748B]";
export const moduleCellClass = "px-4 py-3.5 font-inter text-sm text-[#64748B]";

export function pageSlice<T>(items: T[], page: number, size = 5) {
  const pageCount = Math.max(1, Math.ceil(items.length / size));
  const safePage = Math.min(page, pageCount);
  const start = (safePage - 1) * size;
  return {
    page: safePage,
    pageCount,
    rows: items.slice(start, start + size),
    from: items.length ? start + 1 : 0,
    to: Math.min(start + size, items.length),
    total: items.length,
  };
}

export function formatUpdated(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString(undefined, { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
}
