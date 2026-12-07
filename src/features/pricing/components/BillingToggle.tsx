import type { PricingServiceType } from "../data/pricing.data";

type PricingServiceToggleProps = {
  selectedService: PricingServiceType;
  onChange: (next: PricingServiceType) => void;
  visible: Record<PricingServiceType, boolean>;
  counts: Record<PricingServiceType, number>;
};

export default function PricingServiceToggle({
  selectedService,
  onChange,
  visible,
  counts,
}: PricingServiceToggleProps) {
  const serviceOptions = ([
    { value: "website", label: "Website" },
    { value: "hourly", label: "Hourly" },
  ] as const).filter((option) => visible[option.value]);

  if (serviceOptions.length < 2) return null;

  return (
    <div
      className="mx-auto mt-7 flex w-fit items-center rounded-full bg-[#EAF2FF] p-1 ring-1 ring-[#D9E7FB] sm:mt-8"
      role="group"
      aria-label="Choose a pricing service"
    >
      {serviceOptions.map((option) => {
        const isSelected = selectedService === option.value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(option.value)}
            className={[
              "min-h-9 cursor-pointer rounded-full px-4 font-inter text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5882E8] sm:px-5 sm:text-sm",
              isSelected
                ? "bg-[#092F58] font-semibold text-white shadow-sm"
                : "text-[#526987] hover:text-[#092F58]",
            ].join(" ")}
          >
            {option.label}
            <span className={`ml-2 rounded-full px-2 py-0.5 text-[10px] ${isSelected ? "bg-white/15 text-white" : "bg-white text-[#526987]"}`}>
              {counts[option.value]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
