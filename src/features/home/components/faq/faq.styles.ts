/**
 * Home FAQ design tokens (DRY).
 * Same large radius closed + open so expand never clips oddly.
 */
export const faqItemBaseClass = `
  overflow-hidden rounded-[1.75rem] border bg-white
  transition duration-300 ease-out
`.trim();

export const faqItemClosedClass = `
  border-transparent bg-[#F7FAFF]
  shadow-[0_4px_16px_rgba(15,48,91,0.04)]
  hover:bg-white hover:border-[#D6E4F7]
  hover:shadow-[0_8px_22px_rgba(15,48,91,0.07)]
`.trim();

export const faqItemOpenClass = `
  border-[#C9DEFF] bg-white
  shadow-[0_16px_40px_rgba(15,48,91,0.1)]
`.trim();

export const faqToggleClosedClass = `
  inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full
  bg-[#092f58] text-white shadow-sm
  transition duration-300 group-hover:bg-[#0f3d6e]
  sm:h-10 sm:w-10
`.trim();

export const faqToggleOpenClass = `
  inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full
  border border-[#E6EEF8] bg-white text-[#092f58] shadow-sm
  sm:h-10 sm:w-10
`.trim();
