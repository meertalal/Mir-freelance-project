import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
  homePageHeroFromTopClass,
  homePageHeroViewportClass,
} from "../../../../components/shared/section.styles";

const studioServices = ["Websites", "Mobile apps", "SaaS", "AI systems"];

const studioStats = [
  { value: "5+", label: "Years building" },
  { value: "100+", label: "Projects shipped" },
  { value: "10+", label: "Markets reached" },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className={`home-hero-redesign relative isolate w-full overflow-hidden ${homePageHeroFromTopClass} ${homePageHeroViewportClass}`}
      data-no-reveal
    >
      <div className="home-hero-redesign__shell relative z-10">
        <div className="home-hero-copy">
           {/* Eyebrow removed */}


          <h1 id="hero-title" className="home-hero-title">
            <span>Ideas into</span>
            <em>digital impact.</em>
          </h1>

          <p className="home-hero-description">
            We build high-performing websites, mobile apps, SaaS products and AI
            systems that help ambitious businesses grow.
          </p>

          <div className="home-hero-actions">
            <Link to="/contact" className="home-hero-cta-primary">
              Start a project
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/portfolio" className="home-hero-cta-secondary">
              Explore selected work
              <ArrowDownRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="home-hero-services" aria-label="What we build">
            {studioServices.map((service, index) => (
              <span key={service}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {service}
              </span>
            ))}
          </div>
        </div>

        <div
          className="home-hero-art"
          role="img"
          aria-label="Illustration of a digital product dashboard and project progress"
        >
          <div className="home-hero-art__halo" aria-hidden="true" />
          <div className="home-hero-dashboard">
            <div className="home-hero-dashboard__topbar">
              <span className="home-hero-dashboard__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>STUDIO / PROJECT 024</span>
              <span className="home-hero-dashboard__status">LIVE</span>
            </div>

            <div className="home-hero-dashboard__body">
              <div className="home-hero-dashboard__heading">
                <span>PRODUCT SYSTEMS</span>
                <span aria-hidden="true">01 — 03</span>
              </div>
              <p className="home-hero-dashboard__title">Built to move<br />business forward.</p>
              <div className="home-hero-dashboard__rule" />

              <div className="home-hero-dashboard__chart">
                <div className="home-hero-dashboard__chart-label">
                  <span>PROJECT MOMENTUM</span>
                  <span>ACTIVE BUILD</span>
                </div>
                <div className="home-hero-dashboard__bars" aria-hidden="true">
                  {[28, 42, 36, 58, 48, 73, 62, 92].map((height, index) => (
                    <span
                      key={index}
                      className={index === 7 ? "is-current" : ""}
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <div className="home-hero-dashboard__months" aria-hidden="true">
                  <span>JAN</span>
                  <span>MAR</span>
                  <span>MAY</span>
                  <span>JUL</span>
                  <span>SEP</span>
                </div>
              </div>

              <div className="home-hero-dashboard__footer">
                <span>FROM FIRST IDEA</span>
                <span className="home-hero-dashboard__footer-line" aria-hidden="true" />
                <span>TO WHAT'S NEXT</span>
              </div>
            </div>
          </div>

          <div className="home-hero-art-note">
            <span className="home-hero-art-note__index">01</span>
            <span>Thoughtful design.<br />Measurable progress.</span>
          </div>
          <p className="home-hero-art-caption">DESIGN / BUILD / GROW</p>
        </div>

        <div className="home-hero-stats" aria-label="Studio experience and reach">
          {studioStats.map((stat) => (
            <div className="home-hero-stat" key={stat.label}>
              <span className="home-hero-stat__value">{stat.value}</span>
              <span className="home-hero-stat__label">{stat.label}</span>
            </div>
          ))}
          <span className="home-hero-stats__note">
            A direct partnership, from first conversation to launch.
          </span>
        </div>
      </div>
    </section>
  );
}
