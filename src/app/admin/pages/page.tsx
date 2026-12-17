"use client";

import { Plus, Search } from "lucide-react";
import type { PageStatus } from "@/lib/adminTypes";
import { PagesTable } from "@/components/admin/pages/PagesTable";
import { PageFormModal } from "@/components/admin/pages/PageFormModal";
import { usePagesManager } from "@/components/admin/pages/usePagesManager";

export default function AdminPagesBuilderPage() {
  const m = usePagesManager();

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
          onClick={m.openCreateModal}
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
            value={m.search}
            onChange={(e) => m.setSearch(e.target.value)}
            placeholder="Search pages by title or slug..."
            className="w-full bg-transparent outline-none placeholder:text-gray-500 text-sm"
          />
        </div>

        <select
          value={m.statusFilter}
          onChange={(e) =>
            m.setStatusFilter(e.target.value as "all" | PageStatus)
          }
          className="rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2 text-sm font-medium text-gray-800 outline-none focus:border-[#C99A3D] focus:bg-white cursor-pointer"
        >
          <option value="all">All Statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      <PagesTable
        pages={m.filtered}
        loading={m.loading}
        onToggleStatus={m.handleToggleStatus}
        onEditModal={m.openEditModal}
        onDuplicate={m.handleDuplicate}
        onDelete={m.handleDelete}
      />

      {m.modalOpen && (
        <PageFormModal
          editingPage={m.editingPage}
          title={m.formTitle}
          slug={m.formSlug}
          template={m.formTemplate}
          sectionsCount={m.formSectionsCount}
          status={m.formStatus}
          saving={m.saving}
          errorMsg={m.errorMsg}
          onChangeTitle={m.setFormTitle}
          onChangeSlug={m.setFormSlug}
          onChangeTemplate={m.setFormTemplate}
          onChangeSectionsCount={m.setFormSectionsCount}
          onChangeStatus={m.setFormStatus}
          onClose={() => m.setModalOpen(false)}
          onSubmit={m.handleSave}
        />
      )}
    </div>
  );
}
