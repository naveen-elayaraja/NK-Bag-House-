import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS_CONFIG } from "@/config/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy notice explaining how NK Bag House handles enquiry and contact details submitted through this website.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="border-b border-border pb-6 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Legal &amp; Data Handling
        </p>
        <h1 className="font-display text-4xl font-semibold text-ink">
          Privacy Policy
        </h1>
        <p className="text-xs text-muted">
          Draft Pre-Launch Privacy Notice &bull; Subject to final business
          approval before public launch
        </p>
      </div>

      <div className="space-y-6 text-sm leading-relaxed text-muted">
        <section className="space-y-2">
          <h2 className="font-display text-2xl font-semibold text-ink">
            1. Information We Collect
          </h2>
          <p>
            When you submit a bulk enquiry, custom manufacturing enquiry, or
            general contact message to {BUSINESS_CONFIG.name}, we collect only
            the information you voluntarily enter—such as your name, mobile
            number, optional email address, business or organisation name,
            delivery city, and product requirements.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl font-semibold text-ink">
            2. How We Use Your Information
          </h2>
          <p>
            Your enquiry details are used strictly to evaluate product
            availability, prepare quotations, and communicate with you regarding
            your bag or leather product requirements. Enquiries submitted on this
            website are not confirmed orders and do not collect online payment
            details.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl font-semibold text-ink">
            3. Data Protection &amp; Sharing
          </h2>
          <p>
            Customer enquiry data is never published publicly on the website or
            sold to third parties. Access is restricted to authorised
            representatives of {BUSINESS_CONFIG.name} responsible for
            responding to customer enquiries.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl font-semibold text-ink">
            4. Contact Regarding Your Data
          </h2>
          <p>
            To request updates or deletion of enquiry details you previously
            submitted, please reach out via our{" "}
            <Link
              href="/contact"
              className="font-semibold text-ink underline underline-offset-4"
            >
              Contact Page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
