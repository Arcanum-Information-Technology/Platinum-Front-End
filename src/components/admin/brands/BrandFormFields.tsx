import { Upload } from "lucide-react";
import type { BrandFilterGroup, BrandItem } from "@/data/brands";
import {
  EDITOR_LABEL_CLASS,
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "@/components/admin/editors/EditorFields";
import { BrandDetailSectionsFields } from "./BrandDetailSectionsFields";

const ALL_FILTER_GROUPS: BrandFilterGroup[] = [
  "Cafés",
  "Fine Dining",
  "Casual Dining",
  "International Cuisine",
];

interface BrandFormFieldsProps {
  brand: BrandItem;
  showSlugField?: boolean;
  uploadingField: "photo" | "logo" | null;
  onUpdateField: <K extends keyof BrandItem>(
    key: K,
    value: BrandItem[K]
  ) => void;
  onSlugChange?: (slug: string) => void;
  onToggleFilterGroup: (group: BrandFilterGroup) => void;
  onUploadImage: (field: "photo" | "logo", file: File | undefined) => void;
}

export function BrandFormFields({
  brand,
  showSlugField = false,
  uploadingField,
  onUpdateField,
  onSlugChange,
  onToggleFilterGroup,
  onUploadImage,
}: BrandFormFieldsProps) {
  return (
    <>
      <EditorCard title="1. Brand Identity & Location">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput
            label="Brand Name *"
            value={brand.name}
            onChange={(v) => onUpdateField("name", v)}
          />
          {showSlugField && onSlugChange && (
            <EditorInput
              label="URL Slug *"
              value={brand.slug}
              onChange={onSlugChange}
            />
          )}
          <EditorInput
            label="Category *"
            value={brand.category}
            onChange={(v) => onUpdateField("category", v)}
          />
          <EditorInput
            label="Location *"
            value={brand.location}
            onChange={(v) => onUpdateField("location", v)}
          />
          <EditorInput
            className={showSlugField ? "sm:col-span-2" : ""}
            label="External Website / Social URL"
            value={brand.href}
            onChange={(v) => onUpdateField("href", v)}
          />
        </div>

        <div className="pt-2">
          <p className={EDITOR_LABEL_CLASS}>Portfolio Filter Categories</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {ALL_FILTER_GROUPS.map((group) => {
              const active = brand.filterGroups.includes(group);
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => onToggleFilterGroup(group)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer border ${
                    active
                      ? "bg-[#FAF2E1] text-[#7A5312] border-[#C99A3D]/45"
                      : "bg-[#FAF8F4] text-gray-600 border-gray-300 hover:text-gray-900"
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </div>
      </EditorCard>

      <EditorCard title="2. Descriptions">
        <EditorTextarea
          label="Short Description (Card Preview) *"
          value={brand.shortDescription}
          onChange={(v) => onUpdateField("shortDescription", v)}
        />
        <EditorTextarea
          label="Full Description (Brand Page)"
          value={brand.description}
          onChange={(v) => onUpdateField("description", v)}
        />
      </EditorCard>

      <EditorCard title="3. Media Assets">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-3">
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <EditorInput
                  label="Card / Hero Photo Path"
                  value={brand.photo}
                  onChange={(v) => onUpdateField("photo", v)}
                />
              </div>
              <label className="inline-flex items-center gap-1.5 rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2.5 text-xs font-semibold text-gray-800 hover:border-[#C99A3D] hover:text-[#855D19] transition-colors cursor-pointer shrink-0">
                <Upload className="h-3.5 w-3.5 text-[#855D19]" />
                <span>
                  {uploadingField === "photo" ? "Uploading..." : "Upload"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  disabled={uploadingField !== null}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    e.target.value = "";
                    onUploadImage("photo", file);
                  }}
                  className="hidden"
                />
              </label>
            </div>
            {brand.photo && (
              <div className="h-44 overflow-hidden rounded-xl border border-[#EFEAE0] bg-stone-100">
                <img
                  src={brand.photo}
                  alt={brand.name || "Brand preview"}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <EditorInput
                  label="Brand Logo Path"
                  value={brand.logo}
                  onChange={(v) => onUpdateField("logo", v)}
                />
              </div>
              <label className="inline-flex items-center gap-1.5 rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2.5 text-xs font-semibold text-gray-800 hover:border-[#C99A3D] hover:text-[#855D19] transition-colors cursor-pointer shrink-0">
                <Upload className="h-3.5 w-3.5 text-[#855D19]" />
                <span>
                  {uploadingField === "logo" ? "Uploading..." : "Upload"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  disabled={uploadingField !== null}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    e.target.value = "";
                    onUploadImage("logo", file);
                  }}
                  className="hidden"
                />
              </label>
            </div>
            {brand.logo && (
              <div className="flex h-44 items-center justify-center overflow-hidden rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-4">
                <img
                  src={brand.logo}
                  alt="Brand logo preview"
                  className="max-h-32 max-w-full rounded-lg object-contain"
                />
              </div>
            )}
          </div>
        </div>
      </EditorCard>

      <BrandDetailSectionsFields brand={brand} onUpdateField={onUpdateField} />
    </>
  );
}
