import { ArrowUpRight } from "lucide-react";

const navItems = ["ABOUT", "PRODUCT", "USE CASES", "BLOG"] as const;
const heroHref = "#fiveu-hero";

export default function FiveUNavbar() {
  return (
    <header className="fiveu-nav">
      <div className="fiveu-nav__inner">
        <a className="fiveu-logo" href={heroHref} aria-label="5U home">
          5U
        </a>

        <nav className="fiveu-nav__links" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item} className="fiveu-nav__link" href={heroHref}>
              {item}
            </a>
          ))}
        </nav>

        <div className="fiveu-nav__actions">
          <span className="fiveu-news">NEWS</span>
          <a className="fiveu-published" href={heroHref}>
            <span>5U AI PUBLISHED</span>
            <ArrowUpRight aria-hidden="true" strokeWidth={2.2} />
          </a>
          <a className="fiveu-demo" href={heroHref}>
            BOOK A DEMO
          </a>
        </div>
      </div>
    </header>
  );
}
