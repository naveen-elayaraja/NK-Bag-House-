import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ShieldAlert } from "lucide-react";
import { getCategoryBySlug } from "@/data/categories";
import {
  getAvailabilityLabel,
  getProductBySlug,
  getSupplyStatusLabel,
  SAMPLE_PRODUCTS,
} from "@/data/products";
import { ProductGallery } from "@/components/products/ProductGallery";
import { SampleNoticeBanner } from "@/components/ui/SampleNoticeBanner";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function generateStaticParams() {
  return SAMPLE_PRODUCTS.map((product) => ({
    category: product.category,
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category: categorySlug, slug } = await params;
  const product = getProductBySlug(slug);
  const category = getCategoryBySlug(categorySlug);

  if (!product || !category || product.category !== category.slug) {
    notFound();
  }

  const availability = getAvailabilityLabel(product.availabilityStatus);

  const badgeTone = {
    success: "bg-success-soft text-success border-success/25",
    warning: "bg-warning-soft text-warning border-warning/25",
    danger: "bg-danger-soft text-danger border-danger/25",
    neutral: "bg-surface-alt text-muted border-border",
  }[availability.tone];

  const enquiryHref = `/enquiry?product=${encodeURIComponent(
    product.slug
  )}&category=${encodeURIComponent(product.category)}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/products" className="hover:text-ink">
              Products
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/products/${category.slug}`} className="hover:text-ink">
              {category.name}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-semibold text-ink">{product.name}</li>
        </ol>
      </nav>

      {product.isSample && <SampleNoticeBanner compact />}

      {/* Main Product Section */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <ProductGallery
            images={product.images}
            productName={product.name}
            isSample={product.isSample}
          />
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3 border-b border-border pb-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {category.familyLabel} &bull; {category.name}
              </span>
              <span
                className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${badgeTone}`}
              >
                {availability.label}
              </span>
            </div>

            <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
              {product.name}
            </h1>

            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {product.description}
            </p>

            {product.showSupplyStatus && (
              <p className="inline-block rounded-md border border-border bg-surface-alt px-3 py-1.5 text-xs font-medium text-ink">
                {getSupplyStatusLabel(product.supplyStatus)}
              </p>
            )}
          </div>

          {/* Pricing Policy Notice (FR-03 & Business Rule 8) */}
          <div className="rounded-md border border-border bg-surface p-4 text-xs text-muted">
            <span className="font-semibold text-ink">
              Quotation-Based Pricing:
            </span>{" "}
            Pricing depends on order quantity (10 – 100,000 pieces), material
            selection, and customisation needs. Request a quote to receive
            tailored options.
          </div>

          {/* Variations & Colours */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                Available Colours
              </h2>
              <ul className="mt-2 space-y-1 text-sm text-ink">
                {product.colors.map((color) => (
                  <li key={color}>&bull; {color}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                Variations
              </h2>
              <ul className="mt-2 space-y-1 text-sm text-ink">
                {product.variations.map((variant) => (
                  <li key={variant}>&bull; {variant}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Customisation Options */}
          {product.customisationOptions.length > 0 && (
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                Customisation Options
              </h2>
              <ul className="mt-2 space-y-1.5 text-sm text-ink">
                {product.customisationOptions.map((opt) => (
                  <li key={opt} className="flex items-start gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 mt-0.5 text-accent"
                      aria-hidden="true"
                    />
                    <span>{opt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Buttons (Section 2.4: Unavailable products do not have active enquiry CTA) */}
          <div className="border-t border-border pt-6">
            {availability.canEnquire ? (
              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href={enquiryHref}
                  className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3.5 text-sm font-semibold tracking-wide text-primary-contrast transition-colors hover:bg-accent"
                >
                  Enquire About This Product
                </Link>
                <WhatsAppButton
                  productName={product.name}
                  categoryName={category.name}
                  label="WhatsApp About This Product"
                  variant="outline"
                />
              </div>
            ) : (
              <div className="rounded-lg border border-danger/30 bg-danger-soft/70 p-4 text-sm text-ink">
                <div className="flex items-start gap-3">
                  <ShieldAlert
                    className="h-5 w-5 shrink-0 text-danger mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-danger">
                      Currently {availability.label}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Direct enquiries for this item are paused. Please browse
                      other{" "}
                      <Link
                        href={`/products/${category.slug}`}
                        className="font-semibold text-ink underline underline-offset-4"
                      >
                        {category.name}
                      </Link>{" "}
                      or submit a{" "}
                      <Link
                        href="/enquiry?mode=custom"
                        className="font-semibold text-ink underline underline-offset-4"
                      >
                        Custom Manufacturing Enquiry
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Specifications Table / Stacked Mobile Rows */}
      <section className="rounded-lg border border-border bg-surface p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Product Specifications
        </h2>
        <p className="mt-1 text-xs text-muted">
          Material: {product.material}
          {product.dimensions ? ` • Dimensions: ${product.dimensions}` : ""}
          {product.capacity ? ` • Capacity: ${product.capacity}` : ""}
        </p>

        <dl className="mt-6 divide-y divide-border border-t border-border">
          {product.specifications.map((spec) => (
            <div
              key={spec.label}
              className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4"
            >
              <dt className="text-sm font-medium text-muted">{spec.label}</dt>
              <dd className="text-sm font-medium text-ink sm:col-span-2 flex flex-wrap items-center gap-2">
                <span>{spec.value}</span>
                {!spec.verified && (
                  <span className="rounded bg-surface-alt px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted">
                    Pending Business Verification
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>

        {availability.canEnquire && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <Link
              href={`/products/${category.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to {category.name}</span>
            </Link>

            <Link
              href={enquiryHref}
              className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-contrast hover:bg-accent transition-colors"
            >
              Enquire About This Product
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
