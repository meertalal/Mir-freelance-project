import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { innerContainerClass, innerSectionClass } from "../../../../components/shared/section.styles";
import Reveal from "../../../../components/shared/Reveal";
import { techToolCategories, techToolsCopy } from "../../data/tech-tools.data";
import TechCategoryCard from "./TechCategoryCard";
import "./tech-tools.css";

export default function TechToolsSection() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const toolCount = techToolCategories.reduce(
    (total, category) => total + category.tools.length,
    0,
  );
  const activeCategory = techToolCategories[activeCategoryIndex] ?? techToolCategories[0];

  const changeCategory = (direction: -1 | 1) => {
    setActiveCategoryIndex((current) => (
      current + direction + techToolCategories.length
    ) % techToolCategories.length);
  };

  // Track the view state for the tabbed panel vs all-categories view.
  const [view, setView] = useState<"detail" | "grid">("detail");

  return (
    <section
      id="tech-tools"
      aria-labelledby="tech-tools-title"
      className={`${innerSectionClass} scroll-mt-20 bg-[#F7FAFF] sm:scroll-mt-24`}
    >
      <div className={innerContainerClass}>
        <Reveal>
          <div
            className="relative isolate overflow-hidden rounded-[1.5rem] bg-[#08294D] px-5 py-8 shadow-[0_30px_80px_-30px_rgba(8,41,77,0.55)] ring-1 ring-inset ring-white/10 sm:rounded-[2rem] sm:px-8 sm:py-10 lg:px-11 lg:py-12"
            style={{
              backgroundImage:
                "radial-gradient(960px 460px at 88% -12%, rgba(22,112,245,0.42), transparent 62%), radial-gradient(760px 420px at -6% 112%, rgba(125,211,252,0.16), transparent 58%)",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.09) 1px, transparent 0)",
                backgroundSize: "24px 24px",
                maskImage: "linear-gradient(180deg, black 0%, transparent 85%)",
                WebkitMaskImage: "linear-gradient(180deg, black 0%, transparent 85%)",
              }}
            />

            <div className="tech-section-header relative z-10 flex flex-col items-center text-center">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#7DD3FC] sm:w-10" />
                <p className="font-playfair text-[11px] font-bold uppercase tracking-[0.14em] text-[#93C5FD] sm:text-xs sm:tracking-[0.16em]">
                  {techToolsCopy.eyebrow}
                </p>
                <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#7DD3FC] sm:w-10" />
              </div>

              <h2
                id="tech-tools-title"
                className="mt-4 font-montserrat text-2xl font-bold leading-tight tracking-tight text-white min-[480px]:text-3xl sm:text-[34px] lg:text-[40px]"
              >
                {techToolsCopy.title}
              </h2>

              <p className="mt-4 max-w-lg font-inter text-sm leading-relaxed text-[#B9D1EC] sm:text-base">
                {techToolsCopy.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 font-inter text-xs font-medium text-[#C9DCF2] backdrop-blur-sm">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#7DD3FC]" />
                  {toolCount} tools · {techToolCategories.length} categories
                </span>
                <Link
                  to="/contact"
                  className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 font-inter text-sm font-bold text-[#092F58] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#EAF2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08294D]"
                >
                  Start a conversation
                  <ArrowRight
                    aria-hidden="true"
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>

            <div className="relative z-10 mt-10 grid gap-5 lg:grid-cols-12 lg:items-start lg:gap-6">
              {view === "detail" ? (
                <>
                  <div role="tablist" aria-label="Technology categories" className="grid gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                    {techToolCategories.map((category, index) => {
                      const Icon = category.Icon;
                      const active = index === activeCategoryIndex;
                      return (
                        <button
                          key={category.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => { setActiveCategoryIndex(index); setView("detail"); }}
                          className={`group flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition ${
                            active
                              ? "border-white bg-white text-[#10234B] shadow-[0_14px_32px_rgba(4,21,43,0.35)]"
                              : "border-white/12 bg-white/[0.06] text-white hover:border-white/25 hover:bg-white/[0.11]"
                          }`}
                        >
                          <span
                            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                              active
                                ? "bg-[#EAF2FF] text-[#1670F5]"
                                : "bg-white/10 text-[#93C5FD] group-hover:bg-white/15"
                            }`}
                          >
                            <Icon size={19} aria-hidden="true" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className={`truncate font-montserrat text-sm font-bold ${active ? "text-[#10234B]" : "text-white"}`}>
                              {category.title}
                            </p>
                            <p className={`mt-0.5 truncate font-inter text-xs ${active ? "text-[#526580]" : "text-[#A9C4E4]"}`}>
                              {category.tools.map((tool) => tool.name).join(" · ")}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-lg px-2 py-1 font-inter text-[11px] font-bold tabular-nums ${
                              active ? "bg-[#EAF2FF] text-[#092F58]" : "bg-white/10 text-[#C9DCF2]"
                            }`}
                          >
                            {category.tools.length}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {activeCategory && (
                    <div
                      key={activeCategory.id}
                      role="tabpanel"
                      className="tech-category-detail flex flex-col justify-between rounded-2xl border border-[#DCE8F8] bg-white p-5 shadow-2xl sm:p-7 lg:col-span-7"
                    >
                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E6EEF9] pb-4">
                          <div>
                            <p className="font-inter text-[11px] font-bold uppercase tracking-[0.14em] text-[#1670F5]">
                              Category {activeCategoryIndex + 1} of {techToolCategories.length}
                            </p>
                            <h3 className="mt-1 font-montserrat text-xl font-bold text-[#10234B] sm:text-2xl">
                              {activeCategory.title}
                            </h3>
                            <p className="mt-1.5 font-inter text-sm leading-6 text-[#526580]">
                              {activeCategory.description}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              aria-label="Previous technology category"
                              onClick={() => changeCategory(-1)}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#D6E4F7] bg-[#F7FAFF] text-[#10234B] transition hover:border-[#1670F5]/40 hover:bg-[#EAF2FF]"
                            >
                              <ChevronLeft size={17} />
                            </button>
                            <button
                              type="button"
                              aria-label="Next technology category"
                              onClick={() => changeCategory(1)}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#D6E4F7] bg-[#F7FAFF] text-[#10234B] transition hover:border-[#1670F5]/40 hover:bg-[#EAF2FF]"
                            >
                              <ChevronRight size={17} />
                            </button>
                          </div>
                        </div>

                        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                          {activeCategory.tools.map((tool, index) => (
                            <div
                              key={tool.id}
                              style={{ animationDelay: `${index * 60}ms` }}
                              className="tech-orbit-enter group flex items-center gap-3.5 rounded-2xl border border-[#DCE8F8] bg-[#F7FAFF] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#B8D3F6] hover:bg-white hover:shadow-[0_12px_28px_rgba(9,47,88,0.08)]"
                            >
                              <span
                                className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-[#DCE8F8] p-2.5 shadow-xs transition-transform duration-300 group-hover:scale-105"
                                style={{ backgroundColor: tool.bg }}
                              >
                                {tool.image ? (
                                  <img
                                    src={tool.image}
                                    alt={tool.name}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-contain"
                                  />
                                ) : (
                                  <span className="font-montserrat text-sm font-bold" style={{ color: tool.color }}>
                                    {tool.name.slice(0, 2)}
                                  </span>
                                )}
                              </span>
                              <div className="min-w-0">
                                <p className="truncate font-montserrat text-sm font-bold text-[#10234B] sm:text-base">
                                  {tool.name}
                                </p>
                                <p className="mt-0.5 truncate font-inter text-xs text-[#526580]">
                                  {activeCategory.title}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E6EEF9] bg-[#F7FAFF] px-4 py-3">
                        <span className="font-inter text-xs font-medium text-[#526580]">
                          Production-proven stack for fast, secure delivery
                        </span>
                        <span className="font-montserrat text-xs font-bold text-[#092F58]">
                          {toolCount} Total Technologies
                        </span>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="lg:col-span-12">
                  <p className="mb-4 font-inter text-xs font-medium uppercase tracking-[0.14em] text-[#1670F5]">
                    All Technologies
                  </p>

                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {techToolCategories.map((category) => (
                      <TechCategoryCard key={category.id} category={category} />
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E6EEF9] bg-[#F7FAFF] px-4 py-3">
                    <span className="font-inter text-xs font-medium text-[#526580]">
                      Production-proven stack for fast, secure delivery
                    </span>
                    <span className="font-montserrat text-xs font-bold text-[#092F58]">
                      {toolCount} Total Technologies
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center">
                              <button
                type="button"
                onClick={() => setView(view === "detail" ? "grid" : "detail")}
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/15 px-4 py-2 font-inter text-xs font-medium text-[#C9DCF2] backdrop-blur-sm transition hover:bg-white/20 lg:block"
              >
                {view === "detail" ? "Show all categories" : "Back to category detail"}
                <ArrowRight
                  size={12}
                  className={`transition-transform duration-300 ${view === "grid" ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
