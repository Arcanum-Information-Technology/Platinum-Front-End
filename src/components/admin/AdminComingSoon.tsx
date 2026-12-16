import Link from "next/link";
import { ArrowLeft, Construction } from "lucide-react";

interface AdminComingSoonProps {
  section: string;
  title: string;
  description: string;
}

export default function AdminComingSoon({
  section,
  title,
  description,
}: AdminComingSoonProps) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#855D19]">
          {section}
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
          {title}
        </h1>
        <p className="mt-1 text-sm text-gray-600">{description}</p>
      </div>

      <div className="rounded-2xl border border-[#E6DFD3] bg-white p-10 text-center shadow-2xs">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#FAF2E1] text-[#855D19]">
          <Construction className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-lg font-bold text-gray-900">
          Module Ready to Build
        </h2>
        <p className="mx-auto mt-1 max-w-md text-sm text-gray-600">
          This section is connected to the admin navigation. Let me know when you want to wire its MySQL table and editor UI.
        </p>
        <Link
          href="/admin"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#9C7024] px-4 py-2 text-sm font-semibold text-white hover:bg-[#855D19] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
