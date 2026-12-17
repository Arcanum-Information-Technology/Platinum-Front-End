"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  DEFAULT_HOME_CONTENT,
  mergeHomeContent,
  type HomePageContent,
} from "@/lib/homeContent";
import { fetchPageBySlug, updatePageApi } from "@/lib/api";
import { PageEditorShell } from "@/components/admin/editors/PageEditorShell";
import { HomePrimarySections } from "@/components/admin/editors/home/HomePrimarySections";
import { HomeSecondarySections } from "@/components/admin/editors/home/HomeSecondarySections";

export default function AdminHomePageEditor() {
  const [pageId, setPageId] = useState<number | null>(null);
  const [content, setContent] = useState<HomePageContent>(DEFAULT_HOME_CONTENT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchPageBySlug("/")
      .then((page) => {
        if (page) {
          setPageId(page.id);
          setContent(mergeHomeContent(page.sections as Partial<HomePageContent>));
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const updateSection = <
    S extends keyof HomePageContent,
    K extends keyof HomePageContent[S]
  >(
    section: S,
    key: K,
    value: HomePageContent[S][K]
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
      setErrorMsg("Home page record not found in MySQL.");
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
      setErrorMsg("Failed to save Home page content.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageEditorShell
      title="Edit Home Page Content"
      previewHref="/"
      previewLabel="Preview Home"
      loading={loading}
      saving={saving}
      savedToast={savedToast}
      errorMsg={errorMsg}
      onSubmit={handleSave}
    >
      <HomePrimarySections content={content} updateSection={updateSection} />
      <HomeSecondarySections content={content} updateSection={updateSection} />
    </PageEditorShell>
  );
}
