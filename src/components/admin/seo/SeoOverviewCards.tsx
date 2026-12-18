import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Code2,
  FileCheck2,
  Globe,
  ShieldCheck,
} from "lucide-react";

interface SeoOverviewCardsProps {
  globalConfigured: boolean;
  customPagesCount: number;
  missingSeoCount: number;
}

export function SeoOverviewCards({
  globalConfigured,
  customPagesCount,
  missingSeoCount,
}: SeoOverviewCardsProps) {
  const cards = [
    {
      label: "Global SEO Status",
      value: globalConfigured ? "Configured" : "Incomplete",
      sub: "Default meta & OG tags active",
      icon: Globe,
      tone: globalConfigured ? "text-emerald-700" : "text-amber-700",
    },
    {
      label: "Pages with Custom SEO",
      value: String(customPagesCount),
      sub: "Entities with tailored metadata",
      icon: CheckCircle2,
      tone: "text-[#855D19]",
    },
    {
      label: "Entities Missing SEO",
      value: String(missingSeoCount),
      sub: "Using global SEO fallback",
      icon: AlertCircle,
      tone: missingSeoCount > 0 ? "text-amber-700" : "text-emerald-700",
    },
    {
      label: "XML Sitemap",
      value: "Active",
      sub: "/sitemap.xml",
      href: "/sitemap.xml",
      icon: FileCheck2,
      tone: "text-emerald-700",
    },
    {
      label: "Robots.txt",
      value: "Active",
      sub: "/robots.txt",
      href: "/robots.txt",
      icon: ShieldCheck,
      tone: "text-emerald-700",
    },
    {
      label: "Structured Data",
      value: "Schema.org",
      sub: "JSON-LD auto-generated",
      icon: Code2,
      tone: "text-[#855D19]",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.label}
            className="rounded-2xl border border-[#E6DFD3] bg-white p-4 shadow-2xs flex items-start justify-between gap-3"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-gray-500">
                {c.label}
              </p>
              <p className={`mt-1 text-xl font-bold ${c.tone}`}>{c.value}</p>
              {c.href ? (
                <Link
                  href={c.href}
                  target="_blank"
                  className="mt-1 inline-block text-xs font-semibold text-[#855D19] hover:underline"
                >
                  {c.sub} →
                </Link>
              ) : (
                <p className="mt-1 text-xs text-gray-500">{c.sub}</p>
              )}
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FAF2E1] text-[#855D19] shrink-0">
              <Icon className="h-4 w-4" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
