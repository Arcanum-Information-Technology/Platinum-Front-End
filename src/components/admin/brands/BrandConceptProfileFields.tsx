import { Plus, Trash2 } from "lucide-react";
import type { BrandConceptProfile, BrandItem } from "@/data/brands";
import {
  EDITOR_INPUT_CLASS,
  EDITOR_LABEL_CLASS,
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "@/components/admin/editors/EditorFields";

const EMPTY_CONCEPT_PROFILE: BrandConceptProfile = {
  eyebrow: "CONCEPT PROFILE",
  heading: "",
  paragraphs: [""],
  governanceTitle: "Hospitality Management Governance",
  governanceBody: "",
  features: [""],
};

interface BrandConceptProfileFieldsProps {
  profile: BrandConceptProfile | undefined;
  onChange: (profile: BrandItem["conceptProfile"]) => void;
}

export function BrandConceptProfileFields({
  profile,
  onChange,
}: BrandConceptProfileFieldsProps) {
  const updateProfile = (patch: Partial<BrandConceptProfile>) => {
    onChange({
      ...(profile ?? EMPTY_CONCEPT_PROFILE),
      ...patch,
    });
  };

  const updateParagraph = (index: number, value: string) => {
    if (!profile) return;
    const next = [...profile.paragraphs];
    next[index] = value;
    updateProfile({ paragraphs: next });
  };

  const addParagraph = () => {
    if (!profile) return;
    updateProfile({ paragraphs: [...profile.paragraphs, ""] });
  };

  const removeParagraph = (index: number) => {
    if (!profile) return;
    updateProfile({
      paragraphs: profile.paragraphs.filter((_, i) => i !== index),
    });
  };

  const updateFeature = (index: number, value: string) => {
    if (!profile) return;
    const next = [...profile.features];
    next[index] = value;
    updateProfile({ features: next });
  };

  const addFeature = () => {
    if (!profile) return;
    updateProfile({ features: [...profile.features, ""] });
  };

  const removeFeature = (index: number) => {
    if (!profile) return;
    updateProfile({
      features: profile.features.filter((_, i) => i !== index),
    });
  };

  return (
    <EditorCard title="4. Concept Profile & Governance">
      {!profile ? (
        <div className="flex items-center justify-between rounded-xl border border-dashed border-[#DFD5C5] bg-[#FAF8F4] p-4">
          <p className="text-sm text-gray-600">
            No Concept Profile configured for this brand yet.
          </p>
          <button
            type="button"
            onClick={() => onChange({ ...EMPTY_CONCEPT_PROFILE })}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#9C7024] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#825B1A] transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Concept Profile
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <EditorInput
              label="Eyebrow Label"
              value={profile.eyebrow ?? ""}
              onChange={(v) => updateProfile({ eyebrow: v })}
            />
            <EditorInput
              label="Section Heading *"
              value={profile.heading}
              onChange={(v) => updateProfile({ heading: v })}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className={EDITOR_LABEL_CLASS}>Story Paragraphs</span>
              <button
                type="button"
                onClick={addParagraph}
                className="inline-flex items-center gap-1 rounded-lg border border-[#C99A3D]/45 bg-[#FAF2E1] px-2.5 py-1 text-xs font-semibold text-[#7A5312] hover:bg-[#F5E8CA] transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Paragraph
              </button>
            </div>
            {profile.paragraphs.map((para, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <div className="flex-1">
                  <EditorTextarea
                    label={`Paragraph ${idx + 1}`}
                    value={para}
                    onChange={(v) => updateParagraph(idx, v)}
                    rows={3}
                  />
                </div>
                {profile.paragraphs.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeParagraph(idx)}
                    title="Remove paragraph"
                    className="mt-7 rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="border-t border-[#EFEAE0] pt-4 space-y-4">
            <EditorInput
              label="Governance Box Title"
              value={profile.governanceTitle}
              onChange={(v) => updateProfile({ governanceTitle: v })}
            />
            <EditorTextarea
              label="Governance Box Description"
              value={profile.governanceBody}
              onChange={(v) => updateProfile({ governanceBody: v })}
              rows={3}
            />
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className={EDITOR_LABEL_CLASS}>
                Governance Feature Bullets
              </span>
              <button
                type="button"
                onClick={addFeature}
                className="inline-flex items-center gap-1 rounded-lg border border-[#C99A3D]/45 bg-[#FAF2E1] px-2.5 py-1 text-xs font-semibold text-[#7A5312] hover:bg-[#F5E8CA] transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Feature
              </button>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {profile.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={feat}
                    onChange={(e) => updateFeature(idx, e.target.value)}
                    placeholder={`Feature ${idx + 1}`}
                    className={`${EDITOR_INPUT_CLASS} mt-0`}
                  />
                  <button
                    type="button"
                    onClick={() => removeFeature(idx)}
                    title="Remove feature"
                    className="shrink-0 rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </EditorCard>
  );
}
