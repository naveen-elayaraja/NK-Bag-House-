"use client";

import React, { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { Product, ProductFamily, CategorySlug } from "@/types/catalogue";
import { CATEGORIES } from "@/data/categories";
import { ProductCard } from "@/components/products/ProductCard";

interface CatalogueExplorerProps {
  products: Product[];
  initialCategory?: CategorySlug | "all";
  initialFamily?: ProductFamily | "all";
}

export function CatalogueExplorer({
  products,
  initialCategory = "all",
  initialFamily = "all",
}: CatalogueExplorerProps) {
  const [selectedFamily, setSelectedFamily] = useState<ProductFamily | "all">(
    initialFamily
  );
  const [selectedCategory, setSelectedCategory] = useState<
    CategorySlug | "all"
  >(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);

  const visibleCategories = useMemo(() => {
    if (selectedFamily === "all") return CATEGORIES;
    return CATEGORIES.filter((cat) => cat.family === selectedFamily);
  }, [selectedFamily]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      if (selectedFamily !== "all" && product.family !== selectedFamily) {
        return false;
      }
      if (selectedCategory !== "all" && product.category !== selectedCategory) {
        return false;
      }
      if (
        availableOnly &&
        product.availabilityStatus !== "available" &&
        product.availabilityStatus !== "made-to-order"
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          product.name,
          product.shortDescription,
          product.material,
          product.category,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [products, selectedFamily, selectedCategory, searchQuery, availableOnly]);

  function handleFamilyChange(family: ProductFamily | "all") {
    setSelectedFamily(family);
    if (
      selectedCategory !== "all" &&
      family !== "all" &&
      !CATEGORIES.some(
        (c) => c.slug === selectedCategory && c.family === family
      )
    ) {
      setSelectedCategory("all");
    }
  }

  function resetFilters() {
    setSelectedFamily("all");
    setSelectedCategory("all");
    setSearchQuery("");
    setAvailableOnly(false);
  }

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="rounded-lg border border-border bg-surface p-4 sm:p-6 space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Family Tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by product family"
          >
            {[
              { id: "all", label: "All Product Families" },
              { id: "manufactured", label: "Manufactured Bags" },
              { id: "leather", label: "Leather Products" },
            ].map((item) => {
              const active = selectedFamily === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    handleFamilyChange(item.id as ProductFamily | "all")
                  }
                  aria-pressed={active}
                  className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-primary text-primary-contrast"
                      : "border border-border bg-background text-ink hover:bg-surface-alt"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <label htmlFor="catalogue-search" className="sr-only">
              Search products
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="catalogue-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bags, wallets, belts..."
              className="w-full rounded-md border border-border bg-background py-2.5 pl-9 pr-9 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-col gap-3 border-t border-border/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by product category"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              aria-pressed={selectedCategory === "all"}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === "all"
                  ? "bg-accent text-white"
                  : "border border-border bg-background text-ink hover:bg-surface-alt"
              }`}
            >
              All Categories
            </button>
            {visibleCategories.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  aria-pressed={active}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-accent text-white"
                      : "border border-border bg-background text-ink hover:bg-surface-alt"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          <label className="inline-flex shrink-0 items-center gap-2 text-xs font-medium text-ink cursor-pointer">
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(e) => setAvailableOnly(e.target.checked)}
              className="h-4 w-4 rounded border-border accent-accent"
            />
            <span>Enquirable items only</span>
          </label>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-sm text-muted">
        <p>
          Showing{" "}
          <span className="font-semibold text-ink">
            {filteredProducts.length}
          </span>{" "}
          {filteredProducts.length === 1 ? "item" : "items"}
        </p>
        {(selectedFamily !== "all" ||
          selectedCategory !== "all" ||
          searchQuery ||
          availableOnly) && (
          <button
            type="button"
            onClick={resetFilters}
            className="font-semibold text-accent hover:underline underline-offset-4"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-border bg-surface p-10 text-center">
          <p className="font-display text-2xl font-semibold text-ink">
            No matching products found
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Try clearing your filters or submit a Custom Manufacturing Enquiry if
            you have a specific bag or leather specification in mind.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-md border border-border bg-background px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface-alt"
            >
              Show All Products
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
