"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  DEFAULT_CATERING_FULL_CONTENT,
  mergeCateringContent,
  type CateringFullContent,
} from "@/lib/cateringContent";
import {
  GOVERNMENT_EVENT_PHOTOS,
  type EventPhoto,
} from "@/data/cateringPhotos";
import { fetchPageBySlug, updatePageApi } from "@/lib/api";
import { PageEditorShell } from "@/components/admin/editors/PageEditorShell";
import {
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "@/components/admin/editors/EditorFields";
import CateringGalleryEditor from "@/components/admin/editors/catering/CateringGalleryEditor";
import CateringCoreSectionsEditor from "@/components/admin/editors/catering/CateringCoreSectionsEditor";
import CateringJourneySectionsEditor from "@/components/admin/editors/catering/CateringJourneySectionsEditor";

export default function AdminCateringPageEditor() {
  const [pageId, setPageId] = useState<number | null>(null);
  const [content, setContent] = useState<CateringFullContent>({
    ...DEFAULT_CATERING_FULL_CONTENT,
    gallery: [],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchPageBySlug("/catering")
      .then((page) => {
        if (page) {
          setPageId(page.id);
          const sec = page.sections as Partial<CateringFullContent> | undefined;
          const merged = mergeCateringContent(sec);
          setContent({
            ...merged,
            gallery: Array.isArray(sec?.gallery)
              ? sec.gallery
              : GOVERNMENT_EVENT_PHOTOS,
          });
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!pageId) return setErrorMsg("Catering page record not found.");
    setSaving(true);
    setErrorMsg(null);
    try {
      await updatePageApi(pageId, {
        sections: content as unknown as Record<string, unknown>,
      });
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3000);
    } catch {
      setErrorMsg("Failed to save Catering page content.");
    } finally {
      setSaving(false);
    }
  };

  const updateAll = (next: CateringFullContent) => {
    setContent(next);
    if (savedToast) setSavedToast(false);
  };

  const updateBanner = (
    key: keyof CateringFullContent["banner"],
    val: string
  ) => updateAll({ ...content, banner: { ...content.banner, [key]: val } });

  const updateGallery = (gallery: EventPhoto[]) =>
    updateAll({ ...content, gallery });

  return (
    <PageEditorShell
      title="Edit Catering Page Content"
      previewHref="/catering"
      previewLabel="Preview Catering"
      loading={loading}
      saving={saving}
      savedToast={savedToast}
      errorMsg={errorMsg}
      onSubmit={handleSave}
    >
      <EditorCard title="1. Catering Banner">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput
            label="Section Heading"
            value={content.banner.sectionName}
            onChange={(v) => updateBanner("sectionName", v)}
          />
          <EditorInput
            label="Eyebrow"
            value={content.banner.eyebrow}
            onChange={(v) => updateBanner("eyebrow", v)}
          />
          <EditorTextarea
            className="sm:col-span-2"
            label="Description"
            value={content.banner.description}
            onChange={(v) => updateBanner("description", v)}
          />
        </div>
      </EditorCard>

      <EditorCard title="2. Event Showcase Gallery">
        <CateringGalleryEditor
          photos={content.gallery ?? GOVERNMENT_EVENT_PHOTOS}
          onChange={updateGallery}
        />
      </EditorCard>

      <CateringCoreSectionsEditor content={content} onChange={updateAll} />
      <CateringJourneySectionsEditor content={content} onChange={updateAll} />
    </PageEditorShell>
  );
}
