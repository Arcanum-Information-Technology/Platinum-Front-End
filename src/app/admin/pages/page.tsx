"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Copy,
  Eye,
  LayoutGrid,
  Layers,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import type { CmsPage, PageStatus } from "@/lib/adminTypes";
import {
  createPageApi,
  deletePageApi,
  fetchPages,
  updatePageApi,
} from "@/lib/api";

const TEMPLATE_OPTIONS = [
  "Home",
  "About",
  "Brands",
  "Catering",
  "Franchise",
  "Contact",
  "Brand",
  "Landing",
];

function getPageEditorHref(slug: string): string | null {
  if (slug === "/") return "/admin/pages/home";
  if (slug === "/about-us") return "/admin/pages/about-us";
  if (slug === "/brands") return "/admin/pages/brands";
  if (slug === "/franchise") return "/admin/pages/franchise";
  if (slug === "/contact-us") return "/admin/pages/contact-us";
  if (slug === "/catering") return "/admin/pages/catering";
  if (slug.startsWith("/brands/")) return slug.replace("/brands/", "/admin/brands/");
  return null;
}

export default function AdminPagesBuilderPage() {
  const [pages, setPages] = useState<CmsPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | PageStatus>("all");

  // Create / Edit Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPage, setEditingPage] = useState<CmsPage | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [formTemplate, setFormTemplate] = useState("Landing");
  const [formSectionsCount, setFormSectionsCount] = useState(1);
  const [formStatus, setFormStatus] = useState<PageStatus>("published");
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchPages()
      .then(setPages)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return pages.filter((p) => {
      const matchesStatus =
        statusFilter === "all" || p.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [pages, search, statusFilter]);

  const openCreateModal = () => {
    setEditingPage(null);
    setFormTitle("");
    setFormSlug("/");
    setFormTemplate("Landing");
    setFormSectionsCount(1);
    setFormStatus("published");
    setErrorMsg(null);
    setModalOpen(true);
  };

  const openEditModal = (page: CmsPage) => {
    setEditingPage(page);
    setFormTitle(page.title);
    setFormSlug(page.slug);
    setFormTemplate(page.template);
    setFormSectionsCount(page.sectionsCount);
    setFormStatus(page.status);
    setErrorMsg(null);
    setModalOpen(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);

    try {
      if (editingPage) {
        const updated = await updatePageApi(editingPage.id, {
          title: formTitle,
          slug: formSlug,
          template: formTemplate,
          sectionsCount: Number(formSectionsCount),
          status: formStatus,
        });
        setPages((prev) =>
          prev.map((p) => (p.id === updated.id ? updated : p))
        );
      } else {
        const created = await createPageApi({
          title: formTitle,
          slug: formSlug,
          template: formTemplate,
          sectionsCount: Number(formSectionsCount),
          status: formStatus,
        });
        setPages((prev) => [...prev, created]);
      }
      setModalOpen(false);
    } catch {
      setErrorMsg("Could not save page. Make sure the slug is unique.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (page: CmsPage) => {
    const nextStatus: PageStatus =
      page.status === "published" ? "draft" : "published";
    setPages((prev) =>
      prev.map((p) => (p.id === page.id ? { ...p, status: nextStatus } : p))
    );
    try {
      await updatePageApi(page.id, { status: nextStatus });
    } catch {
      // Revert if failed
      setPages((prev) =>
        prev.map((p) => (p.id === page.id ? { ...p, status: page.status } : p))
      );
    }
  };

  const handleDuplicate = async (page: CmsPage) => {
    const suffix = Math.floor(10 + Math.random() * 90);
    try {
      const created = await createPageApi({
        title: `${page.title} (Copy)`,
        slug: `${page.slug === "/" ? "/home" : page.slug}-copy-${suffix}`,
        template: page.template,
        sectionsCount: page.sectionsCount,
        status: "draft",
      });
      setPages((prev) => [...prev, created]);
    } catch {
      // Ignore duplicate error
    }
  };

  const handleDelete = async (page: CmsPage) => {
    if (page.isSystem) return;
    setPages((prev) => prev.filter((p) => p.id !== page.id));
    try {
      await deletePageApi(page.id);
    } catch {
      // Ignore if already deleted
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            Pages &amp; Page Builder
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage CMS pages, custom landing pages, and section layouts
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-950 hover:bg-[#C99A3D] hover:text-white transition-colors cursor-pointer shadow-xs"
        >
          <Plus className="h-4 w-4" />
          Create New Page
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center rounded-2xl border border-[#E6DFD3] bg-white p-4 shadow-2xs">
        <div className="flex items-center gap-2 rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2 text-sm text-gray-900 sm:w-80 focus-within:border-[#C99A3D] focus-within:bg-white">
          <Search className="h-4 w-4 text-gray-500 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search pages by title or slug..."
            className="w-full bg-transparent outline-none placeholder:text-gray-500 text-sm"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as "all" | PageStatus)
          }
          className="rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2 text-sm font-medium text-gray-800 outline-none focus:border-[#C99A3D] focus:bg-white cursor-pointer"
        >
          <option value="all">All Statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      {/* Pages Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#EFEAE0] bg-[#FAF8F4] text-xs font-bold uppercase tracking-[0.08em] text-gray-600">
              <tr>
                <th className="px-5 py-3.5">Page Title</th>
                <th className="px-5 py-3.5">URL Slug</th>
                <th className="px-5 py-3.5">Template</th>
                <th className="px-5 py-3.5">Sections</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EDE4]">
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-sm text-gray-500"
                  >
                    Loading pages from MySQL...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-sm text-gray-500"
                  >
                    No pages match your search.
                  </td>
                </tr>
              ) : (
                filtered.map((page) => (
                  <tr
                    key={page.id}
                    className="hover:bg-[#FAF8F4]/70 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-900">
                          {page.title}
                        </span>
                        {page.isSystem && (
                          <span className="rounded-md border border-gray-200 bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-600">
                            System
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-gray-600">
                      {page.slug}
                    </td>
                    <td className="px-5 py-4 font-medium text-gray-700">
                      {page.template}
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C99A3D]/35 bg-[#FAF2E1] px-2.5 py-1 text-xs font-semibold text-[#855D19]">
                        <Layers className="h-3 w-3" />
                        {page.sectionsCount} Sections
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(page)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold capitalize cursor-pointer ${
                          page.status === "published"
                            ? "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
                            : "bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
                        }`}
                        title="Click to toggle status"
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            page.status === "published"
                              ? "bg-emerald-600"
                              : "bg-amber-600"
                          }`}
                        />
                        {page.status}
                      </button>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <Link
                          href={page.slug}
                          target="_blank"
                          className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                          title="View live page"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        {(() => {
                          const editorHref = getPageEditorHref(page.slug);
                          return editorHref ? (
                            <>
                              <Link
                                href={editorHref}
                                className="rounded-lg p-1.5 text-[#855D19] hover:bg-[#FAF2E1]"
                                title={`Edit ${page.title} sections`}
                              >
                                <LayoutGrid className="h-4 w-4" />
                              </Link>
                              <Link
                                href={editorHref}
                                className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                                title={`Edit ${page.title} content`}
                              >
                                <Pencil className="h-4 w-4" />
                              </Link>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => openEditModal(page)}
                                className="rounded-lg p-1.5 text-[#855D19] hover:bg-[#FAF2E1] cursor-pointer"
                                title="Configure sections"
                              >
                                <LayoutGrid className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => openEditModal(page)}
                                className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900 cursor-pointer"
                                title="Edit page"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                            </>
                          );
                        })()}
                        <button
                          type="button"
                          onClick={() => handleDuplicate(page)}
                          className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900 cursor-pointer"
                          title="Duplicate page"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                        {!page.isSystem && (
                          <button
                            type="button"
                            onClick={() => handleDelete(page)}
                            className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                            title="Delete page"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Page Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between border-b border-[#EFEAE0] pb-3.5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#855D19]">
                  Page Builder
                </p>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingPage ? `Edit "${editingPage.title}"` : "Create New Page"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {errorMsg && (
              <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700">
                {errorMsg}
              </p>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                  Page Title
                </label>
                <input
                  required
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g., Ramadan Experiences"
                  className="mt-1.5 w-full rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-[#C99A3D] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                    URL Slug
                  </label>
                  <input
                    required
                    type="text"
                    value={formSlug}
                    onChange={(e) => setFormSlug(e.target.value)}
                    disabled={Boolean(editingPage?.isSystem)}
                    placeholder="/ramadan-experiences"
                    className="mt-1.5 w-full rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-[#C99A3D] focus:bg-white disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                    Template
                  </label>
                  <select
                    value={formTemplate}
                    onChange={(e) => setFormTemplate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-[#C99A3D] focus:bg-white"
                  >
                    {TEMPLATE_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                    Sections Count
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={formSectionsCount}
                    onChange={(e) =>
                      setFormSectionsCount(Number(e.target.value))
                    }
                    className="mt-1.5 w-full rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-[#C99A3D] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                    Status
                  </label>
                  <select
                    value={formStatus}
                    onChange={(e) =>
                      setFormStatus(e.target.value as PageStatus)
                    }
                    className="mt-1.5 w-full rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-[#C99A3D] focus:bg-white"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2.5 border-t border-[#EFEAE0] pt-4">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-gray-300 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-[#C99A3D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9C7024] disabled:opacity-60 cursor-pointer"
              >
                {saving
                  ? "Saving..."
                  : editingPage
                  ? "Save Changes"
                  : "Create Page"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
