import { MessageCircle } from "lucide-react";
import {
  navigationLinks,
  navbarBrand,
  navbarCta,
} from "../../data/navigation";
import type { NavbarProps } from "../../types/navigation";
import useNavbarUi from "../../hooks/useNavbarUi";
import { brand } from "../../data/site.data";
import NavBrand from "./navbar/NavBrand";
import NavLinks from "./navbar/NavLinks";
import NavCta from "./navbar/NavCta";
import MobileMenu from "./navbar/MobileMenu";
import { navbarBarClassName, navbarShellClassName } from "./navbar/nav.styles";

export default function Navbar({
  brandName = navbarBrand.name,
  brandSubtitle = navbarBrand.subtitle,
  ctaLabel = navbarCta.label,
  ctaHref = navbarCta.href,
}: NavbarProps) {
  const { menuOpen, isScrolled, toggleMenu, closeMenu } = useNavbarUi();

  return (
    <header className={navbarShellClassName(isScrolled)}>
      <nav aria-label="Main navigation" className={navbarBarClassName(isScrolled)}>
        <NavBrand
          name={brandName}
          subtitle={brandSubtitle}
          href={navbarBrand.href}
        />

        <div className="hidden min-h-10 min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex 2xl:gap-1 min-[1920px]:gap-1.5">
          <NavLinks links={navigationLinks} />
        </div>

        <div className="ml-auto hidden shrink-0 items-center gap-2 lg:flex xl:ml-2 2xl:gap-2.5">
          <a
            href={brand.whatsappHref}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E0B94F]/70 bg-transparent text-[#E3BC5A] transition-[transform,background-color,border-color,color] duration-[250ms] ease-out hover:-translate-y-0.5 hover:border-[#F3D27A] hover:bg-[#E3BC5A] hover:text-[#0B1220] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3BC5A] 2xl:h-11 2xl:w-11"
          >
            <MessageCircle size={17} aria-hidden="true" />
          </a>
          <NavCta label={ctaLabel} href={ctaHref} />
        </div>

        <MobileMenu
          open={menuOpen}
          onToggle={toggleMenu}
          onClose={closeMenu}
          links={navigationLinks}
          ctaLabel={ctaLabel}
          ctaHref={ctaHref}
        />
      </nav>
    </header>
  );
}
