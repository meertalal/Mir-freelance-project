import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { techToolCategories, techToolsCopy } from "../../data/tech-tools.data";
import "./tech-tools.css";

const tools = techToolCategories.flatMap((category) =>
  category.tools.map((tool) => ({ ...tool, category: category.title })),
);

const stats = [
  { value: String(tools.length), label: "Tools in the stack" },
  { value: String(techToolCategories.length), label: "Practice areas" },
  { value: "100+", label: "Projects delivered" },
];

export default function TechToolsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = techToolCategories[activeIndex] ?? techToolCategories[0];

  useEffect(() => {
    if (paused || techToolCategories.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % techToolCategories.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      id="tech-tools"
      aria-labelledby="tech-tools-title"
      className={`scroll-mt-20 overflow-hidden bg-[#F7FAFF] px-4 py-12 sm:scroll-mt-24 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:px-12 xl:py-24 ${paused ? "tech-paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 xl:max-w-[1440px] xl:grid-cols-[minmax(0,34rem)_minmax(18rem,1fr)_9.5rem] xl:gap-6 2xl:max-w-[1600px]">
        <div className="relative z-10 min-w-0">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#092F58]" />
            <p className="font-playfair text-[11px] font-bold uppercase tracking-[0.14em] text-[#092F58] sm:text-xs">
              {techToolsCopy.eyebrow}
            </p>
          </div>
          <h2
            id="tech-tools-title"
            className="mt-2 max-w-xl font-montserrat text-2xl font-bold leading-tight tracking-tight text-[#10234b] min-[480px]:text-3xl lg:text-4xl xl:text-[42px]"
          >
            {techToolsCopy.title}
          </h2>
          <p className="mt-3 max-w-md font-inter text-xs leading-6 text-[#526987] min-[480px]:text-sm lg:text-base">
            {techToolsCopy.description}
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#092F58] px-5 font-inter text-sm font-semibold text-white transition hover:bg-[#102B50]"
          >
            Contact us
            <ArrowRight aria-hidden="true" size={16} />
          </Link>

          <p className="mt-10 font-playfair text-[11px] font-bold uppercase tracking-[0.14em] text-[#092F58]">
            The stack
          </p>
          <div className="relative mt-3 max-w-sm">
            <div aria-hidden="true" className="absolute left-3 top-3 h-full w-full rounded-2xl border border-[#D6E4F7] bg-white/70" />
            <div aria-hidden="true" className="absolute left-1.5 top-1.5 h-full w-full rounded-2xl border border-[#E1EAF6] bg-white" />
            <article className="relative rounded-2xl border border-[#E1EAF6] bg-white p-5 shadow-[0_16px_40px_rgba(9,47,88,0.08)]">
              <h3 className="font-montserrat text-sm font-bold uppercase tracking-wide text-[#10234b]">
                {active.title}
              </h3>
              <p className="mt-2 font-inter text-sm leading-6 text-[#526987]">{active.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {active.tools.map((tool) => (
                  <li key={tool.id} className="rounded-full bg-[#EAF2FF] px-2.5 py-1 font-inter text-[11px] font-semibold uppercase tracking-wide text-[#092F58]">
                    {tool.name}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>

        <div className="relative mx-auto h-[22rem] w-full max-w-[34rem] overflow-hidden sm:h-[26rem] lg:h-[32rem] xl:h-[36rem]">
          <div aria-hidden="true" className="absolute left-[8%] top-[-18%] h-[128%] w-[128%] rounded-full border-[16px] border-[#D7E6F8] shadow-[inset_0_0_40px_rgba(22,112,245,0.06)] sm:border-[22px]" />
          <div className="tech-orbit-spin absolute left-[8%] top-[-18%] h-[128%] w-[128%]">
            {tools.map((tool, index) => {
              const angle = (index / tools.length) * Math.PI * 2;
              const left = 50 + Math.sin(angle) * 46;
              const top = 50 - Math.cos(angle) * 46;
              return (
                <div
                  key={tool.id}
                  className="absolute h-[4.25rem] w-[4.25rem] -translate-x-1/2 -translate-y-1/2 sm:h-[4.75rem] sm:w-[4.75rem]"
                  style={{ left: `${left}%`, top: `${top}%` }}
                >
                  <div className="tech-orbit-face h-full w-full">
                    <div className="grid h-full w-full place-items-center rounded-full bg-[#102B50] p-3 shadow-[0_10px_24px_rgba(16,43,80,0.28)]">
                      {tool.image ? (
                        <img src={tool.image} alt="" className="h-full w-full object-contain" />
                      ) : (
                        <span className="font-montserrat text-xs font-bold text-white">{tool.name.slice(0, 2)}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <dl className="grid grid-cols-3 gap-4 xl:grid-cols-1 xl:gap-8 xl:pb-8 xl:text-right">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-montserrat text-3xl font-bold tracking-tight text-[#10234b] sm:text-4xl">{stat.value}</dt>
              <dd className="mt-1 font-inter text-sm text-[#526987]">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
