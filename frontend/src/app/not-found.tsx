import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        404 &bull; Page Not Found
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
        We Couldn&apos;t Find That Page
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
        The page or product link you opened may have moved or is not yet
        published. Browse our product catalogue or send an enquiry directly.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-contrast hover:bg-accent transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/products"
          className="rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface-alt transition-colors"
        >
          Explore Products
        </Link>
      </div>
    </div>
  );
}
