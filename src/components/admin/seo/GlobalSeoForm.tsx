"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Save, Upload } from "lucide-react";
import type { GlobalSeoSettings } from "@/lib/seo/types";
import { updateGlobalSeoApi, uploadImageApi } from "@/lib/api";
import {
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "@/components/admin/editors/EditorFields";
import { SeoLivePreview } from "@/components/seo/SeoLivePreview";

interface GlobalSeoFormProps {
  initial: GlobalSeoSettings;
  onSaved: (updated: GlobalSeoSettings) => void;
}

export function GlobalSeoForm({ initial, onSaved }: GlobalSeoFormProps) {
  const [form, setForm] = useState<GlobalSeoSettings>(initial);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageApi(file);
      setForm((p) => ({ ...p, defaultOgImage: url }));
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError(null);
    try {
      const updated = await updateGlobalSeoApi(form);
      onSaved(updated);
      setSaved(true);
    } catch {
      setError("Could not save global SEO settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <EditorCard title="Global SEO Defaults & Verification">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput
            label="Website Name *"
            value={form.siteName}
            onChange={(v) => setForm((p) => ({ ...p, siteName: v }))}
          />
          <EditorInput
            label="Website Base URL *"
            value={form.baseUrl}
            onChange={(v) => setForm((p) => ({ ...p, baseUrl: v }))}
          />
          <EditorInput
            className="sm:col-span-2"
            label="Default Meta Title *"
            value={form.defaultMetaTitle}
            onChange={(v) => setForm((p) => ({ ...p, defaultMetaTitle: v }))}
          />
          <EditorTextarea
            className="sm:col-span-2"
            label="Default Meta Description *"
            value={form.defaultMetaDescription}
            onChange={(v) =>
              setForm((p) => ({ ...p, defaultMetaDescription: v }))
            }
            rows={3}
          />
          <EditorInput
            label="Google Search Console Verification Code"
            value={form.googleVerification}
            onChange={(v) => setForm((p) => ({ ...p, googleVerification: v }))}
          />
          <div>
            <EditorInput
              label="Default Open Graph Image URL"
              value={form.defaultOgImage}
              onChange={(v) => setForm((p) => ({ ...p, defaultOgImage: v }))}
            />
            <label className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-[#FAF8F4] px-3 py-1.5 text-xs font-semibold text-gray-800 hover:border-[#C99A3D] cursor-pointer">
              <Upload className="h-3.5 w-3.5 text-[#855D19]" />
              {uploading ? "Uploading..." : "Upload Default OG Image"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleUpload(e.target.files?.[0])}
              />
            </label>
          </div>
        </div>

        <SeoLivePreview
          title={form.defaultMetaTitle}
          description={form.defaultMetaDescription}
          url={form.baseUrl}
          ogTitle={form.defaultMetaTitle}
          ogDescription={form.defaultMetaDescription}
          ogImage={form.defaultOgImage}
        />

        {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

        <div className="flex items-center justify-between pt-2">
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" /> Global SEO saved
            </span>
          ) : (
            <span />
          )}
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#9C7024] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#825B1A] disabled:opacity-60 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Saving..." : "Save Global SEO"}
          </button>
        </div>
      </EditorCard>
    </form>
  );
}
