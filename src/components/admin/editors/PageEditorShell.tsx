import Link from "next/link";
import { ArrowLeft, CheckCircle2, ExternalLink, Save } from "lucide-react";
import type { FormEvent, ReactNode } from "react";

interface PageEditorShellProps {
  title: string;
  previewHref: string;
  previewLabel: string;
  loading: boolean;
  saving: boolean;
  savedToast: boolean;
  errorMsg: string | null;
  onSubmit: (e: FormEvent) => void;
  children: ReactNode;
}

export function PageEditorShell({
  title,
  previewHref,
  previewLabel,
  loading,
  saving,
  savedToast,
  errorMsg,
  onSubmit,
  children,
}: PageEditorShellProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="sticky top-16 z-20 -mx-4 px-4 py-4 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10 bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#E6DFD3] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/admin/pages"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#855D19] hover:text-[#9C7024]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Pages &amp; Page Builder
          </Link>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-gray-900">
            {title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {errorMsg && (
            <span className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700">
              {errorMsg}
            </span>
          )}
          {savedToast && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Saved to MySQL
            </span>
          )}
          <Link
            href={previewHref}
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-gray-800 hover:border-[#C99A3D] hover:text-[#855D19]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            {previewLabel}
          </Link>
          <button
            type="submit"
            disabled={saving || loading}
            className="inline-flex items-center gap-2 rounded-xl bg-[#C99A3D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9C7024] disabled:opacity-60 cursor-pointer shadow-2xs"
          >
            <Save className="h-3.5 w-3.5" />
            {loading ? "Loading..." : saving ? "Saving..." : "Save All Sections"}
          </button>
        </div>
      </div>

      {children}
    </form>
  );
}
