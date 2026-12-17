"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  DEFAULT_CONTACT_PAGE_CONTENT,
  mergeContactContent,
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
          setContent(
            mergeContactContent(page.sections as Partial<ContactPageContent>)
          );
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const updateSection = <
    S extends keyof ContactPageContent,
    K extends keyof ContactPageContent[S]
  >(
    section: S,
    key: K,
    value: ContactPageContent[S][K]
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
      {/* 1. Hero Banner */}
      <EditorCard title="1. Contact Hero Banner">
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

      {/* 2. Corporate Team Contact Info */}
      <EditorCard title="2. Corporate Contact Information">
        <div className="grid gap-4 sm:grid-cols-3">
          <EditorInput
            label="Badge"
            value={content.info.badge}
            onChange={(v) => updateSection("info", "badge", v)}
          />
          <EditorInput
            label="Title Start"
            value={content.info.titleStart}
            onChange={(v) => updateSection("info", "titleStart", v)}
          />
          <EditorInput
            label="Title Highlight (Gold)"
            value={content.info.titleHighlight}
            onChange={(v) => updateSection("info", "titleHighlight", v)}
          />
          <EditorTextarea
            className="sm:col-span-3"
            label="Description"
            value={content.info.description}
            onChange={(v) => updateSection("info", "description", v)}
          />
          <EditorInput
            label="Location"
            value={content.info.location}
            onChange={(v) => updateSection("info", "location", v)}
          />
          <EditorInput
            label="Phone"
            value={content.info.phone}
            onChange={(v) => updateSection("info", "phone", v)}
          />
          <EditorInput
            type="email"
            label="Email"
            value={content.info.email}
            onChange={(v) => updateSection("info", "email", v)}
          />
        </div>
      </EditorCard>

      {/* 3. Contact Form Card */}
      <EditorCard title="3. Contact Form Card">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput
            label="Form Heading"
            value={content.form.title}
            onChange={(v) => updateSection("form", "title", v)}
          />
          <EditorInput
            label="Submit Button Text"
            value={content.form.ctaText}
            onChange={(v) => updateSection("form", "ctaText", v)}
          />
          <EditorTextarea
            className="sm:col-span-2"
            label="Form Subtitle"
            value={content.form.subtitle}
            onChange={(v) => updateSection("form", "subtitle", v)}
          />
        </div>
      </EditorCard>
    </PageEditorShell>
  );
}
