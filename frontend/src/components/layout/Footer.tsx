import React from "react";
import Link from "next/link";
import { MessageCircle, Mail, Phone, MapPin } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { BUSINESS_CONFIG, buildWhatsAppUrl, getProductWhatsAppMessage } from "@/config/business";
import {
  LEATHER_CATEGORIES,
  MANUFACTURED_CATEGORIES,
} from "@/data/categories";

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(getProductWhatsAppMessage());
  const { phone, email, address } = BUSINESS_CONFIG.contact;

  return (
    <footer className="border-t border-border bg-primary text-primary-contrast">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo inverted />
            <p className="text-sm leading-relaxed text-primary-contrast/80">
              Bulk bag manufacturing and leather product supply for retailers,
              institutions, and corporate buyers — supporting orders from{" "}
              <span className="font-medium text-primary-contrast">
                {BUSINESS_CONFIG.orderRange}
              </span>
              .
            </p>
            <p className="text-xs text-primary-contrast/65">
              Owner: {BUSINESS_CONFIG.legalOwner}
            </p>
          </div>

          {/* Manufactured Bags */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D49B6A]">
              Manufactured Bags
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {MANUFACTURED_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products/${cat.slug}`}
                    className="text-primary-contrast/80 hover:text-primary-contrast transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-primary-contrast/10">
                <Link
                  href="/enquiry?mode=custom"
                  className="text-primary-contrast/90 hover:text-[#D49B6A] transition-colors font-medium"
                >
                  Custom Manufacturing
                </Link>
              </li>
            </ul>
          </div>

          {/* Leather Products */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D49B6A]">
              Leather Products
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {LEATHER_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products/${cat.slug}`}
                    className="text-primary-contrast/80 hover:text-primary-contrast transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation & Contact */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D49B6A]">
              Connect &amp; Information
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-contrast/80">
              <li>
                <Link href="/about" className="hover:text-primary-contrast">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/enquiry" className="hover:text-primary-contrast">
                  Request a Bulk Quote
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary-contrast">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-primary-contrast"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>

            <div className="mt-6 space-y-2 text-xs text-primary-contrast/75">
              {phone ? (
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#D49B6A]" aria-hidden="true" />
                  <a href={`tel:${phone}`} className="hover:text-primary-contrast">
                    {phone}
                  </a>
                </p>
              ) : null}
              {email ? (
                <p className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#D49B6A]" aria-hidden="true" />
                  <a href={`mailto:${email}`} className="hover:text-primary-contrast">
                    {email}
                  </a>
                </p>
              ) : null}
              {address ? (
                <p className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#D49B6A]" aria-hidden="true" />
                  <span>{address}</span>
                </p>
              ) : null}

              <div className="pt-2">
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-primary-contrast/25 bg-primary-contrast/10 px-3.5 py-2 text-xs font-semibold text-primary-contrast hover:bg-primary-contrast/20 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                    WhatsApp Enquiry
                  </a>
                ) : (
                  <Link
                    href="/contact#whatsapp-channel"
                    className="inline-flex items-center gap-2 rounded-md border border-primary-contrast/25 bg-primary-contrast/10 px-3.5 py-2 text-xs font-medium text-primary-contrast/90 hover:bg-primary-contrast/20 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D49B6A]" aria-hidden="true" />
                    Direct Contact &amp; WhatsApp
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-primary-contrast/15 pt-8 text-xs text-primary-contrast/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {BUSINESS_CONFIG.foundedYear} {BUSINESS_CONFIG.name}. All
            rights reserved.
          </p>
          <p>
            Sample catalogue previews shown during pre-launch review until final
            product inventory is approved.
          </p>
        </div>
      </div>
    </footer>
  );
}
