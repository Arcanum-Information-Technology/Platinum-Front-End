"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ExternalLink, Save } from "lucide-react";
import {
  DEFAULT_HOME_CONTENT,
  mergeHomeContent,
  type HomePageContent,
} from "@/lib/homeContent";
import { fetchPageBySlug, updatePageApi } from "@/lib/api";

export default function AdminHomePageEditor() {
  const [pageId, setPageId] = useState<number | null>(null);
  const [content, setContent] = useState<HomePageContent>(DEFAULT_HOME_CONTENT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchPageBySlug("/")
      .then((page) => {
        if (page) {
          setPageId(page.id);
          setContent(mergeHomeContent(page.sections));
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const updateSection = <
    S extends keyof HomePageContent,
    K extends keyof HomePageContent[S]
  >(
    section: S,
    key: K,
    value: HomePageContent[S][K]
  ) => {
    setContent((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }));
    if (savedToast) setSavedToast(false);
    if (errorMsg) setErrorMsg(null);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!pageId) {
      setErrorMsg("Home page record not found in MySQL.");
      return;
    }
    setSaving(true);
    setErrorMsg(null);
    try {
      await updatePageApi(pageId, { sections: content });
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3000);
    } catch {
      setErrorMsg("Failed to save Home page content.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-[#C99A3D] focus:bg-white transition-all";
  const labelClass =
    "block text-xs font-bold uppercase tracking-[0.08em] text-gray-600";
  const cardClass =
    "rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-2xs space-y-4";

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Sticky Header */}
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
            Edit Home Page Content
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
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-gray-800 hover:border-[#C99A3D] hover:text-[#855D19]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Preview Home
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

      {/* 1. Hero Section */}
      <section className={cardClass}>
        <h2 className="text-lg font-bold text-gray-900 border-b border-[#EFEAE0] pb-3">
          1. Hero Section
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelClass}>Eyebrow</label>
            <input
              type="text"
              value={content.hero.eyebrow}
              onChange={(e) => updateSection("hero", "eyebrow", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Heading Line 1</label>
            <input
              type="text"
              value={content.hero.titleLine1}
              onChange={(e) => updateSection("hero", "titleLine1", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Heading Line 2 (Gold)</label>
            <input
              type="text"
              value={content.hero.titleLine2}
              onChange={(e) => updateSection("hero", "titleLine2", e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Subtitle</label>
            <textarea
              rows={2}
              value={content.hero.subtitle}
              onChange={(e) => updateSection("hero", "subtitle", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Primary CTA Button</label>
            <input
              type="text"
              value={content.hero.primaryCta}
              onChange={(e) => updateSection("hero", "primaryCta", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Secondary CTA Button</label>
            <input
              type="text"
              value={content.hero.secondaryCta}
              onChange={(e) => updateSection("hero", "secondaryCta", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* 2. Company Overview */}
      <section className={cardClass}>
        <h2 className="text-lg font-bold text-gray-900 border-b border-[#EFEAE0] pb-3">
          2. Company Overview
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Badge</label>
            <input
              type="text"
              value={content.overview.badge}
              onChange={(e) => updateSection("overview", "badge", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Title Start</label>
            <input
              type="text"
              value={content.overview.titleStart}
              onChange={(e) => updateSection("overview", "titleStart", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Title Highlight &amp; Line 2</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={content.overview.titleHighlight}
                onChange={(e) => updateSection("overview", "titleHighlight", e.target.value)}
                className={inputClass}
              />
              <input
                type="text"
                value={content.overview.titleLine2}
                onChange={(e) => updateSection("overview", "titleLine2", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
          <div className="sm:col-span-3">
            <label className={labelClass}>Overview Description</label>
            <textarea
              rows={3}
              value={content.overview.description}
              onChange={(e) => updateSection("overview", "description", e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-3">
            <label className={labelClass}>Executive Quote</label>
            <textarea
              rows={2}
              value={content.overview.quote}
              onChange={(e) => updateSection("overview", "quote", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Quote Attribution</label>
            <input
              type="text"
              value={content.overview.quoteAuthor}
              onChange={(e) => updateSection("overview", "quoteAuthor", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Quote Role</label>
            <input
              type="text"
              value={content.overview.quoteRole}
              onChange={(e) => updateSection("overview", "quoteRole", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Inquiry Card Title</label>
            <input
              type="text"
              value={content.overview.inquiryTitle}
              onChange={(e) => updateSection("overview", "inquiryTitle", e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-3">
            <label className={labelClass}>Inquiry Card Description</label>
            <textarea
              rows={2}
              value={content.overview.inquiryBody}
              onChange={(e) => updateSection("overview", "inquiryBody", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* 3. Culinary Brands Showcase */}
      <section className={cardClass}>
        <h2 className="text-lg font-bold text-gray-900 border-b border-[#EFEAE0] pb-3">
          3. Culinary Brands Showcase
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Badge</label>
            <input
              type="text"
              value={content.brandsShowcase.badge}
              onChange={(e) => updateSection("brandsShowcase", "badge", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Title Start</label>
            <input
              type="text"
              value={content.brandsShowcase.titleStart}
              onChange={(e) => updateSection("brandsShowcase", "titleStart", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Title Highlight (Gold)</label>
            <input
              type="text"
              value={content.brandsShowcase.titleHighlight}
              onChange={(e) => updateSection("brandsShowcase", "titleHighlight", e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-3">
            <label className={labelClass}>Subtitle</label>
            <input
              type="text"
              value={content.brandsShowcase.subtitle}
              onChange={(e) => updateSection("brandsShowcase", "subtitle", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* 4. Catering & Events */}
      <section className={cardClass}>
        <h2 className="text-lg font-bold text-gray-900 border-b border-[#EFEAE0] pb-3">
          4. Catering &amp; Events
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Eyebrow</label>
            <input
              type="text"
              value={content.catering.eyebrow}
              onChange={(e) => updateSection("catering", "eyebrow", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Title Line 1</label>
            <input
              type="text"
              value={content.catering.titleLine1}
              onChange={(e) => updateSection("catering", "titleLine1", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Title Line 2 (Gold)</label>
            <input
              type="text"
              value={content.catering.titleLine2}
              onChange={(e) => updateSection("catering", "titleLine2", e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-3">
            <label className={labelClass}>Description</label>
            <textarea
              rows={2}
              value={content.catering.description}
              onChange={(e) => updateSection("catering", "description", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* 5. Franchise Ecosystem */}
      <section className={cardClass}>
        <h2 className="text-lg font-bold text-gray-900 border-b border-[#EFEAE0] pb-3">
          5. Franchise Section
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Badge</label>
            <input
              type="text"
              value={content.franchise.badge}
              onChange={(e) => updateSection("franchise", "badge", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Sub-Eyebrow</label>
            <input
              type="text"
              value={content.franchise.subEyebrow}
              onChange={(e) => updateSection("franchise", "subEyebrow", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Title Start</label>
            <input
              type="text"
              value={content.franchise.titleStart}
              onChange={(e) => updateSection("franchise", "titleStart", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Title Highlight (Gold)</label>
            <input
              type="text"
              value={content.franchise.titleHighlight}
              onChange={(e) => updateSection("franchise", "titleHighlight", e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Description</label>
            <textarea
              rows={2}
              value={content.franchise.description}
              onChange={(e) => updateSection("franchise", "description", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* 6. Platinum Standard & Philosophy */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className={cardClass}>
          <h2 className="text-lg font-bold text-gray-900 border-b border-[#EFEAE0] pb-3">
            6. The Platinum Standard
          </h2>
          <div>
            <label className={labelClass}>Badge</label>
            <input
              type="text"
              value={content.platinumStandard.badge}
              onChange={(e) => updateSection("platinumStandard", "badge", e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Title Line 1</label>
              <input
                type="text"
                value={content.platinumStandard.titleLine1}
                onChange={(e) => updateSection("platinumStandard", "titleLine1", e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Title Line 2</label>
              <input
                type="text"
                value={content.platinumStandard.titleLine2}
                onChange={(e) => updateSection("platinumStandard", "titleLine2", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>Subtitle</label>
            <textarea
              rows={4}
              value={content.platinumStandard.subtitle}
              onChange={(e) => updateSection("platinumStandard", "subtitle", e.target.value)}
              className={`${inputClass} min-h-[110px] resize-y`}
            />
          </div>
        </section>

        <section className={cardClass}>
          <h2 className="text-lg font-bold text-gray-900 border-b border-[#EFEAE0] pb-3">
            7. Core Philosophy
          </h2>
          <div>
            <label className={labelClass}>Badge</label>
            <input
              type="text"
              value={content.philosophy.badge}
              onChange={(e) => updateSection("philosophy", "badge", e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Title Start</label>
              <input
                type="text"
                value={content.philosophy.titleStart}
                onChange={(e) => updateSection("philosophy", "titleStart", e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Title Highlight</label>
              <input
                type="text"
                value={content.philosophy.titleHighlight}
                onChange={(e) => updateSection("philosophy", "titleHighlight", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>Subtitle</label>
            <textarea
              rows={4}
              value={content.philosophy.subtitle}
              onChange={(e) => updateSection("philosophy", "subtitle", e.target.value)}
              className={`${inputClass} min-h-[110px] resize-y`}
            />
          </div>
        </section>
      </div>

      {/* 8. Contact, 10. Newsletter (2-col), 9. Reservations (Full Width) */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className={cardClass}>
          <h2 className="text-lg font-bold text-gray-900 border-b border-[#EFEAE0] pb-3">
            8. Get In Touch
          </h2>
          <div>
            <label className={labelClass}>Eyebrow</label>
            <input
              type="text"
              value={content.contact.eyebrow}
              onChange={(e) => updateSection("contact", "eyebrow", e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Title Start</label>
              <input
                type="text"
                value={content.contact.titleStart}
                onChange={(e) => updateSection("contact", "titleStart", e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Highlight</label>
              <input
                type="text"
                value={content.contact.titleHighlight}
                onChange={(e) => updateSection("contact", "titleHighlight", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>Description</label>
            <textarea
              rows={4}
              value={content.contact.description}
              onChange={(e) => updateSection("contact", "description", e.target.value)}
              className={`${inputClass} min-h-[110px] resize-y`}
            />
          </div>
        </section>

        <section className={cardClass}>
          <h2 className="text-lg font-bold text-gray-900 border-b border-[#EFEAE0] pb-3">
            10. Newsletter
          </h2>
          <div>
            <label className={labelClass}>Badge</label>
            <input
              type="text"
              value={content.newsletter.badge}
              onChange={(e) => updateSection("newsletter", "badge", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Heading</label>
            <input
              type="text"
              value={content.newsletter.title}
              onChange={(e) => updateSection("newsletter", "title", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Subtitle</label>
            <textarea
              rows={4}
              value={content.newsletter.subtitle}
              onChange={(e) => updateSection("newsletter", "subtitle", e.target.value)}
              className={`${inputClass} min-h-[110px] resize-y`}
            />
          </div>
        </section>
      </div>

      {/* 9. Online Reservations, Hours & Concierge (Full Width) */}
      <section className={cardClass}>
        <h2 className="text-lg font-bold text-gray-900 border-b border-[#EFEAE0] pb-3">
          9. Online Reservations, Hours &amp; Concierge
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Badge</label>
            <input
              type="text"
              value={content.booking.badge}
              onChange={(e) => updateSection("booking", "badge", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Title Start</label>
            <input
              type="text"
              value={content.booking.titleStart}
              onChange={(e) => updateSection("booking", "titleStart", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Highlight</label>
            <input
              type="text"
              value={content.booking.titleHighlight}
              onChange={(e) => updateSection("booking", "titleHighlight", e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-3">
            <label className={labelClass}>Description</label>
            <textarea
              rows={4}
              value={content.booking.description}
              onChange={(e) => updateSection("booking", "description", e.target.value)}
              className={`${inputClass} min-h-[110px] resize-y`}
            />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 pt-3 border-t border-[#EFEAE0]">
          <div className="space-y-2.5">
            <p className={labelClass}>Opening Hours</p>
            {content.booking.openingHours.map((item, idx) => (
              <div key={item.day} className="grid grid-cols-5 gap-2 items-center">
                <span className="col-span-2 text-xs font-semibold text-gray-700">
                  {item.day}
                </span>
                <input
                  type="text"
                  value={item.hours}
                  onChange={(e) => {
                    const next = [...content.booking.openingHours];
                    next[idx] = { ...item, hours: e.target.value };
                    updateSection("booking", "openingHours", next);
                  }}
                  className="col-span-3 rounded-lg border border-gray-300 bg-[#FAF8F4] px-3 py-2 text-xs text-gray-900 outline-none focus:border-[#C99A3D] focus:bg-white"
                />
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <p className={labelClass}>Direct Concierge Bar</p>
            <div>
              <label className={labelClass}>Concierge Title</label>
              <input
                type="text"
                value={content.booking.conciergeTitle}
                onChange={(e) => updateSection("booking", "conciergeTitle", e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Phone</label>
                <input
                  type="text"
                  value={content.booking.conciergePhone}
                  onChange={(e) => updateSection("booking", "conciergePhone", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Region</label>
                <input
                  type="text"
                  value={content.booking.conciergeRegion}
                  onChange={(e) => updateSection("booking", "conciergeRegion", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Email</label>
              <input
                type="email"
                value={content.booking.conciergeEmail}
                onChange={(e) => updateSection("booking", "conciergeEmail", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </div>
      </section>
    </form>
  );
}
