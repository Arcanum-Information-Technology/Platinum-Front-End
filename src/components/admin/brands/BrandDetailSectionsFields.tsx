import type { BrandItem } from "@/data/brands";
import { BrandConceptProfileFields } from "./BrandConceptProfileFields";
import { BrandPillarsFields } from "./BrandPillarsFields";

interface BrandDetailSectionsFieldsProps {
  brand: BrandItem;
  onUpdateField: <K extends keyof BrandItem>(
    key: K,
    value: BrandItem[K]
  ) => void;
}

export function BrandDetailSectionsFields({
  brand,
  onUpdateField,
}: BrandDetailSectionsFieldsProps) {
  return (
    <>
      <BrandConceptProfileFields
        profile={brand.conceptProfile}
        onChange={(v) => onUpdateField("conceptProfile", v)}
      />
      <BrandPillarsFields
        pillars={brand.pillars ?? []}
        onChange={(v) => onUpdateField("pillars", v)}
      />
    </>
  );
}
