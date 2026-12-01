/**
 * Why Work With Me — timeline tokens (DRY).
 * Soft blue section · timeline layout · site fonts
 */
export const whyWorkSectionClass = `
  relative isolate w-full overflow-hidden
  bg-gradient-to-b from-[#EAF2FF] via-[#F7FAFF] to-[#E8F1FF]
  px-4 py-10
  sm:px-6 sm:py-12
  lg:px-10 lg:py-14
  xl:px-12 xl:py-16
  2xl:px-16 2xl:py-20
  min-[2560px]:px-24 min-[2560px]:py-24
`.trim();

/** Ascending stem heights (compact). */
export const whyWorkStemHeights = [
  "h-10 sm:h-12 lg:h-14",
  "h-14 sm:h-16 lg:h-20",
  "h-20 sm:h-24 lg:h-28",
  "h-24 sm:h-28 lg:h-36",
] as const;

export const whyWorkPillClass = `
  inline-flex max-w-full items-center gap-2 rounded-full
  border border-[#D6E4F7] bg-white pl-3.5 pr-1.5 py-1.5
  shadow-[0_6px_18px_rgba(15,48,91,0.06)]
`.trim();

export const whyWorkIconBadgeClass = `
  inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full
  bg-gradient-to-br from-[#1670F5] to-[#092f58] text-white shadow-sm
  sm:h-9 sm:w-9
`.trim();
