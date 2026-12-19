import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { navCtaClassName } from "./nav.styles";

type NavCtaProps = {
  label: string;
  href: string;
  fullWidth?: boolean;
  tabIndex?: number;
  onClick?: () => void;
};

export default function NavCta({
  label,
  href,
  fullWidth = false,
  tabIndex,
  onClick,
}: NavCtaProps) {
  return (
    <Link
      to={href}
      tabIndex={tabIndex}
      onClick={onClick}
      className={fullWidth ? `${navCtaClassName} mt-3 w-full` : navCtaClassName}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#8A6816]/30 text-[#0B1220] ring-1 ring-inset ring-[#8A6816]/25 transition duration-[250ms] group-hover:bg-[#8A6816]/40 2xl:h-6 2xl:w-6"
      >
        <ArrowRight
          size={12}
          strokeWidth={2.5}
          className="transition-transform duration-[250ms] group-hover:translate-x-[3px]"
        />
      </span>
    </Link>
  );
}
