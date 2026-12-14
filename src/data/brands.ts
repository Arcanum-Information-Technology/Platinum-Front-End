import { chineseConnectionBrand } from "./brands/chineseConnection";
import { otantikBrand } from "./brands/otantik";
import { otherBrands } from "./brands/otherBrands";
import { shakespeareBrand } from "./brands/shakespeare";
import type { BrandItem } from "./brands/types";

export type {
  BrandConceptProfile,
  BrandFilterGroup,
  BrandItem,
  BrandPillar,
} from "./brands/types";

export const BRANDS_DATA: BrandItem[] = [
  shakespeareBrand,
  otantikBrand,
  chineseConnectionBrand,
  ...otherBrands,
];

export function getBrandBySlug(slug: string): BrandItem | undefined {
  return BRANDS_DATA.find((b) => b.slug === slug);
}
