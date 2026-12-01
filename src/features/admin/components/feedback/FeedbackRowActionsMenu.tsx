import { useEffect, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { MoreVertical } from "lucide-react";
import type { AdminFeedback } from "../../api/feedback";
import { convertedTestimonialId } from "./feedback.utils";

type FeedbackRowActionsMenuProps = {
  item: AdminFeedback;
  onViewDetails: (item: AdminFeedback) => void;
  onModerate: (item: AdminFeedback, status: AdminFeedback["status"]) => void;
  onConvert: (item: AdminFeedback) => void;
  onDelete: (item: AdminFeedback) => void;
};

const MENU_WIDTH = 184;

/** Controlled portal dropdown so actions are never clipped by table overflow containers. */
export function FeedbackRowActionsMenu({
  item,
  onViewDetails,
  onModerate,
  onConvert,
  onDelete,
}: FeedbackRowActionsMenuProps) {
  const [menuPosition, setMenuPosition] = useState<{ top: number; left: number } | null>(null);
  const isConvertible = item.status === "approved" && convertedTestimonialId(item) === null;
  const open = menuPosition !== null;
  const estimatedHeight = isConvertible ? 248 : 210;

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuPosition(null);
    };
    const handleScroll = () => setMenuPosition(null);

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, true);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll, true);
    };
  }, [open]);

  const toggleMenu = (event: MouseEvent<HTMLButtonElement>) => {
    if (open) {
      setMenuPosition(null);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const left = Math.max(8, Math.min(rect.right - MENU_WIDTH, window.innerWidth - MENU_WIDTH - 8));
    const top = rect.bottom + estimatedHeight + 8 <= window.innerHeight
      ? rect.bottom + 4
      : Math.max(8, rect.top - estimatedHeight - 4);
    setMenuPosition({ top, left });
  };

  const runAction = (callback: () => void) => {
    setMenuPosition(null);
    callback();
  };

  return (
    <div className="relative inline-block">
      <button
        type="button"
        aria-label={`More actions for ${item.author}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={toggleMenu}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6FAFF] text-[#526580] transition hover:bg-[#EAF2FF] hover:text-[#092F58]"
      >
        <MoreVertical size={16} />
      </button>
      {open && createPortal(
        <>
          <button
            type="button"
            aria-label="Close actions menu"
            className="fixed inset-0 z-[60] cursor-default bg-transparent"
            onClick={() => setMenuPosition(null)}
          />
          <div
            role="menu"
            aria-label={`Actions for ${item.author}`}
            className="fixed z-[70] w-[184px] rounded-xl border border-[#D6E4F7] bg-white p-1.5 shadow-xl"
            style={{ top: menuPosition.top, left: menuPosition.left }}
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => runAction(() => onViewDetails(item))}
              className="block w-full rounded-lg px-3 py-2 text-left font-inter text-xs font-semibold text-[#10234B] hover:bg-[#F6FAFF]"
            >
              Open moderation form
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => runAction(() => onModerate(item, "approved"))}
              className="block w-full rounded-lg px-3 py-2 text-left font-inter text-xs font-semibold text-emerald-700 hover:bg-emerald-50"
            >
              Approve
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => runAction(() => onModerate(item, "rejected"))}
              className="block w-full rounded-lg px-3 py-2 text-left font-inter text-xs font-semibold text-rose-700 hover:bg-rose-50"
            >
              Reject
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => runAction(() => onModerate(item, "flagged"))}
              className="block w-full rounded-lg px-3 py-2 text-left font-inter text-xs font-semibold text-orange-700 hover:bg-orange-50"
            >
              Flag
            </button>
            {isConvertible && (
              <button
                type="button"
                role="menuitem"
                onClick={() => runAction(() => onConvert(item))}
                className="block w-full rounded-lg px-3 py-2 text-left font-inter text-xs font-semibold text-[#1670F5] hover:bg-[#EAF2FF]"
              >
                Convert to Testimonial
              </button>
            )}
            <div className="my-1 border-t border-[#E6EEF9]" />
            <button
              type="button"
              role="menuitem"
              onClick={() => runAction(() => onDelete(item))}
              className="block w-full rounded-lg px-3 py-2 text-left font-inter text-xs font-semibold text-rose-600 hover:bg-rose-50"
            >
              Delete feedback
            </button>
          </div>
        </>,
        document.body,
      )}
    </div>
  );
}
