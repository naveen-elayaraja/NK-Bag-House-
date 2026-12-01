import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { SampleNoticeBanner } from "@/components/ui/SampleNoticeBanner";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return { title: "Category Not Found" };
  }
  return {
    title: category.name,
    description: category.heroDescription,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const products = getProductsByCategory(category.slug);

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
          <li className="font-semibold text-ink">{category.name}</li>
        </ol>
      </nav>

      {/* Category Banner */}
      <section className="grid grid-cols-1 gap-8 rounded-xl border border-border bg-surface p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-block rounded-sm bg-accent-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
            {category.familyLabel}
          </span>
          <h1 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
            {category.name}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {category.heroDescription}
          </p>

          {category.family === "leather" && (
            <p className="text-xs leading-relaxed text-muted border-l-2 border-accent pl-3">
              Supply transparency: Whether each leather item is manufactured
              in-house or sourced through approved partners is confirmed on the
              individual product record.
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={`/enquiry?category=${encodeURIComponent(category.slug)}`}
              className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-contrast hover:bg-accent transition-colors"
            >
              Bulk Enquiry for {category.name}
            </Link>
            <WhatsAppButton
              categoryName={category.name}
              label="WhatsApp About This Category"
              variant="outline"
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-surface-alt">
            <Image
              src={category.image}
              alt={category.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <SampleNoticeBanner compact />

      {/* Product Listings */}
      <section aria-label={`${category.name} listings`} className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Available Listings ({products.length})
          </h2>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Categories</span>
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-border bg-surface p-10 text-center">
            <p className="font-display text-2xl font-semibold text-ink">
              Catalogue items pending confirmation
            </p>
            <p className="mx-auto mt-2 max-w-lg text-sm text-muted">
              Verified items for {category.name} are being prepared. You can
              still submit a bulk or custom enquiry for this category right now.
            </p>
            <Link
              href={`/enquiry?category=${encodeURIComponent(category.slug)}`}
              className="mt-5 inline-flex rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-contrast hover:bg-accent"
            >
              Send {category.name} Enquiry
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
