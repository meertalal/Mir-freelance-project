/**
 * Let's Talk form tokens (DRY).
 * Image layout · site colors · footer fonts (Playfair / Inter / Montserrat)
 */
export const letsTalkFieldClass = `
  w-full min-h-12 rounded-full border-0 bg-white
  px-5 py-3.5 font-inter text-[15px] text-[#10234b] outline-none
  transition duration-200 placeholder:text-[#91A0B5]
  focus:ring-[3px] focus:ring-[#1670F5]/15
`.trim();

export const letsTalkLabelClass =
  "mb-2 block font-playfair text-[11px] font-bold uppercase tracking-[0.14em] text-[#344968]";

export const letsTalkCountryTriggerClass = `
  flex min-h-12 w-full items-center justify-between rounded-full border-0
  bg-white px-5 py-3.5 text-left font-inter text-[15px] text-[#10234b]
  outline-none transition duration-200
  focus:ring-[3px] focus:ring-[#1670F5]/15
`.trim();

export const letsTalkSelectClass = `
  ${letsTalkFieldClass}
  cursor-pointer appearance-none pr-10
`.trim();

/** Message / textarea keeps rounded card shape (image). */
export const letsTalkTextareaClass = `
  w-full min-h-[8.5rem] resize-none rounded-[1.35rem] border-0 bg-white
  px-5 py-3.5 font-inter text-[15px] leading-6 text-[#10234b] outline-none
  transition duration-200 placeholder:text-[#91A0B5]
  focus:ring-[3px] focus:ring-[#1670F5]/15
`.trim();
