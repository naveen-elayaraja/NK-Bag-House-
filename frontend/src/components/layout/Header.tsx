"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import {
  LEATHER_CATEGORIES,
  MANUFACTURED_CATEGORIES,
} from "@/data/categories";

export function Header() {
  const pathname = usePathname();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [productsMenuOpenPath, setProductsMenuOpenPath] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const mobileOpen = mobileOpenPath === pathname;
  const productsMenuOpen = productsMenuOpenPath === pathname;

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProductsMenuOpenPath(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setProductsMenuOpenPath(null);
        setMobileOpenPath(null);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-md">
      {/* Top subtle business bar */}
      <div className="bg-primary text-primary-contrast text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <p className="tracking-wide text-primary-contrast/85">
            Bulk Orders: <span className="font-medium text-primary-contrast">10 – 100,000 pieces</span>
            <span className="hidden sm:inline"> • School, Travel, General &amp; Leather Ranges</span>
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/enquiry?mode=custom"
              className="hidden sm:inline-flex items-center gap-1 text-primary-contrast/90 hover:text-primary-contrast underline-offset-4 hover:underline"
            >
              Custom Manufacturing
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 font-medium text-primary-contrast hover:opacity-85"
            >
              WhatsApp &amp; Contact
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
          aria-label="NK Bag House Home"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={`text-sm font-medium tracking-wide transition-colors ${
              pathname === "/"
                ? "text-accent"
                : "text-ink hover:text-accent"
            }`}
          >
            Home
          </Link>

          {/* Accessible Click/Keyboard Products Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={productsMenuOpen}
              aria-controls="desktop-products-menu"
              onClick={() =>
                setProductsMenuOpenPath((prev) =>
                  prev === pathname ? null : pathname
                )
              }
              className={`inline-flex items-center gap-1.5 text-sm font-medium tracking-wide transition-colors ${
                isActive("/products")
                  ? "text-accent"
                  : "text-ink hover:text-accent"
              }`}
            >
              <span>Products</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  productsMenuOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {productsMenuOpen && (
              <div
                id="desktop-products-menu"
                role="region"
                aria-label="Product categories"
                className="absolute left-1/2 top-full mt-4 w-[540px] -translate-x-1/2 rounded-lg border border-border bg-surface p-6 shadow-xl"
              >
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                      Manufactured Bags
                    </p>
                    <ul className="mt-3 space-y-2">
                      {MANUFACTURED_CATEGORIES.map((cat) => (
                        <li key={cat.slug}>
                          <Link
                            href={`/products/${cat.slug}`}
                            className="block rounded-md px-2.5 py-2 text-sm text-ink hover:bg-surface-alt transition-colors"
                          >
                            <span className="font-medium block">{cat.name}</span>
                            <span className="text-xs text-muted line-clamp-1">
                              {cat.shortDescription}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                      Leather Products
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {LEATHER_CATEGORIES.map((cat) => (
                        <li key={cat.slug}>
                          <Link
                            href={`/products/${cat.slug}`}
                            className="block rounded-md px-2.5 py-1.5 text-sm font-medium text-ink hover:bg-surface-alt transition-colors"
                          >
                            {cat.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <Link
                    href="/products"
                    className="text-sm font-semibold text-primary hover:text-accent"
                  >
                    Browse Full Catalogue &rarr;
                  </Link>
                  <Link
                    href="/enquiry?mode=custom"
                    className="text-xs font-medium text-muted hover:text-ink"
                  >
                    Need custom specs?
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/about"
            aria-current={isActive("/about") ? "page" : undefined}
            className={`text-sm font-medium tracking-wide transition-colors ${
              isActive("/about") ? "text-accent" : "text-ink hover:text-accent"
            }`}
          >
            About Us
          </Link>

          <Link
            href="/contact"
            aria-current={isActive("/contact") ? "page" : undefined}
            className={`text-sm font-medium tracking-wide transition-colors ${
              isActive("/contact") ? "text-accent" : "text-ink hover:text-accent"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop Primary CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/enquiry"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold tracking-wide text-primary-contrast transition-colors hover:bg-accent"
          >
            Request a Quote
          </Link>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() =>
              setMobileOpenPath((prev) =>
                prev === pathname ? null : pathname
              )
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-ink lg:hidden hover:bg-surface-alt"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border bg-surface px-4 py-5 lg:hidden"
        >
          <div className="space-y-4">
            <div className="flex flex-col space-y-1">
              <Link
                href="/"
                className="rounded-md px-3 py-2.5 text-base font-medium text-ink hover:bg-surface-alt"
              >
                Home
              </Link>
              <Link
                href="/products"
                className="rounded-md px-3 py-2.5 text-base font-medium text-ink hover:bg-surface-alt"
              >
                All Products
              </Link>
              <Link
                href="/about"
                className="rounded-md px-3 py-2.5 text-base font-medium text-ink hover:bg-surface-alt"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="rounded-md px-3 py-2.5 text-base font-medium text-ink hover:bg-surface-alt"
              >
                Contact
              </Link>
            </div>

            <div className="border-t border-border pt-4">
              <p className="px-3 text-xs font-semibold uppercase tracking-wider text-accent">
                Manufactured Bags
              </p>
              <div className="mt-2 grid grid-cols-1 gap-1">
                {MANUFACTURED_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/products/${cat.slug}`}
                    className="rounded-md px-3 py-2 text-sm text-ink hover:bg-surface-alt"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <p className="px-3 text-xs font-semibold uppercase tracking-wider text-accent">
                Leather Products
              </p>
              <div className="mt-2 grid grid-cols-2 gap-1">
                {LEATHER_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/products/${cat.slug}`}
                    className="rounded-md px-3 py-2 text-sm text-ink hover:bg-surface-alt"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-4 flex flex-col gap-2.5">
              <Link
                href="/enquiry"
                className="inline-flex w-full items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-contrast"
              >
                Request a Quote
              </Link>
              <Link
                href="/enquiry?mode=custom"
                className="inline-flex w-full items-center justify-center rounded-md border border-border bg-surface-alt px-5 py-2.5 text-sm font-medium text-ink"
              >
                Custom Manufacturing Enquiry
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
