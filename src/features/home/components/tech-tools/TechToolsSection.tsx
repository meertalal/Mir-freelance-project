import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { techToolCategories, techToolsCopy } from "../../data/tech-tools.data";
import "./tech-tools.css";

const tools = techToolCategories.flatMap((category, categoryIndex) =>
  category.tools.map((tool) => ({
    ...tool,
    categoryId: category.id,
    categoryTitle: category.title,
    categoryIndex,
  })),
);

const outerTools = tools.slice(0, 14);
const innerTools = tools.slice(14);

const stats = [
  { value: String(tools.length), label: "Tools in the stack" },
  { value: String(techToolCategories.length), label: "Practice areas" },
  { value: "100+", label: "Projects delivered" },
] as const;

type OrbitTool = (typeof tools)[number];

function OrbitRing({
  items,
  radiusPercent,
  ringClass,
  faceClass,
  activeCategoryId,
  onSelectCategory,
  nodeSizeClass,
}: {
  items: OrbitTool[];
  radiusPercent: number;
  ringClass: string;
  faceClass: string;
  activeCategoryId: string;
  onSelectCategory: (index: number) => void;
  nodeSizeClass: string;
}) {
  return (
    <div className={`${ringClass} absolute inset-0`}>
      {items.map((tool, index) => {
        const angle = (index / items.length) * Math.PI * 2;
        const left = 50 + Math.sin(angle) * radiusPercent;
        const top = 50 - Math.cos(angle) * radiusPercent;
        const isHighlighted = tool.categoryId === activeCategoryId;

        return (
          <div
            key={tool.id}
            className={`absolute -translate-x-1/2 -translate-y-1/2 ${nodeSizeClass}`}
            style={{ left: `${left}%`, top: `${top}%` }}
          >
            <div className={`${faceClass} h-full w-full`}>
              <button
                type="button"
                onClick={() => onSelectCategory(tool.categoryIndex)}
                title={`${tool.name} (${tool.categoryTitle})`}
                aria-label={`${tool.name} — ${tool.categoryTitle}`}
                className={[
                  "grid h-full w-full place-items-center rounded-full border bg-white p-1.5 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2878D8] sm:p-2",
                  isHighlighted
                    ? "scale-110 border-[#2878D8] shadow-[0_12px_28px_rgba(40,120,216,0.28)] ring-4 ring-[#2878D8]/15"
                    : "border-[#DCE8F8] shadow-[0_8px_22px_rgba(16,43,80,0.1)] hover:scale-105 hover:border-[#9CC3F6] hover:shadow-[0_12px_26px_rgba(16,43,80,0.16)]",
                ].join(" ")}
              >
                {tool.image ? (
                  <img
                    src={tool.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-[78%] w-[78%] object-contain"
                  />
                ) : (
                  <span className="font-sora text-xs font-bold text-[#102B50]">
                    {tool.name.slice(0, 2)}
                  </span>
                )}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function TechToolsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = techToolCategories[activeIndex] ?? techToolCategories[0];
  const ActiveIcon = active.Icon;

  const goPrev = () =>
    setActiveIndex(
      (current) => (current - 1 + techToolCategories.length) % techToolCategories.length,
    );
  const goNext = () =>
    setActiveIndex((current) => (current + 1) % techToolCategories.length);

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
      className="relative isolate scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,#F7FAFF_0%,#F3F8FF_100%)] px-4 py-12 min-[480px]:px-5 sm:scroll-mt-24 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:px-12 xl:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-12 -z-10 h-72 w-72 rounded-full bg-[#DCEBFF]/70 blur-3xl"
      />

      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 xl:max-w-[1440px] xl:grid-cols-[minmax(0,32rem)_minmax(22rem,1fr)_10.5rem] xl:gap-8 2xl:max-w-[1600px]">
        <div className="relative z-10 min-w-0">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#2878D8]" />
            <p className="font-inter text-xs font-semibold uppercase tracking-[0.16em] text-[#2878D8]">
              {techToolsCopy.eyebrow}
            </p>
          </div>
          <h2
            id="tech-tools-title"
            className="mt-3 max-w-xl font-sora text-2xl font-bold leading-tight tracking-[-0.025em] text-[#102B50] min-[480px]:text-3xl lg:text-4xl xl:text-[42px]"
          >
            {techToolsCopy.title}
          </h2>
          <p className="mt-3 max-w-md font-inter text-xs leading-6 text-[#526987] min-[480px]:text-sm lg:text-base">
            {techToolsCopy.description}
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#102B50] px-6 font-inter text-sm font-semibold text-white shadow-[0_8px_22px_rgba(16,43,80,0.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#2878D8]"
          >
            Contact us
            <ArrowRight aria-hidden="true" size={16} />
          </Link>

          <div className="mt-9 flex items-center justify-between max-w-sm">
            <p className="font-inter text-[11px] font-bold uppercase tracking-[0.16em] text-[#092F58]">
              The stack
            </p>
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Tech stack categories">
              {techToolCategories.map((category, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={category.title}
                    onClick={() => setActiveIndex(index)}
                    className={[
                      "h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2878D8]",
                      isActive ? "w-6 bg-[#2878D8]" : "w-2 bg-[#C8DCF5] hover:bg-[#93B9EC]",
                    ].join(" ")}
                  />
                );
              })}
            </div>
          </div>

          <div className="relative mt-3 w-full max-w-sm">
            <div aria-hidden="true" className="absolute left-3 top-3 h-full w-full rounded-2xl border border-[#D6E4F7] bg-white/75" />
            <div aria-hidden="true" className="absolute left-1.5 top-1.5 h-full w-full rounded-2xl border border-[#E1EAF6] bg-white" />
            <article className="relative flex h-[256px] flex-col rounded-2xl border border-[#DCE8F8] bg-white p-5 shadow-[0_18px_44px_rgba(9,47,88,0.08)] sm:h-[236px]">
              <div className="flex min-h-[2.5rem] items-center justify-between gap-2.5">
                <div key={active.id} className="tech-card-reveal flex min-w-0 items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#2878D8]">
                    <ActiveIcon size={17} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <h3 className="font-sora text-sm font-bold leading-snug text-[#102B50]">
                    {active.title}
                  </h3>
                </div>

                <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#DCE8F8] bg-[#F5F9FF] p-1 shadow-[0_2px_8px_rgba(16,43,80,0.05)]">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous stack category"
                    className="group inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#102B50] shadow-[0_1px_4px_rgba(16,43,80,0.08)] transition-all duration-200 hover:bg-[#2878D8] hover:text-white hover:shadow-[0_4px_10px_rgba(40,120,216,0.28)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2878D8]"
                  >
                    <ArrowLeft
                      size={14}
                      strokeWidth={2.2}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:-translate-x-0.5"
                    />
                  </button>
                  <span className="min-w-[2.4rem] px-0.5 text-center font-inter text-[11px] font-semibold tabular-nums text-[#7C93B0]">
                    <span className="text-[#102B50]">
                      {String(activeIndex + 1).padStart(2, "0")}
                    </span>
                    /{String(techToolCategories.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next stack category"
                    className="group inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#102B50] shadow-[0_1px_4px_rgba(16,43,80,0.08)] transition-all duration-200 hover:bg-[#2878D8] hover:text-white hover:shadow-[0_4px_10px_rgba(40,120,216,0.28)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2878D8]"
                  >
                    <ArrowRight
                      size={14}
                      strokeWidth={2.2}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              </div>

              <div key={active.id} className="tech-card-reveal flex flex-1 flex-col overflow-hidden">
                <p className="mt-2.5 font-inter text-sm leading-6 text-[#526987]">
                  {active.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {active.tools.map((tool) => (
                    <li
                      key={tool.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8F8] bg-[#F5F9FF] px-3 py-1.5 font-inter text-[11px] font-semibold text-[#092F58]"
                    >
                      {tool.image && (
                        <img
                          src={tool.image}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="h-4 w-4 object-contain"
                        />
                      )}
                      {tool.name}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[22rem] min-[480px]:max-w-[26rem] sm:max-w-[30rem] lg:max-w-[33rem]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[9%] rounded-full border-[12px] border-[#DFECFC]/90 shadow-[inset_0_0_40px_rgba(40,120,216,0.08)] sm:border-[16px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[25.5%] rounded-full border border-dashed border-[#BFD6F5]"
          />

          <OrbitRing
            items={outerTools}
            radiusPercent={41}
            ringClass="tech-orbit-outer"
            faceClass="tech-orbit-outer-face"
            activeCategoryId={active.id}
            onSelectCategory={setActiveIndex}
            nodeSizeClass="h-[3.25rem] w-[3.25rem] min-[480px]:h-14 min-[480px]:w-14 sm:h-[4.25rem] sm:w-[4.25rem]"
          />

          <OrbitRing
            items={innerTools}
            radiusPercent={24.5}
            ringClass="tech-orbit-inner"
            faceClass="tech-orbit-inner-face"
            activeCategoryId={active.id}
            onSelectCategory={setActiveIndex}
            nodeSizeClass="h-12 w-12 min-[480px]:h-[3.25rem] min-[480px]:w-[3.25rem] sm:h-[3.75rem] sm:w-[3.75rem]"
          />

          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[#DCE8F8] bg-white/95 px-2 text-center shadow-[0_16px_40px_rgba(9,47,88,0.14)] backdrop-blur-md sm:h-28 sm:w-28">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#2878D8]">
                <ActiveIcon size={16} strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="mt-1.5 line-clamp-1 font-sora text-[10px] font-bold text-[#102B50] sm:text-[11px]">
                {active.title.split(" ")[0]}
              </span>
              <span className="font-inter text-[9px] font-medium text-[#64748B] sm:text-[10px]">
                {active.tools.length} Tools
              </span>
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-3 gap-4 xl:grid-cols-1 xl:gap-7 xl:text-right">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#E2ECF8] bg-white/80 px-3.5 py-3 text-center shadow-[0_8px_22px_rgba(15,48,91,0.04)] xl:border-0 xl:border-r-2 xl:border-[#2878D8]/30 xl:rounded-none xl:bg-transparent xl:px-0 xl:py-0 xl:pr-4 xl:text-right xl:shadow-none"
            >
              <dt className="font-sora text-2xl font-bold tracking-tight text-[#102B50] sm:text-3xl xl:text-4xl">
                {stat.value}
              </dt>
              <dd className="mt-1 font-inter text-xs text-[#526987] sm:text-sm">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
