import { useMemo, useState } from "react";
import { pageSlice } from "../components/module/AdminListChrome";

export function usePublishFilter<T>(
  items: readonly T[],
  searchText: (item: T) => string,
  isPublished: (item: T) => boolean,
) {
  const [tab, setTabState] = useState("all");
  const [query, setQueryState] = useState("");
  const [page, setPage] = useState(1);
  const publishedCount = items.filter(isPublished).length;
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesTab = tab === "all" || (tab === "published" ? isPublished(item) : !isPublished(item));
      return matchesTab && searchText(item).toLowerCase().includes(needle);
    });
  }, [items, tab, query, searchText, isPublished]);

  return {
    tab,
    setTab: (value: string) => {
      setTabState(value);
      setPage(1);
    },
    query,
    setQuery: (value: string) => {
      setQueryState(value);
      setPage(1);
    },
    page,
    setPage,
    publishedCount,
    filtered,
    view: pageSlice(filtered, page),
  };
}
