import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  LEATHER_CATEGORIES,
  MANUFACTURED_CATEGORIES,
} from "@/data/categories";
import { SAMPLE_PRODUCTS } from "@/data/products";
import { CatalogueExplorer } from "@/components/products/CatalogueExplorer";
import { SampleNoticeBanner } from "@/components/ui/SampleNoticeBanner";

export const metadata: Metadata = {
  title: "Product Catalogue",
  description:
    "Browse NK Bag House's Manufactured Bag categories (School, Travel, General Bags) and Leather Products (Leather Bags, Wallets, Keychains, Card Holders, Belts).",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      {/* Page Header */}
      <div className="border-b border-border pb-8 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          NK Bag House Catalogue
        </p>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
              Bags &amp; Leather Products
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Explore our manufactured bag lines alongside our curated leather
              products range. Select any category to view items or submit a bulk
              or custom requirement.
            </p>
          </div>
          <Link
            href="/enquiry?mode=custom"
            className="inline-flex shrink-0 items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-contrast hover:bg-accent transition-colors"
          >
            Request Custom Design
          </Link>
        </div>

        <SampleNoticeBanner />
      </div>

      {/* Category Quick Directory */}
      <section aria-label="Category directory" className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface p-6">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Manufactured Bag Categories
          </h2>
          <p className="mt-1 text-xs text-muted">
            Core institutional, travel, and everyday bag lines
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {MANUFACTURED_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products/${cat.slug}`}
                className="rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-border bg-surface p-6">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Leather Products
          </h2>
          <p className="mt-1 text-xs text-muted">
            Five distinct leather product categories (in-house vs. partner
            sourcing confirmed per item)
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {LEATHER_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products/${cat.slug}`}
                className="rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Filter & Product Grid */}
      <section aria-label="Filterable product catalogue">
        <CatalogueExplorer products={SAMPLE_PRODUCTS} />
      </section>
    </div>
  );
}
