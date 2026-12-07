import FiveUHeroContent from "./FiveUHeroContent";
import FiveUOrbitalVisual from "./FiveUOrbitalVisual";

export default function FiveUHero() {
  return (
    <section
      id="fiveu-hero"
      className="fiveu-hero"
      aria-labelledby="fiveu-title"
    >
      <FiveUPaperPattern />

      <div className="fiveu-hero__copy">
        <FiveUHeroContent />
      </div>

      <FiveUOrbitalVisual />
    </section>
  );
}

function FiveUPaperPattern() {
  return (
    <svg
      className="fiveu-paper"
      viewBox="0 0 240 90"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="currentColor">
        <rect x="10" y="20" width="64" height="2.4" rx="1.2" />
        <rect x="10" y="28" width="88" height="2.4" rx="1.2" opacity=".7" />
        <rect x="10" y="36" width="52" height="2.4" rx="1.2" opacity=".5" />
        <rect x="88" y="20" width="42" height="2.4" rx="1.2" opacity=".45" />
        <rect x="88" y="28" width="58" height="2.4" rx="1.2" opacity=".3" />
        <rect x="10" y="54" width="96" height="2.4" rx="1.2" opacity=".4" />
        <rect x="10" y="62" width="76" height="2.4" rx="1.2" opacity=".3" />
        <rect x="10" y="70" width="120" height="2.4" rx="1.2" opacity=".22" />
      </g>
    </svg>
  );
}
