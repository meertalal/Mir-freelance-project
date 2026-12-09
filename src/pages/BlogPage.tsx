import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { useBlogPosts } from "../features/content/useEditorialContent";
import { innerContainerClass, pageHeroDirectTopClass } from "../components/shared/section.styles";
import Reveal from "../components/shared/Reveal";
import CtaBanner from "../components/shared/CtaBanner";
import PageHeroBackground from "../components/shared/PageHeroBackground";
import BlogTopicCta from "../features/blog/components/BlogTopicCta";
import "../features/pricing/components/pricing-section.css";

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
  const topics = [...new Set(blogPosts.map((post) => post.category).filter(Boolean))];
  const topicOptions = [allTopicsLabel, ...topics];
  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedSearch(searchTerm.trim());
  };

  return (
    <>
      <section
        aria-labelledby="blog-hero-title"
        data-no-reveal
        className={`${pageHeroDirectTopClass} relative isolate overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F5F9FF_58%,#F7FAFF_100%)] px-4 pb-8 min-[480px]:px-5 sm:px-6 sm:pb-12 lg:px-8 lg:pb-14 xl:px-12 xl:pb-16`}
      >
        <PageHeroBackground />

        <div className="relative mx-auto grid w-full max-w-[1280px] items-center gap-8 md:grid-cols-[1fr_1fr] md:gap-10 lg:gap-8 xl:gap-12">
          <div className="relative z-10 min-w-0 text-left">
            <nav aria-label="Breadcrumb" className="hero-stagger-1 mb-6 flex items-center gap-2 font-inter text-xs text-[#526987] sm:text-sm">
              <Link to="/" className="transition-colors hover:text-[#092F58]">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="font-semibold text-[#10234B]">Blog</span>
            </nav>

            <p className="hero-stagger-2 font-inter text-xs font-semibold uppercase tracking-[0.16em] text-[#2878D8]">Our Blog</p>
            <h1 id="blog-hero-title" className="hero-stagger-3 mt-4 max-w-[650px] font-sora text-[2rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#102B50] min-[360px]:text-[2.375rem] sm:text-5xl md:text-[2.5rem] lg:text-[3.5rem] 2xl:text-[4rem]">
              <span className="block">Insights &amp; Guides</span>
              <span className="block">for Your Project</span>
            </h1>
            <p className="hero-stagger-4 mt-5 max-w-[590px] font-inter text-[15px] leading-7 text-[#64748B] sm:text-[17px] sm:leading-[1.7] md:text-[15px] md:leading-7 lg:text-[17px] lg:leading-[1.7]">
              Explore practical guides, industry insights, and expert tips on web development, mobile apps, design, and growing your business online.
            </p>

            <form role="search" onSubmit={handleSearch} className="hero-stagger-5 mx-0 mt-7 flex min-h-14 max-w-[590px] items-center gap-2 rounded-full border border-[#E1EAF6] bg-white p-1.5 pl-4 shadow-[0_12px_30px_rgba(16,43,80,0.09)] transition focus-within:border-[#5882E8] focus-within:shadow-[0_14px_34px_rgba(40,120,216,0.14)] md:min-h-12 md:gap-1.5 md:p-1 md:pl-3 lg:min-h-14 lg:gap-2 lg:p-1.5 lg:pl-4">
              <Search size={19} strokeWidth={2} className="h-[19px] w-[19px] shrink-0 text-[#7890AC] md:h-4 md:w-4 lg:h-[19px] lg:w-[19px]" aria-hidden="true" />
              <label htmlFor="blog-search" className="sr-only">Search blog posts</label>
              <input id="blog-search" type="search" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search blog posts, guides, or topics..." className="min-w-0 flex-1 bg-transparent py-2 font-inter text-sm text-[#102B50] outline-none placeholder:text-[#94A3B8] md:text-[13px] lg:text-sm" />
              <button type="submit" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-[#102B50] bg-[#102B50] px-6 font-inter text-sm font-semibold text-white shadow-[0_6px_18px_rgba(9,47,88,0.18)] transition-[transform,box-shadow,background-color,border-color,color] duration-300 hover:-translate-y-0.5 hover:border-[#2878D8] hover:bg-[#2878D8] hover:shadow-[0_12px_28px_rgba(88,130,232,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5882E8] md:min-h-10 md:px-4 md:text-xs lg:min-h-12 lg:px-6 lg:text-sm">
                Search
              </button>
            </form>

            <div className="hero-stagger-6 mt-7 flex max-w-[650px] flex-wrap items-center gap-2" role="group" aria-label="Popular topics: filter articles by topic">
              <span className="mr-1 font-inter text-[11px] font-bold uppercase tracking-[0.14em] text-[#526987] md:text-[10px] lg:text-[11px]">Popular Topics:</span>
              {topicOptions.map((topic) => {
                const isActive = topic === activeTopic;
                return (
                  <button key={topic} type="button" onClick={() => setActiveTopic(topic)} aria-pressed={isActive}
                    className={`inline-flex min-h-9 items-center rounded-full border px-3.5 font-inter text-xs font-semibold transition-[transform,box-shadow,background-color,border-color,color] duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5882E8] md:min-h-8 md:px-2.5 md:text-[11px] lg:min-h-9 lg:px-3.5 lg:text-xs ${isActive ? "border-[#092F58] bg-[#092F58] text-white shadow-[0_6px_18px_rgba(9,47,88,0.18)] hover:border-[#5882E8] hover:bg-[#5882E8]" : "border-slate-200 bg-white/95 text-[#092F58] hover:border-[#5882E8] hover:bg-white"}`}>
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hero-visual-entrance relative isolate mx-auto hidden w-full max-w-[700px] min-w-0 md:flex md:items-center md:justify-center">
            <div aria-hidden="true" className="hero-glow-pulse pointer-events-none absolute inset-[12%] z-0 rounded-full bg-[#DCEBFF]/70 blur-3xl" />
            <img src={blogIllustration} alt="Laptop displaying a blog beside a green plant, coffee, books, notebook and pen" width={1536} height={1024} loading="eager" decoding="async" className="relative z-10 h-auto max-h-[560px] w-full object-contain motion-safe:animate-float-soft md:max-h-[360px] md:w-[88%] lg:max-h-[560px] lg:w-full" />
          </div>
        </div>
      </section>

      <section id="articles" className="pricing-outer-surface relative scroll-mt-24 overflow-hidden px-4 py-10 min-[480px]:px-5 sm:px-6 sm:py-14 lg:px-8 lg:py-16 xl:px-12 xl:py-20">
        <div className={`relative z-10 ${innerContainerClass}`}>
          <Reveal>
            <div className="flex flex-col gap-2 border-b border-[#D9E7FB] pb-5 sm:flex-row sm:items-end sm:justify-between sm:pb-6">
              <div>
                <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5882E8]">{isAll ? "From the blog" : activeTopic}</p>
                <h2 className="mt-1.5 font-poppins text-2xl font-semibold tracking-[-0.02em] text-[#10234B] sm:text-3xl">Latest articles</h2>
              </div>
              <p className="font-inter text-xs font-medium text-[#8298B5] sm:text-sm">{articles.length} {articles.length === 1 ? "article" : "articles"}</p>
            </div>
          </Reveal>

          {featured ? (
            <Reveal delay={70}>
              <Link
                to={`/blog/${featured.slug}`}
                className="group mt-6 grid overflow-hidden rounded-[22px] bg-white shadow-[0_12px_34px_rgba(9,47,88,0.07)] ring-1 ring-[#D9E7FB] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(9,47,88,0.12)] sm:mt-7 sm:rounded-[26px] lg:grid-cols-[1.05fr_0.95fr]"
              >
                <div className={`relative flex min-h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br ${featured.coverClass} lg:min-h-[350px]`}>
                  {featured.coverImage ? (
                    <img src={featured.coverImage} alt={featured.coverImageAlt || ""} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]" />
                  ) : FeaturedIcon ? (
                    <FeaturedIcon size={82} strokeWidth={1.2} className="text-white/30 transition duration-500 group-hover:scale-105" aria-hidden="true" />
                  ) : null}
                  <span className="absolute left-5 top-5 inline-flex items-center rounded-full bg-white/90 px-3 py-1 font-inter text-[10px] font-semibold uppercase tracking-[0.12em] text-[#092F58] shadow-sm">Featured article</span>
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#EAF2FF] px-3 py-1 font-inter text-[11px] font-semibold text-[#1456C0]">{featured.category}</span>
                    <span className="font-inter text-xs text-[#8298B5]">{featured.readTime}</span>
                  </div>
                  <h3 className="mt-4 font-poppins text-xl font-semibold leading-snug tracking-[-0.02em] text-[#10234B] transition group-hover:text-[#1456C0] sm:text-2xl lg:text-[1.75rem]">{featured.title}</h3>
                  <p className="mt-3 line-clamp-3 font-inter text-sm leading-relaxed text-[#526987] sm:text-[15px]">{featured.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E7EEF8] pt-4">
                    <time dateTime={featured.dateTime} className="font-inter text-xs font-medium text-[#8298B5]">{featured.date}</time>
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#092F58] px-4 py-2 font-inter text-xs font-semibold text-white transition group-hover:bg-[#1670F5]">Read article <ArrowUpRight size={14} aria-hidden="true" /></span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ) : (
            <div className="mt-6 rounded-[22px] bg-white px-6 py-14 text-center shadow-[0_8px_24px_rgba(9,47,88,0.05)] ring-1 ring-[#E2ECF9]">
              <p className="font-poppins text-base font-semibold text-[#10234B]">Nothing here yet</p>
              <p className="mt-1 font-inter text-sm text-[#526987]">{searchQuery ? `No articles matched "${submittedSearch}". Try another search or topic.` : "No articles in this topic. Try another topic or suggest one."}</p>
            </div>
          )}

          {rest.length > 0 && (
            <div className="mt-5 grid gap-4 sm:mt-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {rest.map((post, index) => {
                const Icon = post.Icon;
                return (
                  <Reveal key={post.slug} delay={index * 55} className="h-full">
                    <Link to={`/blog/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[20px] bg-white shadow-[0_8px_24px_rgba(9,47,88,0.06)] ring-1 ring-[#E2ECF9] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(9,47,88,0.11)] sm:rounded-[22px]">
                      <div className={`relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-gradient-to-br ${post.coverClass}`}>
                        {post.coverImage ? (
                          <img src={post.coverImage} alt={post.coverImageAlt || ""} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                        ) : (
                          <Icon size={54} strokeWidth={1.25} className="text-white/30 transition duration-500 group-hover:scale-105" aria-hidden="true" />
                        )}
                        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-inter text-[10px] font-semibold text-[#092F58] shadow-sm">{post.category}</span>
                      </div>
                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <div className="flex items-center gap-2 font-inter text-[11px] font-medium text-[#8298B5]">
                          <time dateTime={post.dateTime}>{post.date}</time><span aria-hidden="true">·</span><span>{post.readTime}</span>
                        </div>
                        <h3 className="mt-2 font-poppins text-base font-semibold leading-snug text-[#10234B] transition group-hover:text-[#1456C0] sm:text-lg">{post.title}</h3>
                        <p className="mt-2 line-clamp-3 font-inter text-xs leading-relaxed text-[#526987] sm:text-sm">{post.excerpt}</p>
                        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-inter text-xs font-semibold text-[#092F58]">
                          Read article <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          )}

          <BlogTopicCta />
        </div>
      </section>

      <CtaBanner showCountryPanel={false} backgroundImage="/image/background-image/around-the-world-landmarks-by-the-water.webp" />
    </>
  );
}
