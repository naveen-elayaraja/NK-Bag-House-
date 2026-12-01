import {
  AvailabilityStatus,
  CategorySlug,
  Product,
  SupplyStatus,
} from "@/types/catalogue";

/**
 * Sample development catalogue strictly marked `isSample: true`.
 * Per SRS Section 9 & Section 15:
 * - No real NK Bag House specifications, pricing, or certifications are invented.
 * - Manufactured vs. leather supply statuses are kept transparent and pending verification.
 * - Replace these records with verified product data and approved photography before production launch.
 */
export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "nbh-sample-sch-01",
    slug: "sample-heritage-campus-backpack",
    name: "Heritage Campus School Backpack (Sample)",
    category: "school-bags",
    family: "manufactured",
    shortDescription:
      "Sample structured twin-compartment school backpack layout prepared for institutional and retail bulk enquiries.",
    description:
      "Illustrative school bag listing demonstrating the layout for NK Bag House's school bag range. Final fabric GSM, compartment dimensions, strap padding, and school crest embroidery or screen-printing options are confirmed directly against customer order quantities.",
    images: [
      {
        src: "/images/cat-school-bags.jpg",
        alt: "Sample preview of structured navy and charcoal school backpacks",
        caption: "Sample Studio Preview — Replace with approved product photography",
      },
      {
        src: "/images/hero-atelier.jpg",
        alt: "Sample editorial display showing structured navy backpack alongside travel bag",
        caption: "Sample Range Overview — Pending final catalogue shoot",
      },
    ],
    colors: ["Navy Blue (Sample)", "Charcoal Grey (Sample)", "Custom Shade on Order"],
    variations: ["Standard Primary Size", "Senior Secondary Size"],
    material: "Pending verification (e.g., Polyester / Nylon canvas options)",
    dimensions: "To confirm per final pattern",
    customisationOptions: [
      "School logo embroidery or print (subject to order quantity)",
      "Custom zip pullers and colour piping",
    ],
    availabilityStatus: "available",
    supplyStatus: "manufactured-in-house",
    showSupplyStatus: true,
    featured: true,
    isSample: true,
    specifications: [
      { label: "Catalogue Status", value: "Sample Preview — Pending Approved Specs", verified: false },
      { label: "Order Quantity Range", value: "10 – 100,000 pieces (Business Range)", verified: true },
      { label: "Material Options", value: "Confirmed during quotation", verified: false },
      { label: "Custom Branding", value: "Available on bulk orders", verified: true },
    ],
  },
  {
    id: "nbh-sample-sch-02",
    slug: "sample-institutional-daypack",
    name: "Institutional Classic Daypack (Sample)",
    category: "school-bags",
    family: "manufactured",
    shortDescription:
      "Sample lightweight single-main-compartment student daypack configured for made-to-order institutional batches.",
    description:
      "Sample entry illustrating a made-to-order school daypack format for tuition centres, academies, and wholesale school supply. Final pocket configuration and material thickness are tailored to your target budget.",
    images: [
      {
        src: "/images/cat-school-bags.jpg",
        alt: "Sample studio view of structured school backpacks",
        caption: "Sample Studio Preview — Replace with approved product photography",
      },
    ],
    colors: ["Deep Navy (Sample)", "Custom Institutional Colours"],
    variations: ["Compact Daypack", "Extended Bookpack"],
    material: "Pending verification",
    dimensions: "To confirm with business",
    customisationOptions: [
      "Front pocket logo print",
      "Custom colour trim",
    ],
    availabilityStatus: "made-to-order",
    supplyStatus: "manufactured-in-house",
    showSupplyStatus: true,
    featured: false,
    isSample: true,
    specifications: [
      { label: "Catalogue Status", value: "Sample Preview — Pending Approved Specs", verified: false },
      { label: "Production Mode", value: "Made to Order", verified: true },
      { label: "Order Quantity Range", value: "10 – 100,000 pieces (Business Range)", verified: true },
    ],
  },
  {
    id: "nbh-sample-trv-01",
    slug: "sample-weekender-cabin-duffle",
    name: "Weekender Cabin Duffle (Sample)",
    category: "travel-bags",
    family: "manufactured",
    shortDescription:
      "Sample structured weekend travel duffle designed for corporate gifting, tour operators, and retail travel assortments.",
    description:
      "Sample travel bag entry demonstrating NK Bag House's travel luggage and duffle format. Actual litre capacity, hardware finish, and detachable shoulder strap specifications will be updated once approved by the business.",
    images: [
      {
        src: "/images/cat-travel-bags.svg",
        alt: "Sample illustration of a navy and cognac-trimmed travel duffle bag",
        caption: "Sample Illustration — Replace with approved product photography",
      },
      {
        src: "/images/hero-atelier.jpg",
        alt: "Sample studio arrangement featuring travel duffle and backpack",
        caption: "Sample Range Overview — Pending final catalogue shoot",
      },
    ],
    colors: ["Midnight Navy / Tan Trim (Sample)", "Charcoal (Sample)"],
    variations: ["Cabin Size", "Extended Tour Size"],
    material: "Pending verification (Canvas / Coated fabric options)",
    capacity: "To confirm (verified capacity pending)",
    customisationOptions: [
      "Corporate logo patch or tag",
      "Custom webbing strap colour",
    ],
    availabilityStatus: "available",
    supplyStatus: "manufactured-in-house",
    showSupplyStatus: true,
    featured: true,
    isSample: true,
    specifications: [
      { label: "Catalogue Status", value: "Sample Preview — Pending Approved Specs", verified: false },
      { label: "Order Quantity Range", value: "10 – 100,000 pieces (Business Range)", verified: true },
      { label: "Capacity", value: "Pending verification", verified: false },
    ],
  },
  {
    id: "nbh-sample-gen-01",
    slug: "sample-executive-commuter-tote",
    name: "Commuter Utility & Messenger Set (Sample)",
    category: "general-bags",
    family: "manufactured",
    shortDescription:
      "Sample multi-purpose laptop messenger and heavyweight canvas tote format for corporate events and everyday carry.",
    description:
      "Sample general bag record showcasing how corporate conference totes, office messengers, and multi-utility bags can be presented for wholesale and custom bulk requirements.",
    images: [
      {
        src: "/images/cat-general-bags.jpg",
        alt: "Sample preview of olive-grey messenger bag and canvas tote",
        caption: "Sample Studio Preview — Replace with approved product photography",
      },
    ],
    colors: ["Olive Grey (Sample)", "Natural Canvas (Sample)", "Custom Brand Shade"],
    variations: ["Crossbody Messenger", "Open / Zippered Tote"],
    material: "Pending verification (Canvas / Poly-blend options)",
    dimensions: "To confirm per requirement",
    customisationOptions: [
      "Event or company branding",
      "Padded laptop sleeve inclusion",
    ],
    availabilityStatus: "available",
    supplyStatus: "manufactured-in-house",
    showSupplyStatus: true,
    featured: true,
    isSample: true,
    specifications: [
      { label: "Catalogue Status", value: "Sample Preview — Pending Approved Specs", verified: false },
      { label: "Primary Usage", value: "Corporate, Office, Events & Retail", verified: true },
      { label: "Order Quantity Range", value: "10 – 100,000 pieces (Business Range)", verified: true },
    ],
  },
  {
    id: "nbh-sample-gen-02",
    slug: "sample-promotional-drawstring-pack",
    name: "Promotional Event Utility Pack (Sample)",
    category: "general-bags",
    family: "manufactured",
    shortDescription:
      "Sample high-volume utility bag template currently marked temporarily unavailable to demonstrate availability handling.",
    description:
      "Sample listing illustrating how temporarily unavailable items appear in the catalogue without exposing an active order enquiry button until availability is confirmed.",
    images: [
      {
        src: "/images/cat-general-bags.jpg",
        alt: "Sample preview of general utility bags",
        caption: "Sample Studio Preview — Replace with approved product photography",
      },
    ],
    colors: ["Neutral Canvas (Sample)"],
    variations: ["Standard Utility Pack"],
    material: "Pending verification",
    customisationOptions: ["Batch screen printing (when active)"],
    availabilityStatus: "temporarily-unavailable",
    supplyStatus: "manufactured-in-house",
    showSupplyStatus: true,
    featured: false,
    isSample: true,
    specifications: [
      { label: "Catalogue Status", value: "Sample Preview — Availability Demo", verified: false },
      { label: "Availability", value: "Temporarily Unavailable", verified: true },
    ],
  },
  {
    id: "nbh-sample-lth-bag-01",
    slug: "sample-cognac-executive-satchel",
    name: "Cognac Structured Briefcase (Sample)",
    category: "leather-bags",
    family: "leather",
    shortDescription:
      "Sample executive leather satchel layout designed for corporate gifting and curated retail assortments.",
    description:
      "Illustrative leather bag entry. Specific leather grade, lining material, and whether this item is manufactured in-house or supplied through approved partners are marked pending business verification.",
    images: [
      {
        src: "/images/cat-leather-bags.jpg",
        alt: "Sample studio preview of a cognac brown structured leather briefcase",
        caption: "Sample Studio Preview — Replace with approved product photography",
      },
    ],
    colors: ["Cognac Brown (Sample)", "Espresso (Subject to stock)"],
    variations: ["Single Gusset", "Twin Buckle Satchel"],
    material: "Leather — exact grade & origin pending business verification",
    dimensions: "To confirm",
    customisationOptions: [
      "Blind debossing or brass tag branding (on confirmed batches)",
    ],
    availabilityStatus: "available",
    supplyStatus: "supply-status-pending",
    showSupplyStatus: true,
    featured: true,
    isSample: true,
    specifications: [
      { label: "Catalogue Status", value: "Sample Preview — Pending Approved Specs", verified: false },
      { label: "Manufacturing / Sourcing", value: "To be confirmed by NK Bag House", verified: false },
      { label: "Order Quantity Range", value: "10 – 100,000 pieces (Business Range)", verified: true },
    ],
  },
  {
    id: "nbh-sample-lth-wal-01",
    slug: "sample-classic-bifold-wallet",
    name: "Classic Stitched Bifold Wallet (Sample)",
    category: "leather-wallets",
    family: "leather",
    shortDescription:
      "Sample bifold leather wallet presentation for retail buyers, hospitality hampers, and corporate gifting.",
    description:
      "Sample leather wallet record demonstrating the dedicated Leather Wallets category. Leather finish, pocket count, and sourcing status will be updated from NK Bag House's verified product sheet.",
    images: [
      {
        src: "/images/cat-leather-wallets.svg",
        alt: "Sample studio illustration of tan and espresso leather bifold wallets",
        caption: "Sample Illustration — Replace with approved product photography",
      },
    ],
    colors: ["Saddle Tan (Sample)", "Dark Espresso (Sample)"],
    variations: ["Standard Bifold", "Gift-Boxed Edition"],
    material: "Leather — grade pending verification",
    customisationOptions: [
      "Custom gift box sleeve or subtle logo emboss (subject to MOQ)",
    ],
    availabilityStatus: "available",
    supplyStatus: "supply-status-pending",
    showSupplyStatus: true,
    featured: false,
    isSample: true,
    specifications: [
      { label: "Catalogue Status", value: "Sample Preview — Pending Approved Specs", verified: false },
      { label: "Manufacturing / Sourcing", value: "To be confirmed by NK Bag House", verified: false },
    ],
  },
  {
    id: "nbh-sample-lth-key-01",
    slug: "sample-brass-loop-leather-keychain",
    name: "Stitched Loop Leather Keychain (Sample)",
    category: "leather-keychains",
    family: "leather",
    shortDescription:
      "Sample leather fob keychain layout suited for corporate giveaways, automotive dealerships, and retail counters.",
    description:
      "Sample leather keychain record prepared for the Leather Keychains category. Hardware plating and leather cut specifications are pending final approval.",
    images: [
      {
        src: "/images/cat-leather-keychains.jpg",
        alt: "Sample studio preview of brushed brass and stitched leather keychains",
        caption: "Sample Studio Preview — Replace with approved product photography",
      },
    ],
    colors: ["Cognac (Sample)", "Olive (Sample)", "Midnight Navy (Sample)"],
    variations: ["Loop Fob", "Snap Clasp Fob"],
    material: "Leather & metal ring — grade pending verification",
    customisationOptions: ["Monogram / company emblem embossing"],
    availabilityStatus: "made-to-order",
    supplyStatus: "supply-status-pending",
    showSupplyStatus: true,
    featured: false,
    isSample: true,
    specifications: [
      { label: "Catalogue Status", value: "Sample Preview — Pending Approved Specs", verified: false },
      { label: "Manufacturing / Sourcing", value: "To be confirmed by NK Bag House", verified: false },
    ],
  },
  {
    id: "nbh-sample-lth-crd-01",
    slug: "sample-minimalist-card-holder",
    name: "Slim Minimalist Card Holder (Sample)",
    category: "leather-card-holders",
    family: "leather",
    shortDescription:
      "Sample slim card case format ideal for corporate welcome kits and curated retail accessories.",
    description:
      "Sample leather card holder entry. Slot layout, leather type, and sourcing status remain pending confirmation prior to final production launch.",
    images: [
      {
        src: "/images/cat-leather-card-holders.jpg",
        alt: "Sample studio preview of cognac and black leather card holders",
        caption: "Sample Studio Preview — Replace with approved product photography",
      },
    ],
    colors: ["Cognac Tan (Sample)", "Midnight Black (Sample)"],
    variations: ["Slim Sleeve"],
    material: "Leather — grade pending verification",
    customisationOptions: ["Custom corporate branding on bulk packs"],
    availabilityStatus: "available",
    supplyStatus: "supply-status-pending",
    showSupplyStatus: true,
    featured: false,
    isSample: true,
    specifications: [
      { label: "Catalogue Status", value: "Sample Preview — Pending Approved Specs", verified: false },
      { label: "Manufacturing / Sourcing", value: "To be confirmed by NK Bag House", verified: false },
    ],
  },
  {
    id: "nbh-sample-lth-blt-01",
    slug: "sample-formal-dress-leather-belt",
    name: "Formal Dress Leather Belt (Sample)",
    category: "leather-belts",
    family: "leather",
    shortDescription:
      "Sample formal leather belt layout prepared for menswear retailers, uniform suppliers, and wholesale buyers.",
    description:
      "Sample leather belt entry demonstrating the Leather Belts category. Waist sizing runs, strap width, buckle finish, and supply source are pending verification.",
    images: [
      {
        src: "/images/cat-leather-belts.svg",
        alt: "Sample studio illustration of coiled espresso and cognac leather belts",
        caption: "Sample Illustration — Replace with approved product photography",
      },
    ],
    colors: ["Dark Espresso (Sample)", "Cognac Brown (Sample)"],
    variations: ["Formal Pin Buckle", "Reversible Everyday"],
    material: "Leather — grade pending verification",
    customisationOptions: ["Size assortment runs and boxed packaging"],
    availabilityStatus: "available",
    supplyStatus: "supply-status-pending",
    showSupplyStatus: true,
    featured: false,
    isSample: true,
    specifications: [
      { label: "Catalogue Status", value: "Sample Preview — Pending Approved Specs", verified: false },
      { label: "Manufacturing / Sourcing", value: "To be confirmed by NK Bag House", verified: false },
    ],
  },
];

export const FEATURED_PRODUCTS = SAMPLE_PRODUCTS.filter((p) => p.featured);

export function getProductsByCategory(category: CategorySlug): Product[] {
  return SAMPLE_PRODUCTS.filter((p) => p.category === category);
}

export function getProductBySlug(slug: string): Product | undefined {
  return SAMPLE_PRODUCTS.find((p) => p.slug === slug);
}

export function getAvailabilityLabel(status: AvailabilityStatus): {
  label: string;
  tone: "success" | "warning" | "danger" | "neutral";
  canEnquire: boolean;
} {
  switch (status) {
    case "available":
      return { label: "Available for Enquiry", tone: "success", canEnquire: true };
    case "made-to-order":
      return { label: "Made to Order", tone: "warning", canEnquire: true };
    case "temporarily-unavailable":
      return { label: "Temporarily Unavailable", tone: "danger", canEnquire: false };
    case "discontinued":
      return { label: "Discontinued", tone: "neutral", canEnquire: false };
  }
}

export function getSupplyStatusLabel(status: SupplyStatus): string {
  switch (status) {
    case "manufactured-in-house":
      return "Manufactured by NK Bag House (Sample Status)";
    case "sourced-partner":
      return "Sourced via Approved Partner";
    case "supply-status-pending":
      return "Manufacturing / Sourcing Status: To Confirm";
  }
}
