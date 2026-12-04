import { resolveImageUrl } from "../../../../utils/resolveImageUrl";
import { siteUrl } from "../../../../data/seo.data";
import type { SiteTestimonial } from "../../../content/useContent";

/** Speech-bubble review card. */
export default function ReviewSpeechCard({ item }: { item: SiteTestimonial }) {
  const avatar = resolveImageUrl(item.avatar, siteUrl);
  const meta = [item.role, item.company].filter(Boolean).join(", ");

  return (
    <article className="relative flex h-full min-h-[16.5rem] flex-col rounded-[1.35rem] bg-white px-5 pb-5 pt-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)] sm:min-h-[18rem] sm:px-6">
      <span aria-hidden="true" className="absolute -bottom-2 left-8 h-4 w-4 rotate-45 bg-white" />
      <p className="font-inter text-[15px] leading-7 text-[#526987]">{item.quote}</p>
      <div className="mt-4 flex gap-1 text-[#2878D8]" aria-label={`${item.rating} out of 5 stars`}>
        {Array.from({ length: 5 }, (_, star) => (
          <span key={star} aria-hidden="true">{star < item.rating ? "★" : "☆"}</span>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-3 pt-6">
        {avatar ? (
          <img src={avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
        ) : (
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#EAF2FF] font-inter text-xs font-bold text-[#2878D8]">
            {item.author.slice(0, 1)}
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate font-montserrat text-sm font-bold text-[#10234B]">{item.author}</p>
          {meta && <p className="truncate font-inter text-xs text-[#526987]">{meta}</p>}
        </div>
      </div>
    </article>
  );
}
