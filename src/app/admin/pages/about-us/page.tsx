"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  DEFAULT_ABOUT_CONTENT,
  mergeAboutContent,
  type AboutPageContent,
} from "@/lib/aboutContent";
import { fetchPageBySlug, updatePageApi } from "@/lib/api";
import { PageEditorShell } from "@/components/admin/editors/PageEditorShell";
import { AboutTopSections } from "@/components/admin/editors/about/AboutTopSections";
import { AboutBottomSections } from "@/components/admin/editors/about/AboutBottomSections";

export default function AdminAboutPageEditor() {
  const [pageId, setPageId] = useState<number | null>(null);
  const [content, setContent] = useState<AboutPageContent>(
    DEFAULT_ABOUT_CONTENT
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchPageBySlug("/about-us")
      .then((page) => {
        if (page) {
          setPageId(page.id);
          setContent(
            mergeAboutContent(page.sections as Partial<AboutPageContent>)
          );
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const updateSection = <
    S extends keyof AboutPageContent,
    K extends keyof AboutPageContent[S]
  >(
    section: S,
    key: K,
    value: AboutPageContent[S][K]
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
    if (!pageId) {
      setErrorMsg("About Us page record not found in MySQL.");
      return;
    }
    setSaving(true);
    setErrorMsg(null);
    try {
      await updatePageApi(pageId, {
        sections: content as unknown as Record<string, unknown>,
      });
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3000);
    } catch {
      setErrorMsg("Failed to save About Us page content.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageEditorShell
      title="Edit About Us Page Content"
      previewHref="/about-us"
      previewLabel="Preview About Us"
      loading={loading}
      saving={saving}
      savedToast={savedToast}
      errorMsg={errorMsg}
      onSubmit={handleSave}
    >
      <AboutTopSections content={content} updateSection={updateSection} />
      <AboutBottomSections content={content} updateSection={updateSection} />
    </PageEditorShell>
  );
}
