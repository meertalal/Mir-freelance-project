import { useEffect } from "react";
import { useRouteError } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import StatusPage from "../pages/StatusPage";

export default function RouteErrorPage() {
  const error = useRouteError();

  useEffect(() => {
    if (import.meta.env.DEV) {
      console.error("Route rendering failed:", error);
    }
  }, [error]);

  return (
    <>
      <Navbar />
      <main>
        <StatusPage status="500" />
      </main>
    </>
  );
}
