import FiveUIntegrationIcon from "./FiveUIntegrationIcon";

const stats = [
  { value: "100%", label: "Response rate" },
  { value: "120x", label: "ROI" },
  { value: "10x", label: "Cost reduction" },
] as const;

export default function FiveUOrbitalVisual() {
  return (
    <div className="fiveu-visual">
      <div className="fiveu-halo" aria-hidden="true" />

      <div className="fiveu-orbital" aria-hidden="true">
        <div className="fiveu-ring-float">
          <div className="fiveu-ring-rotate">
            <FiveURing />
          </div>

          <div className="fiveu-icon-layer">
            <FiveUIntegrationIcon variant="teams" />
            <FiveUIntegrationIcon variant="integration" />
            <FiveUIntegrationIcon variant="analytics" />
          </div>
        </div>
      </div>

      <ul className="fiveu-stats" aria-label="5U results">
        {stats.map((stat) => (
          <li key={stat.label} className="fiveu-stat">
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FiveURing() {
  return (
    <svg
      className="fiveu-ring-svg"
      viewBox="0 0 584 584"
      role="presentation"
      focusable="false"
    >
      <defs>
        <linearGradient
          id="fiveu-ring-gradient"
          x1="1"
          y1="0"
          x2="0.08"
          y2="1"
        >
          <stop offset="0%" stopColor="#BDB8B2" />
          <stop offset="26%" stopColor="#CBC6C0" />
          <stop offset="58%" stopColor="#DDDBD7" />
          <stop offset="100%" stopColor="#E9E8E4" />
        </linearGradient>

        <linearGradient
          id="fiveu-ring-sheen"
          x1="0"
          y1="1"
          x2="1"
          y2="0"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#7E766D" stopOpacity="0.10" />
        </linearGradient>

        <radialGradient id="fiveu-ring-hole" cx="50%" cy="50%" r="50%">
          <stop offset="72%" stopColor="#6F665C" stopOpacity="0" />
          <stop offset="100%" stopColor="#6F665C" stopOpacity="0.12" />
        </radialGradient>

        <filter
          id="fiveu-ring-soft"
          x="-15%"
          y="-15%"
          width="130%"
          height="130%"
        >
          <feGaussianBlur stdDeviation="0.9" />
        </filter>
      </defs>

      <circle
        cx="292"
        cy="292"
        r="233.5"
        fill="none"
        stroke="url(#fiveu-ring-gradient)"
        strokeWidth="117"
        filter="url(#fiveu-ring-soft)"
      />
      <circle
        cx="292"
        cy="292"
        r="233.5"
        fill="none"
        stroke="url(#fiveu-ring-sheen)"
        strokeWidth="117"
      />
      <circle
        cx="292"
        cy="292"
        r="175"
        fill="none"
        stroke="url(#fiveu-ring-hole)"
        strokeWidth="18"
      />
      <circle
        cx="292"
        cy="292"
        r="291.5"
        fill="none"
        stroke="rgba(255,255,255,0.20)"
        strokeWidth="1.4"
      />
      <circle
        cx="292"
        cy="292"
        r="175"
        fill="none"
        stroke="rgba(121,112,101,0.10)"
        strokeWidth="1"
      />
    </svg>
  );
}
