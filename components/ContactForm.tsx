"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { services } from "@/content/services";

type Key = "name" | "email" | "phone" | "zip" | "service" | "message";
type Errors = Partial<Record<Key, string>>;

function validate(data: FormData): Errors {
  const read = (key: Key) => String(data.get(key) ?? "").trim();
  const errors: Errors = {};
  if (read("name").length < 2) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(read("email"))) errors.email = "Enter an email address like name@example.com.";
  const phone = read("phone");
  const digits = phone.replace(/\D/g, "");
  if (!/^[\d\s().+-]+$/.test(phone) || digits.length < 10 || digits.length > 11) errors.phone = "Enter a phone number with area code.";
  if (!/^\d{5}$/.test(read("zip"))) errors.zip = "Enter a 5-digit ZIP code.";
  if (!read("service")) errors.service = "Choose the closest type of project.";
  if (read("message").length < 15) errors.message = "Add a little more detail, at least one sentence.";
  return errors;
}

function Field({ id, label, error, hint, className = "", children }: { id: Key; label: string; error?: string; hint?: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-small font-medium">{label}</label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1 text-caption text-ink-soft">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-1 text-small font-medium text-terracotta-ink">{error}</p>}
    </div>
  );
}

/** Front-end only: validates, then routes to /thank-you. Nothing is sent or stored. */
export function ContactForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const count = Object.keys(errors).length;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(new FormData(event.currentTarget));
    setErrors(found);
    setSubmitted(true);
    const first = Object.keys(found)[0];
    if (first) (formRef.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
    else router.push("/thank-you/");
  }

  const control = (id: Key, hint = false) => ({
    id,
    name: id,
    className: "field",
    required: true,
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": errors[id] ? `${id}-error` : hint ? `${id}-hint` : undefined,
  });

  return (
    // method="post" keeps personal details out of the URL if scripts fail to load.
    <form
      ref={formRef}
      method="post"
      noValidate
      onSubmit={onSubmit}
      onChange={(event) => {
        if (submitted) setErrors(validate(new FormData(event.currentTarget)));
      }}
      className="grid gap-5 sm:grid-cols-2"
    >
      <p role="status" className={count ? "font-medium text-terracotta-ink sm:col-span-2" : "sr-only"}>
        {count ? `Please fix ${count} ${count === 1 ? "field" : "fields"} below.` : ""}
      </p>
      <Field id="name" label="Your name" error={errors.name}>
        <input {...control("name")} type="text" autoComplete="name" />
      </Field>
      <Field id="email" label="Email" error={errors.email}>
        <input {...control("email")} type="email" autoComplete="email" />
      </Field>
      <Field id="phone" label="Phone" error={errors.phone}>
        <input {...control("phone")} type="tel" autoComplete="tel" />
      </Field>
      <Field id="zip" label="ZIP code of the home" error={errors.zip}>
        <input {...control("zip")} type="text" inputMode="numeric" autoComplete="postal-code" maxLength={5} />
      </Field>
      <Field id="service" label="Type of project" error={errors.service} className="sm:col-span-2">
        <select {...control("service")} defaultValue="">
          <option value="" disabled>Choose one</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>{s.name}</option>
          ))}
          <option value="not-sure">Not sure yet</option>
        </select>
      </Field>
      <Field id="message" label="What would you like to change?" hint="Which rooms, what bothers you and when you hope to start." error={errors.message} className="sm:col-span-2">
        <textarea {...control("message", true)} rows={5} />
      </Field>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary w-full sm:w-auto">Request a free estimate</button>
        <p className="mt-3 text-caption text-ink-soft">This is a concept site. The form checks your entries, but nothing is sent or saved.</p>
      </div>
    </form>
  );
}
