import type { ChangeEvent, ReactNode, SelectHTMLAttributes } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { AppSelect } from "../../../../components/ui/AppSelect";
import { optionsFromNodes } from "../../../../components/ui/selectOptions";
import CountrySearchSelect from "./CountrySearchSelect";
import LetsTalkField from "./LetsTalkField";
import {
  letsTalkCountryTriggerClass,
  letsTalkFieldClass,
  letsTalkLabelClass,
  letsTalkTextareaClass,
} from "./lets-talk.styles";
import { useProjectStartForm } from "./useProjectStartForm";
import {
  budgetRanges,
  countries,
  letsTalkProjectTypes,
} from "../../data/lets-talk.data";

function SelectControl({
  children,
  value,
  name,
  required,
  onChange,
  "aria-label": ariaLabel,
}: SelectHTMLAttributes<HTMLSelectElement> & { children?: ReactNode }) {
  return (
    <AppSelect
      label={ariaLabel || name || "Select"}
      name={name}
      required={required}
      value={String(value ?? "")}
      onChange={(next) => onChange?.({ target: { value: next } } as ChangeEvent<HTMLSelectElement>)}
      options={optionsFromNodes(children)}
      triggerClassName="contact-country-trigger flex min-h-12 w-full items-center justify-between gap-2 rounded-full border-0 bg-white px-5 text-left font-inter text-[15px] text-[#10234b] outline-none transition focus-visible:ring-[3px] focus-visible:ring-[#1670F5]/15"
      menuClassName="contact-select-menu"
      indicatorStyle="arrow"
    />
  );
}

/**
 * Right-column form — 2 fields per row.
 * Logic in useProjectStartForm (SOLID / SRP).
 */
export default function LetsTalkContactForm() {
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
      className="h-full rounded-[1.35rem] bg-[#EEF4FB] p-6 max-[420px]:p-4 sm:p-7 lg:p-8"
      aria-label="Contact form"
    >
      <div className="grid grid-cols-1 gap-x-5 gap-y-3 min-[480px]:grid-cols-2">
        <LetsTalkField label="Full Name" required>
          <input
            required
            name="fullName"
            value={form.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            className={letsTalkFieldClass}
            placeholder="Enter Your Full Name"
            autoComplete="name"
          />
        </LetsTalkField>

        <LetsTalkField label="Email Address" required>
          <input
            required
            type="email"
            name="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            className={letsTalkFieldClass}
            placeholder="Enter Your Email Address"
            autoComplete="email"
          />
        </LetsTalkField>

        <LetsTalkField label="Company">
          <input
            name="company"
            value={form.company ?? ""}
            onChange={(event) => updateField("company", event.target.value)}
            className={letsTalkFieldClass}
            placeholder="Enter your company"
            autoComplete="organization"
          />
        </LetsTalkField>

        <LetsTalkField label="Designation">
          <input
            name="designation"
            value={form.designation ?? ""}
            onChange={(event) => updateField("designation", event.target.value)}
            className={letsTalkFieldClass}
            placeholder="Enter your job title"
            autoComplete="organization-title"
          />
        </LetsTalkField>

        <LetsTalkField label="Subject">
          <input
            name="subject"
            value={form.subject ?? ""}
            onChange={(event) => updateField("subject", event.target.value)}
            className={letsTalkFieldClass}
            placeholder="Enter a subject"
          />
        </LetsTalkField>

        <LetsTalkField label="Project Type" required>
          <SelectControl
            required
            name="projectType"
            value={form.projectType}
            onChange={(event) => updateField("projectType", event.target.value)}
          >
            <option value="">Select a service</option>
            {letsTalkProjectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </SelectControl>
        </LetsTalkField>

        <LetsTalkField label="Budget Range">
          <SelectControl
            name="budgetRange"
            value={form.budgetRange}
            onChange={(event) => updateField("budgetRange", event.target.value)}
          >
            <option value="">Select a budget</option>
            {budgetRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </SelectControl>
        </LetsTalkField>

        <LetsTalkField label="Country" htmlFor="lets-talk-country">
          <CountrySearchSelect
            id="lets-talk-country"
            value={form.country ?? ""}
            onChange={(countryName) => selectCountry(countryName)}
            countries={countries}
            triggerClassName={`${letsTalkCountryTriggerClass} contact-country-trigger gap-2`}
            panelClassName="contact-select-menu"
          />
        </LetsTalkField>

        <fieldset className="min-w-0 min-[480px]:col-span-2">
          <legend className={`contact-form-label ${letsTalkLabelClass}`}>
            Phone Number
          </legend>
          <div className="grid min-w-0 grid-cols-1 gap-2.5 min-[480px]:grid-cols-[1fr_3fr]">
            <div className="min-w-0">
              <CountrySearchSelect
                id="lets-talk-phone-country"
                value={phoneCountry}
                onChange={selectPhoneCountry}
                countries={countries}
                placeholder="Code"
                showDialCode
                triggerClassName={`${letsTalkCountryTriggerClass} contact-country-trigger gap-1.5 px-4`}
                panelClassName="contact-select-menu min-[480px]:min-w-[17rem]"
              />
            </div>
            <input
              type="tel"
              inputMode="tel"
              name="phone"
              aria-label="Phone number"
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              className={`${letsTalkFieldClass} min-w-0`}
              placeholder="Enter Your Phone Number"
              autoComplete="tel"
            />
          </div>
        </fieldset>

        <LetsTalkField
          label="Message"
          required
          className="min-[480px]:col-span-2"
        >
          <textarea
            required
            name="message"
            value={form.message}
            onChange={(event) => updateField("message", event.target.value)}
            className={letsTalkTextareaClass}
            placeholder="Write Your Message Here"
          />
        </LetsTalkField>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className={`
          contact-form-action group mt-4 inline-flex min-h-12 items-center justify-center gap-2
          rounded-full bg-[#092f58] px-7 font-inter text-sm font-semibold text-white
          transition duration-200 hover:bg-[#0f3d6e]
          disabled:cursor-not-allowed disabled:opacity-70
          max-[767px]:w-full
        `}
      >
        {status === "loading" ? (
          <>
            <LoaderCircle className="animate-spin" size={16} />
            Sending...
          </>
        ) : (
          <>
            Send message
            <ArrowRight
              size={16}
              className="transition group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </>
        )}
      </button>

      {feedback ? (
        <p
          role="status"
          className={`mt-4 rounded-xl px-3 py-2 font-inter text-sm ${
            status === "success"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-rose-50 text-rose-700"
          }`}
        >
          {feedback}
        </p>
      ) : null}
    </form>
  );
}
