import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about NK Bag House, owned by S. Elayaraja, Advocate — supplying manufactured bags and leather products for orders from 10 to 100,000 pieces.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center border-b border-border pb-12">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            About NK Bag House
          </p>
          <h1 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
            Dependable Bulk Bag Supply &amp; Thoughtful Craft
          </h1>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            <strong className="font-semibold text-ink">NK Bag House</strong> is
            a bulk bag manufacturing and supply business owned by{" "}
            <strong className="font-semibold text-ink">
              {BUSINESS_CONFIG.legalOwner}
            </strong>
            . We support orders ranging from{" "}
            <strong className="font-semibold text-ink">
              {BUSINESS_CONFIG.orderRange}
            </strong>{" "}
            for retailers, wholesalers, schools, corporate teams, and custom
            buyers.
          </p>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            Our focus is straightforward: deliver well-constructed bags and
            leather accessories at affordable price points matched to your
            project budget and usage requirements—without unnecessary friction.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border bg-surface-alt">
            <Image
              src="/images/about-workshop.svg"
              alt="Illustrative studio graphic of bag canvas fabric, stitching thread spools, and pattern panels"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <p className="mt-2 text-xs text-muted">
            Illustrative craft graphic — approved facility photography will be
            published once provided by the business.
          </p>
        </div>
      </section>

      {/* Product Range & Manufacturing / Sourcing Distinction */}
      <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface p-7 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Manufactured Bag Lines
          </p>
          <h2 className="font-display text-2xl font-semibold text-ink">
            School, Travel &amp; General Bags
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            Our primary bag lines serve educational institutions, luggage and
            travel retailers, event organisers, and wholesale distributors.
            Custom sizes, colours, and institutional branding can be discussed
            per order quantity.
          </p>
          <ul className="space-y-2 text-sm text-ink pt-1">
            {[
              "School Bags for institutions and retail",
              "Travel Bags & weekend duffles",
              "General utility, office, and promotional bags",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-border bg-surface p-7 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Leather Products Family
          </p>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Transparent Manufacturing &amp; Sourcing
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            Alongside our manufactured bags, we offer five dedicated leather
            categories: Leather Bags, Leather Wallets, Leather Keychains,
            Leather Card Holders, and Leather Belts. We clearly distinguish
            between items manufactured directly and items sourced or supplied
            through approved business partners.
          </p>
          <ul className="space-y-2 text-sm text-ink pt-1">
            {[
              "Leather Bags & executive satchels",
              "Leather Wallets & Card Holders",
              "Leather Keychains & Formal/Casual Belts",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="rounded-xl border border-border bg-surface-alt/70 p-8 sm:p-10 space-y-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-ink">
            Who We Work With
          </h2>
          <p className="mt-2 text-sm text-muted">
            From 10-piece trial or boutique batches to 100,000-piece
            institutional runs, we work with:
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 text-sm">
          {[
            "Retailers & Wholesalers",
            "Schools & Colleges",
            "Corporate & Event Buyers",
            "Travel & Luggage Distributors",
          ].map((audience) => (
            <div
              key={audience}
              className="rounded-md border border-border bg-surface px-4 py-4 font-medium text-ink"
            >
              {audience}
            </div>
          ))}
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-contrast hover:bg-accent transition-colors"
          >
            <span>Explore Products</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/enquiry"
            className="inline-flex items-center rounded-md border border-border bg-surface px-5 py-3 text-sm font-semibold text-ink hover:bg-surface-alt transition-colors"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
