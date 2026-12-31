"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Eye, ExternalLink, MousePointerClick, Pencil, Save } from "lucide-react";
import type { CmsPage } from "@/lib/adminTypes";
import { fetchPages, updatePageApi } from "@/lib/api";
import {
  applyTextReplacements,
  getBaseSectionsForSlug,
} from "@/components/admin/pages/visualEditorHelpers";

function VisualEditorContent() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug") || "/";
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const editsRef = useRef<Map<string, string>>(new Map());

  const [page, setPage] = useState<CmsPage | null>(null);
  const [editMode, setEditMode] = useState(true);
  const editModeRef = useRef(true);
  const [editCount, setEditCount] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPages().then((pages) => {
      const found = pages.find((p) => p.slug === slug);
      if (found) setPage(found);
    });
  }, [slug]);

  const attachInlineEditing = useCallback(() => {
    const doc = iframeRef.current?.contentDocument;
    if (!doc?.body) return;

    doc.body.setAttribute("data-cms-mode", editModeRef.current ? "edit" : "navigate");

    if (!doc.getElementById("cms-visual-editor-style")) {
      const style = doc.createElement("style");
      style.id = "cms-visual-editor-style";
      style.textContent = `
        body[data-cms-mode="edit"] [data-cms-editable]:hover { outline: 2px dashed #C99A3D !important; outline-offset: 3px; cursor: text !important; }
        body[data-cms-mode="edit"] [data-cms-editable]:focus { outline: 2px solid #9C7024 !important; outline-offset: 3px; background: rgba(250, 242, 225, 0.35); border-radius: 4px; -webkit-text-fill-color: currentColor !important; }
        body[data-cms-mode="edit"] [data-cms-editable].text-gold-gradient:focus, body[data-cms-mode="edit"] [data-cms-editable].gold-text:focus { -webkit-text-fill-color: #e6c27a !important; color: #e6c27a !important; background-image: none !important; }
        body[data-cms-mode="edit"] [data-cms-editable].text-gold-dark:focus { -webkit-text-fill-color: #9A6F21 !important; color: #9A6F21 !important; background-image: none !important; }
      `;
      doc.head.appendChild(style);
    }

    if (!doc.body.dataset.cmsNavGuarded) {
      doc.body.dataset.cmsNavGuarded = "true";
      doc.addEventListener(
        "click",
        (e) => {
          if (!editModeRef.current) return;
          const anchor = (e.target as HTMLElement | null)?.closest("a");
          if (!anchor) return;
          const href = anchor.getAttribute("href") || "";
          const isSamePageHash =
            href.startsWith("#") || href.startsWith(`${slug}#`);
          if (!isSamePageHash) {
            e.preventDefault();
            e.stopPropagation();
          }
        },
        true
      );
    }

    const targets = doc.querySelectorAll<HTMLElement>(
      "h1, h2, h3, h4, p, span, a, button, li"
    );
    targets.forEach((el) => {
      if (el.children.length > 0) {
        return;
      }
      if (el.dataset.cmsBound === "true") {
        el.contentEditable = editModeRef.current ? "true" : "false";
        return;
      }
      const text = el.textContent?.replace(/\s+/g, " ").trim();
      if (!text || text.length < 2) return;

      el.dataset.cmsBound = "true";
      el.setAttribute("data-cms-editable", "true");
      el.setAttribute("data-cms-orig", text);
      el.contentEditable = editModeRef.current ? "true" : "false";

      el.addEventListener("click", (e) => {
        if (editModeRef.current && (el.tagName === "A" || el.tagName === "BUTTON")) {
          e.preventDefault();
        }
      });

      const recordEdit = () => {
        const orig = el.getAttribute("data-cms-orig") || "";
        const next = el.textContent?.replace(/\s+/g, " ").trim() || "";
        if (orig && next && orig !== next) {
          editsRef.current.set(orig, next);
          setEditCount(editsRef.current.size);
          setSaved(false);
        }
      };

      el.addEventListener("input", recordEdit);
      el.addEventListener("blur", recordEdit);
    });

    if (!doc.body.dataset.cmsObserved) {
      doc.body.dataset.cmsObserved = "true";
      const observer = new MutationObserver(() => {
        if (editModeRef.current) attachInlineEditing();
      });
      observer.observe(doc.body, { childList: true, subtree: true });
    }
  }, [slug]);

  useEffect(() => {
    editModeRef.current = editMode;
    const doc = iframeRef.current?.contentDocument;
    if (!doc?.body) return;
    if (editMode) {
      attachInlineEditing();
    } else {
      doc.body.setAttribute("data-cms-mode", "navigate");
      doc.querySelectorAll<HTMLElement>("[data-cms-editable]").forEach((el) => {
        el.contentEditable = "false";
      });
    }
  }, [editMode, attachInlineEditing]);

  const handleSave = async () => {
    if (!page) return;
    setSaving(true);
    setSaved(false);
    setError(null);
    try {
      const base = getBaseSectionsForSlug(page.slug, page.sections);
      const updatedSections = applyTextReplacements(
        base,
        editsRef.current
      ) as Record<string, unknown>;
      const updated = await updatePageApi(page.id, { sections: updatedSections });
      setPage(updated);
      const doc = iframeRef.current?.contentDocument;
      doc?.querySelectorAll<HTMLElement>("[data-cms-editable]").forEach((el) => {
        const next = el.textContent?.replace(/\s+/g, " ").trim();
        if (next) el.setAttribute("data-cms-orig", next);
      });
      editsRef.current.clear();
      setEditCount(0);
      setSaved(true);
    } catch {
      setError("Could not save visual edits.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6DFD3] bg-white px-5 py-3.5 shadow-2xs">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/pages"
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-[#FAF8F4] px-3 py-1.5 text-xs font-semibold text-gray-700 hover:border-[#C99A3D] hover:text-[#855D19]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Pages
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold text-gray-900">
                Visual Editor: {page?.title ?? slug}
              </h1>
              <span className="rounded-full border border-[#C99A3D]/40 bg-[#FAF2E1] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#855D19]">
                {slug}
              </span>
            </div>
            <p className="text-xs text-gray-600 flex items-center gap-1">
              <MousePointerClick className="h-3.5 w-3.5 text-[#9C7024]" />
              Click any text on the page below to edit it inline, then click Save Changes.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {saved && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" /> Saved!
            </span>
          )}
          {error && <span className="text-xs font-medium text-rose-600">{error}</span>}
          <button
            type="button"
            onClick={() => setEditMode((m) => !m)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              editMode
                ? "border-[#C99A3D] bg-[#FAF2E1] text-[#855D19]"
                : "border-gray-300 bg-white text-gray-700 hover:border-[#C99A3D]"
            }`}
          >
            {editMode ? (
              <>
                <Pencil className="h-3.5 w-3.5" />
                <span>Editing: ON</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                <span>Preview / Navigate</span>
              </>
            )}
          </button>
          <Link
            href={slug}
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-700 hover:border-[#C99A3D]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Live Page
          </Link>
          <button
            type="button"
            disabled={saving || !page}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#9C7024] px-4 py-2 text-xs font-semibold text-white hover:bg-[#825B1A] disabled:opacity-50 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            {saving
              ? "Saving..."
              : editCount > 0
              ? `Save Changes (${editCount})`
              : "Save Changes"}
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-sm">
        <iframe
          ref={iframeRef}
          src={slug}
          title={`Visual editor for ${slug}`}
          onLoad={attachInlineEditing}
          className="h-[78vh] w-full border-0"
        />
      </div>
    </div>
  );
}

export default function VisualPageEditorPage() {
  return (
    <Suspense fallback={<p className="p-6 text-sm text-gray-500">Loading visual editor...</p>}>
      <VisualEditorContent />
    </Suspense>
  );
}
