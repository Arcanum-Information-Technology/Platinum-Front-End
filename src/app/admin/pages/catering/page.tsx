"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  DEFAULT_CATERING_PAGE_CONTENT,
  type CateringPageContent,
} from "@/lib/subpageContent";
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

export default function AdminCateringPageEditor() {
  const [pageId, setPageId] = useState<number | null>(null);
  const [content, setContent] = useState<CateringPageContent>({
    ...DEFAULT_CATERING_PAGE_CONTENT,
    gallery: GOVERNMENT_EVENT_PHOTOS,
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
          const sec = page.sections as Partial<CateringPageContent> | undefined;
          setContent({
            banner: {
              ...DEFAULT_CATERING_PAGE_CONTENT.banner,
              ...sec?.banner,
            },
            gallery:
              sec?.gallery && sec.gallery.length > 0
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

  const updateBanner = (
    key: keyof CateringPageContent["banner"],
    val: string
  ) => {
    setContent((prev) => ({ ...prev, banner: { ...prev.banner, [key]: val } }));
    if (savedToast) setSavedToast(false);
  };

  const updateGallery = (gallery: EventPhoto[]) => {
    setContent((prev) => ({ ...prev, gallery }));
    if (savedToast) setSavedToast(false);
  };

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
    </PageEditorShell>
  );
}
