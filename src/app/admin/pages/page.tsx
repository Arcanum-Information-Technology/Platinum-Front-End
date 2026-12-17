"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Plus, Search } from "lucide-react";
import type { CmsPage, PageStatus } from "@/lib/adminTypes";
import {
  createPageApi,
  deletePageApi,
  fetchPages,
  updatePageApi,
} from "@/lib/api";
import { PagesTable } from "@/components/admin/pages/PagesTable";
import { PageFormModal } from "@/components/admin/pages/PageFormModal";

export default function AdminPagesBuilderPage() {
  const [pages, setPages] = useState<CmsPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | PageStatus>("all");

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

      <PagesTable
        pages={filtered}
        loading={loading}
        onToggleStatus={handleToggleStatus}
        onEditModal={openEditModal}
        onDuplicate={handleDuplicate}
        onDelete={handleDelete}
      />

      {modalOpen && (
        <PageFormModal
          editingPage={editingPage}
          title={formTitle}
          slug={formSlug}
          template={formTemplate}
          sectionsCount={formSectionsCount}
          status={formStatus}
          saving={saving}
          errorMsg={errorMsg}
          onChangeTitle={setFormTitle}
          onChangeSlug={setFormSlug}
          onChangeTemplate={setFormTemplate}
          onChangeSectionsCount={setFormSectionsCount}
          onChangeStatus={setFormStatus}
          onClose={() => setModalOpen(false)}
          onSubmit={handleSave}
        />
      )}
    </div>
  );
}
