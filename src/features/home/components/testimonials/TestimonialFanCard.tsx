import { Star } from "lucide-react";
import type { SiteTestimonial } from "../../../content/useContent";
import type { FanSlot } from "./useTestimonialFan";

type TestimonialFanCardProps = {
  testimonial: SiteTestimonial;
  slot: FanSlot;
};

const slotClass: Record<FanSlot, string> = {
  left: "",
  center:
    "z-[3] rotate-0 scale-100 shadow-[0_28px_60px_rgba(15,23,42,0.14)]",
  right: "",
};

/** Single fan card — image layout, presentational only (SRP). */
export default function TestimonialFanCard({
  testimonial,
  slot,
}: TestimonialFanCardProps) {
  const ratingValue = Number.isFinite(testimonial.rating)
    ? testimonial.rating.toFixed(1)
    : "5.0";

  return (
    <article
      className={`
        relative mx-auto flex w-full max-w-[22rem] shrink-0 flex-col items-center
        rounded-[1.75rem] border border-black/[0.04] bg-white px-5 pb-6 pt-8
        text-center shadow-[0_18px_40px_rgba(15,23,42,0.08)]
        sm:max-w-[24rem] sm:px-6 sm:pb-7 sm:pt-9
        ${slotClass[slot]}
      `}
    >
      <img
        src={testimonial.avatar}
        alt={testimonial.author}
        loading="lazy"
        decoding="async"
        width={56}
        height={56}
        className="h-14 w-14 rounded-full object-cover ring-2 ring-black/[0.04]"
      />

      <p className="mt-4 font-montserrat text-sm font-bold tracking-tight text-[#111111] sm:text-[15px]">
        — {testimonial.author}
        <span className="font-inter font-medium text-[#555555]">
          , {testimonial.role}
        </span>
      </p>

      <p className="mt-1 font-inter text-xs text-[#8A8A8A] sm:text-[13px]">
        {testimonial.company}
      </p>

      <div
        className="mt-3 flex items-center justify-center gap-1.5"
        aria-label={`${ratingValue} out of 5 stars`}
      >
        <span className="flex items-center gap-0.5 text-[#FF6B35]" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, starIndex) => (
            <Star
              key={starIndex}
              size={14}
              fill={starIndex < testimonial.rating ? "currentColor" : "none"}
              strokeWidth={starIndex < testimonial.rating ? 0 : 1.5}
              className={
                starIndex < testimonial.rating ? undefined : "text-[#FF6B35]/35"
              }
            />
          ))}
        </span>
        <span className="font-montserrat text-xs font-bold tabular-nums text-[#111111]">
          {ratingValue}
        </span>
      </div>

      <blockquote className="mt-4 font-inter text-sm leading-relaxed text-[#5C5C5C] sm:text-[15px] sm:leading-7">
        “{testimonial.quote}”
      </blockquote>
    </article>
  );
}
