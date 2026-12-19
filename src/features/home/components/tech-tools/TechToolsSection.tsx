import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import LinkButton from "../../../../components/ui/LinkButton";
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
                  "tech-orbit-tool grid h-full w-full place-items-center rounded-full border bg-white p-1.5 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D18A] sm:p-2",
                  isHighlighted
                    ? "scale-110 border-[#E8D18A] shadow-[0_12px_28px_rgba(217,184,95,0.28)] ring-4 ring-[#E8D18A]/15"
                    : "border-[#DCE8F8] shadow-[0_8px_22px_rgba(16,43,80,0.1)] hover:scale-105 hover:border-[#E8D18A] hover:shadow-[0_12px_26px_rgba(217,184,95,0.16)]",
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
                  <span                   className="font-sora text-xs font-bold text-[#102B50]">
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
  const active = techToolCategories[activeIndex] ?? techToolCategories[0];
  const ActiveIcon = active.Icon;

  const goPrev = () =>
    setActiveIndex(
      (current) => (current - 1 + techToolCategories.length) % techToolCategories.length,
    );
  const goNext = () =>
    setActiveIndex((current) => (current + 1) % techToolCategories.length);

  return (
    <section
      id="tech-tools"
      aria-labelledby="tech-tools-title"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,#F7FAFF_0%,#F3F8FF_100%)] px-4 py-12 min-[480px]:px-5 sm:scroll-mt-24 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:px-12 xl:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-12 -z-10 h-72 w-72 rounded-full bg-[#DCEBFF]/70 blur-3xl"
      />

      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 xl:max-w-[1440px] xl:grid-cols-[minmax(0,32rem)_minmax(22rem,1fr)] xl:gap-8 2xl:max-w-[1600px]">
        <div className="relative z-10 min-w-0">
          <div className="flex items-center gap-3">
            {/* Technologies eyebrow removed */}

          </div>
          <h2
            id="tech-tools-title"
            className="mt-3 max-w-xl font-montserrat text-2xl font-bold leading-tight tracking-tight text-[#102B50] min-[480px]:text-3xl lg:text-4xl xl:text-[42px]"
          >
            {techToolsCopy.title}
          </h2>
          <p className="tech-tools-description text-section-subtitle mt-3 max-w-md text-xs leading-6 text-[#526987] min-[480px]:text-sm lg:text-base">
            {techToolsCopy.description}
          </p>
          <LinkButton
            to="/contact"
            showArrow
            className="contact-action-match tech-tools-cta mt-8 !min-h-11 !w-full !rounded-full !border-[#E8D18A] !bg-[#E8D18A] !px-5 !text-sm !font-semibold !normal-case !tracking-normal !text-[#030A10] !shadow-none hover:!border-[#E8D18A] hover:!bg-[#E8D18A] hover:!text-[#030A10] hover:!shadow-none max-[1024px]:!min-h-10 max-[1024px]:!w-auto max-[1024px]:!flex-1 max-[1024px]:!px-2.5 max-[1024px]:!text-[11px] min-[768px]:max-[1024px]:!min-h-[52px] min-[768px]:max-[1024px]:!px-5 min-[768px]:max-[1024px]:!text-[13px] min-[1025px]:!w-auto min-[1025px]:!min-h-11 min-[1025px]:!px-6 min-[1025px]:!text-sm min-[1025px]:[&>svg]:h-4 min-[1025px]:[&>svg]:w-4"
          >
            Contact us
          </LinkButton>

          <dl className="mt-8 grid w-full max-w-md grid-cols-3 gap-3 sm:gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="tech-stat rounded-2xl border border-[#E2ECF8] bg-white/80 px-3.5 py-3 text-center shadow-[0_8px_22px_rgba(15,48,91,0.04)]"
              >
                <dt className="font-sora text-2xl font-bold tracking-tight text-[#102B50] sm:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 font-inter text-xs text-[#526987] sm:text-sm">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="tech-orbit-canvas relative mx-auto aspect-square w-full max-w-[22rem] min-[480px]:max-w-[26rem] sm:max-w-[30rem] lg:max-w-[33rem]">
          <div
            aria-hidden="true"
            className="tech-orbit-track pointer-events-none absolute inset-[9%] rounded-full border-[12px] border-[#DFECFC]/90 shadow-[inset_0_0_40px_rgba(217,184,95,0.08)] sm:border-[16px]"
          />
          <div
            aria-hidden="true"
            className="tech-orbit-divider pointer-events-none absolute inset-[25.5%] rounded-full border border-dashed border-[#C8B875]"
          />

          <OrbitRing
            items={outerTools}
            radiusPercent={41}
            ringClass="tech-orbit-outer"
            faceClass="tech-orbit-outer-face"
            activeCategoryId={active.id}
            onSelectCategory={setActiveIndex}
            nodeSizeClass="h-[3.25rem] w-[3.25rem] min-[480px]:h-[3.75rem] min-[480px]:w-[3.75rem] sm:h-[4.5rem] sm:w-[4.5rem]"
          />

          <OrbitRing
            items={innerTools}
            radiusPercent={24.5}
            ringClass="tech-orbit-inner"
            faceClass="tech-orbit-inner-face"
            activeCategoryId={active.id}
            onSelectCategory={setActiveIndex}
            nodeSizeClass="h-12 w-12 min-[480px]:h-[3.5rem] min-[480px]:w-[3.5rem] sm:h-16 sm:w-16"
          />

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous technology category"
            className="tech-orbit-arrow absolute -left-14 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-[#E8D18A] bg-[#E8D18A] text-[#030A10] transition-colors hover:bg-[#E8D18A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D18A] sm:-left-16"
          >
            <ArrowLeft size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next technology category"
            className="tech-orbit-arrow absolute -right-14 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-[#E8D18A] bg-[#E8D18A] text-[#030A10] transition-colors hover:bg-[#E8D18A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D18A] sm:-right-16"
          >
            <ArrowRight size={17} aria-hidden="true" />
          </button>

          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <div className="tech-orbit-center flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[#DCE8F8] bg-white/95 px-2 text-center shadow-[0_16px_40px_rgba(9,47,88,0.14)] backdrop-blur-md sm:h-28 sm:w-28">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#E8D18A] text-[#030A10]">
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

      </div>
    </section>
  );
}
