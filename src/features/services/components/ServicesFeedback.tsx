import { useState, type FormEvent } from "react";
import {
  LoaderCircle,
  MessageSquareQuote,
  Quote,
  Send,
  Star,
} from "lucide-react";
import { useServices, useTestimonials } from "../../content/useContent";
import { servicesFeedbackCopy } from "../data/services-page.data";
import SectionHeading from "../../../components/shared/SectionHeading";
import Reveal from "../../../components/shared/Reveal";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../components/shared/section.styles";
import { submitFeedback } from "../../feedback/feedback.service";
import { useApprovedFeedback } from "../../feedback/useApprovedFeedback";
import {
  letsTalkFieldClass,
  letsTalkLabelClass,
  letsTalkSelectClass,
  letsTalkTextareaClass,
} from "../../home/components/lets-talk/lets-talk.styles";

const fieldClass = letsTalkFieldClass;

const initialForm = { fullName: "", email: "", company: "", designation: "", service: "", message: "" };

export default function ServicesFeedback() {
  const services = useServices();
  const testimonials = useTestimonials();
  const approvedFeedback = useApprovedFeedback();
  const approvedCards = approvedFeedback.map((item) => ({
    id: `feedback-${item.id}`,
    author: item.author,
    role: item.role || item.service_title,
    company: item.company,
    quote: item.message,
    avatar: item.avatar || "/image/profile.webp",
    rating: item.rating,
  }));
  const clients = [...approvedCards, ...testimonials].slice(0, 8);
  const featured = approvedCards[0] ?? testimonials[1] ?? testimonials[0];
  const [form, setForm] = useState(initialForm);
  const [rating, setRating] = useState(5);
  const [hovered, setHovered] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [notice, setNotice] = useState("");

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.fullName.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setNotice("Please complete your name, email and feedback.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus("error");
      setNotice("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setNotice("");

    try {
      const selectedService = services.find((service) => service.title === form.service);
      const serviceId = selectedService && /^\d+$/.test(selectedService.id)
        ? Number(selectedService.id)
        : null;
      const result = await submitFeedback({
        author: form.fullName.trim(),
        email: form.email,
        company: form.company.trim(),
        role: form.designation.trim(),
        message: form.message,
        rating,
        service_id: serviceId,
        service_title: form.service,
        source: "services",
      });
      setStatus("success");
      setNotice(result.message);
      setForm(initialForm);
      setRating(5);
    } catch (error) {
      setStatus("error");
      setNotice(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <section
      id="client-feedback"
      aria-labelledby="client-feedback-title"
      className={`${innerSectionClass} bg-[#F7FAFF]`}
    >
      <div
        className={`relative z-10 ${innerContainerClass} grid items-start gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16`}
      >
        <Reveal>
          <SectionHeading
            titleId="client-feedback-title"
            align="left"
            eyebrow={servicesFeedbackCopy.eyebrow}
            title={servicesFeedbackCopy.title}
            description={servicesFeedbackCopy.description}
            className="mb-6 sm:mb-8"
          />

          {featured ? <div className="relative overflow-hidden rounded-[1.75rem] border border-[#E6EEF9] bg-white p-6 shadow-[0_18px_50px_rgba(15,48,91,0.08)] sm:p-7">
            <Quote
              size={72}
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-3 text-[#EAF2FF]"
            />

            <div
              className="relative flex items-center gap-0.5 text-[#FBBF24]"
              aria-label={`${featured.rating} out of 5 stars`}
            >
              {Array.from({ length: featured.rating }).map((_, starIndex) => (
                <Star
                  key={starIndex}
                  size={15}
                  fill="currentColor"
                  strokeWidth={0}
                  aria-hidden="true"
                />
              ))}
            </div>

            <blockquote className="relative mt-4 font-inter text-sm leading-relaxed text-[#334155] sm:text-base">
              {featured.quote}
            </blockquote>

            <div className="relative mt-6 flex items-center gap-3 border-t border-[#E6EEF9] pt-5">
              <img
                src={featured.avatar}
                alt={featured.author}
                loading="lazy"
                decoding="async"
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-[#DCE9FF]"
              />
              <div className="min-w-0">
                <p className="font-montserrat text-sm font-bold text-[#10234B]">
                  {featured.author}
                </p>
                <p className="font-inter text-xs text-[#526987]">
                  {featured.role}, {featured.company}
                </p>
              </div>
            </div>
          </div> : <div className="rounded-[1.75rem] border border-[#E6EEF9] bg-white p-6 text-sm text-[#526987]">Client feedback will appear here after approval.</div>}

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="flex -space-x-2.5">
              {clients.map((client) => (
                <img
                  key={client.id}
                  src={client.avatar}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full object-cover ring-2 ring-white"
                />
              ))}
            </div>
            <p className="font-inter text-xs font-medium text-[#526987] sm:text-sm">
              Feedback shared by clients after project delivery.
            </p>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[1.35rem] bg-[#EEF4FB] p-6 sm:p-7 lg:p-8"
          >
            <div className="mb-6 flex items-start gap-3 border-b border-[#D9E4F0] pb-5 sm:mb-7">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#092f58] text-white">
                <MessageSquareQuote size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="mb-1 font-playfair text-[10px] font-bold uppercase tracking-[0.16em] text-[#526987]">
                  Client feedback
                </p>
                <h3 className="font-montserrat text-xl font-bold text-[#10234B] sm:text-2xl">
                  {servicesFeedbackCopy.formTitle}
                </h3>
                <p className="mt-1.5 font-inter text-sm leading-relaxed text-[#526987]">
                  {servicesFeedbackCopy.formSubtitle}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2">
              <label className="block">
                <span className={letsTalkLabelClass}>
                  Your Name *
                </span>
                <input
                  required
                  name="fullName"
                  value={form.fullName}
                  onChange={(event) =>
                    updateField("fullName", event.target.value)
                  }
                  className={fieldClass}
                  placeholder="Enter your name"
                  autoComplete="name"
                />
              </label>

              <label className="block">
                <span className={letsTalkLabelClass}>
                  Email Address *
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

              <label className="block">
                <span className={letsTalkLabelClass}>
                  Organization / Company
                </span>
                <input
                  name="company"
                  value={form.company}
                  onChange={(event) => updateField("company", event.target.value)}
                  className={fieldClass}
                  placeholder="Enter your organization or company"
                  autoComplete="organization"
                />
              </label>

              <label className="block">
                <span className={letsTalkLabelClass}>
                  Designation
                </span>
                <input
                  name="designation"
                  value={form.designation}
                  onChange={(event) =>
                    updateField("designation", event.target.value)
                  }
                  className={fieldClass}
                  placeholder="e.g. CEO, Owner, Manager"
                  autoComplete="organization-title"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className={letsTalkLabelClass}>
                  Service Provided
                </span>
                <select
                  name="service"
                  value={form.service}
                  onChange={(event) =>
                    updateField("service", event.target.value)
                  }
                  className={letsTalkSelectClass}
                >
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </label>

              <fieldset className="sm:col-span-2">
                <legend className={letsTalkLabelClass}>
                  Your Rating *
                </legend>
                <div
                  className="flex items-center gap-1.5"
                  role="radiogroup"
                  aria-label="Your rating"
                  onMouseLeave={() => setHovered(0)}
                >
                  {[1, 2, 3, 4, 5].map((value) => {
                    const active = value <= (hovered || rating);
                    return (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={rating === value}
                        aria-label={`${value} star${value === 1 ? "" : "s"}`}
                        onMouseEnter={() => setHovered(value)}
                        onFocus={() => setHovered(value)}
                        onBlur={() => setHovered(0)}
                        onClick={() => setRating(value)}
                        className="rounded-lg p-1 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1670F5] focus-visible:ring-offset-2"
                      >
                        <Star
                          size={26}
                          aria-hidden="true"
                          fill={active ? "currentColor" : "none"}
                          strokeWidth={1.6}
                          className={`transition ${
                            active ? "text-[#FBBF24]" : "text-[#C9D8EA]"
                          }`}
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 font-inter text-sm font-semibold text-[#10234B]">
                    {rating} of 5
                  </span>
                </div>
              </fieldset>

              <label className="block sm:col-span-2">
                <span className={letsTalkLabelClass}>
                  Your Feedback *
                </span>
                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={(event) => updateField("message", event.target.value)}
                  className={`${letsTalkTextareaClass} min-h-32 resize-y`}
                  placeholder="Tell me about your experience working with me..."
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="group mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#092f58] px-7 font-inter text-sm font-semibold text-white transition duration-200 hover:bg-[#0f3d6e] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "loading" ? (
                <>
                  <LoaderCircle className="animate-spin" size={16} />
                  Sending...
                </>
              ) : (
                <>
                  Send Feedback
                  <Send
                    size={16}
                    className="transition group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </>
              )}
            </button>

            {notice && (
              <p
                role="status"
                className={`mt-4 rounded-xl px-3 py-2 text-sm ${
                  status === "success"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-rose-50 text-rose-700"
                }`}
              >
                {notice}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
