type ProcessFlowCardProps = {
  title: string;
  description: string;
  tags: readonly string[];
  active?: boolean;
  stacked?: boolean;
  offset?: number;
};

/** Exact Salesbot-style card from reference. */
export default function ProcessFlowCard({
  title,
  description,
  tags,
  active = true,
  stacked = false,
  offset = 0,
}: ProcessFlowCardProps) {
  return (
    <article
      className={`
        absolute left-0 top-0
        flex h-[10.75rem] w-[min(100%,20.5rem)] flex-col
        rounded-[12px] bg-white
        px-5 py-4
        transition-[transform,opacity,box-shadow] duration-500 ease-out
        ${
          active
            ? "z-[3] opacity-100 shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
            : stacked
              ? "pointer-events-none opacity-[0.35]"
              : "pointer-events-none opacity-0"
        }
      `}
      style={
        stacked && !active
          ? {
              transform: `translate(${offset * 14}px, ${offset * 12}px) scale(${1 - offset * 0.03})`,
              zIndex: Math.max(0, 2 - offset),
            }
          : undefined
      }
    >
      <h3 className="font-montserrat text-[12px] font-bold uppercase tracking-[0.06em] text-[#111111]">
        {title.replace(/\s*&\s*/g, " & ")}
      </h3>
      <p className="mt-2 line-clamp-2 flex-1 font-inter text-[13px] leading-relaxed text-[#7A7A7A]">
        {description}
      </p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <li
            key={tag}
            className="
              rounded-[6px] bg-[#EEF1F6] px-2.5 py-1
              font-montserrat text-[10px] font-bold uppercase tracking-[0.04em]
              text-[#1A1F2B]
            "
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
