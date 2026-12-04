import {
  Code2,
  Compass,
  Layers3,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import { innerContainerClass } from "../../../../components/shared/section.styles";

const steps = [
  {
    number: "01",
    title: "Discovery & Planning",
    description:
      "We clarify your goals, users, requirements, and project scope before work begins.",
    Icon: Compass,
  },
  {
    number: "02",
    title: "Design & Architecture",
    description:
      "We shape the user experience and choose a practical technical roadmap.",
    Icon: Layers3,
  },
  {
    number: "03",
    title: "Development & Integration",
    description:
      "I build your website, app, or AI solution and connect the tools it needs.",
    Icon: Code2,
  },
  {
    number: "04",
    title: "Testing & Refinement",
    description:
      "We check quality, performance, and usability, then refine the details.",
    Icon: ShieldCheck,
  },
  {
    number: "05",
    title: "Launch & Support",
    description:
      "I launch your solution and help keep it reliable as your business grows.",
    Icon: Rocket,
  },
] as const;

export default function WorkingProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="working-process-title"
      className="bg-[#F5F9FF] px-4 py-14 min-[480px]:px-5 sm:px-6 sm:py-16 lg:px-10 lg:py-20 xl:px-14 xl:py-24"
    >
      <div className={`${innerContainerClass} grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch lg:gap-8 xl:gap-10`}>
        <div className="relative isolate flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-[linear-gradient(155deg,#0F3D6E_0%,#092F58_58%,#071F3D_100%)] p-6 text-white sm:rounded-[2rem] sm:p-9 lg:p-10 xl:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-28 -z-10 h-80 w-80 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full border border-white/10"
          />

          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 font-inter text-[10px] font-semibold uppercase tracking-[0.15em] text-[#BFDBFE] sm:text-[11px]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" />
              My Working Process
            </p>
            <h2
              id="working-process-title"
              className="mt-5 max-w-md font-montserrat text-[2rem] font-bold leading-[1.1] tracking-[-0.035em] text-white sm:text-4xl xl:text-[2.75rem]"
            >
              A Clear &amp; Proven Process
            </h2>
            <p className="mt-4 max-w-md font-inter text-sm leading-7 text-blue-100/80 sm:text-[15px]">
              From idea to launch, I turn your requirements into a reliable digital solution with clear milestones and communication at every step.
            </p>
          </div>

          <div className="mt-8 border-t border-white/15 pt-5 lg:mt-12">
            <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
              End-to-end delivery
            </p>
            <p className="mt-1.5 font-inter text-sm text-white/75">
              Clear scope <span className="px-1.5 text-white/35">/</span> Quality build <span className="px-1.5 text-white/35">/</span> Ongoing support
            </p>
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-[#E1EAF6] bg-white p-4 shadow-[0_18px_48px_rgba(15,48,91,0.06)] sm:rounded-[2rem] sm:p-6 lg:p-7 xl:p-8">
          <div className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-8 left-[21px] top-8 w-px bg-[#D8E6F8]"
            />
            <ol className="relative space-y-2.5 sm:space-y-3">
              {steps.map(({ number, title, description, Icon }, index) => (
                <li key={number} className="relative">
                  <article
                    className={`group relative grid grid-cols-[44px_minmax(0,1fr)] items-start gap-3 rounded-2xl border p-3.5 transition-colors duration-200 sm:grid-cols-[48px_minmax(0,1fr)] sm:gap-4 sm:p-4 ${index === 0 ? "border-[#CFE0F7] bg-[#F7FAFF]" : "border-transparent bg-white hover:border-[#E1EAF6] hover:bg-[#FBFDFF]"}`}
                  >
                    <span className="relative z-[1] inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D9E7FB] bg-[#EAF2FF] text-[#1670F5] transition-colors duration-200 group-hover:border-[#BDD3F2] group-hover:bg-[#DCEAFF] sm:h-12 sm:w-12">
                      <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span className="font-inter text-[10px] font-bold tracking-[0.1em] text-[#1670F5]">
                          STEP {number}
                        </span>
                        <h3 className="font-montserrat text-sm font-bold leading-snug text-[#10234B] sm:text-base">
                          {title}
                        </h3>
                      </div>
                      <p className="mt-1.5 max-w-2xl font-inter text-xs leading-relaxed text-[#5B7291] sm:text-[13px] sm:leading-6">
                        {description}
                      </p>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
