"use client";

import { useState } from "react";
import { services } from "@/lib/site";

/**
 * Enquiry form used in two shapes:
 *   - variant="quote": compact, embedded on the Home page
 *   - variant="full":  every field, used on the Contact page
 *
 * ── WIRING THE FORM UP ──────────────────────────────────────────────
 * This is a static/SSG-friendly demo, so the submit handler below only
 * simulates success. Before going live, connect it to a real endpoint,
 * e.g. Formspree, a Next.js Route Handler, or your email provider:
 *
 *   const res = await fetch("https://formspree.io/f/XXXX", {
 *     method: "POST",
 *     headers: { Accept: "application/json" },
 *     body: new FormData(e.currentTarget),
 *   });
 *
 * Replace the setTimeout block with that call and handle res.ok.
 * ────────────────────────────────────────────────────────────────────
 */
export default function EnquiryForm({
  variant = "quote",
  defaultCallback = false,
}: {
  variant?: "quote" | "full";
  defaultCallback?: boolean;
}) {
  const isFull = variant === "full";
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // DEMO ONLY — swap for a real submission (see comment above).
    setTimeout(() => setStatus("sent"), 700);
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-3 rounded-xl border border-safety/30 bg-safety/5 p-6"
      >
        <span className="grid h-11 w-11 place-items-center rounded-full bg-safety text-white">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12.5l4 4 10-10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="text-lg font-bold text-navy">Thanks — that&apos;s with us.</h3>
        <p className="text-sm text-steel-600">
          We&apos;ll be in touch shortly. For anything urgent, call us directly and
          we&apos;ll get straight on it.
        </p>
        <p className="text-xs text-steel-400">
          [Demo note: this form is not yet connected to an inbox — see README to
          wire it up.]
        </p>
      </div>
    );
  }

  const labelCls =
    "block text-xs font-semibold uppercase tracking-[0.08em] text-steel-600";
  const fieldCls =
    "mt-1.5 w-full rounded-md border border-steel-300 bg-white px-3.5 py-3 text-sm text-navy shadow-sm placeholder:text-steel-400 focus:border-safety focus:ring-2 focus:ring-safety/30 focus:outline-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={isFull ? "grid gap-4 sm:grid-cols-2" : "space-y-4"}>
        <div>
          <label htmlFor={`${variant}-name`} className={labelCls}>
            Name <span className="text-safety">*</span>
          </label>
          <input
            id={`${variant}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className={fieldCls}
          />
        </div>

        {isFull ? (
          <div>
            <label htmlFor={`${variant}-company`} className={labelCls}>
              Company
            </label>
            <input
              id={`${variant}-company`}
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Company (if applicable)"
              className={fieldCls}
            />
          </div>
        ) : null}

        <div>
          <label htmlFor={`${variant}-phone`} className={labelCls}>
            Phone <span className="text-safety">*</span>
          </label>
          <input
            id={`${variant}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="Best number to reach you"
            className={fieldCls}
          />
        </div>

        <div>
          <label htmlFor={`${variant}-email`} className={labelCls}>
            Email <span className="text-safety">*</span>
          </label>
          <input
            id={`${variant}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.co.uk"
            className={fieldCls}
          />
        </div>

        <div className={isFull ? "sm:col-span-2" : ""}>
          <label htmlFor={`${variant}-projectType`} className={labelCls}>
            Project type
          </label>
          <select
            id={`${variant}-projectType`}
            name="projectType"
            defaultValue=""
            className={fieldCls}
          >
            <option value="" disabled>
              Select the type of works
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Other / not sure">Other / not sure</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${variant}-message`} className={labelCls}>
          {isFull ? "Tell us about the project" : "What do you need?"}
        </label>
        <textarea
          id={`${variant}-message`}
          name="message"
          rows={isFull ? 5 : 3}
          placeholder={
            isFull
              ? "Location, rough scope, programme dates, and anything on drawings you can share."
              : "A quick description of the works and where."
          }
          className={fieldCls}
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id={`${variant}-callback`}
          name="callback"
          type="checkbox"
          defaultChecked={defaultCallback}
          className="mt-0.5 h-5 w-5 rounded border-steel-300 text-safety focus:ring-safety/40"
        />
        <label htmlFor={`${variant}-callback`} className="text-sm text-steel-600">
          I&apos;d prefer a callback rather than an email.
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary w-full disabled:opacity-70"
      >
        {status === "sending"
          ? "Sending…"
          : isFull
            ? "Send enquiry"
            : "Request a Quote"}
      </button>

      <p className="text-xs text-steel-400">
        No obligation. We use your details only to respond to this enquiry.
      </p>
    </form>
  );
}
