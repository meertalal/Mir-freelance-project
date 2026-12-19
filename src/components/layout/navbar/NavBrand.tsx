import { Link } from "react-router-dom";

type NavBrandProps = {
  name: string;
  subtitle: string;
  href?: string;
};

export default function NavBrand({ name, subtitle, href = "/" }: NavBrandProps) {
  return (
    <Link
      to={href}
      aria-label={`${name} - ${subtitle}`}
      className="group flex min-h-10 min-w-0 shrink items-center gap-2.5 sm:gap-3 2xl:gap-3.5"
    >
      <img
        src="/image/logo/nav-logo.webp"
        alt=""
        aria-hidden="true"
        className="h-9 w-12 shrink-0 object-contain transition duration-300 group-hover:scale-105 sm:h-10 sm:w-14 2xl:h-11 2xl:w-16 min-[1920px]:h-12 min-[1920px]:w-[4.5rem]"
      />
      <span className="flex min-w-0 flex-col">
        <span className="truncate font-montserrat text-sm font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#E8D18A] 2xl:text-base min-[1920px]:text-lg">
          {name}
        </span>
        <span className="truncate font-inter text-[9px] font-medium uppercase tracking-[0.12em] text-[#9DB8D8] transition-colors duration-300 group-hover:text-[#BFDBFE] sm:text-[10px] 2xl:text-[11px]">
          {subtitle}
        </span>
      </span>
    </Link>
  );
}
