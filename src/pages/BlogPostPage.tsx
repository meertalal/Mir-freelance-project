import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, CheckCircle2, Clock3 } from "lucide-react";
import { useBlogPosts } from "../features/content/useEditorialContent";
import Reveal from "../components/shared/Reveal";
import CtaBanner from "../components/shared/CtaBanner";
import LinkButton from "../components/ui/LinkButton";
import JsonLd from "../components/seo/JsonLd";
import NotFoundPage from "./NotFoundPage";
import usePageSeo from "../hooks/usePageSeo";
import { breadcrumbSchema, siteName, siteUrl } from "../data/seo.data";
import { innerContainerClass, innerSectionClass, pageHeroDirectTopClass } from "../components/shared/section.styles";
import "../features/pricing/components/pricing-section.css";

export default function BlogPostPage() {
  const { slug } = useParams();
  const { data: blogPosts, loaded } = useBlogPosts();
  const post = blogPosts.find((item) => item.slug === slug);

  usePageSeo(
    useMemo(
      () =>
        post
          ? {
              title: post.title + " | Mir Talal Blog",
              description: post.excerpt,
              path: "/blog/" + post.slug,
              image: post.coverImage || `/image/og/blog-${post.slug}.png`,
            }
          : null,
      [post],
    ),
  );

  if (!post) {
    if (!loaded) return <div className="px-4 py-24 text-center font-inter text-sm text-[#526987]">Loading article…</div>;
    return <NotFoundPage />;
  }

  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 2);
  const Icon = post.Icon;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${siteUrl}/blog/${post.slug}#article`,
        headline: post.title,
        description: post.excerpt,
        datePublished: post.dateTime,
        dateModified: post.dateTime,
        articleSection: post.category,
        url: `${siteUrl}/blog/${post.slug}`,
        image: post.coverImage ? new URL(post.coverImage, siteUrl).toString() : `${siteUrl}/image/og/blog-${post.slug}.png`,
        isAccessibleForFree: true,
        author: {
          "@type": "Person",
          name: post.authorName || "Mir Talal",
          url: `${siteUrl}/about`,
        },
        publisher: {
          "@type": "Organization",
          "@id": `${siteUrl}/#organization`,
          name: siteName,
          logo: {
            "@type": "ImageObject",
            url: `${siteUrl}/favicon.svg`,
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${siteUrl}/blog/${post.slug}`,
        },
      },
      breadcrumbSchema([
        { label: "Blog", path: "/blog" },
        { label: post.title, path: `/blog/${post.slug}` },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <section
        aria-labelledby="blog-detail-title"
        className={`${pageHeroDirectTopClass} relative isolate overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F5F9FF_58%,#F7FAFF_100%)] px-4 pb-8 min-[480px]:px-5 sm:px-6 sm:pb-12 lg:px-8 lg:pb-14 xl:px-12 xl:pb-16`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_48%,rgba(217,233,255,0.58)_0%,rgba(217,233,255,0.18)_28%,transparent_54%)]" />

        <div className="relative mx-auto grid w-full max-w-[1280px] items-center gap-8 md:grid-cols-[1fr_1fr] md:gap-10 lg:gap-8 xl:gap-12">
          <div className="relative z-10 min-w-0 text-left motion-safe:animate-page-reveal">
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 font-inter text-xs text-[#526987] sm:text-sm">
              <Link to="/" className="transition-colors hover:text-[#092F58]">Home</Link>
              <span aria-hidden="true">/</span>
              <Link to="/blog" className="transition-colors hover:text-[#092F58]">Blog</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="font-semibold text-[#10234B]">{post.category}</span>
            </nav>

            <p className="flex items-center gap-2 font-inter text-xs font-semibold uppercase tracking-[0.16em] text-[#2878D8]">
              <Icon size={15} aria-hidden="true" />
              {post.category}
            </p>
            <h1 id="blog-detail-title" className="mt-4 max-w-[650px] font-sora text-[2rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#102B50] min-[360px]:text-[2.375rem] sm:text-5xl md:text-[2.5rem] lg:text-[3.5rem] 2xl:text-[4rem]">
              {post.title}
            </h1>
            <p className="mt-5 max-w-[590px] font-inter text-[15px] leading-7 text-[#64748B] sm:text-[17px] sm:leading-[1.7] md:text-[15px] md:leading-7 lg:text-[17px] lg:leading-[1.7]">
              {post.excerpt}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-y-3 font-inter text-xs font-medium text-[#526987] sm:text-[13px]">
              <span className="inline-flex items-center gap-2 pr-4 sm:pr-5">
                <img src={post.authorAvatar || "/image/profile.webp"} alt={post.authorName || "Mir Talal"} width={32} height={32} className="h-8 w-8 rounded-full object-cover ring-2 ring-white" />
                <span className="font-semibold text-[#10234B]">{post.authorName || "Mir Talal"}</span>
              </span>
              <span className="mr-4 hidden h-5 w-px bg-[#D7E3F2] sm:block" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 pr-4 sm:pr-5">
                <CalendarDays size={15} className="text-[#2878D8]" aria-hidden="true" />
                <time dateTime={post.dateTime}>{post.date}</time>
              </span>
              <span className="mr-4 hidden h-5 w-px bg-[#D7E3F2] sm:block" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                <Clock3 size={15} className="text-[#2878D8]" aria-hidden="true" />
                {post.readTime}
              </span>
            </div>
          </div>

          <div className="relative isolate mx-auto hidden w-full max-w-[700px] min-w-0 motion-safe:animate-page-reveal md:flex md:items-center md:justify-center">
            <div aria-hidden="true" className="pointer-events-none absolute inset-[12%] z-0 rounded-full bg-[#DCEBFF]/70 blur-3xl" />
            <div className={`relative z-10 w-full overflow-hidden rounded-[1.75rem] border border-white bg-white p-2 shadow-[0_24px_60px_rgba(15,48,91,0.14)] ${post.coverImage ? "" : `bg-gradient-to-br ${post.coverClass}`}`}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.4rem]">
                {post.coverImage ? (
                  <img src={post.coverImage} alt={post.coverImageAlt || ""} width={1280} height={800} fetchPriority="high" className="h-full w-full object-cover" />
                ) : (
                  <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${post.coverClass}`}>
                    <Icon size={88} strokeWidth={1.1} className="text-white/35" aria-hidden="true" />
                  </div>
                )}
                <span className="absolute bottom-4 left-4 rounded-full border border-white/70 bg-white/90 px-3.5 py-2 font-inter text-xs font-semibold text-[#092F58] shadow-sm backdrop-blur">{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={innerSectionClass + " pricing-outer-surface"}>
        <div className="relative z-10 mx-auto w-full max-w-4xl rounded-[22px] bg-white p-5 shadow-[0_12px_34px_rgba(9,47,88,0.07)] ring-1 ring-[#D9E7FB] sm:rounded-[26px] sm:p-8 lg:p-10">
          <Reveal>
            <div className="rounded-[18px] bg-[#F7FAFF] p-5 ring-1 ring-[#E2ECF9] sm:p-6">
              <p className="border-l-[3px] border-[#1670F5] pl-4 font-inter text-base leading-relaxed text-[#334155] sm:text-lg sm:leading-8">{post.intro}</p>
            </div>
          </Reveal>

          <div className="mt-8 space-y-8">
            {post.sections.map((section, index) => (
              <Reveal key={section.heading} delay={Math.min(index * 60, 180)}>
              <section>
                <h2 className="font-poppins text-xl font-semibold tracking-[-0.02em] text-[#10234B] sm:text-2xl">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 font-inter text-sm leading-relaxed text-[#526987] sm:text-[15px] sm:leading-7">{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 rounded-2xl border border-[#EDF3FB] bg-[#F7FAFF] p-4 sm:p-5">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 font-inter text-sm leading-relaxed text-slate-700">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#1670F5]" aria-hidden="true" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
          <div className="pricing-consultation-gradient mt-10 rounded-[22px] border border-[#D9E7FB] p-5 sm:rounded-[26px] sm:p-7">
            <h2 className="font-poppins text-lg font-semibold text-[#10234B]">Key Takeaways</h2>
            <ul className="mt-3 space-y-2.5">
              {post.takeaways.map((takeaway) => (
                <li key={takeaway} className="flex items-start gap-2.5 font-inter text-sm leading-relaxed text-slate-700">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1670F5]" />
                  {takeaway}
                </li>
              ))}
            </ul>
          </div>
          </Reveal>

          <Reveal delay={140}>
          <div className="mt-6 flex flex-col gap-4 rounded-[20px] bg-[#F7FAFF] p-5 ring-1 ring-[#E2ECF9] sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-center gap-3">
            <img src={post.authorAvatar || "/image/profile.webp"} alt={post.authorName || "Mir Talal"} width={56} height={56} loading="lazy" className="h-14 w-14 rounded-full object-cover ring-2 ring-[#DCE9FF]" />
              <div>
                <p className="font-montserrat text-sm font-bold text-[#10234B]">{post.authorName || "Mir Talal"}</p>
                <p className="font-inter text-xs leading-relaxed text-[#526987]">{post.authorRole || "Freelance web & AI developer helping businesses build products that last."}</p>
              </div>
            </div>
            <LinkButton to="/about" variant="secondary" className="shrink-0">
              About Me
            </LinkButton>
          </div>
          </Reveal>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7EEF8] pt-6">
            <Link to="/blog" className="group inline-flex min-h-11 items-center gap-2 font-inter text-xs font-bold uppercase tracking-wide text-[#0B2C55] transition hover:text-[#1670F5] sm:text-sm">
              <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              All Articles
            </Link>
            <Link to="/contact" className="group inline-flex min-h-11 items-center gap-2 font-inter text-xs font-bold uppercase tracking-wide text-[#1670F5] transition hover:text-[#092F58] sm:text-sm">
              Discuss a Project
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className={innerSectionClass + " pricing-outer-surface"}>
        <div className={"relative z-10 " + innerContainerClass}>
          <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-playfair text-[11px] font-bold uppercase tracking-[0.16em] text-[#5882E8]">Keep Reading</p>
              <h2 className="mt-2 font-poppins text-2xl font-semibold text-[#10234B] sm:text-3xl">More Articles</h2>
            </div>
            <Link to="/blog" className="group inline-flex min-h-11 items-center gap-2 font-inter text-xs font-bold uppercase tracking-wide text-[#0B2C55] transition hover:text-[#1670F5] sm:text-sm">
              View All
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
          </Reveal>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {related.map((item, index) => {
              const RelatedIcon = item.Icon;
              return (
                <Reveal key={item.slug} delay={index * 80} className="h-full">
                <Link
                  to={"/blog/" + item.slug}
                  className="group grid overflow-hidden rounded-[20px] bg-white shadow-[0_8px_24px_rgba(9,47,88,0.06)] ring-1 ring-[#E2ECF9] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(9,47,88,0.11)] sm:grid-cols-[0.45fr_1fr]"
                >
                  <div className={"relative flex min-h-[130px] items-center justify-center overflow-hidden bg-gradient-to-br " + item.coverClass}>
                    {item.coverImage ? (
                      <img src={item.coverImage} alt={item.coverImageAlt || ""} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
                    ) : (
                      <RelatedIcon size={40} strokeWidth={1.3} className="relative text-white/30" aria-hidden="true" />
                    )}
                  </div>
                  <div className="flex flex-col justify-center p-4 sm:p-5">
                    <div className="flex items-center gap-2 font-inter text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8298B5]">
                      <span>{item.category}</span>
                      <span aria-hidden="true">•</span>
                      <span>{item.readTime}</span>
                    </div>
                    <h3 className="mt-2 font-montserrat text-sm font-bold leading-snug text-[#10234B] transition group-hover:text-[#1456C0] sm:text-base">{item.title}</h3>
                    <span className="mt-3 inline-flex items-center gap-1.5 font-inter text-[11px] font-bold uppercase tracking-wide text-[#1670F5]">
                      Read
                      <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner
        showCountryPanel={false}
        backgroundImage="/image/background-image/around-the-world-landmarks-by-the-water.webp"
      />
    </>
  );
}
