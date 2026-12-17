"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  DEFAULT_FRANCHISE_PAGE_CONTENT,
  mergeFranchiseContent,
  type FranchisePageContent,
} from "@/lib/subpageContent";
import { fetchPageBySlug, updatePageApi } from "@/lib/api";
import { PageEditorShell } from "@/components/admin/editors/PageEditorShell";
import {
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "@/components/admin/editors/EditorFields";

export default function AdminFranchisePageEditor() {
  const [pageId, setPageId] = useState<number | null>(null);
  const [content, setContent] = useState<FranchisePageContent>(
    DEFAULT_FRANCHISE_PAGE_CONTENT
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchPageBySlug("/franchise")
      .then((page) => {
        if (page) {
          setPageId(page.id);
          setContent(
            mergeFranchiseContent(page.sections as Partial<FranchisePageContent>)
          );
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const updateSection = <
    S extends keyof FranchisePageContent,
    K extends keyof FranchisePageContent[S]
  >(
    section: S,
    key: K,
    value: FranchisePageContent[S][K]
  ) => {
    setContent((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }));
    if (savedToast) setSavedToast(false);
    if (errorMsg) setErrorMsg(null);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!pageId) return setErrorMsg("Franchise page record not found.");
    setSaving(true);
    setErrorMsg(null);
    try {
      await updatePageApi(pageId, {
        sections: content as unknown as Record<string, unknown>,
      });
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3000);
    } catch {
      setErrorMsg("Failed to save Franchise page content.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageEditorShell
      title="Edit Franchise Page Content"
      previewHref="/franchise"
      previewLabel="Preview Franchise"
      loading={loading}
      saving={saving}
      savedToast={savedToast}
      errorMsg={errorMsg}
      onSubmit={handleSave}
    >
      {/* 1. Hero Banner */}
      <EditorCard title="1. Franchise Hero Banner">
        <div className="grid gap-4 sm:grid-cols-3">
          <EditorInput
            label="Badge"
            value={content.hero.badge}
            onChange={(v) => updateSection("hero", "badge", v)}
          />
          <EditorInput
            label="Title Start"
            value={content.hero.titleStart}
            onChange={(v) => updateSection("hero", "titleStart", v)}
          />
          <EditorInput
            label="Title Highlight (Gold)"
            value={content.hero.titleHighlight}
            onChange={(v) => updateSection("hero", "titleHighlight", v)}
          />
          <EditorTextarea
            className="sm:col-span-3"
            label="Subtitle"
            value={content.hero.subtitle}
            onChange={(v) => updateSection("hero", "subtitle", v)}
          />
        </div>
      </EditorCard>

      {/* 2. Franchise Application Section */}
      <EditorCard title="2. Franchise Application Form Section">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput
            label="Badge"
            value={content.application.badge}
            onChange={(v) => updateSection("application", "badge", v)}
          />
          <EditorInput
            label="Submit Button Text"
            value={content.application.ctaText}
            onChange={(v) => updateSection("application", "ctaText", v)}
          />
          <EditorInput
            label="Title Start"
            value={content.application.titleStart}
            onChange={(v) => updateSection("application", "titleStart", v)}
          />
          <EditorInput
            label="Title Highlight (Gold)"
            value={content.application.titleHighlight}
            onChange={(v) => updateSection("application", "titleHighlight", v)}
          />
          <EditorTextarea
            className="sm:col-span-2"
            label="Subtitle"
            value={content.application.subtitle}
            onChange={(v) => updateSection("application", "subtitle", v)}
          />
        </div>
      </EditorCard>

      {/* 3. Partnership Ecosystem & 4 Pillars */}
      <EditorCard title="3. Partnership Ecosystem & Pillars">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput
            label="Badge"
            value={content.ecosystem.badge}
            onChange={(v) => updateSection("ecosystem", "badge", v)}
          />
          <EditorInput
            label="Eyebrow"
            value={content.ecosystem.eyebrow}
            onChange={(v) => updateSection("ecosystem", "eyebrow", v)}
          />
          <EditorInput
            label="Title Start"
            value={content.ecosystem.titleStart}
            onChange={(v) => updateSection("ecosystem", "titleStart", v)}
          />
          <EditorInput
            label="Title Highlight (Gold)"
            value={content.ecosystem.titleHighlight}
            onChange={(v) => updateSection("ecosystem", "titleHighlight", v)}
          />
          <EditorTextarea
            className="sm:col-span-2"
            label="Description"
            value={content.ecosystem.description}
            onChange={(v) => updateSection("ecosystem", "description", v)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 pt-2">
          {content.ecosystem.pillars.map((pillar, idx) => (
            <div
              key={`pillar-${idx}`}
              className="rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-4 space-y-3"
            >
              <EditorInput
                label={`Pillar ${idx + 1} Title`}
                value={pillar.title}
                onChange={(v) => {
                  const next = [...content.ecosystem.pillars];
                  next[idx] = { ...pillar, title: v };
                  updateSection("ecosystem", "pillars", next);
                }}
              />
              <EditorTextarea
                rows={3}
                label="Description"
                value={pillar.description}
                onChange={(v) => {
                  const next = [...content.ecosystem.pillars];
                  next[idx] = { ...pillar, description: v };
                  updateSection("ecosystem", "pillars", next);
                }}
              />
            </div>
          ))}
        </div>
      </EditorCard>
    </PageEditorShell>
  );
}
