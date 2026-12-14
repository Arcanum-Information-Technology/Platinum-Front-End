export interface BrandPillar {
  number: string;
  title: string;
  description: string;
  icon:
    | "leaf"
    | "settings"
    | "trending"
    | "flame"
    | "sparkles"
    | "shield"
    | "utensils";
  highlights?: string[];
}

export type BrandFilterGroup =
  | "Cafés"
  | "Fine Dining"
  | "Casual Dining"
  | "International Cuisine";

export interface BrandConceptProfile {
  eyebrow?: string;
  heading: string;
  paragraphs: string[];
  governanceTitle: string;
  governanceBody: string;
  features: string[];
}

export interface BrandItem {
  slug: string;
  name: string;
  category: string;
  filterGroups: BrandFilterGroup[];
  location: string;
  photo: string;
  logo: string;
  href: string;
  shortDescription: string;
  description: string;
  conceptProfile?: BrandConceptProfile;
  pillars?: BrandPillar[];
}
