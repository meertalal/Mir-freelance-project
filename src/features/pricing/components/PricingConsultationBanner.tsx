import { Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { pricingConsultationCopy } from "../data/pricing.data";

/**
 * Pastel-gradient contact CTA banner positioned beneath the pricing cards.
 */
export default function PricingConsultationBanner({
  ctaLabel = pricingConsultationCopy.ctaLabel,
  ctaHref = pricingConsultationCopy.ctaHref,
}: {
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <div className="pricing-consultation-gradient mt-5 rounded-[22px] px-6 py-9 text-center sm:mt-6 sm:rounded-[26px] sm:px-10 sm:py-11">
      <div className="flex items-center justify-center">
        <img
          src={pricingConsultationCopy.avatarSrc}
          alt={pricingConsultationCopy.avatarAlt}
          width={44}
          height={44}
          loading="lazy"
          className="h-11 w-11 rounded-full object-cover ring-2 ring-white shadow-sm"
        />
        <span
          aria-hidden="true"
          className="-ml-2.5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1670F5] ring-2 ring-white shadow-sm"
        >
          <Phone size={17} strokeWidth={2} />
        </span>
      </div>

      <h3 className="mt-4 font-poppins text-xl font-semibold leading-snug tracking-[-0.02em] text-[#10234B] sm:text-2xl">
        {pricingConsultationCopy.heading}
      </h3>
      <p className="mt-1.5 font-inter text-sm leading-relaxed text-[#526987]">
        {pricingConsultationCopy.description}
      </p>

      <div className="mt-6 flex justify-center">
        <Link
          to={ctaHref}
          className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#092F58] px-7 py-3 font-inter text-[13.5px] font-semibold text-white no-underline transition-colors duration-200 hover:bg-[#1670F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5882E8]"
        >
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
}
