import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Seo from "../seo/Seo";
import PageLoader from "../shared/PageLoader";
import CookieConsent from "../shared/CookieConsent";
import SeoRedirectHandler from "../seo/SeoRedirectHandler";
import AutoRevealRoot from "../shared/AutoRevealRoot";
import "../../features/home/styles/home-layout-theme.css";

export default function MainLayout() {
  const location = useLocation();
  const usesHomeTheme =
    location.pathname === "/" ||
    location.pathname.replace(/\/+$/, "") === "/about";

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const scrollBehavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";

    if (location.hash) {
      const id = location.hash.replace("#", "");
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: scrollBehavior,
          block: "start",
        });
      }, 50);

      return () => window.clearTimeout(timer);
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: scrollBehavior,
    });
  }, [location.pathname, location.hash]);

  return (
    <div className={usesHomeTheme ? "main-layout main-layout-home" : "main-layout"}>
      <Seo />
      <SeoRedirectHandler />
      <Navbar />
      <main>
        <Suspense fallback={<PageLoader />}>
          <AutoRevealRoot mode="site">
            <Outlet />
          </AutoRevealRoot>
        </Suspense>
      </main>
      <Footer />
      <CookieConsent />
    </div>
  );
}
