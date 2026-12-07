import { createPortal } from "react-dom";
import { X } from "lucide-react";
import type { ReactNode } from "react";

export type ModuleDetailField = {
  label: string;
  value: ReactNode;
  wide?: boolean;
};

export type ModuleDetailItem = {
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  fields: ModuleDetailField[];
};

export default function ModuleDetailsModal({
  item,
  onClose,
}: {
  item: ModuleDetailItem | null;
  onClose: () => void;
}) {
  if (!item) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[90] overflow-y-auto bg-[#102B50]/55 p-3 backdrop-blur-sm sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex min-h-full items-center justify-center">
        <section
          role="dialog"
          aria-modal="true"
          aria-labelledby="module-details-title"
          className="my-auto w-full max-w-3xl overflow-hidden rounded-3xl border border-[#E1EAF6] bg-white shadow-2xl"
        >
          <header className="flex items-start justify-between gap-4 border-b border-[#E6EEF9] px-5 py-4 sm:px-6">
            <div className="min-w-0">
              <h2 id="module-details-title" className="font-sora text-lg font-bold text-[#102B50]">{item.title}</h2>
              {item.description && <p className="mt-1 font-inter text-sm leading-6 text-[#64748B]">{item.description}</p>}
            </div>
            <button type="button" aria-label="Close details" onClick={onClose} className="shrink-0 rounded-xl p-2 text-[#71819A] transition hover:bg-[#F1F6FD] hover:text-[#102B50]">
              <X size={18} />
            </button>
          </header>

          <div className="max-h-[min(72vh,680px)] space-y-5 overflow-y-auto p-5 sm:p-6">
            {item.image && <img src={item.image} alt={item.imageAlt || ""} className="max-h-72 w-full rounded-2xl border border-[#E1EAF6] bg-[#F7FAFF] object-cover" />}
            <dl className="grid gap-4 sm:grid-cols-2">
              {item.fields.map((field) => (
                <div key={field.label} className={field.wide ? "sm:col-span-2" : "min-w-0"}>
                  <dt className="font-inter text-[11px] font-bold uppercase tracking-wide text-[#71819A]">{field.label}</dt>
                  <dd className="mt-1 whitespace-pre-wrap break-words font-inter text-sm leading-6 text-[#344968]">{field.value || "—"}</dd>
                </div>
              ))}
            </dl>
          </div>

          <footer className="flex justify-end border-t border-[#E6EEF9] px-5 py-4 sm:px-6">
            <button type="button" onClick={onClose} className="inline-flex min-h-10 items-center justify-center rounded-xl bg-[#102B50] px-4 font-inter text-sm font-semibold text-white transition hover:bg-[#2878D8]">Close</button>
          </footer>
        </section>
      </div>
    </div>,
    document.body,
  );
}
