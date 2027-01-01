"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2, Upload } from "lucide-react";
import { uploadImageApi } from "@/lib/api";
import {
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "./EditorFields";

export interface CustomSectionBlock {
  id: string;
  eyebrow: string;
  heading: string;
  body: string;
  image?: string;
  ctaLabel?: string;
  ctaHref?: string;
  theme?: "cream" | "dark";
}

interface CustomSectionsEditorProps {
  sections: CustomSectionBlock[];
  onChange: (next: CustomSectionBlock[]) => void;
}

export function CustomSectionsEditor({
  sections,
  onChange,
}: CustomSectionsEditorProps) {
  const [uploadingId, setUploadingId] = useState<string | null>(null);

  const addSection = () => {
    const next: CustomSectionBlock = {
      id: `sec-${Date.now()}`,
      eyebrow: "",
      heading: "New Section",
      body: "",
      image: "",
      ctaLabel: "",
      ctaHref: "",
      theme: sections.length % 2 === 0 ? "cream" : "dark",
    };
    onChange([...sections, next]);
  };

  const updateSection = (
    idx: number,
    patch: Partial<CustomSectionBlock>
  ) => {
    onChange(
      sections.map((sec, i) => (i === idx ? { ...sec, ...patch } : sec))
    );
  };

  const moveSection = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= sections.length) return;
    const copy = [...sections];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    onChange(copy);
  };

  const removeSection = (idx: number) => {
    onChange(sections.filter((_, i) => i !== idx));
  };

  const handleUpload = async (idx: number, id: string, file?: File) => {
    if (!file) return;
    setUploadingId(id);
    try {
      const url = await uploadImageApi(file);
      updateSection(idx, { image: url });
    } finally {
      setUploadingId(null);
    }
  };

  return (
    <EditorCard title="3. Custom Page Sections">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-gray-500">
          Add, reorder, or remove sections displayed on this page.
        </p>
        <button
          type="button"
          onClick={addSection}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#D4AF37] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-gray-950 hover:bg-[#C99A3D] hover:text-white transition-colors cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Section
        </button>
      </div>

      {sections.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#D6CCBA] bg-[#FAF8F4] p-6 text-center text-xs text-gray-500">
          No extra sections added yet. Click &ldquo;Add Section&rdquo; to build
          out this page.
        </div>
      ) : (
        <div className="space-y-4">
          {sections.map((sec, idx) => (
            <div
              key={sec.id}
              className="rounded-xl border border-[#E6DFD3] bg-[#FAF8F4] p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#EFEAE0] pb-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#855D19]">
                  Section {idx + 1}
                </span>
                <div className="flex items-center gap-1">
                  <select
                    value={sec.theme ?? "cream"}
                    onChange={(e) =>
                      updateSection(idx, {
                        theme: e.target.value as "cream" | "dark",
                      })
                    }
                    className="rounded-lg border border-gray-300 bg-white px-2.5 py-1 text-xs font-medium text-gray-800 outline-none"
                  >
                    <option value="cream">Light Cream</option>
                    <option value="dark">Dark Luxury</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => moveSection(idx, -1)}
                    disabled={idx === 0}
                    className="rounded-lg p-1.5 text-gray-500 hover:bg-white disabled:opacity-30 cursor-pointer"
                    title="Move up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSection(idx, 1)}
                    disabled={idx === sections.length - 1}
                    className="rounded-lg p-1.5 text-gray-500 hover:bg-white disabled:opacity-30 cursor-pointer"
                    title="Move down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSection(idx)}
                    className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                    title="Remove section"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <EditorInput
                  label="Eyebrow"
                  value={sec.eyebrow}
                  onChange={(v) => updateSection(idx, { eyebrow: v })}
                />
                <EditorInput
                  label="Section Heading *"
                  value={sec.heading}
                  onChange={(v) => updateSection(idx, { heading: v })}
                />
                <EditorTextarea
                  className="sm:col-span-2"
                  label="Section Content"
                  value={sec.body}
                  onChange={(v) => updateSection(idx, { body: v })}
                  rows={4}
                />
                <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-end gap-2">
                  <EditorInput
                    className="flex-1"
                    label="Optional Image URL"
                    value={sec.image ?? ""}
                    onChange={(v) => updateSection(idx, { image: v })}
                  />
                  <label className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#C99A3D]/45 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#855D19] hover:bg-[#FAF2E1] cursor-pointer shrink-0">
                    <Upload className="h-3.5 w-3.5" />
                    {uploadingId === sec.id ? "Uploading..." : "Upload"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleUpload(idx, sec.id, e.target.files?.[0])
                      }
                    />
                  </label>
                </div>
                <EditorInput
                  label="CTA Button Label (Optional)"
                  value={sec.ctaLabel ?? ""}
                  onChange={(v) => updateSection(idx, { ctaLabel: v })}
                />
                <EditorInput
                  label="CTA Link (e.g. /contact-us)"
                  value={sec.ctaHref ?? ""}
                  onChange={(v) => updateSection(idx, { ctaHref: v })}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </EditorCard>
  );
}
