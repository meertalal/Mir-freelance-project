import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { resolveImageUrl } from "../../../../utils/resolveImageUrl";
import { siteUrl } from "../../../../data/seo.data";
import type { HomeService } from "../../../content/useHomeServices";

type HomeServiceOfferCardProps = {
  service: HomeService;
  index: number;
  open: boolean;
  onOpen: () => void;
  carousel?: boolean;
};

function numberLabel(index: number) {
  return String(index + 1).padStart(2, "0");
}

/** One rail card: collapsed title strip, or the full image panel. */
export default function HomeServiceOfferCard({
  service,
  index,
  open,
  onOpen,
  carousel = false,
}: HomeServiceOfferCardProps) {
  const image = resolveImageUrl(service.image, siteUrl);
  const sizingClass = carousel
    ? "h-[28rem] w-full max-w-[38rem] mx-auto"
    : `h-[28rem] xl:h-[32rem] 2xl:h-[34rem] ${
        open
          ? "w-[min(78vw,22rem)] sm:w-[min(70vw,26rem)] lg:w-[min(42vw,34rem)] xl:w-[min(36vw,38rem)]"
          : "w-[4.35rem] border border-[#E1EAF6] sm:w-[4.75rem] lg:w-[5.15rem] xl:w-[5.5rem]"
      }`;

  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" && window.innerWidth < 1025,
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1024px)");
    const handler = () => setIsMobile(media.matches);
    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }, []);

  const external = /^https?:\/\//i.test(service.link);

  return (
    <article
      className={`relative shrink-0 overflow-hidden rounded-[1.6rem] bg-[#F7FAFF] transition-[width,flex] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${sizingClass}`}
    >
      {open ? (
        <div className="relative h-full w-full">
          {image && (
            <img src={image} alt={service.imageAlt || service.title} className="absolute inset-0 h-full w-full object-cover" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25" />
          <div className="relative flex h-full flex-col justify-end p-6 text-white min-[1025px]:p-5 xl:p-7">
            <h3 className="text-service-title max-w-[16rem] text-[1.7rem] leading-tight min-[1025px]:text-2xl xl:text-[2rem]">
              {service.title}
            </h3>
            {isMobile && service.shortDescription ? (
              <p className="text-service-desc-card mt-3 max-w-[18rem] leading-6">
                {service.shortDescription}
              </p>
            ) : (
              <p className="text-service-desc-card mt-3 max-w-[18rem] leading-6">
                {service.description}
              </p>
            )}
            <div className="mt-6 flex items-center justify-between">
              <span className="service-number-badge grid h-11 w-11 place-items-center rounded-full bg-white font-inter text-sm font-semibold text-[#10234B] shadow-sm">
                {numberLabel(index)}
              </span>
              {external ? (
                <a
                  href={service.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${service.title}`}
className="grid h-12 w-12 place-items-center rounded-full bg-[#102B50] text-white shadow-[0_10px_24px_rgba(16,43,80,0.28)] max-[1024px]:!bg-[#D9B85F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <ArrowUpRight size={20} aria-hidden="true" className="max-[1024px]:text-[#030A10]" />
                  </a>
                ) : (
                  <Link
                    to={service.link}
                    aria-label={`Open ${service.title}`}
                    className="grid h-12 w-12 place-items-center rounded-full bg-[#102B50] text-white shadow-[0_10px_24px_rgba(16,43,80,0.28)] max-[1024px]:!bg-[#D9B85F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ArrowUpRight size={20} aria-hidden="true" className="max-[1024px]:text-[#030A10]" />
                </Link>
              )}
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={onOpen}
          aria-expanded={false}
          aria-label={`Show ${service.title}`}
          className="flex h-full w-full flex-col items-center justify-between px-2 py-5 text-[#10234B]"
        >
          <span className="font-montserrat text-[15px] font-semibold leading-none [writing-mode:vertical-rl] rotate-180">
            {service.title}
          </span>
          <span className="service-number-badge grid h-10 w-10 place-items-center rounded-full bg-white font-inter text-xs font-semibold text-[#2878D8] shadow-sm">
            {numberLabel(index)}
          </span>
        </button>
      )}
    </article>
  );
}
