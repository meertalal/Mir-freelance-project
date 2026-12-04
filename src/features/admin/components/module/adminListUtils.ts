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
