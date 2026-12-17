import { Plus, Trash2 } from "lucide-react";
import type { BrandPillar } from "@/data/brands";
import {
  EDITOR_INPUT_CLASS,
  EDITOR_LABEL_CLASS,
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "@/components/admin/editors/EditorFields";

const PILLAR_ICONS: { value: BrandPillar["icon"]; label: string }[] = [
  { value: "leaf", label: "Leaf (Sustainability)" },
  { value: "settings", label: "Settings (Optimization)" },
  { value: "trending", label: "Trending (Growth)" },
  { value: "flame", label: "Flame (Culinary Craft)" },
  { value: "sparkles", label: "Sparkles (Experience)" },
  { value: "shield", label: "Shield (Standards)" },
  { value: "utensils", label: "Utensils (Dining)" },
];

interface BrandPillarsFieldsProps {
  pillars: BrandPillar[];
  onChange: (pillars: BrandPillar[]) => void;
}

export function BrandPillarsFields({
  pillars,
  onChange,
}: BrandPillarsFieldsProps) {
  const updatePillar = (index: number, patch: Partial<BrandPillar>) => {
    onChange(pillars.map((p, i) => (i === index ? { ...p, ...patch } : p)));
  };

  const addPillar = () => {
    const num = String(pillars.length + 1).padStart(2, "0");
    onChange([
      ...pillars,
      {
        number: num,
        title: "",
        description: "",
        icon: "sparkles",
        highlights: [""],
      },
    ]);
  };

  const removePillar = (index: number) => {
    onChange(pillars.filter((_, i) => i !== index));
  };

  const updateHighlight = (pIndex: number, hIndex: number, value: string) => {
    const current = pillars[pIndex]?.highlights ?? [];
    updatePillar(pIndex, {
      highlights: current.map((h, i) => (i === hIndex ? value : h)),
    });
  };

  const addHighlight = (pIndex: number) => {
    const current = pillars[pIndex]?.highlights ?? [];
    updatePillar(pIndex, { highlights: [...current, ""] });
  };

  const removeHighlight = (pIndex: number, hIndex: number) => {
    const current = pillars[pIndex]?.highlights ?? [];
    updatePillar(pIndex, {
      highlights: current.filter((_, i) => i !== hIndex),
    });
  };

  return (
    <EditorCard title="5. Strategic Pillars (3-Column Cards)">
      <div className="flex items-center justify-between">
        <p className="text-xs text-gray-500">
          Cards displayed at the bottom of the brand detail page.
        </p>
        <button
          type="button"
          onClick={addPillar}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#C99A3D]/45 bg-[#FAF2E1] px-3 py-1.5 text-xs font-semibold text-[#7A5312] hover:bg-[#F5E8CA] transition-colors cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Pillar
        </button>
      </div>

      {pillars.length === 0 ? (
        <p className="rounded-xl border border-dashed border-[#DFD5C5] bg-[#FAF8F4] p-4 text-center text-sm text-gray-500">
          No pillar cards added yet.
        </p>
      ) : (
        <div className="space-y-4">
          {pillars.map((pillar, pIdx) => (
            <div
              key={pIdx}
              className="rounded-xl border border-[#E6DFD3] bg-[#FAF8F4] p-4 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#9C7024]">
                  Pillar {pIdx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removePillar(pIdx)}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <EditorInput
                  label="Number"
                  value={pillar.number}
                  onChange={(v) => updatePillar(pIdx, { number: v })}
                />
                <div>
                  <label className={EDITOR_LABEL_CLASS}>Icon</label>
                  <select
                    value={pillar.icon}
                    onChange={(e) =>
                      updatePillar(pIdx, {
                        icon: e.target.value as BrandPillar["icon"],
                      })
                    }
                    className={EDITOR_INPUT_CLASS}
                  >
                    {PILLAR_ICONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <EditorInput
                  label="Title *"
                  value={pillar.title}
                  onChange={(v) => updatePillar(pIdx, { title: v })}
                />
              </div>

              <EditorTextarea
                label="Description"
                value={pillar.description}
                onChange={(v) => updatePillar(pIdx, { description: v })}
                rows={2}
              />

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={EDITOR_LABEL_CLASS}>Highlights</span>
                  <button
                    type="button"
                    onClick={() => addHighlight(pIdx)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#C99A3D]/45 bg-white px-2.5 py-1 text-xs font-semibold text-[#7A5312] hover:bg-[#FAF2E1] transition-colors cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                    Add Highlight
                  </button>
                </div>
                {(pillar.highlights ?? []).map((hl, hIdx) => (
                  <div key={hIdx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={hl}
                      onChange={(e) =>
                        updateHighlight(pIdx, hIdx, e.target.value)
                      }
                      placeholder={`Highlight ${hIdx + 1}`}
                      className={`${EDITOR_INPUT_CLASS} mt-0 bg-white`}
                    />
                    <button
                      type="button"
                      onClick={() => removeHighlight(pIdx, hIdx)}
                      title="Remove highlight"
                      className="shrink-0 rounded-lg border border-red-200 bg-white p-2 text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </EditorCard>
  );
}
