type IconVariant = "teams" | "integration" | "analytics";

type FiveUIntegrationIconProps = {
  variant: IconVariant;
};

export default function FiveUIntegrationIcon({
  variant,
}: FiveUIntegrationIconProps) {
  return (
    <span className={`fiveu-icon fiveu-icon--${variant}`}>
      <span className="fiveu-icon__float">
        <svg viewBox="0 0 60 60" aria-hidden="true" focusable="false">
          {variant === "teams" && <TeamsGlyph />}
          {variant === "integration" && <IntegrationGlyph />}
          {variant === "analytics" && <AnalyticsGlyph />}
        </svg>
      </span>
    </span>
  );
}

function TeamsGlyph() {
  return (
    <g fill="#fff">
      <path d="M17.8 17.2h13.8v4.2H17.8z" />
      <path d="M22.1 21.4h5.2V40h-5.2z" />
      <circle cx="39.4" cy="20.3" r="3.1" opacity=".92" />
      <path
        d="M33.8 25.2c0-1.2 1-2.2 2.2-2.2h6.5c1.2 0 2.2 1 2.2 2.2v8.3c0 2-1.6 3.6-3.6 3.6h-3.7c-2 0-3.6-1.6-3.6-3.6v-8.3z"
        opacity=".92"
      />
      <circle cx="41" cy="13.5" r="2.2" opacity=".72" />
      <path
        d="M36.7 17.1c0-.9.7-1.6 1.6-1.6H43.5c.9 0 1.6.7 1.6 1.6v5.8h-8.4v-5.8z"
        opacity=".72"
      />
    </g>
  );
}

function IntegrationGlyph() {
  return (
    <g
      fill="none"
      stroke="#fff"
      strokeWidth="4.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect
        x="14.5"
        y="24"
        width="24"
        height="12.4"
        rx="6.2"
        transform="rotate(-45 26.5 30.2)"
      />
      <rect
        x="22.3"
        y="24"
        width="24"
        height="12.4"
        rx="6.2"
        transform="rotate(-45 34.3 30.2)"
      />
    </g>
  );
}

function AnalyticsGlyph() {
  return (
    <g fill="#fff">
      <rect x="16.2" y="31" width="6.5" height="15.5" rx="1.6" />
      <rect x="26.7" y="23" width="6.5" height="23.5" rx="1.6" />
      <rect x="37.2" y="15.5" width="6.5" height="31" rx="1.6" />
      <rect x="13" y="49" width="34" height="2" rx="1" opacity=".35" />
    </g>
  );
}
