"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "@/data/services";
import { site } from "@/lib/site";

type FieldName = "name" | "company" | "email" | "phone" | "requirement" | "message";
type Errors = Partial<Record<FieldName, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s()-]{6,19}$/;

const requirementOptions = [...services.map((service) => service.title), "Other"];

function validate(data: Record<FieldName, string>): Errors {
  const errors: Errors = {};
  if (!data.name) errors.name = "Enter your name.";
  if (!data.company) errors.company = "Enter your company name.";
  if (!EMAIL_PATTERN.test(data.email)) errors.email = "Enter a valid work email address.";
  if (data.phone && !PHONE_PATTERN.test(data.phone)) errors.phone = "Enter a valid phone number.";
  if (!data.requirement) errors.requirement = "Select a requirement.";
  if (data.message.length < 10) errors.message = "Tell us a little more about your requirement.";
  return errors;
}

function buildMailto(data: Record<FieldName, string>): string {
  const subject = `Enquiry: ${data.requirement} - ${data.company}`;
  const body = [
    `Name: ${data.name}`,
    `Company: ${data.company}`,
    `Work email: ${data.email}`,
    `Phone: ${data.phone || "-"}`,
    `Requirement: ${data.requirement}`,
    "",
    data.message,
  ].join("\n");
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

type FieldProps = {
  name: FieldName;
  label: string;
  error?: string;
  optional?: boolean;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => React.ReactNode;
};

function Field({ name, label, error, optional, children }: FieldProps) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm font-medium text-ink">
        {label}
        {optional && <span className="text-xs font-normal text-muted">Optional</span>}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": error ? errorId : undefined })}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-[#b3261e]">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const read = (key: FieldName) => String(formData.get(key) ?? "").trim();
    const data = {
      name: read("name"),
      company: read("company"),
      email: read("email"),
      phone: read("phone"),
      requirement: read("requirement"),
      message: read("message"),
    };

    const nextErrors = validate(data);
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#field-${firstInvalid}`)?.focus();
      return;
    }

    window.location.href = buildMailto(data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div role="status" className="rounded-2xl border border-leaf/40 bg-leaf/[0.06] p-8">
        <CheckCircle2 aria-hidden="true" className="h-8 w-8 text-leaf" />
        <p className="mt-5 font-heading text-2xl font-semibold">Your message is ready to send.</p>
        <p className="mt-3 leading-relaxed text-muted">
          Your email client should have opened with the enquiry prepared. If it did not, write to{" "}
          <a href={`mailto:${site.contact.email}`} className="text-brand-strong underline-offset-4 hover:underline">
            {site.contact.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-semibold text-ink underline-offset-4 hover:underline"
        >
          Edit enquiry
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} aria-label="Contact Inline Systems" className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="name" label="Name" error={errors.name}>
          {(props) => <input {...props} name="name" type="text" autoComplete="name" className="field" required />}
        </Field>
        <Field name="company" label="Company" error={errors.company}>
          {(props) => (
            <input {...props} name="company" type="text" autoComplete="organization" className="field" required />
          )}
        </Field>
        <Field name="email" label="Work email" error={errors.email}>
          {(props) => <input {...props} name="email" type="email" autoComplete="email" className="field" required />}
        </Field>
        <Field name="phone" label="Phone" error={errors.phone} optional>
          {(props) => <input {...props} name="phone" type="tel" autoComplete="tel" className="field" />}
        </Field>
      </div>
      <Field name="requirement" label="Requirement" error={errors.requirement}>
        {(props) => (
          <select {...props} name="requirement" defaultValue="" className="field appearance-none" required>
            <option value="" disabled>
              Select an area
            </option>
            {requirementOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field name="message" label="Message" error={errors.message}>
        {(props) => (
          <textarea
            {...props}
            name="message"
            rows={5}
            className="field resize-y"
            placeholder="Describe your environment, timelines and what you want to achieve."
            required
          />
        )}
      </Field>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted">
          Submitting opens your email client with this enquiry addressed to {site.contact.email}.
        </p>
        <button
          type="submit"
          className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-strong px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Send enquiry
          <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </form>
  );
}
