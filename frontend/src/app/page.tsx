import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Layers, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  LEATHER_CATEGORIES,
  MANUFACTURED_CATEGORIES,
} from "@/data/categories";
import { FEATURED_PRODUCTS } from "@/data/products";
import { CategoryCard } from "@/components/products/CategoryCard";
import { ProductCard } from "@/components/products/ProductCard";
import { SampleNoticeBanner } from "@/components/ui/SampleNoticeBanner";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export default function HomePage() {
  return (
    <div>
      {/* 1. Editorial Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-surface-alt">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-surface px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              <span>Bulk Bag Manufacturing &amp; Supply</span>
            </div>

            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {BUSINESS_CONFIG.tagline}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              NK Bag House partners with schools, retailers, wholesalers, and
              corporate buyers to supply structured bags and leather goods for
              orders ranging from{" "}
              <span className="font-semibold text-ink">
                {BUSINESS_CONFIG.orderRange}
              </span>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/enquiry"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold tracking-wide text-primary-contrast transition-colors hover:bg-accent"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-md border border-border bg-surface px-6 py-3.5 text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-surface-alt"
              >
                Explore Products
              </Link>

              <WhatsAppButton
                label="WhatsApp Enquiry"
                variant="subtle"
                className="px-2"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-border pt-6 sm:grid-cols-3">
              <div>
                <p className="font-display text-2xl font-semibold text-ink">
                  10 – 100k
                </p>
                <p className="text-xs text-muted">Piece Order Capacity</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-ink">
                  8 Lines
                </p>
                <p className="text-xs text-muted">Bag &amp; Leather Categories</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-display text-2xl font-semibold text-ink">
                  Custom Fit
                </p>
                <p className="text-xs text-muted">Branding &amp; Spec Options</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-surface shadow-lg">
              <Image
                src="/images/hero-atelier.jpg"
                alt="Sample editorial arrangement of structured backpack, travel duffle, and cognac leather messenger bag"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute bottom-3 right-3 rounded-sm bg-primary/85 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-primary-contrast backdrop-blur-xs">
                Sample Studio Preview — Pending Approved Photography
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product Categories — Manufactured Bags */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Product Family 01
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Manufactured Bag Categories
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Purpose-built bag lines for educational institutions, travel
              buyers, retail stores, and corporate requirements.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent shrink-0"
          >
            <span>View Full Catalogue</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MANUFACTURED_CATEGORIES.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      {/* 3. Product Categories — Leather Products (5 Subcategories) */}
      <section className="border-y border-border bg-surface-alt/65">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Product Family 02
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
                Leather Products
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                A dedicated range of leather bags and everyday accessories for
                retail supply, corporate gifting, and individual enquiries.
                Product-level manufacturing and partner sourcing details are
                confirmed per item.
              </p>
            </div>
            <Link
              href="/products/leather-bags"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent shrink-0"
            >
              <span>Explore Leather Range</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {LEATHER_CATEGORIES.map((category) => (
              <CategoryCard key={category.slug} category={category} compact />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-6">
          <SampleNoticeBanner />
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Catalogue Preview
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Featured Sample Products
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent"
          >
            <span>Browse All Items</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Business Introduction & Value Proposition */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                About NK Bag House
              </p>
              <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
                Built for Bulk Reliability &amp; Practical Value
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Owned by{" "}
                <span className="font-medium text-ink">
                  {BUSINESS_CONFIG.legalOwner}
                </span>
                , NK Bag House serves retailers, wholesalers, schools, corporate
                procurement teams, and resellers looking for dependable bags and
                leather products at affordable prices tailored to target
                budgets.
              </p>
              <ul className="space-y-2.5 pt-2 text-sm text-ink">
                {[
                  "Flexible bulk order quantities from 10 to 100,000 pieces",
                  "Affordable options aligned with your quality & budget goals",
                  "Custom branding, colour combinations, and sizing discussions",
                  "Direct requirement assessment without middleman confusion",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      className="h-4 w-4 shrink-0 mt-1 text-accent"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent"
                >
                  <span>Read More About Us</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {[
                {
                  icon: Sparkles,
                  title: "Quality-Focused Construction",
                  body: "Materials, stitching, and hardware choices are discussed openly per order tier so you know exactly what fits your requirements.",
                },
                {
                  icon: Layers,
                  title: "Affordable Options",
                  body: "Share your target price point and volume—we help structure practical fabric and design options to meet institutional or retail budgets.",
                },
                {
                  icon: Truck,
                  title: "10 – 100,000 Piece Scale",
                  body: "Whether you need a small starter batch for a boutique store or large institutional runs, our supply workflow adapts to your volume.",
                },
                {
                  icon: ShieldCheck,
                  title: "Custom Specifications",
                  body: "Need school emblems, corporate logos, specific dimensions, or gift packaging? Submit a custom brief for tailored quotation.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-lg border border-border bg-background p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-accent-soft text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {card.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. How Enquiries Work & Final CTA */}
      <section className="border-t border-border bg-primary text-primary-contrast">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D49B6A]">
                Start Your Requirement
              </p>
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                Planning a Bulk Order or Custom Bag Line?
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-primary-contrast/80 sm:text-base">
                Tell us your preferred category, approximate quantity, and
                customisation requirements. Our team reviews every enquiry
                directly and responds with clear availability and quotation
                options.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap items-center gap-3.5 lg:justify-end">
              <Link
                href="/enquiry"
                className="inline-flex items-center justify-center rounded-md bg-[#FAF8F5] px-6 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-[#EDE5DA]"
              >
                Request Bulk Quote
              </Link>
              <Link
                href="/enquiry?mode=custom"
                className="inline-flex items-center justify-center rounded-md border border-primary-contrast/30 px-6 py-3.5 text-sm font-semibold text-primary-contrast transition-colors hover:bg-primary-contrast/10"
              >
                Custom Manufacturing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
