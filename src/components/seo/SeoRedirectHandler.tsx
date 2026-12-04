import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { publicJson } from "../../features/admin/api/client";

type RedirectRow = { from_path: string; to_path: string; status_code: number };
export default function SeoRedirectHandler() {
  const location = useLocation();
  const navigate = useNavigate();
  const [redirects, setRedirects] = useState<RedirectRow[] | null>(null);
  const skippedPath = useRef("");
  useEffect(() => {
    let cancelled = false;
    void publicJson<{ data?: RedirectRow[] }>("/api/seo/redirects")
      .then((payload) => { if (!cancelled) setRedirects(payload?.data ?? []); });
    return () => { cancelled = true; };
  }, []);
  useEffect(() => {
    if (!redirects) return;
    if (skippedPath.current === location.pathname) { skippedPath.current = ""; return; }
    const currentPath = location.pathname.replace(/\/+$/, "") || "/";
    const redirect = redirects.find((entry) => entry.from_path === currentPath);
    if (!redirect) return;
    skippedPath.current = redirect.to_path;
    navigate(redirect.to_path, { replace: true });
  }, [redirects, location.pathname, navigate]);
  return null;
}
