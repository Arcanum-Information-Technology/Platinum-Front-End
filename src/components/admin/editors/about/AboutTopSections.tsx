import type { AboutPageContent } from "@/lib/aboutContent";
import { EditorCard, EditorInput, EditorTextarea } from "../EditorFields";

type UpdateAboutSection = <
  S extends keyof AboutPageContent,
  K extends keyof AboutPageContent[S]
>(
  section: S,
  key: K,
  value: AboutPageContent[S][K]
) => void;

export function AboutTopSections({
  content,
  updateSection,
}: {
  content: AboutPageContent;
  updateSection: UpdateAboutSection;
}) {
  return (
    <>
      {/* 1. Hero Section */}
      <EditorCard title="1. Hero Section">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput
            label="Eyebrow"
            value={content.hero.eyebrow}
            onChange={(v) => updateSection("hero", "eyebrow", v)}
          />
          <EditorInput
            label="Scroll CTA Text"
            value={content.hero.ctaText}
            onChange={(v) => updateSection("hero", "ctaText", v)}
          />
          <EditorInput
            label="Headline Line 1"
            value={content.hero.titleLine1}
            onChange={(v) => updateSection("hero", "titleLine1", v)}
          />
          <EditorInput
            label="Headline Line 2 (Gold)"
            value={content.hero.titleLine2}
            onChange={(v) => updateSection("hero", "titleLine2", v)}
          />
          <EditorTextarea
            className="sm:col-span-2"
            label="Subtitle"
            value={content.hero.subtitle}
            onChange={(v) => updateSection("hero", "subtitle", v)}
          />
        </div>
      </EditorCard>

      {/* 2. Identity & Purpose Banner */}
      <EditorCard title="2. Identity & Purpose Banner">
        <div className="grid gap-4 sm:grid-cols-3">
          <EditorInput
            label="Badge"
            value={content.banner.badge}
            onChange={(v) => updateSection("banner", "badge", v)}
          />
          <EditorInput
            label="Headline Line 1"
            value={content.banner.titleLine1}
            onChange={(v) => updateSection("banner", "titleLine1", v)}
          />
          <EditorInput
            label="Headline Line 2 (Gold)"
            value={content.banner.titleLine2}
            onChange={(v) => updateSection("banner", "titleLine2", v)}
          />
          <EditorTextarea
            className="sm:col-span-3"
            label="Subtitle"
            value={content.banner.subtitle}
            onChange={(v) => updateSection("banner", "subtitle", v)}
          />
        </div>
      </EditorCard>

      {/* 3. Leadership & Heritage */}
      <EditorCard title="3. Leadership & Heritage">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput
            label="Badge"
            value={content.leadershipHeritage.badge}
            onChange={(v) => updateSection("leadershipHeritage", "badge", v)}
          />
          <EditorInput
            label="Heading"
            value={content.leadershipHeritage.title}
            onChange={(v) => updateSection("leadershipHeritage", "title", v)}
          />
          <EditorTextarea
            className="sm:col-span-2"
            label="Description"
            value={content.leadershipHeritage.description}
            onChange={(v) =>
              updateSection("leadershipHeritage", "description", v)
            }
          />
          <EditorInput
            label="Executive Vision Title"
            value={content.leadershipHeritage.visionTitle}
            onChange={(v) =>
              updateSection("leadershipHeritage", "visionTitle", v)
            }
          />
          <EditorInput
            label="Attribution"
            value={content.leadershipHeritage.visionAuthor}
            onChange={(v) =>
              updateSection("leadershipHeritage", "visionAuthor", v)
            }
          />
          <EditorTextarea
            className="sm:col-span-2"
            label="Executive Quote"
            value={content.leadershipHeritage.quote}
            onChange={(v) => updateSection("leadershipHeritage", "quote", v)}
          />
          <EditorInput
            className="sm:col-span-2"
            label="Image Caption"
            value={content.leadershipHeritage.imageCaption}
            onChange={(v) =>
              updateSection("leadershipHeritage", "imageCaption", v)
            }
          />
        </div>
      </EditorCard>

      {/* 4. Our Story & 5. Operational Excellence */}
      <div className="grid gap-6 lg:grid-cols-2">
        <EditorCard title="4. Who We Are (Our Story)">
          <div className="grid grid-cols-2 gap-3">
            <EditorInput
              label="Eyebrow"
              value={content.story.eyebrow}
              onChange={(v) => updateSection("story", "eyebrow", v)}
            />
            <EditorInput
              label="Bottom Pill"
              value={content.story.pillText}
              onChange={(v) => updateSection("story", "pillText", v)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <EditorInput
              label="Title Line 1"
              value={content.story.titleLine1}
              onChange={(v) => updateSection("story", "titleLine1", v)}
            />
            <EditorInput
              label="Title Line 2 (Gold)"
              value={content.story.titleLine2}
              onChange={(v) => updateSection("story", "titleLine2", v)}
            />
          </div>
          <EditorTextarea
            label="Story Description"
            value={content.story.description}
            onChange={(v) => updateSection("story", "description", v)}
          />
        </EditorCard>

        <EditorCard title="5. Operational Excellence">
          <EditorInput
            label="Eyebrow"
            value={content.operationalExcellence.eyebrow}
            onChange={(v) =>
              updateSection("operationalExcellence", "eyebrow", v)
            }
          />
          <div className="grid grid-cols-2 gap-3">
            <EditorInput
              label="Title Line 1"
              value={content.operationalExcellence.titleLine1}
              onChange={(v) =>
                updateSection("operationalExcellence", "titleLine1", v)
              }
            />
            <EditorInput
              label="Title Line 2 (Gold)"
              value={content.operationalExcellence.titleLine2}
              onChange={(v) =>
                updateSection("operationalExcellence", "titleLine2", v)
              }
            />
          </div>
          <EditorTextarea
            label="Description"
            value={content.operationalExcellence.description}
            onChange={(v) =>
              updateSection("operationalExcellence", "description", v)
            }
          />
        </EditorCard>
      </div>
    </>
  );
}
