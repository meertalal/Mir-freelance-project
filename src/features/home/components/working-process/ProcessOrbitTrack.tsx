import type { LucideIcon } from "lucide-react";

type OrbitItem = {
  id: string;
  Icon: LucideIcon;
  angle: number;
};

type ProcessOrbitTrackProps = {
  items: readonly OrbitItem[];
  activeId?: string;
};

/**
 * Reference orbit: thick grey ring + navy icons + motion trails.
 */
export default function ProcessOrbitTrack({
  items,
  activeId,
}: ProcessOrbitTrackProps) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem] lg:max-w-[38rem]">
      {/* Thick grey track — same as image */}
      <div
        aria-hidden="true"
        className="absolute inset-[6%] rounded-full border-[22px] border-[#E6E6E8] sm:border-[28px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[6%] rounded-full border border-[#DCDCE0]/80"
      />

      {/* Soft inner fill */}
      <div
        aria-hidden="true"
        className="absolute inset-[18%] rounded-full bg-[#F5F5F5]"
      />

      {items.map((item) => {
        const rad = ((item.angle - 90) * Math.PI) / 180;
        const radius = 42;
        const x = 50 + radius * Math.cos(rad);
        const y = 50 + radius * Math.sin(rad);
        const Icon = item.Icon;
        const isActive = item.id === activeId;
        const trailAngle = item.angle + 90;

        return (
          <div
            key={item.id}
            className="absolute z-[2] -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            {/* Long motion blur trail */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-11 w-[4.5rem] origin-right rounded-full bg-gradient-to-l from-[#1A1F2B]/35 via-[#1A1F2B]/12 to-transparent blur-[3px]"
              style={{
                transform: `translate(-100%, -50%) rotate(${trailAngle}deg)`,
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-8 w-12 origin-right rounded-full bg-gradient-to-l from-[#1A1F2B]/2 to-transparent blur-[2px]"
              style={{
                transform: `translate(-95%, -50%) rotate(${trailAngle}deg)`,
              }}
            />

            <span
              className={`
                relative inline-flex size-[3.25rem] items-center justify-center rounded-full
                bg-[#1A1F2B] text-white
                shadow-[0_12px_28px_rgba(26,31,43,0.28)]
                transition duration-500
                sm:size-14
                ${isActive ? "scale-110" : "scale-100"}
              `}
            >
              <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
            </span>
          </div>
        );
      })}
    </div>
  );
}
