export const navCtaClassName = [
  "group inline-flex min-h-10 items-center justify-center gap-2.5",
  "rounded-full bg-[linear-gradient(135deg,#F3D27A_0%,#D4A93C_100%)] px-4 text-[#0B1220]",
  "font-inter text-[13px] font-bold uppercase tracking-[0.08em]",
  "transition-all duration-[250ms] ease-out",
  "hover:-translate-y-0.5",
  "active:translate-y-0",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D27A]",
  "2xl:min-h-11 2xl:gap-2.5 2xl:px-5",
  "min-[1920px]:min-h-12 min-[1920px]:px-6",
  "min-[2560px]:min-h-14 min-[2560px]:px-8 min-[2560px]:text-sm",
].join(" ");

export function navLinkClassName(isActive: boolean, mobile = false) {
  return [
    "font-inter font-medium tracking-[0.02em]",
    "transition-[background-color,color,box-shadow,transform] duration-300 ease-out",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3BC5A]",
    mobile
      ? [
          "flex min-h-11 w-full items-center rounded-xl px-4 text-sm",
          isActive
            ? "bg-[#E3BC5A] font-semibold text-[#0B1220]"
            : "text-white/80 hover:text-[#F3D27A]",
        ].join(" ")
      : [
          "relative flex min-h-9 shrink-0 items-center justify-center rounded-full px-2",
          "text-[13px] 2xl:px-2.5 2xl:text-[14px]",
          "min-[1920px]:min-h-10 min-[1920px]:px-3.5 min-[1920px]:text-[15px]",
          "min-[2560px]:px-4 min-[2560px]:text-base",
          isActive
            ? "bg-[#E3BC5A] font-semibold text-[#0B1220]"
            : "bg-transparent text-white/80 hover:text-[#F3D27A]",
        ].join(" "),
  ].join(" ");
}

/**
 * Sticky shell — height stays fixed.
 * Top: more side inset (narrower bar) · Scroll: less inset (wider bar).
 */
export function navbarShellClassName(isScrolled: boolean) {
  return [
    "sticky top-0 z-[1000] w-full",
    "h-[72px] pt-3 sm:h-[82px] 2xl:h-[92px] min-[1920px]:h-[100px] min-[2560px]:h-[108px]",
    "transition-[padding] duration-500 ease-out",
    isScrolled
      ? "px-3 sm:px-4 lg:px-6 xl:px-8 2xl:pt-4 min-[1920px]:px-12 min-[2560px]:px-16"
      : "px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28 2xl:pt-4 min-[1920px]:px-36 min-[2560px]:px-44",
  ].join(" ");
}

/**
 * Floating pill bar — height fixed, width reacts to scroll.
 * Top: narrower max-width · Scroll: wider · sides rounded both states.
 */
export function navbarBarClassName(isScrolled: boolean) {
  return [
    "relative mx-auto flex h-[60px] w-full items-center justify-between",
    "gap-2 rounded-full border border-white/[0.1] px-3 backdrop-blur-xl",
    "sm:h-[70px] sm:gap-3 sm:px-5 2xl:h-[76px] 2xl:px-8",
    "min-[1920px]:h-[84px] min-[1920px]:px-10 min-[2560px]:h-[92px] min-[2560px]:px-14",
    "transition-[max-width,box-shadow,background-color] duration-500 ease-out",
    "before:pointer-events-none before:absolute before:inset-x-8 before:top-0 before:h-px",
    "before:bg-gradient-to-r before:from-transparent before:via-white/15 before:to-transparent",
    isScrolled
      ? [
          "max-w-[1480px] min-[1600px]:max-w-[1560px]",
          "min-[1920px]:max-w-[1720px] min-[2560px]:max-w-[1960px]",
          "bg-[linear-gradient(135deg,rgba(10,20,32,0.94)_0%,rgba(13,27,42,0.92)_100%)] shadow-[0_16px_42px_rgba(2,8,16,0.58)]",
        ].join(" ")
      : [
          "max-w-[1020px] min-[1600px]:max-w-[1080px]",
          "min-[1920px]:max-w-[1180px] min-[2560px]:max-w-[1280px]",
          "bg-[linear-gradient(135deg,rgba(10,20,32,0.88)_0%,rgba(13,27,42,0.84)_100%)] shadow-[0_12px_36px_rgba(2,8,16,0.45)]",
        ].join(" "),
  ].join(" ");
}
