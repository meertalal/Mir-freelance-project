import { resolveImageUrl } from "../../../../utils/resolveImageUrl";
import { siteUrl } from "../../../../data/seo.data";
import type { SiteTestimonial } from "../../../content/useContent";

/** Speech-bubble review card. */
export default function ReviewSpeechCard({ item }: { item: SiteTestimonial }) {
  const avatar = resolveImageUrl(item.avatar, siteUrl);
  const meta = [item.role, item.company].filter(Boolean).join(", ");

  return (
    <article className="testimonial-card relative flex h-full min-h-[16.5rem] flex-col rounded-[1.35rem] bg-white px-5 pb-5 pt-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)] sm:min-h-[18rem] sm:px-6 min-[768px]:max-[1199px]:min-h-[26rem] min-[768px]:max-[1199px]:rounded-[1.75rem] min-[768px]:max-[1199px]:border min-[768px]:max-[1199px]:border-t-4 min-[768px]:max-[1199px]:border-[#D6E5F7] min-[768px]:max-[1199px]:border-t-[#2878D8] min-[768px]:max-[1199px]:px-12 min-[768px]:max-[1199px]:py-12 min-[768px]:max-[1199px]:shadow-[0_18px_44px_rgba(9,47,88,0.12)]">
      <span aria-hidden="true" className="testimonial-card-tail absolute -bottom-2 left-8 h-4 w-4 rotate-45 bg-white" />
      <p className="testimonial-card-quote font-inter text-[15px] leading-7 text-[#526987] min-[768px]:max-[1199px]:rounded-r-xl min-[768px]:max-[1199px]:border-l-4 min-[768px]:max-[1199px]:border-[#2878D8] min-[768px]:max-[1199px]:bg-[#F7FAFF] min-[768px]:max-[1199px]:px-7 min-[768px]:max-[1199px]:py-6 min-[768px]:max-[1199px]:text-2xl min-[768px]:max-[1199px]:leading-10">{item.quote}</p>
      <div className="testimonial-card-rating mt-4 flex gap-1 text-[#2878D8] min-[768px]:max-[1199px]:w-fit min-[768px]:max-[1199px]:rounded-full min-[768px]:max-[1199px]:border min-[768px]:max-[1199px]:border-[#D6E5F7] min-[768px]:max-[1199px]:bg-[#EAF2FF] min-[768px]:max-[1199px]:px-5 min-[768px]:max-[1199px]:py-2.5 min-[768px]:max-[1199px]:text-2xl" aria-label={`${item.rating} out of 5 stars`}>
        {Array.from({ length: 5 }, (_, star) => (
          <span key={star} aria-hidden="true">{star < item.rating ? "★" : "☆"}</span>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-3 pt-6">
        {avatar ? (
          <img src={avatar} alt="" className="h-10 w-10 rounded-full object-cover ring-2 ring-[#D9B85F] min-[768px]:max-[1199px]:h-20 min-[768px]:max-[1199px]:w-20" />
        ) : (
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#D9B85F] font-inter text-xs font-bold text-[#030A10] min-[768px]:max-[1199px]:h-20 min-[768px]:max-[1199px]:w-20 min-[768px]:max-[1199px]:text-2xl">
            {item.author.slice(0, 1)}
          </span>
        )}
        <div className="min-w-0">
          <p className="testimonial-card-author truncate font-montserrat text-sm font-bold text-[#10234B] min-[768px]:max-[1199px]:text-2xl">{item.author}</p>
          {meta && <p className="testimonial-card-meta truncate font-inter text-xs text-[#526987] min-[768px]:max-[1199px]:text-lg">{meta}</p>}
        </div>
      </div>
    </article>
  );
}
