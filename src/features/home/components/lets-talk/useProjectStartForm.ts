import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { countries } from "../../data/lets-talk.data";
import {
  submitContactForm,
  type ContactPayload,
} from "../../../../services/contact.service";

export const initialContactForm: ContactPayload = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  projectType: "",
  budgetRange: "",
  message: "",
  country: "",
  countryPhone: "",
};

export type ContactFormStatus = "idle" | "loading" | "success" | "error";

/**
 * Owns contact-form state and submission only (SRP).
 * UI components decide presentation; this hook decides behavior.
 */
export function useProjectStartForm() {
  const [form, setForm] = useState<ContactPayload>(initialContactForm);
  const [phoneCountry, setPhoneCountry] = useState("");
  const [status, setStatus] = useState<ContactFormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const navigate = useNavigate();

  const updateField = (field: keyof ContactPayload, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const selectCountry = (countryName: string, syncPhoneCountry = true) => {
    updateField("country", countryName);
    if (syncPhoneCountry) {
      setPhoneCountry(countryName);
    }
    const match = countries.find((country) => country.name === countryName);
    updateField("countryPhone", match?.phoneCode ?? "");
  };

  const selectPhoneCountry = (countryName: string) => {
    setPhoneCountry(countryName);
    const match = countries.find((country) => country.name === countryName);
    updateField("country", countryName);
    updateField("countryPhone", match?.phoneCode ?? "");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const phoneDigits = form.phone.replace(/\D/g, "");
    if (
      form.phone.trim() !== "" &&
      (phoneDigits.length < 7 || phoneDigits.length > 15)
    ) {
      setStatus("error");
      setFeedback("Please enter a valid phone number.");
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      await submitContactForm(form);
      setForm(initialContactForm);
      setPhoneCountry("");
      navigate("/thank-you");
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  return {
    form,
    phoneCountry,
    status,
    feedback,
    updateField,
    selectCountry,
    selectPhoneCountry,
    handleSubmit,
  };
}
