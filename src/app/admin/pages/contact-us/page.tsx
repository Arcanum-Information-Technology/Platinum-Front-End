"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  DEFAULT_CONTACT_PAGE_CONTENT,
  type ContactPageContent,
} from "@/lib/subpageContent";
import { fetchPageBySlug, updatePageApi } from "@/lib/api";
import { PageEditorShell } from "@/components/admin/editors/PageEditorShell";
import {
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "@/components/admin/editors/EditorFields";

export default function AdminContactPageEditor() {
  const [pageId, setPageId] = useState<number | null>(null);
  const [content, setContent] = useState<ContactPageContent>(
    DEFAULT_CONTACT_PAGE_CONTENT
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchPageBySlug("/contact-us")
      .then((page) => {
        if (page) {
          setPageId(page.id);
          const sec = page.sections as Partial<ContactPageContent> | undefined;
          if (sec?.hero) {
            setContent({
              hero: { ...DEFAULT_CONTACT_PAGE_CONTENT.hero, ...sec.hero },
            });
          }
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!pageId) return setErrorMsg("Contact Us page record not found.");
    setSaving(true);
    setErrorMsg(null);
    try {
      await updatePageApi(pageId, {
        sections: content as unknown as Record<string, unknown>,
      });
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3000);
    } catch {
      setErrorMsg("Failed to save Contact Us page content.");
    } finally {
      setSaving(false);
    }
  };

  const updateHero = (key: keyof ContactPageContent["hero"], val: string) => {
    setContent((prev) => ({ ...prev, hero: { ...prev.hero, [key]: val } }));
    if (savedToast) setSavedToast(false);
  };

  return (
    <PageEditorShell
      title="Edit Contact Us Page Content"
      previewHref="/contact-us"
      previewLabel="Preview Contact Us"
      loading={loading}
      saving={saving}
      savedToast={savedToast}
      errorMsg={errorMsg}
      onSubmit={handleSave}
    >
      <EditorCard title="1. Contact Hero Banner">
        <div className="grid gap-4 sm:grid-cols-3">
          <EditorInput
            label="Badge"
            value={content.hero.badge}
            onChange={(v) => updateHero("badge", v)}
          />
          <EditorInput
            label="Title Start"
            value={content.hero.titleStart}
            onChange={(v) => updateHero("titleStart", v)}
          />
          <EditorInput
            label="Title Highlight (Gold)"
            value={content.hero.titleHighlight}
            onChange={(v) => updateHero("titleHighlight", v)}
          />
          <EditorTextarea
            className="sm:col-span-3"
            label="Subtitle"
            value={content.hero.subtitle}
            onChange={(v) => updateHero("subtitle", v)}
          />
        </div>
      </EditorCard>
    </PageEditorShell>
  );
}
