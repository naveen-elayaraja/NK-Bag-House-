import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, getProductWhatsAppMessage } from "@/config/business";

interface WhatsAppButtonProps {
  productName?: string;
  categoryName?: string;
  label?: string;
  variant?: "primary" | "outline" | "subtle";
  className?: string;
}

export function WhatsAppButton({
  productName,
  categoryName,
  label = "Enquire on WhatsApp",
  variant = "outline",
  className = "",
}: WhatsAppButtonProps) {
  const message = getProductWhatsAppMessage(productName, categoryName);
  const href = buildWhatsAppUrl(message);

  const variantClasses = {
    primary:
      "bg-[#1B6B4A] text-white hover:bg-[#15573C] border border-[#1B6B4A]",
    outline:
      "border border-[#1B6B4A]/40 bg-surface text-[#1B6B4A] hover:bg-[#E7F4EE]",
    subtle:
      "text-[#1B6B4A] hover:underline underline-offset-4 px-0 py-1",
  }[variant];

  const baseClasses =
    variant === "subtle"
      ? `inline-flex items-center gap-2 text-sm font-semibold ${variantClasses} ${className}`
      : `inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${variantClasses} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClasses}
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <Link
      href={`/enquiry?${new URLSearchParams({
        ...(productName ? { productName } : {}),
        ...(categoryName ? { note: `WhatsApp follow-up requested for ${categoryName}` } : {}),
      }).toString()}`}
      className={baseClasses}
      title="Official business WhatsApp number will be linked once approved"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}
