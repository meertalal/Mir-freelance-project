import { ArrowRight, LoaderCircle, Mail } from "lucide-react";
import CountrySearchSelect from "./CountrySearchSelect";
import { useProjectStartForm } from "./useProjectStartForm";
import {
  letsTalkCountryTriggerClass,
  letsTalkFieldClass,
  letsTalkLabelClass,
  letsTalkTextareaClass,
  letsTalkSelectClass,
} from "./lets-talk.styles";
import {
  budgetRanges,
  countries,
  letsTalkCopy,
  letsTalkProjectTypes,
} from "../../data/lets-talk.data";

const fieldClass = letsTalkFieldClass;
const labelClass = letsTalkLabelClass;

type ProjectStartFormProps = {
  title?: string;
  subtitle?: string;
};

/** Contact-page variant of the shared Let's Talk form design. */
export default function ProjectStartForm({
  title = letsTalkCopy.formTitle,
  subtitle = letsTalkCopy.formSubtitle,
}: ProjectStartFormProps) {
  const {
    form,
    phoneCountry,
    status,
    feedback,
    updateField,
    selectCountry,
    selectPhoneCountry,
    handleSubmit,
  } = useProjectStartForm();

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="h-full rounded-[1.35rem] bg-[#EEF4FB] p-6 sm:p-7 lg:p-8"
    >
      <div className="mb-6 flex items-start gap-3 border-b border-[#D9E4F0] pb-5 sm:mb-7">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#092f58] text-white">
          <Mail size={20} aria-hidden="true" />
        </span>
        <div>
          <p className="mb-1 font-playfair text-[10px] font-bold uppercase tracking-[0.16em] text-[#526987]">
            Project inquiry
          </p>
          <h3 className="font-montserrat text-xl font-bold leading-tight text-[#10234B] sm:text-2xl">
            {title}
          </h3>
          <p className="mt-1.5 font-inter text-sm leading-relaxed text-[#526987]">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 min-[480px]:grid-cols-2 sm:gap-x-5 sm:gap-y-5">
        <label className="block min-w-0">
          <span className={labelClass}>
            Your Name <span className="text-[#1670F5]">*</span>
          </span>
          <input
            required
            name="fullName"
            value={form.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            className={fieldClass}
            placeholder="Enter your name"
            autoComplete="name"
          />
        </label>

        <label className="block min-w-0">
          <span className={labelClass}>
            Email Address <span className="text-[#1670F5]">*</span>
          </span>
          <input
            required
            type="email"
            name="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            className={fieldClass}
            placeholder="Enter your email"
            autoComplete="email"
          />
        </label>

        <label className="block min-w-0">
          <span className={labelClass}>Company</span>
          <input
            name="company"
            value={form.company ?? ""}
            onChange={(event) => updateField("company", event.target.value)}
            className={fieldClass}
            placeholder="Enter your company or organization"
            autoComplete="organization"
          />
        </label>

        <label className="block min-w-0">
          <span className={labelClass}>Designation</span>
          <input
            name="designation"
            value={form.designation ?? ""}
            onChange={(event) => updateField("designation", event.target.value)}
            className={fieldClass}
            placeholder="Enter your job title"
            autoComplete="organization-title"
          />
        </label>

        <label className="block min-w-0">
          <span className={labelClass}>Subject</span>
          <input
            name="subject"
            value={form.subject ?? ""}
            onChange={(event) => updateField("subject", event.target.value)}
            className={fieldClass}
            placeholder="Enter a subject"
          />
        </label>

        <label className="block min-w-0">
          <span className={labelClass}>
            Project Type <span className="text-[#1670F5]">*</span>
          </span>
          <select
            required
            name="projectType"
            value={form.projectType}
            onChange={(event) => updateField("projectType", event.target.value)}
            className={letsTalkSelectClass}
          >
            <option value="">Select a service</option>
            {letsTalkProjectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label className="block min-w-0">
          <span className={labelClass}>Budget Range</span>
          <select
            name="budgetRange"
            value={form.budgetRange}
            onChange={(event) => updateField("budgetRange", event.target.value)}
            className={letsTalkSelectClass}
          >
            <option value="">Select a budget</option>
            {budgetRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </label>

        <div className="min-w-0">
          <label htmlFor="start-form-country" className={labelClass}>
            Country
          </label>
          <CountrySearchSelect
            id="start-form-country"
            value={form.country ?? ""}
            onChange={(countryName) => selectCountry(countryName)}
            countries={countries}
            triggerClassName={letsTalkCountryTriggerClass}
          />
        </div>

        <fieldset className="min-w-0 sm:col-span-2">
          <legend className={labelClass}>Phone Number</legend>
          <div className="flex min-w-0 flex-col gap-2 min-[480px]:flex-row">
            <div className="min-w-0 min-[480px]:w-[40%]">
              <CountrySearchSelect
                id="start-form-phone-country"
                value={phoneCountry}
                onChange={selectPhoneCountry}
                countries={countries}
                placeholder="Select your country code"
                showDialCode
                triggerClassName={`${letsTalkCountryTriggerClass} gap-1.5 px-4`}
                panelClassName="min-[480px]:min-w-[17.5rem]"
              />
            </div>
            <input
              type="tel"
              inputMode="tel"
              name="phone"
              aria-label="Phone number"
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              className={`${fieldClass} min-w-0 min-[480px]:flex-1`}
              placeholder="Phone number"
              autoComplete="tel"
            />
          </div>
        </fieldset>

        <label className="block min-w-0 sm:col-span-2">
          <span className={labelClass}>
            Project Details <span className="text-[#1670F5]">*</span>
          </span>
          <textarea
            required
            name="message"
            value={form.message}
            onChange={(event) => updateField("message", event.target.value)}
            className={`${letsTalkTextareaClass} min-h-36 resize-y leading-relaxed`}
            placeholder="Tell me about your project, goals, and any specific requirements..."
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="
          group mt-7 inline-flex min-h-12 items-center justify-center gap-2
          rounded-full bg-[#092f58] px-7 font-inter text-sm font-semibold text-white
          transition duration-200 hover:bg-[#0f3d6e] disabled:cursor-not-allowed disabled:opacity-70
        "
      >
        {status === "loading" ? (
          <>
            <LoaderCircle className="animate-spin" size={16} />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <ArrowRight
              size={16}
              className="transition group-hover:translate-x-1"
              aria-hidden="true"
            />
          </>
        )}
      </button>

      {feedback && (
        <p
          role="status"
          className={`mt-4 rounded-xl px-3 py-2 text-sm ${
            status === "success"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-rose-50 text-rose-700"
          }`}
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
