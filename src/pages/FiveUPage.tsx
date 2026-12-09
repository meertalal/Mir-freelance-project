import { useEffect } from "react";
import FiveUNavbar from "../features/fiveu/components/FiveUNavbar";
import FiveUHero from "../features/fiveu/components/FiveUHero";
import "../features/fiveu/fiveu.css";

export default function FiveUPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "5U — AI Workforce Built for Freight Teams";

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="fiveu-page">
      <div className="fiveu-stage">
        <FiveUNavbar />
        <main className="fiveu-main">
          <FiveUHero />
        </main>
      </div>
    </div>
  );
}
