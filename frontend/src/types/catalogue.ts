export type ProductFamily = "manufactured" | "leather";

export type CategorySlug =
  | "school-bags"
  | "travel-bags"
  | "general-bags"
  | "leather-bags"
  | "leather-wallets"
  | "leather-keychains"
  | "leather-card-holders"
  | "leather-belts";

export type AvailabilityStatus =
  | "available"
  | "made-to-order"
  | "temporarily-unavailable"
  | "discontinued";

export type SupplyStatus =
  | "manufactured-in-house"
  | "sourced-partner"
  | "supply-status-pending";

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  family: ProductFamily;
  familyLabel: string;
  shortDescription: string;
  heroDescription: string;
  image: string;
  imageAlt: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
  verified: boolean;
}

export interface ProductImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  family: ProductFamily;
  shortDescription: string;
  description: string;
  images: ProductImage[];
  colors: string[];
  variations: string[];
  material: string;
  dimensions?: string;
  capacity?: string;
  customisationOptions: string[];
  availabilityStatus: AvailabilityStatus;
  supplyStatus: SupplyStatus;
  showSupplyStatus: boolean;
  featured: boolean;
  isSample: boolean;
  specifications: ProductSpecification[];
}
