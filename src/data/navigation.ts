import type { NavigationLink, NavbarCta } from "../types/navigation";
import { brand } from "./site.data";

export const navigationLinks: NavigationLink[] = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "SERVICES", href: "/services" },
  { label: "PORTFOLIO", href: "/portfolio" },
  { label: "PROCESS", href: "/process" },
  { label: "PRICING", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "BLOG", href: "/blog" },
  { label: "CONTACT", href: "/contact" },
];

export const navbarBrand = {
  name: "MIR TALAL BALOCH",
  subtitle: brand.subtitle,
  href: "/",
} as const;

export const navbarCta: NavbarCta = {
  label: "Let's Talk",
  href: "/contact",
};
