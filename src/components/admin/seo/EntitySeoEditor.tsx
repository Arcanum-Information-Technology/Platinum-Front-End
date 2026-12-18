"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Save } from "lucide-react";
import {
  createEmptyEntitySeo,
  type EntitySeoMetadata,
  type GlobalSeoSettings,
  type SeoEntityType,
} from "@/lib/seo/types";
import { fetchEntitySeo } from "@/lib/seo/service";
import { upsertEntitySeoApi, uploadImageApi } from "@/lib/api";
import {
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "@/components/admin/editors/EditorFields";
import { SeoLivePreview } from "@/components/seo/SeoLivePreview";
import { EntitySocialSchemaFields } from "./EntitySocialSchemaFields";

interface EntitySeoEditorProps {
  entityType: SeoEntityType;
  entityKey: string;
  entityName: string;
  fallbackTitle: string;
  fallbackDescription: string;
  fallbackImage: string;
  globalSeo: GlobalSeoSettings;
  onSaved?: (saved: EntitySeoMetadata) => void;
}

export function EntitySeoEditor({
  entityType,
  entityKey,
  entityName,
  fallbackTitle,
  fallbackDescription,
  fallbackImage,
  globalSeo,
  onSaved,
}: EntitySeoEditorProps) {
  const [form, setForm] = useState<EntitySeoMetadata>(() =>
    createEmptyEntitySeo(entityType, entityKey)
  );
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setSaved(false);
    setError(null);
    fetchEntitySeo(entityType, entityKey).then((data) => {
      setForm(data ?? createEmptyEntitySeo(entityType, entityKey));
    });
  }, [entityType, entityKey]);

  const handleUploadOg = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageApi(file);
      setForm((p) => ({ ...p, ogImage: url }));
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    setError(null);
    try {
      if (form.customJsonLd.trim()) {
        JSON.parse(form.customJsonLd);
      }
      const updated = await upsertEntitySeoApi(form);
      setForm(updated);
      setSaved(true);
      onSaved?.(updated);
    } catch (err) {
      setError(
        err instanceof SyntaxError
          ? "Custom JSON-LD is not valid JSON."
          : "Could not save SEO settings."
      );
    } finally {
      setSaving(false);
    }
  };

  const base = (globalSeo.baseUrl || "https://platinumhospitality.ae").replace(/\/+$/, "");
  const path = entityType === "brand" ? `/brands/${entityKey}` : entityKey;
  const previewUrl = form.canonicalUrl.trim() || `${base}${path === "/" ? "" : path}`;
  const previewTitle = form.metaTitle.trim() || fallbackTitle || globalSeo.defaultMetaTitle;
  const previewDesc =
    form.metaDescription.trim() || fallbackDescription || globalSeo.defaultMetaDescription;
  const previewImg = form.ogImage.trim() || fallbackImage || globalSeo.defaultOgImage;

  return (
    <EditorCard title={`SEO Settings — ${entityName}`}>
      <SeoLivePreview
        title={previewTitle}
        description={previewDesc}
        url={previewUrl}
        ogTitle={form.ogTitle.trim() || previewTitle}
        ogDescription={form.ogDescription.trim() || previewDesc}
        ogImage={previewImg}
      />

      <div className="grid gap-4 sm:grid-cols-2 pt-2">
        <EditorInput
          label="Meta Title (Optional — falls back to entity/global)"
          value={form.metaTitle}
          onChange={(v) => setForm((p) => ({ ...p, metaTitle: v }))}
        />
        <EditorInput
          label="Canonical URL (Optional)"
          value={form.canonicalUrl}
          onChange={(v) => setForm((p) => ({ ...p, canonicalUrl: v }))}
        />
        <EditorTextarea
          className="sm:col-span-2"
          label="Meta Description"
          value={form.metaDescription}
          onChange={(v) => setForm((p) => ({ ...p, metaDescription: v }))}
          rows={2}
        />
      </div>

      <div className="flex flex-wrap gap-6 rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] px-4 py-3 text-xs font-semibold text-gray-800">
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.robotsIndex}
            onChange={(e) => setForm((p) => ({ ...p, robotsIndex: e.target.checked }))}
            className="accent-[#9C7024]"
          />
          Robots: Index (Allow search engines)
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.robotsFollow}
            onChange={(e) => setForm((p) => ({ ...p, robotsFollow: e.target.checked }))}
            className="accent-[#9C7024]"
          />
          Robots: Follow Links
        </label>
      </div>

      <EntitySocialSchemaFields
        form={form}
        uploading={uploading}
        onChange={(patch) => setForm((p) => ({ ...p, ...patch }))}
        onUploadOg={handleUploadOg}
      />

      {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

      <div className="flex items-center justify-between pt-2">
        {saved ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" /> Entity SEO saved
          </span>
        ) : (
          <span />
        )}
        <button
          type="button"
          disabled={saving}
          onClick={handleSave}
          className="inline-flex items-center gap-2 rounded-xl bg-[#9C7024] px-5 py-2 text-xs font-semibold text-white hover:bg-[#825B1A] disabled:opacity-60 cursor-pointer"
        >
          <Save className="h-3.5 w-3.5" />
          {saving ? "Saving..." : "Save SEO Settings"}
        </button>
      </div>
    </EditorCard>
  );
}
