import SiteErrorScreen from "../components/shared/SiteErrorScreen";
import { statusPages, type StatusPageKey } from "./statusPages";

export default function StatusPage({ status }: { status: StatusPageKey }) {
  const page = statusPages[status];

  return (
    <SiteErrorScreen
      code={page.code}
      title={page.title}
      description={page.description}
    />
  );
}
