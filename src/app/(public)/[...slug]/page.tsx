import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import AboutFooter from "@/components/about-us/AboutFooter";
import { fetchPageBySlug } from "@/lib/api";
import { buildPageMetadata, PageSeoJsonLd } from "@/lib/seo/pageSeo";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CustomSectionBlock } from "@/components/admin/editors/CustomSectionsEditor";

interface CustomPageSections {
  eyebrow?: string;
  subtitle?: string;
  body?: string;
  customSections?: CustomSectionBlock[];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const fullSlug = `/${slug.join("/")}`;
  const page = await fetchPageBySlug(fullSlug);
  const sections = (page?.sections ?? {}) as CustomPageSections;
  return buildPageMetadata(
    fullSlug,
    page?.title ? `${page.title} | Platinum Hospitality` : undefined,
    sections.subtitle || sections.body?.slice(0, 155)
  );
}

async function CustomCmsContent({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const fullSlug = `/${slug.join("/")}`;
  const page = await fetchPageBySlug(fullSlug);

  if (!page || page.status !== "published") {
    notFound();
  }

  const sections = (page.sections ?? {}) as CustomPageSections;
  const eyebrow = sections.eyebrow || page.template || "Platinum Hospitality";
  const subtitle = sections.subtitle || "";
  const customSections = Array.isArray(sections.customSections)
    ? sections.customSections
    : [];
  const body =
    sections.body ??
    (customSections.length === 0
      ? "This page was created in Platinum Hospitality CMS. Edit its content from Admin → Pages & Sections."
      : "");

  return (
    <div className="min-h-screen w-full bg-[#FAF6EE] text-[#1A1D24] flex flex-col">
      <PageSeoJsonLd
        slug={fullSlug}
        fallbackTitle={page.title}
        fallbackDescription={sections.subtitle || sections.body?.slice(0, 155)}
      />
      <section className="relative bg-[#0B0D12] text-white pb-16 pt-28 sm:pt-36 border-b border-[#C9A45C]/30">
        <Navbar />
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-7 h-px bg-[#d4af63]/80" />
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#e6cf9f]">
              {eyebrow}
            </span>
            <span className="w-7 h-px bg-[#d4af63]/80" />
          </div>
          <h1 className="font-serif font-normal text-3xl sm:text-5xl text-[#FAF6EE]">
            {page.title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-300/90 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </section>

      <main className="flex-1 w-full">
        {body.trim() && (
          <div className="max-w-4xl w-full mx-auto px-5 sm:px-8 py-14 sm:py-20">
            <div className="rounded-2xl border border-[#E6DFD3] bg-white p-8 sm:p-12 shadow-sm space-y-5">
              {body.split(/\n\s*\n/).map((para, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base leading-relaxed text-[#3A3F4B] whitespace-pre-line"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        )}

        {customSections.map((sec) => {
          const isDark = sec.theme === "dark";
          return (
            <section
              key={sec.id}
              className={`w-full py-16 sm:py-22 border-t ${
                isDark
                  ? "bg-[#0B0D12] text-[#F6F1E7] border-[#D4AF63]/25"
                  : "bg-[#FAF6EE] text-[#1A1D24] border-[#C9A45C]/25"
              }`}
            >
              <div
                className={`max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 ${
                  sec.image
                    ? "grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14"
                    : "max-w-4xl text-center"
                }`}
              >
                <div className={sec.image ? "lg:col-span-6 space-y-4" : "space-y-4"}>
                  {sec.eyebrow && (
                    <p
                      className={`text-[11px] font-semibold tracking-[0.22em] uppercase ${
                        isDark ? "text-[#E6CF9F]" : "text-[#8A631D]"
                      }`}
                    >
                      {sec.eyebrow}
                    </p>
                  )}
                  <h2 className="font-serif font-normal text-3xl sm:text-4xl tracking-tight">
                    {sec.heading}
                  </h2>
                  {sec.body && (
                    <div className="space-y-3">
                      {sec.body.split(/\n\s*\n/).map((para, i) => (
                        <p
                          key={i}
                          className={`text-sm sm:text-base leading-relaxed whitespace-pre-line ${
                            isDark ? "text-[#D6D0C4]" : "text-[#3A3F4B]"
                          }`}
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  )}
                  {sec.ctaLabel && sec.ctaHref && (
                    <div className="pt-2">
                      <Link
                        href={sec.ctaHref}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold uppercase tracking-wider hover:brightness-105 transition-all"
                      >
                        <span>{sec.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>

                {sec.image && (
                  <div className="lg:col-span-6">
                    <div className="overflow-hidden rounded-2xl border border-[#C9A45C]/30 shadow-lg">
                      <img
                        src={sec.image}
                        alt={sec.heading}
                        className="w-full h-72 sm:h-96 object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </main>

      <AboutFooter />
    </div>
  );
}

export default function CustomCmsPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF6EE]" />}>
      <CustomCmsContent params={params} />
    </Suspense>
  );
}
