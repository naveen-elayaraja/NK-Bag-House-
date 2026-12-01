import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CategoryInfo } from "@/types/catalogue";

interface CategoryCardProps {
  category: CategoryInfo;
  compact?: boolean;
}

export function CategoryCard({ category, compact = false }: CategoryCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-surface transition-shadow duration-200 hover:shadow-lg">
      <Link
        href={`/products/${category.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-surface-alt"
      >
        <Image
          src={category.image}
          alt={category.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-sm bg-surface/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur-xs">
          {category.familyLabel}
        </span>
      </Link>

      <div className={`flex flex-1 flex-col justify-between ${compact ? "p-4" : "p-5"}`}>
        <div>
          <h3 className="font-display text-xl font-semibold text-ink">
            <Link
              href={`/products/${category.slug}`}
              className="hover:text-accent transition-colors"
            >
              {category.name}
            </Link>
          </h3>
          {!compact && (
            <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-2">
              {category.shortDescription}
            </p>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-border/70">
          <Link
            href={`/products/${category.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent transition-colors"
          >
            <span>View Products</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
