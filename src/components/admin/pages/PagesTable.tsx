import Link from "next/link";
import { Copy, Eye, LayoutGrid, Layers, Pencil, Trash2 } from "lucide-react";
import type { CmsPage } from "@/lib/adminTypes";

export function getPageEditorHref(page: CmsPage): string {
  if (page.slug === "/") return "/admin/pages/home";
  if (page.slug === "/about-us") return "/admin/pages/about-us";
  if (page.slug === "/brands") return "/admin/pages/brands";
  if (page.slug === "/franchise") return "/admin/pages/franchise";
  if (page.slug === "/contact-us") return "/admin/pages/contact-us";
  if (page.slug === "/catering") return "/admin/pages/catering";
  if (page.slug.startsWith("/brands/")) {
    return page.slug.replace("/brands/", "/admin/brands/");
  }
  return `/admin/pages/${page.id}`;
}

interface PagesTableProps {
  pages: CmsPage[];
  loading: boolean;
  onToggleStatus: (page: CmsPage) => void;
  onEditModal: (page: CmsPage) => void;
  onDuplicate: (page: CmsPage) => void;
  onDelete: (page: CmsPage) => void;
}

export function PagesTable({
  pages,
  loading,
  onToggleStatus,
  onEditModal,
  onDuplicate,
  onDelete,
}: PagesTableProps) {
  return (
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
            ) : pages.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-10 text-center text-sm text-gray-500"
                >
                  No pages match your search.
                </td>
              </tr>
            ) : (
              pages.map((page) => {
                const editorHref = getPageEditorHref(page);
                return (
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
                        onClick={() => onToggleStatus(page)}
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
                        {editorHref ? (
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
                              onClick={() => onEditModal(page)}
                              className="rounded-lg p-1.5 text-[#855D19] hover:bg-[#FAF2E1] cursor-pointer"
                              title="Configure sections"
                            >
                              <LayoutGrid className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onEditModal(page)}
                              className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900 cursor-pointer"
                              title="Edit page"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() => onDuplicate(page)}
                          className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900 cursor-pointer"
                          title="Duplicate page"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                        {!page.isSystem && (
                          <button
                            type="button"
                            onClick={() => onDelete(page)}
                            className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                            title="Delete page"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
