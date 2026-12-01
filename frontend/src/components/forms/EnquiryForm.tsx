"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Loader2, PackageCheck, Sliders } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { getProductBySlug } from "@/data/products";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

interface EnquiryFormProps {
  initialMode?: "bulk" | "custom";
  initialProductSlug?: string;
  initialProductName?: string;
  initialCategory?: string;
  initialNote?: string;
}

interface FieldErrors {
  [key: string]: string | undefined;
}

export function EnquiryForm({
  initialMode = "bulk",
  initialProductSlug = "",
  initialProductName = "",
  initialCategory = "",
  initialNote = "",
}: EnquiryFormProps) {
  const matchedProduct = initialProductSlug
    ? getProductBySlug(initialProductSlug)
    : undefined;

  const resolvedProductName =
    matchedProduct?.name || initialProductName || "";
  const resolvedCategory =
    matchedProduct?.category ||
    (CATEGORIES.some((c) => c.slug === initialCategory)
      ? initialCategory
      : "school-bags");

  const [mode, setMode] = useState<"bulk" | "custom">(initialMode);

  // Shared fields
  const [customerName, setCustomerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [preferredMaterial, setPreferredMaterial] = useState("");
  const [requirementDescription, setRequirementDescription] = useState(
    initialNote
      ? initialNote
      : resolvedProductName
        ? `Interested in bulk enquiry for: ${resolvedProductName}.`
        : ""
  );
  const [honeypot, setHoneypot] = useState("");

  // Bulk-specific fields
  const [category, setCategory] = useState(resolvedCategory);
  const [quantity, setQuantity] = useState("100");
  const [deliveryCity, setDeliveryCity] = useState("");
  const [customisationRequirements, setCustomisationRequirements] =
    useState("");
  const [selectedProductSlug, setSelectedProductSlug] = useState(
    matchedProduct?.slug || initialProductSlug
  );
  const [selectedProductName, setSelectedProductName] =
    useState(resolvedProductName);

  // Custom-specific fields
  const [bagType, setBagType] = useState("");
  const [intendedUsage, setIntendedUsage] = useState("");
  const [approximateQuantity, setApproximateQuantity] = useState("250");
  const [colourPreferences, setColourPreferences] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [brandingRequirements, setBrandingRequirements] = useState("");

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const [successData, setSuccessData] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const selectedCategoryObj = CATEGORIES.find((c) => c.slug === category);

  function clearSelectedProduct() {
    setSelectedProductSlug("");
    setSelectedProductName("");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    setFieldErrors({});
    setServerError("");

    const payload =
      mode === "bulk"
        ? {
            mode: "bulk" as const,
            customerName,
            mobileNumber,
            category,
            quantity: Number(quantity),
            requirementDescription,
            businessName,
            email,
            deliveryCity,
            preferredMaterial,
            customisationRequirements,
            selectedProductSlug,
            selectedProductName,
            website: honeypot,
          }
        : {
            mode: "custom" as const,
            customerName,
            mobileNumber,
            bagType,
            intendedUsage,
            approximateQuantity: Number(approximateQuantity),
            requirementDescription,
            businessName,
            email,
            preferredMaterial,
            colourPreferences,
            dimensions,
            brandingRequirements,
            website: honeypot,
          };

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(
          data?.message ||
            "Please check the highlighted fields and try submitting again."
        );
        return;
      }

      setSuccessData({
        referenceId: data.referenceId,
        message: data.message,
      });
    } catch {
      setServerError(
        "Unable to reach the server right now. Your details have been kept intact—please try again or connect via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (successData) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-lg border border-success/30 bg-surface p-8 sm:p-10 shadow-sm"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-success-soft text-success">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-success">
              Enquiry Confirmed • Ref: {successData.referenceId}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
              Enquiry Received
            </h2>
            <p className="text-base leading-relaxed text-ink">
              {successData.message}
            </p>
            <p className="text-sm text-muted">
              Note: This enquiry is a quotation and requirement request—not a
              confirmed order or online payment.
            </p>
            <div className="pt-4 flex flex-wrap gap-3">
              <WhatsAppButton
                productName={selectedProductName || bagType || undefined}
                categoryName={selectedCategoryObj?.name}
                label="Share Details on WhatsApp"
                variant="primary"
              />
              <button
                type="button"
                onClick={() => {
                  setSuccessData(null);
                  setRequirementDescription("");
                  setCustomisationRequirements("");
                  setBrandingRequirements("");
                }}
                className="rounded-md border border-border bg-background px-4 py-2.5 text-sm font-semibold text-ink hover:bg-surface-alt"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-surface p-6 sm:p-8 shadow-sm">
      {/* Mode Switcher */}
      <div
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 mb-7 border-b border-border pb-6"
        role="tablist"
        aria-label="Enquiry type"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "bulk"}
          onClick={() => {
            setMode("bulk");
            setFieldErrors({});
            setServerError("");
          }}
          className={`flex items-start gap-3 rounded-lg border p-4 text-left transition-colors ${
            mode === "bulk"
              ? "border-primary bg-primary text-primary-contrast"
              : "border-border bg-background text-ink hover:bg-surface-alt"
          }`}
        >
          <PackageCheck className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <span className="block text-sm font-semibold">
              Bulk Product Enquiry
            </span>
            <span
              className={`mt-1 block text-xs ${
                mode === "bulk" ? "text-primary-contrast/80" : "text-muted"
              }`}
            >
              Enquire about School, Travel, General, or Leather product lines
            </span>
          </div>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === "custom"}
          onClick={() => {
            setMode("custom");
            setFieldErrors({});
            setServerError("");
          }}
          className={`flex items-start gap-3 rounded-lg border p-4 text-left transition-colors ${
            mode === "custom"
              ? "border-primary bg-primary text-primary-contrast"
              : "border-border bg-background text-ink hover:bg-surface-alt"
          }`}
        >
          <Sliders className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <span className="block text-sm font-semibold">
              Custom Manufacturing Enquiry
            </span>
            <span
              className={`mt-1 block text-xs ${
                mode === "custom" ? "text-primary-contrast/80" : "text-muted"
              }`}
            >
              Specify custom dimensions, materials, branding, or new designs
            </span>
          </div>
        </button>
      </div>

      {/* Selected Product Context Pill */}
      {mode === "bulk" && selectedProductName && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-md border border-accent/30 bg-accent-soft/60 px-4 py-3 text-sm">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-accent block">
              Selected Product
            </span>
            <span className="font-semibold text-ink">
              {selectedProductName}
            </span>
          </div>
          <button
            type="button"
            onClick={clearSelectedProduct}
            className="text-xs font-medium text-muted hover:text-ink underline underline-offset-4"
          >
            Change / Clear product
          </button>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-md border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Anti-spam Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website-field">Website</label>
          <input
            id="website-field"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* Contact Details Section */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            1. Your Contact Information
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="customerName"
                className="block text-sm font-medium text-ink"
              >
                Customer Name <span className="text-danger">*</span>
              </label>
              <input
                id="customerName"
                name="customerName"
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                aria-invalid={Boolean(fieldErrors.customerName)}
                placeholder="e.g., Ramesh Kumar"
                className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
              />
              {fieldErrors.customerName && (
                <p className="mt-1 text-xs text-danger">
                  {fieldErrors.customerName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="mobileNumber"
                className="block text-sm font-medium text-ink"
              >
                Mobile Number <span className="text-danger">*</span>
              </label>
              <input
                id="mobileNumber"
                name="mobileNumber"
                type="tel"
                required
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                aria-invalid={Boolean(fieldErrors.mobileNumber)}
                placeholder="e.g., +91 98XXXXXXXX"
                className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
              />
              {fieldErrors.mobileNumber && (
                <p className="mt-1 text-xs text-danger">
                  {fieldErrors.mobileNumber}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="businessName"
                className="block text-sm font-medium text-ink"
              >
                Business / Organisation Name{" "}
                <span className="text-xs text-muted font-normal">(Optional)</span>
              </label>
              <input
                id="businessName"
                name="businessName"
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="School, company, or store name"
                className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-ink"
              >
                Email Address{" "}
                <span className="text-xs text-muted font-normal">(Optional)</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(fieldErrors.email)}
                placeholder="name@company.com"
                className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
              />
              {fieldErrors.email && (
                <p className="mt-1 text-xs text-danger">{fieldErrors.email}</p>
              )}
            </div>
          </div>
        </div>

        {/* Mode-specific Requirements */}
        <div className="border-t border-border pt-6">
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            2. {mode === "bulk" ? "Order & Product Requirements" : "Custom Specifications"}
          </h3>

          {mode === "bulk" ? (
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="category"
                  className="block text-sm font-medium text-ink"
                >
                  Product Category <span className="text-danger">*</span>
                </label>
                <select
                  id="category"
                  name="category"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                >
                  <optgroup label="Manufactured Bag Categories">
                    {CATEGORIES.filter((c) => c.family === "manufactured").map(
                      (c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      )
                    )}
                  </optgroup>
                  <optgroup label="Leather Products">
                    {CATEGORIES.filter((c) => c.family === "leather").map(
                      (c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      )
                    )}
                  </optgroup>
                </select>
                {fieldErrors.category && (
                  <p className="mt-1 text-xs text-danger">
                    {fieldErrors.category}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quantity"
                  className="block text-sm font-medium text-ink"
                >
                  Quantity Required (pieces){" "}
                  <span className="text-danger">*</span>
                </label>
                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min={1}
                  max={1000000}
                  required
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.quantity)}
                  placeholder="Typical range: 10 – 100,000"
                  className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                />
                {fieldErrors.quantity && (
                  <p className="mt-1 text-xs text-danger">
                    {fieldErrors.quantity}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="deliveryCity"
                  className="block text-sm font-medium text-ink"
                >
                  Location / Delivery City{" "}
                  <span className="text-xs text-muted font-normal">(Optional)</span>
                </label>
                <input
                  id="deliveryCity"
                  name="deliveryCity"
                  type="text"
                  value={deliveryCity}
                  onChange={(e) => setDeliveryCity(e.target.value)}
                  placeholder="e.g., Chennai, Bengaluru, Mumbai"
                  className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="preferredMaterial"
                  className="block text-sm font-medium text-ink"
                >
                  Preferred Material{" "}
                  <span className="text-xs text-muted font-normal">(Optional)</span>
                </label>
                <input
                  id="preferredMaterial"
                  name="preferredMaterial"
                  type="text"
                  value={preferredMaterial}
                  onChange={(e) => setPreferredMaterial(e.target.value)}
                  placeholder="e.g., Canvas, Polyester, Leather, Not sure"
                  className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="customisationRequirements"
                  className="block text-sm font-medium text-ink"
                >
                  Customisation Requirements{" "}
                  <span className="text-xs text-muted font-normal">(Optional)</span>
                </label>
                <input
                  id="customisationRequirements"
                  name="customisationRequirements"
                  type="text"
                  value={customisationRequirements}
                  onChange={(e) => setCustomisationRequirements(e.target.value)}
                  placeholder="Logo printing, embroidery, custom colours, gift boxing, etc."
                  className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
              </div>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="bagType"
                  className="block text-sm font-medium text-ink"
                >
                  Type of Bag Required <span className="text-danger">*</span>
                </label>
                <input
                  id="bagType"
                  name="bagType"
                  type="text"
                  required
                  value={bagType}
                  onChange={(e) => setBagType(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.bagType)}
                  placeholder="e.g., Custom School Backpack, Corporate Duffle"
                  className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
                {fieldErrors.bagType && (
                  <p className="mt-1 text-xs text-danger">
                    {fieldErrors.bagType}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="intendedUsage"
                  className="block text-sm font-medium text-ink"
                >
                  Intended Usage <span className="text-danger">*</span>
                </label>
                <input
                  id="intendedUsage"
                  name="intendedUsage"
                  type="text"
                  required
                  value={intendedUsage}
                  onChange={(e) => setIntendedUsage(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.intendedUsage)}
                  placeholder="e.g., School uniform kit, event kit, retail shelf"
                  className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
                {fieldErrors.intendedUsage && (
                  <p className="mt-1 text-xs text-danger">
                    {fieldErrors.intendedUsage}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="approximateQuantity"
                  className="block text-sm font-medium text-ink"
                >
                  Approximate Quantity (pieces){" "}
                  <span className="text-danger">*</span>
                </label>
                <input
                  id="approximateQuantity"
                  name="approximateQuantity"
                  type="number"
                  min={1}
                  max={1000000}
                  required
                  value={approximateQuantity}
                  onChange={(e) => setApproximateQuantity(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.approximateQuantity)}
                  className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                />
                {fieldErrors.approximateQuantity && (
                  <p className="mt-1 text-xs text-danger">
                    {fieldErrors.approximateQuantity}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="customMaterial"
                  className="block text-sm font-medium text-ink"
                >
                  Preferred Material{" "}
                  <span className="text-xs text-muted font-normal">(Optional)</span>
                </label>
                <input
                  id="customMaterial"
                  name="preferredMaterial"
                  type="text"
                  value={preferredMaterial}
                  onChange={(e) => setPreferredMaterial(e.target.value)}
                  placeholder="e.g., Heavyweight nylon, canvas, leather"
                  className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="colourPreferences"
                  className="block text-sm font-medium text-ink"
                >
                  Colour Preferences{" "}
                  <span className="text-xs text-muted font-normal">(Optional)</span>
                </label>
                <input
                  id="colourPreferences"
                  name="colourPreferences"
                  type="text"
                  value={colourPreferences}
                  onChange={(e) => setColourPreferences(e.target.value)}
                  placeholder="e.g., Navy with tan trim, school colours"
                  className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="dimensions"
                  className="block text-sm font-medium text-ink"
                >
                  Target Dimensions{" "}
                  <span className="text-xs text-muted font-normal">(Optional)</span>
                </label>
                <input
                  id="dimensions"
                  name="dimensions"
                  type="text"
                  value={dimensions}
                  onChange={(e) => setDimensions(e.target.value)}
                  placeholder="e.g., 18 x 12 x 6 inches or laptop size"
                  className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="brandingRequirements"
                  className="block text-sm font-medium text-ink"
                >
                  Printing or Branding Requirements{" "}
                  <span className="text-xs text-muted font-normal">(Optional)</span>
                </label>
                <input
                  id="brandingRequirements"
                  name="brandingRequirements"
                  type="text"
                  value={brandingRequirements}
                  onChange={(e) => setBrandingRequirements(e.target.value)}
                  placeholder="Screen print, woven label, embroidery, metal tag, etc."
                  className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Requirement Description */}
          <div className="mt-5">
            <label
              htmlFor="requirementDescription"
              className="block text-sm font-medium text-ink"
            >
              Requirement Description <span className="text-danger">*</span>
            </label>
            <textarea
              id="requirementDescription"
              name="requirementDescription"
              rows={4}
              required
              value={requirementDescription}
              onChange={(e) => setRequirementDescription(e.target.value)}
              aria-invalid={Boolean(fieldErrors.requirementDescription)}
              placeholder="Share target budget range, compartment expectations, timeline, or any special packing instructions..."
              className="mt-1.5 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
            />
            {fieldErrors.requirementDescription && (
              <p className="mt-1 text-xs text-danger">
                {fieldErrors.requirementDescription}
              </p>
            )}
          </div>

          {/* Reference Image Note (FR-05 compliance until managed upload storage is enabled) */}
          <div className="mt-4 rounded-md border border-border bg-surface-alt/60 px-4 py-3 text-xs text-muted">
            Need to share a reference photo, sketch, or logo artwork? Once you
            submit this form, our team will coordinate via WhatsApp or email so
            you can share files directly.
          </div>
        </div>

        {/* Submit & WhatsApp Actions */}
        <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold tracking-wide text-primary-contrast transition-colors hover:bg-accent disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting && (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            )}
            <span>{submitting ? "Submitting Enquiry..." : "Submit Enquiry"}</span>
          </button>

          <WhatsAppButton
            productName={selectedProductName || bagType || undefined}
            categoryName={selectedCategoryObj?.name}
            label="Or Enquire via WhatsApp"
            variant="outline"
          />
        </div>
      </form>
    </div>
  );
}
