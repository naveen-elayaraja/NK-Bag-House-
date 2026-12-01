import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Product } from "@/types/catalogue";
import { getCategoryBySlug } from "@/data/categories";
import { getAvailabilityLabel } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const category = getCategoryBySlug(product.category);
  const availability = getAvailabilityLabel(product.availabilityStatus);

  const badgeColors = {
    success: "bg-success-soft text-success border-success/20",
    warning: "bg-warning-soft text-warning border-warning/20",
    danger: "bg-danger-soft text-danger border-danger/20",
    neutral: "bg-surface-alt text-muted border-border",
  }[availability.tone];

  const detailUrl = `/products/${product.category}/${product.slug}`;
  const enquiryUrl = `/enquiry?product=${encodeURIComponent(product.slug)}&category=${encodeURIComponent(product.category)}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-surface transition-shadow duration-200 hover:shadow-lg">
      <Link
        href={detailUrl}
        className="relative aspect-[4/3] w-full overflow-hidden bg-surface-alt"
      >
        <Image
          src={product.images[0]?.src || "/images/cat-general-bags.jpg"}
          alt={product.images[0]?.alt || product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.isSample && (
            <span className="rounded-sm bg-primary/85 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-primary-contrast">
              Sample Preview
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              {category?.name || product.category}
            </span>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${badgeColors}`}
            >
              {availability.label}
            </span>
          </div>

          <h3 className="mt-2 font-display text-xl font-semibold text-ink leading-snug">
            <Link
              href={detailUrl}
              className="hover:text-accent transition-colors"
            >
              {product.name}
            </Link>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border/70 pt-4">
          <Link
            href={detailUrl}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          {availability.canEnquire ? (
            <Link
              href={enquiryUrl}
              className="ml-auto inline-flex items-center justify-center rounded-md bg-primary px-3.5 py-2 text-xs font-semibold tracking-wide text-primary-contrast transition-colors hover:bg-accent"
            >
              Enquire Now
            </Link>
          ) : (
            <span className="ml-auto text-xs font-medium text-muted">
              Currently Unavailable
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
