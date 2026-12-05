import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { useBlogPosts } from "../features/content/useEditorialContent";
import { innerContainerClass, innerSectionClass, pageHeroDirectTopClass } from "../components/shared/section.styles";
import Reveal from "../components/shared/Reveal";
import CtaBanner from "../components/shared/CtaBanner";

const allTopicsLabel = "All Topics";
const blogIllustration = "/image/blog-page/blog-laptop-workspace-essentials.webp";

export default function BlogPage() {
  const { data: blogPosts } = useBlogPosts();
  const [activeTopic, setActiveTopic] = useState<string>(allTopicsLabel);
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const searchQuery = submittedSearch.trim().toLocaleLowerCase();
  const isAll = activeTopic === allTopicsLabel;
  const articles = blogPosts.filter((post) => {
    const matchesTopic = isAll || post.category === activeTopic;
    if (!matchesTopic || !searchQuery) return matchesTopic;

    const searchableContent = [
      post.title,
      post.excerpt,
      post.category,
      post.intro,
      ...post.takeaways,
      ...post.sections.flatMap((section) => [
        section.heading,
        ...section.paragraphs,
        ...(section.bullets ?? []),
      ]),
    ];

    return searchableContent.some((content) =>
      content.toLocaleLowerCase().includes(searchQuery),
    );
  });
  const [featured, ...rest] = articles;
  const FeaturedIcon = featured?.Icon;
  const blogTopics = [...new Set(blogPosts.map((post) => post.category).filter(Boolean))];
  const topicOptions = [allTopicsLabel, ...blogTopics];
  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedSearch(searchTerm.trim());
  };

  return (
    <>
      <section
        aria-labelledby="blog-hero-title"
        className={`${pageHeroDirectTopClass} relative isolate overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F5F9FF_58%,#F7FAFF_100%)] px-4 pb-8 min-[480px]:px-5 sm:px-6 sm:pb-12 lg:px-8 lg:pb-14 xl:px-12 xl:pb-16`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_48%,rgba(217,233,255,0.58)_0%,rgba(217,233,255,0.18)_28%,transparent_54%)]"
        />

        <div className="relative mx-auto grid w-full max-w-[1280px] items-center gap-8 md:grid-cols-[1fr_1fr] md:gap-10 lg:gap-8 xl:gap-12">
          <div className="relative z-10 min-w-0 text-left motion-safe:animate-page-reveal">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 font-inter text-xs text-[#526987] sm:text-sm"
            >
              <Link to="/" className="transition-colors hover:text-[#092F58]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="font-semibold text-[#10234B]">
                Blog
              </span>
            </nav>

            <p className="font-inter text-xs font-semibold uppercase tracking-[0.16em] text-[#2878D8]">
              Our Blog
            </p>
            <h1
              id="blog-hero-title"
              className="mt-4 max-w-[650px] font-sora text-[2rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#102B50] min-[360px]:text-[2.375rem] sm:text-5xl md:text-[2.5rem] lg:text-[3.5rem] 2xl:text-[4rem]"
            >
              <span className="block">Insights &amp; Guides</span>
              <span className="block">for Your Project</span>
            </h1>
            <p className="mt-5 max-w-[590px] font-inter text-[15px] leading-7 text-[#64748B] sm:text-[17px] sm:leading-[1.7] md:text-[15px] md:leading-7 lg:text-[17px] lg:leading-[1.7]">
              Explore practical guides, industry insights, and expert tips on web development, mobile apps, design, and growing your business online.
            </p>

            <form
              role="search"
              onSubmit={handleSearch}
              className="mx-0 mt-7 flex min-h-14 max-w-[590px] items-center gap-2 rounded-full border border-[#E1EAF6] bg-white p-1.5 pl-4 shadow-[0_12px_30px_rgba(16,43,80,0.09)] transition focus-within:border-[#5882E8] focus-within:shadow-[0_14px_34px_rgba(40,120,216,0.14)] md:min-h-12 md:gap-1.5 md:p-1 md:pl-3 lg:min-h-14 lg:gap-2 lg:p-1.5 lg:pl-4"
            >
              <Search size={19} strokeWidth={2} className="h-[19px] w-[19px] shrink-0 text-[#7890AC] md:h-4 md:w-4 lg:h-[19px] lg:w-[19px]" aria-hidden="true" />
              <label htmlFor="blog-search" className="sr-only">Search blog posts</label>
              <input
                id="blog-search"
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search blog posts, guides, or topics..."
                className="min-w-0 flex-1 bg-transparent py-2 font-inter text-sm text-[#102B50] outline-none placeholder:text-[#94A3B8] md:text-[13px] lg:text-sm"
              />
              <button
                type="submit"
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-[#102B50] bg-[#102B50] px-6 font-inter text-sm font-semibold text-white shadow-[0_6px_18px_rgba(9,47,88,0.18)] transition-[transform,box-shadow,background-color,border-color,color] duration-300 hover:-translate-y-0.5 hover:border-[#2878D8] hover:bg-[#2878D8] hover:shadow-[0_12px_28px_rgba(88,130,232,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5882E8] md:min-h-10 md:px-4 md:text-xs lg:min-h-12 lg:px-6 lg:text-sm"
              >
                Search
              </button>
            </form>

            <div className="mt-7 flex max-w-[650px] flex-wrap items-center gap-2" role="group" aria-label="Popular topics: filter articles by topic">
              <span className="mr-1 font-inter text-[11px] font-bold uppercase tracking-[0.14em] text-[#526987] md:text-[10px] lg:text-[11px]">Popular Topics:</span>
              {topicOptions.map((topic) => {
                const isActive = topic === activeTopic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setActiveTopic(topic)}
                    aria-pressed={isActive}
                    className={
                      "inline-flex min-h-9 items-center rounded-full border px-3.5 font-inter text-xs font-semibold transition-[transform,box-shadow,background-color,border-color,color] duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5882E8] md:min-h-8 md:px-2.5 md:text-[11px] lg:min-h-9 lg:px-3.5 lg:text-xs " +
                      (isActive
                        ? "border-[#092F58] bg-[#092F58] text-white shadow-[0_6px_18px_rgba(9,47,88,0.18)] hover:border-[#5882E8] hover:bg-[#5882E8]"
                        : "border-slate-200 bg-white/95 text-[#092F58] hover:border-[#5882E8] hover:bg-white")
                    }
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative isolate mx-auto hidden w-full max-w-[700px] min-w-0 motion-safe:animate-page-reveal md:flex md:items-center md:justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[12%] z-0 rounded-full bg-[#DCEBFF]/70 blur-3xl"
            />
            <img
              src={blogIllustration}
              alt="Laptop displaying a blog beside a green plant, coffee, books, notebook and pen"
              width={1536}
              height={1024}
              loading="eager"
              decoding="async"
              className="relative z-10 h-auto max-h-[560px] w-full object-contain md:max-h-[360px] md:w-[88%] lg:max-h-[560px] lg:w-full"
            />
          </div>
        </div>
      </section>

      <section id="articles" className={innerSectionClass + " scroll-mt-24 bg-white"}>
        <div aria-hidden="true" className="pointer-events-none absolute -left-28 top-16 h-64 w-64 rounded-full bg-[#EAF2FF] blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#E3EDFB]/70 blur-3xl" />

        <div className={"relative z-10 " + innerContainerClass}>
          <Reveal>
          <div className="flex flex-col gap-6 border-b border-[#EDF3FB] pb-6 sm:pb-8">
            <div className="max-w-xl">
              <p className="flex items-center gap-2 font-playfair text-[11px] font-bold uppercase tracking-[0.14em] text-[#092F58] sm:text-xs">
                <span aria-hidden="true" className="h-px w-6 shrink-0 bg-[#092F58] sm:w-8" />
                Latest Articles
              </p>
              <h2 className="mt-3 font-montserrat text-2xl font-bold tracking-tight text-[#10234B] sm:text-3xl lg:text-[34px]">
                Notes from the build desk
              </h2>
              <p className="mt-2 font-inter text-sm leading-relaxed text-[#526987] sm:text-[15px]">
                Practical guides on AI automation, web development and shipping products that last.
              </p>
            </div>
          </div>
          </Reveal>

          <Reveal delay={100}>
          {featured ? (
            <Link
              to={"/blog/" + featured.slug}
              className="group mt-6 grid overflow-hidden rounded-[1.75rem] border border-[#E1EAF6] bg-white shadow-[0_16px_44px_rgba(15,48,91,0.08)] transition duration-300 hover:-translate-y-1 hover:border-[#B8D2F4] hover:shadow-[0_26px_60px_rgba(15,48,91,0.14)] sm:mt-8 lg:grid-cols-[1fr_1.05fr]"
            >
              <div className={"relative flex min-h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br p-8 lg:min-h-[320px] " + featured.coverClass}>
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-[size:26px_26px] opacity-60" />
                <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full border border-white/15" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-12 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
                {featured.coverImage ? (
                  <img src={featured.coverImage} alt={featured.coverImageAlt || ""} className="absolute inset-0 h-full w-full object-cover" />
                ) : FeaturedIcon && (
                  <FeaturedIcon size={86} strokeWidth={1.2} className="relative text-white/25 transition duration-500 group-hover:scale-105" aria-hidden="true" />
                )}
                <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 font-inter text-[10px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-md">
                  {isAll ? "Featured Article" : featured.category}
                </span>
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-center gap-2.5 font-inter text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8298B5]">
                  <span className="rounded-full bg-[#EAF2FF] px-2.5 py-1 text-[#1456C0]">{featured.category}</span>
                  <span>{featured.readTime}</span>
                </div>
                <h2 className="mt-3 font-montserrat text-xl font-bold leading-snug text-[#10234B] transition group-hover:text-[#1456C0] sm:text-2xl lg:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 font-inter text-sm leading-relaxed text-[#526987] sm:text-base">
                  {featured.excerpt}
                </p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#EDF3FB] pt-4">
                  <time dateTime={featured.dateTime} className="font-inter text-xs font-medium text-[#8298B5]">
                    {featured.date}
                  </time>
                  <span className="inline-flex items-center gap-2 font-inter text-xs font-bold uppercase tracking-wide text-[#1670F5]">
                    Read Article
                    <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ) : (
            <div className="mt-6 rounded-2xl border border-[#E1EAF6] bg-[#F7FAFF] px-6 py-14 text-center sm:mt-8">
              <p className="font-montserrat text-base font-bold text-[#10234B]">Nothing here yet</p>
              <p className="mt-1 font-inter text-sm text-[#526987]">
                {searchQuery
                  ? `No articles matched "${submittedSearch}". Try another search or topic.`
                  : "No articles in this topic. Try another topic or start a project and I will write about it."}
              </p>
            </div>
          )}
          </Reveal>

          {rest.length > 0 && (
            <div className="mt-6 grid gap-5 sm:mt-8 sm:grid-cols-2 lg:gap-6">
              {rest.map((post, index) => {
                const Icon = post.Icon;
                return (
                  <Reveal key={post.slug} delay={index * 80} className="h-full">
                  <Link
                    to={"/blog/" + post.slug}
                    className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-[#E1EAF6] bg-white shadow-[0_10px_30px_rgba(15,48,91,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#B8D2F4] hover:shadow-[0_20px_44px_rgba(15,48,91,0.12)]"
                  >
                    <div className={"relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-gradient-to-br " + post.coverClass}>
                      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-[size:24px_24px] opacity-60" />
                      {post.coverImage ? (
                        <img src={post.coverImage} alt={post.coverImageAlt || ""} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                      ) : (
                        <Icon size={56} strokeWidth={1.3} className="relative text-white/25 transition duration-500 group-hover:scale-105" aria-hidden="true" />
                      )}
                      <span className="absolute left-4 top-4 rounded-full bg-white/15 px-2.5 py-1 font-inter text-[10px] font-bold uppercase tracking-[0.1em] text-white backdrop-blur-md">
                        {post.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex items-center gap-2 font-inter text-[11px] font-medium text-[#8298B5]">
                        <time dateTime={post.dateTime}>{post.date}</time>
                        <span aria-hidden="true">•</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="mt-2 font-montserrat text-base font-bold leading-snug text-[#10234B] transition group-hover:text-[#1456C0] sm:text-lg">
                        {post.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 font-inter text-xs leading-relaxed text-[#5B7291] sm:text-sm">
                        {post.excerpt}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 font-inter text-xs font-bold uppercase tracking-wide text-[#1670F5]">
                        Read Article
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                  </Reveal>
                );
              })}
            </div>
          )}

          <Reveal delay={120}>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DCE9FF] bg-[#F7FAFF] p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <p className="font-montserrat text-sm font-bold text-[#10234B] sm:text-base">New build notes every few weeks</p>
              <p className="mt-1 font-inter text-xs leading-relaxed text-[#526987] sm:text-sm">No fluff — just what is working in production right now.</p>
            </div>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#092F58] px-5 font-inter text-xs font-semibold text-white transition hover:bg-[#0F3D6E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1670F5] focus-visible:ring-offset-2 sm:text-sm"
            >
              Suggest a topic
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        showCountryPanel={false}
        backgroundImage="/image/background-image/around-the-world-landmarks-by-the-water.webp"
      />
    </>
  );
}
