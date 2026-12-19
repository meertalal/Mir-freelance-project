import Reveal from "../components/shared/Reveal";
import "../features/home/styles/homepage-motion.css";
import "../features/home/styles/home-theme.css";
import "../features/home/styles/home-hero-redesign.css";
import Hero from "../features/home/components/home/VetraHero";
import Service from "../features/home/components/service/ServicesSection";
import Works from "../features/home/components/Works/FeaturedWork";
import HomeTestimonialsSection from "../features/home/components/testimonials/HomeTestimonialsSection";
import TechToolsSection from "../features/home/components/tech-tools/TechToolsSection";
import WorkingProcessSection from "../features/home/components/working-process/WorkingProcessSection";
import WhyWithUs from "../features/home/components/why-work-with-me/WhyWorkWithMe";
import HomeFaqSection from "../features/home/components/faq/HomeFaqSection";
import LetsTalkSection from "../features/home/components/lets-talk/LetsTalkSection";

export default function HomePage() {
  return (
    <div className="homepage-motion">
      <Reveal className="homepage-motion-section">

        <Hero />
      </Reveal>
      <Service />
      <Reveal className="homepage-motion-section">
        <Works />
      </Reveal>
      <Reveal className="homepage-motion-section">
        <HomeTestimonialsSection />
      </Reveal>
      <Reveal className="homepage-motion-section">
        <TechToolsSection />
      </Reveal>
      <Reveal className="homepage-motion-section">
        <WorkingProcessSection />
      </Reveal>
      <WhyWithUs />
      <Reveal className="homepage-motion-section">
        <HomeFaqSection />
      </Reveal>
      <Reveal className="homepage-motion-section">
        <LetsTalkSection />
      </Reveal>
    </div>
  );
}
