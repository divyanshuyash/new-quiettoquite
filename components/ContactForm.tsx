"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/Button";

const interestOptions = [
  "Individual coaching",
  "Self-paced program",
  "Perception Reset",
  "Corporate coaching",
  "Workshops & enablement"
];

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: Connect this form to CRM/email automation when the preferred provider is confirmed.
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-taupe/45 bg-white/64 p-5 shadow-soft sm:p-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-aubergine">
          Name
          <input
            required
            name="name"
            autoComplete="name"
            className="min-h-12 rounded-lg border border-taupe/55 bg-ivory/55 px-4 text-base font-normal text-aubergine outline-none transition focus:border-plum focus:bg-white focus:shadow-[0_0_0_3px_rgba(138,78,255,0.16)]"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-aubergine">
          Email
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            className="min-h-12 rounded-lg border border-taupe/55 bg-ivory/55 px-4 text-base font-normal text-aubergine outline-none transition focus:border-plum focus:bg-white focus:shadow-[0_0_0_3px_rgba(138,78,255,0.16)]"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-aubergine">
          Role
          <input
            name="role"
            autoComplete="organization-title"
            className="min-h-12 rounded-lg border border-taupe/55 bg-ivory/55 px-4 text-base font-normal text-aubergine outline-none transition focus:border-plum focus:bg-white focus:shadow-[0_0_0_3px_rgba(138,78,255,0.16)]"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-aubergine">
          Organisation optional
          <input
            name="organisation"
            autoComplete="organization"
            className="min-h-12 rounded-lg border border-taupe/55 bg-ivory/55 px-4 text-base font-normal text-aubergine outline-none transition focus:border-plum focus:bg-white focus:shadow-[0_0_0_3px_rgba(138,78,255,0.16)]"
          />
        </label>
        {!compact ? (
          <label className="grid gap-2 text-sm font-semibold text-aubergine sm:col-span-2">
            I am interested in
            <select
              name="interest"
              className="min-h-12 rounded-lg border border-taupe/55 bg-ivory/55 px-4 text-base font-normal text-aubergine outline-none transition focus:border-plum focus:bg-white focus:shadow-[0_0_0_3px_rgba(138,78,255,0.16)]"
            >
              {interestOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        ) : null}
        <label className="grid gap-2 text-sm font-semibold text-aubergine sm:col-span-2">
          Message
          <textarea
            required
            name="message"
            rows={compact ? 4 : 5}
            className="rounded-lg border border-taupe/55 bg-ivory/55 px-4 py-3 text-base font-normal text-aubergine outline-none transition focus:border-plum focus:bg-white focus:shadow-[0_0_0_3px_rgba(138,78,255,0.16)]"
          />
        </label>
      </div>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit">{compact ? "Book a Discovery Call" : "Send Enquiry"}</Button>
        {submitted ? (
          <p className="text-sm font-semibold text-plum" role="status">
            Thank you. Your enquiry has been captured locally for this prototype.
          </p>
        ) : null}
      </div>
    </form>
  );
}
