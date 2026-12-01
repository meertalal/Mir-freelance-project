type ProcessOrbitHubProps = {
  label: string;
};

const ORBIT_DOTS = [
  { top: "5%", left: "58%", size: 7 },
  { top: "18%", left: "86%", size: 5 },
  { top: "48%", left: "96%", size: 6 },
  { top: "78%", left: "84%", size: 5 },
  { top: "92%", left: "52%", size: 7 },
  { top: "72%", left: "12%", size: 5 },
  { top: "28%", left: "6%", size: 6 },
] as const;

/** Left-side orbital hub — Agenda layout, blue theme + hover. */
export default function ProcessOrbitHub({ label }: ProcessOrbitHubProps) {
  return (
    <div className="group relative mx-auto aspect-square w-full max-w-[20rem] sm:max-w-[24rem] lg:mx-0 lg:max-w-[28rem]">
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-[#1670F5]/15 transition duration-500 group-hover:border-[#1670F5]/30"
      />
      <span
        aria-hidden="true"
        className="absolute inset-[6%] rounded-full border border-dashed border-[#1670F5]/30 transition duration-500 group-hover:rotate-6"
      />
      <span
        aria-hidden="true"
        className="absolute inset-[12%] rounded-full border border-[#092F58]/12"
      />
      <span
        aria-hidden="true"
        className="absolute inset-[19%] rounded-full border border-[#1670F5]/10"
      />
      <span
        aria-hidden="true"
        className="absolute inset-[25%] rounded-full border border-dotted border-[#5882E8]/35 transition duration-700 group-hover:-rotate-6"
      />

      {ORBIT_DOTS.map((dot) => (
        <span
          key={`${dot.top}-${dot.left}`}
          aria-hidden="true"
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1670F5] transition duration-300 group-hover:scale-125"
          style={{
            top: dot.top,
            left: dot.left,
            width: dot.size,
            height: dot.size,
            opacity: 0.75,
          }}
        />
      ))}

      <div
        className="
          absolute inset-[30%] z-[1] flex items-center justify-center rounded-full
          bg-gradient-to-br from-[#1670F5] to-[#092f58]
          shadow-[0_28px_70px_rgba(15,48,91,0.28)]
          ring-1 ring-white/20
          transition duration-500
          group-hover:scale-[1.04]
          group-hover:shadow-[0_32px_80px_rgba(22,112,245,0.35)]
          motion-reduce:transition-none motion-reduce:group-hover:scale-100
        "
      >
        <span className="px-4 text-center font-montserrat text-[clamp(1.4rem,3.4vw,2.25rem)] font-bold leading-none tracking-tight text-white">
          {label}
        </span>
      </div>
    </div>
  );
}
