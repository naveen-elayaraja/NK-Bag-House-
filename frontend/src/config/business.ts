export const BUSINESS_CONFIG = {
  name: "NK Bag House",
  legalOwner: "S. Elayaraja, Advocate",
  tagline: "Quality Bags. Affordable Prices. Built Around Your Needs.",
  subHeadline: "Bulk Bag Manufacturing • Custom Orders • Reliable Supply",
  orderRange: "10 – 100,000 pieces",
  foundedYear: "2026",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://nk-bag-house.vercel.app",
  contact: {
    phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE?.trim() || "",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "",
    email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim() || "",
    address: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS?.trim() || "",
    hours: process.env.NEXT_PUBLIC_BUSINESS_HOURS?.trim() || "",
  },
} as const;

export function formatWhatsAppDigits(raw: string): string {
  return raw.replace(/[^\d]/g, "");
}

export function buildWhatsAppUrl(message: string): string | null {
  const digits = formatWhatsAppDigits(BUSINESS_CONFIG.contact.whatsappNumber);
  if (!digits) {
    return null;
  }
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function getProductWhatsAppMessage(productName?: string, categoryName?: string): string {
  if (productName) {
    return `Hello NK Bag House, I am interested in ${productName}${categoryName ? ` (${categoryName})` : ""}. I would like to know about availability and bulk pricing.`;
  }
  if (categoryName) {
    return `Hello NK Bag House, I am interested in your ${categoryName}. I would like to know about availability and bulk pricing.`;
  }
  return "Hello NK Bag House, I would like to enquire about bulk bag orders and product availability.";
}
