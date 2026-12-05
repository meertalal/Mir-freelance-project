const rail = `
  mx-auto w-full
  max-w-[1280px]
  min-[1440px]:max-w-[1360px]
  min-[1600px]:max-w-[1480px]
  min-[1920px]:max-w-[1680px]
  min-[2560px]:max-w-[1920px]
`.trim();

export const innerSectionClass = `
  relative isolate w-full overflow-hidden
  px-4 py-10
  min-[480px]:px-5
  sm:px-6 sm:py-14
  lg:px-8 lg:py-16
  xl:px-12 xl:py-20
  min-[1920px]:px-16 min-[1920px]:py-24
`.trim();

// Extend page hero sections behind the sticky navbar while keeping their content inset.
export const pageHeroFromTopClass = `
  -mt-[72px] pt-[112px]
  sm:-mt-[82px] sm:pt-[138px]
  lg:-mt-[92px] lg:pt-[156px]
  xl:pt-[172px]
  min-[1920px]:-mt-[100px] min-[1920px]:pt-[196px]
  min-[2560px]:-mt-[108px] min-[2560px]:pt-[204px]
`.trim();

export const pageHeroDirectTopClass = `
  -mt-[72px] pt-[96px]
  sm:-mt-[82px] sm:pt-[106px]
  lg:-mt-[92px] lg:pt-[116px]
  xl:pt-[116px]
  min-[1920px]:-mt-[100px] min-[1920px]:pt-[124px]
  min-[2560px]:-mt-[108px] min-[2560px]:pt-[132px]
`.trim();

export const compactPageHeroFromTopClass = `
  -mt-[72px] pt-[104px]
  sm:-mt-[82px] sm:pt-[130px]
  lg:-mt-[92px] lg:pt-[148px]
  xl:pt-[156px]
  min-[1920px]:-mt-[100px] min-[1920px]:pt-[164px]
  min-[2560px]:-mt-[108px] min-[2560px]:pt-[172px]
`.trim();

export const homePageHeroFromTopClass = `
  -mt-[72px] pt-[92px]
  sm:-mt-[82px] sm:pt-[102px]
  2xl:-mt-[92px] 2xl:pt-[112px]
  min-[1920px]:-mt-[100px] min-[1920px]:pt-[120px]
  min-[2560px]:-mt-[108px] min-[2560px]:pt-[128px]
`.trim();

export const homePageHeroViewportClass = "min-h-[80svh] flex flex-col";
export const pageHeroViewportClass = "min-h-svh flex flex-col";
export const pageHeroViewportContentClass = `
  my-auto -translate-y-[36px]
  sm:-translate-y-[41px]
  lg:-translate-y-[46px]
  min-[1920px]:-translate-y-[50px]
  min-[2560px]:-translate-y-[54px]
`.trim();

export const innerContainerClass = rail;

export const contentRailClass = rail;

export const pageHeroTitleClass = `
  max-w-xl font-montserrat font-bold leading-[1.08] tracking-tight text-[#10234b]
  text-3xl sm:text-4xl lg:text-5xl 2xl:text-6xl
`.trim();
