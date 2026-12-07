import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../../../components/shared/Reveal";

export default function BlogTopicCta() {
  return (
    <Reveal delay={120}>
      <div className="pricing-consultation-gradient mt-8 flex flex-col gap-4 rounded-[22px] border border-[#D9E7FB] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:rounded-[26px] sm:px-7 sm:py-6">
        <div>
          <p className="font-poppins text-sm font-semibold text-[#10234B] sm:text-base">Have a topic in mind?</p>
          <p className="mt-1 font-inter text-xs leading-relaxed text-[#526987] sm:text-sm">Suggest a question or challenge you would like to see covered.</p>
        </div>
        <Link to="/contact" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#092F58] px-5 font-inter text-xs font-semibold text-white transition hover:bg-[#1670F5] sm:text-sm">
          Suggest a topic <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </Reveal>
  );
}
