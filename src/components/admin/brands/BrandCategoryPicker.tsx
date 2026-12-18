"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { BrandFilterGroup } from "@/data/brands";
import { EDITOR_LABEL_CLASS } from "@/components/admin/editors/EditorFields";

const DEFAULT_FILTER_GROUPS: BrandFilterGroup[] = [
  "Cafés",
  "Fine Dining",
  "Casual Dining",
  "International Cuisine",
];

interface BrandCategoryPickerProps {
  selected: BrandFilterGroup[];
  onToggle: (group: BrandFilterGroup) => void;
}

export function BrandCategoryPicker({
  selected,
  onToggle,
}: BrandCategoryPickerProps) {
  const [newCategory, setNewCategory] = useState("");

  const allGroups = Array.from(
    new Set([...DEFAULT_FILTER_GROUPS, ...selected])
  );

  const handleAdd = () => {
    const trimmed = newCategory.trim();
    if (!trimmed) return;
    if (!selected.includes(trimmed)) {
      onToggle(trimmed);
    }
    setNewCategory("");
  };

  return (
    <div className="pt-2 space-y-2.5">
      <p className={EDITOR_LABEL_CLASS}>Portfolio Filter Categories</p>
      <div className="flex flex-wrap gap-2">
        {allGroups.map((group) => {
          const active = selected.includes(group);
          return (
            <button
              key={group}
              type="button"
              onClick={() => onToggle(group)}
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

      <div className="flex items-center gap-2 pt-1 max-w-xs">
        <input
          type="text"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAdd();
            }
          }}
          placeholder="Add custom category..."
          className="flex-1 rounded-lg border border-gray-300 bg-[#FAF8F4] px-3 py-1.5 text-xs text-gray-900 outline-none focus:border-[#C99A3D] focus:bg-white"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1 rounded-lg border border-[#C99A3D]/45 bg-[#FAF2E1] px-3 py-1.5 text-xs font-semibold text-[#7A5312] hover:bg-[#F5E8CA] transition-colors cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          Add
        </button>
      </div>
    </div>
  );
}
