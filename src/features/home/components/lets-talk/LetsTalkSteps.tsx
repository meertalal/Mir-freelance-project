import { letsTalkSteps } from "../../data/lets-talk.data";

/** Steps — same font/icon language as contact rows below (DRY). */
export default function LetsTalkSteps() {
  return (
    <ul className="grid grid-cols-1 gap-3.5 min-[480px]:grid-cols-2">
      {letsTalkSteps.map(({ id, title, description, Icon }) => (
        <li key={id} className="flex min-w-0 items-start gap-3.5">
          <span
            className="
              inline-flex h-11 w-11 shrink-0 items-center justify-center
              rounded-[0.85rem] border border-[#D9B85F] bg-[#D9B85F] text-[#030A10]
            "
          >
            <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <div className="min-w-0 pt-0.5">
            <h3 className="font-inter text-[15px] font-medium text-[#10234b]">
              {title}
            </h3>
            <p className="hero-description mt-0.5 font-inter text-sm leading-relaxed text-[#526987]">
              {description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
