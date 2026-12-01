import { z } from "zod";
import { CATEGORIES } from "@/data/categories";

const VALID_CATEGORIES = CATEGORIES.map((c) => c.slug) as [string, ...string[]];

const mobileRegex = /^[+\d][\d\s\-()]{7,18}\d$/;

export const bulkEnquirySchema = z.object({
  mode: z.literal("bulk"),
  customerName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be under 120 characters."),
  mobileNumber: z
    .string()
    .trim()
    .regex(
      mobileRegex,
      "Please enter a valid mobile or phone number (8–20 digits)."
    ),
  category: z.enum(VALID_CATEGORIES, {
    error: "Please select a product category.",
  }),
  quantity: z.coerce
    .number({ error: "Please enter a valid numeric quantity." })
    .int("Quantity must be a whole number.")
    .min(1, "Quantity must be at least 1 piece.")
    .max(1000000, "Please enter a valid quantity up to 1,000,000."),
  requirementDescription: z
    .string()
    .trim()
    .min(10, "Please describe your requirement in at least 10 characters.")
    .max(2000, "Requirement description must be under 2,000 characters."),
  businessName: z.string().trim().max(160).optional().default(""),
  email: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      "Please enter a valid email address."
    )
    .optional()
    .default(""),
  deliveryCity: z.string().trim().max(120).optional().default(""),
  preferredMaterial: z.string().trim().max(160).optional().default(""),
  customisationRequirements: z.string().trim().max(1000).optional().default(""),
  selectedProductSlug: z.string().trim().max(140).optional().default(""),
  selectedProductName: z.string().trim().max(180).optional().default(""),
  website: z.string().max(0).optional().default(""),
});

export const customEnquirySchema = z.object({
  mode: z.literal("custom"),
  customerName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be under 120 characters."),
  mobileNumber: z
    .string()
    .trim()
    .regex(
      mobileRegex,
      "Please enter a valid mobile or phone number (8–20 digits)."
    ),
  bagType: z
    .string()
    .trim()
    .min(2, "Please specify the type of bag required.")
    .max(160, "Bag type must be under 160 characters."),
  intendedUsage: z
    .string()
    .trim()
    .min(3, "Please describe the intended usage.")
    .max(240, "Intended usage must be under 240 characters."),
  approximateQuantity: z.coerce
    .number({ error: "Please enter a valid approximate quantity." })
    .int("Quantity must be a whole number.")
    .min(1, "Quantity must be at least 1 piece.")
    .max(1000000, "Please enter a valid quantity up to 1,000,000."),
  requirementDescription: z
    .string()
    .trim()
    .min(10, "Please describe your special requirements (at least 10 characters).")
    .max(2000, "Description must be under 2,000 characters."),
  businessName: z.string().trim().max(160).optional().default(""),
  email: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      "Please enter a valid email address."
    )
    .optional()
    .default(""),
  preferredMaterial: z.string().trim().max(160).optional().default(""),
  colourPreferences: z.string().trim().max(160).optional().default(""),
  dimensions: z.string().trim().max(160).optional().default(""),
  brandingRequirements: z.string().trim().max(400).optional().default(""),
  website: z.string().max(0).optional().default(""),
});

export const enquiryPayloadSchema = z.discriminatedUnion("mode", [
  bulkEnquirySchema,
  customEnquirySchema,
]);

export const contactPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(120),
  mobileNumber: z
    .string()
    .trim()
    .regex(
      mobileRegex,
      "Please enter a valid mobile or phone number (8–20 digits)."
    ),
  email: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      "Please enter a valid email address."
    )
    .optional()
    .default(""),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject.")
    .max(180),
  message: z
    .string()
    .trim()
    .min(10, "Please enter your message (at least 10 characters).")
    .max(2000),
  website: z.string().max(0).optional().default(""),
});

export type BulkEnquiryInput = z.infer<typeof bulkEnquirySchema>;
export type CustomEnquiryInput = z.infer<typeof customEnquirySchema>;
export type EnquiryInput = z.infer<typeof enquiryPayloadSchema>;
export type ContactInput = z.infer<typeof contactPayloadSchema>;
