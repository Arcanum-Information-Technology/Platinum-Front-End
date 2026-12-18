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
    setFormSlug("");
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
    formTemplate,
    setFormTemplate,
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
    handleDuplicate,
    handleDelete,
  };
}
