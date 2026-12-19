import type { LucideIcon } from "lucide-react";

type ContactInfoItemProps = {
  label: string;
  value: string;
  href?: string;
  Icon: LucideIcon;
};

/** Image-style contact row: soft icon tile + text (DRY). */
export default function ContactInfoItem({
  label,
  value,
  href,
  Icon,
}: ContactInfoItemProps) {
  const content = (
    <>
      <span
        className="
          inline-flex h-11 w-11 shrink-0 items-center justify-center
          rounded-[0.85rem] border border-[#D9B85F] bg-[#D9B85F] text-[#030A10]
        "
      >
        <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="sr-only">{label}: </span>
        <span className="contact-info-value block truncate font-inter text-[15px] font-medium text-[#10234b]">
          {value}
        </span>
      </span>
    </>
  );

  const className =
    "group flex min-w-0 items-center gap-3.5 rounded-xl outline-none transition hover:opacity-80 focus-visible:ring-2 focus-visible:ring-[#1670F5]/25";

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        className={className}
      >
        {content}
      </a>
    );
  }

  return <div className={className}>{content}</div>;
}
