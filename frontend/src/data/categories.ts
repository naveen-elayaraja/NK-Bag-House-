import { CategoryInfo, CategorySlug } from "@/types/catalogue";

export const CATEGORIES: CategoryInfo[] = [
  // Manufactured Bag Categories
  {
    slug: "school-bags",
    name: "School Bags",
    family: "manufactured",
    familyLabel: "Manufactured Bags",
    shortDescription:
      "Structured everyday school backpacks and institutional bags tailored for durability and custom school branding.",
    heroDescription:
      "School bags designed for daily student use, institutional supply, and custom emblem or colour-way requirements.",
    image: "/images/cat-school-bags.jpg",
    imageAlt:
      "Sample studio preview of structured navy and charcoal school backpacks on a stone pedestal",
  },
  {
    slug: "travel-bags",
    name: "Travel Bags",
    family: "manufactured",
    familyLabel: "Manufactured Bags",
    shortDescription:
      "Weekend duffles, cabin packs, and structured travel luggage options suited for corporate gifting and retail supply.",
    heroDescription:
      "Travel bags and duffles built for organised storage, comfortable carry, and bulk corporate or retail orders.",
    image: "/images/cat-travel-bags.svg",
    imageAlt:
      "Sample studio illustration of a structured navy and cognac-trimmed travel duffle bag",
  },
  {
    slug: "general-bags",
    name: "General Bags",
    family: "manufactured",
    familyLabel: "Manufactured Bags",
    shortDescription:
      "Versatile office messengers, conference totes, and everyday utility bags adaptable to custom specifications.",
    heroDescription:
      "General-purpose totes, office carriers, and multi-use bags configurable for institutional, promotional, or wholesale needs.",
    image: "/images/cat-general-bags.jpg",
    imageAlt:
      "Sample studio preview of an olive-grey messenger bag and heavyweight canvas tote bag",
  },

  // Leather Product Categories
  {
    slug: "leather-bags",
    name: "Leather Bags",
    family: "leather",
    familyLabel: "Leather Products",
    shortDescription:
      "Structured satchels, executive briefcases, and leather carryalls available for bulk and gifting enquiries.",
    heroDescription:
      "Refined leather bags for executive use, retail assortments, and curated corporate gifting programmes.",
    image: "/images/cat-leather-bags.jpg",
    imageAlt:
      "Sample studio preview of a cognac leather briefcase satchel on a limestone plinth",
  },
  {
    slug: "leather-wallets",
    name: "Leather Wallets",
    family: "leather",
    familyLabel: "Leather Products",
    shortDescription:
      "Classic bifold and pocket leather wallets crafted for everyday carry, retail shelves, and boxed gifting.",
    heroDescription:
      "Stitched leather wallets offered across classic finishes for retail buyers and corporate gift sets.",
    image: "/images/cat-leather-wallets.svg",
    imageAlt:
      "Sample studio illustration of tan and espresso stitched bifold leather wallets",
  },
  {
    slug: "leather-keychains",
    name: "Leather Keychains",
    family: "leather",
    familyLabel: "Leather Products",
    shortDescription:
      "Stitched leather key fobs and metal-ring keychains suitable for retail accessories and branded merchandise.",
    heroDescription:
      "Compact leather keychains and fobs designed to complement gift hampers, hospitality branding, and retail lines.",
    image: "/images/cat-leather-keychains.jpg",
    imageAlt:
      "Sample studio preview of brushed brass and stitched leather keychains",
  },
  {
    slug: "leather-card-holders",
    name: "Leather Card Holders",
    family: "leather",
    familyLabel: "Leather Products",
    shortDescription:
      "Slim pocket card cases designed for minimalist daily organisation and custom corporate branding.",
    heroDescription:
      "Minimalist leather card holders suited for corporate onboarding kits, retail displays, and accessories buyers.",
    image: "/images/cat-leather-card-holders.jpg",
    imageAlt:
      "Sample studio preview of slim cognac and black leather card holders",
  },
  {
    slug: "leather-belts",
    name: "Leather Belts",
    family: "leather",
    familyLabel: "Leather Products",
    shortDescription:
      "Formal and smart-casual leather belts finished with clean hardware for retail and wholesale supply.",
    heroDescription:
      "Classic formal and casual leather belts available for wholesale orders and coordinated gift assortments.",
    image: "/images/cat-leather-belts.svg",
    imageAlt:
      "Sample studio illustration of coiled espresso and cognac leather belts with metal buckles",
  },
];

export const MANUFACTURED_CATEGORIES = CATEGORIES.filter(
  (c) => c.family === "manufactured"
);

export const LEATHER_CATEGORIES = CATEGORIES.filter(
  (c) => c.family === "leather"
);

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function isCategorySlug(slug: string): slug is CategorySlug {
  return CATEGORIES.some((c) => c.slug === slug);
}
