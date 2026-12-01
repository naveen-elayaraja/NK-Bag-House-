import React from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_CONFIG, buildWhatsAppUrl, getProductWhatsAppMessage } from "@/config/business";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact NK Bag House for bulk bag manufacturing enquiries, product availability, and custom manufacturing quotations.",
};

export default function ContactPage() {
  const { phone, whatsappNumber, email, address, hours } =
    BUSINESS_CONFIG.contact;
  const whatsappUrl = buildWhatsAppUrl(getProductWhatsAppMessage());

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="border-b border-border pb-8 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Get In Touch
        </p>
        <h1 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
          Contact NK Bag House
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Reach out with questions about our bag range, custom manufacturing
          capabilities, or bulk order requirements.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Contact Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-lg border border-border bg-surface p-6 sm:p-7 space-y-5">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">
                {BUSINESS_CONFIG.name}
              </h2>
              <p className="mt-1 text-xs text-muted">
                Owner: {BUSINESS_CONFIG.legalOwner}
              </p>
            </div>

            <dl className="space-y-4 border-t border-border pt-5 text-sm">
              <div className="flex items-start gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 mt-1 text-accent"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Phone Number
                  </dt>
                  <dd className="mt-0.5 text-ink">
                    {phone ? (
                      <a href={`tel:${phone}`} className="hover:text-accent">
                        {phone}
                      </a>
                    ) : (
                      <span className="text-muted">
                        Pending approved business phone configuration
                      </span>
                    )}
                  </dd>
                </div>
              </div>

              <div id="whatsapp-channel" className="flex items-start gap-3">
                <MessageCircle
                  className="h-4 w-4 shrink-0 mt-1 text-[#1B6B4A]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    WhatsApp Business
                  </dt>
                  <dd className="mt-0.5 text-ink">
                    {whatsappNumber && whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#1B6B4A] hover:underline"
                      >
                        {whatsappNumber} &mdash; Start WhatsApp Chat
                      </a>
                    ) : (
                      <span className="text-muted">
                        Pending approved business WhatsApp number (use the
                        contact form meanwhile)
                      </span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 mt-1 text-accent"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Business Email
                  </dt>
                  <dd className="mt-0.5 text-ink">
                    {email ? (
                      <a href={`mailto:${email}`} className="hover:text-accent">
                        {email}
                      </a>
                    ) : (
                      <span className="text-muted">
                        Pending approved business email configuration
                      </span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  className="h-4 w-4 shrink-0 mt-1 text-accent"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Business Address
                  </dt>
                  <dd className="mt-0.5 text-ink">
                    {address || (
                      <span className="text-muted">
                        To be published upon business approval
                      </span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="h-4 w-4 shrink-0 mt-1 text-accent"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Operating Hours
                  </dt>
                  <dd className="mt-0.5 text-ink">
                    {hours || (
                      <span className="text-muted">
                        To be confirmed by business
                      </span>
                    )}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
