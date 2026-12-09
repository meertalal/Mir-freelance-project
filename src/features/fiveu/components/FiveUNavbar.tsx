import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const navItems = [
  { label: "ABOUT", href: "/about" },
  { label: "PRODUCT", href: "/#fiveu-hero" },
  { label: "USE CASES", href: "/portfolio" },
  { label: "BLOG", href: "/blog" },
] as const;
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
            <Link key={item.label} className="fiveu-nav__link" to={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="fiveu-nav__actions">
          <span className="fiveu-news">NEWS</span>
          <Link className="fiveu-published" to="/blog">
            <span>5U AI PUBLISHED</span>
            <ArrowUpRight aria-hidden="true" strokeWidth={2.2} />
          </Link>
          <Link className="fiveu-demo" to="/contact">
            BOOK A DEMO
          </Link>
        </div>
      </div>
    </header>
  );
}
