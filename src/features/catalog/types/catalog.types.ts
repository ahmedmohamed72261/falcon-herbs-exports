export type CategorySlug =
  | "herbs"
  | "spices"
  | "seeds"
  | "dried-flowers"
  | "botanicals"
  | "legumes";

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
  productCount: number;
}

export interface Product {
  slug: string;
  name: string;
  scientificName: string;
  category: CategorySlug;
  image: string;
  origin: string;
  forms: string[];
  harvestSeason: string;
  packaging: string;
  shortDescription: string;
  featured?: boolean;
}
