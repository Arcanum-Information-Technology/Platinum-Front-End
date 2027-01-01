import { X } from "lucide-react";
import type { FormEvent } from "react";
import type { CmsPage, PageStatus } from "@/lib/adminTypes";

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

interface PageFormModalProps {
  editingPage: CmsPage | null;
  title: string;
  slug: string;
  template: string;
  sectionsCount: number;
  status: PageStatus;
  saving: boolean;
  errorMsg: string | null;
  onChangeTitle: (v: string) => void;
  onChangeSlug: (v: string) => void;
  onChangeTemplate: (v: string) => void;
  onChangeSectionsCount: (v: number) => void;
  onChangeStatus: (v: PageStatus) => void;
  onClose: () => void;
  onSubmit: (e: FormEvent) => void;
}

export function PageFormModal({
  editingPage,
  title,
  slug,
  template,
  sectionsCount,
  status,
  saving,
  errorMsg,
  onChangeTitle,
  onChangeSlug,
  onChangeTemplate,
  onChangeSectionsCount,
  onChangeStatus,
  onClose,
  onSubmit,
}: PageFormModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4 backdrop-blur-xs">
      <form
        onSubmit={onSubmit}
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
            onClick={onClose}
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
              value={title}
              onChange={(e) => onChangeTitle(e.target.value)}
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
                value={slug}
                onChange={(e) => onChangeSlug(e.target.value)}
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
                value={template}
                onChange={(e) => onChangeTemplate(e.target.value)}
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
                value={sectionsCount}
                onChange={(e) => onChangeSectionsCount(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-[#C99A3D] focus:bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                Status
              </label>
              <select
                value={editingPage?.isSystem ? "published" : status}
                onChange={(e) => onChangeStatus(e.target.value as PageStatus)}
                disabled={Boolean(editingPage?.isSystem)}
                className="mt-1.5 w-full rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-[#C99A3D] focus:bg-white disabled:opacity-60"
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
            onClick={onClose}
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
  );
}
