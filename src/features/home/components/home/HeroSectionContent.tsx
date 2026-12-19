import LinkButton from "../../../../components/ui/LinkButton";

export default function HeroSectionContent() {
  return (
    <>
      <p className="mb-5 whitespace-nowrap font-inter text-[13px] font-semibold uppercase tracking-[0.16em] text-[#2878D8] motion-safe:animate-[heroReveal_700ms_cubic-bezier(0.22,1,0.36,1)_both] 2xl:mb-6 max-[1024px]:mb-2 max-[1024px]:text-[11px] max-[1024px]:tracking-[0.08em] min-[768px]:max-[1024px]:!text-[18px] min-[768px]:max-[1024px]:!tracking-[0.16em] min-[1025px]:text-[14px] max-[359px]:text-[9.5px] max-[359px]:tracking-[0.05em]">
        Websites · Mobile Apps · AI Automation
      </p>

      <h1
        id="hero-title"
        className={[
          "home-hero-title mt-4 max-w-[650px] font-sora font-bold",
          "text-[1.6rem] leading-[1.1] min-[360px]:text-[1.8rem] max-[1024px]:mt-2 max-[1024px]:leading-[1.05]",
          "tracking-[-0.035em] text-[#102B50]",
          "motion-safe:animate-[heroReveal_850ms_cubic-bezier(0.22,1,0.36,1)_120ms_both]",
          "sm:text-[1.95rem] min-[768px]:max-[1024px]:!text-[3.2rem]",
        ].join(" ")}
      >
        <span className="block min-[1025px]:hidden"><em>Digital Solutions</em> for</span>
        <span className="block min-[1025px]:hidden">Businesses Worldwide</span>
        <span className="hidden min-[1025px]:block">
          <em>Digital Solutions</em>
          <br />
          for Businesses
          <br />
          Worldwide
        </span>
      </h1>
      <p
        className={[
          "hero-description mt-5 max-w-[590px] font-inter text-[14px]",
          "leading-7 text-[#64748B] max-[1024px]:mt-2 max-[1024px]:!text-[10px] max-[1024px]:!leading-[1.35] min-[768px]:max-[1024px]:!text-[18px] min-[768px]:max-[1024px]:!leading-[1.65] max-[359px]:!text-[9px]",
          "motion-safe:animate-[heroReveal_800ms_cubic-bezier(0.22,1,0.36,1)_240ms_both]",
          "sm:text-[15px] sm:leading-[1.7] min-[1025px]:text-[17px] min-[1025px]:leading-[1.7]",
        ].join(" ")}
      >
        I build modern websites, mobile apps and automation solutions that
        <br className="hidden max-[1024px]:block" />
        {" "}help businesses grow, streamline operations and serve customers better.
      </p>

      <div className="mt-7 flex flex-row gap-3 motion-safe:animate-[heroReveal_800ms_cubic-bezier(0.22,1,0.36,1)_340ms_both] min-[1025px]:items-center max-[1024px]:mt-4 max-[1024px]:gap-2">
        <LinkButton
          to="/contact"
          showArrow
          className="contact-action-match !min-h-11 !w-full !rounded-full !border-[#D9B85F] !bg-[#D9B85F] !px-5 !text-sm !font-semibold !normal-case !tracking-normal !text-[#030A10] !shadow-none hover:!border-[#E8D18A] hover:!bg-[#E8D18A] hover:!text-[#030A10] hover:!shadow-none max-[1024px]:!min-h-10 max-[1024px]:!w-auto max-[1024px]:!flex-1 max-[1024px]:!px-2.5 max-[1024px]:!text-[11px] min-[768px]:max-[1024px]:!min-h-[60px] min-[768px]:max-[1024px]:!px-6 min-[768px]:max-[1024px]:!text-[15px] min-[1025px]:!w-auto min-[1025px]:!min-h-11 min-[1025px]:!px-6 min-[1025px]:!text-sm min-[1025px]:[&>svg]:h-4 min-[1025px]:[&>svg]:w-4"
        >
          Get a Quote
        </LinkButton>
        <LinkButton
          to="/portfolio"
          variant="secondary"
          className="contact-action-match !min-h-11 !w-full !rounded-full !border-[#D9B85F] !bg-[#D9B85F]/10 !px-5 !text-sm !font-semibold !normal-case !tracking-normal !text-[#D9B85F] !shadow-none hover:!border-[#E8D18A] hover:!bg-[#D9B85F] hover:!text-[#030A10] hover:!shadow-none max-[1024px]:!min-h-9 max-[1024px]:!w-auto max-[1024px]:!flex-1 max-[1024px]:!px-2 max-[1024px]:!text-[10px] min-[768px]:max-[1024px]:!min-h-[60px] min-[768px]:max-[1024px]:!px-6 min-[768px]:max-[1024px]:!text-[15px] min-[1025px]:!w-auto min-[1025px]:!min-h-11 min-[1025px]:!px-6 min-[1025px]:!text-sm"
        >
          View Our Work
        </LinkButton>
      </div>

    </>
  );
}
