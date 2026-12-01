import { Bookmark, Heart, Send, Star } from "lucide-react";
import type { SiteTestimonial } from "../../../content/useContent";

type TestimonialGlassCardProps = {
  testimonial: SiteTestimonial;
};

const CUTOUT = "bg-[#EAF2FF]";

/**
 * Same-to-same cutout card + hover motion (site blue theme).
 */
export default function TestimonialGlassCard({
  testimonial,
}: TestimonialGlassCardProps) {
  return (
    <article
      className="
        group relative mx-auto w-full max-w-[32rem] overflow-visible
        transition duration-500 ease-out
        hover:-translate-y-1.5
        motion-reduce:transition-none motion-reduce:hover:translate-y-0
        sm:max-w-[34rem]
      "
    >
      {/* Bottom-right accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 right-1 z-[4] flex h-24 w-24 items-center justify-center"
      >
        <span
          className="
            block h-[4.5rem] w-[4.5rem] rotate-[18deg]
            rounded-[40%_60%_55%_45%]
            bg-gradient-to-br from-[#8EBAFF] via-[#1670F5] to-[#0B3A6B]
            shadow-[0_8px_20px_rgba(15,48,91,0.2)]
            transition duration-500 ease-out
            group-hover:rotate-[24deg] group-hover:scale-105
            motion-reduce:transition-none
          "
        />
        <span className="absolute h-7 w-7 rounded-full border border-white/40 bg-white/20 transition duration-500 group-hover:scale-110" />
      </div>

      {/* Glass card — fixed height so every slide matches */}
      <div
        className="
          relative z-[1] flex h-[26.5rem] flex-col overflow-hidden rounded-[1.85rem]
          border border-white/25
          bg-[#0c2c54]/90
          shadow-[0_22px_48px_rgba(15,48,91,0.2)]
          backdrop-blur-xl
          transition duration-500 ease-out
          group-hover:border-white/40
          group-hover:shadow-[0_28px_56px_rgba(15,48,91,0.28)]
          sm:h-[28rem]
        "
      >
        <div className="flex h-full flex-col px-6 pb-8 pt-8 sm:px-8 sm:pb-9 sm:pt-9">
          <header className="flex shrink-0 items-center gap-3">
            <img
              src={testimonial.avatar}
              alt={testimonial.author}
              loading="lazy"
              decoding="async"
              width={48}
              height={48}
              className="
                h-12 w-12 rounded-full object-cover ring-2 ring-[#93C5FD]/60
                transition duration-500 group-hover:ring-[#93C5FD]
              "
            />
            <div className="min-w-0">
              <p className="truncate font-montserrat text-sm font-bold text-white sm:text-base">
                {testimonial.author}
              </p>
              <p className="truncate font-inter text-xs text-white/55 sm:text-[13px]">
                {testimonial.role}, {testimonial.company}
              </p>
            </div>
          </header>

          <blockquote
            className="
              mt-7 min-h-[7.5rem] flex-1 overflow-hidden
              font-inter text-[15px] leading-relaxed text-white/90
              sm:mt-8 sm:min-h-[8.25rem] sm:text-base sm:leading-7
              [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:6]
            "
          >
            {testimonial.quote}
          </blockquote>

          <div className="mt-auto shrink-0 pt-5">
            <div
              className="
                inline-flex items-center gap-1 rounded-full
                border border-white/15 bg-white/10 px-3.5 py-2
                transition duration-300 group-hover:border-white/25 group-hover:bg-white/[0.14]
              "
              aria-label={`${testimonial.rating} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Star
                  key={starIndex}
                  size={13}
                  fill={starIndex < testimonial.rating ? "#93C5FD" : "none"}
                  strokeWidth={starIndex < testimonial.rating ? 0 : 1.5}
                  className={
                    starIndex < testimonial.rating
                      ? "text-[#93C5FD]"
                      : "text-[#93C5FD]/35"
                  }
                  aria-hidden="true"
                />
              ))}
            </div>

            <div className="mt-5 flex items-center gap-3">
              {[Heart, Send, Bookmark].map((Icon, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="
                    inline-flex size-9 items-center justify-center rounded-full
                    border border-white/25 text-white/75
                    transition duration-300
                    group-hover:border-white/40 group-hover:text-white
                    hover:-translate-y-0.5 hover:bg-white/10 hover:text-white
                  "
                >
                  <Icon size={15} strokeWidth={1.6} />
                </span>
              ))}
            </div>

            <div className="h-10 sm:h-12" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Top notch + heart */}
      <div
        aria-hidden="true"
        className={`absolute left-[68%] top-0 z-[3] size-[2.75rem] -translate-x-1/2 -translate-y-1/2 rounded-full ${CUTOUT}`}
      />
      <div
        aria-hidden="true"
        className="
          absolute left-[68%] top-0 z-[5] flex size-9 -translate-x-1/2 -translate-y-[45%]
          items-center justify-center rounded-full bg-[#092f58]
          transition duration-500 group-hover:scale-110
          motion-reduce:transition-none
        "
      >
        <Heart size={13} className="fill-[#93C5FD] text-[#93C5FD]" />
      </div>

      {/* Right scoop */}
      <div
        aria-hidden="true"
        className={`absolute right-0 top-[58%] z-[3] size-[3.4rem] translate-x-1/2 -translate-y-1/2 rounded-full ${CUTOUT}`}
      />

      {/* Bottom-right cutout */}
      <div
        aria-hidden="true"
        className={`absolute -bottom-3 -right-3 z-[3] size-[7.5rem] rounded-full ${CUTOUT}`}
      />
    </article>
  );
}
