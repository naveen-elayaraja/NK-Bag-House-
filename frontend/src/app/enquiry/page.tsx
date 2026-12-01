import React, { Suspense } from "react";
import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BUSINESS_CONFIG } from "@/config/business";

export const metadata: Metadata = {
  title: "Bulk & Custom Enquiry",
  description:
    "Submit a bulk bag purchase enquiry or custom manufacturing requirement to NK Bag House for orders from 10 to 100,000 pieces.",
};

type EnquirySearchParams = Promise<{
  mode?: string;
  product?: string;
  productName?: string;
  category?: string;
  note?: string;
}>;

async function EnquiryFormLoader({
  searchParams,
}: {
  searchParams: EnquirySearchParams;
}) {
  const params = await searchParams;
  const initialMode = params.mode === "custom" ? "custom" : "bulk";

  return (
    <EnquiryForm
      initialMode={initialMode}
      initialProductSlug={params.product}
      initialProductName={params.productName}
      initialCategory={params.category}
      initialNote={params.note}
    />
  );
}

function EnquiryFormSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading enquiry form"
      className="rounded-lg border border-border bg-surface p-6 sm:p-8 shadow-sm space-y-6 animate-pulse"
    >
      <div className="grid grid-cols-2 gap-3 pb-6 border-b border-border">
        <div className="h-16 rounded-lg bg-surface-alt" />
        <div className="h-16 rounded-lg bg-surface-alt" />
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="h-12 rounded-md bg-surface-alt" />
        <div className="h-12 rounded-md bg-surface-alt" />
        <div className="h-12 rounded-md bg-surface-alt" />
        <div className="h-12 rounded-md bg-surface-alt" />
      </div>
      <div className="h-28 rounded-md bg-surface-alt" />
    </div>
  );
}

export default function EnquiryPage({
  searchParams,
}: {
  searchParams: EnquirySearchParams;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="border-b border-border pb-8 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Quotations &amp; Custom Orders
        </p>
        <h1 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
          Request a Quote
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Share your bulk order quantity or custom bag specifications below.
          No account login is needed, and every enquiry is reviewed directly by
          our team.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Suspense fallback={<EnquiryFormSkeleton />}>
            <EnquiryFormLoader searchParams={searchParams} />
          </Suspense>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-lg border border-border bg-surface p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-ink">
              How Enquiries Work
            </h2>
            <ol className="space-y-3 text-sm text-muted">
              <li>
                <span className="font-semibold text-ink">
                  1. Submit Requirements
                </span>
                <p className="mt-0.5 text-xs leading-relaxed">
                  Specify your bag category, approximate quantity (
                  {BUSINESS_CONFIG.orderRange}), and any custom branding needs.
                </p>
              </li>
              <li>
                <span className="font-semibold text-ink">
                  2. Specification Review
                </span>
                <p className="mt-0.5 text-xs leading-relaxed">
                  Our team checks material options, budget alignment, and
                  production or supply lead time.
                </p>
              </li>
              <li>
                <span className="font-semibold text-ink">
                  3. Direct Response
                </span>
                <p className="mt-0.5 text-xs leading-relaxed">
                  We follow up directly via phone, WhatsApp, or email with clear
                  quotation details.
                </p>
              </li>
            </ol>
          </div>

          <div className="rounded-lg border border-border bg-surface-alt p-6 space-y-3">
            <h2 className="font-display text-xl font-semibold text-ink">
              Prefer Direct Messaging?
            </h2>
            <p className="text-xs leading-relaxed text-muted">
              Connect with NK Bag House directly via WhatsApp for quick
              discussions about sample availability and bulk pricing.
            </p>
            <WhatsAppButton
              label="Open WhatsApp Enquiry"
              variant="primary"
              className="w-full"
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
