import type { HomePageContent } from "@/lib/homeContent";
import { EditorCard, EditorInput, EditorTextarea } from "../EditorFields";

type UpdateHomeSection = <
  S extends keyof HomePageContent,
  K extends keyof HomePageContent[S]
>(
  section: S,
  key: K,
  value: HomePageContent[S][K]
) => void;

export function HomePrimarySections({
  content,
  updateSection,
}: {
  content: HomePageContent;
  updateSection: UpdateHomeSection;
}) {
  return (
    <>
      {/* 1. Hero Section */}
      <EditorCard title="1. Hero Section">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput
            className="sm:col-span-2"
            label="Eyebrow"
            value={content.hero.eyebrow}
            onChange={(v) => updateSection("hero", "eyebrow", v)}
          />
          <EditorInput
            label="Heading Line 1"
            value={content.hero.titleLine1}
            onChange={(v) => updateSection("hero", "titleLine1", v)}
          />
          <EditorInput
            label="Heading Line 2 (Gold)"
            value={content.hero.titleLine2}
            onChange={(v) => updateSection("hero", "titleLine2", v)}
          />
          <EditorTextarea
            className="sm:col-span-2"
            label="Subtitle"
            value={content.hero.subtitle}
            onChange={(v) => updateSection("hero", "subtitle", v)}
          />
          <EditorInput
            label="Primary CTA Button"
            value={content.hero.primaryCta}
            onChange={(v) => updateSection("hero", "primaryCta", v)}
          />
          <EditorInput
            label="Secondary CTA Button"
            value={content.hero.secondaryCta}
            onChange={(v) => updateSection("hero", "secondaryCta", v)}
          />
        </div>
      </EditorCard>

      {/* 2. Company Overview */}
      <EditorCard title="2. Company Overview">
        <div className="grid gap-4 sm:grid-cols-3">
          <EditorInput
            label="Badge"
            value={content.overview.badge}
            onChange={(v) => updateSection("overview", "badge", v)}
          />
          <EditorInput
            label="Title Start"
            value={content.overview.titleStart}
            onChange={(v) => updateSection("overview", "titleStart", v)}
          />
          <div className="grid grid-cols-2 gap-2">
            <EditorInput
              label="Highlight"
              value={content.overview.titleHighlight}
              onChange={(v) => updateSection("overview", "titleHighlight", v)}
            />
            <EditorInput
              label="Line 2"
              value={content.overview.titleLine2}
              onChange={(v) => updateSection("overview", "titleLine2", v)}
            />
          </div>
          <EditorTextarea
            className="sm:col-span-3"
            label="Overview Description"
            value={content.overview.description}
            onChange={(v) => updateSection("overview", "description", v)}
          />
          <EditorTextarea
            className="sm:col-span-3"
            label="Executive Quote"
            value={content.overview.quote}
            onChange={(v) => updateSection("overview", "quote", v)}
          />
          <EditorInput
            label="Quote Attribution"
            value={content.overview.quoteAuthor}
            onChange={(v) => updateSection("overview", "quoteAuthor", v)}
          />
          <EditorInput
            label="Quote Role"
            value={content.overview.quoteRole}
            onChange={(v) => updateSection("overview", "quoteRole", v)}
          />
          <EditorInput
            label="Inquiry Card Title"
            value={content.overview.inquiryTitle}
            onChange={(v) => updateSection("overview", "inquiryTitle", v)}
          />
          <EditorTextarea
            className="sm:col-span-3"
            label="Inquiry Card Description"
            value={content.overview.inquiryBody}
            onChange={(v) => updateSection("overview", "inquiryBody", v)}
          />
        </div>
      </EditorCard>

      {/* 3. Culinary Brands Showcase */}
      <EditorCard title="3. Culinary Brands Showcase">
        <div className="grid gap-4 sm:grid-cols-3">
          <EditorInput
            label="Badge"
            value={content.brandsShowcase.badge}
            onChange={(v) => updateSection("brandsShowcase", "badge", v)}
          />
          <EditorInput
            label="Title Start"
            value={content.brandsShowcase.titleStart}
            onChange={(v) => updateSection("brandsShowcase", "titleStart", v)}
          />
          <EditorInput
            label="Title Highlight (Gold)"
            value={content.brandsShowcase.titleHighlight}
            onChange={(v) =>
              updateSection("brandsShowcase", "titleHighlight", v)
            }
          />
          <EditorInput
            className="sm:col-span-3"
            label="Subtitle"
            value={content.brandsShowcase.subtitle}
            onChange={(v) => updateSection("brandsShowcase", "subtitle", v)}
          />
        </div>
      </EditorCard>

      {/* 4. Catering & Events */}
      <EditorCard title="4. Catering & Events">
        <div className="grid gap-4 sm:grid-cols-3">
          <EditorInput
            label="Eyebrow"
            value={content.catering.eyebrow}
            onChange={(v) => updateSection("catering", "eyebrow", v)}
          />
          <EditorInput
            label="Title Line 1"
            value={content.catering.titleLine1}
            onChange={(v) => updateSection("catering", "titleLine1", v)}
          />
          <EditorInput
            label="Title Line 2 (Gold)"
            value={content.catering.titleLine2}
            onChange={(v) => updateSection("catering", "titleLine2", v)}
          />
          <EditorTextarea
            className="sm:col-span-3"
            label="Description"
            value={content.catering.description}
            onChange={(v) => updateSection("catering", "description", v)}
          />
        </div>
      </EditorCard>

      {/* 5. Franchise Section */}
      <EditorCard title="5. Franchise Section">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput
            label="Badge"
            value={content.franchise.badge}
            onChange={(v) => updateSection("franchise", "badge", v)}
          />
          <EditorInput
            label="Sub-Eyebrow"
            value={content.franchise.subEyebrow}
            onChange={(v) => updateSection("franchise", "subEyebrow", v)}
          />
          <EditorInput
            label="Title Start"
            value={content.franchise.titleStart}
            onChange={(v) => updateSection("franchise", "titleStart", v)}
          />
          <EditorInput
            label="Title Highlight (Gold)"
            value={content.franchise.titleHighlight}
            onChange={(v) => updateSection("franchise", "titleHighlight", v)}
          />
          <EditorTextarea
            className="sm:col-span-2"
            label="Description"
            value={content.franchise.description}
            onChange={(v) => updateSection("franchise", "description", v)}
          />
        </div>
      </EditorCard>
    </>
  );
}
