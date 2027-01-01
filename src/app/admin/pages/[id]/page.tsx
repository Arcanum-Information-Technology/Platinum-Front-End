"use client";

import { use, useEffect, useState, type FormEvent } from "react";
import { fetchPages, updatePageApi } from "@/lib/api";
import type { CmsPage } from "@/lib/adminTypes";
import { PageEditorShell } from "@/components/admin/editors/PageEditorShell";
import {
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "@/components/admin/editors/EditorFields";
import { EntitySeoEditor } from "@/components/admin/seo/EntitySeoEditor";
import {
  CustomSectionsEditor,
  type CustomSectionBlock,
} from "@/components/admin/editors/CustomSectionsEditor";
import { DEFAULT_GLOBAL_SEO, type GlobalSeoSettings } from "@/lib/seo/types";
import { fetchGlobalSeo } from "@/lib/seo/service";

export default function CustomCmsPageEditor({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [page, setPage] = useState<CmsPage | null>(null);
  const [title, setTitle] = useState("");
  const [eyebrow, setEyebrow] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [body, setBody] = useState("");
  const [customSections, setCustomSections] = useState<CustomSectionBlock[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [globalSeo, setGlobalSeo] = useState<GlobalSeoSettings>(DEFAULT_GLOBAL_SEO);

  useEffect(() => {
    fetchGlobalSeo().then(setGlobalSeo);
  }, []);

  useEffect(() => {
    fetchPages()
      .then((pages) => {
        const found = pages.find((p) => String(p.id) === id);
        if (found) {
          setPage(found);
          setTitle(found.title);
          const s = (found.sections ?? {}) as {
            eyebrow?: string;
            subtitle?: string;
            body?: string;
            customSections?: CustomSectionBlock[];
          };
          setEyebrow(s.eyebrow ?? "");
          setSubtitle(s.subtitle ?? "");
          setBody(s.body ?? "");
          setCustomSections(
            Array.isArray(s.customSections) ? s.customSections : []
          );
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!page) return;
    setSaving(true);
    setSaved(false);
    setError(null);
    try {
      const existingSec =
        page.sections && typeof page.sections === "object"
          ? (page.sections as Record<string, unknown>)
          : {};
      await updatePageApi(page.id, {
        title,
        sectionsCount: 1 + (body.trim() ? 1 : 0) + customSections.length,
        sections: { ...existingSec, eyebrow, subtitle, body, customSections },
      });
      setSaved(true);
    } catch {
      setError("Failed to save page content.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-sm text-gray-500 p-6">Loading page editor...</p>;
  }

  if (!page) {
    return <p className="text-sm text-rose-600 p-6">Page not found.</p>;
  }

  return (
    <PageEditorShell
      title={`Edit ${page.title}`}
      previewHref={page.slug}
      previewLabel="Preview Page"
      loading={loading}
      saving={saving}
      savedToast={saved}
      errorMsg={error}
      onSubmit={handleSave}
    >
      <EditorCard title="1. Page Header">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput label="Page Title *" value={title} onChange={setTitle} />
          <EditorInput
            label="Eyebrow Label"
            value={eyebrow}
            onChange={setEyebrow}
          />
          <EditorTextarea
            className="sm:col-span-2"
            label="Subtitle"
            value={subtitle}
            onChange={setSubtitle}
            rows={2}
          />
        </div>
      </EditorCard>

      <EditorCard title="2. Page Body Content">
        <EditorTextarea
          label="Body Paragraphs (leave a blank line between paragraphs)"
          value={body}
          onChange={setBody}
          rows={10}
        />
      </EditorCard>

      <CustomSectionsEditor
        sections={customSections}
        onChange={setCustomSections}
      />

      <EntitySeoEditor
        entityType="page"
        entityKey={page.slug}
        entityName={page.title}
        fallbackTitle={`${page.title} | ${globalSeo.siteName}`}
        fallbackDescription={subtitle || body.slice(0, 155)}
        fallbackImage={globalSeo.defaultOgImage}
        globalSeo={globalSeo}
      />
    </PageEditorShell>
  );
}
