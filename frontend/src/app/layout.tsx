import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BUSINESS_CONFIG } from "@/config/business";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_CONFIG.siteUrl),
  title: {
    default: "NK Bag House | Bulk Bag Manufacturing & Leather Products",
    template: "%s | NK Bag House",
  },
  description:
    "NK Bag House supplies School Bags, Travel Bags, General Bags, and Leather Products (Bags, Wallets, Keychains, Card Holders, Belts) for bulk orders from 10 to 100,000 pieces.",
  openGraph: {
    title: "NK Bag House | Quality Bags. Affordable Prices. Built Around Your Needs.",
    description:
      "Bulk bag manufacturing and leather product supply for retailers, institutions, and corporate buyers — 10 to 100,000 pieces.",
    type: "website",
    siteName: "NK Bag House",
    images: [
      {
        url: "/images/hero-atelier.jpg",
        width: 1408,
        height: 768,
        alt: "NK Bag House curated showcase of school, travel, and leather bags",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-contrast"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
