"use client";

import { useState, type FormEvent } from "react";
import { emailLink, whatsappLink } from "./contact";

const EVENT_TYPES = [
  "Wedding / Reception",
  "Birthday Party",
  "Engagement",
  "Corporate Event",
  "Baby Shower / Naming",
  "Other",
];

type FormState = {
  name: string;
  phone: string;
  eventType: string;
  date: string;
  guests: string;
};

const EMPTY: FormState = { name: "", phone: "", eventType: "", date: "", guests: "" };

function buildMessage(f: FormState) {
  return [
    "Hi Bobby Event Organisers, I'd like to book / get a quote for my event.",
    `Name: ${f.name}`,
    `Phone: ${f.phone}`,
    `Event: ${f.eventType}`,
    `Date: ${f.date || "Not decided"}`,
    `Guests: ${f.guests || "Not sure"}`,
  ].join("\n");
}

type Props = {
  idPrefix: string;
  title?: string;
  subtitle?: string;
};

export default function BookingForm({
  idPrefix,
  title = "Book your event",
  subtitle = "Takes 30 seconds. Choose WhatsApp or email, and we reply within 2 hours.",
}: Props) {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [error, setError] = useState("");
  const [sentVia, setSentVia] = useState<"" | "whatsapp" | "email">("");

  const update = (key: keyof FormState) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const via = submitter?.value === "email" ? "email" : "whatsapp";

    if (!form.name.trim() || !form.eventType) {
      setError("Please add your name and event type.");
      return;
    }
    if (form.phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setError("");

    const message = buildMessage(form);
    if (via === "email") {
      window.location.href = emailLink(`Event booking: ${form.eventType} - ${form.name}`, message);
    } else {
      window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    }
    setSentVia(via);
  }

  const id = (name: string) => `${idPrefix}-${name}`;
  const inputClass =
    "w-full rounded-xl border-2 border-violet-100 bg-violet-50/40 px-4 py-3 text-base text-stone-900 placeholder:text-stone-400 focus:border-fuchsia-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-fuchsia-500/20";
  const labelClass = "mb-1 block text-sm font-semibold text-violet-950";

  return (
    <div className="rounded-3xl bg-white p-6 text-stone-900 shadow-2xl ring-4 ring-white/30 sm:p-8">
      <div className="h-1.5 w-16 rounded-full bg-gradient-to-r from-fuchsia-500 via-orange-400 to-amber-300" />
      <h2 className="mt-4 text-2xl font-extrabold text-violet-950">{title}</h2>
      <p className="mt-1 text-sm text-stone-600">{subtitle}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label htmlFor={id("name")} className={labelClass}>
            Your name
          </label>
          <input
            id={id("name")}
            name="name"
            autoComplete="name"
            required
            value={form.name}
            onChange={(e) => update("name")(e.target.value)}
            className={inputClass}
            placeholder="e.g. Priya Kumar"
          />
        </div>

        <div>
          <label htmlFor={id("phone")} className={labelClass}>
            Mobile number
          </label>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={form.phone}
            onChange={(e) => update("phone")(e.target.value)}
            className={inputClass}
            placeholder="10-digit mobile"
          />
        </div>

        <div>
          <label htmlFor={id("type")} className={labelClass}>
            Event type
          </label>
          <select
            id={id("type")}
            name="eventType"
            required
            value={form.eventType}
            onChange={(e) => update("eventType")(e.target.value)}
            className={inputClass}
          >
            <option value="" disabled>
              Select an event
            </option>
            {EVENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor={id("date")} className={labelClass}>
              Event date
            </label>
            <input
              id={id("date")}
              name="date"
              type="date"
              value={form.date}
              onChange={(e) => update("date")(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor={id("guests")} className={labelClass}>
              Guests
            </label>
            <input
              id={id("guests")}
              name="guests"
              type="number"
              inputMode="numeric"
              min={1}
              value={form.guests}
              onChange={(e) => update("guests")(e.target.value)}
              className={inputClass}
              placeholder="e.g. 150"
            />
          </div>
        </div>

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
            {error}
          </p>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="submit"
            value="whatsapp"
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 px-4 py-3 text-base font-bold text-white shadow-lg shadow-green-500/30 transition hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500/40"
          >
            <WhatsAppIcon /> Book on WhatsApp
          </button>
          <button
            type="submit"
            value="email"
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-violet-600 px-4 py-3 text-base font-bold text-white shadow-lg shadow-fuchsia-500/30 transition hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-fuchsia-500/40"
          >
            <MailIcon /> Book by Email
          </button>
        </div>

        <p role="status" className="min-h-5 text-center text-sm text-stone-600">
          {sentVia === "whatsapp" && "WhatsApp opened with your details. Just tap send."}
          {sentVia === "email" && "Your email app opened with your details. Just hit send."}
        </p>
      </form>
    </div>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

export function MailIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
