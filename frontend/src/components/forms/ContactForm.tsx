"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

interface FieldErrors {
  [key: string]: string | undefined;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const [confirmedRef, setConfirmedRef] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    setFieldErrors({});
    setServerError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          mobileNumber,
          email,
          subject,
          message,
          website: honeypot,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        if (data?.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerError(
          data?.message || "Please review the fields below and try again."
        );
        return;
      }

      setConfirmedRef(data.referenceId);
    } catch {
      setServerError(
        "Unable to send message right now. Your details remain in the form—please try again shortly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-lg border border-success/30 bg-surface p-8 shadow-sm"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-success-soft text-success">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-success">
              Message Received • Ref: {confirmedRef}
            </p>
            <h3 className="font-display text-2xl font-semibold text-ink">
              Thank You for Reaching Out
            </h3>
            <p className="text-sm leading-relaxed text-muted">
              Thank you for contacting NK Bag House. Your message has been
              received and our team will respond shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setConfirmedRef("");
                setSubject("");
                setMessage("");
              }}
              className="mt-3 inline-flex rounded-md border border-border bg-background px-4 py-2 text-xs font-semibold text-ink hover:bg-surface-alt"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-border bg-surface p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-ink"
          >
            Your Name <span className="text-danger">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            placeholder="Full name"
            className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
          {fieldErrors.name && (
            <p className="mt-1 text-xs text-danger">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-mobile"
            className="block text-sm font-medium text-ink"
          >
            Mobile Number <span className="text-danger">*</span>
          </label>
          <input
            id="contact-mobile"
            type="tel"
            required
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            aria-invalid={Boolean(fieldErrors.mobileNumber)}
            placeholder="+91 98XXXXXXXX"
            className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
          {fieldErrors.mobileNumber && (
            <p className="mt-1 text-xs text-danger">
              {fieldErrors.mobileNumber}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-ink"
          >
            Email Address{" "}
            <span className="text-xs font-normal text-muted">(Optional)</span>
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            placeholder="name@example.com"
            className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-danger">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-sm font-medium text-ink"
          >
            Subject <span className="text-danger">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            aria-invalid={Boolean(fieldErrors.subject)}
            placeholder="e.g., Wholesale catalogue enquiry"
            className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
          {fieldErrors.subject && (
            <p className="mt-1 text-xs text-danger">{fieldErrors.subject}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-ink"
        >
          Message <span className="text-danger">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          placeholder="How can NK Bag House assist you?"
          className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs text-danger">{fieldErrors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold tracking-wide text-primary-contrast transition-colors hover:bg-accent disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting && (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        )}
        <span>{submitting ? "Sending Message..." : "Send Message"}</span>
      </button>
    </form>
  );
}
