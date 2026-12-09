import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

type SiteErrorScreenProps = {
  code: string;
  title: string;
  description: string;
};

export default function SiteErrorScreen({ code, title, description }: SiteErrorScreenProps) {
  return (
    <div className="bg-[linear-gradient(180deg,#FFFFFF_0%,#F5F9FF_58%,#F7FAFF_100%)] px-4 pb-12 pt-2 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
      <div className="relative mx-auto flex min-h-[18rem] max-w-3xl flex-col items-center justify-center overflow-hidden px-4 py-10 text-center sm:min-h-[22rem] sm:py-14">
        <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-sora text-[7.5rem] font-bold leading-none tracking-[-0.035em] text-[#EAF2FF] min-[480px]:text-[10rem] sm:text-[13rem] lg:text-[16rem]">
          {code}
        </p>
        <div className="relative">
          <p className="mb-3 font-inter text-xs font-semibold uppercase tracking-[0.16em] text-[#2878D8]">
            ERROR {code}
          </p>
          <h1 className="font-sora text-[2rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#102B50] min-[360px]:text-[2.375rem] sm:text-5xl">{title}</h1>
          <p className="mx-auto mt-3 max-w-md font-inter text-sm leading-6 text-[#526987] sm:text-base">{description}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link to="/" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#092F58] px-5 font-inter text-sm font-semibold text-white transition hover:bg-[#102B50]">
              Go to Home
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
