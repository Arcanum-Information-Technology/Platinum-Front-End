import { useEffect, useMemo, useState, type FormEvent } from "react";
import type { CmsPage, PageStatus } from "@/lib/adminTypes";
import {
  createPageApi,
  deletePageApi,
  fetchPages,
  updatePageApi,
} from "@/lib/api";

export function usePagesManager() {
  const [pages, setPages] = useState<CmsPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | PageStatus>("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingPage, setEditingPage] = useState<CmsPage | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [formShowInNav, setFormShowInNav] = useState(true);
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
    setFormSlug("");
    setFormShowInNav(true);
    setFormSectionsCount(1);
    setFormStatus("published");
    setErrorMsg(null);
    setModalOpen(true);
  };

  const openEditModal = (page: CmsPage) => {
    setEditingPage(page);
    setFormTitle(page.title);
    setFormSlug(page.slug);
    const sec = (page.sections ?? {}) as { showInNav?: boolean };
    setFormShowInNav(sec.showInNav !== false);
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
        const existingSec =
          editingPage.sections && typeof editingPage.sections === "object"
            ? (editingPage.sections as Record<string, unknown>)
            : {};
        const updated = await updatePageApi(editingPage.id, {
          title: formTitle,
          slug: formSlug,
          template: editingPage.template || "Custom",
          sectionsCount: Number(formSectionsCount),
          sections: { ...existingSec, showInNav: formShowInNav },
          status: formStatus,
        });
        setPages((prev) =>
          prev.map((p) => (p.id === updated.id ? updated : p))
        );
      } else {
        const autoSlug =
          formSlug.trim() ||
          "/" +
          formTitle
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");
        const created = await createPageApi({
          title: formTitle,
          slug: autoSlug,
          template: "Custom",
          sectionsCount: Number(formSectionsCount),
          sections: { showInNav: formShowInNav },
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

  const handleDelete = async (page: CmsPage) => {
    if (page.isSystem) return;
    setPages((prev) => prev.filter((p) => p.id !== page.id));
    try {
      await deletePageApi(page.id);
    } catch {
      // Ignore if already deleted
    }
  };

  return {
    filtered,
    loading,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    modalOpen,
    setModalOpen,
    editingPage,
    formTitle,
    setFormTitle,
    formSlug,
    setFormSlug,
    formShowInNav,
    setFormShowInNav,
    formSectionsCount,
    setFormSectionsCount,
    formStatus,
    setFormStatus,
    saving,
    errorMsg,
    openCreateModal,
    openEditModal,
    handleSave,
    handleToggleStatus,
    handleDelete,
  };
}
